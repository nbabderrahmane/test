'use strict';
/*
 * Mobile acceptance tests for "Les Trois Gorets". Plain node + playwright + node:assert.
 *   node trois-gorets/tests/jeu.spec.js          (SHOTS=1 also writes screenshots to tests/shots/)
 * The recorded solution lives in solution.json, never in the game.
 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '..');
const FILE = path.join(ROOT, 'index.html');
const URL = pathToFileURL(FILE).href;
const SMALL = !!process.env.SMALL; // same suite on the smallest phone
const SHOTS = process.env.SHOTS ? path.join(__dirname, 'shots', SMALL ? '320' : '') : '';
const SOLUTION = require('./solution.json');
const KEY = 'tg:v1';

let browser;
const problems = [];   // console errors, page errors, unexpected requests (all pages)

const PIXEL = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
function stubs() {
  const out = {};
  for (const id of ['kunoichi', 'oni', 'bunny', 'mecano', 'host', 'biker']) {
    if (!fs.existsSync(path.join(ROOT, 'media/busts', id + '.webp'))) out[`busts/${id}.webp`] = PIXEL;
  }
  return out;
}

async function open(viewport = SMALL ? { width: 320, height: 568 } : { width: 390, height: 844 }, opts = {}) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
  await context.addInitScript(({ noStorage, media, share }) => {
    window.__msgs = []; window.__shared = [];
    window.addEventListener('message', e => { if (e.data && e.data.source === 'mini-jeu') window.__msgs.push(e.data); });
    if (media) window.TG_MEDIA = media;
    if (share === 'manual') {
      Object.defineProperty(navigator, 'share', { configurable: true, value: undefined });
      Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: () => Promise.reject(new Error('denied')) } });
    }
    if (share === 'capture') Object.defineProperty(navigator, 'share', { configurable: true, value: t => { window.__shared.push(t.text); return Promise.resolve(); } });
    if (share === 'clipboard') {
      Object.defineProperty(navigator, 'share', { configurable: true, value: undefined });
      Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: t => { window.__shared.push(t); return Promise.resolve(); } } });
    }
    if (noStorage) {
      const boom = () => { throw new Error('storage disabled'); };
      Storage.prototype.getItem = boom; Storage.prototype.setItem = boom; Storage.prototype.removeItem = boom;
    }
  }, { noStorage: !!opts.noStorage, media: opts.media || stubs(), share: opts.share || null });
  if (opts.init) await context.addInitScript(opts.init);
  const page = await context.newPage();
  page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') problems.push('console: ' + m.text()); });
  page.on('pageerror', e => problems.push('page: ' + e.message));
  page.on('request', r => {
    const u = r.url();
    const local = u === URL || u.startsWith(pathToFileURL(path.join(ROOT, 'media')).href + '/') || u.startsWith('data:') || !!(opts.allow && u.startsWith(opts.allow));
    if (!local) problems.push('request: ' + u);
  });
  await page.goto(URL, { waitUntil: opts.allow ? 'domcontentloaded' : 'load' }); // a hanging picture holds 'load' back
  await page.waitForFunction(() => window.__game && window.__game.ready);
  await page.waitForTimeout(250);
  return page;
}

// "Recommencer" asks for a second tap
async function restart(page, label = 'Recommencer le niveau') {
  await page.getByText(label).tap();
  await page.getByText('Effacer la partie ?').tap();
}
// reload on a hand-written checkpoint and resume it
async function resumeAt(page, cp) {
  await page.evaluate(([k, cp]) => localStorage.setItem(k, JSON.stringify({ v: 3, perks: { used: {} }, squash: 0, cp, charges: 0, deaths: 0, ticks: 0, seen: {} })), [KEY, Object.assign({ room: 1, level: 2, maxHp: 6, hp: 6, key: false, sticks: true, xp: 0 }, cp)]);
  await page.evaluate(() => { Storage.prototype.setItem = () => {}; }); // or leaving the page would overwrite it
  await page.reload();
  await page.waitForFunction(() => window.__game.ready);
  await page.tap('#resume');
  await page.evaluate(() => window.__game.setAuto(false));
  await settle(page, 2);
}

const state = p => p.evaluate(() => window.__game.state());
const taken = new Set();
async function shot(page, name) {
  if (!SHOTS || taken.has(name)) return;
  taken.add(name);
  fs.mkdirSync(SHOTS, { recursive: true });
  await page.waitForTimeout(120);
  await page.screenshot({ path: path.join(SHOTS, name + '.png') });
}

// closes whatever panel pauses the game, through the interface, like a player would
async function panels(page) {
  for (let i = 0; i < 40; i++) {
    const s = await state(page);
    if (s.screen === 'intro') { await shot(page, 'intro'); await page.tap('#ov button.alt'); continue; }
    if (!s.paused || s.screen !== 'play') return s;
    if (s.paused === 'rebus' || s.paused === 'talk') return s;
    if (s.paused === 'radio') { if (SHOTS && !taken.has('radio')) await page.waitForTimeout(1500); await shot(page, 'radio'); await page.tap('#radio button.alt'); }
    else {
      await shot(page, { big: s.block === 's01' ? 'syndic' : 'syndic-' + s.block, boss: 'boss-vs', loot: 'butin', death: 'deces', victory: 'victoire', defeat: 'defaite' }[s.paused] || s.paused);
      await page.tap('#ov [data-next]');
    }
  }
  return state(page);
}

async function answerTalk(page, yes) {
  for (let i = 0; i < 8 && !(await page.locator('#ov [data-yes]').count()); i++) await page.tap('#ov [data-next]');
  await page.tap(yes ? '#ov [data-yes]' : '#ov [data-no]');
  await page.tap('#ov [data-next]');
}

// replays solution.json step by step; rebus entries are tapped on screen
async function replay(page, { until } = {}) {
  await page.evaluate(seed => { window.__game.setAuto(false); window.__game.seed(seed); }, SOLUTION.seed);
  let s = await panels(page);
  for (const entry of SOLUTION.seq) {
    s = await panels(page);
    if (until && until(s)) return s;
    if (entry.rebus) {
      assert.equal(s.paused, 'rebus', 'a riddle door is open');
      await shot(page, 'rebus-' + s.block);
      await page.tap(`#ov [data-choice="${entry.rebus}"]`);
      continue;
    }
    if (entry.talk !== undefined) {
      assert.equal(s.paused, 'talk', 'a tenant is talking');
      await shot(page, 'locataire-' + s.block);
      await answerTalk(page, entry.talk);
      continue;
    }
    const [keys, count] = entry;
    const input = {};
    for (const k of keys.split('+')) if (k) input[k] = true;
    let left = count;
    while (left > 0) {
      s = await panels(page);
      assert.notEqual(s.paused, 'rebus', 'unexpected riddle panel');
      assert.notEqual(s.paused, 'talk', 'unexpected dialogue');
      if (s.screen !== 'play') return s;
      const done = await page.evaluate(([i, n]) => window.__game.step(i, n), [input, left]);
      left -= done;
      if (SHOTS) {
        s = await state(page);
        if (!s.paused && s.screen === 'play') {
          if (!s.boss && s.hero.act === 'idle') await shot(page, 'salle' + s.room);
          if (s.boss && (s.boss.phase === 3 || ['windup', 'stuck', 'lick', 'pant'].includes(s.boss.state)) && s.boss.t > 4) await shot(page, `boss-phase${s.boss.phase}`);
        }
      }
      if (!done) {
        s = await state(page);
        assert.ok(s.paused || s.screen !== 'play', 'the simulation is stuck');
      }
    }
  }
  return panels(page);
}

// real time, real touch: one tap, then wait for the move to finish
async function touch(page, key, wait = 650) {
  await page.tap(`#pad [data-k="${key}"]`);
  await page.waitForTimeout(wait);
  await panels(page);
}

const tests = [];
const test = (name, fn) => tests.push({ name, fn });

test('single file: code under 250 KB (embedded fonts counted apart), no external reference', async () => {
  const src = fs.readFileSync(FILE, 'utf8');
  const fonts = fs.statSync(path.join(ROOT, 'docs/gfx3/fonts.css')).size;
  assert.ok(Buffer.byteLength(src) - fonts < 250 * 1024, 'code weight ' + (Buffer.byteLength(src) - fonts));
  assert.ok(Buffer.byteLength(src) < 400 * 1024, 'total weight ' + Buffer.byteLength(src));
  assert.ok(!/https?:\/\//.test(src), 'no absolute URL');
  assert.ok(!/<link[^>]+href="(?!data:)|<script[^>]+src=|fetch\(|XMLHttpRequest/.test(src), 'no external asset');
});

test('graphics library and texts are embedded as delivered', async () => {
  const src = fs.readFileSync(FILE, 'utf8');
  for (const f of ['docs/gfx3/gfx.js', 'docs/gfx3/fonts.css']) assert.ok(src.includes(fs.readFileSync(path.join(ROOT, f), 'utf8')), f + ' pasted as is');
  assert.ok(!src.includes('var LOOKS'), 'older libraries are gone');
  assert.ok(src.includes(fs.readFileSync(path.join(ROOT, 'docs/scenario/contenu.json'), 'utf8').trim()), 'contenu.json pasted as is');
});

test('full solution: ten rooms, three riddles, boss, end screen, share', async () => {
  const page = await open(undefined, { share: 'capture' });
  await shot(page, 'titre');
  await page.tap('#play');
  const s = await replay(page);
  assert.equal(s.screen, 'end');
  assert.equal(s.won, true);
  assert.equal(s.boss.hp, 0);
  assert.equal(s.level, 3);
  assert.equal(s.deaths, 0);
  assert.equal(s.squash, 3, 'slugs squashed');
  assert.ok(Object.keys(s.perks.used).length >= 1, 'talked to a tenant');
  await shot(page, 'fin');
  await page.tap('#share');
  await page.waitForFunction(() => window.__msgs.some(m => m.event === 'share'));
  const msgs = await page.evaluate(() => window.__msgs);
  const events = msgs.map(m => m.event);
  for (const e of ['ready', 'start', 'checkpoint', 'boss', 'win', 'share']) assert.ok(events.includes(e), 'event ' + e);
  assert.ok(events.every(e => ['ready', 'start', 'checkpoint', 'death', 'boss', 'win', 'share'].includes(e)));
  assert.equal(events.filter(e => e === 'win').length, 1);
  assert.deepEqual(msgs.filter(m => m.event === 'checkpoint').map(m => m.room), [2, 3, 4, 5, 6, 7, 8, 9, 10]);
  const win = msgs.find(m => m.event === 'win');
  assert.deepEqual(Object.keys(win).sort(), ['deaths', 'event', 'game', 'level', 'source', 'ticks']);
  assert.equal(win.game, 'trois-gorets');
  const shared = await page.evaluate(() => window.__shared);
  assert.equal(shared.length, 1);
  assert.match(shared[0], new RegExp(`${s.charges} € de charges, 0 décès`));
  assert.ok(!/balai|tampon|râteau/i.test(shared[0]), 'no spoiler');
  // a finished game reloads on a clean title screen
  await page.reload();
  await page.waitForTimeout(200);
  assert.equal(await page.locator('#resume').count(), 0);
  await page.context().close();
});

test('the replay is deterministic, and sharing falls back to the clipboard', async () => {
  const run = async () => {
    const page = await open(undefined, { share: 'clipboard' });
    await page.tap('#play');
    const s = await replay(page);
    await page.tap('#share');
    await page.waitForFunction(() => document.getElementById('share').textContent === 'Copié !');
    await page.context().close();
    return [s.ticks, s.charges, s.hp, s.xp];
  };
  assert.deepEqual(await run(), await run());
});

test('real touch in real time: room 1, holding an arrow, then a climb', async () => {
  const page = await open();
  await page.tap('#play');
  await page.waitForTimeout(100);
  await panels(page);
  await touch(page, 'R');
  assert.equal((await state(page)).hero.x, 1, 'one tap, one cell');
  // holding repeats but never walks off a ledge
  const box = await page.locator('#pad [data-k="R"]').boundingBox();
  const cdp = await page.context().newCDPSession(page);
  const point = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
  await touch(page, 'R');
  await touch(page, 'R');
  assert.deepEqual([(await state(page)).hero.x, (await state(page)).hero.floor], [3, 2]);
  for (let i = 0; i < 2; i++) await touch(page, 'R');
  await page.waitForTimeout(600);
  await panels(page);
  assert.equal((await state(page)).room, 2, 'walked out of room 1');
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [point] });
  await page.waitForTimeout(1600);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  let s = await panels(page);
  assert.ok(s.hero.x >= 1, 'held arrow moved the heroine');
  // go to the first ledge and climb it
  for (let i = 0; i < 8 && (await state(page)).hero.x !== 1; i++) await touch(page, (await state(page)).hero.x > 1 ? 'L' : 'R');
  await touch(page, 'U', 900);
  s = await state(page);
  assert.equal(s.hero.floor, 2, 'climbed');
  await page.context().close();
});

test('death: notice, restart at the room entrance with full health', async () => {
  const page = await open();
  await page.evaluate(() => { window.__game.loadLevel(3); window.__game.setAuto(false); });
  await panels(page);
  let s = await state(page);
  for (let i = 0; i < 40 && s.paused !== 'death'; i++) {
    // back and forth over the broken bottles
    await page.evaluate(k => { window.__game.step({ [k]: true }, 1); window.__game.step({}, 20); }, s.hero.x < 3 ? 'R' : 'L');
    s = await state(page);
    if (s.paused === 'radio') s = await panels(page);
  }
  assert.equal(s.paused, 'death');
  assert.equal(s.deaths, 1);
  const charges = s.charges;
  await page.waitForTimeout(100);
  await shot(page, 'deces');
  await page.tap('#ov [data-next]');
  s = await state(page);
  assert.deepEqual([s.room, s.hero.x, s.hp, s.paused], [3, 0, 5, null]);
  assert.equal(s.charges, charges, 'charges stay');
  assert.ok((await page.evaluate(() => window.__msgs)).some(m => m.event === 'death' && m.room === 3));
  await page.context().close();
});

test('boss defeat, then "Rappel !" restarts the arena', async () => {
  const page = await open();
  await page.evaluate(() => { window.__game.loadLevel(10); window.__game.setAuto(false); });
  let s = await panels(page);
  for (let i = 0; i < 400 && s.paused !== 'defeat'; i++) {
    await page.evaluate(() => window.__game.step({}, 10));
    s = await state(page);
    if (s.paused === 'radio') s = await panels(page);
  }
  assert.equal(s.paused, 'defeat');
  for (let i = 0; i < 5 && (await state(page)).paused === 'defeat'; i++) await page.tap('#ov [data-next]');
  s = await state(page);
  assert.deepEqual([s.room, s.hp, s.boss.hp, s.boss.cd.join()], [10, s.maxHp, 20, '0,0,0']);
  await page.context().close();
});

test('reload in the middle of the level resumes at the current room', async () => {
  const page = await open();
  await page.tap('#play');
  await replay(page, { until: s => s.screen === 'play' && s.room === 6 });
  const before = await state(page);
  const save = JSON.parse(await page.evaluate(k => localStorage.getItem(k), KEY));
  assert.equal(save.cp.room, 6);
  await page.reload();
  await page.waitForTimeout(300);
  await page.tap('#resume');
  const s = await panels(page);
  assert.deepEqual([s.room, s.key, s.charges, s.hp], [6, true, before.charges, before.hp]);
  await page.context().close();
});

test('pause stops the game; retry room, restart and sound work', async () => {
  const page = await open();
  await page.tap('#play');
  await panels(page);
  await page.tap('#pauseb');
  await shot(page, 'pause');
  const t = (await state(page)).tick;
  await page.waitForTimeout(400);
  assert.equal((await state(page)).tick, t);
  await page.getByText('Son : activé ♪').tap();
  await page.getByText('Son : coupé ✕').waitFor();
  await page.getByText('Refaire la salle').tap();
  assert.equal((await panels(page)).paused, null);
  await page.tap('#pauseb');
  await restart(page);
  await page.waitForTimeout(100);
  assert.equal((await state(page)).screen, 'intro');
  await page.context().close();
});

test('works without localStorage', async () => {
  const page = await open(undefined, { noStorage: true });
  await page.tap('#play');
  const s = await replay(page);
  assert.equal(s.screen, 'end');
  await page.context().close();
});

test('missing media: silent fallback to the drawn title and synthesised music', async () => {
  // Chromium itself logs one "Failed to load resource" line per missing file; no script can prevent it.
  // Exactly those lines are accepted here (and nothing else, no page error).
  const before = problems.length;
  const page = await open(undefined, { media: { 'cover.jpg': 'media/nope.jpg', 'theme.mp3': 'media/nope.mp3', 'boss.mp3': 'media/nope2.mp3' } });
  await page.tap('#play');
  await panels(page);
  await touch(page, 'R');
  await page.waitForTimeout(500);
  assert.equal((await state(page)).hero.x, 1);
  const logged = problems.splice(before);
  assert.deepEqual(logged.filter(l => l !== 'console: Failed to load resource: net::ERR_FILE_NOT_FOUND'), []);
  assert.ok(logged.length <= 3, 'one line per missing file at most');
  await page.reload();
  await page.waitForTimeout(300);
  assert.equal(await page.locator('#poster.has-cover').count(), 0);
  assert.ok(await page.locator('#drawn canvas').first().isVisible(), 'drawn title shown');
  await shot(page, 'titre-sans-media');
  problems.splice(before);
  await page.context().close();
});

test('every media file in 404: controls keep a glyph and a plain fill, the level can be finished', async () => {
  const before = problems.length;
  const page = await open(undefined, { init: () => { window.TG_MEDIA = new Proxy({}, { get: (_, k) => 'media/nope/' + String(k) }); } });
  await page.tap('#play');
  await panels(page);
  const look = () => page.evaluate(() => [...document.querySelectorAll('#pad button, #pauseb')].map(b => {
    const c = getComputedStyle(b), r = b.getBoundingClientRect();
    const glyph = getComputedStyle(b, '::before').content.replace(/["\uFE0E]|none|normal/g, '') || b.textContent.replace(/\uFE0E/g, '').trim();
    return [glyph, parseFloat(c.fontSize) > 0 || getComputedStyle(b, '::before').content !== 'none', c.backgroundColor !== 'rgba(0, 0, 0, 0)', r.width >= 44 && b.checkVisibility()];
  }));
  const buttons = await look();
  assert.deepEqual(buttons.map(b => b[0]), ['\u23F8', '\u25C0', '\u25B6', '\u25B2', '\u25BC', '\u270A']);
  assert.ok(buttons.every(b => b[1] && b[2] && b[3]), JSON.stringify(buttons));
  await shot(page, 'sans-media');
  await touch(page, 'R');
  assert.equal((await state(page)).hero.x, 1);
  await page.tap('#pauseb');
  await restart(page);
  const s = await replay(page);
  assert.equal(s.screen, 'end');
  const logged = problems.splice(before);
  assert.deepEqual(logged.filter(l => l !== 'console: Failed to load resource: net::ERR_FILE_NOT_FOUND'), []);
  await page.context().close();
});

test('a picture that never answers cannot hold the loading screen', async () => {
  const server = require('node:http').createServer(() => { /* never answers */ });
  await new Promise(ok => server.listen(0, '127.0.0.1', ok));
  const base = `http://127.0.0.1:${server.address().port}/`;
  const started = Date.now();
  const page = await open(undefined, { media: { 'atlas-deco.webp': base + 'a.webp', 'ui/btn-left.webp': base + 'b.webp' }, allow: base });
  const ms = Date.now() - started;
  assert.ok(ms > 5000 && ms < 12000, 'ready after ' + ms + ' ms');
  assert.ok(await page.locator('#load').isHidden());
  assert.ok(await page.evaluate(() => document.documentElement.classList.contains('noimg-left')));
  await page.context().close();
  server.closeAllConnections(); server.close();
});

