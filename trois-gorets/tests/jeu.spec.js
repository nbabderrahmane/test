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
const SHOTS = process.env.SHOTS ? path.join(__dirname, 'shots') : '';
const SOLUTION = require('./solution.json');
const KEY = 'tg:v1';

let browser;
const problems = [];   // console errors, page errors, unexpected requests (all pages)

async function open(viewport = { width: 390, height: 844 }, opts = {}) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
  await context.addInitScript(({ noStorage, media, share }) => {
    window.__msgs = []; window.__shared = [];
    window.addEventListener('message', e => { if (e.data && e.data.source === 'mini-jeu') window.__msgs.push(e.data); });
    if (media) window.TG_MEDIA = media;
    if (share === 'capture') Object.defineProperty(navigator, 'share', { configurable: true, value: t => { window.__shared.push(t.text); return Promise.resolve(); } });
    if (share === 'clipboard') {
      Object.defineProperty(navigator, 'share', { configurable: true, value: undefined });
      Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: t => { window.__shared.push(t); return Promise.resolve(); } } });
    }
    if (noStorage) {
      const boom = () => { throw new Error('storage disabled'); };
      Storage.prototype.getItem = boom; Storage.prototype.setItem = boom; Storage.prototype.removeItem = boom;
    }
  }, { noStorage: !!opts.noStorage, media: opts.media || null, share: opts.share || null });
  const page = await context.newPage();
  page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') problems.push('console: ' + m.text()); });
  page.on('pageerror', e => problems.push('page: ' + e.message));
  page.on('request', r => {
    const u = r.url();
    const local = u === URL || u.startsWith(pathToFileURL(path.join(ROOT, 'media')).href + '/') || u.startsWith('data:');
    if (!local) problems.push('request: ' + u);
  });
  await page.goto(URL);
  await page.waitForFunction(() => window.__game && window.__game.ready);
  await page.waitForTimeout(250);
  return page;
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
    if (s.paused === 'rebus') return s;
    if (s.paused === 'radio') { if (SHOTS && !taken.has('radio')) await page.waitForTimeout(1500); await shot(page, 'radio'); await page.tap('#radio button.alt'); }
    else {
      await shot(page, { big: s.block === 's01' ? 'syndic' : 'syndic-' + s.block, boss: 'boss-vs', loot: 'butin', death: 'deces', victory: 'victoire', defeat: 'defaite' }[s.paused] || s.paused);
      await page.tap('#ov [data-next]');
    }
  }
  return state(page);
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
    const [keys, count] = entry;
    const input = {};
    for (const k of keys.split('+')) if (k) input[k] = true;
    let left = count;
    while (left > 0) {
      s = await panels(page);
      assert.notEqual(s.paused, 'rebus', 'unexpected riddle panel');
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

test('single file under 250 KB, no external reference', async () => {
  const src = fs.readFileSync(FILE, 'utf8');
  assert.ok(Buffer.byteLength(src) < 250 * 1024, 'weight ' + Buffer.byteLength(src));
  assert.ok(!/https?:\/\//.test(src), 'no absolute URL');
  assert.ok(!/<link[^>]+href="(?!data:)|<script[^>]+src=|fetch\(|XMLHttpRequest/.test(src), 'no external asset');
});

test('graphics library and texts are embedded as delivered', async () => {
  const src = fs.readFileSync(FILE, 'utf8');
  assert.ok(src.includes(fs.readFileSync(path.join(ROOT, 'docs/gfx/gfx.js'), 'utf8')), 'gfx.js pasted as is');
  assert.ok(src.includes(fs.readFileSync(path.join(ROOT, 'docs/gfx2/gfx2.js'), 'utf8')), 'gfx2.js pasted as is');
  assert.ok(src.includes(fs.readFileSync(path.join(ROOT, 'docs/scenario/contenu.json'), 'utf8').trim()), 'contenu.json pasted as is');
});

test('full solution: eight rooms, two riddles, boss, end screen, share', async () => {
  const page = await open(undefined, { share: 'capture' });
  await shot(page, 'titre');
  await page.tap('#play');
  const s = await replay(page);
  assert.equal(s.screen, 'end');
  assert.equal(s.won, true);
  assert.equal(s.boss.hp, 0);
  assert.equal(s.level, 3);
  assert.equal(s.deaths, 0);
  await shot(page, 'fin');
  await page.tap('#share');
  await page.waitForFunction(() => window.__msgs.some(m => m.event === 'share'));
  const msgs = await page.evaluate(() => window.__msgs);
  const events = msgs.map(m => m.event);
  for (const e of ['ready', 'start', 'checkpoint', 'boss', 'win', 'share']) assert.ok(events.includes(e), 'event ' + e);
  assert.ok(events.every(e => ['ready', 'start', 'checkpoint', 'death', 'boss', 'win', 'share'].includes(e)));
  assert.equal(events.filter(e => e === 'win').length, 1);
  assert.deepEqual(msgs.filter(m => m.event === 'checkpoint').map(m => m.room), [2, 3, 4, 5, 6, 7, 8]);
  const win = msgs.find(m => m.event === 'win');
  assert.deepEqual(Object.keys(win).sort(), ['deaths', 'event', 'game', 'level', 'source', 'ticks']);
  assert.equal(win.game, 'trois-gorets');
  const shared = await page.evaluate(() => window.__shared);
  assert.equal(shared.length, 1);
  assert.match(shared[0], new RegExp(`${s.charges} € de charges, 0 décès`));
  assert.ok(!/balai|tampon/i.test(shared[0]), 'no spoiler');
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
  await page.evaluate(() => { window.__game.loadLevel(8); window.__game.setAuto(false); });
  let s = await panels(page);
  for (let i = 0; i < 400 && s.paused !== 'defeat'; i++) {
    await page.evaluate(() => window.__game.step({}, 10));
    s = await state(page);
    if (s.paused === 'radio') s = await panels(page);
  }
  assert.equal(s.paused, 'defeat');
  for (let i = 0; i < 5 && (await state(page)).paused === 'defeat'; i++) await page.tap('#ov [data-next]');
  s = await state(page);
  assert.deepEqual([s.room, s.hp, s.boss.hp, s.boss.cd.join()], [8, s.maxHp, 20, '0,0,0']);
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
  await page.getByText('Recommencer le niveau').tap();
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
    await page.getByText('Recommencer le niveau').tap();
    const s = await replay(page, { until: st => st.paused === 'rebus' });
    assert.equal(s.paused, 'rebus');
    await check('riddle');
    await page.tap('#ov button.pk');
    await page.tap('#ov [data-choice="serpillière"]');
    await check('riddle after a wrong answer');
    await page.evaluate(() => window.__game.loadLevel(8));
    await check('boss intro');
    await page.tap('#ov [data-next]');
    await panels(page);
    await check('boss fight');
    await page.tap('#pauseb');
    await page.tap('#ov [data-next]');
    await page.evaluate(() => window.__game.loadLevel(1));
    await panels(page);
    await page.tap('#pauseb');
    await page.getByText('Recommencer le niveau').tap();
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

test('boss skills: tap, numbered cooldown', async () => {
  const page = await open();
  await page.evaluate(() => window.__game.loadLevel(8));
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
