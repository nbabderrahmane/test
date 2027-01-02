'use strict';
/*
 * Mobile acceptance tests for games/poings-dencre (plain node + playwright + node:assert).
 * Run with `node tests/poings-dencre.spec.js`. Set SHOTS=<dir> to also write screenshots.
 * The robot lives here (the game embeds no solution): it reads __game.state(), plays with real taps on the real
 * buttons, and moves time with __game.advance().
 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { execFileSync } = require('node:child_process');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '..');
const DIR = path.join(ROOT, 'games', 'poings-dencre');
const FILE = path.join(DIR, 'index.html');
const ROSTER = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools', 'poings-dencre', 'roster.json'), 'utf8'));
const KEY = 'mj:poings-dencre:v1';
const SHOTS = process.env.SHOTS || '';
const VIEWPORTS = [{ width: 320, height: 568 }, { width: 360, height: 640 }, { width: 430, height: 932 }];
const IDS = ROSTER.fighters.map(f => f.id);
const seedOf = n => 1000 + n;

let browser, server, BASE;
const problems = [];
const results = [];

function serve() {
  return new Promise(resolve => {
    server = http.createServer((req, res) => {
      const url = decodeURIComponent(req.url.split('?')[0]);
      let file = null;
      if (url === '/index.html') file = FILE;
      else if (/^\/assets\/[\w-]+\.(webp|mp3)$/.test(url)) file = path.join(DIR, url);
      if (!file || !fs.existsSync(file)) { res.writeHead(404); res.end(); return; }
      const type = file.endsWith('.html') ? 'text/html; charset=utf-8' : file.endsWith('.webp') ? 'image/webp' : 'audio/mpeg';
      res.writeHead(200, { 'content-type': type, 'cache-control': 'no-store' });
      res.end(fs.readFileSync(file));
    }).listen(0, '127.0.0.1', () => { BASE = `http://127.0.0.1:${server.address().port}/`; resolve(); });
  });
}

async function open(opts = {}) {
  const context = await browser.newContext({ hasTouch: true, isMobile: true, deviceScaleFactor: 1, viewport: opts.viewport || { width: 360, height: 640 } });
  await context.addInitScript(({ save, key }) => {
    window.__msgs = [];
    window.addEventListener('message', e => { if (e.data && e.data.source === 'mini-jeu') window.__msgs.push(e.data); });
    try { if (save && !sessionStorage.getItem('__seeded')) { sessionStorage.setItem('__seeded', '1'); localStorage.setItem(key, save); } } catch (e) { /* ignore */ }
  }, { save: opts.save ? JSON.stringify(opts.save) : null, key: KEY });
  if (opts.script) await context.addInitScript(opts.script);
  const requests = [];
  if (opts.noAssets) await context.route('**/assets/**', r => r.abort());
  const page = await context.newPage();
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) problems.push('console.error: ' + m.text()); });
  page.on('pageerror', e => problems.push('pageerror: ' + e.message));
  page.on('request', r => {
    requests.push(r.url());
    if (!r.url().startsWith(BASE + 'assets/') && !r.url().startsWith(BASE + 'index.html') && !r.url().startsWith('data:')) problems.push('request outside assets/: ' + r.url());
  });
  await page.goto(BASE + 'index.html?test=1');
  await page.waitForFunction(() => !!window.__game);
  return { context, page, requests, points: {} };
}
const state = page => page.evaluate(() => window.__game.state());
const advance = (page, ms) => page.evaluate(m => { window.__game.advance(m); return window.__game.state(); }, ms);
const msgs = page => page.evaluate(() => new Promise(r => setTimeout(() => r(window.__msgs), 30)));
// a real finger on the middle of a button
async function tap(g, sel) {
  const p = await g.page.evaluate(s => { const b = document.querySelector(s).getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2, b.width]; }, sel);
  assert.ok(p[2] > 0, sel + ' is visible');
  await g.page.touchscreen.tap(p[0], p[1]);
}
const load = (g, n, id, seed) => g.page.evaluate(([n, id, seed]) => { window.__game.setSeed(seed); window.__game.loadLevel(n, id); }, [n, id, seed === undefined ? seedOf(n) : seed]);