test('start-up waits for one backdrop only; music is asked for once ready', async () => {
  const page = await open(undefined, { init: () => {
    window.__asked = [];
    const d = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src');
    Object.defineProperty(HTMLImageElement.prototype, 'src', { configurable: true, get: d.get, set(v) { window.__asked.push([String(v).split('media/')[1] || v, !!(window.__game && window.__game.ready)]); d.set.call(this, v); } });
    const A = window.Audio;
    window.Audio = function () { window.__asked.push(['audio', !!(window.__game && window.__game.ready)]); return new A(); };
  } });
  await page.waitForTimeout(500);
  const asked = await page.evaluate(() => window.__asked);
  const bg = asked.filter(a => /^bg-/.test(a[0]));
  assert.deepEqual(bg.filter(a => !a[1]).map(a => a[0]), ['bg-cave.webp']);
  assert.equal(bg[1][0], 'bg-cave2.webp', 'next backdrop first');
  assert.equal(new Set(bg.map(a => a[0])).size, 7);
  assert.ok(asked.filter(a => a[0] === 'audio').every(a => a[1]));
  await page.context().close();
});

test('a key tapped at the start of a long move is not lost', async () => {
  const page = await roomAt(1);
  await run(page, 'R', 20);
  await page.evaluate(() => { window.__game.step({ U: true }, 1); window.__game.step({ R: true }, 1); window.__game.step({}, 30); });
  const s = await state(page);
  assert.deepEqual([s.hero.floor, s.hero.x], [2, 3], 'climbed, then walked: ' + JSON.stringify(s.hero));
  await page.context().close();
});

