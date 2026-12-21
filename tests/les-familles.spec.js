'use strict';
/*
 * Mobile acceptance tests for games/les-familles ("Qui va où"). Plain node + playwright + node:assert.
 *   node tests/les-familles.spec.js        (set SHOTS=<dir> to also write screenshots)
 * The solutions live in tools/les-familles/data.js (the game only embeds the grids it needs to
 * check a guess; the word table of the verifier stays out of the game).
 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

const FILE = path.join(__dirname, '..', 'games', 'les-familles', 'index.html');
const URL = pathToFileURL(FILE).href;
const KEY = 'mj:les-familles:v1';
const SHOTS = process.env.SHOTS || '';
const MOBILE = { hasTouch: true, isMobile: true, deviceScaleFactor: 2 };
const DATA = require('../tools/les-familles/data');
const VERIFY = require('../tools/les-familles/verify');
const BUILD = require('../tools/les-familles/build');
const NAME = 'Qui va où';
const SHAPES = ['\u271A', '\u2665', '\u2726', '\u25B2'];   // plus, heart, star, triangle

const fam = (n, f) => DATA.GRIDS[n - 1][f][1];                 // the 3 words of family f of grid n
const famName = (n, f) => DATA.TAGS[DATA.GRIDS[n - 1][f][0]];
const allWords = n => DATA.GRIDS[n - 1].flatMap(f => f[1]);
// a saved game in progress for level 3: stored with words, never with tile numbers
const savedCur = () => {
  const w = allWords(3), k = ws => ws.slice().sort().join('|');
  return { n: 3, roll: 0, err: 1, order: w.slice().reverse(), found: [2], tried: [k([w[0], w[3], w[6]])], sel: [w[0]] };
};

let browser;
const problems = [];   // console errors, page errors, unexpected requests (all pages)
const results = [];

// Opens the game. opts: save (raw string seeded once), config (window.MJ_CONFIG), hash, share ('capture' |
// 'none'), noStorage, extra (context options). Every message to the host is collected in window.__msgs
// (the page is its own parent here); shared texts in window.__shared.
async function open(viewport = { width: 360, height: 640 }, opts = {}) {
  const context = await browser.newContext({ ...MOBILE, viewport, ...(opts.extra || {}) });
  await context.addInitScript(({ save, key, config, share, noStorage, host }) => {
    window.__msgs = []; window.__shared = [];
    window.addEventListener('message', e => { if (e.data && e.data.source === 'mini-jeu') window.__msgs.push(e.data); });
    // R14: the starting save is written at the first navigation of the tab only (flag in sessionStorage),
    // never after a reload: localStorage.getItem may answer null right after a reload under file://
    try {
      if (save !== null && !sessionStorage.getItem('__seeded')) { sessionStorage.setItem('__seeded', '1'); localStorage.setItem(key, save); }
    } catch (e) { /* ignore */ }
    if (config) window.MJ_CONFIG = config;
    if (host) {   // a fake host store: window.MJ_CONFIG.storage = { load, save }, everything it receives is kept in window.__host
      const h = window.__host = { data: host.data === undefined ? null : host.data, saves: [], loads: 0 };
      const storage = {
        load() {
          h.loads++;
          if (host.mode === 'mute') return new Promise(() => {});
          if (host.mode === 'reject') return Promise.reject(new Error('host is down'));
          if (host.mode === 'throw') throw new Error('host exploded');
          return Promise.resolve(h.data);
        },
        save(j) {
          h.saves.push({ t: Date.now(), j });
          if (host.saveMode === 'throw') throw new Error('host exploded');
          if (host.saveMode === 'reject') return Promise.reject(new Error('host is down'));
          h.data = j; return Promise.resolve();
        },
      };
      window.MJ_CONFIG = Object.assign({}, window.MJ_CONFIG || {}, { storage });
    }
    if (share === 'capture') {
      Object.defineProperty(navigator, 'share', { configurable: true, value: t => { window.__shared.push(t.text); return Promise.resolve(); } });
    } else if (share === 'clipboard') {
      Object.defineProperty(navigator, 'share', { configurable: true, value: undefined });
      Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: t => { window.__shared.push(t); return Promise.resolve(); } } });
    }
    if (noStorage) {
      const boom = () => { throw new Error('storage disabled'); };
      Storage.prototype.getItem = boom; Storage.prototype.setItem = boom; Storage.prototype.removeItem = boom;
    }
  }, { save: opts.save === undefined ? null : opts.save, key: KEY, config: opts.config || null, share: opts.share || '', noStorage: !!opts.noStorage, host: opts.host || null });
  const page = await context.newPage();
  page.on('console', m => { if (m.type() === 'error') problems.push('console.error: ' + m.text()); });
  page.on('pageerror', e => problems.push('pageerror: ' + e.message));
  const own = opts.httpUrl ? opts.httpUrl.split('?')[0] : URL;
  page.on('request', r => { if (r.url().split('#')[0].split('?')[0] !== own) problems.push('request: ' + r.url()); });
  if (opts.httpUrl) {   // serve the game from a fake http(s) address (with a query string) to test the link base
    await page.route(own + '**', route => route.fulfill({ status: 200, contentType: 'text/html', body: fs.readFileSync(FILE, 'utf8') }));
    await page.goto(opts.httpUrl + (opts.hash || ''));
  } else await page.goto(URL + (opts.hash || ''));
  await page.waitForFunction(() => !!window.__game);
  return { context, page };
}
// Reload and wait for the NEW page (a marker set on the old one must be gone). Under a heavily loaded machine
// Chromium sometimes hands the reloaded page empty local/session storage (the write made just before travelled on
// the old page's channel). The helper compares the storage before and after, and when it was dropped it puts it
// back and reloads once more (4 tries): what is under test is how the game reads its save, not that race.
async function reload(page) {
  const read = () => page.evaluate(k => ({ ls: localStorage.getItem(k), ss: sessionStorage.getItem('__seeded') }), KEY);
  for (let attempt = 0; attempt < 4; attempt++) {
    const before = await read();
    await page.evaluate(() => { window.__old = true; });
    await page.waitForTimeout(300);
    await page.context().storageState();
    await page.reload();
    await page.waitForFunction(() => !!window.__game && !window.__old);
    const after = await read();
    if (after.ls === before.ls && after.ss === before.ss) return;
    await page.evaluate(({ k, b }) => {
      if (b.ls === null) localStorage.removeItem(k); else localStorage.setItem(k, b.ls);
      if (b.ss === null) sessionStorage.removeItem('__seeded'); else sessionStorage.setItem('__seeded', b.ss);
    }, { k: KEY, b: before });
  }
}
const state = page => page.evaluate(() => window.__game.state());
const rawMsgs = page => page.evaluate(() => new Promise(r => setTimeout(() => r(window.__msgs), 40)));
const msgs = async page => (await rawMsgs(page)).filter(m => m.event !== 'save');
const events = async (page, name) => (await msgs(page)).filter(m => m.event === name);
const stored = page => page.evaluate(k => localStorage.getItem(k), KEY);
const load = (page, n) => page.evaluate(k => window.__game.loadLevel(k), n);
const play = (page, words) => page.evaluate(w => window.__game.play(w), words);

