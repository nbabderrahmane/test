'use strict';
/*
 * Mobile acceptance tests for games/dessin-modele ("Petit Pinceau"). Plain node + playwright + node:assert.
 *   node tests/dessin-modele.spec.js        (set SHOTS=<dir> to also write screenshots)
 * The page is served over a local http server (never file://). Real touches are used for the games played
 * from start to end (touchscreen taps) and for painting by dragging (CDP touch events).
 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { chromium } = require('playwright');

const FILE = path.join(__dirname, '..', 'games', 'dessin-modele', 'index.html');
const KEY = 'mj:dessin-modele:v1';
const SHOTS = process.env.SHOTS || '';
const MOBILE = { hasTouch: true, isMobile: true, deviceScaleFactor: 2 };
const VIEWPORTS = [{ width: 320, height: 568 }, { width: 360, height: 640 }, { width: 430, height: 932 }];
const SERIES_W = [5, 6, 7, 8, 8, 8, 8, 9, 9, 9, 10, 10, 10, 10, 10];
const NB = 150, NS = 15;               // drawings, series (of 10)
const NNBSP = '\u202F';                  // thin no-break space before the "!" of the end title
const pause = ms => new Promise(r => setTimeout(r, ms));   // a realistic gap between two gestures

let browser, server, BASE;
let LV = [];                      // the 150 models, read from the game once
const problems = [];              // console errors, page errors, unexpected requests (all pages)
const results = [];

const doneStr = n => '1'.repeat(n) + '0'.repeat(NB - n);
// Builds a version-2 save (by stable id) from the readable form: done = '1010..' by position, wip = {number: {p, c}}, cur = number.
const idOf = k => (LV[k - 1] ? LV[k - 1].id : String(k));
const save = (o = {}) => {
  const b = Object.assign({ done: doneStr(0), wip: {}, snd: 0, cur: 0, rev: 1 }, o), w = {};
  Object.keys(b.wip).forEach(k => { w[idOf(k)] = b.wip[k]; });
  return JSON.stringify({ v: 2, rev: b.rev, done: b.done.split('').map((c, i) => c === '1' ? LV[i].id : null).filter(Boolean), wip: w, snd: b.snd, cur: b.cur ? idOf(b.cur) : '' });
};

// Opens the game. opts: save (raw string, written once per tab), extra (context options), audio (count AudioContext).
async function open(viewport = { width: 360, height: 640 }, opts = {}) {
  const context = await browser.newContext({ ...MOBILE, viewport, ...(opts.extra || {}) });
  await context.addInitScript(({ save, key, audio, host }) => {
    window.__msgs = [];
    if (host) {                                  // a fake host storage, in memory (window.MJ_CONFIG.storage)
      window.__hostSaves = []; window.__hostLoads = 0; window.__hostData = host.data === undefined ? null : host.data;
      window.MJ_CONFIG = { storage: {
        load() {
          window.__hostLoads++;
          if (host.mode === 'silent') return new Promise(() => {});
          if (host.mode === 'reject') return Promise.reject(new Error('host refuses'));
          if (host.mode === 'throw') throw new Error('host broke');
          if (host.mode === 'slow') return new Promise(r => setTimeout(() => r(window.__hostData), host.delay));
          return Promise.resolve(window.__hostData);
        },
        save(j) {
          window.__hostSaves.push({ t: Date.now(), j });
          if (host.saveThrows) throw new Error('save broke');
          window.__hostData = j;
          return host.saveRejects ? Promise.reject(new Error('save refused')) : undefined;
        } } };
    }
    window.addEventListener('message', e => { if (e.data && e.data.source === 'mini-jeu') window.__msgs.push(e.data); });
    try { if (save !== null && !sessionStorage.getItem('__seeded')) { sessionStorage.setItem('__seeded', '1'); localStorage.setItem(key, save); } } catch (e) { /* ignore */ }
    if (audio) {
      window.__audio = 0; const Orig = window.AudioContext || window.webkitAudioContext;
      window.AudioContext = function () { window.__audio++; return new Orig(); }; window.webkitAudioContext = window.AudioContext;
    }
  }, { save: opts.save === undefined ? null : opts.save, key: KEY, audio: !!opts.audio, host: opts.host || null });
  const page = await context.newPage();
  page.on('console', m => { if (m.type() === 'error') problems.push('console.error: ' + m.text()); });
  page.on('pageerror', e => problems.push('pageerror: ' + e.message));
  page.on('request', r => { if (r.url().split('#')[0] !== BASE) problems.push('request: ' + r.url()); });
  await page.goto(BASE);
  await page.waitForFunction(() => !!window.__game);
  if (opts.host && !opts.noWait) await page.waitForFunction(() => !window.__game.state().waiting);
  return { context, page };
}
async function reload(page) {
  await page.evaluate(() => { window.__old = true; });
  await page.reload();
  await page.waitForFunction(() => !!window.__game && !window.__old);
}
const state = page => page.evaluate(() => window.__game.state());
const stored = page => page.evaluate(k => localStorage.getItem(k), KEY);
const msgs = page => page.evaluate(() => window.__msgs.slice());
const center = (page, sel) => page.evaluate(s => { const r = document.querySelector(s).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, sel);
async function tap(page, sel) { if (/^#(next|ehome)$/.test(sel)) await page.waitForTimeout(750); const [x, y] = await center(page, sel); await page.touchscreen.tap(x, y); }
async function tapCell(page, i) { const [x, y] = await page.evaluate(k => window.__game.cell(k), i); await page.touchscreen.tap(x, y); }
const swatch = v => `#pal .sw[data-v="${v}"]`;
async function pick(page, v) { await tap(page, swatch(v)); }

// Plays the current piece (cells and colours known from the models) with real taps; returns once the game moved on.
async function playPiece(page, n) {
  const st = await state(page), L = LV[n - 1], cells = L.pieces[st.piece];
  const by = {}; cells.forEach(j => { (by[L.g[j]] = by[L.g[j]] || []).push(j); });
  for (const c of Object.keys(by)) { await pick(page, c); for (const j of by[c]) await tapCell(page, j); }
  try { await page.waitForFunction(p => { const s = window.__game.state(); return s.screen !== 'game' || s.piece > p; }, st.piece, { timeout: 6000 }); }
  catch (e) { throw new Error('piece ' + st.piece + ' of level ' + n + ' not accepted; state ' + JSON.stringify(await state(page)) + ' cells ' + JSON.stringify(cells) + ' colours ' + JSON.stringify(by)); }
}
async function playAllByTaps(page, n) {
  for (let k = 0; k < 60; k++) { const q = await state(page); if (q.screen !== 'game' || q.level !== n || q.done.includes(n)) return; await playPiece(page, n); }
}
async function shot(page, name) { if (SHOTS) { fs.mkdirSync(SHOTS, { recursive: true }); await page.screenshot({ path: path.join(SHOTS, name + '.png') }); } }

async function test(name, fn) {
  if (process.env.ONLY && !name.includes(process.env.ONLY)) return;
  try { await fn(); results.push(true); console.log('  ok   ' + name); }
  catch (e) { results.push(false); console.log('  FAIL ' + name + '\n       ' + String(e && e.stack || e).split('\n').slice(0, 6).join('\n       ')); }
}

// What must hold on every screen: no page scroll, nothing outside the window, buttons >= 48 px.
const measure = page => page.evaluate(() => {
  const vw = innerWidth, vh = innerHeight, d = document.documentElement, o = { vw, vh, bad: [] };
  if (d.scrollWidth > vw || d.scrollHeight > vh || document.body.scrollWidth > vw || document.body.scrollHeight > vh) o.bad.push('page scrolls ' + d.scrollWidth + 'x' + d.scrollHeight);
  const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  document.querySelectorAll('button').forEach(b => {
    if (!vis(b)) return; const r = b.getBoundingClientRect();
    if (r.width < 47.5 || r.height < 47.5) o.bad.push('small button ' + (b.id || b.className) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height));
  });
  ['#hhead', '#play', '#gal', '#bar', '#top', '#modelw', '#loupew', '#boardw', '#board', '#pal', '#end', '#endc', '#next'].forEach(s => {
    const e = document.querySelector(s); if (!e || !vis(e)) return; const r = e.getBoundingClientRect();
    if (r.left < -0.5 || r.right > vw + 0.5 || r.top < -0.5 || r.bottom > vh + 0.5) o.bad.push(s + ' outside the window');
  });
  const g = document.getElementById('gal'); if (g && vis(g) && g.scrollWidth > g.clientWidth) o.bad.push('gallery scrolls sideways');
  const m = document.getElementById('top'), b = document.getElementById('boardw'), p = document.getElementById('pal');
  if (m && vis(m) && vis(b)) {
    const rm = m.getBoundingClientRect(), rb = b.getBoundingClientRect(), rp = p.getBoundingClientRect(), bd = document.getElementById('board').getBoundingClientRect();
    if (rm.bottom > rb.top + 1) o.bad.push('model overlaps board'); if (rb.bottom > rp.top + 1) o.bad.push('board overlaps palette');
    if (bd.left < rb.left - 1 || bd.right > rb.right + 1 || bd.top < rb.top - 1 || bd.bottom > rb.bottom + 1) o.bad.push('board overflows its area');
    const swe = [...document.querySelectorAll('#pal .sw')], sw = swe.map(e => e.getBoundingClientRect());
    if (swe.some(e => e.offsetTop !== swe[0].offsetTop)) o.bad.push('palette on several lines');
    if (sw.some(r => r.left < -0.5 || r.right > vw + 0.5)) o.bad.push('palette outside the window');
    o.cell = Math.round(bd.width / (window.__game.levels[window.__game.state().level - 1].w));
  }
  return o;
});
const fit = (m, label, minCell = 0) => { assert.deepEqual(m.bad, [], label + ': ' + m.bad.join('; ')); if (minCell) { assert.ok(m.cell !== undefined, label + ': the board was not measured'); assert.ok(m.cell >= minCell, `${label}: cells ${m.cell}px < ${minCell}`); } };

(async () => {
  server = http.createServer((q, r) => {
    if (q.url.split('?')[0] === '/' || q.url.split('?')[0] === '/index.html') { r.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); r.end(fs.readFileSync(FILE)); }
    else { r.writeHead(404); r.end(); }
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  BASE = 'http://127.0.0.1:' + server.address().port + '/';
  browser = await chromium.launch();
  { const { context, page } = await open(); LV = await page.evaluate(() => JSON.parse(JSON.stringify(window.__game.levels))); await context.close(); }

  // ---------------------------------------------------------------- the 100 models
  await test('the game is one file under 150 KB, with no external resource', async () => {
    const src = fs.readFileSync(FILE, 'utf8');
    assert.ok(fs.statSync(FILE).size < 150 * 1024, 'size ' + fs.statSync(FILE).size);
    assert.ok(!/<(img|link|iframe|audio|video)\b/i.test(src) && !/<script[^>]+src=/i.test(src), 'external tag');
    assert.ok(!/https?:\/\//i.test(src.replace(/xmlns="http:\/\/www\.w3\.org\/2000\/svg"/g, '')), 'a URL in the source');
  });

  await test('150 models in 15 series of 10, with names and stable ids', async () => {
    assert.equal(LV.length, NB);
    const names = LV.map(l => l.name);
    assert.equal(new Set(names).size, NB, 'duplicate names');
    assert.equal(new Set(LV.map(l => l.id)).size, NB, 'duplicate ids'); LV.forEach(l => assert.ok(/^[a-z0-9-]{3,40}$/.test(l.id), 'id ' + l.id));
    names.forEach(n => assert.ok(/^\S.{2,24}$/.test(n), 'name ' + n));
    LV.forEach((l, i) => assert.equal(l.series, Math.floor(i / 10)));
    const { palette, series } = await (async () => { const { context, page } = await open(); const r = await page.evaluate(() => ({ palette: window.__game.palette, series: window.__game.series })); await context.close(); return r; })();
    assert.equal(series.length, NS);
    series.forEach(s => assert.ok(s.length >= 4 && s.length <= 16, s));
    assert.equal(new Set(Object.values(palette).map(p => p[2])).size, Object.keys(palette).length, 'two colours share a symbol');
    assert.equal(new Set(Object.values(palette).map(p => p[1])).size, Object.keys(palette).length, 'two colours share a hex value');
  });

  await test('every model is valid: size, palette indices, pieces cover each coloured cell exactly once', async () => {
    const { context, page } = await open(); const palette = await page.evaluate(() => window.__game.palette); await context.close();
    const grids = new Set();
    LV.forEach((l, i) => {
      const t = `#${l.n} ${l.name}`;
      assert.equal(l.w, SERIES_W[Math.floor(i / 10)], t + ': width of its series');
      assert.equal(l.h, l.w, t + ': square');
      assert.equal(l.g.length, l.w * l.h, t + ': grid length'); assert.equal(l.p.length, l.g.length, t + ': piece map length');
      assert.ok(l.pal.length >= 2 && l.pal.length <= 6, t + ': 2-6 colours');
      assert.ok(l.w <= 10 && l.h <= 10, t + ': grid at most 10x10');
      l.pal.forEach(k => assert.ok(palette[k], t + ': colour ' + k));
      assert.equal(new Set(l.pal).size, l.pal.length, t + ': palette repeats a colour');
      const used = new Set();
      l.g.forEach(v => { assert.ok(Number.isInteger(v) && v >= -1 && v < l.pal.length, t + ': index ' + v); if (v >= 0) used.add(v); });
      assert.equal(used.size, l.pal.length, t + ': a palette colour is never used');
      const coloured = l.g.map((v, j) => v >= 0 ? j : -1).filter(j => j >= 0);
      assert.ok(coloured.length >= 8 && coloured.length <= 90, t + ': ' + coloured.length + ' coloured cells (8..90)');
      // pieces: a partition of the coloured cells
      const seen = new Set();
      l.pieces.forEach((pc, k) => {
        assert.ok(pc.length >= 2 && pc.length <= 12, `${t}: piece ${k} has ${pc.length} cells`);
        pc.forEach(j => { assert.ok(!seen.has(j), t + ': cell in two pieces'); seen.add(j); assert.ok(l.g[j] >= 0, t + ': piece covers an empty cell'); assert.equal(l.p[j], k, t + ': piece map'); });
        // contiguous (4 neighbours)
        const set = new Set(pc), q = [pc[0]], vis = new Set([pc[0]]);
        while (q.length) { const j = q.pop(); [j - l.w, j + l.w, (j % l.w) ? j - 1 : -1, (j % l.w) < l.w - 1 ? j + 1 : -1].forEach(k2 => { if (k2 >= 0 && k2 < l.g.length && set.has(k2) && !vis.has(k2)) { vis.add(k2); q.push(k2); } }); }
        assert.equal(vis.size, pc.length, `${t}: piece ${k} is not in one block`);
      });
      assert.equal(seen.size, coloured.length, t + ': pieces do not cover every coloured cell');
      l.p.forEach((k, j) => { if (l.g[j] < 0) assert.equal(k, -1, t + ': empty cell with a piece'); });
      assert.ok(l.pieces.length >= 2 && l.pieces.length <= 12, t + ': ' + l.pieces.length + ' pieces (2..12)');
      const key = l.w + ':' + l.g.join(',');
      assert.ok(!grids.has(key), t + ': same drawing twice'); grids.add(key);
    });
  });

  await test('difficulty grows from series to series (size, colours, piece size), within the brief', async () => {
    const mean = (a, f) => a.reduce((t, x) => t + f(x), 0) / a.length, ser = k => LV.slice(k * 10, k * 10 + 10);
    const area = [], col = [], psz = [], pmax = [];
    for (let k = 0; k < NS; k++) { const s = ser(k); area.push(s[0].w * s[0].h); col.push(mean(s, l => l.pal.length)); psz.push(mean(s, l => l.g.filter(v => v >= 0).length / l.pieces.length)); pmax.push(Math.max(...s.map(l => Math.max(...l.pieces.map(p => p.length))))); }
    for (let k = 1; k < NS; k++) assert.ok(area[k] >= area[k - 1], `grid area, series ${k + 1}`);
    // colours and piece size: the trend rises over thirds of the game (a single series may dip: at most 6 colours, new themes)
    const third = (a, t) => mean(a.slice(t * 5, t * 5 + 5), x => x);
    for (const a of [col, psz]) { assert.ok(third(a, 1) > third(a, 0) - 0.01 && third(a, 2) > third(a, 1) - 0.01, 'trend over thirds ' + [0, 1, 2].map(t => third(a, t).toFixed(2))); }
    const L = NS - 1;
    assert.ok(area[L] > area[0] * 3.5 && col[L] > col[0] * 2.3 && psz[L] > psz[0] * 1.8, 'the last series must be clearly harder than the first');
    ser(0).forEach(l => { assert.ok(l.pal.length <= 3, l.name + ': 2-3 colours at the start'); assert.ok(Math.max(...l.pieces.map(p => p.length)) <= 5, l.name + ': pieces of 3-4 cells at the start (5 for a lone detail)'); });
    assert.ok(col[0] >= 2 && col[0] <= 3);
    assert.ok(col[L] >= 5 && col[L] <= 6 && pmax[L] >= 10 && pmax[L] <= 12, `last series: ${col[L]} colours, pieces up to ${pmax[L]}`);
    ser(L).forEach(l => assert.ok(l.pal.length >= 4, l.name + ': 4+ colours in the big challenge'));
    // within a series the drawings never get easier by much: sorted by number of cells
    for (let k = 0; k < NS; k++) { const c = ser(k).map(l => l.g.filter(v => v >= 0).length); for (let i = 1; i < 10; i++) assert.ok(c[i] >= c[i - 1], `series ${k + 1}: drawing ${i + 1} has fewer cells than the previous one`); }
    // early levels go row by row: the piece order follows the rows
    ser(0).forEach(l => { const firsts = l.pieces.map(p => Math.min(...p)); for (let i = 1; i < firsts.length; i++) assert.ok(Math.floor(firsts[i] / l.w) >= Math.floor(firsts[i - 1] / l.w), l.name + ': rows in order'); });
  });

  // ---------------------------------------------------------------- home and unlocking
  await test('fresh start: the home screen, the play button, only the first drawing open', async () => {
    const { context, page } = await open();
    let s = await state(page);
    assert.equal(s.screen, 'home'); assert.equal(s.stars, 0); assert.equal(s.frontier, 1); assert.equal(s.muted, true);
    assert.equal(await page.locator('#gal .tile').count(), NB);
    assert.equal(await page.locator('#gal .tile:not([disabled])').count(), 1);
    assert.equal(await page.locator('#gal .tile.lk[disabled]').count(), NB - 1);
    assert.equal(await page.locator('#gal .tile.done').count(), 0);
    assert.equal(await page.locator('#gal canvas').count(), 1, 'only the open drawing has a thumbnail; the others are not shown');
    const pr = await page.locator('#play').boundingBox(); assert.ok(pr.height >= 64 && pr.width >= 200, 'big play button');
    await tap(page, '#gal .tile[data-n="2"]'); assert.equal((await state(page)).screen, 'home', 'a locked drawing does not open');
    await tap(page, '#play');
    s = await state(page); assert.equal(s.screen, 'game'); assert.equal(s.level, 1); assert.equal(s.piece, 0);
    await context.close();
  });

  await test('unlocking: one drawing at a time; a started series stays playable; Play always points at the first unfinished one', async () => {
    const { context, page } = await open({ width: 360, height: 640 }, { save: save({ done: doneStr(13) }) });
    let s = await state(page);
    assert.equal(s.stars, 13); assert.equal(s.frontier, 14);
    assert.equal(await page.locator('#gal .tile:not([disabled])').count(), 14);
    assert.equal(await page.locator('#gal .tile.done').count(), 13);
    assert.equal(await page.locator('#gal .tile[data-n="14"]').evaluate(e => e.classList.contains('cur')), true);
    assert.equal(await page.locator('#gal .tile[data-n="15"]').isDisabled(), true);
    // replay drawing 5 (series 1, long finished)
    await page.locator('#gal .tile[data-n="5"]').scrollIntoViewIfNeeded();
    await tap(page, '#gal .tile[data-n="5"]');
    s = await state(page); assert.equal(s.screen, 'game'); assert.equal(s.level, 5);
    await page.evaluate(() => window.__game.solve());
    s = await state(page); assert.equal(s.screen, 'end'); assert.equal(s.stars, 13, 'no extra star for a replay'); assert.equal(s.frontier, 14);
    await tap(page, '#ehome');
    s = await state(page); assert.equal(s.screen, 'home'); assert.equal(s.stars, 13);
    await tap(page, '#play'); s = await state(page); assert.equal(s.level, 14, 'Play = first unfinished');
    // finishing 14 opens 15 and only 15
    await page.evaluate(() => window.__game.solve());
    s = await state(page); assert.equal(s.stars, 14); assert.equal(s.frontier, 15);
    await tap(page, '#ehome');
    assert.equal(await page.locator('#gal .tile:not([disabled])').count(), 15);
    assert.equal(await page.locator('#gal .tile[data-n="16"]').isDisabled(), true);
    await context.close();
  });

  // ---------------------------------------------------------------- real games
  await test('first drawing played from the start by real taps: pieces, flourish, end screen, star, next', async () => {
    const { context, page } = await open(); await shot(page, 'home');
    await tap(page, '#play');
    let s = await state(page); const np = s.pieces;
    assert.ok(np >= 4);
    // a piece is not "done" until it is exactly right; the next one opens by itself
    await playPiece(page, 1); s = await state(page); assert.equal(s.piece, 1);
    assert.ok(await page.locator('#board .c.ok').count() >= 1, 'validated cells stay displayed');
    await shot(page, 'game-mid');
    await playAllByTaps(page, 1);
    await page.locator('#end').waitFor({ state: 'visible' });
    s = await state(page); assert.equal(s.screen, 'end'); assert.deepEqual(s.done, [1]); assert.equal(s.stars, 1);
    assert.equal((await page.locator('#endn').textContent()), LV[0].name + NNBSP + '!');
    assert.equal(await page.locator('#ends').evaluate(e => getComputedStyle(e).visibility), 'visible', 'a star for the first completion');
    const m = (await msgs(page)).filter(x => x.event === 'level_complete');
    assert.deepEqual(m, [{ source: 'mini-jeu', game: 'dessin-modele', event: 'level_complete', level: 1, id: LV[0].id }]);
    await shot(page, 'end');
    const raw = JSON.parse(await stored(page)); assert.equal(raw.v, 2); assert.deepEqual(raw.done, [LV[0].id]); assert.deepEqual(raw.wip, {}); assert.equal(raw.cur, '');
    await tap(page, '#next');
    s = await state(page); assert.equal(s.screen, 'game'); assert.equal(s.level, 2); assert.equal(s.piece, 0);
    await context.close();
  });

  await test('last drawing (the 10x10 challenge) played by real taps, then back home', async () => {
    const { context, page } = await open({ width: 360, height: 640 }, { extra: { reducedMotion: 'reduce' }, save: save({ done: doneStr(NB - 1) }) });
    await page.locator(`#gal .tile[data-n="${NB}"]`).scrollIntoViewIfNeeded();
    await tap(page, `#gal .tile[data-n="${NB}"]`);
    let s = await state(page); assert.equal(s.level, NB); assert.ok(s.pieces >= 8);
    await playAllByTaps(page, NB);
    s = await state(page); assert.equal(s.screen, 'end'); assert.equal(s.stars, NB); assert.equal(s.frontier, NB + 1);
    assert.equal(await page.locator('#endn').textContent(), LV[NB - 1].name + NNBSP + '!');
    await shot(page, 'end-100');
    await tap(page, '#next'); s = await state(page); assert.equal(s.screen, 'home', 'after the last drawing the next button leads home');
    assert.equal(await page.locator('#gal .tile.done').count(), NB);
    await context.close();
  });

  await test('every one of the 150 models can be completed (hook fills each piece in turn)', async () => {
    const { context, page } = await open({ width: 360, height: 640 }, { extra: { reducedMotion: 'reduce' } });
    const r = await page.evaluate(() => {
      const G = window.__game, out = [];
      for (let n = 1; n <= 150; n++) { G.loadLevel(n); G.solve(); const s = G.state(); if (s.screen !== 'end' || s.done.indexOf(n) < 0) out.push(n); }
      return { bad: out, stars: G.state().stars };
    });
    assert.deepEqual(r.bad, []); assert.equal(r.stars, NB);
    await context.close();
  });

  // ---------------------------------------------------------------- gestures
  await test('painting by dragging: one swipe paints several cells (fast swipes included) but only inside the active piece', async () => {
    const L = LV.slice(0, 10).find(l => { const p = l.pieces[0], n = p[p.length - 1] + 1; return p.length >= 3 && p.every((j, k) => j === p[0] + k && l.g[j] === l.g[p[0]]) && n % l.w !== 0 && l.p[n] === 1; });
    assert.ok(L, 'a drawing of the first series starts with a straight one-colour piece followed by another piece');
    const { context, page } = await open(); await page.evaluate(n => window.__game.loadLevel(n), L.n);
    const cdp = await context.newCDPSession(page);
    const touch = async (type, p) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: p ? [{ x: p[0], y: p[1] }] : [] });
    const pc0 = L.pieces[0], pc1 = [pc0[pc0.length - 1] + 1];
    await pick(page, L.g[pc0[0]]);
    // a quick flick from the first cell of the piece to the first cell of the NEXT piece: no step in between
    const a = await page.evaluate(i => window.__game.cell(i), pc0[0]), z = await page.evaluate(i => window.__game.cell(i), pc1[0]);
    await touch('touchStart', a); await pause(40); await touch('touchMove', z); await pause(40); await touch('touchEnd'); await pause(150);
    const s = await state(page);
    pc0.forEach(j => assert.equal(s.cells[j], String(L.g[pc0[0]]), 'cell ' + j + ' painted by the swipe'));
    assert.equal(s.cells[pc1[0]], '.', 'a cell of another piece stays empty');
    await page.waitForFunction(() => window.__game.state().piece === 1);
    await context.close();
  });

  await test('painting by dragging across a row of two colours with the touch kept down', async () => {
    const { context, page } = await open(); await page.evaluate(() => window.__game.loadLevel(10));   // checkerboard: rows alternate two colours
    const cdp = await context.newCDPSession(page);
    const touch = async (type, p) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: p ? [{ x: p[0], y: p[1] }] : [] });
    const L = LV[9], pc = L.pieces[0];
    // paint every cell of the piece with colour 0 by one drag, then fix the colour-1 cells by taps
    await pick(page, 0);
    const pts = []; for (const j of pc) pts.push(await page.evaluate(i => window.__game.cell(i), j));
    await touch('touchStart', pts[0]); for (let k = 1; k < pts.length; k++) { await pause(25); await touch('touchMove', pts[k]); } await touch('touchEnd'); await pause(150);
    let s = await state(page);
    pc.forEach(j => assert.equal(s.cells[j], '0'));
    assert.equal(s.piece, 0, 'wrong colours: the piece is not accepted');
    assert.ok(s.wrong > 0);
    await pick(page, 1);
    for (const j of pc) if (L.g[j] === 1) await tapCell(page, j);
    await page.waitForFunction(() => window.__game.state().piece === 1);
    await context.close();
  });

  await test('a wrong cell is corrected by painting over it; the eraser empties a cell; a tap outside the piece does nothing', async () => {
    const { context, page } = await open(); await tap(page, '#play');
    const L = LV[0], pc = L.pieces[0], right = L.g[pc[0]], wrong = L.pal.findIndex((_, k) => k !== right);
    await pick(page, wrong); await tapCell(page, pc[0]);
    let s = await state(page); assert.equal(s.cells[pc[0]], String(wrong));
    for (const j of pc.slice(1)) { await pick(page, right); await tapCell(page, j); }
    s = await state(page); assert.equal(s.piece, 0, 'one wrong cell: not accepted'); assert.equal(s.wrong, 1); assert.equal(s.busy, false);
    await tap(page, '#beraser'); assert.equal((await state(page)).tool, -1); await tapCell(page, pc[0]);
    s = await state(page); assert.equal(s.cells[pc[0]], '.'); assert.equal(s.wrong, 1);
    await tapCell(page, L.pieces[1][0]); assert.equal((await state(page)).cells[L.pieces[1][0]], '.', 'inactive cell');
    await pick(page, wrong); await tapCell(page, pc[0]); await pick(page, right); await tapCell(page, pc[0]);   // repaint over a wrong colour
    await page.waitForFunction(() => window.__game.state().piece === 1);
    await context.close();
  });

  await test('the cells to fill are marked without giving the colour', async () => {
    const { context, page } = await open(); await tap(page, '#play');
    const r = await page.evaluate(() => {
      const L = window.__game.levels[0], out = { act: 0, bad: [] };
      document.querySelectorAll('#board .c').forEach((e, i) => {
        const cls = e.className, inPiece = L.p[i] === 0, colour = / p[A-Z]\b/.test(cls);
        if (L.g[i] < 0) { if (!/\boff\b/.test(cls) || colour) out.bad.push('empty cell ' + i); return; }
        if (inPiece) { out.act++; if (!/\bact\b/.test(cls) || colour) out.bad.push('active cell ' + i + ' ' + cls); if (getComputedStyle(e).backgroundColor === 'rgb(255, 255, 255)') out.bad.push('active cell looks like a white paint ' + i); }
        else if (!/\block\b/.test(cls) || colour) out.bad.push('future cell ' + i + ' ' + cls);
      });
      return out;
    });
    assert.deepEqual(r.bad, []); assert.equal(r.act, LV[0].pieces[0].length);
    await context.close();
  });

  await test('every colour has its own symbol, on the palette and on the painted cells; swatches are at least 48 px', async () => {
    const big = LV.find(l => l.pal.length === 6);
    const { context, page } = await open({ width: 320, height: 568 }); await page.evaluate(n => window.__game.loadLevel(n), big.n);
    const info = await page.evaluate(() => [...document.querySelectorAll('#pal .sw:not(.er)')].map(b => { const r = b.getBoundingClientRect(); return { img: getComputedStyle(b.querySelector('i'), '::after').backgroundImage, w: r.width, h: r.height, label: b.getAttribute('aria-label') }; }));
    assert.equal(info.length, 6);
    info.forEach(i => { assert.ok(/^url\("data:image\/svg\+xml/.test(i.img), 'symbol ' + i.label); assert.ok(i.w >= 48 && i.h >= 48); });
    assert.equal(new Set(info.map(i => i.img)).size, 6, 'six distinct symbols');
    assert.equal(new Set(info.map(i => i.label)).size, 6, 'six distinct labels');
    await page.evaluate(() => window.__game.fill());
    const painted = await page.evaluate(() => { const e = document.querySelector('#board .c.ok'); return getComputedStyle(e, '::after').backgroundImage; });
    assert.ok(/^url\("data:image/.test(painted), 'painted cells carry the symbol too');
    await context.close();
  });

  // ---------------------------------------------------------------- help without punishment
  await test('the eye makes the colours of the current piece blink for two seconds', async () => {
    const { context, page } = await open(); await page.evaluate(() => window.__game.loadLevel(10));
    const need = [...new Set(LV[9].pieces[0].map(j => LV[9].g[j]))].sort();
    assert.equal(need.length, 2);
    await tap(page, '#beye');
    let s = await state(page); assert.deepEqual(s.blinking.slice().sort(), need);
    assert.deepEqual(await page.evaluate(() => [...document.querySelectorAll('#pal .sw.blink')].map(b => +b.dataset.v).sort()), need);
    assert.equal(await page.locator('#pal .sw').count(), LV[9].pal.length);
    await page.waitForTimeout(1400); assert.ok((await state(page)).blinking.length > 0, 'still blinking after 1.4 s');
    await page.waitForFunction(() => window.__game.state().blinking.length === 0 && !document.querySelector('#pal .sw.blink'), null, { timeout: 2000 });
    assert.equal((await state(page)).piece, 0, 'the eye changes nothing in the drawing');
    await context.close();
  });

  await test('after a while without progress a wrong or empty cell pulses gently; progress calms it', async () => {
    const { context, page } = await open(); await tap(page, '#play');
    await page.evaluate(() => window.__game.setHintDelay(500));
    await page.waitForFunction(() => window.__game.state().hint >= 0, null, { timeout: 4000 });
    let s = await state(page); const L = LV[0], i = s.hint;
    assert.ok(L.pieces[0].includes(i), 'the hint is inside the current piece');
    assert.equal(await page.locator(`#board .c[data-i="${i}"]`).evaluate(e => e.classList.contains('hint')), true);
    await pick(page, L.g[i]); await tapCell(page, i);
    s = await state(page); assert.equal(s.hint, -1, 'right colour on that cell: no more pulse');
    assert.equal(await page.locator('#board .c.hint').count(), 0);
    // while a piece is being accepted there is no hint
    await context.close();
    const c2 = await open(); await tap(c2.page, '#play');
    assert.equal((await state(c2.page)).hint, -1, 'no hint right away');
    await c2.page.waitForTimeout(1300); assert.equal((await state(c2.page)).hint, -1, 'no hint after 1 s with the 20 s delay');
    await c2.context.close();
  });

  // ---------------------------------------------------------------- saving
  await test('reload in the middle of a piece: the drawing comes back cell by cell, wrong cells included', async () => {
    const { context, page } = await open(); await tap(page, '#play');
    await playPiece(page, 1); await playPiece(page, 1);
    const L = LV[0], pc = L.pieces[2]; assert.ok(pc.length >= 3);
    const right = L.g[pc[0]], wrong = L.pal.findIndex((_, k) => k !== right);
    await pick(page, right); await tapCell(page, pc[0]); await tapCell(page, pc[1]);
    await pick(page, wrong); await tapCell(page, pc[2]);
    const before = await state(page); assert.equal(before.piece, 2);
    await reload(page);
    const after = await state(page);
    assert.equal(after.screen, 'game'); assert.equal(after.level, 1);
    assert.equal(after.piece, 2); assert.equal(after.cells, before.cells, 'every cell, wrong ones too'); assert.equal(after.wrong, before.wrong);
    assert.equal(await page.locator('#board .c.ok').count(), L.pieces[0].length + L.pieces[1].length);
    await playPiece(page, 1);   // keep playing normally: the saved cells count
    assert.equal((await state(page)).piece, 3);
    // going home then reloading: the home screen, nothing is re-opened
    await tap(page, '#bhome'); await reload(page);
    assert.equal((await state(page)).screen, 'home');
    await tap(page, '#play'); const s3 = await state(page); assert.equal(s3.piece, 3, 'Play resumes the same drawing where it stopped');
    await context.close();
  });

  await test('a drawing replayed from the gallery and left half done is kept, whichever drawing is open next', async () => {
    const { context, page } = await open({ width: 360, height: 640 }, { save: save({ done: doneStr(12) }) });
    await tap(page, '#gal .tile[data-n="3"]');
    await playPiece(page, 3); const mid = await state(page); assert.equal(mid.piece, 1);
    await tap(page, '#bhome'); await tap(page, '#play'); assert.equal((await state(page)).level, 13);
    await tap(page, '#bhome'); await page.locator('#gal .tile[data-n="3"]').scrollIntoViewIfNeeded(); await tap(page, '#gal .tile[data-n="3"]');
    const back = await state(page); assert.equal(back.level, 3); assert.equal(back.piece, 1); assert.equal(back.cells, mid.cells);
    await context.close();
  });

  await test('a valid saved drawing in progress is restored; cells of later pieces are ignored', async () => {
    const L = LV[0], p0 = L.pieces[0], p1 = L.pieces[1], wrong = L.pal.findIndex((_, k) => k !== L.g[p1[0]]);
    // piece 0 done, piece 1 half done with a wrong cell, and (not allowed) later pieces already painted in the save
    const cells = L.g.map((v, j) => (v < 0 ? '.' : L.p[j] === 1 ? '.' : String(v)));
    cells[p1[0]] = String(wrong);
    const raw = save({ wip: { 1: { p: 1, c: cells.join('') } }, cur: 1 });
    const { context, page } = await open({ width: 360, height: 640 }, { save: raw });
    const s = await state(page);
    assert.equal(s.screen, 'game'); assert.equal(s.piece, 1);
    const exp = L.g.map((v, j) => (v >= 0 && L.p[j] === 0) ? String(v) : '.'); exp[p1[0]] = String(wrong);
    assert.equal(s.cells, exp.join(''), 'validated pieces and the cells of the current piece are kept; later pieces are ignored');
    assert.equal(s.wrong, p1.length);
    assert.ok(p0.length > 0);
    await context.close();
  });

  await test('a corrupted save starts clean, with no error', async () => {
    const good = JSON.parse(save());
    const bads = ['not json at all', '{', 'null', '[]', '42', '""', '{"v":1}', '{"v":2,"done":"' + doneStr(5) + '"}',
      JSON.stringify({ ...good, done: '111' }), JSON.stringify({ ...good, done: 'x'.repeat(100) }), JSON.stringify({ ...good, done: 12345 }),
      JSON.stringify({ ...good, done: doneStr(0).replace('0', '2') }), '{"v":1,"done":null,"wip":5}', '\u0000\u0001'];
    for (const raw of bads) {
      const { context, page } = await open({ width: 360, height: 640 }, { save: raw });
      const s = await state(page);
      assert.equal(s.screen, 'home', 'save ' + raw.slice(0, 30)); assert.equal(s.stars, 0, 'save ' + raw.slice(0, 30)); assert.equal(s.frontier, 1);
      await tap(page, '#play'); const g = await state(page); assert.equal(g.level, 1); assert.equal(g.piece, 0);
      await playPiece(page, 1); assert.equal((await state(page)).piece, 1);
      assert.equal(JSON.parse(await stored(page)).v, 2, 'a clean save is written back');
      await context.close();
    }
    // good progress, bad drawing in progress: progress is kept, the half drawing is dropped
    const wips = [{ 4: { p: 999, c: 'x' } }, { 4: { p: -1, c: '.'.repeat(25) } }, { 4: { p: 0, c: '9'.repeat(36) } }, { 4: null }, { 4: { p: 0 } }, { 77: { p: 0, c: '.' } }, { abc: 1 }];
    for (const w of wips) {
      const { context, page } = await open({ width: 360, height: 640 }, { save: save({ done: doneStr(3), wip: w, cur: 4 }) });
      const s = await state(page);
      assert.equal(s.screen, 'home'); assert.equal(s.stars, 3);
      await tap(page, '#play'); const g = await state(page); assert.equal(g.level, 4); assert.equal(g.piece, 0); assert.ok(!/[^.]/.test(g.cells));
      await context.close();
    }
  });

  await test('without usable storage the game still plays', async () => {
    const context = await browser.newContext({ ...MOBILE, viewport: { width: 360, height: 640 } });
    await context.addInitScript(() => { const boom = () => { throw new Error('storage disabled'); }; Storage.prototype.getItem = boom; Storage.prototype.setItem = boom; Storage.prototype.removeItem = boom; });
    const page = await context.newPage();
    page.on('console', m => { if (m.type() === 'error') problems.push('console.error: ' + m.text()); });
    page.on('pageerror', e => problems.push('pageerror: ' + e.message));
    page.on('request', r => { if (r.url().split('#')[0] !== BASE) problems.push('request: ' + r.url()); });
    await page.goto(BASE); await page.waitForFunction(() => !!window.__game);
    await tap(page, '#play'); await playAllByTaps(page, 1);
    const s = await state(page); assert.equal(s.screen, 'end'); assert.equal(s.stars, 1);
    await context.close();
  });

  // ---------------------------------------------------------------- sound, motion
  await test('sound is off by default, nothing audio is created until it is switched on, and the choice is kept', async () => {
    const { context, page } = await open({ width: 360, height: 640 }, { audio: true });
    assert.equal((await state(page)).muted, true);
    await tap(page, '#play'); await playPiece(page, 1);
    assert.equal(await page.evaluate(() => window.__audio), 0, 'no AudioContext while muted');
    assert.equal(await page.locator('#bmute').getAttribute('aria-pressed'), 'false');
    await tap(page, '#bmute');
    assert.equal((await state(page)).muted, false); assert.equal(await page.locator('#bmute').getAttribute('aria-pressed'), 'true');
    await playPiece(page, 1);
    assert.ok(await page.evaluate(() => window.__audio) >= 1, 'sound on: a context is created');
    assert.equal(JSON.parse(await stored(page)).snd, 1);
    await reload(page); assert.equal((await state(page)).muted, false, 'kept after reload');
    await tap(page, '#bmute'); assert.equal((await state(page)).muted, true);
    await context.close();
  });

  await test('reduced motion: no animation, pieces and end screen appear at once', async () => {
    const { context, page } = await open({ width: 360, height: 640 }, { extra: { reducedMotion: 'reduce' } });
    assert.equal(await page.locator('#gal .tile.cur').evaluate(e => getComputedStyle(e).animationName), 'none');
    await tap(page, '#play');
    await tap(page, '#beye');
    assert.equal(await page.locator('#pal .sw.blink').first().evaluate(e => getComputedStyle(e).animationName), 'none');
    const L = LV[0], pc = L.pieces[0]; await pick(page, L.g[pc[0]]); for (const j of pc) await tapCell(page, j);
    const s = await state(page); assert.equal(s.piece, 1, 'accepted at once'); assert.equal(s.busy, false);
    
    await playAllByTaps(page, 1);
    assert.equal(await page.locator('#end').isVisible(), true);
    assert.equal(await page.locator('#end .cf').count(), 0, 'no confetti');
    assert.equal(await page.locator('#endc').evaluate(e => getComputedStyle(e).animationName), 'none');
    await context.close();
    // and with motion allowed: the flourish takes a moment and the pulse is alive
    const m = await open({ width: 360, height: 640 });
    assert.equal(await m.page.locator('#gal .tile.cur').evaluate(e => getComputedStyle(e).animationName), 'pulse');
    await tap(m.page, '#play'); await pick(m.page, L.g[pc[0]]); for (const j of pc) await tapCell(m.page, j);
    const s2 = await state(m.page); assert.equal(s2.busy, true, 'flourish in progress'); assert.equal(s2.piece, 0);
    await m.page.waitForFunction(() => window.__game.state().piece === 1 && !window.__game.state().busy);
    await m.context.close();
  });

  // ================================================================ second pass: readability (D1-D9)
  const pxCell = (page, sel, x, y, dx = .5, dy = .5) => page.evaluate(([sel, x, y, dx, dy]) => {
    const cv = document.querySelector(sel), g = cv.dataset.g.split(',').map(Number), k = cv.width / parseFloat(cv.style.width);
    const d = cv.getContext('2d').getImageData(Math.round((g[0] + (x + dx) * g[2]) * k), Math.round((g[1] + (y + dy) * g[2]) * k), 1, 1).data;
    return [d[0], d[1], d[2]];
  }, [sel, x, y, dx, dy]);
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  const isCream = p => p[2] < 238 && p[0] > 235 && p[1] > 225;           // not white, light and warm
  const isWhite = p => p.every(v => v >= 250);

  await test('D6 progression: mean coloured cells grow strictly from series to series; each series starts at 60% of the previous one\'s last drawing', async () => {
    const cnt = l => l.g.filter(v => v >= 0).length, means = [];
    for (let k = 0; k < 10; k++) means.push(LV.slice(k * 10, k * 10 + 10).reduce((t, l) => t + cnt(l), 0) / 10);
    for (let k = 1; k < 10; k++) {
      assert.ok(means[k] > means[k - 1], `series ${k + 1} mean ${means[k].toFixed(1)} <= series ${k} mean ${means[k - 1].toFixed(1)}`);
      const prevLast = Math.max(...LV.slice((k - 1) * 10, k * 10).map(cnt)), first = Math.min(...LV.slice(k * 10, k * 10 + 10).map(cnt));
      assert.ok(first >= 0.6 * prevLast - 1e-9, `series ${k + 1}: first drawing ${first} cells < 60% of ${prevLast}`);
    }
  });

  await test('D5 no piece of one cell, anywhere', async () => {
    LV.forEach(l => l.pieces.forEach((p, k) => assert.ok(p.length >= 2, `#${l.n} ${l.name}: piece ${k} has ${p.length} cell`)));
  });

  await test('D8 texts: Des ballons, Un petit gâteau, a single "Une étoile", thin no-break space before "!"', async () => {
    const names = LV.map(l => l.name);
    ['Des ballons', 'Un petit gâteau', 'Une étoile filante'].forEach(n => assert.ok(names.includes(n), 'missing ' + n));
    assert.equal(names.filter(n => n === 'Une étoile').length, 1);
    assert.ok(!names.some(n => /cupcake|ballon$/i.test(n) && n !== 'Des ballons'), 'old names');
    const { context, page } = await open({ width: 360, height: 640 }, { extra: { reducedMotion: 'reduce' } });
    await tap(page, '#play'); await page.evaluate(() => window.__game.solve());
    assert.equal(await page.locator('#endn').textContent(), LV[0].name + NNBSP + '!');
    await context.close();
  });

  await test('D1/D2 model view: cream grid (never white), uniform grey veil, current piece lit, no line inside cells', async () => {
    const { context, page } = await open({ width: 360, height: 640 }, { extra: { reducedMotion: 'reduce' } });
    const palette = await page.evaluate(() => window.__game.palette), allHex = Object.values(palette).map(p => hex(p[1]));
    const L = LV[44]; await page.evaluate(n => window.__game.loadLevel(n), L.n);
    const empty = L.g.findIndex(v => v < 0); assert.ok(empty >= 0);
    let p = await pxCell(page, '#model', empty % L.w, Math.floor(empty / L.w));
    assert.ok(isCream(p), 'empty cell of the model is cream, not white: ' + p);
    // current piece: exact colours, nothing drawn inside the cells
    for (const j of L.pieces[0]) {
      const x = j % L.w, y = Math.floor(j / L.w), want = hex(palette[L.pal[L.g[j]]][1]);
      const c = await pxCell(page, '#model', x, y), c2 = await pxCell(page, '#model', x, y, .25, .25), c3 = await pxCell(page, '#model', x, y, .75, .8);
      assert.ok(dist(c, want) <= 3, `current cell ${j} not in its own colour: ${c} vs ${want}`);
      assert.ok(dist(c, c2) <= 3 && dist(c, c3) <= 3, `a line inside cell ${j}`);
    }
    // outline OUTSIDE the piece: just outside a boundary cell (next to the shared edge) the pixel is dark
    const set = new Set(L.pieces[0]); let checked = 0;
    for (const j of L.pieces[0]) {
      const x = j % L.w, y = Math.floor(j / L.w);
      const dirs = [[0, -1, .5, .93], [0, 1, .5, .07], [-1, 0, .93, .5], [1, 0, .07, .5]];
      for (const [dx, dy, fx, fy] of dirs) {
        const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= L.w || ny >= L.h || set.has(ny * L.w + nx)) continue;
        const o = await pxCell(page, '#model', nx, ny, fx, fy); assert.ok(o[0] + o[1] + o[2] < 270, `outline next to cell ${j} (${dx},${dy}): ${o}`); checked++;
      }
    }
    assert.ok(checked >= 4, 'boundary cells were checked: ' + checked);
    // veil: every colour of a future piece keeps its identity and never looks like another palette colour
    const seen = {};
    for (let j = 0; j < L.g.length; j++) if (L.g[j] >= 0 && L.p[j] > 0 && !seen[L.g[j]]) {
      seen[L.g[j]] = 1; const v = await pxCell(page, '#model', j % L.w, Math.floor(j / L.w)), own = hex(palette[L.pal[L.g[j]]][1]);
      allHex.forEach(h => assert.ok(dist(v, h) >= 30, `veiled ${L.pal[L.g[j]]} (${v}) looks like a palette colour ${h}`));
      assert.ok(dist(v, own) >= 30, 'veiled cell is clearly veiled');
    }
    assert.ok(Object.keys(seen).length >= 3);
    await context.close();
  });

  await test('D1 loupe: the current piece enlarged with cells >= 22 px and colour symbols, on all 150 drawings at 320x568', async () => {
    const { context, page } = await open({ width: 320, height: 568 }, { extra: { reducedMotion: 'reduce' } });
    const bad = await page.evaluate(NB => {
      const G = window.__game, out = [];
      for (let n = 1; n <= NB; n++) {
        G.loadLevel(n); const L = G.levels[n - 1];
        for (let k = 0; k < L.pieces.length; k++) {
          const s = G.state(), lp = s.loupe, cv = document.getElementById('loupe'), w = document.getElementById('loupew').getBoundingClientRect();
          if (!lp) { out.push(n + ':' + k + ' no loupe'); break; }
          if (lp.cell < 22) out.push(n + ':' + k + ' cell ' + lp.cell);
          if (lp.symbols !== L.pieces[k].length) out.push(n + ':' + k + ' symbols ' + lp.symbols + '/' + L.pieces[k].length);
          if (parseFloat(cv.style.width) > w.width + 1 || parseFloat(cv.style.height) > w.height + 1) out.push(n + ':' + k + ' loupe overflows');
          G.fill();
        }
      }
      return out;
    }, NB);
    assert.deepEqual(bad.slice(0, 8), []);
    await context.close();
  });

  await test('D2 white is not empty: model, gallery thumbnail and end screen show empty cells as cream and white cells as white; the board marks white with a symbol and a rim', async () => {
    const L = LV.find(l => l.pal.includes('W') && l.g.includes(-1) && l.w <= 8 && l.n > 10);
    const w = L.g.findIndex((v, j) => v >= 0 && L.pal[v] === 'W'), e = L.g.findIndex(v => v < 0);
    const wx = w % L.w, wy = Math.floor(w / L.w), ex = e % L.w, ey = Math.floor(e / L.w);
    const { context, page } = await open({ width: 360, height: 640 }, { save: save({ done: doneStr(NB) }), extra: { reducedMotion: 'reduce' } });
    await page.locator(`#gal .tile[data-n="${L.n}"]`).scrollIntoViewIfNeeded();
    const sel = `#gal .tile[data-n="${L.n}"] canvas`;
    assert.ok(isWhite(await pxCell(page, sel, wx, wy)), 'gallery: white is white');
    assert.ok(isCream(await pxCell(page, sel, ex, ey)), 'gallery: empty is cream: ' + await pxCell(page, sel, ex, ey));
    await tap(page, `#gal .tile[data-n="${L.n}"]`);
    // board: empty cell is not white, a painted white cell carries a symbol and a visible rim
    const offs = await page.evaluate(() => [...document.querySelectorAll('#board .c.off')].map(e => getComputedStyle(e).backgroundColor));
    assert.ok(offs.length && offs.every(c => c !== 'rgb(255, 255, 255)'), 'off cells are not white');
    await page.evaluate(() => window.__game.solve());
    assert.ok(isWhite(await pxCell(page, '#endc', wx, wy)), 'end screen: white is white');
    assert.ok(isCream(await pxCell(page, '#endc', ex, ey)), 'end screen: empty is cream');
    await context.close();
    const c2 = await open({ width: 360, height: 640 }); await c2.page.evaluate(n => window.__game.loadLevel(n), L.n);
    const k = LV[L.n - 1].pieces.findIndex(pc => pc.some(j => L.pal[L.g[j]] === 'W'));
    for (let i = 0; i < k; i++) await c2.page.evaluate(() => window.__game.fill());
    const wj = L.pieces[k].find(j => L.pal[L.g[j]] === 'W');
    await pick(c2.page, L.pal.indexOf('W')); await tapCell(c2.page, wj);
    const info = await c2.page.evaluate(j => { const el = document.querySelector(`#board .c[data-i="${j}"]`), cs = getComputedStyle(el); return { bg: cs.backgroundColor, rim: cs.boxShadow, sym: getComputedStyle(el, '::after').backgroundImage }; }, wj);
    assert.equal(info.bg, 'rgb(255, 255, 255)'); assert.ok(info.rim !== 'none', 'a rim'); assert.ok(/^url\(/.test(info.sym), 'a symbol');
    await c2.context.close();
  });

  await test('D4 touching outside the active piece makes the active zone pulse briefly (empty cells and locked cells alike)', async () => {
    const { context, page } = await open(); await tap(page, '#play');
    const L = LV[0], off = L.g.findIndex(v => v < 0), locked = L.pieces[1][0];
    assert.equal((await state(page)).pulsing, false);
    await tapCell(page, locked); assert.equal((await state(page)).pulsing, true, 'pulse after a locked cell');
    assert.ok(await page.locator('#board .c.act.zp').count() >= 1, 'the active cells carry the pulse');
    assert.equal((await state(page)).cells.replace(/\./g, ''), '', 'nothing was painted');
    await page.waitForFunction(() => window.__game.state().pulsing === false, null, { timeout: 2500 });
    await tapCell(page, off); assert.equal((await state(page)).pulsing, true, 'pulse after an empty cell');
    await page.waitForFunction(() => window.__game.state().pulsing === false, null, { timeout: 2500 });
    await context.close();
  });

  await test('D4 a fully painted piece with mistakes: the wrong cells shake at once, without showing the right colour', async () => {
    const { context, page } = await open(); await tap(page, '#play');
    const L = LV[0], pc = L.pieces[0], right = L.g[pc[0]], wrong = L.pal.findIndex((_, k) => k !== right);
    await pick(page, wrong); await tapCell(page, pc[0]);
    assert.equal((await state(page)).shaking, 0, 'not all painted yet: no shake');
    for (const j of pc.slice(1)) await tapCell(page, j);
    const s = await state(page);
    assert.equal(s.shaking, pc.length, 'every cell is wrong and shakes'); assert.equal(s.piece, 0);
    assert.equal(await page.locator('#board .c.shake').count(), pc.length);
    assert.equal(s.cells.split('').filter(c => c === String(wrong)).length, pc.length, 'colours are not touched');
    await page.waitForFunction(() => window.__game.state().shaking === 0, null, { timeout: 2500 });
    assert.equal(await page.locator('#board .c.shake').count(), 0);
    await context.close();
  });

  await test('D4 the eye also marks the wrong cells; automatic help comes after 10 s', async () => {
    const { context, page } = await open(); await tap(page, '#play');
    assert.equal((await state(page)).hintDelay, 10000);
    const L = LV[0], pc = L.pieces[0], right = L.g[pc[0]], wrong = L.pal.findIndex((_, k) => k !== right);
    await pick(page, wrong); await tapCell(page, pc[0]);
    await tap(page, '#beye');
    const s = await state(page);
    assert.ok(s.marked.includes(pc[0]), 'the wrong cell is marked'); assert.ok(s.blinking.length >= 1);
    assert.ok(await page.locator(`#board .c.mk[data-i="${pc[0]}"]`).count() === 1);
    await page.waitForFunction(() => window.__game.state().marked.length === 0 && !document.querySelector('#board .c.mk'), null, { timeout: 3000 });
    await context.close();
  });

  await test('D9 end screen: while the drawing bounces it never covers its name', async () => {
    const { context, page } = await open({ width: 320, height: 568 }); await tap(page, '#play');
    await page.evaluate(() => { window.__rects = []; const f = () => { const a = document.getElementById('endc').getBoundingClientRect(), b = document.getElementById('endn').getBoundingClientRect(); if (!document.getElementById('end').hidden) window.__rects.push([a.bottom, b.top, a.top, a.left, a.right]); if (window.__rects.length < 90) requestAnimationFrame(f); }; window.__game.solve(); requestAnimationFrame(f); });
    await page.waitForFunction(() => window.__rects.length >= 80, null, { timeout: 5000 });
    const r = await page.evaluate(() => window.__rects);
    r.forEach(([ab, bt, at, al, ar], i) => { assert.ok(ab <= bt + 0.5, `frame ${i}: drawing bottom ${ab} overlaps the name at ${bt}`); assert.ok(at >= -1 && al >= -1 && ar <= 321, 'drawing leaves the window'); });
    await context.close();
  });

  await test('D9 gallery: number and star sit outside the picture', async () => {
    const { context, page } = await open({ width: 320, height: 568 }, { save: save({ done: doneStr(8) }) });
    const bad = await page.evaluate(() => {
      const out = [], hit = (a, b) => !(a.right <= b.left + .5 || a.left >= b.right - .5 || a.bottom <= b.top + .5 || a.top >= b.bottom - .5);
      document.querySelectorAll('#gal .tile').forEach(t => {
        const cv = t.querySelector('canvas'); if (!cv) return; const c = cv.getBoundingClientRect(), tr = t.getBoundingClientRect();
        ['.no', '.st'].forEach(s => { const e = t.querySelector(s); if (!e) return; const r = e.getBoundingClientRect(); if (hit(r, c)) out.push(t.dataset.n + ' ' + s + ' overlaps the picture'); if (r.right > tr.right + .5 || r.bottom > tr.bottom + .5) out.push(t.dataset.n + ' ' + s + ' leaves the tile'); });
      });
      return out;
    });
    assert.deepEqual(bad, []); assert.ok(await page.locator('#gal .tile.done .st').count() === 8);
    await context.close();
  });

  await test('D9 a save that points at a locked drawing falls back to the first unfinished one; a reopened finished drawing leaves no empty "in progress"', async () => {
    const lockedSave = save({ done: doneStr(3), cur: 50, wip: { 50: { p: 0, c: '.'.repeat(LV[49].g.length) } } });
    const a = await open({ width: 360, height: 640 }, { save: lockedSave });
    let s = await state(a.page); assert.equal(s.screen, 'game'); assert.equal(s.level, 4); assert.equal(s.piece, 0);
    const raw = JSON.parse(await stored(a.page)); assert.ok(!raw.wip[LV[49].id], 'the locked drawing\'s progress is dropped');
    await a.context.close();
    const b = await open({ width: 360, height: 640 }, { save: save({ done: doneStr(12) }) });
    await tap(b.page, '#gal .tile[data-n="3"]'); assert.equal((await state(b.page)).level, 3);
    await tap(b.page, '#bhome'); let r = JSON.parse(await stored(b.page));
    assert.deepEqual(r.wip, {}, 'no empty wip after reopening a finished drawing'); assert.equal(r.cur, '');
    await tap(b.page, '#play'); await tap(b.page, '#bhome'); r = JSON.parse(await stored(b.page));
    assert.deepEqual(r.wip, {}, 'no empty wip for an untouched new drawing'); assert.equal(r.cur, '');
    await b.context.close();
  });

  // ---------------------------------------------------------------- layout
  for (const vp of VIEWPORTS) {
    await test(`layout ${vp.width}x${vp.height}: home, game (first, middle, 7 colours, last), end screen`, async () => {
      const { context, page } = await open(vp, { save: save({ done: doneStr(37) }) });
      fit(await measure(page), 'home');
      await page.locator('#gal').evaluate(e => { e.scrollTop = e.scrollHeight; }); fit(await measure(page), 'home scrolled');
      const seven = LV.find(l => l.pal.length === 6).n, heavy = LV.reduce((b, l) => l.pieces.length > b.pieces.length ? l : b, LV[0]).n;
      for (const n of [1, 45, seven, heavy, NB]) {
        await page.evaluate(k => window.__game.loadLevel(k), n);
        fit(await measure(page), 'level ' + n, 28);
        await page.evaluate(() => { window.__game.fill(); window.__game.fill(); });
        fit(await measure(page), 'level ' + n + ' with two pieces done', 28);
        if (n === 45) await shot(page, `game-${vp.width}x${vp.height}`);
      }
      await page.evaluate(() => window.__game.solve());
      await page.locator('#end').waitFor({ state: 'visible' });
      fit(await measure(page), 'end screen');
      await shot(page, `end-${vp.width}x${vp.height}`);
      await context.close();
    });
  }

  await test('layout 320x568: all 150 drawings fit (model, board and palette, no overlap, cells big enough)', async () => {
    const { context, page } = await open({ width: 320, height: 568 }, { extra: { reducedMotion: 'reduce' } });
    for (let n = 1; n <= NB; n++) {
      await page.evaluate(k => window.__game.loadLevel(k), n);
      fit(await measure(page), 'level ' + n, 28);
    }
    await context.close();
  });

  await test('layout 430x932 and 360x640 keep the board large (cells readable)', async () => {
    for (const vp of [VIEWPORTS[1], VIEWPORTS[2]]) {
      const { context, page } = await open(vp); await page.evaluate(() => window.__game.loadLevel(150));
      const m = await measure(page); fit(m, 'level 150', vp.width === 430 ? 30 : 24);
      await context.close();
    }
  });


  // ---------------------------------------------------------------- durable history: stable ids, migration, host storage
  const hostJson = (o = {}) => save(o);
  const waitHome = page => page.waitForFunction(() => !window.__game.state().waiting);

  await test('R22 saves are keyed by stable ids; an old save by position (100 drawings) is migrated, and later new drawings do not disturb it', async () => {
    const leg = await (async () => { const { context, page } = await open(); const r = await page.evaluate(() => window.__game.legacy); await context.close(); return r; })();
    assert.equal(leg.length, 100); assert.equal(new Set(leg).size, 100);
    const ids = new Set(LV.map(l => l.id)); leg.forEach(id => assert.ok(ids.has(id), 'legacy id still exists: ' + id));
    // a version-1 save: the first 5 drawings done (by old position), drawing 6 half done, cur = 6, sound on
    const L6 = LV[LV.findIndex(l => l.id === leg[5])];
    const wip = { 6: { p: 1, c: L6.g.map((v, j) => (v >= 0 && L6.p[j] === 0) ? String(v) : '.').join('') } };
    const v1 = JSON.stringify({ v: 1, done: '1'.repeat(5) + '0'.repeat(95), wip: wip, snd: 1, cur: 6 });
    const { context, page } = await open({ width: 360, height: 640 }, { save: v1 });
    let st = await state(page);
    assert.equal(st.stars, 5); assert.equal(st.muted, false, 'the sound choice is kept');
    assert.equal(LV[st.level - 1].id, leg[5], 'the drawing left half done is resumed'); assert.equal(st.piece, 1);
    const raw = JSON.parse(await stored(page)); assert.equal(raw.v, 2); assert.equal(raw.done.length, 5); assert.ok(raw.wip[leg[5]], 'the half drawing is stored by id');
    // 45 drawings done: those of the old order stay done wherever they now sit (new series were inserted before them);
    // the game goes on at the first unfinished drawing of the NEW order
    const v1b = JSON.stringify({ v: 1, done: '1'.repeat(45) + '0'.repeat(55), wip: {}, snd: 0, cur: 0 });
    const c = await open({ width: 360, height: 640 }, { save: v1b });
    st = await state(c.page);
    const doneIds = new Set(st.done.map(n => LV[n - 1].id));
    assert.equal(st.stars, 45, 'the 45 finished drawings are kept'); leg.slice(0, 45).forEach(id => assert.ok(doneIds.has(id), 'still done: ' + id)); assert.ok(!doneIds.has(leg[45]));
    assert.equal(st.frontier, LV.findIndex(l => !doneIds.has(l.id)) + 1, 'the frontier is the first unfinished drawing of the new order');
    assert.ok(st.frontier < st.done[st.done.length - 1], 'a new series sits before some finished drawings');
    assert.equal(await c.page.locator('#gal .tile.done').count(), 45);
    await c.context.close();
    // the same ids with a different order or unknown ids: nothing breaks
    const shuffled = JSON.stringify({ v: 2, rev: 3, done: [...leg.slice(0, 5)].reverse().concat(['zz-unknown', 7, null]), wip: { 'zz-unknown': { p: 0, c: '.' } }, snd: 0, cur: 'zz-unknown' });
    const b = await open({ width: 360, height: 640 }, { save: shuffled });
    st = await state(b.page); assert.equal(st.stars, 5); assert.equal(st.screen, 'home');
    await b.context.close(); await context.close();
  });

  await test('R22 host storage: progress is found again with localStorage emptied', async () => {
    const { context, page } = await open({ width: 360, height: 640 }, { host: { mode: 'ok', data: hostJson({ done: doneStr(9), rev: 12, snd: 1 }) } });
    const st = await state(page);
    assert.equal(st.screen, 'home'); assert.equal(st.stars, 9); assert.equal(st.frontier, 10); assert.equal(st.muted, false); assert.equal(st.rev >= 12, true);
    assert.equal(await page.evaluate(() => window.__hostLoads), 1);
    await tap(page, '#play'); await playPiece(page, 10);
    const raw = JSON.parse(await stored(page)); assert.ok(raw.rev > 12, 'rev keeps growing from the host value'); assert.equal(raw.done.length, 9);
    await context.close();
  });

  await test('R22 a host that never answers: waiting screen, then the game starts at 3 s with localStorage', async () => {
    const t0 = Date.now();
    const { context, page } = await open({ width: 360, height: 640 }, { host: { mode: 'silent' }, noWait: true, save: save({ done: doneStr(3), rev: 4 }) });
    assert.equal((await state(page)).waiting, true); assert.equal((await state(page)).screen, 'wait');
    await page.waitForTimeout(700);
    assert.equal(await page.locator('#wait').isVisible(), true, 'a discreet waiting screen shows after a moment');
    assert.equal(await page.locator('#home').isVisible(), false);
    await waitHome(page); const dt = Date.now() - t0;
    assert.ok(dt >= 2800 && dt <= 4500, 'started after ' + dt + ' ms');
    const st = await state(page); assert.equal(st.screen, 'home'); assert.equal(st.stars, 3); assert.equal(await page.locator('#wait').isVisible(), false);
    await tap(page, '#play'); await playPiece(page, 4); assert.equal((await state(page)).piece, 1, 'the game plays normally afterwards');
    await context.close();
  });

  await test('R22 a host that rejects or throws does not break the game (localStorage is used at once)', async () => {
    for (const mode of ['reject', 'throw']) {
      const t0 = Date.now();
      const { context, page } = await open({ width: 360, height: 640 }, { host: { mode }, save: save({ done: doneStr(4), rev: 2 }) });
      const st = await state(page); assert.equal(st.screen, 'home'); assert.equal(st.stars, 4, mode); assert.ok(Date.now() - t0 < 2500, mode + ' starts without waiting 3 s');
      await tap(page, '#play'); await playPiece(page, 5); assert.equal((await state(page)).piece, 1);
      await context.close();
    }
  });

  await test('R22 a corrupted host save is ignored (several kinds); the local save is used', async () => {
    const bads = ['garbage', '{', 'null', '{"v":2}', JSON.stringify({ v: 2, rev: 99, done: 'x', wip: {} }), JSON.stringify({ v: 2, rev: 99, done: [1, 2], wip: 5 }), 12345, ''];
    for (const data of bads) {
      const { context, page } = await open({ width: 360, height: 640 }, { host: { mode: 'ok', data }, save: save({ done: doneStr(6), rev: 3 }) });
      const st = await state(page); assert.equal(st.screen, 'home', String(data).slice(0, 20)); assert.equal(st.stars, 6, String(data).slice(0, 20));
      await context.close();
    }
  });

  await test('R22 the most advanced save wins (rev); finished drawings of the other one are kept', async () => {
    // host more advanced
    let r = await open({ width: 360, height: 640 }, { host: { mode: 'ok', data: hostJson({ done: doneStr(8), rev: 20 }) }, save: save({ done: doneStr(3), rev: 5 }) });
    assert.equal((await state(r.page)).stars, 8, 'the host save is more advanced'); await r.context.close();
    // local more advanced
    r = await open({ width: 360, height: 640 }, { host: { mode: 'ok', data: hostJson({ done: doneStr(3), rev: 5 }) }, save: save({ done: doneStr(8), rev: 20 }) });
    assert.equal((await state(r.page)).stars, 8, 'the local save is more advanced'); await r.context.close();
    // the half drawing comes from the winner
    const w = { 2: { p: 1, c: LV[1].g.map((v, j) => (v >= 0 && LV[1].p[j] === 0) ? String(v) : '.').join('') } };
    r = await open({ width: 360, height: 640 }, { host: { mode: 'ok', data: hostJson({ done: doneStr(1), rev: 30, wip: w, cur: 2 }) }, save: save({ done: doneStr(1), rev: 4 }) });
    let st = await state(r.page); assert.equal(st.screen, 'game'); assert.equal(st.level, 2); assert.equal(st.piece, 1); await r.context.close();
    // a finished drawing is never lost: the older save knows a drawing the newer one does not
    const other = JSON.stringify({ v: 2, rev: 2, done: [LV[20].id], wip: {}, snd: 0, cur: '' });
    r = await open({ width: 360, height: 640 }, { host: { mode: 'ok', data: other }, save: save({ done: doneStr(2), rev: 9 }) });
    st = await state(r.page); assert.equal(st.stars, 3); assert.ok(st.done.includes(21)); await r.context.close();
  });

  await test('R22 every save goes to localStorage and to the host (at most once a second, the last one always sent), plus a postMessage "save"', async () => {
    const { context, page } = await open({ width: 360, height: 640 }, { host: { mode: 'ok', data: null } });
    await tap(page, '#play');
    await page.evaluate(() => { window.__game.fill(); window.__game.fill(); window.__game.fill(); window.__game.fill(); });
    await page.waitForTimeout(300);
    const early = await page.evaluate(() => window.__hostSaves.length);
    assert.ok(early >= 1 && early <= 2, 'throttled to about one per second, got ' + early);
    await page.waitForTimeout(1300);
    const host = await page.evaluate(() => window.__hostSaves.slice()), local = await stored(page);
    assert.ok(host.length <= 3, 'few host writes: ' + host.length);
    assert.equal(host[host.length - 1].j, local, 'the last write to the host is the current local save');
    for (let i = 1; i < host.length; i++) assert.ok(host[i].t - host[i - 1].t >= 900, 'two host writes ' + (host[i].t - host[i - 1].t) + ' ms apart');
    const revs = host.map(h => JSON.parse(h.j).rev); for (let i = 1; i < revs.length; i++) assert.ok(revs[i] > revs[i - 1]);
    const sv = (await msgs(page)).filter(m => m.event === 'save'); assert.ok(sv.length >= 4, 'a message for each save: ' + sv.length);
    assert.equal(sv[sv.length - 1].data, local); assert.equal(sv[0].game, 'dessin-modele'); assert.equal(JSON.parse(sv[0].data).v, 2);
    // hiding the page sends the pending write at once
    await page.evaluate(() => window.__game.fill());
    await page.evaluate(() => { Object.defineProperty(document, 'hidden', { value: true, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); });
    const after = await page.evaluate(() => window.__hostSaves.length);
    assert.equal(JSON.parse(await page.evaluate(() => window.__hostSaves[window.__hostSaves.length - 1].j)).v, 2);
    assert.equal(await page.evaluate(() => window.__hostSaves[window.__hostSaves.length - 1].j === localStorage.getItem('mj:dessin-modele:v1')), true, 'flushed on visibilitychange (' + after + ' writes)');
    await context.close();
  });

  await test('R22 a host whose save throws or rejects never breaks the game', async () => {
    for (const host of [{ mode: 'ok', saveThrows: true }, { mode: 'ok', saveRejects: true }]) {
      const { context, page } = await open({ width: 360, height: 640 }, { host });
      await tap(page, '#play'); await playPiece(page, 1); await playPiece(page, 1);
      assert.equal((await state(page)).piece >= 2, true);
      await page.waitForTimeout(1200); await playPiece(page, 1);
      await tap(page, '#bhome'); assert.equal((await state(page)).screen, 'home');
      assert.ok(JSON.parse(await stored(page)).rev > 2);
      await context.close();
    }
  });

  await test('R22 restore by postMessage during the wait is validated like a normal save; a bad one is ignored; a late one is ignored', async () => {
    let r = await open({ width: 360, height: 640 }, { host: { mode: 'silent' }, noWait: true, save: save({ done: doneStr(2), rev: 1 }) });
    await r.page.waitForTimeout(300);
    await r.page.evaluate(() => window.postMessage({ target: 'mini-jeu', game: 'dessin-modele', event: 'restore', data: 'not a save' }, '*'));
    await r.page.evaluate(() => window.postMessage({ target: 'mini-jeu', game: 'autre-jeu', event: 'restore', data: '{}' }, '*'));
    await r.page.waitForTimeout(200); assert.equal((await state(r.page)).waiting, true, 'a bad restore does not end the wait');
    const good = hostJson({ done: doneStr(7), rev: 6 });
    await r.page.evaluate(d => window.postMessage({ target: 'mini-jeu', game: 'dessin-modele', event: 'restore', data: d }, '*'), good);
    await waitHome(r.page); let st = await state(r.page);
    assert.equal(st.stars, 7); assert.equal(st.screen, 'home'); await r.context.close();
    // the data may also be an object
    r = await open({ width: 360, height: 640 }, { host: { mode: 'silent' }, noWait: true });
    await r.page.evaluate(d => window.postMessage({ target: 'mini-jeu', game: 'dessin-modele', event: 'restore', data: JSON.parse(d) }, '*'), hostJson({ done: doneStr(4), rev: 2 }));
    await waitHome(r.page); assert.equal((await state(r.page)).stars, 4); 
    // after the wait a restore changes nothing
    await r.page.evaluate(d => window.postMessage({ target: 'mini-jeu', game: 'dessin-modele', event: 'restore', data: d }, '*'), hostJson({ done: doneStr(20), rev: 99 }));
    await r.page.waitForTimeout(300); assert.equal((await state(r.page)).stars, 4); await r.context.close();
  });

  await test('R22 a host that answers slowly (after 3 s) only adds its finished drawings', async () => {
    const { context, page } = await open({ width: 360, height: 640 }, { host: { mode: 'slow', delay: 3600, data: hostJson({ done: doneStr(6), rev: 40 }) }, noWait: true, save: save({ done: doneStr(2), rev: 3 }) });
    await waitHome(page); assert.equal((await state(page)).stars, 2);
    await page.waitForTimeout(1500); assert.equal((await state(page)).stars, 6, 'finished drawings are never lost');
    await context.close();
  });

  // ---------------------------------------------------------------- hygiene
  await test('no console error, no page error, no network request in the whole run', async () => {
    assert.deepEqual(problems, []);
  });

  await browser.close(); server.close();
  const failed = results.filter(r => !r).length;
  console.log(`\n${results.length - failed}/${results.length} tests passed`);
  process.exit(failed ? 1 : 0);
})();