test('the key room cannot be left without the key', async () => {
  const page = await open();
  await page.tap('#play');
  await replay(page, { until: s => s.screen === 'play' && s.room === 5 });
  await answerKeyless(page);
  await page.context().close();
});

test('a bought service survives death and retry', async () => {
  const page = await roomAt(2);
  await run(page, 'R', 20);
  await page.evaluate(() => window.__game.step({ A: true }, 1));
  await answerTalk(page, true);
  assert.equal((await state(page)).perks.shield, true);
  await page.tap('#pauseb');
  await page.getByText('Refaire la salle').tap();
  assert.equal((await panels(page)).perks.shield, true, 'after a retry');
  // the shield taken into the arena is given back after a defeat
  await resumeAt(page, { room: 10, perks: { shield: true } });
  let s = await panels(page);
  let used = false;
  for (let i = 0; i < 600 && s.paused !== 'defeat'; i++) {
    await page.evaluate(() => window.__game.step({}, 10));
    s = await state(page);
    if (s.paused === 'radio') s = await panels(page);
    used = used || !s.perks.shield;
  }
  assert.ok(used, 'the shield was used');
  for (let i = 0; i < 5 && (await state(page)).paused === 'defeat'; i++) await page.tap('#ov [data-next]');
  assert.equal((await state(page)).perks.shield, true);
  await page.context().close();
});

