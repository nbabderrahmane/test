'use strict';
/*
 * Mobile acceptance tests for games/puzzle-animaux ("Zoo en Morceaux"). Plain node + playwright + node:assert.
 *   node tests/puzzle-animaux.spec.js
 * The page is served over a local http server (never file://). Real touch drags are sent through the
 * Chrome DevTools protocol (Input.dispatchTouchEvent), so the browser decides what is a scroll and what is a drag.
 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { chromium } = require('playwright');

const FILE = path.join(__dirname, '..', 'games', 'puzzle-animaux', 'index.html');
const HTML = fs.readFileSync(FILE, 'utf8');
const KEY = 'mj:puzzle-animaux:v1';
const MOBILE = { hasTouch: true, isMobile: true, deviceScaleFactor: 2 };
const VIEWPORTS = [{ width: 320, height: 568 }, { width: 360, height: 640 }, { width: 430, height: 932 }];
const GRIDS = ['2x2', '2x3', '3x3', '3x4', '4x4', '4x5', '5x5', '5x6'];
const NAMES = ['Le requin', 'La tortue', 'Le lion', "L'éléphant", 'La girafe', 'Le perroquet', 'La baleine', 'Le pingouin', 'Le singe', 'Le zèbre',
  "L'hippopotame", 'Le crocodile', 'Le papillon', 'Le hibou', 'Le renard', 'Le dauphin', 'La pieuvre', 'Le chameau', 'Le flamant', 'Le coq'];

let browser, server, ORIGIN;
const problems = [];   // console errors, page errors, unexpected requests (all pages)
const results = [];

// ---------------------------------------------------------------- harness
async function open(viewport = { width: 360, height: 640 }, opts = {}) {
  const context = await browser.newContext({ ...MOBILE, viewport, ...(opts.extra || {}) });
  await context.addInitScript(() => {
    window.__msgs = [];
    window.addEventListener('message', e => { if (e.data && e.data.source === 'mini-jeu') window.__msgs.push(e.data); });
  });
  const page = await context.newPage();
  page.on('console', m => { if (m.type() === 'error') problems.push('console.error: ' + m.text()); });
  page.on('pageerror', e => problems.push('pageerror: ' + e.message));
  page.on('request', r => { if (r.url() !== ORIGIN + '/') problems.push('request: ' + r.url()); });
  await page.goto(ORIGIN + '/');
  await page.waitForFunction(() => !!window.__game);
  if (opts.save !== undefined) {   // seed the storage, then start again from it
    await page.evaluate(([k, v]) => localStorage.setItem(k, v), [KEY, opts.save]);
    await reload(page);
  }
  return { context, page };
}
async function reload(page) {
  await page.evaluate(() => { window.__old = true; });
  await page.reload();
  await page.waitForFunction(() => !!window.__game && !window.__old);
}
const st = page => page.evaluate(() => window.__game.state());
const load = async (page, n) => { await page.evaluate(n => window.__game.loadLevel(n), n); await page.waitForTimeout(40); };
const msgs = page => page.evaluate(() => window.__msgs.slice());
async function test(name, fn) {
  const t = Date.now();
  try { await fn(); results.push(true); console.log(`  ok    ${name} (${Date.now() - t} ms)`); }
  catch (e) { results.push(false); console.log(`  FAIL  ${name}\n        ${String(e && e.stack || e).split('\n').join('\n        ')}`); }
}

// ---- real touch gestures (CDP) ----
const cdps = new WeakMap();
async function cdp(page) { if (!cdps.has(page)) cdps.set(page, await page.context().newCDPSession(page)); return cdps.get(page); }
const center = r => ({ x: r.x + r.width / 2, y: r.y + r.height / 2 });
async function pieceBox(page, i) {
  await page.evaluate(i => { const e = document.querySelector(`.rp[data-i="${i}"]`); if (e) e.scrollIntoView({ inline: 'center', block: 'nearest' }); }, i);
  const b = await page.locator(`.rp[data-i="${i}"]`).boundingBox();
  assert.ok(b, 'piece ' + i + ' is in the reserve');
  return b;
}
const slotBox = (page, i) => page.locator(`.slot[data-i="${i}"]`).boundingBox();
// Finger path: down on `from`, 24 px up (a real drag starts upward), then straight to `to`, then up.
async function touchDrag(page, from, to, steps = 10) {
  const c = await cdp(page), tp = (x, y) => [{ x, y, id: 1, radiusX: 3, radiusY: 3, force: 1 }];
  await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: tp(from.x, from.y) });
  const pts = [{ x: from.x, y: from.y - 24 }];
  for (let k = 1; k <= steps; k++) pts.push({ x: from.x + (to.x - from.x) * k / steps, y: from.y - 24 + (to.y - from.y + 24) * k / steps });
  for (const p of pts) { await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: tp(p.x, p.y) }); await page.waitForTimeout(12); }
  await page.waitForTimeout(150);                     // a finger that stops before lifting does not start a fling
  await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
}
// Drags piece i onto slot i (the finger lands LIFT px below the slot centre because the piece rides above it).
async function dragPiece(page, i, dx = 0, dy = 0) {
  const lift = await page.evaluate(() => window.__game.LIFT);
  const from = center(await pieceBox(page, i)), sb = center(await slotBox(page, i));
  await touchDrag(page, from, { x: sb.x + dx, y: sb.y + lift + dy });
}
async function solveByDrag(page) {
  const s = await st(page);
  for (const i of s.reserve) {
    await dragPiece(page, i);
    const n = await st(page);
    assert.ok(n.placed.includes(i), `piece ${i} placed by a touch drag (level ${s.level})`);
  }
}
async function tapAt(page, p) { await page.touchscreen.tap(p.x, p.y); await page.waitForTimeout(30); }

// ---- layout ----
const measure = page => page.evaluate(() => {
  const de = document.documentElement, b = document.body;
  const vis = el => { const q = el.getBoundingClientRect(); return q.width > 0 && q.height > 0 && getComputedStyle(el).visibility !== 'hidden'; };
  const r = el => { const q = el.getBoundingClientRect(); return { l: q.left, t: q.top, r: q.right, b: q.bottom, w: q.width, h: q.height, id: el.id || el.className || el.getAttribute('aria-label') || '' }; };
  const sel = s => { const e = document.querySelector(s); return e && vis(e) ? r(e) : null; };
  return {
    iw: window.innerWidth, ih: window.innerHeight,
    sw: Math.max(de.scrollWidth, b.scrollWidth), sh: Math.max(de.scrollHeight, b.scrollHeight),
    buttons: [...document.querySelectorAll('button')].filter(vis).map(r),
    board: sel('#board'), reserve: sel('#reserve'), winp: sel('#winp'), bar: sel('#bar'),
    rps: [...document.querySelectorAll('.rp')].map(r)
  };
});
function checkFit(m, where) {
  assert.ok(m.sw <= m.iw && m.sh <= m.ih, `${where}: page overflow ${m.sw}x${m.sh} in ${m.iw}x${m.ih}`);
  for (const b of m.buttons) {
    assert.ok(b.l >= -0.5 && b.r <= m.iw + 0.5 && b.t >= -0.5 && b.b <= m.ih + 0.5, `${where}: button ${b.id} outside the screen`);
    assert.ok(b.w >= 44 && b.h >= 44, `${where}: button ${b.id} too small ${b.w.toFixed(0)}x${b.h.toFixed(0)}`);
  }
  if (m.board) {
    assert.ok(m.board.l >= 0 && m.board.r <= m.iw && m.board.t >= 0 && m.board.b <= m.ih, `${where}: board outside the screen`);
    if (m.reserve) assert.ok(m.board.b <= m.reserve.t + 0.5, `${where}: board overlaps the reserve`);
    if (m.bar) assert.ok(m.board.t >= m.bar.b - 0.5, `${where}: board overlaps the top bar`);
  }
  if (m.reserve) assert.ok(m.reserve.r <= m.iw && m.reserve.b <= m.ih, `${where}: reserve outside the screen`);
  for (const p of m.rps) assert.ok(p.w >= 44 && p.h >= 44, `${where}: reserve piece too small ${p.w.toFixed(0)}x${p.h.toFixed(0)}`);
}

// ================================================================ tests
(async () => {
  server = http.createServer((req, res) => {
    if (req.url.split('?')[0] === '/') { res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); res.end(HTML); }
    else { res.writeHead(404); res.end('no'); }
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  ORIGIN = 'http://127.0.0.1:' + server.address().port;
  browser = await chromium.launch();
  console.log('puzzle-animaux');

  await test('file: one self-contained page under 150 KB, no external resource, no bitmap', async () => {
    assert.ok(Buffer.byteLength(HTML) < 150 * 1024, 'size ' + Buffer.byteLength(HTML));
    assert.ok(!/https?:\/\//i.test(HTML), 'no absolute URL');
    assert.ok(!/<img|data:image|url\((?!#)|@import|<link|<script[^>]+src=|\.png|\.jpg|\.webp/i.test(HTML), 'no external or bitmap resource');
  });

  await test('the 60 levels: 20 animals x 3 cuts, growing cut, piece counts, nothing in place at the start', async () => {
    const { context, page } = await open();
    const g = await page.evaluate(() => ({ levels: window.__game.levels, animals: window.__game.animals }));
    assert.equal(g.levels.length, 60);
    assert.deepEqual(g.animals, NAMES);
    const seen = new Set(); let prev = 0;
    for (const lv of g.levels) {
      assert.ok(GRIDS.includes(lv.cols + 'x' + lv.rows), 'allowed cut ' + lv.cols + 'x' + lv.rows);
      assert.equal(lv.count, lv.cols * lv.rows); assert.ok(lv.count <= 30);
      assert.ok(lv.count >= prev, `level ${lv.n}: cut never shrinks`); prev = lv.count;
      seen.add(lv.cols + 'x' + lv.rows);
    }
    assert.equal(seen.size, 8, 'all 8 cuts are used');
    assert.deepEqual([g.levels[0].cols, g.levels[0].rows, g.levels[0].name], [2, 2, 'Le requin']);
    assert.ok(g.levels.slice(0, 20).every(l => l.count <= 9), 'the first 20 levels use big pieces');
    assert.deepEqual([g.levels[59].cols, g.levels[59].rows], [5, 6]);
    for (let a = 0; a < 20; a++) {
      const c = [a, a + 20, a + 40].map(i => g.levels[i]);
      assert.ok(c.every(l => l.animal === a), 'one animal per 20 levels');
      assert.ok(c[0].count < c[1].count && c[1].count < c[2].count || (c[0].count <= c[1].count && c[1].count < c[2].count), `animal ${a}: 3 growing sizes`);
      assert.ok(c[0].count < c[2].count);
    }
    for (let n = 1; n <= 60; n++) {
      await load(page, n);
      const s = await st(page);
      assert.equal(s.screen, 'play'); assert.equal(s.count, g.levels[n - 1].count);
      assert.equal(s.reserve.length, s.count); assert.deepEqual(s.placed, []);
      assert.equal(new Set(s.order).size, s.count);
      s.order.forEach((p, k) => assert.notEqual(p, k, `level ${n}: piece ${p} would sit at its own place`));
      assert.equal(await page.locator('.rp').count(), s.count, `level ${n}: pieces drawn`);
      assert.equal(await page.locator('.slot').count(), s.count);
      assert.equal(await page.locator('.pc.placed').count(), 0);
    }
    // same seed, same shuffle (also after a reload)
    await load(page, 7); const a = (await st(page)).order;
    await reload(page); await load(page, 7);
    assert.deepEqual((await st(page)).order, a);
    await context.close();
  });

  await test('every level can be won (pieces placed one by one), progress and unlocking follow', async () => {
    const { context, page } = await open();
    for (let n = 1; n <= 60; n++) {
      await load(page, n);
      const s = await st(page);
      for (const i of s.reserve) assert.equal(await page.evaluate(i => window.__game.place(i), i), true);
      const e = await st(page);
      assert.equal(e.complete, true, 'level ' + n); assert.deepEqual(e.placed.length, e.count);
      assert.ok(e.done.includes(n));
    }
    assert.equal((await st(page)).done.length, 60);
    const m = await msgs(page);
    assert.equal(m.length, 60);
    assert.deepEqual(m[0], { source: 'mini-jeu', game: 'puzzle-animaux', event: 'level_complete', level: 1 });
    await context.close();
  });

  await test('home: album, big play button, first level only unlocked, star counter', async () => {
    const { context, page } = await open();
    const s = await st(page);
    assert.equal(s.screen, 'home'); assert.equal(s.sound, false);
    assert.equal(await page.locator('.cell').count(), 20);
    assert.equal(await page.locator('.cell:not([disabled])').count(), 1);
    assert.equal(await page.locator('#starN').textContent(), '0');
    const b = await page.locator('#bPlay').boundingBox();
    assert.ok(b.height >= 64 && b.width >= 250, 'big play button');
    await page.locator('#bPlay').tap();
    const p = await st(page);
    assert.deepEqual([p.screen, p.level, p.name], ['play', 1, 'Le requin']);
    await context.close();
  });

  await test('real touch drag and drop: level 1 (2x2) is completed, name shown, next level opens', async () => {
    const { context, page } = await open();
    await page.locator('#bPlay').tap();
    await solveByDrag(page);
    const s = await st(page);
    assert.equal(s.complete, true); assert.deepEqual(s.done, [1]);
    await page.locator('#winp').waitFor({ state: 'visible' });
    assert.equal(await page.locator('#wName').textContent(), 'Le requin !');
    assert.ok(await page.locator('#board.win').count() === 1);
    await page.waitForTimeout(450);
    assert.equal(await page.evaluate(() => getComputedStyle(document.getElementById('full')).opacity), '1', 'the picture recomposes');
    assert.equal(await page.locator('#full use.an-swim').count(), 1, 'the animal moves');
    assert.notEqual(await page.evaluate(() => getComputedStyle(document.querySelector('#full use.an-swim')).animationName), 'none');
    assert.deepEqual((await msgs(page)).map(m => [m.event, m.level]), [['level_complete', 1]]);
    await page.locator('#bNext').tap();
    const n = await st(page);
    assert.deepEqual([n.level, n.name, n.placed.length, n.complete], [2, 'La tortue', 0, false]);
    await context.close();
  });

  await test('real touch drag and drop: the 5x6 level (30 pieces) is completed', async () => {
    const { context, page } = await open();
    await load(page, 60);
    const s0 = await st(page);
    assert.deepEqual([s0.cols, s0.rows, s0.count], [5, 6, 30]);
    await solveByDrag(page);
    const s = await st(page);
    assert.equal(s.complete, true); assert.equal(s.placed.length, 30);
    await page.locator('#winp').waitFor({ state: 'visible' });
    assert.equal(await page.locator('#wName').textContent(), 'Le coq !');
    assert.equal(await page.locator('#bNext').count(), 1);
    await page.locator('#bNext').tap();               // last level: back to the album
    assert.equal((await st(page)).screen, 'home');
    await context.close();
  });

  await test('the held piece alone moves: no DOM churn in the reserve or the board during a drag', async () => {
    const { context, page } = await open();
    await load(page, 8);
    await page.evaluate(() => {
      window.__mut = 0;
      const mo = new MutationObserver(l => { window.__mut += l.length; });
      mo.observe(document.getElementById('rin'), { subtree: true, childList: true, attributes: true });
      mo.observe(document.getElementById('board'), { subtree: true, childList: true, attributes: true });
    });
    const lift = await page.evaluate(() => window.__game.LIFT);
    const s = await st(page), i = s.reserve[0];
    const from = center(await pieceBox(page, i)), sb = center(await slotBox(page, i));
    const c = await cdp(page), tp = (x, y) => [{ x, y, id: 1 }];
    await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: tp(from.x, from.y) });
    for (let k = 1; k <= 30; k++) { await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: tp(from.x + (sb.x - from.x) * k / 30, from.y - 30 + (sb.y + lift - from.y + 30) * k / 30) }); await page.waitForTimeout(10); }
    const mut = await page.evaluate(() => window.__mut);
    assert.ok(mut <= 6, 'mutations while dragging: ' + mut);
    assert.equal(await page.locator('.ghost').count(), 1);
    await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await context.close();
  });

  await test('touch then touch: select a piece, a wrong slot changes nothing, the right slot places it', async () => {
    const { context, page } = await open();
    await load(page, 3);
    const s = await st(page), i = s.reserve[0], wrong = (i + 1) % s.count;
    await tapAt(page, center(await pieceBox(page, i)));
    assert.equal((await st(page)).selected, i);
    assert.equal(await page.locator('.rp.sel').count(), 1);
    await tapAt(page, center(await slotBox(page, wrong)));
    let n = await st(page);
    assert.deepEqual(n.placed, []); assert.equal(n.selected, i, 'still selected, no penalty');
    await tapAt(page, center(await slotBox(page, i)));
    n = await st(page);
    assert.deepEqual(n.placed, [i]); assert.equal(n.selected, -1);
    assert.equal(await page.locator('.pc.placed').count(), 1);
    assert.equal(await page.locator('.rp').count(), s.count - 1);
    // tapping the selected piece again unselects it
    const j = n.reserve[0];
    await tapAt(page, center(await pieceBox(page, j))); await tapAt(page, center(await pieceBox(page, j)));
    assert.equal((await st(page)).selected, -1);
    // a whole level by touch-touch
    for (const k of (await st(page)).reserve) { await tapAt(page, center(await pieceBox(page, k))); await tapAt(page, center(await slotBox(page, k))); }
    assert.equal((await st(page)).complete, true);
    await context.close();
  });

  await test('dropped far from its place: the piece gently goes back to the reserve, nothing negative', async () => {
    const { context, page } = await open();
    await load(page, 5);
    const s = await st(page), i = s.reserve[0], far = s.count - 1 - i;     // the opposite corner of the board
    const lift = await page.evaluate(() => window.__game.LIFT);
    const from = center(await pieceBox(page, i)), sb = center(await slotBox(page, far === i ? 0 : far));
    await touchDrag(page, from, { x: sb.x, y: sb.y + lift });
    let n = await st(page);
    assert.deepEqual(n.placed, []); assert.equal(n.reserve.length, s.count);
    await page.waitForTimeout(450);
    assert.equal(await page.locator('.ghost').count(), 0);
    assert.equal(await page.locator('.rp.lifted').count(), 0, 'the piece is visible again in the reserve');
    assert.equal(await page.locator('.rp').count(), s.count);
    assert.equal(await page.locator('.pc.placed').count(), 0);
    const txt = await page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').trim());
    assert.ok(!/erreur|raté|perdu|faux|non /i.test(txt), 'no negative message: ' + txt);
    // dropped on the reserve strip itself
    await touchDrag(page, center(await pieceBox(page, i)), { x: from.x + 5, y: from.y });
    n = await st(page); assert.deepEqual(n.placed, []);
    await context.close();
  });

  await test('generous magnet: a drop off-centre but near the slot snaps; a drop one cell away does not', async () => {
    const { context, page } = await open();
    await load(page, 5);                                   // 4x4
    const s = await st(page), i = s.reserve[0];
    const b = await slotBox(page, i);
    await dragPiece(page, i, b.width * 0.4, -b.height * 0.3);
    assert.ok((await st(page)).placed.includes(i), 'near drop snaps');
    const j = (await st(page)).reserve[0], bj = await slotBox(page, j);
    await dragPiece(page, j, bj.width * 1.3, 0);
    await page.waitForTimeout(350);
    assert.ok(!(await st(page)).placed.includes(j), 'far drop does not');
    await context.close();
  });

  await test('eye button: the whole picture shows through the board for about 2 s', async () => {
    const { context, page } = await open();
    await load(page, 4);
    assert.equal(await page.evaluate(() => getComputedStyle(document.getElementById('eyeov')).opacity), '0');
    await page.locator('#bEye').tap();
    assert.equal((await st(page)).eye, true);
    await page.waitForTimeout(400);
    assert.ok(Number(await page.evaluate(() => getComputedStyle(document.getElementById('eyeov')).opacity)) > 0.4);
    await page.waitForTimeout(2200);
    assert.equal((await st(page)).eye, false);
    assert.equal(await page.evaluate(() => getComputedStyle(document.getElementById('eyeov')).opacity), '0');
    await context.close();
  });

  await test('help without punishment: after a pause a slot pulses, it stops on any move', async () => {
    const { context, page } = await open();
    await load(page, 4);
    await page.evaluate(() => window.__game.setHintDelay(500));
    assert.equal((await st(page)).hint, -1);
    await page.waitForTimeout(800);
    const s = await st(page);
    assert.ok(s.hint >= 0 && s.reserve.includes(s.hint), 'a piece of the reserve is hinted');
    assert.equal(await page.locator(`.slot[data-i="${s.hint}"].hint`).count(), 1);
    await page.evaluate(() => window.__game.place(window.__game.state().hint));
    assert.equal((await st(page)).hint, -1, 'hint cleared by a placement');
    await page.waitForTimeout(800);
    assert.ok((await st(page)).hint >= 0, 'and comes back after another pause');
    await context.close();
  });

  await test('model: touch to enlarge for a moment, touch to close', async () => {
    const { context, page } = await open();
    await load(page, 2);
    await page.locator('#model').tap();
    assert.equal((await st(page)).big, true);
    assert.equal(await page.locator('#bigm').isVisible(), true);
    await page.locator('#bigm').tap();
    assert.equal((await st(page)).big, false);
    await page.locator('#model').tap();
    await page.waitForTimeout(2900);
    assert.equal((await st(page)).big, false, 'closes by itself');
    await context.close();
  });

  await test('resume: half-done puzzle is back exactly after a reload', async () => {
    const { context, page } = await open();
    await load(page, 9);                                   // 3x3
    const s = await st(page);
    await dragPiece(page, s.reserve[0]); await dragPiece(page, s.reserve[1]);
    await page.evaluate(i => window.__game.place(i), s.reserve[2]);
    const before = await st(page);
    assert.equal(before.placed.length, 3);
    await reload(page);
    const after = await st(page);
    assert.equal(after.screen, 'play');
    assert.deepEqual([after.level, after.placed, after.reserve, after.order], [9, before.placed, before.reserve, before.order]);
    assert.equal(await page.locator('.pc.placed').count(), 3); assert.equal(await page.locator('.rp').count(), s.count - 3);
    await solveByDrag(page);
    assert.equal((await st(page)).complete, true);
    // a finished level does not come back; closed on the album, it reopens on the album
    await reload(page);
    const e = await st(page);
    assert.deepEqual([e.screen, e.done.includes(9), e.saved], ['home', true, null]);
    // leaving by the home button then reloading stays on the album, and "play" resumes the puzzle
    await load(page, 12); await page.evaluate(() => window.__game.place(window.__game.state().reserve[0]));
    await page.locator('#bHome').tap(); await reload(page);
    assert.equal((await st(page)).screen, 'home');
    await page.locator('#bPlay').tap();
    const r = await st(page);
    assert.deepEqual([r.level, r.placed.length], [12, 1]);
    await context.close();
  });

  await test('corrupted or foreign saves: a clean start, no error', async () => {
    const bad = ['{nope', 'null', '[]', '42', '"x"', '{"v":2,"done":[1]}', '{"v":1,"done":"x","cur":{"n":999,"placed":[1]},"scr":"play"}',
      '{"v":1,"done":[1],"cur":{"n":3,"placed":[0,0]},"scr":"play"}', '{"v":1,"cur":{"n":1,"placed":[0,1,2,3]},"scr":"play"}', '{"v":1,"cur":{"n":1,"placed":[9]},"scr":"play"}', ''];
    for (const save of bad) {
      const { context, page } = await open({ width: 360, height: 640 }, { save });
      const s = await st(page);
      assert.deepEqual([s.screen, s.level], ['home', 0], 'save ' + JSON.stringify(save));
      assert.equal(s.saved, null);
      await page.locator('#bPlay').tap();
      assert.equal((await st(page)).level, s.done.length ? s.done[s.done.length - 1] + 1 : 1);
      await context.close();
    }
    // partly valid: the valid parts are kept
    const { context, page } = await open({ width: 360, height: 640 }, { save: JSON.stringify({ v: 1, done: [1, 2, 99, 'a', 2], cur: { n: 4, placed: [0, 2] }, scr: 'play', sound: 'yes' }) });
    const s = await st(page);
    assert.deepEqual(s.done, [1, 2]); assert.equal(s.sound, false);
    assert.deepEqual([s.screen, s.level, s.placed], ['play', 4, [0, 2]]);
    await context.close();
    // storage that throws: the game still works
    const c2 = await browser.newContext({ ...MOBILE, viewport: { width: 360, height: 640 } });
    await c2.addInitScript(() => { const boom = () => { throw new Error('storage disabled'); }; Storage.prototype.getItem = boom; Storage.prototype.setItem = boom; });
    const p2 = await c2.newPage();
    p2.on('pageerror', e => problems.push('pageerror: ' + e.message));
    await p2.goto(ORIGIN + '/'); await p2.waitForFunction(() => !!window.__game);
    await p2.locator('#bPlay').tap(); await p2.evaluate(() => window.__game.place(window.__game.state().reserve[0]));
    assert.equal((await st(p2)).placed.length, 1);
    await c2.close();
  });

  await test('unlocking one level at a time, finished levels stay replayable, 3 cuts per animal in the sheet', async () => {
    const { context, page } = await open();
    await page.locator('.cell[data-a="0"]').tap();
    assert.equal((await st(page)).screen, 'sheet');
    assert.equal(await page.locator('.tier:not([disabled])').count(), 1, 'only the first cut');
    await page.locator('#sheetX').tap();
    await page.locator('#bPlay').tap();
    await page.evaluate(() => window.__game.state().reserve.forEach(i => window.__game.place(i)));
    await page.locator('#bHome').tap();
    let s = await st(page);
    assert.deepEqual([s.screen, s.done], ['home', [1]]);
    assert.equal(await page.locator('#starN').textContent(), '1');
    assert.equal(await page.locator('.cell:not([disabled])').count(), 2, 'the next animal opens');
    assert.equal(await page.locator('.cell.done').count(), 1);
    await page.locator('.cell[data-a="0"]').tap();
    assert.equal(await page.locator('.tier:not([disabled])').count(), 1);
    assert.equal(await page.locator('.tier svg.st').count(), 1, 'a star on the finished level');
    await page.locator('.tier:not([disabled])').tap();                      // replay level 1
    s = await st(page); assert.deepEqual([s.level, s.placed.length, s.complete], [1, 0, false]);
    await page.locator('#bHome').tap();
    await page.locator('.cell[data-a="1"]').tap();
    await page.locator('.tier:not([disabled])').first().tap();
    assert.equal((await st(page)).level, 2);
    await context.close();
    // after the 20 first animals, the finer cuts open one by one
    const c = await open({ width: 360, height: 640 }, { save: JSON.stringify({ v: 1, done: Array.from({ length: 20 }, (_, i) => i + 1), cur: null, scr: 'home', sound: false }) });
    assert.equal(await c.page.locator('.cell:not([disabled])').count(), 20);
    await c.page.locator('.cell[data-a="0"]').tap();
    assert.equal(await c.page.locator('.tier:not([disabled])').count(), 2);
    await c.page.locator('.tier[data-n="21"]').tap();
    s = await st(c.page); assert.deepEqual([s.level, s.name, s.count], [21, 'Le requin', 9]);
    await c.page.locator('#bHome').tap();
    await c.page.locator('#bPlay').tap();
    assert.equal((await st(c.page)).level, 21, 'play resumes the open puzzle');
    await c.context.close();
  });

  await test('sound is off by default, the button switches it and the choice is saved', async () => {
    const { context, page } = await open();
    assert.equal((await st(page)).sound, false);
    await page.locator('#sndH').tap();
    assert.equal((await st(page)).sound, true);
    assert.equal(JSON.parse(await page.evaluate(k => localStorage.getItem(k), KEY)).sound, true);
    await reload(page);
    assert.equal((await st(page)).sound, true);
    await page.locator('#sndH').tap();
    assert.equal((await st(page)).sound, false);
    await context.close();
  });

  await test('layout: home, every cut, finished level and sheet fit 320x568, 360x640 and 430x932', async () => {
    for (const vp of VIEWPORTS) {
      const t = vp.width + 'x' + vp.height;
      const { context, page } = await open(vp);
      checkFit(await measure(page), t + ' home');
      for (const n of [1, 8, 15, 23, 31, 39, 47, 54, 60]) {
        await load(page, n);
        const m = await measure(page);
        checkFit(m, `${t} level ${n}`);
        assert.ok(m.rps.length > 0);
      }
      await load(page, 60);
      await page.evaluate(() => window.__game.state().reserve.forEach(i => window.__game.place(i)));
      await page.locator('#winp').waitFor({ state: 'visible' });
      await page.waitForTimeout(400);
      checkFit(await measure(page), t + ' win 5x6');
      await load(page, 1);
      await page.evaluate(() => window.__game.state().reserve.forEach(i => window.__game.place(i)));
      await page.locator('#winp').waitFor({ state: 'visible' });
      checkFit(await measure(page), t + ' win 2x2');
      await page.locator('#bHome').tap();
      checkFit(await measure(page), t + ' home with stars');
      await page.locator('.cell[data-a="0"]').tap();
      checkFit(await measure(page), t + ' sheet');
      await context.close();
    }
  });

  await test('layout: every one of the 60 levels at 320x568 has a board in the screen and reserve pieces of 44 px or more', async () => {
    const { context, page } = await open({ width: 320, height: 568 });
    for (let n = 1; n <= 60; n++) { await load(page, n); checkFit(await measure(page), 'level ' + n); }
    await context.close();
  });

  await test('reduced motion: no animation, pieces snap at once', async () => {
    const { context, page } = await open({ width: 360, height: 640 }, { extra: { reducedMotion: 'reduce' } });
    assert.equal((await st(page)).reduced, true);
    await load(page, 1);
    const s = await st(page);
    await dragPiece(page, s.reserve[0]);
    assert.equal(await page.locator('.ghost').count(), 0, 'no flight animation');
    assert.equal(await page.locator('.pc.placed').count(), 1);
    assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector('.pc.placed')).animationName), 'none');
    await page.evaluate(() => window.__game.setHintDelay(200)); await page.waitForTimeout(500);
    assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector('.slot.hint'), '::before').animationName), 'none');
    for (const i of (await st(page)).reserve) await page.evaluate(i => window.__game.place(i), i);
    await page.locator('#winp').waitFor({ state: 'visible' });
    assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector('#full use.an-swim')).animationName), 'none');
    await context.close();
  });

  await test('no console error, no page error, no network request in the whole run', async () => {
    assert.deepEqual(problems, []);
  });

  await browser.close(); server.close();
  const failed = results.filter(r => !r).length;
  console.log(`\n${results.length - failed}/${results.length} tests passed`);
  process.exit(failed ? 1 : 0);
})();