// ------------------------------------------------------------------ the robot
// Runs in the page: advances the simulation until a button has to be touched (or the fight is over).
function think(memo) {
  const G = window.__game;
  for (let guard = 0; guard < 20000; guard++) {
    const s = G.state();
    if (s.screen === 'res' || s.screen === 'champ') return { done: true, memo };
    if (s.screen === 'brk') return { tap: '#bResume', memo };
    if (s.phase !== 'fight') { G.advance(100); continue; }
    const p = s.p, o = s.o, me = G.fighters.find(f => f.id === p.id);
    const kind = i => me.specials[i].kind;
    const free = p.action === 'idle' || p.action === 'guard';
    if (o.action === 'telegraph') {
      const id = s.round + ':' + (s.clock - o.elapsed).toFixed(2);
      if (memo !== id && o.remaining <= Math.min(0.3, o.duration * 0.45) && (free || p.action === 'direct' || p.action === 'crochet')) {
        const slot = [0, 1].find(i => kind(i) === 'contre' && p.encre >= i + 1);
        return { tap: slot !== undefined && free ? '#bS' + (slot + 1) : o.side === 'L' ? '#bDodgeR' : '#bDodgeL', memo: id };
      }
    } else if (o.action !== 'down' && !o.posture) {
      const open = o.action === 'open' || o.action === 'stunned' || s.counterOpen;
      const canAct = free || (s.counterOpen && p.action.startsWith('dodge'));
      if (canAct && open) {
        const slot = [1, 0].find(i => p.encre >= i + 1 && kind(i) !== 'contre' && (kind(i) !== 'regain' || p.souffle < 50));
        if (slot !== undefined) return { tap: '#bS' + (slot + 1), memo };
        if (p.souffle > 12) return { tap: o.duration - o.elapsed > 0.5 ? '#bHook' : '#bDirect', memo };
      } else if (canAct && o.action === 'guard' && p.souffle > 75) return { tap: '#bDirect', memo };
    }
    G.advance(1000 / 60);
  }
  return { done: true, stuck: true, memo };
}
async function playFight(g) {
  let memo = '';
  for (let i = 0; i < 2000; i++) {
    const r = await g.page.evaluate(think, memo);
    assert.ok(!r.stuck, 'the fight ends');
    if (r.done) return (await state(g.page)).result;
    memo = r.memo;
    if (!g.points[r.tap]) g.points[r.tap] = await g.page.evaluate(s => { const b = document.querySelector(s).getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; }, r.tap);
    await g.page.touchscreen.tap(...g.points[r.tap]);
    await g.page.evaluate(() => window.__game.advance(1000 / 60));
  }
  throw new Error('too many taps');
}
// A player who never reacts: Direct, again and again.
async function mash(g) {
  await tap(g, '#bDirect');
  const pt = await g.page.evaluate(() => { const b = document.querySelector('#bDirect').getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; });
  for (let i = 0; i < 2000; i++) {
    const s = await g.page.evaluate(() => {
      const G = window.__game;
      // taps are real once in a while; the rest of the mashing is the same button through the same handler
      for (let k = 0; k < 12; k++) {
        const s = G.state();
        if (s.screen === 'res' || s.screen === 'brk') break;
        document.querySelector('#bDirect').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
        G.advance(200);
      }
      return G.state();
    });
    if (s.screen === 'res') return s.result;
    if (s.screen === 'brk') await tap(g, '#bResume'); else await g.page.touchscreen.tap(...pt);
  }
  throw new Error('mash fight never ends');
}

async function test(name, fn) {
  const t = Date.now(), before = problems.length;
  try {
    await fn();
    assert.deepEqual(problems.slice(before), [], 'no page error and no stray request');
    results.push([true, name]);
    console.log(`  ok    ${name} (${((Date.now() - t) / 1000).toFixed(1)} s)`);
  } catch (e) {
    results.push([false, name]);
    console.log(`  FAIL  ${name}\n${e.stack}`);
  }
}