test('healing at full health is neither consumed nor billed', async () => {
  const page = await roomAt(9);
  await run(page, 'R', 20);
  await page.evaluate(() => window.__game.step({ A: true }, 1));
  let s = await state(page);
  assert.equal(s.block, 'kunoichi');
  const charges = s.charges;
  await answerTalk(page, true);
  s = await state(page);
  assert.deepEqual([s.charges, s.perks.used.kunoichi], [charges, undefined]);
  // hurt, the same offer works
  await resumeAt(page, { room: 9, hp: 3 });
  await run(page, 'R', 20);
  await page.evaluate(() => window.__game.step({ A: true }, 1));
  await answerTalk(page, true);
  s = await state(page);
  assert.deepEqual([s.hp, s.perks.used.kunoichi], [5, 1]);
  await page.context().close();
});

test('the share text can be copied by hand', async () => {
  const page = await open(undefined, { share: 'manual' });
  await page.tap('#play');
  await replay(page);
  await page.tap('#share');
  const box = page.locator('#ov textarea[readonly]');
  await box.waitFor();
  const r = await box.evaluate(t => {
    const e = new MouseEvent('contextmenu', { bubbles: true, cancelable: true });
    t.dispatchEvent(e);
    return [t.value.includes('Fais pire'), t.selectionStart === 0 && t.selectionEnd === t.value.length, e.defaultPrevented];
  });
  assert.deepEqual(r, [true, true, false]);
  await page.context().close();
});

