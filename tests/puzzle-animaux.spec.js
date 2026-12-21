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

const FILE = process.env.PA_FILE || path.join(__dirname, '..', 'games', 'puzzle-animaux', 'index.html');   // PA_FILE: run the suite against another build
const HTML = fs.readFileSync(FILE, 'utf8');
const KEY = 'mj:puzzle-animaux:v1';
const MOBILE = { hasTouch: true, isMobile: true, deviceScaleFactor: 2 };
const VIEWPORTS = [{ width: 320, height: 568 }, { width: 360, height: 640 }, { width: 430, height: 932 }];
const GRIDS = ['2x2', '2x3', '3x3', '3x4', '4x4', '4x5', '5x5', '5x6'];
const NAMES = ['Le requin', 'La tortue', 'Le lion', "L'éléphant", 'La girafe', 'Le perroquet', 'La baleine', 'Le manchot', 'Le singe', 'Le zèbre',
  "L'hippopotame", 'Le crocodile', 'Le papillon', 'Le hibou', 'Le renard', 'Le dauphin', 'La pieuvre', 'Le chameau', 'Le flamant rose', 'Le coq',
  'Le koala', 'Le panda', 'Le tigre', 'Le kangourou', "L'écureuil", 'La grenouille', "L'abeille", 'La coccinelle', "L'escargot", 'La vache', 'Le mouton', 'Le cheval', 'Le chat', 'Le chien', 'Le lapin', "L'autruche"];