// no scrolling, every button 44 px at least and on screen, nothing cut off
async function checkLayout(page, label, vp) {
  const bad = await page.evaluate(() => {
    const out = [], W = innerWidth, H = innerHeight;
    const d = document.documentElement;
    if (d.scrollWidth > W || d.scrollHeight > H) out.push('document scrolls');
    const scr = [...document.querySelectorAll('.scr')].filter(e => !e.hidden);
    if (scr.length !== 1) out.push('screens shown: ' + scr.length);
    const s = scr[0];
    if (s.scrollHeight > s.clientHeight + 1 || s.scrollWidth > s.clientWidth + 1) out.push(`#${s.id} overflows ${s.scrollWidth}x${s.scrollHeight} in ${s.clientWidth}x${s.clientHeight}`);
    for (const e of s.querySelectorAll('button,p,h1,h2,.box,.tier span,canvas,#hud,#pad')) {
      const r = e.getBoundingClientRect();
      if (!r.width && !r.height) continue;
      if (r.left < -1 || r.right > W + 1 || r.top < -1 || r.bottom > H + 1) out.push(`#${s.id} ${e.tagName} ${e.id || e.textContent.slice(0, 20)} off screen ${r.left.toFixed()},${r.top.toFixed()},${r.right.toFixed()},${r.bottom.toFixed()}`);
      if (e.tagName === 'BUTTON' && (r.width < 43.9 || r.height < 43.9)) out.push(`#${s.id} button ${e.id || e.textContent} ${r.width.toFixed()}x${r.height.toFixed()}`);
      if (e.tagName === 'BUTTON' && e.scrollHeight > e.clientHeight + 2) out.push(`#${s.id} button text cut: ${e.id || e.textContent}`);
    }
    // rule 8 and cheap phones: nothing on screen may turn into (or be missing as) an emoji
    const pictos = s.innerText.match(/\p{Emoji_Presentation}|[\u25B6\u25C0\u2602\u2600\u2660-\u2667\u271A\u273F]/gu);
    if (pictos) out.push('emoji-prone text: ' + pictos.join(''));
    return out;
  });
  assert.deepEqual(bad, [], `${label} at ${vp.width}x${vp.height}`);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `${label}-${vp.width}.png`) });
}