test('erasing a game takes a second tap', async () => {
  const page = await roomAt(3);
  await page.tap('#pauseb');
  await page.getByText('Recommencer le niveau').tap();
  assert.equal((await state(page)).room, 3);
  await page.getByText('Effacer la partie ?').waitFor();
  await page.reload();
  await page.waitForFunction(() => window.__game.ready);
  await page.tap('#play');
  assert.equal((await state(page)).screen, 'title', 'title screen too');
  await page.tap('#play');
  assert.equal((await state(page)).screen, 'intro');
  await page.context().close();
});

test('music: a refused file falls back to the synth, a late refusal is ignored, audio resumes', async () => {
  const refuse = () => {
    const A = window.AudioContext;
    window.AudioContext = function () { return (window.__ac = new A()); };
    HTMLMediaElement.prototype.play = function () { return Promise.reject(new DOMException('no', 'NotAllowedError')); };
  };
  let page = await open(undefined, { init: refuse });
  await page.waitForTimeout(400);
  await page.tap('#play');
  await panels(page);
  await page.waitForTimeout(200);
  assert.equal((await page.evaluate(() => window.__game.audio)).mode, 'synth:theme');
  await page.evaluate(() => window.__ac.suspend());
  await page.tap('#pauseb');
  await page.waitForTimeout(200);
  assert.equal((await page.evaluate(() => window.__game.audio)).ac, 'running');
  await page.context().close();
  page = await open(undefined, { init: () => {
    HTMLMediaElement.prototype.play = function () {
      return /theme/.test(this.src) ? new Promise((_, no) => setTimeout(() => no(new DOMException('x', 'AbortError')), 600)) : Promise.resolve();
    };
  } });
  await page.waitForTimeout(400);
  await page.tap('#play');
  await panels(page);
  await page.evaluate(() => window.__game.loadLevel(10));
  await page.tap('#ov [data-next]');
  await page.waitForTimeout(900);
  assert.equal((await page.evaluate(() => window.__game.audio)).mode, 'file:boss');
  await page.context().close();
});

