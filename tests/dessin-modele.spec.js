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
const SERIES_W = [5, 6, 7, 8, 8, 9, 10, 10, 11, 12];

let browser, server, BASE;
let LV = [];                      // the 100 models, read from the game once
const problems = [];              // console errors, page errors, unexpected requests (all pages)
const results = [];

const doneStr = n => '1'.repeat(n) + '0'.repeat(100 - n);
const save = (o = {}) => JSON.stringify(Object.assign({ v: 1, done: doneStr(0), wip: {}, snd: 0, cur: 0 }, o));

// Opens the game. opts: save (raw string, written once per tab), extra (context options), audio (count AudioContext).
async function open(viewport = { width: 360, height: 640 }, opts = {}) {
  const context = await browser.newContext({ ...MOBILE, viewport, ...(opts.extra || {}) });
  await context.addInitScript(({ save, key, audio }) => {
    window.__msgs = [];
    window.addEventListener('message', e => { if (e.data && e.data.source === 'mini-jeu') window.__msgs.push(e.data); });
    try { if (save !== null && !sessionStorage.getItem('__seeded')) { sessionStorage.setItem('__seeded', '1'); localStorage.setItem(key, save); } } catch (e) { /* ignore */ }
    if (audio) {
      window.__audio = 0; const Orig = window.AudioContext || window.webkitAudioContext;
      window.AudioContext = function () { window.__audio++; return new Orig(); }; window.webkitAudioContext = window.AudioContext;
    }
  }, { save: opts.save === undefined ? null : opts.save, key: KEY, audio: !!opts.audio });
  const page = await context.newPage();
  page.on('console', m => { if (m.type() === 'error') problems.push('console.error: ' + m.text()); });
  page.on('pageerror', e => problems.push('pageerror: ' + e.message));
  page.on('request', r => { if (r.url().split('#')[0] !== BASE) problems.push('request: ' + r.url()); });
  await page.goto(BASE);
  await page.waitForFunction(() => !!window.__game);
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
  ['#hhead', '#play', '#gal', '#bar', '#modelw', '#boardw', '#board', '#pal', '#end', '#endc', '#next'].forEach(s => {
    const e = document.querySelector(s); if (!e || !vis(e)) return; const r = e.getBoundingClientRect();
    if (r.left < -0.5 || r.right > vw + 0.5 || r.top < -0.5 || r.bottom > vh + 0.5) o.bad.push(s + ' outside the window');
  });
  const g = document.getElementById('gal'); if (g && vis(g) && g.scrollWidth > g.clientWidth) o.bad.push('gallery scrolls sideways');
  const m = document.getElementById('modelw'), b = document.getElementById('boardw'), p = document.getElementById('pal');
  if (m && vis(m) && vis(b)) {
    const rm = m.getBoundingClientRect(), rb = b.getBoundingClientRect(), rp = p.getBoundingClientRect(), bd = document.getElementById('board').getBoundingClientRect();
    if (rm.bottom > rb.top + 1) o.bad.push('model overlaps board'); if (rb.bottom > rp.top + 1) o.bad.push('board overlaps palette');
    if (bd.left < rb.left - 1 || bd.right > rb.right + 1 || bd.top < rb.top - 1 || bd.bottom > rb.bottom + 1) o.bad.push('board overflows its area');
    o.cell = Math.round(bd.width / (window.__game.levels[window.__game.state().level - 1].w));
  }
  return o;
});
const fit = (m, label, minCell = 0) => { assert.deepEqual(m.bad, [], label + ': ' + m.bad.join('; ')); if (minCell && m.cell !== undefined) assert.ok(m.cell >= minCell, `${label}: cells ${m.cell}px < ${minCell}`); };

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

  await test('100 models in 10 series of 10, with names', async () => {
    assert.equal(LV.length, 100);
    const names = LV.map(l => l.name);
    assert.equal(new Set(names).size, 100, 'duplicate names');
    names.forEach(n => assert.ok(/^\S.{2,24}$/.test(n), 'name ' + n));
    LV.forEach((l, i) => assert.equal(l.series, Math.floor(i / 10)));
    const { palette, series } = await (async () => { const { context, page } = await open(); const r = await page.evaluate(() => ({ palette: window.__game.palette, series: window.__game.series })); await context.close(); return r; })();
    assert.equal(series.length, 10);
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
      assert.ok(l.pal.length >= 2 && l.pal.length <= 7, t + ': 2-7 colours');
      l.pal.forEach(k => assert.ok(palette[k], t + ': colour ' + k));
      assert.equal(new Set(l.pal).size, l.pal.length, t + ': palette repeats a colour');
      const used = new Set();
      l.g.forEach(v => { assert.ok(Number.isInteger(v) && v >= -1 && v < l.pal.length, t + ': index ' + v); if (v >= 0) used.add(v); });
      assert.equal(used.size, l.pal.length, t + ': a palette colour is never used');
      const coloured = l.g.map((v, j) => v >= 0 ? j : -1).filter(j => j >= 0);
      assert.ok(coloured.length >= 8, t + ': too few cells');
      // pieces: a partition of the coloured cells
      const seen = new Set();
      l.pieces.forEach((pc, k) => {
        assert.ok(pc.length >= 1 && pc.length <= 12, `${t}: piece ${k} has ${pc.length} cells`);
        pc.forEach(j => { assert.ok(!seen.has(j), t + ': cell in two pieces'); seen.add(j); assert.ok(l.g[j] >= 0, t + ': piece covers an empty cell'); assert.equal(l.p[j], k, t + ': piece map'); });
        // contiguous (4 neighbours)
        const set = new Set(pc), q = [pc[0]], vis = new Set([pc[0]]);
        while (q.length) { const j = q.pop(); [j - l.w, j + l.w, (j % l.w) ? j - 1 : -1, (j % l.w) < l.w - 1 ? j + 1 : -1].forEach(k2 => { if (k2 >= 0 && k2 < l.g.length && set.has(k2) && !vis.has(k2)) { vis.add(k2); q.push(k2); } }); }
        assert.equal(vis.size, pc.length, `${t}: piece ${k} is not in one block`);
      });
      assert.equal(seen.size, coloured.length, t + ': pieces do not cover every coloured cell');
      l.p.forEach((k, j) => { if (l.g[j] < 0) assert.equal(k, -1, t + ': empty cell with a piece'); });
      assert.ok(l.pieces.length >= 2 && l.pieces.length <= 36, t + ': piece count');
      const key = l.w + ':' + l.g.join(',');
      assert.ok(!grids.has(key), t + ': same drawing twice'); grids.add(key);
    });
  });

  await test('difficulty grows from series to series (size, colours, piece size), within the brief', async () => {
    const mean = (a, f) => a.reduce((t, x) => t + f(x), 0) / a.length, ser = k => LV.slice(k * 10, k * 10 + 10);
    const area = [], col = [], psz = [], pmax = [];
    for (let k = 0; k < 10; k++) { const s = ser(k); area.push(s[0].w * s[0].h); col.push(mean(s, l => l.pal.length)); psz.push(mean(s, l => l.g.filter(v => v >= 0).length / l.pieces.length)); pmax.push(Math.max(...s.map(l => Math.max(...l.pieces.map(p => p.length))))); }
    for (let k = 1; k < 10; k++) {
      assert.ok(area[k] >= area[k - 1], `grid area, series ${k + 1}`);
      assert.ok(col[k] >= col[k - 1] - 1e-9, `colours, series ${k + 1}: ${col[k]} < ${col[k - 1]}`);
      assert.ok(psz[k] >= psz[k - 1] - 1e-9, `piece size, series ${k + 1}: ${psz[k]} < ${psz[k - 1]}`);
      assert.ok(pmax[k] >= pmax[k - 1], `largest piece, series ${k + 1}`);
    }
    assert.ok(area[9] > area[0] * 5 && col[9] > col[0] * 2.5 && psz[9] > psz[0] * 2, 'the last series must be clearly harder than the first');
    ser(0).forEach(l => { assert.ok(l.pal.length <= 3, l.name + ': 2-3 colours at the start'); assert.ok(Math.max(...l.pieces.map(p => p.length)) <= 4, l.name + ': pieces of 4 cells at most at the start'); });
    assert.ok(col[0] >= 2 && col[0] <= 3);
    assert.ok(col[9] >= 6 && col[9] <= 7 && pmax[9] >= 10 && pmax[9] <= 12, `last series: ${col[9]} colours, pieces up to ${pmax[9]}`);
    ser(9).forEach(l => assert.ok(l.pal.length >= 5, l.name + ': 5+ colours in the big challenge'));
    // within a series the drawings never get easier by much: sorted by number of cells
    for (let k = 0; k < 10; k++) { const c = ser(k).map(l => l.g.filter(v => v >= 0).length); for (let i = 1; i < 10; i++) assert.ok(c[i] >= c[i - 1], `series ${k + 1}: drawing ${i + 1} has fewer cells than the previous one`); }
    // early levels go row by row: the piece order follows the rows
    ser(0).forEach(l => { const firsts = l.pieces.map(p => Math.min(...p)); for (let i = 1; i < firsts.length; i++) assert.ok(Math.floor(firsts[i] / l.w) >= Math.floor(firsts[i - 1] / l.w), l.name + ': rows in order'); });
  });

  // ---------------------------------------------------------------- home and unlocking
  await test('fresh start: the home screen, the play button, only the first drawing open', async () => {
    const { context, page } = await open();
    let s = await state(page);
    assert.equal(s.screen, 'home'); assert.equal(s.stars, 0); assert.equal(s.frontier, 1); assert.equal(s.muted, true);
    assert.equal(await page.locator('#gal .tile').count(), 100);
    assert.equal(await page.locator('#gal .tile:not([disabled])').count(), 1);
    assert.equal(await page.locator('#gal .tile.lk[disabled]').count(), 99);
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
    assert.equal((await page.locator('#endn').textContent()), LV[0].name + ' !');
    assert.equal(await page.locator('#ends').evaluate(e => getComputedStyle(e).visibility), 'visible', 'a star for the first completion');
    const m = (await msgs(page)).filter(x => x.event === 'level_complete');
    assert.deepEqual(m, [{ source: 'mini-jeu', game: 'dessin-modele', event: 'level_complete', level: 1 }]);
    await shot(page, 'end');
    const raw = JSON.parse(await stored(page)); assert.equal(raw.done[0], '1'); assert.deepEqual(raw.wip, {}); assert.equal(raw.cur, 0);
    await tap(page, '#next');
    s = await state(page); assert.equal(s.screen, 'game'); assert.equal(s.level, 2); assert.equal(s.piece, 0);
    await context.close();
  });

  await test('last drawing (the 12x12 challenge) played by real taps, then back home', async () => {
    const { context, page } = await open({ width: 360, height: 640 }, { extra: { reducedMotion: 'reduce' }, save: save({ done: doneStr(99) }) });
    await page.locator('#gal .tile[data-n="100"]').scrollIntoViewIfNeeded();
    await tap(page, '#gal .tile[data-n="100"]');
    let s = await state(page); assert.equal(s.level, 100); assert.ok(s.pieces >= 10);
    await playAllByTaps(page, 100);
    s = await state(page); assert.equal(s.screen, 'end'); assert.equal(s.stars, 100); assert.equal(s.frontier, 101);
    assert.equal(await page.locator('#endn').textContent(), LV[99].name + ' !');
    await shot(page, 'end-100');
    await tap(page, '#next'); s = await state(page); assert.equal(s.screen, 'home', 'after the last drawing the next button leads home');
    assert.equal(await page.locator('#gal .tile.done').count(), 100);
    await context.close();
  });

  await test('every one of the 100 models can be completed (hook fills each piece in turn)', async () => {
    const { context, page } = await open({ width: 360, height: 640 }, { extra: { reducedMotion: 'reduce' } });
    const r = await page.evaluate(() => {
      const G = window.__game, out = [];
      for (let n = 1; n <= 100; n++) { G.loadLevel(n); G.solve(); const s = G.state(); if (s.screen !== 'end' || s.done.indexOf(n) < 0) out.push(n); }
      return { bad: out, stars: G.state().stars };
    });
    assert.deepEqual(r.bad, []); assert.equal(r.stars, 100);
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
    await touch('touchStart', a); await touch('touchMove', z); await touch('touchEnd');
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
    await touch('touchStart', pts[0]); for (let k = 1; k < pts.length; k++) await touch('touchMove', pts[k]); await touch('touchEnd');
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
    await tap(page, '#pal .sw.er'); assert.equal((await state(page)).tool, -1); await tapCell(page, pc[0]);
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
        if (inPiece) { out.act++; if (!/\bact\b/.test(cls) || colour) out.bad.push('active cell ' + i + ' ' + cls); if (getComputedStyle(e).backgroundColor !== 'rgb(255, 255, 255)') out.bad.push('active cell coloured ' + i); }
        else if (!/\block\b/.test(cls) || colour) out.bad.push('future cell ' + i + ' ' + cls);
      });
      return out;
    });
    assert.deepEqual(r.bad, []); assert.equal(r.act, LV[0].pieces[0].length);
    await context.close();
  });

  await test('every colour has its own symbol, on the palette and on the painted cells; swatches are at least 48 px', async () => {
    const big = LV.find(l => l.pal.length === 7);
    const { context, page } = await open({ width: 320, height: 568 }); await page.evaluate(n => window.__game.loadLevel(n), big.n);
    const info = await page.evaluate(() => [...document.querySelectorAll('#pal .sw:not(.er)')].map(b => { const r = b.getBoundingClientRect(); return { img: getComputedStyle(b.querySelector('i'), '::after').backgroundImage, w: r.width, h: r.height, label: b.getAttribute('aria-label') }; }));
    assert.equal(info.length, 7);
    info.forEach(i => { assert.ok(/^url\("data:image\/svg\+xml/.test(i.img), 'symbol ' + i.label); assert.ok(i.w >= 48 && i.h >= 48); });
    assert.equal(new Set(info.map(i => i.img)).size, 7, 'seven distinct symbols');
    assert.equal(new Set(info.map(i => i.label)).size, 7, 'seven distinct labels');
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
    assert.equal(await page.locator('#pal .sw').count(), LV[9].pal.length + 1);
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
      assert.equal(JSON.parse(await stored(page)).v, 1, 'a clean save is written back');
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

  // ---------------------------------------------------------------- layout
  for (const vp of VIEWPORTS) {
    await test(`layout ${vp.width}x${vp.height}: home, game (first, middle, 7 colours, last), end screen`, async () => {
      const { context, page } = await open(vp, { save: save({ done: doneStr(37) }) });
      fit(await measure(page), 'home');
      await page.locator('#gal').evaluate(e => { e.scrollTop = e.scrollHeight; }); fit(await measure(page), 'home scrolled');
      const seven = LV.find(l => l.pal.length === 7).n, heavy = LV.reduce((b, l) => l.pieces.length > b.pieces.length ? l : b, LV[0]).n;
      for (const n of [1, 45, seven, heavy, 100]) {
        await page.evaluate(k => window.__game.loadLevel(k), n);
        fit(await measure(page), 'level ' + n, 18);
        await page.evaluate(() => { window.__game.fill(); window.__game.fill(); });
        fit(await measure(page), 'level ' + n + ' with two pieces done', 18);
        if (n === 45) await shot(page, `game-${vp.width}x${vp.height}`);
      }
      await page.evaluate(() => window.__game.solve());
      await page.locator('#end').waitFor({ state: 'visible' });
      fit(await measure(page), 'end screen');
      await shot(page, `end-${vp.width}x${vp.height}`);
      await context.close();
    });
  }

  await test('layout 320x568: all 100 drawings fit (model, board and palette, no overlap, cells big enough)', async () => {
    const { context, page } = await open({ width: 320, height: 568 }, { extra: { reducedMotion: 'reduce' } });
    for (let n = 1; n <= 100; n++) {
      await page.evaluate(k => window.__game.loadLevel(k), n);
      fit(await measure(page), 'level ' + n, 18);
    }
    await context.close();
  });

  await test('layout 430x932 and 360x640 keep the board large (cells readable)', async () => {
    for (const vp of [VIEWPORTS[1], VIEWPORTS[2]]) {
      const { context, page } = await open(vp); await page.evaluate(() => window.__game.loadLevel(100));
      const m = await measure(page); fit(m, 'level 100', vp.width === 430 ? 30 : 24);
      await context.close();
    }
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