(async () => {
  await serve();
  browser = await chromium.launch();

  await test('one file under 150 KB, no external resource, no emoji, roster embedded as in roster.json', async () => {
    const html = fs.readFileSync(FILE, 'utf8');
    const bytes = Buffer.byteLength(html);
    assert.ok(bytes < 150 * 1024, bytes + ' bytes');
    console.log('        index.html: ' + bytes + ' bytes');
    assert.doesNotMatch(html, /https?:\/\/|<script[^>]+src=|<link[^>]+href="(?!data:)|@import|url\(/);
    assert.doesNotMatch(html, /shadowBlur\s*=|filter\s*[:=]\s*['"]?blur/);
    assert.doesNotMatch(html, /"art":/);
    execFileSync(process.execPath, [path.join(ROOT, 'tools', 'poings-dencre', 'embed.js'), '--check']);
  });

  for (const vp of VIEWPORTS) {
    await test(`every screen fits ${vp.width}x${vp.height} without scrolling, targets at least 44 px`, async () => {
      const g = await open({ viewport: vp }), { page } = g;
      await checkLayout(page, 'home', vp);
      await tap(g, '#bNew');
      await checkLayout(page, 'select', vp);
      for (const id of IDS) {
        await tap(g, `[data-id=${id}]`);
        await checkLayout(page, 'sheet-' + id, vp);
        await tap(g, '#bBackGrid');
      }
      await tap(g, '[data-id=khadija]'); await tap(g, '#bPick');
      await checkLayout(page, 'map', vp);
      await tap(g, '#bGo'); await checkLayout(page, 'train', vp);
      await tap(g, '#bSkip'); await tap(g, '#bSkip');
      await checkLayout(page, 'vs', vp);
      await tap(g, '#bFight'); await advance(page, 1500);
      await checkLayout(page, 'fight', vp);
      // longest names: every fighter against the ladder, both HUD sides and the two special buttons
      for (const id of IDS) { await load(g, 16, id); await checkLayout(page, 'fight-' + id, vp); }
      await load(g, 4, 'wanjiru');
      await advance(page, 1300);
      for (let i = 0; i < 100 && (await state(page)).phase !== 'break'; i++) await page.evaluate(() => { window.__game.debug('p', { vie: 100 }); window.__game.advance(1000); });
      await checkLayout(page, 'break', vp);
      await tap(g, '#bResume');
      await playFight(g);
      await checkLayout(page, 'result-win-belt', vp);
      await load(g, 19, 'nour'); await playFight(g);
      await tap(g, '#bNext');
      await checkLayout(page, 'champion', vp);
      await load(g, 19, 'nour');
      for (let i = 0; i < 400 && (await state(page)).screen !== 'res'; i++) {
        await page.evaluate(() => { if (window.__game.state().screen === 'brk') document.querySelector('#bResume').click(); window.__game.debug('p', { vie: 1 }); window.__game.advance(1000); });
      }
      await checkLayout(page, 'result-loss', vp);
      await g.context.close();
    });
  }

  await test('career through the real screens with assets/ blocked: win fight 1, save, reload, continue; events as listed', async () => {
    const g = await open({ noAssets: true }), { page } = g;
    await tap(g, '#bNew'); await tap(g, '[data-id=salma]'); await tap(g, '#bPick');
    await tap(g, '#bGo'); await tap(g, '#bSkip'); await tap(g, '#bSkip'); await tap(g, '#bFight');
    await page.evaluate(() => window.__game.setSeed(5));
    const r = await playFight(g);
    assert.equal(r.win, true);
    const sent = await msgs(page);
    assert.deepEqual([...new Set(sent.map(m => m.event))].sort(), ['fight_end', 'fight_start', 'ready', 'save']);
    assert.ok(sent.every(m => m.game === 'poings-dencre'));
    assert.deepEqual(sent.find(m => m.event === 'fight_start').n, 1);
    const end = sent.find(m => m.event === 'fight_end');
    assert.deepEqual([end.n, end.win, typeof end.rounds, typeof end.ko], [1, true, 'number', 'boolean']);
    await tap(g, '#bNext');
    assert.equal((await state(page)).screen, 'map');
    assert.equal((await page.locator('.tier span.next').textContent()).trim(), '2');
    await page.reload(); await page.waitForFunction(() => !!window.__game);
    assert.match(await page.locator('#bCont').textContent(), /Continuer · Combat 2/);
    const s = await state(page);
    assert.deepEqual([s.save.fighter, s.save.fight], ['salma', 2]);
    await tap(g, '#bCont');
    assert.equal((await state(page)).screen, 'map');
    await g.context.close();
  });

  await test('defeat offers a rematch with one free training session, no dead end', async () => {
    const g = await open({ save: { v: 1, rev: 3, fighter: 'driss', fight: 12, stats: { a: 4, d: 2, c: 1 }, belts: ['local', 'regional'], crowned: [], sound: false } }), { page } = g;
    await tap(g, '#bCont'); await tap(g, '#bGo'); await tap(g, '#bSkip'); await tap(g, '#bSkip'); await tap(g, '#bFight');
    await page.evaluate(() => window.__game.setSeed(12));
    const r = await mash(g);
    assert.equal(r.win, false);
    assert.equal((await state(page)).save.bonus, true);
    await tap(g, '#bRematch');
    assert.match(await page.locator('#trainTxt').textContent(), /offerte/);
    await tap(g, '#bSkip');
    assert.equal((await state(page)).screen, 'vs');
    await tap(g, '#bFight');
    assert.deepEqual([(await state(page)).n, (await state(page)).phase], [12, 'intro']);
    await g.context.close();
  });

  for (const id of [IDS[0], IDS[IDS.length - 1]]) {
    await test(`the robot wins all 19 fights as ${id} with fixed seeds (real taps), 4 titles and career_end`, async () => {
      const g = await open(), { page } = g;
      const lost = [], line = [];
      for (let n = 1; n <= 19; n++) {
        await load(g, n, id);
        const r = await playFight(g), s = await state(page);
        line.push(`${n}:${r.win ? (r.ko ? 'KO' + r.rounds : 'pts') : 'LOST'}(${Math.round(s.p.vie)}-${Math.round(s.o.vie)})`);
        if (!r.win) lost.push(n);
      }
      console.log('        ' + line.join(' '));
      assert.deepEqual(lost, []);
      const sent = await msgs(page), s = await state(page);
      assert.deepEqual(sent.filter(m => m.event === 'title').map(m => m.tier), ['local', 'regional', 'national', 'continental']);
      assert.equal(sent.filter(m => m.event === 'career_end').length, 1);
      assert.deepEqual([s.save.belts.length, s.save.crowned, s.save.fight], [4, [id], 20]);
      await tap(g, '#bNext');
      assert.equal((await state(page)).screen, 'champ');
      await tap(g, '#bAgain');
      assert.equal(await page.locator(`[data-id=${id}] .crown`).count(), 1, 'the crowned boxer wears a crown in the grid');
      await g.context.close();
    });
  }

  await test('difficulty is real: only mashing Direct wins the first fight but loses in the regional tier or later', async () => {
    const g = await open();
    for (const id of ['driss', 'salma', 'kofi']) for (const seed of [1, 2, 3]) {
      await load(g, 1, id, seed);
      assert.equal((await mash(g)).win, true, `fight 1, ${id}, seed ${seed}`);
    }
    for (const id of ['driss', 'kofi']) {
      let first = 0;
      for (let n = 1; n <= 19 && !first; n++) { await load(g, n, id); if (!(await mash(g)).win) first = n; }
      console.log(`        masher (${id}) first loses fight ${first}`);
      assert.ok(first >= 5 && first <= 14, 'first loss at fight ' + first);
      await load(g, 19, id);
      assert.equal((await mash(g)).win, false);
    }
    await g.context.close();
  });

  // ---------------------------------------------------------------- Souffle
  await test('low Souffle: blows and dodges are slower (measured), weaker, and the view blurs', async () => {
    const g = await open(), { page } = g;
    const measure = async souffle => {
      await load(g, 3, 'driss');
      await advance(page, 1300);
      await page.evaluate(v => { window.__game.debug('o', { hold: 30 }); window.__game.debug('p', { souffle: v }); }, souffle);
      const before = (await state(page)).o.vie;
      await tap(g, '#bHook');
      return page.evaluate(before => {
        let steps = 0;
        while (window.__game.state().o.vie === before && steps < 200) { window.__game.advance(1000 / 60); steps++; }
        const s = window.__game.state();
        return { steps, dmg: before - s.o.vie, slow: s.p.slow, blur: s.blur };
      }, before);
    };
    const fresh = await measure(100), tired = await measure(0);
    assert.ok(tired.steps >= fresh.steps * 1.45, `hook lands after ${fresh.steps} steps fresh, ${tired.steps} tired`);
    assert.ok(tired.dmg < fresh.dmg * 0.8, `damage ${fresh.dmg} then ${tired.dmg}`);
    assert.equal(fresh.slow, 1);
    assert.ok(tired.slow > 1.5 && tired.blur > 0.8);
    await page.evaluate(() => window.__game.debug('p', { souffle: 100 }));
    await page.waitForFunction(() => window.__game.state().blurScale === 1);
    await page.evaluate(() => window.__game.debug('p', { souffle: 2 }));
    await page.waitForFunction(() => window.__game.state().blurScale > 4);
    // the opponent out of breath telegraphs more slowly
    const dur = async souffle => {
      await load(g, 10, 'driss'); await advance(page, 1300);
      return page.evaluate(v => { window.__game.debug('o', { souffle: v }); window.__game.debug('o', { attack: 1 }); return window.__game.state().o.duration; }, souffle);
    };
    assert.ok(await dur(0) > await dur(100) * 1.4);
    // it comes back when you calm down
    await load(g, 1, 'driss'); await advance(page, 1300);
    await page.evaluate(() => { window.__game.debug('o', { hold: 30 }); window.__game.debug('p', { souffle: 10 }); window.__game.advance(3000); });
    assert.ok((await state(page)).p.souffle > 40);
    await g.context.close();
  });

  await test('one tap is one move; a held Garde takes 30 % and costs Souffle', async () => {
    const g = await open(), { page } = g;
    await load(g, 5, 'driss'); await advance(page, 1300);
    await page.evaluate(() => window.__game.debug('o', { hold: 30 }));
    await tap(g, '#bDirect');
    const s = await advance(page, 1000);
    assert.ok(s.p.souffle > 90, 'one direct only: ' + s.p.souffle);
    const hit = async guard => {
      await load(g, 5, 'driss'); await advance(page, 1300);
      await page.evaluate(() => window.__game.debug('o', { attack: 1 }));
      const cdp = await g.context.newCDPSession(page);
      if (guard) {
        const b = await page.locator('#bGuard').boundingBox();
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: b.x + b.width / 2, y: b.y + b.height / 2 }] });
        await page.waitForFunction(() => window.__game.state().p.guardHeld);
      }
      const r = await advance(page, 1200);
      if (guard) await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      return { lost: 100 - r.p.vie, souffle: r.p.souffle };
    };
    const open_ = await hit(false), guarded = await hit(true);
    assert.ok(open_.lost > 0);
    assert.ok(Math.abs(guarded.lost - open_.lost * 0.3) < 0.01, `${guarded.lost} of ${open_.lost}`);
    assert.ok(guarded.souffle < 95);
    await g.context.close();
  });

  // ---------------------------------------------------------------- specials
  await test('the 40 named specials all trigger from their button', async () => {
    const g = await open({ noAssets: true }), { page } = g;
    const names = new Set();
    for (const f of ROSTER.fighters) {
      for (const slot of [1, 2]) {
        await load(g, 5, f.id);
        await advance(page, 1300);
        await page.evaluate(() => { window.__game.debug('o', { hold: 30 }); window.__game.debug('p', { encre: 2 }); });
        await tap(g, '#bS' + slot);
        const s = await advance(page, 1200);
        assert.deepEqual([s.last.who, s.last.name, s.last.kind], ['p', f.specials[slot - 1].name, f.specials[slot - 1].kind], f.id);
        assert.ok(s.p.encre < 2.01 - slot + 0.6, 'Encre spent');
        names.add(s.last.name);
      }
    }
    assert.equal(names.size, 40);
    await g.context.close();
  });

  await test('each of the 8 special families has its effect, for you and from the opponent', async () => {
    const g = await open(), { page } = g;
    const owner = kind => { for (const f of ROSTER.fighters) for (const i of [0, 1]) if (f.specials[i].kind === kind) return [f.id, i + 1]; };
    const use = async (kind, ms, prep) => {
      const [id, slot] = owner(kind);
      await load(g, 5, id); await advance(page, 1300);
      await page.evaluate(() => { window.__game.debug('o', { hold: 30 }); window.__game.debug('p', { encre: 2 }); });
      if (prep) await page.evaluate(prep);
      const a = await state(page);
      await tap(g, '#bS' + slot);
      return { a, b: await advance(page, ms) };
    };
    let r = await use('puissance', 800); assert.ok(r.a.o.vie - r.b.o.vie > 20, 'puissance goes through the guard');
    r = await use('rafale', 1300); assert.ok(r.a.o.vie - r.b.o.vie > 10, 'rafale');
    assert.equal(await page.evaluate(() => window.__game.state().p.action), 'idle');
    r = await use('brise-garde', 600); assert.equal(r.b.o.action, 'stunned'); assert.ok(r.a.o.vie > r.b.o.vie);
    r = await use('contre', 50); assert.ok(r.b.p.posture > 1);
    const c = await page.evaluate(() => { window.__game.debug('o', { attack: 1 }); window.__game.advance(1300); return window.__game.state(); });
    assert.equal(c.p.vie, 100, 'contre: untouched'); assert.ok(c.o.vie < r.b.o.vie, 'contre: sent back');
    r = await use('souffle', 320); assert.ok(r.a.o.souffle - r.b.o.souffle >= 39, 'souffle drains 40 %');
    r = await use('eclair', 150); assert.equal(r.b.o.action, 'stunned', 'eclair lands at once and stuns');
    r = await use('regain', 400, () => window.__game.debug('p', { souffle: 10 })); assert.ok(r.b.p.souffle >= 55, 'regain');
    r = await use('feinte', 400); assert.equal(r.b.o.action, 'open', 'feinte opens the guard'); assert.ok(r.a.o.vie - r.b.o.vie > 8);

    // from the opponent: the banner carries the name
    const foe = async (kind, prep) => {
      const [id, slot] = owner(kind);
      const me = IDS.find(x => x !== id), n = IDS.filter(x => x !== me).indexOf(id) + 1;
      await load(g, n, me); await advance(page, 1300);
      if (prep) await page.evaluate(prep);
      await page.evaluate(s => window.__game.debug('o', { special: s }), slot);
      const s = await state(page);
      assert.deepEqual([s.o.id, s.last.who, s.last.kind], [id, 'o', kind]);
      return s;
    };
    for (const kind of ['puissance', 'rafale', 'brise-garde', 'souffle', 'eclair']) {
      const s = await foe(kind);
      assert.equal(s.o.action, 'telegraph', kind);
      const t = await advance(page, s.o.remaining * 1000 + 700);
      assert.ok(t.p.vie < 100, kind + ' hurts');
      if (kind === 'souffle') assert.ok(t.p.souffle <= 75, 'drained');
    }
    let s = await foe('brise-garde'); let t = await advance(page, s.o.remaining * 1000 + 40); assert.equal(t.p.action, 'stun');
    s = await foe('feinte');
    const first = s.o.side;
    t = await advance(page, s.o.duration * 1000 * 0.6);
    assert.notEqual(t.o.side, first, 'the feinte changes side half-way');
    s = await foe('regain', () => window.__game.debug('o', { souffle: 10 })); assert.ok(s.o.souffle >= 55);
    s = await foe('contre'); assert.ok(s.o.posture > 1);
    await tap(g, '#bDirect'); t = await advance(page, 400); assert.ok(t.p.vie < 100 && t.o.vie === s.o.vie, 'your blow is sent back');
    await g.context.close();
  });

  // ---------------------------------------------------------------- storage
  await test('storage unavailable: the game still plays', async () => {
    const g = await open({ script: () => { Object.defineProperty(window, 'localStorage', { get() { throw new Error('denied'); } }); } }), { page } = g;
    await tap(g, '#bNew'); await tap(g, '[data-id=hamza]'); await tap(g, '#bPick');
    await tap(g, '#bGo'); await tap(g, '#bSkip'); await tap(g, '#bSkip'); await tap(g, '#bFight');
    await page.evaluate(() => window.__game.setSeed(8));
    assert.equal((await playFight(g)).win, true);
    await tap(g, '#bNext');
    assert.equal((await state(page)).save.fight, 2);
    await g.context.close();
  });

  await test('corrupted save ignored; R22 host storage and restore message', async () => {
    const bad = await open({ script: () => { localStorage.setItem('mj:poings-dencre:v1', '{"v":1,"fighter":"__proto__","belts":7'); } });
    assert.equal((await state(bad.page)).save.fighter, null);
    await bad.context.close();
    const g = await open({ script: () => {
      window.__host = [];
      window.MJ_CONFIG = { storage: { load: () => Promise.resolve(JSON.stringify({ v: 1, rev: 9, fighter: 'nora', fight: 7, stats: { a: 5, d: 4, c: 3 }, belts: ['local'] })), save: j => { window.__host.push(j); } } };
    } });
    await g.page.waitForFunction(() => window.__game.state().save.fight === 7);
    assert.match(await g.page.locator('#bCont').textContent(), /Combat 7/);
    await g.page.evaluate(() => window.postMessage({ target: 'mini-jeu', game: 'poings-dencre', event: 'restore', data: JSON.stringify({ v: 1, rev: 20, fighter: 'nora', fight: 11, belts: ['local', 'regional'] }) }, '*'));
    await g.page.waitForFunction(() => window.__game.state().save.fight === 11);
    await tap(g, '#snd1');
    await g.page.waitForFunction(() => window.__host.length > 0);
    const last = await g.page.evaluate(() => JSON.parse(window.__host[window.__host.length - 1]));
    assert.deepEqual([last.fight, last.sound, last.rev > 20], [11, false, true]);
    await g.context.close();
  });

  await test('the real-time loop runs the fight when no test drives it, with the art from assets/ when present', async () => {
    const g = await open(), { page, requests } = g;
    await page.goto(BASE + 'index.html'); await page.waitForFunction(() => !!window.__game);
    await tap(g, '#bNew'); await tap(g, '[data-id=salma]'); await tap(g, '#bPick');
    await tap(g, '#bGo'); await tap(g, '#bSkip'); await tap(g, '#bSkip'); await tap(g, '#bFight');
    await page.waitForFunction(() => window.__game.state().phase === 'fight' && window.__game.state().timeLeft < 39.5, null, { timeout: 8000 });
    assert.ok(requests.some(u => u === BASE + 'assets/f-driss.webp'));
    await g.context.close();
  });

  await browser.close();
  server.close();
  const failed = results.filter(r => !r[0]);
  console.log(`\npoings-dencre: ${results.length - failed.length}/${results.length} tests passed`);
  process.exit(failed.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