test('nothing is redrawn behind a panel; the radio runs at about 10 pictures a second', async () => {
  const page = await open();
  const drawn = async ms => {
    const a = await page.evaluate(() => window.__game.draws);
    await page.waitForTimeout(ms);
    return (await page.evaluate(() => window.__game.draws)) - a;
  };
  await page.tap('#play');
  await page.tap('#ov button.alt');
  await page.tap('#ov [data-next]');
  assert.equal((await state(page)).paused, 'radio');
  const radio = await drawn(1000);
  assert.ok(radio >= 3 && radio <= 12, 'radio: ' + radio);
  await panels(page);
  assert.ok(await drawn(600) > 15, 'play animates');
  await page.tap('#pauseb');
  await page.waitForTimeout(100);
  assert.equal(await drawn(500), 0);
  await page.context().close();
});

test('the pause sheet shows the real strength', async () => {
  const page = await roomAt(6);
  await run(page, '', 0).catch(() => {});
  await page.evaluate(() => window.__game.step({ A: true }, 1));
  assert.equal((await state(page)).block, 'mecano');
  await answerTalk(page, true);
  await page.tap('#pauseb');
  assert.match(await page.locator('#ov .card').textContent(), /Force 2/);
  await page.context().close();
});

for (const viewport of [{ width: 320, height: 568 }, { width: 430, height: 932 }]) {
  test(`${viewport.width}x${viewport.height}: no scroll, touch targets, panels inside the screen`, async () => {
    const page = await open(viewport);
    const check = async (label, min = 44) => {
      const bad = await page.evaluate(({ min }) => {
        const out = [];
        const d = document.documentElement;
        if (d.scrollWidth > innerWidth || d.scrollHeight > innerHeight) out.push('page scrolls');
        for (const e of document.querySelectorAll('button,#cv,.card')) {
          const r = e.getBoundingClientRect();
          if (!r.width || !e.checkVisibility()) continue;
          const covered = e.closest('#pad,#hud,#dlg,#stage') && (!document.getElementById('ov').hidden || !document.getElementById('radio').hidden || !document.getElementById('title').hidden);
          if (covered) continue;
          if (r.left < -0.5 || r.top < -0.5 || r.right > innerWidth + 0.5 || r.bottom > innerHeight + 0.5) out.push('outside: ' + (e.textContent || e.id).slice(0, 30) + ' ' + Math.round(r.bottom));
          const need = e.closest('#pad,#skills') ? 56 : min;
          if (e.tagName === 'BUTTON' && (r.width < need - 0.5 || r.height < need - 0.5)) out.push(`small: ${e.textContent.slice(0, 20)} ${r.width}x${r.height}`);
        }
        return out;
      }, { min });
      assert.deepEqual(bad, [], label);
    };
    await check('title');
    await page.tap('#play');
    await check('intro');
    await page.tap('#ov button.alt');
    await check('syndic notice');
    await page.tap('#ov [data-next]');
    await check('radio');
    await panels(page);
    await check('play');
    await page.tap('#pauseb');
    await check('pause');
    await page.tap('#ov [data-next]');
    await page.tap('#pauseb');
    await restart(page);
    const s = await replay(page, { until: st => st.paused === 'rebus' });
    assert.equal(s.paused, 'rebus');
    await check('riddle');
    await page.tap('#ov button.pk');
    await page.tap('#ov [data-choice="serpillière"]');
    await check('riddle after a wrong answer');
    await page.evaluate(() => { window.__game.loadLevel(2); window.__game.setAuto(false); });
    await settle(page, 2);
    await run(page, 'R', 20);
    await page.evaluate(() => window.__game.step({ A: true }, 1));
    assert.equal((await state(page)).paused, 'talk');
    await check('tenant talk');
    for (let i = 0; i < 8 && !(await page.locator('#ov [data-yes]').count()); i++) await page.tap('#ov [data-next]');
    await check('tenant offer');
    await answerTalk(page, false);
    await page.evaluate(() => window.__game.loadLevel(10));
    await check('boss intro');
    await page.tap('#ov [data-next]');
    await panels(page);
    await check('boss fight');
    await page.tap('#pauseb');
    await page.tap('#ov [data-next]');
    await page.evaluate(() => window.__game.loadLevel(1));
    await panels(page);
    await page.tap('#pauseb');
    await restart(page);
    await replay(page, { until: st => st.paused === 'loot' });
    await page.context().close();
  });
}