const NL = 108, NA = 36;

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
const msgs = page => page.evaluate(() => window.__msgs.filter(m => m.event !== 'save'));
const rawMsgs = page => page.evaluate(() => window.__msgs.slice());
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
    // the album scrolls inside its own box: only the cells fully in that box are measured as buttons
    buttons: [...document.querySelectorAll('button')].filter(vis).filter(e => { const a = document.getElementById('albumW'); if (!a || !e.classList.contains('cell')) return true; const q = e.getBoundingClientRect(), w = a.getBoundingClientRect(); return q.top >= w.top - 0.5 && q.bottom <= w.bottom + 0.5; }).map(r),
    alb: (() => { const a = document.getElementById('albumW'); if (!a || !vis(a)) return null; const w = a.getBoundingClientRect(); return { b: w.bottom, scrolls: a.scrollHeight > a.clientHeight + 1, cells: document.querySelectorAll('.cell').length, seen: [...document.querySelectorAll('.cell')].filter(e => { const q = e.getBoundingClientRect(); return q.top >= w.top - 0.5 && q.bottom <= w.bottom + 0.5; }).length }; })(),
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
  if (m.alb) { assert.ok(m.alb.b <= m.ih + 0.5, `${where}: album outside the screen`); assert.ok(m.alb.seen >= 8, `${where}: at least two rows of the album are visible (${m.alb.seen})`); assert.equal(m.alb.scrolls, m.alb.cells > m.alb.seen, `${where}: the album scrolls exactly when some cells are out of its box`); }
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

  await test('the 108 levels: 36 animals x 3 cuts, growing cut, piece counts, nothing in place at the start', async () => {
    const { context, page } = await open();
    const g = await page.evaluate(() => ({ levels: window.__game.levels, animals: window.__game.animals }));
    assert.equal(g.levels.length, NL);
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
    assert.ok(g.levels.slice(0, NA).every(l => l.count <= 9), 'the first 36 levels use big pieces');
    assert.deepEqual([g.levels[NL - 1].cols, g.levels[NL - 1].rows], [5, 6]);
    for (let a = 0; a < NA; a++) {
      const c = [a, a + NA, a + 2 * NA].map(i => g.levels[i]);
      assert.ok(c.every(l => l.animal === a), 'one animal per 36 levels');
      assert.ok(c[0].count < c[1].count && c[1].count < c[2].count || (c[0].count <= c[1].count && c[1].count < c[2].count), `animal ${a}: 3 growing sizes`);
      assert.ok(c[0].count < c[2].count);
    }
    for (let n = 1; n <= NL; n++) {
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
    for (let n = 1; n <= NL; n++) {
      await load(page, n);
      const s = await st(page);
      for (const i of s.reserve) assert.equal(await page.evaluate(i => window.__game.place(i), i), true);
      const e = await st(page);
      assert.equal(e.complete, true, 'level ' + n); assert.deepEqual(e.placed.length, e.count);
      assert.ok(e.done.includes(n));
    }
    assert.equal((await st(page)).done.length, NL);
    const m = await msgs(page);
    assert.equal(m.length, NL);
    assert.deepEqual(m[0], { source: 'mini-jeu', game: 'puzzle-animaux', event: 'level_complete', level: 1 });
    await context.close();
  });

  await test('home: album, big play button, first level only unlocked, star counter', async () => {
    const { context, page } = await open();
    const s = await st(page);
    assert.equal(s.screen, 'home'); assert.equal(s.sound, false);
    assert.equal(await page.locator('.cell').count(), NA);
    assert.equal(await page.locator('.cell:not(.lock)').count(), 1);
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
    assert.equal(await page.locator('#wName').textContent(), 'Le requin\u202F!');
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
    await load(page, NL);
    const s0 = await st(page);
    assert.deepEqual([s0.cols, s0.rows, s0.count], [5, 6, 30]);
    await solveByDrag(page);
    const s = await st(page);
    assert.equal(s.complete, true); assert.equal(s.placed.length, 30);
    await page.locator('#winp').waitFor({ state: 'visible' });
    assert.equal(await page.locator('#wName').textContent(), NAMES[NA - 1] + '\u202F!');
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
    // leaving by the home button then reloading stays on the album; the puzzle in progress is kept for its level
    await load(page, 12); await page.evaluate(() => window.__game.place(window.__game.state().reserve[0]));
    await page.locator('#bHome').tap(); await reload(page);
    const h = await st(page);
    assert.equal(h.screen, 'home'); assert.equal(h.progress['12'].placed.length, 1);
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
    const { context, page } = await open({ width: 360, height: 640 }, { save: JSON.stringify({ v: 1, lv: NL, done: [1, 2, 999, 'a', 2], cur: 4, pr: { 4: { placed: [0, 2], used: [0, 2] } }, scr: 'play', sound: 'yes' }) });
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
    assert.equal(await page.locator('.cell:not(.lock)').count(), 2, 'the next animal opens');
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
    // after the 36 first animals, the finer cuts open one by one
    const c = await open({ width: 360, height: 640 }, { save: JSON.stringify({ v: 1, lv: NL, done: Array.from({ length: NA }, (_, i) => i + 1), cur: null, scr: 'home', sound: false }) });
    assert.equal(await c.page.locator('.cell:not(.lock)').count(), NA);
    await c.page.locator('.cell[data-a="0"]').tap();
    assert.equal(await c.page.locator('.tier:not([disabled])').count(), 2);
    await c.page.locator('.tier[data-n="' + (NA + 1) + '"]').tap();
    s = await st(c.page); assert.deepEqual([s.level, s.name, s.count], [NA + 1, 'Le requin', 9]);
    await c.page.locator('#bHome').tap();
    await c.page.locator('#bPlay').tap();
    assert.equal((await st(c.page)).level, NA + 1, 'play resumes the open puzzle');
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


  // ================================================================ second pass (D1 - D10)
  const ang = (deg, len, steps = 8) => Array.from({ length: steps }, (_, k) => ({ dx: Math.cos(deg * Math.PI / 180) * len * (k + 1) / steps, dy: -Math.sin(deg * Math.PI / 180) * len * (k + 1) / steps }));
  // finger down on `from`, optional pause, then relative moves (a few ms apart), optional pause, up
  async function gesture(page, from, moves, o = {}) {
    const c = await cdp(page), tp = (x, y) => [{ x, y, id: 1, radiusX: 3, radiusY: 3, force: 1 }];
    await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: tp(from.x, from.y) });
    if (o.hold) await page.waitForTimeout(o.hold);
    for (const m of moves) { await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: tp(from.x + m.dx, from.y + m.dy) }); await page.waitForTimeout(14); }
    if (o.probe) await o.probe();
    await page.waitForTimeout(o.end === undefined ? 150 : o.end);
    await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  }
  const ghosts = page => page.locator('.ghost').count();
  const scrollL = page => page.evaluate(() => document.getElementById('rs').scrollLeft);
  const groups = cls => { const g = {}; cls.forEach((c, i) => (g[c] = g[c] || []).push(i)); return Object.values(g).filter(a => a.length > 1); };

  await test('D1 twin pieces: embedded classes match the renderings; a piece fits every slot that looks the same', async () => {
    const { compute } = require('../tools/puzzle-animaux/classes');
    const real = await compute(browser);
    const { context, page } = await open();
    const lv = await page.evaluate(() => window.__game.levels.map(l => ({ n: l.n, count: l.count, cls: l.cls })));
    for (const l of lv) assert.deepEqual(l.cls, real[l.n] || Array.from({ length: l.count }, (_, i) => i), 'classes of level ' + l.n + ' are stale');
    const withTw = lv.filter(l => groups(l.cls).length > 0).map(l => l.n);
    assert.ok(withTw.length >= 20, 'levels with twins: ' + withTw.length);
    const pick = n => groups(lv[n - 1].cls)[0].slice(0, 2);
    const T1 = withTw[withTw.length - 1], T2 = withTw[Math.floor(withTw.length / 2)];
    const [a1, b1] = pick(T1), [a2, b2] = pick(T2);
    // level T1: piece a1 on slot b1, by a real touch drag; then piece b1 on slot a1
    await load(page, T1);
    let s = await st(page);
    assert.equal(s.cls[a1], s.cls[b1]);
    const lift = await page.evaluate(() => window.__game.LIFT);
    const x = s.cls.findIndex((c, i) => i !== a1 && i !== b1), y = s.cls.findIndex((c, i) => i !== a1 && i !== b1 && c !== s.cls[x]);
    assert.ok(x >= 0 && y >= 0);
    await touchDrag(page, center(await pieceBox(page, a1)), (b => ({ x: center(b).x, y: center(b).y + lift }))(await slotBox(page, b1)));
    s = await st(page);
    assert.deepEqual([s.placed, s.used], [[b1], [a1]], `piece ${a1} sits on slot ${b1}`);
    assert.equal(await page.locator('.pc.placed').count(), 1);
    await touchDrag(page, center(await pieceBox(page, b1)), (b => ({ x: center(b).x, y: center(b).y + lift }))(await slotBox(page, a1)));
    s = await st(page);
    assert.deepEqual([s.placed.sort((p, q) => p - q), s.used.sort((p, q) => p - q)], [[a1, b1].sort((p, q) => p - q), [a1, b1].sort((p, q) => p - q)]);
    // a piece that is not a twin is still refused
    assert.equal(await page.evaluate(([x, y]) => window.__game.place(x, y), [x, y]), false);
    assert.equal(await page.evaluate(([x, y]) => window.__game.place(y, x), [x, y]), false);
    // touch then touch
    await load(page, T1);
    await tapAt(page, center(await pieceBox(page, a1))); await tapAt(page, center(await slotBox(page, b1)));
    s = await st(page); assert.deepEqual([s.placed, s.used], [[b1], [a1]]);
    // another level with twins
    await load(page, T2);
    s = await st(page); assert.equal(s.cls[a2], s.cls[b2]);
    await touchDrag(page, center(await pieceBox(page, a2)), (b => ({ x: center(b).x, y: center(b).y + lift }))(await slotBox(page, b2)));
    s = await st(page); assert.deepEqual([s.placed, s.used], [[b2], [a2]]);
    // saved and resumed with the exchange
    await load(page, T1);
    assert.equal(await page.evaluate(([a, b]) => window.__game.place(a, b), [a1, b1]), true);
    await reload(page);
    s = await st(page);
    assert.deepEqual([s.level, s.placed, s.used], [T1, [b1], [a1]]);
    assert.ok(s.reserve.includes(b1) && !s.reserve.includes(a1));
    assert.equal(await page.locator('.pc.placed').count(), 1);
    await context.close();
  });

  await test('D1 the picture is complete when every slot is covered, whatever twin sits where (all 108 levels)', async () => {
    const { context, page } = await open();
    for (let n = 1; n <= NL; n++) {
      await load(page, n);
      const s = await st(page);
      // swap every twin with the next one of its class: a different, visually identical, assembly
      const mate = {};
      for (const g of groups(s.cls)) g.forEach((p, k) => { mate[p] = g[(k + 1) % g.length]; });
      for (const i of s.reserve) assert.equal(await page.evaluate(([i, t]) => window.__game.place(i, t), [i, mate[i] === undefined ? i : mate[i]]), true, `level ${n} piece ${i}`);
      assert.equal((await st(page)).complete, true, 'level ' + n);
    }
    await context.close();
  });

  await test('D2 a move starting up to ~20 degrees above the horizontal lifts the piece, others scroll, a held press lifts', async () => {
    const { context, page } = await open({ width: 320, height: 568 });
    await load(page, NL);
    const i = (await st(page)).reserve[0], from = center(await pieceBox(page, i));
    let seen = 0;
    await gesture(page, from, ang(25, 96), { probe: async () => { seen = await ghosts(page); } });
    assert.equal(seen, 1, 'a 25 degree move lifts the piece');
    await page.waitForTimeout(400);
    assert.equal(await ghosts(page), 0);
    // flat swipe: the strip scrolls, nothing is lifted or placed
    const before = await scrollL(page);
    await gesture(page, from, ang(8, 140).map(m => ({ dx: -m.dx, dy: m.dy })), { probe: async () => { assert.equal(await ghosts(page), 0); } });
    await page.waitForTimeout(500);
    assert.ok(await scrollL(page) > before + 20, 'a flat swipe scrolls the strip');
    assert.deepEqual((await st(page)).placed, []);
    // a downward swipe also scrolls (it does something)
    const mid = await scrollL(page), f2 = center(await pieceBox(page, (await st(page)).reserve[2]));
    await gesture(page, { x: Math.min(f2.x, 250), y: f2.y }, Array.from({ length: 8 }, (_, k) => ({ dx: 14 * (k + 1), dy: 4 * (k + 1) })));
    await page.waitForTimeout(500);
    assert.ok(await scrollL(page) < mid, 'a downward swipe scrolls the strip back');
    // a press held for ~150 ms lifts the piece whatever the direction of the move
    await page.evaluate(() => { document.getElementById('rs').scrollLeft = 0; });
    const f3 = center(await pieceBox(page, i));
    let held = 0;
    await gesture(page, f3, [{ dx: 30, dy: 2 }, { dx: 60, dy: 4 }], { hold: 260, probe: async () => { held = await ghosts(page); } });
    assert.equal(held, 1, 'held press then sideways move lifts the piece');
    await page.waitForTimeout(400);
    // a slow tap (held, not moved) still selects
    await gesture(page, f3, [], { hold: 240, end: 20 });
    await page.waitForTimeout(100);
    assert.equal((await st(page)).selected, i);
    await context.close();
  });

  await test('D2 level 1: an animated hand shows the gesture until the first piece is placed', async () => {
    const { context, page } = await open();
    await load(page, 1);
    assert.equal((await st(page)).hand, true);
    assert.equal(await page.locator('#hand').isVisible(), true);
    assert.equal(await page.locator('#hand').evaluate(e => e.getAnimations().length), 1, 'the hand is animated');
    await page.evaluate(() => window.__game.place(window.__game.state().reserve[0]));
    assert.equal((await st(page)).hand, false);
    assert.equal(await page.locator('#hand').isVisible(), false);
    await load(page, 2);
    assert.equal((await st(page)).hand, false);
    await context.close();
  });

  await test('D3 the reserve stays still: placing a piece moves no other piece by more than one column, never to another row', async () => {
    for (const vp of [{ width: 320, height: 568 }, { width: 430, height: 932 }]) {
      const { context, page } = await open(vp);
      for (const n of [4, 15, 31, NL]) {
        await load(page, n);
        const rects = () => page.evaluate(() => Object.fromEntries([...document.querySelectorAll('.rp')].map(e => { const r = e.getBoundingClientRect(), b = document.getElementById('rin').getBoundingClientRect(); return [e.dataset.i, [Math.round(r.left - b.left), Math.round(r.top - b.top), Math.round(r.width)]]; })));
        const gap = await page.evaluate(() => parseFloat(getComputedStyle(document.getElementById('rin')).columnGap));
        for (let k = 0; k < 4; k++) {
          const s = await st(page);
          const a = await rects(), pick = s.reserve[Math.min(k * 3, s.reserve.length - 1)];
          await page.evaluate(i => window.__game.place(i), pick);
          const b = await rects();
          for (const id of Object.keys(b)) {
            assert.equal(b[id][1], a[id][1], `${vp.width} level ${n}: piece ${id} changed row`);
            const dx = a[id][0] - b[id][0];
            assert.ok(dx >= 0 && dx <= b[id][2] + gap + 2, `${vp.width} level ${n}: piece ${id} moved ${dx}px (more than one column)`);
          }
        }
      }
      await context.close();
    }
  });

  await test('D3 hints that more pieces wait offscreen, and the strip edge cuts a piece, never an empty gap', async () => {
    const { context, page } = await open({ width: 320, height: 568 });
    await load(page, NL);
    const fade = () => page.evaluate(() => ({ l: getComputedStyle(document.getElementById('fadeL')).display, r: getComputedStyle(document.getElementById('fadeR')).display }));
    assert.deepEqual(await fade(), { l: 'none', r: 'block' });
    await page.evaluate(() => { const r = document.getElementById('rs'); r.scrollLeft = r.scrollWidth; });
    await page.waitForTimeout(80);
    assert.deepEqual(await fade(), { l: 'block', r: 'none' });
    await context.close();
    for (const vp of VIEWPORTS) {
      const c = await open(vp);
      for (let n = 1; n <= NL; n++) {
        await load(c.page, n);
        const r = await c.page.evaluate(() => {
          const rs = document.getElementById('rs'), q = rs.getBoundingClientRect();
          const ps = [...document.querySelectorAll('.rp')].map(e => e.getBoundingClientRect());
          return { over: rs.scrollWidth > rs.clientWidth + 1, edge: q.right, ps: ps.map(p => [p.left, p.right]), vis: ps.filter(p => p.left < q.right - 10 && p.right > q.left).length };
        });
        if (r.over) assert.ok(r.ps.some(([l, rr]) => l + 3 < r.edge && r.edge < rr - 3), `${vp.width} level ${n}: the strip edge falls in a gap`);
        if (n === 13 && vp.width === 320) assert.ok(r.vis >= 3, '2x3 at 320 shows at least 3 pieces: ' + r.vis);
      }
      await c.context.close();
    }
  });

  await test('D4 help: the piece AND its slot pulse, and the strip scrolls to a piece that is offscreen', async () => {
    const { context, page } = await open({ width: 320, height: 568 });
    await load(page, NL);
    await page.evaluate(() => { const r = document.getElementById('rs'); r.scrollLeft = r.scrollWidth; });
    const first = (await st(page)).reserve[0];
    assert.equal(await page.evaluate(() => window.__game.hintNow()) >= 0, true);
    const s = await st(page);
    assert.equal(s.hintPiece, first);
    assert.equal(await page.locator(`.rp[data-i="${first}"].hint`).count(), 1);
    assert.equal(await page.locator(`.slot[data-i="${s.hint}"].hint`).count(), 1);
    await page.waitForTimeout(900);
    const vis = await page.evaluate(i => { const r = document.querySelector(`.rp[data-i="${i}"]`).getBoundingClientRect(), q = document.getElementById('rs').getBoundingClientRect(); return r.left >= q.left && r.right <= q.right; }, first);
    assert.equal(vis, true, 'the hinted piece was scrolled into view');
    await context.close();
  });

  await test('D5 one puzzle in progress per level: replaying an animal keeps the other puzzle, "play" resumes the first unfinished level', async () => {
    const save = JSON.stringify({ v: 1, done: [1, 2, 3, 4], cur: null, scr: 'home', sound: false });
    const { context, page } = await open({ width: 360, height: 640 }, { save });
    await page.locator('#bPlay').tap();
    let s = await st(page); assert.equal(s.level, 5);
    await page.evaluate(() => { const r = window.__game.state().reserve; window.__game.place(r[0]); window.__game.place(r[1]); });
    await page.locator('#bHome').tap();
    await page.locator('.cell[data-a="0"]').tap();
    await page.locator('.tier[data-n="1"]').tap();                        // replay level 1 (finished)
    s = await st(page); assert.deepEqual([s.level, s.placed.length], [1, 0]);
    await page.evaluate(() => window.__game.place(window.__game.state().reserve[0]));
    await page.locator('#bHome').tap();
    await reload(page);
    assert.equal((await st(page)).screen, 'home');
    await page.locator('#bPlay').tap();
    s = await st(page);
    assert.deepEqual([s.level, s.placed.length], [5, 2], 'level 5 comes back with its 2 pieces');
    assert.equal(await page.locator('.pc.placed').count(), 2);
    assert.deepEqual(Object.keys(s.progress).sort(), ['1', '5']);
    await page.locator('#bHome').tap();
    await page.locator('.cell[data-a="0"]').tap();
    await page.locator('.tier[data-n="1"]').tap();
    assert.equal((await st(page)).placed.length, 1, 'the replay puzzle was kept too');
    await context.close();
  });

  await test('D6 end screen: the name of each of the 36 animals fits on one line at 320x568, narrow space before "!"', async () => {
    const { context, page } = await open({ width: 320, height: 568 });
    for (let n = 1; n <= NA; n++) {
      await load(page, n);
      await page.evaluate(() => window.__game.state().reserve.forEach(i => window.__game.place(i)));
      await page.locator('#winp').waitFor({ state: 'visible' });
      const r = await page.evaluate(() => {
        const q = id => document.getElementById(id), b = e => e.getBoundingClientRect(), w = q('wName'), btn = b(q('bNext')), name = b(w), star = b(q('wStar')), p = b(q('winp'));
        return { text: w.textContent, fits: w.scrollWidth <= w.clientWidth, h: name.height, nameR: name.right, btnL: btn.left, starR: star.right, nameL: name.left, size: parseFloat(getComputedStyle(w).fontSize), inside: name.top >= p.top && name.bottom <= p.bottom && btn.bottom <= p.bottom && btn.top >= p.top, lh: parseFloat(getComputedStyle(w).lineHeight) || 0 };
      });
      assert.ok(r.text.endsWith('\u202F!') && !/ !$/.test(r.text), n + ': ' + JSON.stringify(r.text));
      assert.equal(r.fits, true, `${r.text}: text is cut`);
      assert.ok(r.nameR <= r.btnL + 0.5 && r.starR <= r.nameL + 0.5, `${r.text}: overlaps the button or the star`);
      assert.ok(r.inside && r.size >= 14, `${r.text}: out of the panel or too small (${r.size})`);
      assert.ok(r.h < r.size * 2, `${r.text}: more than one line (${r.h}px at ${r.size}px)`);
    }
    await context.close();
  });

  await test('D7 slot outlines have a contrast of at least 3:1 on the board', async () => {
    const { context, page } = await open();
    await load(page, 4);
    const c = await page.evaluate(() => {
      const bs = getComputedStyle(document.querySelector('.slot'), '::before'), bd = getComputedStyle(document.getElementById('board'));
      return { border: bs.borderTopColor, fill: bs.backgroundColor, board: bd.backgroundColor };
    });
    const rgba = x => { const m = x.match(/[\d.]+/g).map(Number); return { r: m[0], g: m[1], b: m[2], a: m.length > 3 ? m[3] : 1 }; };
    const lum = ({ r, g, b }) => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
    const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
    const border = rgba(c.border), board = rgba(c.board), f = rgba(c.fill);
    const mix = { r: board.r * (1 - f.a) + f.r * f.a, g: board.g * (1 - f.a) + f.g * f.a, b: board.b * (1 - f.a) + f.b * f.a };
    assert.ok(border.a === 1, 'opaque outline');
    assert.ok(ratio(border, board) >= 3, 'outline on board ' + ratio(border, board).toFixed(2));
    assert.ok(ratio(border, mix) >= 3, 'outline on slot ' + ratio(border, mix).toFixed(2));
    await context.close();
  });

  await test('D8 a piece taken again while it flies back leaves no duplicate; a drag is cancelled cleanly by blur, visibility change and lost capture', async () => {
    const { context, page } = await open({ width: 360, height: 640 });
    await load(page, 55);
    const lift = await page.evaluate(() => window.__game.LIFT);
    const i = (await st(page)).reserve[0], far = i === 15 ? 0 : 15;
    // far drop, then take the same piece again at once
    await touchDrag(page, center(await pieceBox(page, i)), (b => ({ x: center(b).x, y: center(b).y + lift }))(await slotBox(page, far)));
    const c = await cdp(page), p0 = center(await pieceBox(page, i));
    await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: p0.x, y: p0.y, id: 1 }] });
    for (let k = 1; k <= 6; k++) { await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: p0.x, y: p0.y - 14 * k, id: 1 }] }); await page.waitForTimeout(12); }
    await page.waitForTimeout(400);                       // the old flight would be over by now
    assert.equal(await ghosts(page), 1, 'one ghost');
    assert.equal(await page.locator('.rp.lifted').count(), 1, 'the piece stays lifted while held');
    const sb = center(await slotBox(page, i));
    for (let k = 1; k <= 8; k++) { await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: p0.x + (sb.x - p0.x) * k / 8, y: p0.y - 84 + (sb.y + lift - p0.y + 84) * k / 8, id: 1 }] }); await page.waitForTimeout(12); }
    await page.waitForTimeout(150);
    await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await page.waitForTimeout(300);
    let s = await st(page);
    assert.deepEqual(s.placed, [i]); assert.equal(await ghosts(page), 0); assert.equal(await page.locator('.rp.lifted').count(), 0);
    // blur / visibilitychange / lost pointer capture in the middle of a drag
    const cancels = {
      blur: () => window.dispatchEvent(new Event('blur')),
      visibility: () => document.dispatchEvent(new Event('visibilitychange')),
      lostcapture: () => { const rsEl = document.getElementById('rs'); rsEl.releasePointerCapture(window.__pid); }
    };
    await page.evaluate(() => { document.getElementById('rs').addEventListener('pointerdown', e => { window.__pid = e.pointerId; }, true); });
    for (const k of Object.keys(cancels)) {
      const j = (await st(page)).reserve[0], pj = center(await pieceBox(page, j));
      await gesture(page, pj, ang(60, 60), { end: 0, probe: async () => {
        assert.equal(await ghosts(page), 1, k + ': dragging');
        await page.evaluate(`(${cancels[k]})()`);
        const cc = await cdp(page);   // a capture change is delivered with the next pointer event
        await cc.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: pj.x + 1, y: pj.y - 61, id: 1 }] });
        await page.waitForTimeout(400);
        assert.equal(await ghosts(page), 0, k + ': ghost removed');
        assert.equal(await page.locator('.rp.lifted').count(), 0, k + ': piece back');
      } });
      s = await st(page);
      assert.equal(s.placed.length, 1, k + ': nothing placed');
      await page.waitForTimeout(100);
    }
    await context.close();
  });

  await test('D8 double tap on "next": the second tap selects nothing on the next level', async () => {
    const { context, page } = await open({ width: 320, height: 568 });
    let meaningful = 0;
    for (const n of [1, 12, 13, 24, 25, 40, 54, 68, 82, 95]) {
      await load(page, n);
      await page.evaluate(() => window.__game.state().reserve.forEach(i => window.__game.place(i)));
      await page.locator('#winp').waitFor({ state: 'visible' });
      await page.waitForTimeout(300);
      const bb = await page.locator('#bNext').boundingBox(), b = { x: bb.x + bb.width - 10, y: bb.y + bb.height / 2 };   // the edge of the round button
      await page.touchscreen.tap(b.x, b.y);
      await page.touchscreen.tap(b.x, b.y);
      await page.waitForTimeout(60);
      const hit = await page.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return !!(e && e.closest('.rp')); }, [b.x, b.y]);
      const s = await st(page);
      assert.equal(s.level, n + 1);
      assert.equal(s.selected, -1, 'level ' + n + ': the second tap selected a piece'); assert.deepEqual(s.placed, []);
      if (hit) meaningful++;
    }
    assert.ok(meaningful >= 1, 'at least one case had a piece under the button');
    await context.close();
  });

  await test('D9 a locked animal wobbles its padlock when touched; landscape asks to turn the phone', async () => {
    const { context, page } = await open();
    await tapAt(page, center(await page.locator('.cell[data-a="5"]').boundingBox()));
    assert.equal(await page.locator('.cell[data-a="5"].shake').count(), 1);
    assert.equal((await st(page)).screen, 'home');
    assert.equal(await page.locator('#rotate').isVisible(), false);
    await context.close();
    const l = await open({ width: 640, height: 360 });
    assert.equal(await l.page.locator('#rotate').isVisible(), true);
    assert.equal(await l.page.locator('#rotate svg').count(), 1);
    assert.equal((await l.page.locator('#rotate').innerText()).trim(), '', 'icon only');
    await l.context.close();
    const t = await open({ width: 932, height: 430 });
    assert.equal(await t.page.locator('#rotate').isVisible(), true);
    await t.context.close();
  });

  await test('D10 no drop shadow on the reserve pieces, a light one on the held piece only', async () => {
    const { context, page } = await open({ width: 360, height: 640 });
    await load(page, NL);
    const sh = await page.evaluate(() => [...document.querySelectorAll('.rp')].map(e => getComputedStyle(e).boxShadow));
    assert.equal(sh.length, 30); assert.ok(sh.every(x => x === 'none'), 'reserve shadows: ' + [...new Set(sh)]);
    const i = (await st(page)).reserve[0], from = center(await pieceBox(page, i));
    await gesture(page, from, ang(60, 50), { probe: async () => {
      assert.notEqual(await page.evaluate(() => getComputedStyle(document.querySelector('.ghost')).boxShadow), 'none');
    } });
    await page.evaluate(() => window.__game.place(window.__game.state().reserve[0]));
    assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector('.pc.placed')).boxShadow), 'none');
    await context.close();
  });

  await test('layout: home, every cut, finished level and sheet fit 320x568, 360x640 and 430x932', async () => {
    for (const vp of VIEWPORTS) {
      const t = vp.width + 'x' + vp.height;
      const { context, page } = await open(vp);
      checkFit(await measure(page), t + ' home');
      for (const n of [1, 13, 25, 41, 55, 69, 83, 96, 108]) {
        await load(page, n);
        const m = await measure(page);
        checkFit(m, `${t} level ${n}`);
        assert.ok(m.rps.length > 0);
      }
      await load(page, NL);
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

  await test('layout: every one of the 108 levels at 320x568 has a board in the screen and reserve pieces of 44 px or more', async () => {
    const { context, page } = await open({ width: 320, height: 568 });
    for (let n = 1; n <= NL; n++) { await load(page, n); checkFit(await measure(page), 'level ' + n); }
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

  // ------------------------------------------------------------ R22: durable history, migration
  // A fake host: window.MJ_CONFIG.storage kept in memory; `mode` decides how it answers.
  async function openHost(init, vp = { width: 360, height: 640 }) {
    const context = await browser.newContext({ ...MOBILE, viewport: vp });
    await context.addInitScript(([i, key]) => {
      window.__msgs = [];
      window.addEventListener('message', e => { if (e.data && e.data.source === 'mini-jeu') window.__msgs.push(e.data); });
      if (i.local !== undefined && !localStorage.getItem('__seeded')) { localStorage.setItem('__seeded', '1'); localStorage.setItem(key, i.local); }
      if (i.noHost) return;
      const h = window.__host = { db: i.db === undefined ? null : i.db, saves: [], loads: 0, mode: i.mode || 'ok' };
      window.MJ_CONFIG = { storage: {
        load() { h.loads++; if (h.mode === 'never') return new Promise(() => {}); if (h.mode === 'reject') return Promise.reject(new Error('host down')); if (h.mode === 'throw') throw new Error('host broken'); return Promise.resolve(h.db); },
        save(j) { h.saves.push([Date.now(), j]); h.db = j; if (h.mode === 'throw' || h.mode === 'saveerr') throw new Error('host broken'); if (h.mode === 'reject') return Promise.reject(new Error('host down')); }
      } };
    }, [init, KEY]);
    const page = await context.newPage();
    page.on('console', m => { if (m.type() === 'error') problems.push('console.error: ' + m.text()); });
    page.on('pageerror', e => problems.push('pageerror: ' + e.message));
    page.on('request', r => { if (r.url() !== ORIGIN + '/') problems.push('request: ' + r.url()); });
    const t0 = Date.now();
    await page.goto(ORIGIN + '/');
    await page.waitForFunction(() => !!window.__game);
    return { context, page, t0 };
  }
  const started = page => page.waitForFunction(() => document.getElementById('wait').hidden && !document.getElementById('home').hidden || !document.getElementById('play').hidden, null, { timeout: 8000 });
  const saveJson = o => JSON.stringify(Object.assign({ v: 1, lv: NL, rev: 1, done: [], cur: null, pr: {}, scr: 'home', sound: false }, o));
  const hostDb = page => page.evaluate(() => window.__host.db);
  const localDb = page => page.evaluate(k => localStorage.getItem(k), KEY);

  await test('R22 the progress is found again from the host alone (localStorage cleared), and written to both', async () => {
    const A = await openHost({});
    await started(A.page);
    assert.ok(Date.now() - A.t0 < 2500, 'a host that answers does not delay the start');
    await A.page.locator('#bPlay').tap();
    await A.page.evaluate(() => window.__game.state().reserve.forEach(i => window.__game.place(i)));
    await A.page.waitForTimeout(1300);
    const json = await hostDb(A.page);
    assert.equal(JSON.parse(json).v, 1);
    assert.deepEqual(JSON.parse(json).done, [1]);
    assert.equal(await localDb(A.page), json, 'the same save is in localStorage');
    await A.context.close();
    const B = await openHost({ db: json });                      // another browser: empty localStorage
    await started(B.page);
    const s = await st(B.page);
    assert.deepEqual([s.screen, s.done], ['home', [1]]);
    assert.equal(await B.page.locator('.cell.done').count(), 1);
    assert.deepEqual(JSON.parse(await localDb(B.page)).done, [1], 'written back to localStorage');
    await B.context.close();
  });

  await test('R22 a host that never answers: waiting screen, then the game starts after 3 s on localStorage', async () => {
    const local = saveJson({ rev: 4, done: [1, 2] });
    const { context, page, t0 } = await openHost({ mode: 'never', local });
    await page.waitForTimeout(1200);
    assert.equal(await page.evaluate(() => document.getElementById('wait').hidden), false, 'a discreet waiting screen');
    assert.equal(await page.evaluate(() => window.__host.saves.length), 0, 'nothing written while waiting');
    await started(page);
    const dt = Date.now() - t0;
    assert.ok(dt >= 2800 && dt < 5500, 'started after about 3 s: ' + dt);
    assert.deepEqual((await st(page)).done, [1, 2]);
    await page.locator('#bPlay').tap();
    assert.equal((await st(page)).level, 3);
    await context.close();
  });

  await test('R22 a host that rejects or throws: the game starts at once and keeps working', async () => {
    for (const mode of ['reject', 'throw', 'saveerr']) {
      const { context, page, t0 } = await openHost({ mode, local: saveJson({ rev: 2, done: [1] }) });
      await started(page);
      assert.ok(Date.now() - t0 < 2500, mode + ' does not wait');
      assert.deepEqual((await st(page)).done, [1]);
      await page.locator('#bPlay').tap();
      await page.evaluate(() => window.__game.state().reserve.forEach(i => window.__game.place(i)));
      await page.waitForTimeout(1200);
      const s = await st(page);
      assert.deepEqual([s.complete, s.done], [true, [1, 2]]);
      assert.deepEqual(JSON.parse(await localDb(page)).done, [1, 2]);
      await context.close();
    }
  });

  await test('R22 a corrupted host save is ignored', async () => {
    for (const db of ['{nope', 'null', '[]', '"x"', '{"v":2,"lv":108,"done":[5]}', '{"v":1,"lv":108,"rev":99,"done":"x","pr":7,"cur":"?"}', '', 42]) {
      const { context, page } = await openHost({ db, local: saveJson({ rev: 2, done: [1, 2] }) });
      await started(page);
      const s = await st(page);
      assert.deepEqual([s.screen, s.done], ['home', [1, 2]], 'host save ' + JSON.stringify(db));
      await context.close();
    }
  });

  await test('R22 the most advanced of the two saves wins, and the other store is brought up to date', async () => {
    const lo = saveJson({ rev: 3, done: [1] }), hi = saveJson({ rev: 9, done: [1, 2, 3] });
    let r = await openHost({ db: lo, local: hi });
    await started(r.page);
    assert.deepEqual((await st(r.page)).done, [1, 2, 3], 'local is ahead');
    await r.page.waitForTimeout(200);
    assert.deepEqual(JSON.parse(await hostDb(r.page)).done, [1, 2, 3], 'the host receives it');
    await r.context.close();
    r = await openHost({ db: hi, local: lo });
    await started(r.page);
    assert.deepEqual((await st(r.page)).done, [1, 2, 3], 'host is ahead');
    assert.deepEqual(JSON.parse(await localDb(r.page)).done, [1, 2, 3], 'localStorage receives it');
    await r.context.close();
    r = await openHost({ db: saveJson({ rev: 5, done: [1] }), local: saveJson({ rev: 5, done: [1, 2] }) });
    await started(r.page);
    assert.deepEqual((await st(r.page)).done, [1, 2], 'same revision: more finished levels');
    await r.context.close();
  });

  await test('R22 host writes: at most one per second, the last state always arrives, pagehide sends at once', async () => {
    const { context, page } = await openHost({});
    await started(page);
    await page.waitForTimeout(100);
    await page.locator('#bPlay').tap();
    await page.evaluate(() => window.__host.saves.length = 0);
    await page.evaluate(() => { const r = window.__game.state().reserve; for (let k = 0; k < 3; k++) window.__game.place(r[k]); });
    const early = await page.evaluate(() => window.__host.saves.length);
    assert.ok(early <= 1, 'a burst makes at most one immediate write: ' + early);
    await page.waitForTimeout(1300);
    let h = await page.evaluate(() => window.__host.saves.map(x => x[0]));
    assert.ok(h.length <= 2, 'burst coalesced: ' + h.length);
    for (let k = 1; k < h.length; k++) assert.ok(h[k] - h[k - 1] >= 950, 'one write per second at most');
    assert.equal(JSON.parse(await hostDb(page)).pr['1'].placed.length, 3, 'the host holds the last state');
    // pagehide: immediate
    await page.evaluate(() => { window.__game.place(window.__game.state().reserve[0]); });
    const before = await page.evaluate(() => window.__host.saves.length);
    await page.evaluate(() => window.dispatchEvent(new Event('pagehide')));
    assert.equal(await hostDb(page), await localDb(page), 'pagehide flushed the last state');
    assert.ok(await page.evaluate(() => window.__host.saves.length) >= before);
    await context.close();
  });

  await test('R22 no host object: save messages go out, restore messages are accepted (and only valid ones)', async () => {
    const { context, page } = await openHost({ noHost: true });
    await started(page);
    await page.locator('#bPlay').tap();
    await page.evaluate(() => window.__game.place(window.__game.state().reserve[0]));
    const m = (await rawMsgs(page)).filter(x => x.event === 'save');
    assert.ok(m.length >= 2, 'a save message per save');
    assert.equal(m[0].game, 'puzzle-animaux'); assert.equal(typeof m[0].data, 'string');
    assert.deepEqual(JSON.parse(m[m.length - 1].data).pr['1'].placed.length, 1);
    await page.locator('#bHome').tap();
    const post = d => page.evaluate(d => window.postMessage(d, '*'), d);
    const good = saveJson({ rev: 50, done: [1, 2, 3, 4] });
    for (const bad of [{ target: 'mini-jeu', game: 'autre', event: 'restore', data: good }, { target: 'host', game: 'puzzle-animaux', event: 'restore', data: good },
      { game: 'puzzle-animaux', event: 'restore', data: good }, { target: 'mini-jeu', game: 'puzzle-animaux', event: 'save', data: good },
      { target: 'mini-jeu', game: 'puzzle-animaux', event: 'restore', data: '{nope' }, { target: 'mini-jeu', game: 'puzzle-animaux', event: 'restore', data: 12 }, 'restore', null]) {
      await post(bad); await page.waitForTimeout(40);
      assert.deepEqual((await st(page)).done, [], 'ignored: ' + JSON.stringify(bad));
    }
    await post({ target: 'mini-jeu', game: 'puzzle-animaux', event: 'restore', data: good });
    await page.waitForTimeout(80);
    assert.deepEqual((await st(page)).done, [1, 2, 3, 4]);
    assert.equal(await page.locator('.cell.done').count(), 4);
    assert.deepEqual(JSON.parse(await localDb(page)).done, [1, 2, 3, 4]);
    await context.close();
  });

  await test('R22 a restore message that arrives during the wait is used', async () => {
    const { context, page } = await openHost({ mode: 'never' });
    await page.waitForTimeout(400);
    await page.evaluate(d => window.postMessage(d, '*'), { target: 'mini-jeu', game: 'puzzle-animaux', event: 'restore', data: saveJson({ rev: 7, done: [1, 2] }) });
    await started(page);
    assert.deepEqual((await st(page)).done, [1, 2]);
    await context.close();
  });

  await test('R22 a first-release save (60 levels) is migrated by animal and cut, not by level number', async () => {
    const old = JSON.stringify({ v: 1, done: [1, 2, 20, 21, 41, 60], cur: { n: 5, placed: [0] }, pr: { 5: { placed: [0], used: [0] } }, scr: 'play', sound: true });
    const want = [1, 2, 20, 37, 73, 92];
    const { context, page } = await openHost({ noHost: true, local: old });
    await started(page);
    let s = await st(page);
    assert.deepEqual(s.done, want);
    assert.deepEqual([s.screen, s.sound, s.cur, s.progress], ['home', true, null, {}]);
    const lvl = await page.evaluate(() => window.__game.levels);
    assert.deepEqual(want.map(n => lvl[n - 1].name), ['Le requin', 'La tortue', 'Le coq', 'Le requin', 'Le requin', 'Le coq'], 'same animal as before');
    const w = JSON.parse(await localDb(page));
    assert.equal(w.lv, NL); assert.deepEqual(w.done, want);
    await reload(page);
    assert.deepEqual((await st(page)).done, want, 'not converted twice');
    await page.locator('.cell[data-a="0"]').tap();
    assert.equal(await page.locator('.tier:not([disabled])').count(), 3, 'the 3 cuts of the shark are open');
    await context.close();
    // the host gets the converted save too
    const h = await openHost({ local: old });
    await started(h.page);
    await h.page.waitForTimeout(300);
    assert.deepEqual(JSON.parse(await hostDb(h.page)).done, want);
    await h.context.close();
  });

  await test('no console error, no page error, no network request in the whole run', async () => {
    assert.deepEqual(problems, []);
  });

  await browser.close(); server.close();
  const failed = results.filter(r => !r).length;
  console.log(`\n${results.length - failed}/${results.length} tests passed`);
  process.exit(failed ? 1 : 0);
})();