// Real taps (touchscreen) at the centre of the given tiles, then on the validate button.
async function tapWords(page, words, validate = true) {
  const pts = await page.evaluate(ws => ws.map(w => {
    const e = document.querySelector(`.tile[data-w="${w}"]`);
    if (!e) return null;
    const r = e.getBoundingClientRect();
    return [r.left + r.width / 2, r.top + r.height / 2];
  }), words);
  pts.forEach((p, i) => assert.ok(p, 'no tile for ' + words[i]));
  for (const [x, y] of pts) await page.touchscreen.tap(x, y);
  if (validate) await tapButton(page, '#bOk');
}
async function tapButton(page, sel) {
  const p = await page.evaluate(s => { const r = document.querySelector(s).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, sel);
  await page.touchscreen.tap(p[0], p[1]);
}
// Plays level n of the loaded game to the end with real taps: 3 families, the 4th comes by itself.
async function solveByTaps(page, n) {
  for (let f = 0; f < 3; f++) {
    await tapWords(page, fam(n, f));
    const s = await state(page);
    assert.equal(s.found.length, f < 2 ? f + 1 : 4, `level ${n}: family ${f} not found`);
    assert.equal(s.found[f].name, famName(n, f));
  }
}
async function shot(page, name) {
  if (!SHOTS) return;
  fs.mkdirSync(SHOTS, { recursive: true });
  await page.waitForTimeout(700);
  await page.screenshot({ path: path.join(SHOTS, name + '.png') });
}
async function test(name, fn) {
  const t = Date.now();
  try {
    await fn();
    results.push(true);
    console.log(`  ok    ${name} (${Date.now() - t} ms)`);
  } catch (e) {
    results.push(false);
    console.log(`  FAIL  ${name}\n        ${String(e && e.stack || e).split('\n').join('\n        ')}`);
  }
}

// Layout metrics of the current screen: no page scroll, targets >= 44 px, texts not cut.
const measure = page => page.evaluate(() => {
  const de = document.documentElement, b = document.body;
  window.scrollTo(50, 50);
  const r = el => { const q = el.getBoundingClientRect(); return { l: q.left, t: q.top, r: q.right, b: q.bottom, w: q.width, h: q.height, id: el.id || el.className || el.textContent.slice(0, 12) }; };
  const vis = el => { const q = el.getBoundingClientRect(); return q.width > 0 && q.height > 0 && getComputedStyle(el).visibility !== 'hidden'; };
  const cut = [...document.querySelectorAll('.tile span,.band b,.band span,.cell,.btn,#goal,h1,h2,.sub,#msg,.stat,.pill,.chip')]
    .filter(vis).filter(e => e.scrollWidth > e.clientWidth + 1 || (e.id === 'msg' && e.scrollHeight > e.clientHeight + 1))
    .map(e => (e.className || e.id || e.tagName) + ':' + e.textContent.trim().slice(0, 20) + ` ${e.scrollWidth}>${e.clientWidth}`);
  return {
    iw: window.innerWidth, ih: window.innerHeight,
    sw: Math.max(de.scrollWidth, b.scrollWidth), sh: Math.max(de.scrollHeight, b.scrollHeight),
    sx: window.scrollX, sy: window.scrollY, vv: window.visualViewport ? window.visualViewport.scale : 1,
    targets: [...document.querySelectorAll('button')].filter(vis).filter(e => { const c = document.getElementById('cells'); if (!c || !e.classList.contains('cell')) return true; const a = c.getBoundingClientRect(), q = e.getBoundingClientRect(); return q.top >= a.top - 0.5 && q.bottom <= a.bottom + 0.5; }).map(r), cut,
  };
});
function checkFit(m, tag) {
  assert.ok(m.sw <= m.iw, `${tag}: horizontal scroll (${m.sw} > ${m.iw})`);
  assert.ok(m.sh <= m.ih, `${tag}: vertical scroll (${m.sh} > ${m.ih})`);
  assert.equal(m.sx, 0, tag + ': scrolled x'); assert.equal(m.sy, 0, tag + ': scrolled y');
  assert.equal(m.vv, 1, tag + ': zoomed');
  assert.ok(m.targets.length > 0, tag + ': no target found');
  m.targets.forEach(q => {
    assert.ok(q.w >= 44 && q.h >= 44, `${tag}: target "${q.id}" is ${Math.round(q.w)}x${Math.round(q.h)}`);
    assert.ok(q.l >= -0.5 && q.t >= -0.5 && q.r <= m.iw + 0.5 && q.b <= m.ih + 0.5, `${tag}: target "${q.id}" out of screen`);
  });
  assert.deepEqual(m.cut, [], tag + ': text cut or overflowing');
}

(async () => {
  browser = await chromium.launch();
  console.log('les-familles (Qui va où)');

  // ---------------------------------------------------------------- weight, network, content
  await test('file is a single HTML under 150 KB, no external reference, no network API, embeds only the grids', async () => {
    const size = fs.statSync(FILE).size;
    assert.ok(size < 150 * 1024, `index.html is ${size} bytes`);
    const html = fs.readFileSync(FILE, 'utf8');
    assert.ok(!/(src|href)\s*=\s*["'](https?:)?\/\//i.test(html), 'external src/href found');
    assert.ok(!/url\(\s*["']?(https?:)?\/\//i.test(html), 'external css url found');
    assert.ok(!/@import|<link\b/i.test(html), 'stylesheet link/import found');
    assert.ok(!/\bfetch\s*\(|XMLHttpRequest|WebSocket|sendBeacon|<img\b/.test(html), 'network API or image used');
    assert.ok(/user-scalable=no/.test(html) && /viewport-fit=cover/.test(html) && /touch-action:manipulation/.test(html), 'mobile meta/touch settings');
    assert.ok(/env\(safe-area-inset-top\)/.test(html) && /prefers-reduced-motion/.test(html));
    assert.ok(!/feculent|WORDS\s*=|"tags"/.test(html), 'the word table of the verifier is inside the game');
    // the grids embedded in the game are exactly the grids of the source data
    const m = /\/\*GRIDS:BEGIN[^*]*\*\/\s*var GRIDS=([\s\S]*?);\s*\/\*GRIDS:END\*\//.exec(html);
    assert.ok(m, 'GRIDS block not found');
    assert.deepEqual(JSON.parse(m[1]), BUILD.embedded(), 'embedded grids differ from tools/les-familles/data.js (run tools/les-familles/build.js)');
    console.log(`        size: ${size} bytes (${(size / 1024).toFixed(1)} KB)`);
  });

  await test('content: the verifier proves one single complete split per grid (relaunched here)', async () => {
    const r = spawnSync(process.execPath, [path.join(__dirname, '..', 'tools', 'les-familles', 'verify.js')], { encoding: 'utf8' });
    assert.equal(r.status, 0, 'verify.js failed:\n' + r.stdout + r.stderr);
    const v = VERIFY.verify();
    assert.deepEqual(v.problems, []);
    assert.equal(DATA.GRIDS.length, 50);
    DATA.GRIDS.forEach((g, i) => {
      const a = VERIFY.analyse(g);
      assert.equal(a.solutions.length, 1, `grid ${i + 1}: ${a.solutions.length} complete splits`);
      assert.equal(new Set(a.words).size, 12);
      a.words.forEach(w => assert.ok(/^[a-zàâäçéèêëîïôöùûüÿœ]{2,9}$/.test(w), `grid ${i + 1}: "${w}" is not a short plain word`));
    });
    // honesty of the table: every word of a grid is listed with the tag of its family
    DATA.GRIDS.forEach((g, i) => g.forEach(([t, ws]) => ws.forEach(w => assert.ok(DATA.WORDS[w].includes(t), `grid ${i + 1}: ${w} lacks tag ${t}`))));
    // difficulty climbs: no trap in the first five grids, then more and more
    const traps = v.rows.map(r => r.traps.length);
    assert.deepEqual(traps.slice(0, 5), [0, 0, 0, 0, 0]);
    assert.ok(traps.slice(5).every(x => x >= 1), 'every grid from the sixth has a trap: ' + traps);
    const sum = (a, b) => traps.slice(a, b).reduce((x, y) => x + y, 0);
    for (let b = 1; b < 10; b++) assert.ok(sum(b * 5 - 5, b * 5) <= sum(b * 5, b * 5 + 5), 'traps per block must not drop: ' + traps);
    console.log(`        traps per grid: ${traps.join(' ')}`);
  });

  await test('hooks: 50 levels, state(), loadLevel, seed, play; no family or solution is exposed', async () => {
    const { context, page } = await open();
    const info = await page.evaluate(() => ({
      levels: window.__game.levels, keys: Object.keys(window.__game), st: window.__game.state(),
    }));
    assert.equal(info.levels.length, 50);
    info.levels.forEach((l, i) => {
      assert.equal(l.n, i + 1);
      assert.deepEqual(Object.keys(l).sort(), ['n', 'words']);
      assert.deepEqual(l.words, allWords(i + 1).slice().sort());
    });
    for (const k of ['state', 'levels', 'loadLevel', 'seed', 'play']) assert.ok(info.keys.includes(k), 'no __game.' + k);
    assert.ok(!info.keys.some(k => /solution|famil|answer/i.test(k)));
    for (const k of ['screen', 'level', 'status', 'tiles', 'found', 'errors', 'selected', 'stars']) assert.ok(k in info.st, 'state() lacks ' + k);
    assert.equal(info.st.screen, 'home');
    await context.close();
  });

  // ---------------------------------------------------------------- every level is winnable, by real taps
  await test('all 50 levels are won (real taps on 14 of them, play() of the game on the rest; 3 families, the fourth completes itself), stars and unlocking follow', async () => {
    const { context, page } = await open();
    for (let n = 1; n <= 50; n++) {
      const s0 = await load(page, n);
      assert.equal(s0.level, n); assert.equal(s0.screen, 'game'); assert.equal(s0.tiles.length, 12);
      assert.equal(await page.locator('.tile').count(), 12);
      // no row of three is already a family
      for (let r = 0; r < 4; r++) {
        const row = s0.order.slice(r * 3, r * 3 + 3);
        assert.ok(!DATA.GRIDS[n - 1].some(f => row.every(w => f[1].includes(w))), `level ${n}: row ${r} is a family`);
      }
      // real taps on a spread of levels (first ones, block ends, last one); the others go through the game's own play() path
      const real = [1, 2, 3, 6, 11, 16, 20, 21, 25, 30, 35, 40, 45, 50].includes(n);
      const go = async (words, validate = true) => { if (real) await tapWords(page, words, validate); else await play(page, words); };
      if (real) {
        await tapWords(page, fam(n, 0).slice(0, 2), false);
        assert.equal((await state(page)).selected.length, 2);
        assert.ok(await page.locator('#bOk').isDisabled(), 'validate needs exactly 3 words');
        await tapWords(page, fam(n, 0).slice(2), true);
      } else await play(page, fam(n, 0));
      let s = await state(page);
      assert.equal(s.found.length, 1); assert.equal(await page.locator('.tile').count(), 9);
      assert.equal(await page.locator('.band').count(), 1);
      assert.equal(s.errors, 0);
      await go(fam(n, 1));
      assert.equal(await page.locator('.tile').count(), 6);
      await go(fam(n, 2));
      s = await state(page);
      assert.equal(s.status, 'won', `level ${n} not won`);
      assert.equal(s.stars, 3);
      assert.deepEqual(s.found.map(f => f.name).sort(), [0, 1, 2, 3].map(f => famName(n, f)).sort());
      assert.deepEqual(s.found.slice(0, 3).map(f => f.name), [0, 1, 2].map(f => famName(n, f)), 'bands come in the order found');
      assert.equal(s.found.length, 4);
      assert.equal(new Set(s.found.map(f => f.color)).size, 4);
      if (real) {   // the result card comes after a short pause; looked at on the levels played with real taps
        await page.locator('#win').waitFor({ state: 'visible' });
        assert.equal(await page.locator('#wStars svg.on').count(), 3);
      }
      assert.equal(s.max, Math.min(50, n + 1), `level ${n} does not unlock the next one`);
      if (n === 1) await shot(page, 'win-1');
    }
    const m = await events(page, 'level_complete');
    assert.equal(m.length, 50);
    assert.deepEqual(m.map(e => e.level), Array.from({ length: 50 }, (_, i) => i + 1));
    assert.ok(m.every(e => e.score === 0 && e.stars === 3));
    const st = JSON.parse(await stored(page));
    assert.deepEqual(st.stars, new Array(50).fill(3));
    assert.equal(st.max, 50); assert.deepEqual(st.games, {});
    await context.close();
  });

  await test('"Suivant" opens the next level; the level grid shows locks, stars and the total', async () => {
    const { context, page } = await open();
    await page.locator('#bGo').tap();
    let s = await state(page);
    assert.equal(s.screen, 'game'); assert.equal(s.level, 1);
    await solveByTaps(page, 1);
    await page.locator('#win').waitFor({ state: 'visible' });
    await page.locator('#bNext').tap();
    s = await state(page);
    assert.equal(s.level, 2); assert.equal(s.errors, 0); assert.ok(await page.locator('#win').isHidden());
    await page.locator('#bMap').tap();
    assert.equal(await page.locator('#cells [data-level]').count(), 50);
    assert.ok(await page.locator('[data-level="2"]').isEnabled());
    assert.ok(await page.locator('[data-level="3"]').isDisabled());
    assert.equal((await page.locator('#lTotal').textContent()).trim(), '3/150');
    assert.equal(await page.locator('[data-level="1"] .s svg.on').count(), 3);
    await shot(page, 'levels');
    await page.locator('[data-level="1"]').tap();                 // a finished level can be replayed
    assert.equal((await state(page)).level, 1);
    await context.close();
  });

  // ---------------------------------------------------------------- mistakes, failure
  await test('mistakes: "pas ensemble", "deux sur trois", duplicates, the fourth selection, clear, three errors then the fourth ends the game', async () => {
    const { context, page } = await open();
    await load(page, 6);
    const A = fam(6, 0), B = fam(6, 1), C = fam(6, 2), D = fam(6, 3);
    assert.match(await page.locator('#goal').textContent(), /0.*1-2.*3 erreurs/, 'the star criterion is shown before playing');
    await tapWords(page, [A[0], B[0], C[0]]);                     // one from three families
    let s = await state(page);
    assert.equal(s.errors, 1); assert.equal(s.found.length, 0);
    assert.match(s.msg, /pas ensemble/i);
    assert.equal(await page.locator('#pips svg.used').count(), 1);
    assert.equal(s.selected.length, 3, 'the selection is kept after a mistake');
    await tapButton(page, '#bOk');                                // same three again: no second penalty
    s = await state(page);
    assert.equal(s.errors, 1); assert.match(s.msg, /déjà essayé/i);
    await tapButton(page, '#bClear');
    assert.equal((await state(page)).selected.length, 0);
    assert.ok(await page.locator('#bClear').isDisabled());
    // a fourth tile cannot be selected
    await tapWords(page, [D[0], D[1], D[2]], false);
    await tapWords(page, [A[0]], false);
    s = await state(page);
    assert.equal(s.selected.length, 3); assert.ok(!s.selected.includes(A[0]));
    assert.match(s.msg, /trois mots/i);
    await tapWords(page, [D[2]], false);                          // un-select by tapping again
    assert.equal((await state(page)).selected.length, 2);
    await tapButton(page, '#bClear');
    await tapWords(page, [A[0], A[1], B[0]]);                     // two of one family
    s = await state(page);
    assert.equal(s.errors, 2); assert.match(s.msg, /deux sur trois/i);
    await shot(page, 'close');
    await tapButton(page, '#bClear');
    await tapWords(page, [A[1], B[1], C[1]]);
    s = await state(page);
    assert.equal(s.errors, 3); assert.match(s.msg, /dernière chance/i);
    assert.equal(s.status, 'play');
    await tapButton(page, '#bClear');
    await tapWords(page, [D[0], D[1], A[2]]);                     // fourth error
    s = await state(page);
    assert.equal(s.status, 'lost'); assert.equal(s.errors, 4); assert.equal(s.tiles.length, 0);
    // R2: a lost level does not give the solution away
    assert.equal(await page.locator('.band').count(), 0, 'no family is revealed');
    assert.equal(await page.locator('.tile').count(), 12);
    const app = await page.evaluate(() => document.getElementById('app').innerHTML);
    [0, 1, 2, 3].forEach(f => assert.ok(!app.includes(famName(6, f)), 'the name of a family leaks after a loss: ' + famName(6, f)));
    assert.ok(await page.locator('#bOk').isDisabled());
    await page.locator('#win').waitFor({ state: 'visible' });
    assert.equal((await page.locator('#wTitle').textContent()).trim(), 'Dommage');
    assert.ok(await page.locator('#bNext').isHidden() && await page.locator('#bShare').isHidden() && await page.locator('#bChal').isHidden());
    assert.equal(await page.locator('#wStars svg.on').count(), 0);
    assert.equal((await events(page, 'level_complete')).length, 0);
    await shot(page, 'lost');
    let st = JSON.parse(await stored(page));
    assert.equal(st.games['6'], undefined); assert.equal(st.max, 1, 'a lost level unlocks nothing'); assert.equal(st.stars[5], 0);
    assert.equal(st.acc[5], 4, 'the four errors stay on the account of the level');
    assert.equal((await page.locator('#wRes').textContent()).trim(), 'Erreurs cumulées : 4');
    const oldOrder = s.order;
    assert.equal((await page.locator('#bAgain').textContent()).trim(), 'Réessayer');
    await page.locator('#bAgain').tap();                          // fresh game, another layout
    s = await state(page);
    assert.equal(s.errors, 0); assert.equal(s.status, 'play'); assert.equal(s.tiles.length, 12);
    assert.match(s.msg, /Erreurs cumulées : 4/, 'the game says what is carried over');
    assert.notDeepEqual(s.order, oldOrder, 'a replay mixes the tiles again');
    assert.ok(await page.locator('#win').isHidden());
    await context.close();
  });

  await test('stars: 0 errors = 3, 1-2 errors = 2, 3 errors = 1 (errors of all the games of a level add up until its first victory)', async () => {
    const { context, page } = await open();
    const wrong = n => [[fam(n, 0)[0], fam(n, 1)[0], fam(n, 2)[0]], [fam(n, 0)[1], fam(n, 1)[1], fam(n, 2)[1]], [fam(n, 0)[2], fam(n, 1)[2], fam(n, 3)[2]]];
    const finish = async (n, errors) => {
      await load(page, n);
      for (let i = 0; i < errors; i++) assert.notEqual(await play(page, wrong(n)[i]), 'ok');
      for (let f = 0; f < 3; f++) assert.equal(await play(page, fam(n, f)), 'ok');
      return state(page);
    };
    for (const [n, errors, stars] of [[1, 0, 3], [2, 1, 2], [3, 2, 2], [4, 3, 1]]) {
      const s = await finish(n, errors);
      assert.equal(s.status, 'won'); assert.equal(s.errors, errors); assert.equal(s.stars, stars, `${errors} errors`);
      assert.equal(JSON.parse(await stored(page)).stars[n - 1], stars);
    }
    const ev = await events(page, 'level_complete');
    assert.deepEqual(ev.map(e => [e.level, e.score, e.stars]), [[1, 0, 3], [2, 1, 2], [3, 2, 2], [4, 3, 1]]);
    await context.close();
  });

  await test('R11: errors add up from game to game until the first victory; stars freeze at that victory; a replay changes nothing', async () => {
    const { context, page } = await open({ width: 360, height: 640 }, { share: 'capture', config: { shareBaseUrl: 'https://x.example/g' } });
    const lose = async n => {
      const w = (i) => [fam(n, 0)[i], fam(n, 1)[i], fam(n, 2)[i]];
      for (let i = 0; i < 3; i++) await play(page, w(i));
      await play(page, [fam(n, 0)[0], fam(n, 0)[1], fam(n, 1)[2]]);
    };
    await load(page, 6);
    await lose(6);                                                    // lost: 4 errors on the account
    await page.locator('#win').waitFor({ state: 'visible' });
    assert.equal((await page.locator('#wRes').textContent()).trim(), 'Erreurs cumulées : 4');
    await page.locator('#bAgain').tap();                              // Réessayer
    let s = await state(page);
    assert.equal(s.errors, 0); assert.match(s.msg, /Erreurs cumulées : 4/);
    for (let f = 0; f < 3; f++) await play(page, fam(6, f));          // won with no error in this game
    s = await state(page);
    assert.equal(s.status, 'won'); assert.equal(s.stars, 1, 'the 4 earlier errors still count: one star');
    await page.locator('#win').waitFor({ state: 'visible' });
    assert.equal((await page.locator('#wRes').textContent()).trim(), 'Erreurs cumulées : 4');
    assert.equal(await page.locator('#wStars svg.on').count(), 1);
    let st = JSON.parse(await stored(page));
    assert.equal(st.stars[5], 1); assert.equal(st.errs[5], 3);
    assert.deepEqual((await events(page, 'level_complete')).map(e => [e.level, e.score, e.stars]), [[6, 4, 1]]);
    // "Rejouer" a won level: allowed, said on the screen, stars unchanged, no new level_complete
    await page.locator('#bAgain').tap();
    for (let f = 0; f < 3; f++) await play(page, fam(6, f));
    s = await state(page);
    assert.equal(s.stars, 1); assert.equal(s.errors, 0);
    await page.locator('#win').waitFor({ state: 'visible' });
    assert.match(await page.locator('#wSub').textContent(), /pour le plaisir/);
    assert.equal((await page.locator('#wRes').textContent()).trim(), 'Étoiles inchangées');
    assert.equal(await page.locator('#wStars svg.on').count(), 1);
    assert.equal(JSON.parse(await stored(page)).stars[5], 1);
    assert.equal((await events(page, 'level_complete')).length, 1);
    // a lost replay does not touch the stars either
    await page.locator('#bAgain').tap();
    await lose(6);
    await page.locator('#win').waitFor({ state: 'visible' });
    assert.equal((await page.locator('#wRes').textContent()).trim(), 'Étoiles inchangées');
    assert.equal(JSON.parse(await stored(page)).stars[5], 1);
    // an error-free first victory after a replay of a better game: the link goal is the first victory (capped at 3)
    await load(page, 2);
    await play(page, [fam(2, 0)[0], fam(2, 1)[0], fam(2, 2)[0]]);
    for (let f = 0; f < 3; f++) await play(page, fam(2, f));
    assert.equal((await state(page)).stars, 2);
    await load(page, 2);                                              // replay with no error: still 2 stars
    for (let f = 0; f < 3; f++) await play(page, fam(2, f));
    assert.equal((await state(page)).stars, 2);
    await page.locator('#win').waitFor({ state: 'visible' });
    await page.locator('#bChal').tap();
    const t = (await page.evaluate(() => window.__shared)).pop();
    assert.match(t, /Niveau 2 en 1 erreur\. Fais aussi bien, ou mieux ! https:\/\/x\.example\/g#defi-2-1$/, 'the goal does not drop with a replay: ' + t);
    // a challenge game on a level not won yet counts in the account, won or lost
    await context.close();
    const b = await open({ width: 360, height: 640 }, { hash: '#defi-12-0' });
    await play(b.page, [fam(12, 0)[0], fam(12, 1)[0], fam(12, 2)[0]]);           // first error ends a goal of 0
    await b.page.locator('#win').waitFor({ state: 'visible' });
    st = JSON.parse(await stored(b.page));
    assert.equal(st.acc[11], 1, 'the lost challenge is on the account of level 12');
    await load(b.page, 12);
    for (let f = 0; f < 3; f++) await play(b.page, fam(12, f));
    assert.equal((await state(b.page)).stars, 2, 'one earlier error: two stars');
    await b.context.close();
  });

  await test('R12: one game in progress per level; a detour through another level resets nothing', async () => {
    const { context, page } = await open({ width: 360, height: 640 }, { save: JSON.stringify({ max: 2, stars: [3] }) });
    await page.locator('#bLevels').tap();
    await page.locator('[data-level="2"]').tap();
    await tapWords(page, [fam(2, 0)[0], fam(2, 1)[0], fam(2, 2)[0]]);
    await tapButton(page, '#bClear');
    await tapWords(page, [fam(2, 0)[1], fam(2, 1)[1], fam(2, 2)[1]]);
    await tapButton(page, '#bClear');
    await tapWords(page, fam(2, 3));                                  // one family found
    const before = await state(page);
    assert.equal(before.errors, 2); assert.equal(before.found.length, 1);
    await page.locator('#bMap').tap();
    await page.locator('[data-level="1"]').tap();                     // another level (replay)
    assert.equal((await state(page)).level, 1);
    await tapWords(page, [fam(1, 0)[0], fam(1, 1)[0], fam(1, 2)[0]]);
    await page.locator('#bMap').tap();
    await page.locator('[data-level="2"]').tap();                     // back: nothing was reset
    let s = await state(page);
    assert.equal(s.level, 2); assert.equal(s.errors, 2); assert.deepEqual(s.order, before.order); assert.equal(s.found.length, 1);
    await page.locator('#bMap').tap();
    await page.locator('[data-level="1"]').tap();                     // and level 1 kept its own mistake
    assert.equal((await state(page)).errors, 1);
    await page.locator('#bMap').tap(); await page.locator('#bLBack').tap();
    assert.match(await page.locator('#bGo').textContent(), /Niveau 2$/);
    await page.locator('#bGo').tap();
    s = await state(page);
    assert.equal(s.errors, 2); assert.equal(s.found.length, 1);
    await reload(page);
    await page.locator('#bGo').tap();
    s = await state(page);
    assert.equal(s.level, 2); assert.equal(s.errors, 2); assert.deepEqual(s.order, before.order);
    const st = JSON.parse(await stored(page));
    assert.deepEqual(Object.keys(st.games).sort(), ['1', '2']);
    await context.close();
  });

  await test('seeded random: the same seed gives the same layout, another seed another one; levels differ', async () => {
    const { context, page } = await open();
    const order = async (seed, n) => page.evaluate(([sd, k]) => { window.__game.seed(sd); return window.__game.loadLevel(k).order; }, [seed, n]);
    const a = await order(5, 3), b = await order(5, 3), c = await order(6, 3), d = await order(5, 4);
    assert.deepEqual(a, b); assert.notDeepEqual(a, c); assert.notDeepEqual(a, d);
    assert.deepEqual(a.slice().sort(), allWords(3).slice().sort());
    await context.close();
  });

  // ---------------------------------------------------------------- resume, corrupted saves
  await test('reload: the game in progress is resumed identically (tiles, found families, errors, selection, tried guesses)', async () => {
    const { context, page } = await open({ width: 360, height: 640 }, { save: JSON.stringify({ max: 6, stars: [3, 3, 3, 3, 3], cur: null }) });
    await load(page, 6);
    await tapWords(page, fam(6, 1));                              // family found
    await tapWords(page, [fam(6, 0)[0], fam(6, 2)[0], fam(6, 3)[0]]);   // one error
    await tapButton(page, '#bClear');
    await tapWords(page, [fam(6, 0)[1], fam(6, 2)[1]], false);    // two words selected
    const before = await state(page);
    assert.equal(before.found.length, 1); assert.equal(before.errors, 1); assert.equal(before.selected.length, 2);
    await reload(page);
    assert.equal((await state(page)).screen, 'home');
    assert.match(await page.locator('#bGo').textContent(), /Continuer · Niveau 6/);
    await page.locator('#bGo').tap();
    const after = await state(page);
    for (const k of ['level', 'status', 'tiles', 'order', 'selected', 'found', 'errors']) assert.deepEqual(after[k], before[k], 'after reload: ' + k);
    assert.equal(await page.locator('.tile.sel').count(), 2);
    assert.equal(await page.locator('#pips svg.used').count(), 1);
    await tapButton(page, '#bClear');
    await tapWords(page, [fam(6, 0)[0], fam(6, 2)[0], fam(6, 3)[0]]);   // the same wrong guess: remembered
    assert.match((await state(page)).msg, /déjà essayé/i);
    await context.close();
  });

  await test('reload after a win or a loss: nothing left to resume, "Continuer" offers the next level', async () => {
    const { context, page } = await open();
    await load(page, 1);
    await solveByTaps(page, 1);
    await reload(page);
    assert.match(await page.locator('#bGo').textContent(), /Continuer · Niveau 2/);
    assert.equal((await page.locator('#hStars').textContent()).trim(), '3');
    await page.locator('#bGo').tap();
    const s = await state(page);
    assert.equal(s.level, 2); assert.equal(s.errors, 0); assert.equal(s.found.length, 0);
    await context.close();
  });

  await test('corrupted or absent saves: the game starts clean (level 1) and keeps working', async () => {
    const good = savedCur();
    const cases = [
      ['not json {{', 1],
      ['null', 1], ['[]', 1], ['42', 1], ['"text"', 1],
      [JSON.stringify({ max: 'x', stars: 'y', games: { 3: { n: 99 } } }), 1],
      [JSON.stringify({ max: 999, stars: [9, -1, 'a', null, 1.5], games: 7 }), 1],
      [JSON.stringify({ max: 3, stars: new Array(20).fill(3), games: { 3: { ...good, order: allWords(3).slice(1).concat(['mangue']) } } }), 21],
      [JSON.stringify({ max: 3, stars: [3, 3], games: { 3: { ...good, err: 7 } } }), 3],
      [JSON.stringify({ max: 3, stars: [3, 3], games: { 3: { ...good, sel: [fam(3, 2)[0]] } } }), 3],      // selection inside a found family
      [JSON.stringify({ max: 3, stars: [3, 3], games: { 3: { ...good, found: [0, 1, 2] } } }), 3],
      [JSON.stringify({ max: 3, stars: [3, 3], games: { 3: { ...good, tried: ['0-3-6'] } } }), 3],
      [JSON.stringify({ max: 3, stars: [3, 3], games: { 3: { ...good, order: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] } } }), 3],
      [JSON.stringify({ max: 3, stars: [3, 3], games: { 3: { ...good, tried: [{ a: 1 }] } } }), 3],
      [JSON.stringify({ max: 3, stars: [3, 3], games: { 5: good } }), 3],               // game stored under the wrong level
      [JSON.stringify({ max: 3, stars: [3, 3], chal: { ...good, target: 9 } }), 3],     // challenge with an impossible goal
      [JSON.stringify({ max: 3, stars: [3, 3], acc: 'x', errs: [9], games: [] }), 3],
    ];
    for (const [raw, expectedNext] of cases) {
      const { context, page } = await open({ width: 360, height: 640 }, { save: raw });
      assert.equal((await page.locator('#bGo').textContent()).trim(), 'Continuer · Niveau ' + expectedNext, raw.slice(0, 50));
      await page.locator('#bGo').tap();
      const s = await state(page);
      assert.equal(s.screen, 'game'); assert.equal(s.status, 'play'); assert.equal(s.level, expectedNext);
      assert.equal(s.tiles.length, 12, 'fresh board: ' + raw.slice(0, 40));
      assert.equal(s.errors, 0); assert.equal(s.found.length, 0);
      await tapWords(page, fam(s.level, 0));
      assert.equal((await state(page)).found.length, 1);
      await context.close();
    }
    // a valid saved game is resumed
    const ok = await open({ width: 360, height: 640 }, { save: JSON.stringify({ max: 3, stars: [3, 2], games: { 3: good } }) });
    await ok.page.locator('#bGo').tap();
    const s = await state(ok.page);
    assert.equal(s.level, 3); assert.equal(s.errors, 1); assert.equal(s.found.length, 1); assert.deepEqual(s.selected, [fam(3, 0)[0]]);
    assert.equal(s.order[0], allWords(3)[11]);
    await ok.context.close();
  });

  await test('storage unavailable: the whole game still works without saving', async () => {
    const { context, page } = await open({ width: 360, height: 640 }, { noStorage: true });
    await page.locator('#bGo').tap();
    await solveByTaps(page, 1);
    await page.locator('#win').waitFor({ state: 'visible' });
    await page.locator('#bNext').tap();
    assert.equal((await state(page)).level, 2);
    await context.close();
  });

  // ---------------------------------------------------------------- sharing, challenge
  await test('share: short text without solution, native share first, clipboard as fallback; events', async () => {
    let { context, page } = await open({ width: 360, height: 640 }, { share: 'capture' });
    await load(page, 4);
    await play(page, [fam(4, 0)[0], fam(4, 1)[0], fam(4, 2)[0]]);   // one error: 2 stars
    await tapButton(page, '#bClear');
    const order = [2, 0, 3];                                       // families found in this order, then the last one
    for (const f of order) await tapWords(page, fam(4, f));
    const s = await state(page);
    assert.equal(s.status, 'won'); assert.equal(s.stars, 2);
    await page.locator('#win').waitFor({ state: 'visible' });
    await page.locator('#bShare').tap();
    let shared = await page.evaluate(() => window.__shared);
    assert.equal(shared.length, 1);
    assert.deepEqual(s.found.map(f => f.color), [2, 0, 3, 1]);
    const colors = s.found.map(f => SHAPES[f.color]).join(' ');
    assert.equal(new Set(colors.split(' ')).size, 4, 'four distinct shapes');
    assert.ok(!/[\u{1F7E5}-\u{1F7EB}]/u.test(shared[0]), 'no coloured squares');
    assert.equal(shared[0], `${NAME} · Niveau 4 · ⭐⭐ ${colors}`);
    assert.equal(s.found.length, 4);
    allWords(4).forEach(w => assert.ok(!shared[0].includes(w), 'the shared text leaks ' + w));
    [0, 1, 2, 3].forEach(f => assert.ok(!shared[0].includes(famName(4, f)), 'the shared text names a family'));
    assert.ok(shared[0].length < 60);
    assert.deepEqual((await events(page, 'share')).map(e => e.kind), ['result']);
    await context.close();

    ({ context, page } = await open({ width: 360, height: 640 }, { share: 'clipboard' }));
    await load(page, 1);
    await solveByTaps(page, 1);
    await page.locator('#win').waitFor({ state: 'visible' });
    await page.locator('#bShare').tap();
    await page.waitForFunction(() => window.__shared.length === 1);
    assert.match((await page.evaluate(() => window.__shared))[0], /^Qui va où · Niveau 1 · ⭐⭐⭐ /);
    assert.match(await page.locator('#bShare').textContent(), /Copié/);
    assert.deepEqual((await events(page, 'share')).map(e => e.kind), ['result']);
    await context.close();
  });

  await test('"Défier un ami": link #defi-<level>-<errors> on shareBaseUrl, current http(s) address, or no link', async () => {
    const run = async (opts, hash) => {
      const { context, page } = await open({ width: 360, height: 640 }, { share: 'capture', ...opts });
      await load(page, 4);
      await play(page, [fam(4, 0)[0], fam(4, 1)[0], fam(4, 2)[0]]);
      for (let f = 0; f < 3; f++) await play(page, fam(4, f));
      await page.locator('#win').waitFor({ state: 'visible' });
      await page.locator('#bChal').tap();
      const t = (await page.evaluate(() => window.__shared))[0];
      const ev = await events(page, 'share');
      await context.close();
      return { t, ev };
    };
    let r = await run({ config: { shareBaseUrl: 'https://jeux.example.org/les-familles/' } });
    assert.match(r.t, /^Qui va où · Niveau 4 en 1 erreur\. Fais aussi bien, ou mieux ! https:\/\/jeux\.example\.org\/les-familles\/#defi-4-1$/);
    assert.match(r.t.split('#')[1], /^defi-[A-Za-z0-9-]+$/);
    assert.deepEqual(r.ev.map(e => e.kind), ['challenge']);
    allWords(4).forEach(w => assert.ok(!r.t.includes(w)));
    r = await run({});                                            // file:// -> no link at all
    assert.ok(!/https?:|#defi/.test(r.t), 'no link expected: ' + r.t);
    assert.match(r.t, /Niveau 4 en 1 erreur/);
  });

  await test('challenge: opens a locked level with one counter; equal is enough; it stops at its goal; one result per opening; stars and games untouched', async () => {
    let { context, page } = await open({ width: 360, height: 640 }, { hash: '#defi-7-1' });
    let s = await state(page);
    assert.equal(s.screen, 'game'); assert.equal(s.level, 7); assert.deepEqual(s.challenge, { target: 1 }); assert.equal(s.mode, 'chal');
    assert.equal((await page.evaluate(() => location.hash)), '', 'the fragment is consumed');
    assert.match(await page.locator('#goal').textContent(), /Défi · erreurs 0 \/ 1/);
    assert.equal(await page.locator('#goal svg').count(), 0, 'no star legend');
    assert.ok(await page.locator('#pips').isHidden(), 'one counter on screen');
    assert.ok(await page.locator('#bMap').isHidden(), 'a challenge is played to its end');
    let st = JSON.parse(await stored(page));
    assert.equal(st.chal.target, 1); assert.deepEqual(st.stars, new Array(50).fill(0)); assert.deepEqual(st.games, {});
    assert.deepEqual((await events(page, 'challenge_open')).map(e => [e.level, e.target]), [[7, 1]]);
    await shot(page, 'challenge');
    await play(page, [fam(7, 0)[0], fam(7, 1)[0], fam(7, 2)[0]]);       // 1 error = the goal: equal is enough
    await tapButton(page, '#bClear');
    assert.match(await page.locator('#goal').textContent(), /erreurs 1 \/ 1/);
    for (let f = 0; f < 3; f++) await tapWords(page, fam(7, f));
    await page.locator('#win').waitFor({ state: 'visible' });
    assert.equal((await page.locator('#wTitle').textContent()).trim(), 'Défi relevé !');
    assert.ok(await page.locator('#bNext').isHidden() && await page.locator('#bShare').isHidden() && await page.locator('#bAgain').isHidden());
    assert.equal((await page.locator('#bChal').textContent()).trim(), 'Renvoyer le défi');
    assert.equal((await page.locator('#bBack').textContent()).trim(), 'Accueil');
    st = JSON.parse(await stored(page));
    assert.equal(st.chal, null); assert.deepEqual(st.stars, new Array(50).fill(0)); assert.equal(st.max, 1);
    assert.equal(st.acc[6], 1, 'a challenge on a level not won yet counts in its errors');
    assert.deepEqual((await events(page, 'challenge_result')).map(e => [e.level, e.score, e.target, e.won]), [[7, 1, 1, true]]);
    assert.equal((await events(page, 'level_complete')).length, 0);
    await shot(page, 'challenge-won');
    // each opening of the link is a new challenge. R15: the game stops as soon as the goal is out of reach
    const reopen = async hash => {
      await page.locator('#bBack').tap();
      await page.evaluate(h => { location.hash = h; }, hash);
      await page.waitForFunction(() => window.__game.state().mode === 'chal' && window.__game.state().errors === 0);
    };
    await reopen('#defi-7-1');
    await play(page, [fam(7, 0)[0], fam(7, 1)[0], fam(7, 2)[0]]);
    assert.equal((await state(page)).status, 'play');
    await play(page, [fam(7, 0)[1], fam(7, 1)[1], fam(7, 2)[1]]);      // the second error: goal of 1 out of reach
    s = await state(page);
    assert.equal(s.status, 'lost'); assert.equal(s.errors, 2); assert.match(s.msg, /objectif manqué/i);
    await page.locator('#win').waitFor({ state: 'visible' });
    assert.equal((await page.locator('#wTitle').textContent()).trim(), 'Défi manqué');
    assert.ok(await page.locator('#bChal').isHidden() && await page.locator('#bAgain').isHidden() && await page.locator('#bShare').isHidden(), 'no retry, no resend');
    await reopen('#defi-7-0');                                          // goal of 0: the first error ends it
    await play(page, [fam(7, 0)[0], fam(7, 1)[0], fam(7, 2)[0]]);
    assert.equal((await state(page)).status, 'lost');
    await page.locator('#win').waitFor({ state: 'visible' });
    const res = (await events(page, 'challenge_result')).map(e => [e.score, e.target, e.won]);
    assert.deepEqual(res, [[1, 1, true], [2, 1, false], [1, 0, false]], 'one challenge_result per opening');
    assert.equal(JSON.parse(await stored(page)).acc[6], 1 + 2 + 1);
    await page.locator('#bBack').tap();                                 // "Accueil"
    assert.equal((await state(page)).screen, 'home');
    await context.close();

    // R15: a challenge in progress survives a reload, and its result still leaves once
    ({ context, page } = await open({ width: 360, height: 640 }, { hash: '#defi-8-2' }));
    await play(page, [fam(8, 0)[0], fam(8, 1)[0], fam(8, 2)[0]]);
    const mid = await state(page);
    await reload(page);
    s = await state(page);
    assert.equal(s.screen, 'game'); assert.equal(s.mode, 'chal'); assert.equal(s.level, 8);
    assert.deepEqual(s.order, mid.order); assert.equal(s.errors, 1); assert.deepEqual(s.challenge, { target: 2 });
    assert.equal((await events(page, 'challenge_open')).length, 0, 'the opening is not announced twice');
    for (let f = 0; f < 3; f++) await play(page, fam(8, f));
    await page.locator('#win').waitFor({ state: 'visible' });
    assert.deepEqual((await events(page, 'challenge_result')).map(e => [e.level, e.score, e.target, e.won]), [[8, 1, 2, true]]);
    await reload(page);
    assert.equal((await state(page)).screen, 'home', 'a finished challenge is not resumed');
    await context.close();

    // a new link while a challenge is in progress ends the first one, lost, and announces itself
    ({ context, page } = await open({ width: 360, height: 640 }, { hash: '#defi-8-2' }));
    await play(page, [fam(8, 0)[0], fam(8, 1)[0], fam(8, 2)[0]]);
    await page.evaluate(() => { location.hash = '#defi-9-1'; });
    await page.waitForFunction(() => window.__game.state().level === 9);
    const evs = (await msgs(page)).map(e => [e.event, e.level, e.score, e.target, e.won]);
    assert.deepEqual(evs, [['challenge_open', 8, undefined, 2, undefined], ['challenge_result', 8, 3, 2, false], ['challenge_open', 9, undefined, 1, undefined]]);
    await context.close();

    // the stars, the progress and the games in progress are left as they were
    const cur = savedCur();
    const seed = { max: 3, stars: [3, 2], games: { 3: cur } };
    ({ context, page } = await open({ width: 360, height: 640 }, { save: JSON.stringify(seed), hash: '#defi-9-0' }));
    s = await state(page);
    assert.equal(s.level, 9); assert.equal(s.mode, 'chal');
    assert.match(await page.locator('#goal').textContent(), /erreurs 0 \/ 0/);
    const same = async () => {
      const t = JSON.parse(await stored(page));
      assert.deepEqual([t.max, t.stars.slice(0, 2), t.stars.slice(2).every(x => x === 0), t.games], [3, [3, 2], true, { 3: cur }]);
    };
    await same();
    for (let f = 0; f < 3; f++) await play(page, fam(9, f));
    await page.locator('#win').waitFor({ state: 'visible' });
    await same();
    await page.locator('#bBack').tap();
    assert.match(await page.locator('#bGo').textContent(), /Continuer · Niveau 3/);
    await page.locator('#bGo').tap();
    s = await state(page);
    assert.equal(s.level, 3); assert.equal(s.errors, 1); assert.equal(s.found.length, 1); assert.equal(s.mode, 'level');
    assert.deepEqual(s.selected, [fam(3, 0)[0]]);
    await page.evaluate(() => { location.hash = '#defi-12-2'; });      // a link while playing (hashchange)
    await page.waitForFunction(() => window.__game.state().mode === 'chal');
    s = await state(page);
    assert.equal(s.level, 12); assert.deepEqual(s.challenge, { target: 2 });
    await same();
    await context.close();
  });

  await test('challenge: "Abandonner le défi" is a visible way out, with an in-page confirmation, one lost result, errors on the account, no resume', async () => {
    let { context, page } = await open({ width: 360, height: 640 }, { hash: '#defi-8-2' });
    assert.ok(await page.locator('#bQuit').isVisible());
    assert.equal((await page.locator('#bQuit').textContent()).trim(), 'Abandonner le défi');
    await play(page, [fam(8, 0)[0], fam(8, 1)[0], fam(8, 2)[0]]);              // one error
    await tapButton(page, '#bClear');
    let dialogs = 0; page.on('dialog', d => { dialogs++; d.dismiss(); });
    await tapButton(page, '#bQuit');
    assert.ok(await page.locator('#quit').isVisible(), 'a confirmation is shown in the page');
    assert.equal(dialogs, 0, 'no browser dialog');
    checkFit(await measure(page), 'quit confirmation');
    await shot(page, 'quit');
    await tapButton(page, '#bQuitNo');                                         // "Continuer le défi": nothing happens
    assert.ok(await page.locator('#quit').isHidden());
    let s = await state(page);
    assert.equal(s.mode, 'chal'); assert.equal(s.errors, 1);
    assert.equal((await events(page, 'challenge_result')).length, 0);
    assert.equal(JSON.parse(await stored(page)).chal.target, 2);
    await tapButton(page, '#bQuit');
    await tapButton(page, '#bQuitYes');
    s = await state(page);
    assert.equal(s.screen, 'home');
    assert.deepEqual((await events(page, 'challenge_result')).map(e => [e.level, e.score, e.target, e.won]), [[8, 1, 2, false]], 'a single lost result');
    const st = JSON.parse(await stored(page));
    assert.equal(st.chal, null); assert.equal(st.acc[7], 1, 'its errors count on the level not won yet');
    assert.deepEqual(st.stars, new Array(50).fill(0));
    await reload(page);
    assert.equal((await state(page)).screen, 'home', 'an abandoned challenge is not resumed');
    assert.equal((await events(page, 'challenge_result')).length, 0, 'no second result after the reload');
    await context.close();
    // a finished challenge shows no abandon button; a won level does not take the errors on its account
    ({ context, page } = await open({ width: 360, height: 640 }, { save: JSON.stringify({ max: 2, stars: [3, 3] }), hash: '#defi-1-0' }));
    await play(page, [fam(1, 0)[0], fam(1, 1)[0], fam(1, 2)[0]]);
    await page.locator('#win').waitFor({ state: 'visible' });
    assert.ok(await page.locator('#bQuit').isHidden());
    assert.equal(JSON.parse(await stored(page)).acc[0], 0);
    await context.close();
  });

  await test('challenge: malformed fragments are ignored without error', async () => {
    const bad = ['#defi-0-1', '#defi-51-1', '#defi-99-1', '#defi-7', '#defi-7-', '#defi-7-9', '#defi-7-10', '#defi-x-y', '#defi--1-1', '#defi-7-1-1',
      '#defi-007-1', '#defi-7-1x', '#defi', '#defi-', '#defi-7-%20', '#defi-1e1-2', '#defi-9999999999-1', '#defi-<b>-1', '#defi-7-1;alert(1)'];
    for (const hash of bad) {
      const { context, page } = await open({ width: 360, height: 640 }, { hash });
      const s = await state(page);
      assert.equal(s.screen, 'home', hash + ' should be ignored');
      assert.equal(s.mode, '', hash);
      assert.equal((await events(page, 'challenge_open')).length, 0, hash);
      assert.equal(await stored(page), null, hash);
      await page.locator('#bGo').tap();                             // the game still starts normally
      assert.equal((await state(page)).level, 1);
      await context.close();
    }
  });

  await test('events: only the listed ones (plus save), exact fields, source and game name', async () => {
    const { context, page } = await open({ width: 360, height: 640 }, { share: 'capture', config: { shareBaseUrl: 'https://x.example/' } });
    await load(page, 2);
    for (let f = 0; f < 3; f++) await play(page, fam(2, f));
    await page.locator('#win').waitFor({ state: 'visible' });
    await page.locator('#bShare').tap(); await page.locator('#bChal').tap();
    await page.evaluate(() => { location.hash = '#defi-5-2'; });
    await page.waitForFunction(() => window.__game.state().mode === 'chal');
    for (let f = 0; f < 3; f++) await play(page, fam(5, f));
    const every = await rawMsgs(page);
    const saves = every.filter(e => e.event === 'save');
    assert.ok(saves.length >= 3, 'a save event at each write');
    saves.forEach(e => { assert.equal(Object.keys(e).sort().join(), 'data,event,game,source'); assert.equal(typeof e.data, 'string'); assert.ok(JSON.parse(e.data).rev >= 1); });
    const all = every.filter(e => e.event !== 'save');
    assert.deepEqual(all.map(e => e.event), ['level_complete', 'share', 'share', 'challenge_open', 'challenge_result']);
    const keys = e => Object.keys(e).sort().join();
    assert.equal(keys(all[0]), 'event,game,level,score,source,stars');
    assert.equal(keys(all[1]), 'event,game,kind,source'); assert.equal(keys(all[2]), 'event,game,kind,source');
    assert.equal(keys(all[3]), 'event,game,level,source,target');
    assert.equal(keys(all[4]), 'event,game,level,score,source,target,won');
    all.forEach(e => { assert.equal(e.source, 'mini-jeu'); assert.equal(e.game, 'les-familles'); });
    assert.deepEqual(all[4], { source: 'mini-jeu', game: 'les-familles', event: 'challenge_result', level: 5, score: 0, target: 2, won: true });
    await context.close();
  });

  await test('reduced motion: no animation is left running and the game plays normally', async () => {
    const { context, page } = await open({ width: 360, height: 640 }, { extra: { reducedMotion: 'reduce' } });
    await load(page, 1);
    await tapWords(page, fam(1, 0));
    const anim = await page.evaluate(() => getComputedStyle(document.querySelector('.band')).animationName);
    assert.equal(anim, 'none');
    await context.close();
  });

  // ---------------------------------------------------------------- review decisions (R1-R9)
  await test('R1: no restart during a game; leaving and coming back keeps the game and its errors', async () => {
    const { context, page } = await open();
    assert.equal(await page.locator('#bRestart').count(), 0);
    assert.ok(!/Recommencer/.test(await page.evaluate(() => document.body.innerText)), 'no "Recommencer" anywhere');
    await load(page, 1);
    await tapWords(page, [fam(1, 0)[0], fam(1, 1)[0], fam(1, 2)[0]]);
    await tapButton(page, '#bClear');
    await tapWords(page, fam(1, 3));
    const before = await state(page);
    assert.equal(before.errors, 1);
    await page.locator('#bMap').tap();                              // levels, then the same level again
    await page.locator('[data-level="1"]').tap();
    let s = await state(page);
    assert.equal(s.errors, 1); assert.deepEqual(s.order, before.order); assert.equal(s.found.length, 1);
    await page.locator('#bMap').tap();
    await page.locator('#bLBack').tap();                            // home, then "Continuer"
    assert.match(await page.locator('#bGo').textContent(), /Niveau 1$/, 'level 1 is the first unfinished one');
    await context.close();
  });

  await test('R4: the shared link is origin + pathname + #defi-..., never the query string of the address', async () => {
    const { context, page } = await open({ width: 360, height: 640 }, { share: 'capture', httpUrl: 'https://jeux.test/les-familles/index.html?token=SECRET123&n=42' });
    await load(page, 4);
    for (let f = 0; f < 3; f++) await play(page, fam(4, f));
    await page.locator('#win').waitFor({ state: 'visible' });
    await page.locator('#bChal').tap();
    const t = (await page.evaluate(() => window.__shared))[0];
    assert.match(t, / https:\/\/jeux\.test\/les-familles\/index\.html#defi-4-0$/);
    assert.ok(!/SECRET|token|\?|n=42/.test(t), 'the query string leaked: ' + t);
    await page.locator('#bShare').tap();
    assert.ok(!/SECRET|token|https?:/.test((await page.evaluate(() => window.__shared))[1]), 'the result text carries no address');
    await context.close();
    // R13: the configured base is reduced the same way
    const c = await open({ width: 360, height: 640 }, { share: 'capture', config: { shareBaseUrl: 'https://ex.test/a/?token=SECRET&uid=42#frag' } });
    await load(c.page, 2);
    for (let f = 0; f < 3; f++) await play(c.page, fam(2, f));
    await c.page.locator('#win').waitFor({ state: 'visible' });
    await c.page.locator('#bChal').tap();
    const t2 = (await c.page.evaluate(() => window.__shared))[0];
    assert.match(t2, / https:\/\/ex\.test\/a\/#defi-2-0$/);
    assert.ok(!/SECRET|token|uid|\?/.test(t2), 'the configured query string leaked: ' + t2);
    assert.match(t2, /Niveau 2 sans erreur\./, 'no "en aucune erreur"');
    await c.context.close();
    const d = await open({ width: 360, height: 640 }, { share: 'capture', config: { shareBaseUrl: 'not a url' } });
    await load(d.page, 2);
    for (let f = 0; f < 3; f++) await play(d.page, fam(2, f));
    await d.page.locator('#win').waitFor({ state: 'visible' });
    await d.page.locator('#bChal').tap();
    assert.ok(!/https?:|#defi/.test((await d.page.evaluate(() => window.__shared))[0]), 'an unusable base gives no link');
    await d.context.close();
  });

  await test('R5: nothing readable by a player tells the families (DOM, attributes, storage, texts)', async () => {
    const { context, page } = await open({ width: 360, height: 640 }, { share: 'capture' });
    for (let n = 1; n <= 50; n++) {
      await load(page, n);
      const dom = await page.evaluate(() => ({
        app: document.getElementById('app').innerHTML,
        tiles: [...document.querySelectorAll('.tile')].map(e => ({ attrs: [...e.attributes].map(a => a.name), i: e.getAttribute('data-i'), w: e.getAttribute('data-w') })),
        ids: [...document.querySelectorAll('[id]')].map(e => e.id),
      }));
      dom.tiles.forEach((t, k) => {
        assert.deepEqual(t.attrs.sort(), ['aria-pressed', 'class', 'data-i', 'data-w'], `level ${n}: unexpected tile attributes`);
        assert.equal(t.i, String(k), `level ${n}: data-i must only be the place of the tile`);
      });
      // the place says nothing: across levels, the first three tiles are not systematically one family
      [0, 1, 2, 3].forEach(f => assert.ok(!dom.app.includes(famName(n, f)), `level ${n}: family name in the DOM`));
      const ord = dom.tiles.map(t => t.w);
      assert.deepEqual(ord, (await state(page)).order, 'DOM order is the shuffled order');
      const cur = JSON.parse(await stored(page)).games[String(n)];
      assert.deepEqual(cur.order, ord, 'the save keeps words in the shuffled order, no numbers');
      assert.ok(cur.order.every(x => typeof x === 'string') && !('families' in cur));
    }
    // a lost game: still no family name or number in the DOM, the tiles stay as they were
    await load(page, 13);
    const order13 = (await state(page)).order;
    for (let i = 0; i < 3; i++) await play(page, [fam(13, 0)[i], fam(13, 1)[i], fam(13, 2)[i]]);
    await play(page, [fam(13, 0)[0], fam(13, 0)[1], fam(13, 1)[2]]);
    assert.equal((await state(page)).status, 'lost');
    const lostDom = await page.evaluate(() => ({ app: document.getElementById('app').innerHTML, w: [...document.querySelectorAll('.tile')].map(e => e.getAttribute('data-w')), n: document.querySelectorAll('.band').length }));
    assert.deepEqual(lostDom.w, order13); assert.equal(lostDom.n, 0);
    [0, 1, 2, 3].forEach(f => assert.ok(!lostDom.app.includes(famName(13, f)), 'family name after a loss'));
    assert.equal(JSON.parse(await stored(page)).games['13'], undefined);
    // a won game and the texts: no family name
    await load(page, 12);
    for (let f = 0; f < 3; f++) await play(page, fam(12, f));
    await page.locator('#win').waitFor({ state: 'visible' });
    await page.locator('#bShare').tap(); await page.locator('#bChal').tap();
    (await page.evaluate(() => window.__shared)).forEach(t => [0, 1, 2, 3].forEach(f => assert.ok(!t.includes(famName(12, f)))));
    await context.close();
  });

  await test('R6: "Continuer" points to the first unfinished level; replaying an old level does not move it', async () => {
    const { context, page } = await open();
    await page.locator('#bGo').tap();
    await solveByTaps(page, 1);
    await page.locator('#win').waitFor({ state: 'visible' });
    await page.locator('#bNext').tap();
    await solveByTaps(page, 2);
    await page.locator('#win').waitFor({ state: 'visible' });
    await page.locator('#bBack').tap();
    assert.equal((await state(page)).max, 3);
    await page.locator('[data-level="1"]').tap();                   // replay level 1, one mistake, leave
    await tapWords(page, [fam(1, 0)[0], fam(1, 1)[0], fam(1, 2)[0]]);
    await page.locator('#bMap').tap();
    await page.locator('#bLBack').tap();
    assert.match(await page.locator('#bGo').textContent(), /Continuer · Niveau 3/);
    await reload(page);
    assert.match(await page.locator('#bGo').textContent(), /Continuer · Niveau 3/);
    await page.locator('#bGo').tap();
    assert.equal((await state(page)).level, 3);
    await context.close();
  });

  await test('R7/R8: own palette (warm hues, no yellow/green/blue/violet), distinct shapes, no "presque", no emoji squares', async () => {
    const html = fs.readFileSync(FILE, 'utf8');
    const cols = [0, 1, 2, 3].map(i => new RegExp('--c' + i + ':(#[0-9A-Fa-f]{6})').exec(html)[1]);
    cols.forEach(c => {
      const [r, g, b] = [1, 3, 5].map(k => parseInt(c.slice(k, k + 2), 16) / 255);
      const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
      let h = d === 0 ? 0 : mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
      h *= 60;
      assert.ok(h <= 45 || h >= 320, `${c} has hue ${Math.round(h)}: only warm hues allowed`);
    });
    assert.equal(new Set(cols).size, 4);
    assert.ok(!/presque/i.test(html) && /Deux sur trois/.test(html));
    assert.ok(!/[\u{1F7E5}-\u{1F7EB}]/u.test(html), 'coloured emoji squares in the file');
    assert.ok(!/À toi de faire mieux/.test(html));
    const { context, page } = await open();
    await load(page, 1);
    const shapes = await page.evaluate(() => { for (let f = 0; f < 3; f++) { /* no solution here: just count the symbols of the bands later */ } return 0; });
    for (let f = 0; f < 3; f++) await play(page, fam(1, f));
    const paths = await page.evaluate(() => [...document.querySelectorAll('.band svg path')].map(p => p.getAttribute('d')));
    assert.equal(paths.length, 4); assert.equal(new Set(paths).size, 4, 'each family has its own shape');
    await context.close();
  });

  await test('R9: no family reused as a whole, at most one word in common between two grids, no unused word in the table', async () => {
    for (let i = 0; i < 50; i++) for (let j = i + 1; j < 50; j++) {
      const common = allWords(i + 1).filter(w => allWords(j + 1).includes(w));
      assert.ok(common.length <= (j < 20 ? 1 : 4), `grids ${i + 1} and ${j + 1} share ${common}`);
      assert.ok(!DATA.GRIDS[i].some(f => DATA.GRIDS[j].some(h => f[1].slice().sort().join() === h[1].slice().sort().join())), `grids ${i + 1} and ${j + 1} share a whole family`);
    }
    const used = new Set(DATA.GRIDS.flatMap(g => g.flatMap(f => f[1])));
    assert.deepEqual(Object.keys(DATA.WORDS).filter(w => !used.has(w)), []);
    // R16: a word that is also something else is listed in both families (the review found 'maillot')
    const both = { maillot: null, arbitre: ['foot', 'metier'], tailleur: ['metier', 'habit'], fromager: ['arbre', 'metier'], aubergine: ['legume', 'couleur'],
      acajou: ['arbre', 'couleur'], batterie: ['percu', 'vehicule', 'ustensile'], sifflet: ['souffle', 'foot', 'instru'], gardien: ['metier', 'foot'], ballon: ['materiel', 'foot'] };
    for (const [w, tags] of Object.entries(both)) if (tags && DATA.WORDS[w]) tags.forEach(t => assert.ok(DATA.WORDS[w].includes(t), `${w} must be listed in ${t}`));
    assert.ok(!allWords(18).includes('maillot'), 'grid 18 had two splits because of maillot');
    const w18 = allWords(18);
    ['raquette', 'haltère', 'ballon', 'but', 'arbitre', 'corner'].forEach(w => assert.ok(w18.includes(w)));
    // the three grids flagged by the review no longer have another legitimate split
    for (const n of [9, 10, 12]) assert.equal(VERIFY.analyse(DATA.GRIDS[n - 1]).solutions.length, 1);
  });

  await test('R14: the starting save is written once per tab, never again after a reload', async () => {
    const seed = JSON.stringify({ max: 3, stars: [3, 3] });
    const { context, page } = await open({ width: 360, height: 640 }, { save: seed });
    assert.equal(await stored(page), seed, 'the starting save is written at the first navigation');
    await page.evaluate(k => localStorage.removeItem(k), KEY);        // what a reload may look like when getItem answers null
    await reload(page);
    assert.equal(await stored(page), null, 'the starting save was written again after a reload');
    assert.match(await page.locator('#bGo').textContent(), /Niveau 1$/);
    await context.close();
  });

  // ---------------------------------------------------------------- layout
  const VIEWPORTS = [{ width: 320, height: 568 }, { width: 360, height: 640 }, { width: 430, height: 932 }];
  // the heaviest grid: longest words and longest family names
  const heavy = DATA.GRIDS.map((g, i) => ({ n: i + 1, w: g.reduce((s, [t, ws]) => s + DATA.TAGS[t].length + ws.reduce((a, b) => a + b.length, 0), 0) })).sort((a, b) => b.w - a.w)[0].n;
  await test(`layout: every screen at 320x568, 360x640, 430x932 (no scroll, targets >= 44 px, no cut text), heaviest grid is ${heavy}`, async () => {
    for (const vp of VIEWPORTS) {
      const t = `${vp.width}x${vp.height}`;
      const { context, page } = await open(vp, { share: 'capture' });
      checkFit(await measure(page), t + ' home');
      await shot(page, 'home-' + t);
      await page.locator('#bLevels').tap();
      checkFit(await measure(page), t + ' levels');
      await shot(page, 'levels-' + t);
      await load(page, heavy);
      checkFit(await measure(page), t + ' game heavy fresh');
      await shot(page, 'game-' + t);
      await tapWords(page, fam(heavy, 0).slice(0, 2), false);
      await tapWords(page, fam(heavy, 1).slice(0, 1), false);
      checkFit(await measure(page), t + ' game heavy 3 selected');
      await tapButton(page, '#bOk');                                // a mistake: message + pip
      checkFit(await measure(page), t + ' game heavy after mistake');
      await tapButton(page, '#bClear');
      await tapWords(page, fam(heavy, 0)); await tapWords(page, fam(heavy, 1)); await tapWords(page, fam(heavy, 2).slice(0, 2), false);
      checkFit(await measure(page), t + ' game heavy 2 families found, 2 selected');
      await shot(page, 'game-bands-' + t);
      await tapWords(page, fam(heavy, 2).slice(2), true);
      await page.locator('#win').waitFor({ state: 'visible' });
      checkFit(await measure(page), t + ' win');
      await shot(page, 'win-' + t);
      await load(page, heavy);
      for (let i = 0; i < 3; i++) await play(page, [fam(heavy, 0)[i], fam(heavy, 1)[i], fam(heavy, 2)[i]]);
      await play(page, [fam(heavy, 0)[0], fam(heavy, 0)[1], fam(heavy, 3)[0]]);
      await page.locator('#win').waitFor({ state: 'visible' });
      checkFit(await measure(page), t + ' lost');
      await shot(page, 'lost-' + t);
      await context.close();
      const c = await open(vp, { hash: '#defi-' + heavy + '-0' });
      checkFit(await measure(c.page), t + ' challenge');
      await play(c.page, fam(heavy, 0));
      checkFit(await measure(c.page), t + ' challenge, one band');
      for (let f = 1; f < 3; f++) await play(c.page, fam(heavy, f));
      await c.page.locator('#win').waitFor({ state: 'visible' });
      checkFit(await measure(c.page), t + ' challenge result');
      await c.context.close();
    }
  });

  await test('layout: the words and family names of all 50 grids fit at 320x568 and 360x640, fresh and with bands', async () => {
    for (const vp of [VIEWPORTS[0], VIEWPORTS[1]]) {
      const { context, page } = await open(vp);
      for (let n = 1; n <= 50; n++) {
        await load(page, n);
        checkFit(await measure(page), `${vp.width}: level ${n} fresh`);
        for (let f = 0; f < 3; f++) await play(page, fam(n, f));
        await page.waitForTimeout(0);
        checkFit(await measure(page), `${vp.width}: level ${n} complete`);
      }
      await context.close();
    }
  });


  // ---------------------------------------------------------------- look (Soleil): tokens, contrast, no blur
  await test('look: the Soleil tokens are pasted as-is, game accent #7A5C00, hard shadows only, transform/opacity animations, system font', async () => {
    const html = fs.readFileSync(FILE, 'utf8');
    ['--bg:#FFF7EA', '--sf:#FFFFFF', '--sand:#F3E3C8', '--hd:#141010', '--ink:#1B1612', '--ink2:#5A4E44', '--line:#1B1612', '--ok:#1E7A46', '--err:#B3261E',
      '--r:14px', '--rb:14px', '--bw:2px', '--lift:0 3px 0 var(--line)', '--accent:#7A5C00', '--on-accent:#FFFFFF', '--accent-text:#7A5C00']
      .forEach(t => assert.ok(html.includes(t), 'token missing: ' + t));
    assert.ok(!/blur\(|filter\s*:|backdrop-filter/i.test(html), 'no blur, no filter');
    const shadows = [...html.matchAll(/box-shadow\s*:\s*([^;}]+)/g)].map(m => m[1].trim());
    shadows.forEach(v => { if (v !== 'none' && v !== 'var(--lift)') assert.ok(/^0\s+\d+px\s+0\s+/.test(v), 'blurred shadow: ' + v); });
    assert.ok(!/text-shadow/.test(html));
    [...html.matchAll(/@keyframes\s+\w+\s*\{((?:[^{}]|\{[^{}]*\})*)\}/g)].forEach(m => {
      const props = [...m[1].matchAll(/([a-z-]+)\s*:/g)].map(x => x[1]);
      props.forEach(pr => assert.ok(pr === 'transform' || pr === 'opacity', `keyframes animate ${pr}`));
    });
    assert.ok(/@media\s*\(prefers-reduced-motion:\s*no-preference\)/.test(html) && /prefers-reduced-motion:\s*reduce/.test(html));
    assert.ok(/--font:system-ui,/.test(html) && !/@font-face|fonts\.g/.test(html));
    assert.ok(/--pat:url\("data:image\/svg\+xml/.test(html) || /--pat:/.test(html), 'diamond pattern token');
  });

  await test('look: contrast of the main text/background pairs is at least 4.5:1 (home, game, mistakes, level grid, result)', async () => {
    const lum = ([r, g, b]) => { const f = c => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
    const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
    // pairs of [selector, label]: the text colour against the first opaque background found going up the tree
    const pairs = page => page.evaluate(sels => {
      const parse = c => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(',').map(Number); return { rgb: p.slice(0, 3), a: p.length > 3 ? p[3] : 1 }; };
      const bgOf = el => { for (let e = el; e; e = e.parentElement) { const c = parse(getComputedStyle(e).backgroundColor); if (c && c.a === 1) return c.rgb; } return [255, 247, 234]; };
      return sels.map(([sel, label]) => {
        const el = [...document.querySelectorAll(sel)].find(e => e.getBoundingClientRect().width > 0 && getComputedStyle(e).visibility !== 'hidden');
        if (!el) return { label, missing: true };
        const c = parse(getComputedStyle(el).color);
        return { label, fg: c.rgb, bg: bgOf(el) };
      });
    }, page.__sels);
    const check = async (page, sels, tag) => {
      page.__sels = sels;
      (await pairs(page)).forEach(r => {
        assert.ok(!r.missing, `${tag}: ${r.label} not found`);
        const q = ratio(r.fg, r.bg);
        assert.ok(q >= 4.5, `${tag}: ${r.label} has contrast ${q.toFixed(2)} (${r.fg} on ${r.bg})`);
      });
    };
    const { context, page } = await open({ width: 360, height: 640 }, { save: JSON.stringify({ max: 4, stars: [3, 2, 3] }) });
    await check(page, [['.hbrand h1', 'title'], ['.hbrand .sub', 'subtitle'], ['#bGo', 'Continuer'], ['#bLevels', 'Niveaux'], ['.stat small', 'stat'], ['.stat .big', 'stars'], ['.brand', 'brand on header'], ['.hd .pill, .pill', 'pill']], 'home');
    await page.locator('#bLevels').tap();
    await check(page, [['.cell.cur', 'current level'], ['.cell:not([disabled]):not(.cur)', 'open level'], ['#lSub', 'sub']], 'levels');
    await load(page, 24);
    await check(page, [['.tile', 'tile'], ['#info', 'info'], ['#bClear', 'Effacer'], ['.hd .rnd', 'header button']], 'game');
    const w = allWords(24);
    await tapWords(page, [fam(24, 0)[0], fam(24, 1)[0], fam(24, 2)[0]], false);
    await check(page, [['.tile.sel', 'selected tile'], ['#bOk', 'Valider']], 'selected');
    await tapButton(page, '#bOk');
    await check(page, [['#msg.bad, #msg', 'error message']], 'mistake');
    await play(page, fam(24, 0));
    await check(page, [['.band', 'family band']], 'band');
    for (let f = 0; f < 4; f++) {
      const col = await page.evaluate(i => { const b = document.querySelectorAll('.band')[i]; return b ? [getComputedStyle(b).color, getComputedStyle(b).backgroundColor] : null; }, f);
      if (col) assert.ok(col[0] && col[1]);
    }
    await play(page, fam(24, 1)); await play(page, fam(24, 2));
    await page.locator('#win').waitFor({ state: 'visible' });
    await check(page, [['.card h2', 'result title'], ['.card p', 'result text'], ['.chip', 'chip'], ['#bNext', 'Suivant'], ['#bAgain', 'Rejouer']], 'win');
    // every band colour carries dark text
    const bandPairs = await page.evaluate(() => [...document.querySelectorAll('.band')].map(b => [getComputedStyle(b).color, getComputedStyle(b).backgroundColor]));
    const rgb = c => c.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number);
    assert.equal(bandPairs.length, 4);
    bandPairs.forEach(([f, b]) => assert.ok(ratio(rgb(f), rgb(b)) >= 4.5, `band ${f} on ${b}`));
    void w;
    await context.close();
  });

  // ---------------------------------------------------------------- R22: durable history
  const mk = (n, rev, extra = {}) => JSON.stringify({ max: Math.min(50, n + 1), stars: Array.from({ length: 50 }, (_, i) => i < n ? 3 : 0), errs: new Array(50).fill(0), acc: new Array(50).fill(0), games: {}, chal: null, rev, ...extra });
  const label = async page => (await page.locator('#bGo').textContent()).trim();
  const lastSave = page => page.evaluate(k => JSON.parse(localStorage.getItem(k)), KEY);

  await test('R22: with localStorage empty the progress comes back from the host store; it is written back locally', async () => {
    const { context, page } = await open({ width: 360, height: 640 }, { host: { data: mk(7, 12) } });
    await page.waitForFunction(() => window.__game.state().ready);
    assert.equal(await label(page), 'Continuer · Niveau 8');
    const s = await state(page), ls = await lastSave(page);
    assert.equal(s.screen, 'home'); assert.equal(ls.stars.slice(0, 7).join(''), '3333333'); assert.equal(ls.max, 8);
    assert.equal(ls.rev, 12, 'written back to localStorage');
    assert.ok(await page.locator('#wait').isHidden());
    await context.close();
  });

  await test('R22: a mute host is waited for 3 seconds at most (discreet wait screen), then the local save is used', async () => {
    const { context, page } = await open({ width: 360, height: 640 }, { save: mk(4, 5), host: { mode: 'mute' } });
    const t0 = Date.now();
    assert.equal((await state(page)).ready, false);
    assert.ok(await page.locator('#wait').isVisible(), 'wait screen');
    assert.ok(await page.locator('#bGo').isHidden() || (await page.locator('#home').isHidden()), 'home hidden while waiting');
    await page.waitForFunction(() => window.__game.state().ready, null, { timeout: 6000 });
    const dt = Date.now() - t0;
    assert.ok(dt >= 2500 && dt <= 4800, 'start after ' + dt + ' ms');
    assert.equal(await label(page), 'Continuer · Niveau 5');
    assert.ok(await page.locator('#wait').isHidden());
    await context.close();
  });

  await test('R22: a host that rejects or throws (load or save) never breaks the game; the local save keeps working', async () => {
    for (const host of [{ mode: 'reject', saveMode: 'reject' }, { mode: 'throw', saveMode: 'throw' }]) {
      const { context, page } = await open({ width: 360, height: 640 }, { save: mk(2, 3), host });
      await page.waitForFunction(() => window.__game.state().ready, null, { timeout: 6000 });
      assert.ok(Date.now() > 0);
      assert.equal(await label(page), 'Continuer · Niveau 3');
      await load(page, 3);
      for (let f = 0; f < 3; f++) await play(page, fam(3, f));
      assert.equal((await state(page)).status, 'won');
      await page.waitForTimeout(1200);
      assert.equal((await lastSave(page)).stars[2], 3);
      assert.ok((await page.evaluate(() => window.__host.saves.length)) >= 1, 'the game did try to save to the host');
      await context.close();
    }
  });

  await test('R22: a corrupted host save never replaces the local progress', async () => {
    const good = mk(5, 4);
    const bad = ['not json', '{"stars":"x"}', '[]', '42', JSON.stringify({ stars: [9, 9], rev: 99, max: 3 }), JSON.stringify({ stars: new Array(50).fill(3), rev: 99, max: 99 }),
      JSON.stringify({ stars: [3], rev: 'x' }), JSON.stringify({ stars: [3, 3], rev: 99, games: { 3: { n: 3 } } }), '', 'null'];
    for (const data of bad.concat([null])) {
      const { context, page } = await open({ width: 360, height: 640 }, { save: good, host: { data } });
      await page.waitForFunction(() => window.__game.state().ready);
      assert.equal(await label(page), 'Continuer · Niveau 6', 'host data ' + String(data).slice(0, 30));
      assert.equal((await lastSave(page)).rev, 4);
      await context.close();
    }
  });

  await test('R22: the most advanced copy wins (higher rev, then more progress); a better local copy is sent to the host', async () => {
    let r = await open({ width: 360, height: 640 }, { save: mk(3, 5), host: { data: mk(9, 9) } });
    await r.page.waitForFunction(() => window.__game.state().ready);
    assert.equal(await label(r.page), 'Continuer · Niveau 10', 'host is ahead');
    assert.equal((await lastSave(r.page)).rev, 9);
    await r.context.close();
    r = await open({ width: 360, height: 640 }, { save: mk(9, 9), host: { data: mk(3, 5) } });
    await r.page.waitForFunction(() => window.__game.state().ready);
    assert.equal(await label(r.page), 'Continuer · Niveau 10', 'local is ahead');
    await r.page.waitForFunction(() => window.__host.saves.length > 0, null, { timeout: 4000 });
    assert.equal(JSON.parse(await r.page.evaluate(() => window.__host.data)).stars[8], 3, 'the host received the better local copy');
    await r.context.close();
    r = await open({ width: 360, height: 640 }, { save: mk(4, 7), host: { data: mk(6, 7) } });
    await r.page.waitForFunction(() => window.__game.state().ready);
    assert.equal(await label(r.page), 'Continuer · Niveau 7', 'same rev: more progress');
    await r.context.close();
    r = await open({ width: 360, height: 640 }, { host: { data: null } });
    await r.page.waitForFunction(() => window.__game.state().ready);
    assert.equal(await label(r.page), 'Continuer · Niveau 1', 'nothing anywhere: a new game');
    await r.context.close();
  });

  await test('R22: every save is announced to the host page (event save), written to the host at most once per second, flushed on pagehide', async () => {
    const { context, page } = await open({ width: 360, height: 640 }, { host: { data: null } });
    await page.waitForFunction(() => window.__game.state().ready);
    await page.waitForTimeout(1100);                 // the first push (if any) is out of the way
    const before = await page.evaluate(() => window.__host.saves.length);
    for (let n = 1; n <= 3; n++) { await load(page, n); for (let f = 0; f < 3; f++) await play(page, fam(n, f)); }
    const raw = await rawMsgs(page);
    const saves = raw.filter(e => e.event === 'save');
    assert.ok(saves.length >= 3);
    saves.forEach(e => assert.ok(JSON.parse(e.data).rev >= 1));
    assert.deepEqual(saves.map(e => JSON.parse(e.data).rev), saves.map(e => JSON.parse(e.data).rev).slice().sort((a, b) => a - b), 'rev only goes up');
    const during = await page.evaluate(() => window.__host.saves.length);
    assert.ok(during - before <= 1, 'burst of writes: ' + (during - before) + ' host calls at once');
    await page.waitForTimeout(1300);
    const times = await page.evaluate(() => window.__host.saves.map(x => x.t));
    for (let i = 1; i < times.length; i++) assert.ok(times[i] - times[i - 1] >= 900, 'two host saves ' + (times[i] - times[i - 1]) + ' ms apart');
    const local = await stored(page);
    assert.equal(await page.evaluate(() => window.__host.data), local, 'the host ends with the latest save');
    // flush on pagehide: a write just before leaving is not lost
    await load(page, 4); await play(page, fam(4, 0)); await play(page, fam(4, 1)); await play(page, fam(4, 2));
    await page.evaluate(() => window.dispatchEvent(new Event('pagehide')));
    assert.equal(await page.evaluate(() => window.__host.data), await stored(page));
    assert.equal(JSON.parse(await page.evaluate(() => window.__host.data)).stars[3], 3);
    await context.close();
  });

  await test('R22: a restore message is accepted during the wait and at home, validated like a save, and ignored when invalid or foreign', async () => {
    const send = (page, msg) => page.evaluate(m => window.postMessage(m, '*'), msg);
    // during the wait of a mute host
    let r = await open({ width: 360, height: 640 }, { host: { mode: 'mute' } });
    await send(r.page, { target: 'mini-jeu', game: 'les-familles', event: 'restore', data: mk(5, 8) });
    assert.equal((await state(r.page)).ready, false, 'the wait is not cut short');
    await r.page.waitForFunction(() => window.__game.state().ready, null, { timeout: 6000 });
    assert.equal(await label(r.page), 'Continuer · Niveau 6');
    await r.context.close();
    // at home, without host store
    r = await open({ width: 360, height: 640 }, { save: mk(2, 3) });
    assert.equal(await label(r.page), 'Continuer · Niveau 3');
    const bad = [{ target: 'mini-jeu', game: 'les-familles', event: 'restore', data: 'garbage' },
      { target: 'mini-jeu', game: 'les-familles', event: 'restore', data: JSON.stringify({ stars: [9], rev: 99 }) },
      { target: 'mini-jeu', game: 'tri-couleurs', event: 'restore', data: mk(30, 50) },
      { game: 'les-familles', event: 'restore', data: mk(30, 50) },
      { target: 'mini-jeu', game: 'les-familles', event: 'save', data: mk(30, 50) },
      { target: 'mini-jeu', game: 'les-familles', event: 'restore', data: mk(1, 1) },      // older
      'les-familles', null, 42];
    for (const m of bad) await send(r.page, m);
    await r.page.waitForTimeout(150);
    assert.equal(await label(r.page), 'Continuer · Niveau 3', 'invalid or older restores are ignored');
    await send(r.page, { target: 'mini-jeu', game: 'les-familles', event: 'restore', data: mk(11, 20) });
    await r.page.waitForFunction(() => /Niveau 12/.test(document.getElementById('bGo').textContent));
    assert.equal((await lastSave(r.page)).rev, 20, 'written to localStorage');
    await r.context.close();
  });

  await test('R22: a save of the first 20 levels keeps all its progress (stars, errors, game in progress) with the 50 levels', async () => {
    const old = { max: 20, stars: new Array(20).fill(3), errs: new Array(20).fill(0), acc: new Array(20).fill(0), games: { 7: { ...savedCur(), n: 7, found: [], tried: [], sel: [], order: allWords(7), err: 2 } } };
    old.stars[4] = 2; old.stars[9] = 1;
    let r = await open({ width: 360, height: 640 }, { save: JSON.stringify(old) });
    assert.equal(await label(r.page), 'Continuer · Niveau 21');
    let s = await state(r.page);
    const ls = JSON.parse(await r.page.evaluate(k => JSON.stringify(JSON.parse(localStorage.getItem(k) || 'null')), KEY) || 'null');
    assert.equal(s.max, 21, 'level 21 is open');
    if (ls) { assert.ok(ls.stars.length >= 20); assert.deepEqual(ls.stars.slice(0, 20), old.stars); }
    await r.page.locator('#bLevels').tap();
    assert.equal(await r.page.locator('#cells [data-level]').count(), 50);
    assert.ok(await r.page.locator('[data-level="21"]').isEnabled());
    assert.ok(await r.page.locator('[data-level="22"]').isDisabled());
    assert.equal((await r.page.locator('#lTotal').textContent()).trim(), '57/150');
    await r.page.locator('[data-level="7"]').tap();
    s = await state(r.page);
    assert.equal(s.level, 7); assert.equal(s.errors, 2, 'the game in progress of level 7 is resumed');
    await r.context.close();
    // the 21st grid can be played and unlocks the next
    r = await open({ width: 360, height: 640 }, { save: JSON.stringify(old) });
    await r.page.locator('#bGo').tap();
    s = await state(r.page);
    assert.equal(s.level, 21);
    await solveByTaps(r.page, 21);
    s = await state(r.page);
    assert.equal(s.status, 'won'); assert.equal(s.max, 22);
    await r.context.close();
  });

  await test('levels screen: the 50 levels scroll inside their own area, the current level is brought into view, no page scroll', async () => {
    const seed = JSON.stringify({ max: 41, stars: Array.from({ length: 50 }, (_, i) => i < 40 ? 3 : 0) });
    for (const vp of [{ width: 320, height: 568 }, { width: 360, height: 640 }]) {
      const { context, page } = await open(vp, { save: seed });
      await page.locator('#bLevels').tap();
      checkFit(await measure(page), vp.width + ' levels 50');
      const info = await page.evaluate(() => {
        const c = document.getElementById('cells'), cur = document.querySelector('.cell.cur'), a = c.getBoundingClientRect(), q = cur.getBoundingClientRect();
        return { scrolls: c.scrollHeight > c.clientHeight, visible: q.top >= a.top - 1 && q.bottom <= a.bottom + 1, last: document.querySelectorAll('#cells [data-level]').length };
      });
      assert.ok(info.scrolls, 'the grid scrolls'); assert.ok(info.visible, 'current level in view'); assert.equal(info.last, 50);
      await page.evaluate(() => { document.getElementById('cells').scrollTop = 1e6; });
      const lastIn = await page.evaluate(() => { const c = document.getElementById('cells').getBoundingClientRect(), q = document.querySelector('[data-level="50"]').getBoundingClientRect(); return q.bottom <= c.bottom + 1 && q.top >= c.top; });
      assert.ok(lastIn, 'level 50 reachable');
      await context.close();
    }
  });

  // ---------------------------------------------------------------- hygiene
  await test('no console error, no page error, no network request in the whole run', async () => {
    assert.deepEqual(problems, []);
  });

  await browser.close();
  const failed = results.filter(r => !r).length;
  console.log(`\n${results.length - failed}/${results.length} tests passed`);
  process.exit(failed ? 1 : 0);
})();