test('every media file goes through M()', async () => {
  const page = await open(undefined, { media: { 'cover.jpg': 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7' } });
  assert.deepEqual(await page.evaluate(() => [M('cover.jpg').slice(0, 10), M('theme.mp3')]), ['data:image', 'media/theme.mp3']);
  assert.equal(await page.locator('#poster.has-cover').count(), 1);
  await page.context().close();
});

// from the entrance of the key room: skip the key, try to leave, come back for it
async function answerKeyless(page) {
  await page.evaluate(() => window.__game.setAuto(false));
  const i = SOLUTION.seq.findIndex(e => e.rebus);
  await panels(page);
  await settle(page, 2);
  let s = await run(page, 'U R R', 16);
  s = await wait(page, st => st.hero.floor === 1 || st.hero.x === 3);
  await run(page, 'R R', 20);
  s = await run(page, 'R', 20);
  assert.equal(s.paused, 'rebus', 'at the door without the key: ' + JSON.stringify(s.hero));
  await page.tap('#ov [data-choice="balai"]');
  s = await run(page, 'R', 24);
  assert.deepEqual([s.room, s.key, s.hero.x, s.hero.floor], [5, false, 5, 1], 'refused');
  s = await run(page, 'L U', 24);
  s = await run(page, 'A', 16);
  assert.equal(s.key, true, 'back for the key: ' + JSON.stringify(s.hero));
  s = await run(page, 'R R R', 24);
  s = await settle(page, 30);
  assert.equal(s.room, 6, 'and out: ' + JSON.stringify(s.hero));
}

// a room driven by hand: fixed ticks, panels closed through the interface
async function roomAt(n) {
  const page = await open();
  await page.evaluate(k => { window.__game.loadLevel(k); window.__game.setAuto(false); }, n);
  await settle(page, 2);                        // calls that ring on arrival are answered first
  return page;
}
// let n ticks really run, answering whatever rings in between
async function settle(page, n) {
  for (let left = n; left > 0;) {
    const s = await panels(page);
    if (s.paused) return s;
    left -= await page.evaluate(k => window.__game.step({}, k), left);
  }
  return panels(page);
}
async function run(page, keys, ticks = 18) {
  for (const k of keys.split(' ')) {
    await panels(page);
    await page.evaluate(k => window.__game.step({ [k]: true }, 1), k);
    await settle(page, ticks);
  }
  return panels(page);
}
async function wait(page, pred, max = 600) {
  for (let i = 0; i < max; i++) {
    const s = await panels(page);
    if (pred(s)) return s;
    await page.evaluate(() => window.__game.step({}, 1));
  }
  assert.fail('condition never met: ' + JSON.stringify(await state(page)));
}

test('zombie: contact costs 1 PV and pushes back, two hits take her apart', async () => {
  const page = await roomAt(6);
  await run(page, 'U A L', 20);                 // pull the lever, come back down
  let s = await wait(page, st => st.hp < st.maxHp, 900).catch(() => null) || await state(page);
  if (s.hp === s.maxHp) s = await run(page, 'R R R', 20);
  assert.equal(s.hp, s.maxHp - 1);
  for (let i = 0; i < 2; i++) {
    s = await wait(page, st => Math.abs(st.foes[0].x - st.hero.x) <= 1 && st.foes[0].state !== 'hit' && st.hero.act === 'idle', 900);
    s = await run(page, 'A', 8);
    if (i === 0) assert.equal(s.foes[0].hp, 1);
  }
  assert.equal(s.foes[0].state, 'dead');
  await page.context().close();
});

test('cabaret rats: a tip to walk past, a telegraphed hit, two hits during the pose', async () => {
  const page = await roomAt(7);
  let s = await run(page, 'R');
  const before = s.charges;
  s = await run(page, 'R');
  assert.deepEqual([s.hero.x, s.charges, s.hp], [1, before + 20, s.maxHp], 'bounced, billed, not hurt');
  s = await wait(page, st => st.foes[0].state === 'tele');
  await shot(page, 'cabaret');
  s = await wait(page, st => st.hp < st.maxHp);
  assert.equal(s.hp, s.maxHp - 1);
  s = await wait(page, st => st.foes[0].state === 'idle' && st.foes[0].t % 102 < 75 && st.hero.act === 'idle');
  s = await run(page, 'A', 9);
  assert.equal(s.foes[0].state, 'dead', 'studded sticks: one hit');
  await page.context().close();
});

test('slugs: sliming from the side, squashed by a jump or by a falling slab', async () => {
  let page = await roomAt(8);
  let s = await run(page, 'R');
  s = await wait(page, st => st.foes[0].x === 3 && st.hero.act === 'idle');
  s = await run(page, 'U', 20);                 // climb or jump: get level with it
  await page.context().close();
  page = await roomAt(5);
  s = await run(page, 'R R', 20);
  assert.equal(s.hp, s.maxHp - 1, 'slimed');
  assert.equal(s.foes[0].state !== 'dead', true);
  await page.context().close();
  page = await roomAt(5);
  s = await run(page, 'U R R', 16);
  s = await wait(page, st => st.foes[0].state === 'dead');
  assert.equal(s.squash, 1);
  await page.context().close();
  page = await roomAt(9);
  s = await run(page, 'U R R R', 16);
  s = await wait(page, st => st.foes[0].state === 'dead');
  assert.equal(s.squash, 1);
  await page.context().close();
});

test('the stamp crushes the two arena slugs', async () => {
  const page = await roomAt(10);
  await page.evaluate(() => window.__game.step({ 1: true }, 1));
  let s = await state(page);
  // bring him to phase 2 with the solo, then let him stamp while the heroine parries
  for (let i = 0; i < 3000 && s.boss.slugs === 2; i++) {
    const open_ = ['stuck', 'stun', 'pant', 'lick'].includes(s.boss.state);
    const d = Math.abs(s.boss.x - s.hero.x);
    const k = s.boss.cd[0] === 0 ? '1' : s.boss.cd[1] === 0 && s.hp < 4 ? '2' : open_ && d === 1 && s.boss.phase === 1 ? 'A' : 'D';
    await page.evaluate(k => window.__game.step({ [k]: true }, 3), k);
    await page.evaluate(() => window.__game.step({}, 1));
    s = await panels(page);
    if (s.paused === 'defeat') break;
  }
  assert.ok(s.boss.slugs < 2, 'at least one slug under the stamp, got ' + s.boss.slugs);
  assert.equal(s.squash, 0, 'his work does not count for her');
  await page.context().close();
});

const tenantRooms = { biker: [2, 'R'], host: [5, ''], mecano: [6, 'R'], oni: [7, 'U'], bunny: [8, 'R U'], kunoichi: [9, 'R'] };

test('tenants: six visual-novel talks, each service once', async () => {
  for (const [id, [room, route]] of Object.entries(tenantRooms)) {
    const page = await roomAt(room);
    let s = route ? await run(page, route, 20) : await state(page);
    const before = s;
    await page.evaluate(() => window.__game.step({ A: true }, 1));
    s = await state(page);
    assert.deepEqual([s.paused, s.block], ['talk', id]);
    await shot(page, 'locataire-' + id);
    await answerTalk(page, true);
    s = await state(page);
    assert.equal(s.perks.used[id], id === 'kunoichi' || id === 'oni' ? undefined : 1, id);
    if (id === 'biker') assert.equal(s.perks.shield, true);
    if (id === 'host') assert.deepEqual([s.perks.hint, s.charges], [true, before.charges + 15]);
    if (id === 'mecano') assert.deepEqual([s.perks.dmg, s.charges], [1, before.charges + 25]);
    if (id === 'oni') assert.equal(s.charges, before.charges, 'full health: nothing sold');
    if (id === 'bunny') assert.ok(s.charges === 0 || s.charges === before.charges * 2, 'double or nothing');
    await panels(page);
    await settle(page, 20);
    await page.evaluate(() => window.__game.step({ A: true }, 1));
    s = await state(page);
    assert.equal(s.paused, 'talk');
    if (id !== 'kunoichi' && id !== 'oni') assert.equal(await page.locator('#ov [data-yes]').count(), 0, 'once only');
    await page.context().close();
  }
});

test('the host\'s hint marks the right answer at the next riddle door', async () => {
  const page = await roomAt(5);
  await page.evaluate(() => window.__game.step({ A: true }, 1));
  await answerTalk(page, true);
  await run(page, 'U R R', 16);
  await wait(page, st => st.hero.floor === 1 || st.hero.x === 3);
  await run(page, 'A R', 20);
  const s = await run(page, 'R', 20);
  assert.deepEqual([s.paused, s.rebusTip], ['rebus', true]);
  assert.equal(await page.locator('#ov [data-choice="balai"]').textContent(), '★ balai');
  await page.context().close();
});

test('gambling is seeded', async () => {
  const once_ = async () => {
    const page = await roomAt(8);
    await run(page, 'R U', 20);
    await page.evaluate(() => window.__game.step({ A: true }, 1));
    await answerTalk(page, true);
    const s = await state(page);
    await page.context().close();
    return s.charges;
  };
  assert.equal(await once_(), await once_());
});

test('clutter: four to eight objects per room, all known, one remark per room', async () => {
  const src = fs.readFileSync(FILE, 'utf8');
  const ids = require('../docs/scenario/contenu.json').fouillis.map(f => f.id);
  const lists = [...src.matchAll(/deco: \[(\[.*\])\]/g)].map(m => [...m[1].matchAll(/'(\w+)'/g)].map(x => x[1]));
  assert.equal(lists.length, 10);
  for (const l of lists) assert.ok(l.length >= 4 && l.length <= 8 && l.every(i => ids.includes(i)), l.join());
});

test('boss skills: tap, numbered cooldown', async () => {
  const page = await open();
  await page.evaluate(() => window.__game.loadLevel(10));
  await page.tap('#ov [data-next]');
  await panels(page);
  await page.tap('#skills [data-skill="1"]');
  await page.waitForTimeout(250);
  const s = await state(page);
  assert.equal(s.boss.hp, 16);
  assert.ok(s.boss.cd[0] > 300);
  assert.match(await page.locator('#skills [data-skill="1"] i').textContent(), /^1[12]$/);
  await page.context().close();
});

(async () => {
  browser = await chromium.launch();
  let failed = 0;
  for (const t of tests) {
    const before = problems.length;
    try {
      await t.fn();
      assert.deepEqual(problems.slice(before), [], 'console errors or unexpected requests');
      console.log('ok   ' + t.name);
    } catch (e) {
      failed++;
      console.log('FAIL ' + t.name + '\n     ' + String(e.stack || e).split('\n').slice(0, 8).join('\n     '));
    }
    for (const c of browser.contexts()) await c.close();
  }
  await browser.close();
  console.log(`${tests.length - failed}/${tests.length} passed, weight ${fs.statSync(FILE).size} bytes`);
  process.exit(failed ? 1 : 0);
})();
