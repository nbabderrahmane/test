'use strict';
/*
 * Mobile acceptance tests for games/compte-rond (plain node + playwright + node:assert).
 * Run with: node tests/compte-rond.spec.js     (SHOTS=<dir> also writes screenshots)
 * Levels and reference solutions live in tools/compte-rond/ (the game never embeds the solutions).
 * The minimal number of operations is recomputed here by an independent exhaustive search.
 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

const FILE = process.env.GAME_FILE || path.join(__dirname, '..', 'games', 'compte-rond', 'index.html');
const URL = pathToFileURL(FILE).href;
const KEY = 'mj:compte-rond:v1';
const GAME = 'compte-rond';
const NAME = 'Chiffrons';
const SHOTS = process.env.SHOTS || '';
const MOBILE = { hasTouch: true, isMobile: true, deviceScaleFactor: 2 };
const LV = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'tools', 'compte-rond', 'levels.json'), 'utf8')).levels;
const SOL = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'tools', 'compte-rond', 'solutions.json'), 'utf8')).levels;
const OPI = { '+': 0, '-': 1, 'x': 2, '/': 3 };
const VIEWPORTS = [[320, 568], [360, 640], [430, 932]];
const N = LV.length;
// The first 20 levels, frozen: [numbers, target, par]. They must never change (saved progress refers to them).
const FROZEN20 = [
  [[1,3,4,5,8,9],16,2],
  [[1,2,5,6,7,9],21,2],
  [[4,5,6,7,8,9],21,2],
  [[1,2,5,7,8,9],29,3],
  [[1,2,3,4,7,8],20,2],
  [[3,4,5,7,8,9],54,3],
  [[1,2,3,9,10,12],71,3],
  [[1,3,4,8,9,12],78,3],
  [[1,2,3,4,8,20],107,4],
  [[1,2,3,5,10,20],74,3],
  [[1,5,6,8,9,45],137,4],
  [[2,4,6,8,10,45],191,4],
  [[1,2,3,8,30,40],178,3],
  [[3,7,9,10,12,15],212,4],
  [[1,5,6,9,10,60],218,5],
  [[1,3,4,9,12,18],314,4],
  [[4,6,8,10,20,60],341,5],
  [[4,6,9,15,36,60],247,4],
  [[1,3,4,5,40,60],434,5],
  [[1,4,5,18,20,60],508,5]
];
// what must stay the same when only the write counter moves: progress and games in progress
const prog = raw => { const o = JSON.parse(raw); return JSON.stringify({ max: o.max, stars: o.stars, cur: o.cur, chalGame: o.chalGame || null }); };

let browser;
const problems = [];   // console errors, page errors, unexpected requests (all pages)
const results = [];
const allowedUrls = new Set([URL]);

// Opens the game. opts.rawSave seeds localStorage once (a reload keeps what the game stored);
// opts.config sets window.MJ_CONFIG; opts.hash opens a link; opts.share captures navigator.share calls;
// opts.noStorage makes localStorage throw. Messages to the host are collected in window.__msgs.
async function open(viewport = { width: 360, height: 640 }, opts = {}) {
  const context = opts.context || await browser.newContext({ ...MOBILE, viewport });
  if (!opts.context) {
    await context.addInitScript(({ raw, key, config, share, noStorage, host }) => {
      window.__msgs = []; window.__shared = [];
      if (host) {   // an in-memory fake of the host store: MJ_CONFIG.storage = { load, save }
        window.__host = { data: host.data === undefined ? null : host.data, saves: [], times: [] };
        const H = window.__host, t0 = performance.now();
        window.MJ_CONFIG = Object.assign(window.MJ_CONFIG || {}, { storage: {
          load() {
            if (host.mode === 'mute') return new Promise(() => {});
            if (host.mode === 'reject') return Promise.reject(new Error('down'));
            if (host.mode === 'throw') throw new Error('boom');
            if (host.delay) return new Promise(r => setTimeout(() => r(H.data), host.delay));
            return Promise.resolve(H.data);
          },
          save(str) {
            H.saves.push(str); H.times.push(performance.now() - t0);
            if (host.saveMode === 'throw') throw new Error('save boom');
            if (host.saveMode === 'reject') return Promise.reject(new Error('save down'));
            H.data = str;
          },
        } });
      }
      window.addEventListener('message', e => { if (e.data && e.data.source === 'mini-jeu') window.__msgs.push(e.data); });
      if (noStorage) {
        Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('blocked', 'SecurityError'); } });
      } else {
        // the starting save is written only on the very first navigation of the tab (flag in sessionStorage), never after a reload
        try {
          if (raw !== null && !sessionStorage.getItem('__seeded')) {
            sessionStorage.setItem('__seeded', '1');
            if (!localStorage.getItem(key)) localStorage.setItem(key, raw);
          }
        } catch (e) { /* ignore */ }
      }
      if (config) window.MJ_CONFIG = Object.assign(config, window.MJ_CONFIG || {});
      if (share) navigator.share = d => { window.__shared.push(d.text); return Promise.resolve(); };
    }, { raw: opts.rawSave === undefined ? null : opts.rawSave, key: KEY, config: opts.config || null, share: !!opts.share, noStorage: !!opts.noStorage, host: opts.host || null });
  }
  const page = await context.newPage();
  page.on('console', m => { if (m.type() === 'error') problems.push('console.error: ' + m.text()); });
  page.on('pageerror', e => problems.push('pageerror: ' + e.message));
  page.on('request', r => { if (!allowedUrls.has(r.url().split('#')[0]) && !r.url().startsWith('data:')) problems.push('request: ' + r.url()); });
  await page.goto((opts.url || URL) + (opts.hash || ''));
  await page.waitForFunction(() => !!window.__game);
  if (!opts.host) await page.waitForFunction(() => window.__game.state().screen !== 'wait');
  return { context, page };
}
// a short pause lets the storage settle before a reload (Chromium on file:// can lag)
const reload = async page => { await page.waitForTimeout(150); await page.reload(); };
const state = page => page.evaluate(() => window.__game.state());
const msgs = page => page.evaluate(() => new Promise(r => setTimeout(() => r(window.__msgs), 60)));
const events = async (page, name) => (await msgs(page)).filter(m => m.event === name);
const stored = page => page.evaluate(k => localStorage.getItem(k), KEY);
const text = (page, sel) => page.locator(sel).innerText();
const winVisible = page => page.waitForSelector('#win:not([hidden])', { timeout: 4000 });

// Real taps. Tiles move around (empty slots go last), so their centre is read just before each tap.
async function tapAt(page, x, y) { await page.touchscreen.tap(x, y); }
async function tapSel(page, sel) {
  const b = await page.locator(sel).boundingBox();
  assert.ok(b, 'not visible: ' + sel);
  await tapAt(page, b.x + b.width / 2, b.y + b.height / 2);
}
async function tapValue(page, v, skipSlot = -1) {
  const c = await page.evaluate(([val, skip]) => {
    const t = [...document.querySelectorAll('#tiles .tile')].find(e => e.dataset.value === String(val) && +e.dataset.slot !== skip);
    if (!t) return null;
    const r = t.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2, slot: +t.dataset.slot };
  }, [v, skipSlot]);
  assert.ok(c, 'no tile with value ' + v);
  await tapAt(page, c.x, c.y);
  return c.slot;
}
// the level list scrolls in its own zone: bring the cell into view, then tap it for real
async function tapCell(page, n) {
  await page.evaluate(k => { const g = document.getElementById('grid'), c = g.querySelector('[data-level="' + k + '"]'); g.scrollTop = Math.max(0, c.offsetTop - g.offsetTop - 120); }, n);
  await tapSel(page, `#grid .cell[data-level="${n}"]`);
}
const tapOp = (page, op) => tapSel(page, `#ops [data-op="${OPI[op]}"]`);
async function tapStep(page, [a, op, b]) {
  const slot = await tapValue(page, a);
  await tapOp(page, op);
  await tapValue(page, b, slot);
}
async function playSteps(page, steps) { for (const s of steps) await tapStep(page, s); }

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

// ---- independent model of the rules (the test does not use tools/compte-rond/solver.js) ----
function results2(a, b) {   // every legal result of combining a and b, with the operation used
  const r = [[a + b, '+'], [a * b, 'x']];
  if (a !== b) r.push([Math.abs(a - b), '-']);
  const hi = Math.max(a, b), lo = Math.min(a, b);
  if (hi % lo === 0) r.push([hi / lo, '/']);
  return r;
}
// Minimal number of operations to obtain `target` (exhaustive, layer by layer, memoised); Infinity if > maxOps.
function minOps(nums, target, maxOps) {
  if (nums.includes(target)) return 0;
  let layer = [nums.slice().sort((x, y) => x - y)];
  for (let d = 1; d <= maxOps; d++) {
    const seen = new Set(), next = [];
    for (const s of layer) {
      for (let i = 0; i < s.length; i++) for (let j = i + 1; j < s.length; j++) {
        const rest = s.filter((_, k) => k !== i && k !== j);
        for (const [r] of results2(s[i], s[j])) {
          if (r === target) return d;
          const n = rest.concat([r]).sort((x, y) => x - y), k = n.join(',');
          if (!seen.has(k)) { seen.add(k); next.push(n); }
        }
      }
    }
    layer = next;
  }
  return Infinity;
}
// Checks a reference solution step by step on the start numbers.
function checkSolution(nums, target, steps) {
  const pool = nums.slice();
  for (const [a, op, b, r] of steps) {
    const ia = pool.indexOf(a); assert.ok(ia >= 0, `${a} not available`); pool.splice(ia, 1);
    const ib = pool.indexOf(b); assert.ok(ib >= 0, `${b} not available`); pool.splice(ib, 1);
    let v;
    if (op === '+') v = a + b; else if (op === 'x') v = a * b;
    else if (op === '-') { v = a - b; assert.ok(v > 0, `${a}-${b} not positive`); }
    else { assert.ok(b !== 0 && a % b === 0, `${a}/${b} not exact`); v = a / b; }
    assert.equal(v, r, `wrong result in ${a}${op}${b}`);
    pool.push(v);
  }
  assert.ok(pool.includes(target), 'target not reached');
}
// DFS finding a path of exactly `len` operations (steps as [a, op, b]) whose last state satisfies goal(values).
function findPath(nums, len, goal, limit = 3e6, stop = null) {
  let visits = 0;
  function dfs(s, left, path) {
    if (++visits > limit) return null;
    if (left === 0) return goal(s) ? path : null;
    for (let i = 0; i < s.length; i++) for (let j = i + 1; j < s.length; j++) {
      const rest = s.filter((_, k) => k !== i && k !== j);
      const hi = Math.max(s[i], s[j]), lo = Math.min(s[i], s[j]);
      for (const [r, op] of results2(s[i], s[j])) {
        if (stop !== null && r === stop && left > 1) continue;   // the game would end before the last step
        const p = dfs(rest.concat([r]), left - 1, path.concat([[op === '-' || op === '/' ? hi : s[i], op, op === '-' || op === '/' ? lo : s[j]]]));
        if (p) return p;
      }
    }
    return null;
  }
  return dfs(nums.slice(), len, []);
}

// ---- layout helpers ------------------------------------------------------------------
const measure = page => page.evaluate(() => {
  const de = document.documentElement, b = document.body;
  window.scrollTo(50, 50);
  const vis = el => { const q = el.getBoundingClientRect(); return q.width > 0 && q.height > 0 && getComputedStyle(el).visibility !== 'hidden' && !el.closest('[hidden]'); };
  const box = el => { const q = el.getBoundingClientRect(); return { l: q.left, t: q.top, r: q.right, b: q.bottom, w: el.offsetWidth || q.width, h: el.offsetHeight || q.height,   // size without transforms (a tile may be mid-animation)
    id: el.id || el.className || el.tagName }; };
  const inOverlay = el => !!el.closest('#win');
  const winOpen = !document.getElementById('win').hidden;
  const homeOpen = !document.getElementById('home').hidden, lvOpen = !document.getElementById('levels').hidden;
  const root = lvOpen ? '#levels' : homeOpen ? '#home' : winOpen ? '#win' : '#app';
  const gr = document.getElementById('grid').getBoundingClientRect();
  const inGrid = el => { const q = el.getBoundingClientRect(); return q.top >= gr.top - 0.5 && q.bottom <= gr.bottom + 0.5; };
  // list cells scroll inside their own zone: only the ones fully shown count as "on screen" (all of them are checked for size below)
  const scope = [...document.querySelectorAll(root + ' button')].filter(vis).filter(el => !el.classList.contains('cell') || inGrid(el));
  const cells = !lvOpen ? [] : [...document.querySelectorAll('#grid .cell')].map(el => { const q = el.getBoundingClientRect(); return { w: q.width, h: q.height }; });
  const g = document.getElementById('grid');
  const hist = document.getElementById('hist'), msg = document.getElementById('msg');
  const tiles = [...document.querySelectorAll('#tiles .tile')].filter(vis);
  return {
    iw: window.innerWidth, ih: window.innerHeight,
    sw: Math.max(de.scrollWidth, b.scrollWidth), sh: Math.max(de.scrollHeight, b.scrollHeight),
    sx: window.scrollX, sy: window.scrollY,
    vv: window.visualViewport ? window.visualViewport.scale : 1,
    targets: scope.map(box),
    texts: [...document.querySelectorAll(root + ' .gc, ' + root + ' .ring, ' + root + ' #chal, ' + root + ' .card, ' + root + ' h1, ' + root + ' .sub')].filter(vis).map(box),
    histClipped: vis(hist) && (hist.scrollHeight > hist.clientHeight + 1 || [...hist.querySelectorAll('li')].some(li => li.scrollWidth > li.clientWidth + 1)),
    histInfo: vis(hist) ? [hist.scrollHeight, hist.clientHeight, ...[...hist.querySelectorAll('li')].map(li => li.className + ':' + li.scrollWidth + '/' + li.clientWidth + ' ' + li.textContent)].join(' | ') : '',
    btnOverflow: scope.filter(b => !b.classList.contains('cell') && [...b.children].some(c => { const r = c.getBoundingClientRect(), q = b.getBoundingClientRect(); return r.right > q.right - 3 || r.left < q.left + 3; })).map(b => b.id || b.className),
    msgClipped: vis(msg) && (msg.scrollHeight > msg.clientHeight + 1 || msg.scrollWidth > msg.clientWidth + 1),
    tileClipped: tiles.filter(t => t.scrollWidth > t.clientWidth + 1).map(t => t.textContent),
    root, winOpen, cells, gridScroll: lvOpen ? { sh: g.scrollHeight, ch: g.clientHeight, oy: getComputedStyle(g).overflowY } : null,
  };
});
function checkFit(m, tag) {
  assert.ok(m.sw <= m.iw, `${tag}: horizontal scroll (${m.sw} > ${m.iw})`);
  assert.ok(m.sh <= m.ih, `${tag}: vertical scroll (${m.sh} > ${m.ih})`);
  assert.equal(m.sx, 0, tag + ': scrolled x'); assert.equal(m.sy, 0, tag + ': scrolled y');
  assert.equal(m.vv, 1, tag + ': zoomed');
  assert.ok(m.targets.length > 0, tag + ': no button found');
  for (const c of m.cells) assert.ok(c.w >= 44 && c.h >= 44, `${tag}: level cell too small ${Math.round(c.w)}x${Math.round(c.h)}`);
  for (const t of m.targets) {
    assert.ok(t.w >= 44 && t.h >= 44, `${tag}: target too small ${t.id} ${Math.round(t.w)}x${Math.round(t.h)}`);
    assert.ok(t.l >= -0.5 && t.r <= m.iw + 0.5 && t.t >= -0.5 && t.b <= m.ih + 0.5, `${tag}: target outside the screen ${t.id}`);
  }
  for (const t of m.texts) assert.ok(t.l >= -0.5 && t.r <= m.iw + 0.5 && t.t >= -0.5 && t.b <= m.ih + 0.5, `${tag}: block outside the screen ${t.id}`);
  assert.ok(!m.histClipped, tag + ': history is clipped ' + m.histInfo);
  assert.ok(!m.msgClipped, tag + ': message is clipped');
  assert.deepEqual(m.btnOverflow, [], tag + ': a button label touches or crosses its border');
  assert.deepEqual(m.tileClipped, [], tag + ': tile text is clipped');
}
const seedSave = (stars, o = {}) => JSON.stringify(Object.assign({ rev: 1, max: Math.min(N, stars.filter(x => x > 0).length + 1), stars: stars.concat(new Array(N - stars.length).fill(0)), cur: {} }, o));
const allStars = n => JSON.stringify({ rev: 1, max: N, stars: new Array(N).fill(n), cur: {} });

(async () => {
  browser = await chromium.launch();
  const t0 = Date.now();
  console.log('compte-rond: acceptance tests');

  // ---------------------------------------------------------------- the levels themselves
  await test('levels: 50 fixed levels, the first 20 unchanged, minimal operations recomputed independently, reference solutions valid', async () => {
    assert.equal(LV.length, 50); assert.equal(SOL.length, 50);
    FROZEN20.forEach(([nums, t, p], i) => { assert.deepEqual(LV[i].numbers, nums, 'level ' + (i + 1) + ' numbers changed'); assert.equal(LV[i].target, t, 'level ' + (i + 1) + ' target changed'); assert.equal(LV[i].par, p, 'level ' + (i + 1) + ' par changed'); });
    assert.equal(new Set(LV.map(L => L.numbers.join(',') + '>' + L.target)).size, 50, 'no duplicate level');
    LV.forEach((L, i) => {
      const tag = 'level ' + (i + 1);
      assert.equal(L.numbers.length, 6, tag);
      assert.ok(L.numbers.every(n => Number.isInteger(n) && n >= 1 && n <= 90), tag + ': number range');
      assert.ok(Number.isInteger(L.target) && L.target >= 2 && L.target <= 900, tag + ': target range (3 digits at most: doable on paper)');
      assert.ok(L.numbers.every(n => Math.abs(n - L.target) > 5), tag + ': a start number is already within 5 of the target');
      const min = minOps(L.numbers, L.target, L.par);
      assert.equal(min, L.par, `${tag}: independent minimum ${min} != par ${L.par}`);   // nothing shorter, and par reachable
      assert.equal(SOL[i].length, L.par, tag + ': reference solution length');
      checkSolution(L.numbers, L.target, SOL[i]);
    });
  });

  await test('levels: difficulty grows (operations, size of numbers, fewer solutions), easy start with additions', async () => {
    const avg = (a, f) => a.reduce((s, x) => s + f(x), 0) / a.length;
    const blocks = [LV.slice(0, 5), LV.slice(5, 10), LV.slice(10, 15), LV.slice(15, 20)];
    const par = blocks.map(b => avg(b, L => L.par)), big = blocks.map(b => avg(b, L => Math.max(...L.numbers))), tgt = blocks.map(b => avg(b, L => L.target));
    const sol = blocks.map(b => avg(b, L => L.solutions));
    for (let i = 1; i < 4; i++) {
      assert.ok(par[i] > par[i - 1], 'average operations rise: ' + par);
      assert.ok(big[i] >= big[i - 1], 'largest numbers do not shrink: ' + big);
      assert.ok(tgt[i] > tgt[i - 1], 'targets rise: ' + tgt);
      assert.ok(sol[i] < sol[i - 1], 'number of solutions falls: ' + sol);
    }
    assert.equal(Math.min(...LV.map(L => L.par)), 2); assert.equal(Math.max(...LV.map(L => L.par)), 5);
    assert.ok(LV.slice(0, 2).every(L => L.par === 2), 'levels 1-2 need two operations');
    // levels 21-50: three blocks of ten, still rising (length, numbers, target), never below 4 operations
    const b2 = [LV.slice(20, 30), LV.slice(30, 40), LV.slice(40, 50)];
    const par2 = b2.map(b => avg(b, L => L.par)), big2 = b2.map(b => avg(b, L => Math.max(...L.numbers))), tgt2 = b2.map(b => avg(b, L => L.target));
    for (let i = 1; i < 3; i++) {
      assert.ok(par2[i] > par2[i - 1], 'levels 21-50: average operations rise: ' + par2);
      assert.ok(big2[i] >= big2[i - 1], 'levels 21-50: largest numbers do not shrink: ' + big2);
      assert.ok(tgt2[i] > tgt2[i - 1], 'levels 21-50: targets rise: ' + tgt2);
    }
    assert.ok(par2[0] > par[3] - 0.7 && tgt2[0] >= tgt[3] * 0.6, 'no wall between level 20 and 21');
    assert.ok(LV.slice(20).every(L => L.par >= 4), 'levels 21-50 need at least 4 operations');
    for (let i = 0; i < 4; i++) {
      assert.ok(LV[i].numbers.every(n => n <= 9) && LV[i].target <= 36, 'level ' + (i + 1) + ': small numbers');
      assert.ok(SOL[i].every(s => s[1] === '+'), 'level ' + (i + 1) + ': solved by additions');
    }
    assert.ok(LV.some((L, i) => i > 0 && L.par < LV[i - 1].par), 'breathing levels exist');
  });

  // ---------------------------------------------------------------- full run with real taps
  await test('50 levels won from the home screen (real taps on the first 8, the hook after), three stars each, stars saved, next levels unlock', async () => {
    const { context, page } = await open();
    const g = await page.evaluate(() => window.__game.levels);
    assert.equal(g.length, 50);
    g.forEach((l, i) => { assert.deepEqual(l.numbers, LV[i].numbers); assert.equal(l.target, LV[i].target); assert.equal(l.par, LV[i].par); });
    assert.equal((await state(page)).screen, 'home');
    assert.equal(await text(page, '#bGo'), 'Continuer · Niveau 1');
    await shot(page, 'home');
    await tapSel(page, '#bGo');                      // one tap from the home screen to play
    for (let n = 1; n <= 50; n++) {
      if (n > 8) await page.evaluate(k => window.__game.loadLevel(k), n);   // the next levels: straight through the hook (the result card is covered above)
      let s = await state(page);
      assert.equal(s.screen, 'game'); assert.equal(s.level, n); assert.equal(s.target, LV[n - 1].target);
      assert.deepEqual(s.numbers, LV[n - 1].numbers);
      if (n <= 8) await playSteps(page, SOL[n - 1]);
      else for (const [a, op, b] of SOL[n - 1]) {   // same rules through the hook: a free tile slot holding each value
        const ok = await page.evaluate(([x, o, y, oi]) => { const v = window.__game.state().numbers, i = v.indexOf(x), j = v.indexOf(y, x === y ? i + 1 : 0); return i >= 0 && j >= 0 && window.__game.apply(i, oi, j); }, [a, op, b, OPI[op]]);
        assert.ok(ok, `level ${n}: ${a} ${op} ${b} refused`);
      }
      if (n <= 8) await winVisible(page);
      s = await state(page);
      assert.ok(s.won, 'level ' + n + ' won');
      assert.equal(s.max, Math.min(50, n + 1), 'level ' + (n + 1) + ' unlocked'); assert.equal(s.stars, 3, 'level ' + n + ' stars'); assert.equal(s.ops, LV[n - 1].par);
      assert.ok(s.numbers.includes(s.target));
      if (n === 1) await shot(page, 'result');
      if (n <= 8) { assert.equal(await text(page, "#bNext"), "Suivant"); await tapSel(page, '#bNext'); }
    }
    await winVisible(page);
    assert.equal(await text(page, '#bNext'), 'Niveaux');
    await tapSel(page, '#bNext');
    let s = await state(page);
    assert.equal(s.screen, 'levels'); assert.equal(s.total, 150);
    assert.equal(await text(page, '#gTotal'), '150/150');
    const save = JSON.parse(await stored(page));
    assert.deepEqual(save.stars, new Array(50).fill(3));
    await tapSel(page, '#bGBack');
    assert.match(await text(page, '#hStarsN'), /150 \/ 150/);
    await context.close();
  });

  // ---------------------------------------------------------------- rules: refused moves
  await test('forbidden moves are refused with a clear message (negative, zero, inexact division), board unchanged', async () => {
    const { context, page } = await open();
    await tapSel(page, '#bGo');
    const before = await state(page);   // level 1: 1 3 4 5 8 9
    await tapValue(page, 3); await tapOp(page, '-'); await tapValue(page, 9);
    assert.match(await text(page, '#msg'), /3 − 9 donnerait un nombre négatif/);
    let s = await state(page);
    assert.deepEqual(s.numbers, before.numbers); assert.equal(s.ops, 0); assert.deepEqual(s.selected, { a: -1, op: -1 });
    await tapValue(page, 8); await tapOp(page, '/'); await tapValue(page, 3);
    assert.match(await text(page, '#msg'), /8 ÷ 3 ne tombe pas juste/);
    s = await state(page); assert.deepEqual(s.numbers, before.numbers); assert.equal(s.ops, 0);
    await tapValue(page, 1); await tapOp(page, '/'); await tapValue(page, 9);
    assert.match(await text(page, '#msg'), /1 ÷ 9 ne tombe pas juste/);
    // equal values give zero: level 20 has two 25
    await page.evaluate(() => window.__game.loadLevel(1));
    await playSteps(page, [[3, '+', 1]]);   // two 4 on the table
    const slot = await tapValue(page, 4); await tapOp(page, '-'); await tapValue(page, 4, slot);
    assert.match(await text(page, '#msg'), /4 − 4 donnerait zéro/);
    assert.equal((await state(page)).ops, 1);
    // legal ones still work after refusals, and the result replaces the two numbers
    await page.evaluate(() => window.__game.loadLevel(1));
    await tapValue(page, 8); await tapOp(page, '/'); await tapValue(page, 4);
    // 8 / 4 = 2 replaces both numbers
    s = await state(page);
    assert.equal(s.ops, 1); assert.deepEqual(s.numbers.filter(v => v !== null).sort((a, b) => a - b), [1, 2, 3, 5, 9]);
    assert.equal(s.numbers.filter(v => v === null).length, 1);
    await context.close();
  });

  await test('selection: switch number, switch operation, deselect; "choose a number first" hint; undo is unlimited; restart', async () => {
    const { context, page } = await open();
    await tapSel(page, '#bGo');
    await tapOp(page, '+');
    assert.match(await text(page, '#msg'), /Choisis d’abord un nombre/);
    await tapValue(page, 1); assert.equal((await state(page)).selected.a >= 0, true);
    await tapValue(page, 3);   // switches the chosen number
    assert.match(await text(page, '#msg'), /^3 …/);
    await tapOp(page, '+'); assert.match(await text(page, '#msg'), /^3 \+ …/);
    await tapOp(page, 'x'); assert.match(await text(page, '#msg'), /^3 × …/);
    await tapOp(page, 'x'); assert.match(await text(page, '#msg'), /^3 …/);   // same operation again: deselected
    await tapValue(page, 3);   // same number again: deselected
    assert.deepEqual((await state(page)).selected, { a: -1, op: -1 });
    // two operations, then undo all
    await playSteps(page, [[3, '+', 1], [5, '+', 4]]);
    let s = await state(page); assert.equal(s.ops, 2);
    assert.equal(await text(page, '#mv'), '2');
    assert.equal((await page.locator('#hist li').count()), 2);
    await tapSel(page, '#bUndo'); s = await state(page); assert.equal(s.ops, 1);
    assert.equal((await page.locator('#hist li').count()), 1);
    await tapSel(page, '#bUndo'); s = await state(page);
    assert.equal(s.ops, 0); assert.deepEqual(s.numbers, LV[0].numbers);
    await tapSel(page, '#bUndo'); await tapSel(page, '#bUndo');   // nothing to undo: no error
    assert.equal((await state(page)).ops, 0);
    await playSteps(page, [[3, '+', 1], [5, '+', 4], [9, '+', 9]]);
    assert.equal((await state(page)).ops, 3);
    await tapSel(page, '#bReset');
    s = await state(page); assert.equal(s.ops, 0); assert.deepEqual(s.numbers, LV[0].numbers);
    await context.close();
  });

  // ---------------------------------------------------------------- stars and failure
  await test('stars: exact in more operations than the reference = 2 stars', async () => {
    const { context, page } = await open();
    await tapSel(page, '#bGo');
    const L = LV[0];
    const path2 = findPath(L.numbers, L.par + 1, s => s.includes(L.target), 3e6, L.target);
    assert.ok(path2, 'no longer exact path found');
    // the target must not appear before the last step (otherwise the game would end earlier)
    await playSteps(page, path2);
    await winVisible(page);
    const s = await state(page);
    assert.ok(s.won && s.stars === 2 && s.ops === L.par + 1, JSON.stringify(s));
    assert.match(await text(page, '#wRec'), /3 étoiles en 2 opérations ou moins/);
    assert.equal(JSON.parse(await stored(page)).stars[0], 2);
    // replaying and doing better keeps the best (3), a worse replay keeps it
    await tapSel(page, '#bAgain'); await playSteps(page, SOL[0]); await winVisible(page);
    assert.equal((await state(page)).stars, 3); assert.equal(JSON.parse(await stored(page)).stars[0], 3);
    await tapSel(page, '#bAgain'); await playSteps(page, path2); await winVisible(page);
    assert.equal((await state(page)).stars, 2); assert.equal(JSON.parse(await stored(page)).stars[0], 3);
    await context.close();
  });

  await test('stars: within 5 of the target, validated = 1 star; far away is refused; dead end handled; level unlocks', async () => {
    const { context, page } = await open();
    await tapSel(page, '#bGo');
    // dead end first: add everything up (level 1: 30), only one number left, far from the target
    await playSteps(page, [[9, '+', 8], [17, '+', 5], [22, '+', 4], [26, '+', 3], [29, '+', 1]]);
    let s = await state(page);
    assert.equal(s.ops, 5); assert.ok(s.stuck, 'stuck'); assert.ok(!s.won); assert.ok(!s.canValidate);
    assert.match(await text(page, '#msg'), /Plus qu’un nombre : annule un coup/);
    assert.ok(await page.locator('#bValid').isHidden());
    assert.ok(await page.locator('#win').isHidden());
    await tapSel(page, '#bUndo'); s = await state(page);
    assert.ok(!s.stuck && s.ops === 4);
    await tapSel(page, '#bReset');
    // approximate finish: level 3 (target 21), find a path ending within 1..5 (not exact, not before)
    await page.evaluate(() => window.__game.loadLevel(3));
    const L = LV[2];
    let path1 = null;
    for (let len = 1; len <= 3 && !path1; len++) path1 = findPath(L.numbers, len, s2 => !s2.includes(L.target) && s2.some(v => Math.abs(v - L.target) >= 1 && Math.abs(v - L.target) <= 5), 3e6, L.target);
    assert.ok(path1, 'no approximate path');
    await playSteps(page, path1.slice(0, -1));
    assert.ok(!(await state(page)).won);
    await playSteps(page, path1.slice(-1));
    s = await state(page);
    assert.ok(s.canValidate && !s.won, 'validate offered: ' + JSON.stringify(s));
    assert.match(await text(page, '#bValid'), /^Valider · à \d près$/);
    await shot(page, 'valider');
    await tapSel(page, '#bValid'); await winVisible(page);
    s = await state(page);
    assert.ok(s.won && s.stars === 1, JSON.stringify(s));
    assert.match(await text(page, '#wRec'), /À \d de la cible/);
    assert.equal(JSON.parse(await stored(page)).stars[2], 1);
    assert.equal(JSON.parse(await stored(page)).max, 4);
    assert.ok(await page.locator('#bChal').isHidden(), 'no challenge for an approximate finish');
    // the button is not offered when the board is far from the target
    await tapSel(page, '#bAgain');
    assert.ok(await page.locator('#bValid').isHidden());
    await playSteps(page, [[4, '+', 5]]);
    assert.ok(await page.locator('#bValid').isHidden());
    await context.close();
  });

  // ---------------------------------------------------------------- resume, corrupted saves, no storage
  await test('game in progress is resumed identically after a reload; progress kept; screens', async () => {
    const { context, page } = await open();
    await tapSel(page, '#bGo');
    await playSteps(page, SOL[0]); await winVisible(page); await tapSel(page, '#bNext');   // level 2 open
    await playSteps(page, SOL[1].slice(0, 1));
    const before = await state(page);
    assert.equal(before.level, 2); assert.equal(before.ops, 1);
    await reload(page); await page.waitForFunction(() => !!window.__game);
    let s = await state(page);
    assert.equal(s.screen, 'home');
    assert.equal(await text(page, '#bGo'), 'Continuer · Niveau 2');
    await tapSel(page, '#bGo');
    s = await state(page);
    assert.equal(s.level, 2); assert.deepEqual(s.numbers, before.numbers); assert.deepEqual(s.history, before.history); assert.equal(s.ops, 1);
    assert.equal((await page.locator('#hist li').count()), 1);
    assert.equal(s.total, 3);
    // the level can then be finished, and the save no longer holds a game in progress
    await playSteps(page, SOL[1].slice(1)); await winVisible(page);
    assert.deepEqual(JSON.parse(await stored(page)).cur, {});
    // a won level is not resumed in its won state
    await reload(page); await page.waitForFunction(() => !!window.__game);
    assert.equal(await text(page, '#bGo'), 'Continuer · Niveau 3');
    // level grid: locked levels cannot be opened
    await tapSel(page, '#bLevels');
    assert.equal((await state(page)).screen, 'levels');
    assert.equal(await page.locator('#grid .cell:not([disabled])').count(), 3);
    await shot(page, 'niveaux');
    await tapCell(page, 4);                              // a locked level: nothing happens
    assert.equal((await state(page)).screen, 'levels');
    await tapCell(page, 2);
    assert.equal((await state(page)).level, 2); assert.equal((await state(page)).screen, 'game');
    await context.close();
  });

  await test('corrupted or hostile saves: the game starts clean and plays', async () => {
    const bad = ['{not json', 'null', '[]', '"x"', '12', '{"level":"zz","max":99,"stars":"no","cur":{"hist":[[9,9,9]]}}',
      '{"level":7,"max":2,"stars":[3,9,-4,null,"a"],"cur":{"level":7,"hist":[[0,0,1]]}}',
      '{"level":1,"max":1,"stars":[],"cur":{"level":1,"hist":[[0,3,1],[0,1,1],[2,2,2],"x",[1,1]]}}',
      '{"level":20,"max":20,"stars":[3,3,3],"cur":{"level":20,"hist":[[0,0,1],[0,0,2],[0,0,3],[0,0,4],[0,0,5],[0,0,5]]}}',
      '{"max":1e999,"level":-5,"cur":{"level":2,"hist":[[0,0,1]]}}',
      '{"rev":-3,"max":99999,"stars":[3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],"cur":{"51":{"hist":[]},"x":1}}',
      '{"rev":"9","max":2,"stars":[3],"cur":[1,2],"chalGame":{"level":50,"target":9,"hist":[[0,0,1]]}}'];
    for (const raw of bad) {
      const { context, page } = await open(undefined, { rawSave: raw });
      let s = await state(page);
      assert.equal(s.screen, 'home', raw);
      assert.ok(s.saved >= 1 && s.saved <= N && s.saved <= s.max, 'bad level pointer for ' + raw);
      assert.ok(s.total >= 0 && s.total <= N * 3, raw);
      await tapSel(page, '#bGo');
      s = await state(page);
      assert.equal(s.screen, 'game', raw);
      assert.equal(s.numbers.length, 6);
      const lv = s.level;
      if (s.ops === 0) {
        await playSteps(page, SOL[lv - 1]);
        assert.ok((await state(page)).won, 'playable after ' + raw);
      } else {
        assert.ok(s.ops <= 5);   // a sane saved game in progress is kept
      }
      await context.close();
    }
  });

  await test('without storage (localStorage throws): the game still plays a level', async () => {
    const { context, page } = await open(undefined, { noStorage: true });
    assert.equal((await state(page)).screen, 'home');
    await tapSel(page, '#bGo');
    await playSteps(page, SOL[0]); await winVisible(page);
    assert.equal((await state(page)).stars, 3);
    await tapSel(page, '#bNext');
    assert.equal((await state(page)).level, 2);
    await context.close();
  });

  // ---------------------------------------------------------------- sharing and challenge
  await test('share text has no solution; challenge link only with a base URL; events share', async () => {
    const { context, page } = await open(undefined, { share: true, config: { shareBaseUrl: 'https://exemple.test/jeux/compte-rond/?token=SECRET&n=3#frag' }, rawSave: JSON.stringify({ level: 2, max: 2, stars: [3], cur: null }) });
    await tapSel(page, '#bGo');
    await playSteps(page, SOL[1]); await winVisible(page);
    await tapSel(page, '#bShare');
    await tapSel(page, '#bChal');
    const shared = await page.evaluate(() => window.__shared);
    assert.equal(shared.length, 2);
    assert.equal(shared[0], NAME + ' · Niveau 2 · ⭐⭐⭐ en 2 opérations');
    assert.ok(!/[=+×÷−x]/.test(shared[0].replace(NAME, '').replace(/[·]/g, '')), 'no solution in the share text');
    assert.ok(shared[1].startsWith(NAME + ' · Niveau 2 en 2 opérations. À toi de faire mieux ! https://exemple.test/jeux/compte-rond/#defi-2-2'), shared[1]);
    assert.ok(!/token|SECRET|\?/.test(shared[1]), 'no query string from the configured base: ' + shared[1]);
    const frag = shared[1].split('#')[1];
    assert.match(frag, /^[A-Za-z0-9-]+$/);
    const ev = await msgs(page);
    assert.deepEqual(ev.filter(m => m.event === 'share').map(m => m.kind), ['result', 'challenge']);
    await context.close();
    // file:// and no config: no link at all
    const b = await open(undefined, { share: true, rawSave: JSON.stringify({ level: 1, max: 1, stars: [], cur: null }) });
    await tapSel(b.page, '#bGo'); await playSteps(b.page, SOL[0]); await winVisible(b.page);
    await tapSel(b.page, '#bChal');
    const sh = await b.page.evaluate(() => window.__shared);
    assert.ok(!/http|#/.test(sh[0]), 'no link: ' + sh[0]);
    await b.context.close();
    // served over https: the current address is the base
    const ctx = await browser.newContext({ ...MOBILE, viewport: { width: 360, height: 640 } });
    const html = fs.readFileSync(FILE, 'utf8');
    allowedUrls.add('https://jeu.test/a/index.html?token=secret123&n=7'); allowedUrls.add('https://jeu.test/favicon.ico');
    await ctx.route('https://jeu.test/**', r => r.fulfill({ status: 200, contentType: 'text/html', body: html }));
    await ctx.addInitScript(() => { window.__shared = []; navigator.share = d => { window.__shared.push(d.text); return Promise.resolve(); }; });
    const h = await open(undefined, { context: ctx, url: 'https://jeu.test/a/index.html?token=secret123&n=7' });
    await tapSel(h.page, '#bGo'); await playSteps(h.page, SOL[0]); await winVisible(h.page);
    await tapSel(h.page, '#bChal');
    const sh2 = await h.page.evaluate(() => window.__shared);
    assert.ok(sh2[0].endsWith(' https://jeu.test/a/index.html#defi-1-2'), sh2[0]);
    assert.ok(!/token|secret|\?/.test(sh2[0]), 'no query string in the link: ' + sh2[0]);
    await ctx.close();
  });

  await test('challenge link: opens even locked, one objective, tie wins, loss, progress and game in progress untouched', async () => {
    const seed = JSON.stringify({ rev: 1, max: 3, stars: [3, 2].concat(new Array(N - 2).fill(0)), cur: { 3: { hist: [[0, 0, 1]], sel: [-1, -1] } } });
    const { context, page } = await open(undefined, { rawSave: seed });
    const raw0 = prog(await stored(page));
    assert.ok(raw0);
    // locked level 9, target = the reference (4 operations): winning by equality
    let c = await open(undefined, { context, hash: '#defi-9-4' });
    let s = await state(c.page);
    assert.equal(s.screen, 'game'); assert.equal(s.level, 9); assert.deepEqual(s.challenge, { target: 4, level: 9 });
    assert.deepEqual(s.numbers, LV[8].numbers);
    assert.equal(await c.page.locator('#goal .gc').count(), 0, 'one objective only');
    assert.match(await text(c.page, '#goal'), /Défi : cible en 4 op\. ou moins/);
    assert.ok(await c.page.locator('#bValid').isHidden());
    assert.equal(await c.page.evaluate(() => location.hash), '', 'hash is consumed');
    await shot(c.page, 'defi');
    await playSteps(c.page, SOL[8]); await winVisible(c.page);
    assert.match(await text(c.page, '#wTitle'), /Défi relevé/);
    assert.equal(await text(c.page, '#bNext'), 'Accueil');
    let ev = await msgs(c.page);
    assert.deepEqual(ev.filter(m => m.event === 'challenge_open').map(m => [m.level, m.target]), [[9, 4]]);
    assert.deepEqual(ev.filter(m => m.event === 'challenge_result').map(m => [m.level, m.score, m.target, m.won]), [[9, 4, 4, true]]);
    assert.equal(ev.filter(m => m.event === 'level_complete').length, 0, 'a challenge is not a level completion');
    assert.equal(prog(await stored(c.page)), raw0, 'progress and saved game untouched after the challenge');
    // the game in progress comes back from the challenge
    await tapSel(c.page, '#bNext');
    assert.equal((await state(c.page)).screen, 'home');
    assert.equal(await text(c.page, '#bGo'), 'Continuer · Niveau 3');
    await tapSel(c.page, '#bGo');
    s = await state(c.page);
    assert.equal(s.level, 3); assert.equal(s.ops, 1); assert.equal(s.challenge, null);
    assert.equal(prog(await stored(c.page)), raw0);
    await c.page.close();
    // target = the minimum (2) on level 1, played in 3 operations: exact but too long = lost, one result only, no replay
    c = await open(undefined, { context, hash: '#defi-1-2' });
    const longer = findPath(LV[0].numbers, 2, s3 => !s3.includes(LV[0].target), 3e6, LV[0].target);
    assert.ok(longer);
    await playSteps(c.page, longer); await winVisible(c.page);   // the challenge stops at its objective: 2 operations used, target missed
    assert.match(await text(c.page, '#wTitle'), /Pas cette fois/);
    assert.match(await text(c.page, '#wChal'), /Il fallait 2 opérations ou moins/);
    ev = await msgs(c.page);
    assert.deepEqual(ev.filter(m => m.event === 'challenge_result').map(m => [m.level, m.score, m.target, m.won]), [[1, 2, 2, false]]);
    assert.equal(prog(await stored(c.page)), raw0);
    assert.ok(await c.page.locator('#bAgain').isHidden(), 'no Rejouer in a challenge result');
    assert.ok(await c.page.locator('#bChal').isHidden(), 'no Renvoyer when lost');
    assert.equal(await text(c.page, '#bNext'), 'Accueil');
    await shot(c.page, 'defi-perdu');
    await c.page.close();
    c = await open(undefined, { context, hash: '#defi-9-5' });
    await playSteps(c.page, SOL[8]); await winVisible(c.page);
    assert.match(await text(c.page, '#wTitle'), /Défi relevé/);
    assert.equal(prog(await stored(c.page)), raw0);
    assert.ok(await c.page.locator('#bAgain').isHidden());
    assert.ok(await c.page.locator('#bChal').isVisible(), 'Renvoyer le défi when won');
    assert.equal((await events(c.page, 'challenge_result')).length, 1);
    await c.page.close();
    // unlocked level challenge: still no change to the stars
    c = await open(undefined, { context, hash: '#defi-1-2' });
    await playSteps(c.page, SOL[0]); await winVisible(c.page);
    assert.equal(prog(await stored(c.page)), raw0);
    await c.page.close();
    await context.close();
  });

  await test('malformed challenge fragments are ignored without error', async () => {
    const bad = ['#defi-', '#defi-x-3', '#defi-0-3', '#defi-99-3', '#defi-5-0', '#defi-5-9', '#defi-5-3-1', '#defi-5-3<b>', '#defi--5-3',
      '#defi-5-', '#defi-999999-3', '#defi-20-1', '#defi-51-4', '#defi-50-6', '#defi-21-3', '#defi-30-1', '#defi-9-3', '#defi-1-1', '#defi-9-6', '#defi-5-%00', '#defi-%3Cscript%3E-1', '#defi-1e1-3', '#DEFI-5-3'];
    const { context } = await open(undefined, { rawSave: JSON.stringify({ level: 2, max: 2, stars: [3], cur: null }) });
    for (const h of bad) {
      const p = await open(undefined, { context, hash: h });
      const s = await state(p.page);
      assert.equal(s.screen, 'home', h); assert.equal(s.challenge, null, h);
      assert.equal(s.saved, 2, h);
      assert.equal((await events(p.page, 'challenge_open')).length, 0, h);
      await p.page.close();
    }
    await context.close();
  });

  await test('Continuer points to the first unfinished level; replaying an old level does not move it', async () => {
    const { context, page } = await open();
    await tapSel(page, '#bGo');
    await playSteps(page, SOL[0]); await winVisible(page); await tapSel(page, '#bNext');
    await playSteps(page, SOL[1]); await winVisible(page);
    await tapSel(page, '#bAgain');                       // replay level 2
    assert.equal((await state(page)).level, 2);
    await playSteps(page, SOL[1]); await winVisible(page);
    await tapSel(page, '#bNext');                        // level 3 opens
    await tapSel(page, '#bMap');
    await tapCell(page, 1);   // replay level 1 from the grid, leave it half played
    await playSteps(page, SOL[0].slice(0, 1));
    await tapSel(page, '#bMap'); await tapSel(page, '#bGBack');
    assert.equal(await text(page, '#bGo'), 'Continuer · Niveau 3');
    await tapSel(page, '#bGo');
    assert.equal((await state(page)).level, 3);
    await reload(page); await page.waitForFunction(() => !!window.__game);
    assert.equal(await text(page, '#bGo'), 'Continuer · Niveau 3');
    await context.close();
  });

  await test('tiles keep their place after each move (result in the first operand slot, the second slot stays empty)', async () => {
    const { context, page } = await open();
    await tapSel(page, '#bGo');
    const pos = () => page.evaluate(() => [...document.querySelectorAll('#tiles .tile')].map(t => [t.offsetLeft, t.offsetTop, t.dataset.value]));   // layout position: a pressed tile only shifts visually
    const before = await pos();   // 1 3 4 5 8 9
    await playSteps(page, [[3, '+', 1]]);
    await page.waitForTimeout(400);   // let the pop animation of the result end before measuring
    const after = await pos();
    const s = await state(page);
    assert.deepEqual(after.map(p => [p[0], p[1]]), before.map(p => [p[0], p[1]]), 'tiles never move');
    const ia = before.findIndex(p => p[2] === '3'), ib = before.findIndex(p => p[2] === '1');
    assert.equal(after[ia][2], '4', 'result in the slot of the first operand');
    assert.equal(after[ib][2], '', 'second slot stays empty');
    after.forEach((p, i) => { if (i !== ia && i !== ib) assert.equal(p[2], before[i][2], 'other tiles unchanged'); });
    assert.equal(s.numbers[ib], null);
    // fast taps with no wait: two different operations in a row hit the intended numbers
    await playSteps(page, [[5, '+', 8], [9, '+', 4]]);
    assert.deepEqual((await state(page)).numbers.filter(v => v !== null).sort((x, y) => x - y), [4, 13, 13]);
    await context.close();
  });

  await test('selection in progress (number + operation) is saved and resumed identically after a reload', async () => {
    const { context, page } = await open();
    await tapSel(page, '#bGo');
    await playSteps(page, [[3, '+', 1]]);
    await tapValue(page, 8); await tapOp(page, 'x');
    const before = await state(page);
    assert.ok(before.selected.a >= 0 && before.selected.op === 2);
    await reload(page); await page.waitForFunction(() => !!window.__game);
    await tapSel(page, '#bGo');
    const s = await state(page);
    assert.deepEqual(s.selected, before.selected); assert.deepEqual(s.numbers, before.numbers); assert.equal(s.ops, 1);
    assert.match(await text(page, '#msg'), /^8 × …/);
    await tapValue(page, 5);       // completes 8 x 5 from the restored selection
    assert.equal((await state(page)).ops, 2);
    // a lone selection (no move yet) is saved too
    await tapSel(page, '#bReset');
    await tapValue(page, 9);
    await reload(page); await page.waitForFunction(() => !!window.__game);
    await tapSel(page, '#bGo');
    assert.ok((await state(page)).selected.a >= 0);
    assert.match(await text(page, '#msg'), /^9 …/);
    await context.close();
  });

  await test('one game in progress per level: opening another level from the grid keeps the first one (and survives a reload)', async () => {
    const { context, page } = await open(undefined, { rawSave: JSON.stringify({ level: 2, max: 2, stars: [3], cur: null }) });
    await tapSel(page, '#bGo');
    assert.equal((await state(page)).level, 2);
    await playSteps(page, SOL[1].slice(0, 1));
    await tapValue(page, LV[1].numbers[0]); await tapOp(page, '+');
    const l2 = await state(page);
    assert.equal(l2.ops, 1); assert.ok(l2.selected.a >= 0);
    await tapSel(page, '#bMap'); await tapCell(page, 1);
    assert.equal((await state(page)).level, 1);
    await playSteps(page, SOL[0].slice(0, 1));
    const l1 = await state(page);
    await tapSel(page, '#bMap'); await tapCell(page, 2);
    let s = await state(page);
    assert.equal(s.level, 2); assert.equal(s.ops, 1); assert.deepEqual(s.numbers, l2.numbers); assert.deepEqual(s.selected, l2.selected);
    await tapSel(page, '#bMap'); await tapCell(page, 1);
    s = await state(page); assert.equal(s.ops, 1); assert.deepEqual(s.numbers, l1.numbers);
    await reload(page); await page.waitForFunction(() => !!window.__game);
    await tapSel(page, '#bLevels'); await tapCell(page, 1);
    s = await state(page); assert.equal(s.ops, 1); assert.deepEqual(s.numbers, l1.numbers);
    await tapSel(page, '#bMap'); await tapCell(page, 2);
    s = await state(page); assert.equal(s.ops, 1); assert.deepEqual(s.numbers, l2.numbers); assert.deepEqual(s.selected, l2.selected);
    // winning level 1 clears only its own saved game
    await tapSel(page, '#bMap'); await tapCell(page, 1);
    await playSteps(page, SOL[0].slice(1)); await winVisible(page);
    const save = JSON.parse(await stored(page));
    assert.deepEqual(Object.keys(save.cur), ['2']);
    await context.close();
  });

  await test('challenge in progress is resumed after a reload; it stops, lost, when its objective is out of reach; one result each', async () => {
    const { context, page } = await open(undefined, { hash: '#defi-9-4' });
    await playSteps(page, SOL[8].slice(0, 2));
    await reload(page); await page.waitForFunction(() => !!window.__game);
    let s = await state(page);
    assert.equal(s.screen, 'game'); assert.deepEqual(s.challenge, { target: 4, level: 9 }); assert.equal(s.ops, 2);
    assert.match(await text(page, '#goal'), /Défi : cible en 4 op\. ou moins/);
    await playSteps(page, SOL[8].slice(2)); await winVisible(page);
    assert.equal((await events(page, 'challenge_result')).length, 1);
    assert.equal((await events(page, 'challenge_open')).length, 0, 'no new challenge_open on a resume');
    await reload(page); await page.waitForFunction(() => !!window.__game);
    assert.equal((await state(page)).screen, 'home', 'a finished challenge is not resumed');
    await page.close();
    // the objective stops the game: target 2 on level 1, two operations that miss it = lost at once
    const miss = findPath(LV[0].numbers, 2, s3 => !s3.includes(LV[0].target), 3e6, LV[0].target);
    const c = await open(undefined, { context, hash: '#defi-1-2' });
    await playSteps(c.page, miss.slice(0, 1));
    assert.ok(!(await state(c.page)).won);
    await reload(c.page); await c.page.waitForFunction(() => !!window.__game);
    assert.equal((await state(c.page)).ops, 1, 'resumed mid-challenge');
    await playSteps(c.page, miss.slice(1)); await winVisible(c.page);
    s = await state(c.page);
    assert.ok(s.won && s.stars === 0 && s.ops === 2);
    assert.deepEqual((await events(c.page, 'challenge_result')).map(m => [m.level, m.score, m.target, m.won]), [[1, 2, 2, false]]);
    assert.match(await text(c.page, '#wTitle'), /Pas cette fois/);
    await context.close();
  });

  await test('own style of numbers: the big numbers are not the 25/50/75/100 plates of a TV game', async () => {
    const tv = [25, 50, 75, 100], ours = [12, 15, 18, 20, 30, 36, 40, 45, 60];
    assert.ok(LV.filter(L => L.numbers.some(n => tv.includes(n))).length <= 2, 'TV plates in too many levels');
    assert.ok(LV.every(L => L.numbers.filter(n => tv.includes(n)).length <= 1));
    assert.ok(LV.filter(L => L.numbers.some(n => ours.includes(n))).length >= 10, 'our own big numbers are used');
    assert.ok(new Set(LV.flatMap(L => L.numbers.filter(n => n > 10))).size >= 6, 'variety of big numbers');
  });

  // ---------------------------------------------------------------- events
  await test('events: only the sheet events, with the sheet fields, no personal data', async () => {
    const { context, page } = await open(undefined, { share: true });
    await tapSel(page, '#bGo');
    await playSteps(page, SOL[0]); await winVisible(page);
    await tapSel(page, '#bShare');
    const ev = await msgs(page);
    const allowed = ['level_complete', 'share', 'challenge_open', 'challenge_result', 'save'];
    assert.ok(ev.length >= 2);
    for (const m of ev) { assert.ok(allowed.includes(m.event), 'unexpected event ' + m.event); assert.equal(m.source, 'mini-jeu'); assert.equal(m.game, GAME); }
    const lc = ev.find(m => m.event === 'level_complete');
    assert.deepEqual(Object.keys(lc).sort(), ['event', 'game', 'level', 'score', 'source', 'stars']);
    assert.equal(lc.level, 1); assert.equal(lc.score, 2); assert.equal(lc.stars, 3);
    const sh = ev.find(m => m.event === 'share');
    assert.deepEqual(Object.keys(sh).sort(), ['event', 'game', 'kind', 'source']);
    assert.equal(sh.kind, 'result');
    await context.close();
  });

  // ---------------------------------------------------------------- layout on every screen
  await test('layout: no scroll, targets >= 44 px, nothing outside the screen (320x568, 360x640, 430x932; every screen, most loaded level)', async () => {
    // the most loaded position: a 5-operation history ending within 5 of the target (Valider shown), biggest numbers
    const L = LV[18];
    let heavy = null, heavyLevel = 0;
    for (const idx of [18, 19, 16, 14]) {
      heavy = findPath(LV[idx].numbers, 5, s => Math.abs(s[0] - LV[idx].target) >= 1 && Math.abs(s[0] - LV[idx].target) <= 5, 6e6, LV[idx].target);
      if (heavy) { heavyLevel = idx + 1; break; }
    }
    assert.ok(heavy, 'no heavy position found');
    // the biggest tile: multiply the largest numbers together
    const bigNums = LV[17].numbers.slice();
    const bigPath = findPath(bigNums, 4, s => Math.max(...s) >= 1e6, 3e6, LV[17].target);   // 7-digit tile
    assert.ok(bigPath, 'no 7 digit position');
    for (const [w, h] of VIEWPORTS) {
      const tag = `${w}x${h}`;
      // home, level grid with every level open and starred
      let { context, page } = await open({ width: w, height: h }, { rawSave: allStars(3) });
      checkFit(await measure(page), tag + ' home');
      await shot(page, `${tag}-home`);
      await tapSel(page, '#bLevels');
      checkFit(await measure(page), tag + ' levels'); await shot(page, `${tag}-levels`);
      { const m0 = await measure(page); assert.ok(m0.gridScroll.sh > m0.gridScroll.ch + 100 && /auto|scroll/.test(m0.gridScroll.oy), tag + ': the level list scrolls in its own zone'); }
      await tapCell(page, 1);
      // game, start of level 1 (first-move hint shown on a fresh save only)
      await page.evaluate(() => window.__game.loadLevel(1));
      checkFit(await measure(page), tag + ' game level 1'); await shot(page, `${tag}-game1`);
      // a refusal message on screen
      await tapValue(page, 3); await tapOp(page, '-'); await tapValue(page, 9);
      checkFit(await measure(page), tag + ' game with message'); await shot(page, `${tag}-message`);
      // selection in progress
      await page.waitForTimeout(100);
      // the most loaded level: five operations, Valider offered
      await page.evaluate(n => window.__game.loadLevel(n), heavyLevel);
      await playSteps(page, heavy);
      let s = await state(page);
      assert.equal(s.ops, 5); assert.ok(s.canValidate, 'validate shown on the heavy position');
      checkFit(await measure(page), tag + ` heavy level ${heavyLevel}`); await shot(page, `${tag}-heavy`);
      // 7-digit tile
      await page.evaluate(() => window.__game.loadLevel(18));
      await playSteps(page, bigPath);
      checkFit(await measure(page), tag + ' 7-digit tile'); await shot(page, `${tag}-bigtile`);
      // result card (3 stars) and a result card with a long text (lost challenge)
      await page.evaluate(() => window.__game.loadLevel(15));
      await playSteps(page, SOL[14]); await winVisible(page);
      let m = await measure(page); assert.ok(m.winOpen); checkFit(m, tag + ' result'); await shot(page, `${tag}-result`);
      await context.close();
      ({ context, page } = await open({ width: w, height: h }, { hash: '#defi-20-5' }));
      checkFit(await measure(page), tag + ' challenge');
      await playSteps(page, SOL[19]); await winVisible(page);
      checkFit(await measure(page), tag + ' challenge won'); await shot(page, `${tag}-defi-perdu`);
      await context.close();
      ({ context, page } = await open({ width: w, height: h }, { hash: '#defi-1-2' }));
      await playSteps(page, findPath(LV[0].numbers, 2, s3 => !s3.includes(LV[0].target), 3e6, LV[0].target)); await winVisible(page);
      checkFit(await measure(page), tag + ' challenge lost'); await shot(page, `${tag}-defi-perdu`);
      await context.close();
      ({ context, page } = await open({ width: w, height: h }, { rawSave: JSON.stringify({ level: 1, max: 1, stars: [], cur: null }) }));
      await tapSel(page, '#bGo');
      checkFit(await measure(page), tag + ' first game (hint)'); await shot(page, `${tag}-first`);
      await context.close();
    }
  });

  // ---------------------------------------------------------------- look "Soleil": CSS rules and contrast
  await test('look: Soleil tokens as given, no blur, no filter, hard shadows only, motion limited to transform/opacity under no-preference', async () => {
    const html = fs.readFileSync(FILE, 'utf8');
    const css = html.slice(html.indexOf('<style>') + 7, html.indexOf('</style>'));
    const tokens = { '--bg': '#FFF7EA', '--sf': '#FFFFFF', '--sand': '#F3E3C8', '--hd': '#141010', '--ink': '#1B1612', '--ink2': '#5A4E44', '--line': '#1B1612',
      '--ok': '#1E7A46', '--err': '#B3261E', '--r': '14px', '--rb': '14px', '--bw': '2px', '--lift': '0 3px 0 var(--line)' };
    for (const [k, v] of Object.entries(tokens)) assert.ok(new RegExp(k + '\\s*:\\s*' + v.replace(/[()]/g, '\\$&') + '\\s*[;}]', 'i').test(css), 'token ' + k + ' ' + v);
    for (const k of ['--accent', '--on-accent', '--accent-text', '--font', '--pat']) assert.ok(css.includes(k + ':'), 'token ' + k);
    assert.ok(/--accent:#0B7A7C/i.test(css) && /--on-accent:#FFFFFF/i.test(css), 'accent of the game');
    assert.ok(/--font:system-ui,-apple-system,"Segoe UI",Roboto/.test(css), 'system font stack');
    assert.ok(/--pat:url\("data:image\/svg\+xml/.test(css) && css.match(/--pat:url\("([^"]*)"\)/)[1].length < 400, 'diamond pattern under 400 bytes');
    assert.ok(!/blur\(|filter\s*:|backdrop-filter/i.test(css), 'no blur, no filter');
    // every shadow layer has a zero blur radius
    for (const m of css.matchAll(/box-shadow\s*:\s*([^;}]+)/g)) {
      const layers = m[1].split(/,(?![^(]*\))/);
      for (const layer of layers) {
        const nums = layer.replace(/inset|var\([^)]*\)|#[0-9a-f]+|rgba?\([^)]*\)/gi, ' ').trim().split(/\s+/).filter(t => /^-?[\d.]+(px)?$/.test(t));
        if (nums.length >= 3) assert.equal(parseFloat(nums[2]), 0, 'blurred shadow: ' + layer);
      }
    }
    assert.ok(!/text-shadow|drop-shadow/.test(css), 'no text or drop shadow');
    // motion: everything lives in the no-preference block, with transform/opacity only
    const at = css.indexOf('@media (prefers-reduced-motion:no-preference){');
    assert.ok(at > 0, 'motion block');
    let depth = 0, end = -1;
    for (let i = css.indexOf('{', at); i < css.length; i++) { if (css[i] === '{') depth++; else if (css[i] === '}' && --depth === 0) { end = i; break; } }
    const motion = css.slice(at, end + 1), rest = css.slice(0, at) + css.slice(end + 1);
    assert.ok(!/animation|transition|@keyframes/.test(rest), 'motion outside the no-preference block');
    for (const m of motion.matchAll(/@keyframes\s+\w+\s*\{((?:[^{}]*\{[^{}]*\})*)\}/g)) {
      for (const d of m[1].matchAll(/\{([^{}]*)\}/g)) for (const decl of d[1].split(';').filter(x => x.trim())) assert.ok(/^\s*(transform|opacity)\s*:/.test(decl), 'keyframe property: ' + decl);
    }
    for (const m of motion.matchAll(/transition\s*:\s*([^;}]+)/g)) assert.ok(/^(transform|opacity)\b/.test(m[1].trim()), 'transition: ' + m[1]);
    assert.ok(!/\banimation-delay\b[^;]*;?/.test(rest), 'no animation outside');
    // no raster image, no external font
    assert.ok(!/@font-face|\.png|\.jpg|\.webp|\.gif/i.test(html), 'no raster or external font');
    assert.ok(!/[\u{1F300}-\u{1FAFF}]/u.test(html.replace('⭐', '')), 'no emoji in the interface');
  });

  await test('look: text/background contrast >= 4.5:1 on every screen (home, levels, game, selection, message, validate, stuck, challenge, results)', async () => {
    const scan = page => page.evaluate(() => {
      const parse = c => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,\/]+/).map(Number); return { r: p[0], g: p[1], b: p[2], a: p[3] === undefined ? 1 : p[3] }; };
      const lum = c => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); };
      const root = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
      const paper = { r: parseInt(root.slice(1, 3), 16), g: parseInt(root.slice(3, 5), 16), b: parseInt(root.slice(5, 7), 16), a: 1 };
      const bgOf = el => { for (let e = el; e && e.nodeType === 1; e = e.parentElement) { const c = parse(getComputedStyle(e).backgroundColor); if (c && c.a > 0) return c; } return paper; };
      const out = [], seen = new Set();
      for (const el of document.querySelectorAll('body *')) {
        if (!(el.childNodes.length && [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()))) continue;
        const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
        if (!r.width || !r.height || cs.visibility === 'hidden' || el.closest('[hidden]') || el.closest('svg') || +cs.opacity === 0) continue;
        let op = 1; for (let e = el; e; e = e.parentElement) op *= +getComputedStyle(e).opacity;
        if (op < 1) continue;
        const fg = parse(cs.color), bg = bgOf(el); if (!fg) continue;
        const a = lum(fg), b = lum(bg), ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
        const id = (el.id ? '#' + el.id : el.tagName.toLowerCase() + '.' + el.className) + ' "' + el.textContent.trim().slice(0, 18) + '"';
        if (!seen.has(id)) { seen.add(id); out.push({ id, ratio: Math.round(ratio * 100) / 100 }); }
      }
      return out;
    });
    const checkPage = async (page, tag) => {
      const r = await scan(page);
      assert.ok(r.length >= 3, tag + ': nothing scanned');
      for (const x of r) assert.ok(x.ratio >= 4.5, `${tag}: contrast ${x.ratio} for ${x.id}`);
    };
    let { context, page } = await open(undefined, { rawSave: seedSave([3, 2, 1, 3, 3, 3, 3]) });
    await checkPage(page, 'home');
    await tapSel(page, '#bLevels'); await checkPage(page, 'levels');
    await page.evaluate(() => window.__game.loadLevel(1)); await checkPage(page, 'game with the first hint');
    await tapValue(page, 3); await tapOp(page, '+'); await checkPage(page, 'selection');
    await tapValue(page, 9); await checkPage(page, 'after a move');
    await tapValue(page, 4); await tapOp(page, '-'); await tapValue(page, 5); await checkPage(page, 'refusal message');
    await page.evaluate(() => window.__game.loadLevel(1));
    await playSteps(page, [[9, '+', 8], [17, '+', 5], [22, '+', 4], [26, '+', 3], [29, '+', 1]]); await checkPage(page, 'stuck');
    await page.evaluate(() => window.__game.loadLevel(3));
    const L = LV[2];
    let p1 = null; for (let len = 1; len <= 3 && !p1; len++) p1 = findPath(L.numbers, len, s2 => !s2.includes(L.target) && s2.some(v => Math.abs(v - L.target) >= 1 && Math.abs(v - L.target) <= 5), 3e6, L.target);
    await playSteps(page, p1); await checkPage(page, 'validate offered');
    await tapSel(page, '#bValid'); await winVisible(page); await checkPage(page, 'result 1 star');
    await page.evaluate(() => window.__game.loadLevel(2)); await playSteps(page, SOL[1]); await winVisible(page); await checkPage(page, 'result 3 stars');
    await context.close();
    ({ context, page } = await open(undefined, { hash: '#defi-1-2' }));
    await checkPage(page, 'challenge');
    await playSteps(page, findPath(LV[0].numbers, 2, s3 => !s3.includes(LV[0].target), 3e6, LV[0].target)); await winVisible(page);
    await checkPage(page, 'challenge lost');
    await context.close();
  });

  // ---------------------------------------------------------------- 20 -> 50 levels
  await test('a save made with 20 levels keeps all its progress; level 20 won opens level 21; the level list scrolls in its own zone', async () => {
    const old = JSON.stringify({ level: 20, max: 20, stars: new Array(20).fill(3), cur: null });
    let { context, page } = await open(undefined, { rawSave: old });
    let s = await state(page);
    assert.equal(s.total, 60); assert.equal(s.max, 21); assert.equal(s.saved, 21);
    assert.equal(await text(page, '#bGo'), 'Continuer · Niveau 21');
    assert.match(await text(page, '#hStarsN'), /^60 \/ 150$/);
    await tapSel(page, '#bLevels');
    assert.equal(await page.locator('#grid .cell:not([disabled])').count(), 21);
    assert.equal(await page.locator('#grid .cell').count(), 50);
    await tapCell(page, 21);
    s = await state(page); assert.equal(s.screen, 'game'); assert.equal(s.level, 21); assert.deepEqual(s.numbers, LV[20].numbers);
    await playSteps(page, SOL[20]); await winVisible(page);
    const sv = JSON.parse(await stored(page));
    assert.deepEqual(sv.stars.slice(0, 21), new Array(21).fill(3)); assert.equal(sv.stars.length, 50); assert.equal(sv.max, 22);
    await context.close();
    // level 20 not won in an old save: Continuer stays on 20, 21 locked
    ({ context, page } = await open(undefined, { rawSave: JSON.stringify({ level: 20, max: 20, stars: new Array(19).fill(2), cur: null }) }));
    s = await state(page); assert.equal(s.saved, 20); assert.equal(s.max, 20); assert.equal(s.total, 38);
    await tapSel(page, '#bLevels');
    assert.equal(await page.locator('#grid .cell:not([disabled])').count(), 20);
    // the list scrolls inside its zone: the page does not, and the last cells are reachable by touch scrolling
    const m = await measure(page);
    assert.ok(m.gridScroll.sh > m.gridScroll.ch + 100 && /auto|scroll/.test(m.gridScroll.oy));
    await page.evaluate(() => { document.getElementById('grid').scrollTop = 99999; });
    const m2 = await measure(page);
    assert.equal(m2.sy, 0); assert.ok(m2.sh <= m2.ih, 'the page itself never scrolls');
    const last = await page.evaluate(() => { const g = document.getElementById('grid').getBoundingClientRect(), c = document.querySelector('#grid .cell[data-level="50"]').getBoundingClientRect(); return c.bottom <= g.bottom + 1 && c.top >= g.top; });
    assert.ok(last, 'level 50 is reachable at the end of the list');
    await context.close();
  });

  // ---------------------------------------------------------------- durable history (R22)
  await test('storage: progress found again with localStorage cleared; save events; one write per second, last value always sent, send on pagehide', async () => {
    let { context, page } = await open(undefined, { host: { data: null } });
    await page.waitForFunction(() => window.__game.state().screen === 'home');
    await tapSel(page, '#bGo');
    await playSteps(page, SOL[0]); await winVisible(page);
    await tapSel(page, '#bNext');
    await playSteps(page, SOL[1].slice(0, 1));
    const ev = (await msgs(page)).filter(m => m.event === 'save');
    assert.ok(ev.length >= 5, 'a save event at each save');
    for (const e of ev) { assert.equal(typeof e.data, 'string'); assert.deepEqual(Object.keys(e).sort(), ['data', 'event', 'game', 'source']); }
    const revs = ev.map(e => JSON.parse(e.data).rev);
    assert.ok(revs.every((r, i) => i === 0 || r === revs[i - 1] + 1), 'rev grows by one at each write: ' + revs);
    assert.equal(JSON.parse(ev[ev.length - 1].data).rev, JSON.parse(await stored(page)).rev, 'the local copy is the last one sent');
    // rate: many saves within a second, few calls to the host
    await page.waitForTimeout(1300);
    const h = await page.evaluate(() => ({ n: window.__host.saves.length, times: window.__host.times, last: window.__host.saves[window.__host.saves.length - 1] }));
    assert.ok(h.n >= 2 && h.n <= 4, 'few host writes for many saves: ' + h.n);
    for (let i = 1; i < h.times.length; i++) assert.ok(h.times[i] - h.times[i - 1] >= 950, 'at most one write per second: ' + h.times);
    assert.equal(JSON.parse(h.last).rev, JSON.parse(await stored(page)).rev, 'the last value always goes out');
    // a move now, then pagehide: sent at once, not after a second
    await tapValue(page, (await state(page)).numbers.find(v => v !== null));   // a selection is saved too
    const before = await page.evaluate(() => window.__host.saves.length);
    await page.evaluate(() => window.dispatchEvent(new Event('pagehide')));
    const after = await page.evaluate(() => ({ n: window.__host.saves.length, last: window.__host.saves[window.__host.saves.length - 1] }));
    assert.ok(after.n >= before, 'flushed'); assert.equal(JSON.parse(after.last).rev, JSON.parse(await stored(page)).rev, 'pagehide sends the latest value');
    // hidden tab: same
    await tapOp(page, '+');
    await page.evaluate(() => { Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true }); document.dispatchEvent(new Event('visibilitychange')); });
    const after2 = await page.evaluate(() => window.__host.saves[window.__host.saves.length - 1]);
    assert.equal(JSON.parse(after2).rev, JSON.parse(await stored(page)).rev, 'hidden tab sends the latest value');
    const hostCopy = after2;
    await context.close();
    // another device: localStorage empty, the host copy brings everything back
    ({ context, page } = await open(undefined, { host: { data: hostCopy, delay: 50 } }));
    await page.waitForFunction(() => window.__game.state().screen === 'home');
    assert.equal(await text(page, '#bGo'), 'Continuer · Niveau 2');
    assert.equal((await state(page)).total, 3);
    await tapSel(page, '#bGo');
    { const g = await state(page); assert.equal(g.ops, 1, 'the game in progress comes back too'); assert.ok(g.selected.a >= 0 && g.selected.op === 0, 'with its selection'); }
    assert.equal(JSON.parse(await stored(page)).stars[0], 3, 'caught up in localStorage');
    await context.close();
  });

  await test('storage: a mute host does not block (start near 3 s); rejecting, throwing, corrupted and too-long host copies never break the game or beat real progress', async () => {
    const local = seedSave([3, 3], { rev: 4 });
    // mute host: a quiet waiting screen, then the game starts from the local save at about 3 s
    let { context, page } = await open(undefined, { rawSave: local, host: { mode: 'mute' } });
    const t0 = Date.now();
    await page.waitForTimeout(1500);
    assert.equal((await state(page)).screen, 'wait', 'still waiting at 1.5 s');
    assert.ok(await page.locator('#wait').isVisible());
    await page.waitForFunction(() => window.__game.state().screen === 'home', null, { timeout: 5000 });
    const dt = Date.now() - t0;
    assert.ok(dt >= 2400 && dt <= 4200, 'mute host: started after ' + dt + ' ms');
    assert.equal(await text(page, '#bGo'), 'Continuer · Niveau 3');
    assert.ok(await page.locator('#wait').isHidden());
    await context.close();
    // the others answer at once
    const toolong = JSON.stringify({ rev: 99, max: 50, stars: new Array(51).fill(3), cur: {} });
    const variants = [
      ['reject', { mode: 'reject' }], ['throw', { mode: 'throw' }],
      ['not json', { data: '{oups' }], ['not a save', { data: '[1,2,3]' }],
      ['invalid star', { data: JSON.stringify({ rev: 99, max: 50, stars: [3, 3, 'x', 3], cur: {} }) }],
      ['too long', { data: toolong }], ['bad rev', { data: JSON.stringify({ rev: -1, max: 9, stars: [3, 3, 3, 3, 3], cur: {} }) }],
      ['save rejects', { saveMode: 'reject' }], ['save throws', { saveMode: 'throw' }],
    ];
    for (const [name, host] of variants) {
      const c = await open(undefined, { rawSave: local, host });
      const t = Date.now();
      await c.page.waitForFunction(() => window.__game.state().screen === 'home', null, { timeout: 5000 });
      assert.ok(Date.now() - t < 2000, name + ': no long wait');
      assert.equal(await text(c.page, '#bGo'), 'Continuer · Niveau 3', name);
      assert.equal((await state(c.page)).total, 6, name);
      await tapSel(c.page, '#bGo');
      if (/^save/.test(name)) {   // the game plays (and saves) to the end with a failing host
        await playSteps(c.page, SOL[2]); await winVisible(c.page);
        await c.page.evaluate(() => window.dispatchEvent(new Event('pagehide')));
        assert.equal(JSON.parse(await stored(c.page)).stars[2], 3, name + ': progress written locally');
        assert.ok(JSON.parse(await stored(c.page)).max >= 4, name);
      } else {
        await playSteps(c.page, SOL[2].slice(0, 1));
        assert.equal(Object.keys(JSON.parse(await stored(c.page)).cur).join(), '3', name + ': game written locally');
      }
      await c.context.close();
    }
  });

  await test('storage: the most advanced copy wins in both directions and is written to the other side; ties keep the local one', async () => {
    const lo = seedSave([3], { rev: 2 }), hi = seedSave([3, 3, 3], { rev: 9 });
    // host ahead: the local copy catches up
    let c = await open(undefined, { rawSave: lo, host: { data: hi, delay: 30 } });
    await c.page.waitForFunction(() => window.__game.state().screen === 'home');
    assert.equal(await text(c.page, '#bGo'), 'Continuer · Niveau 4');
    assert.equal(JSON.parse(await stored(c.page)).rev, 9); assert.deepEqual(JSON.parse(await stored(c.page)).stars.slice(0, 4), [3, 3, 3, 0]);
    await c.context.close();
    // local ahead: the host gets it (within a second), and it is never overwritten by the older host copy
    c = await open(undefined, { rawSave: hi, host: { data: lo, delay: 30 } });
    await c.page.waitForFunction(() => window.__game.state().screen === 'home');
    assert.equal(await text(c.page, '#bGo'), 'Continuer · Niveau 4');
    await c.page.waitForFunction(() => window.__host.saves.length > 0, null, { timeout: 2500 });
    assert.equal(JSON.parse(await c.page.evaluate(() => window.__host.saves[0])).rev, 9, 'the host receives the advanced copy');
    assert.equal(JSON.parse(await stored(c.page)).rev, 9);
    await c.context.close();
    // same rev: more progress wins; same progress: the local copy stays
    c = await open(undefined, { rawSave: seedSave([3], { rev: 5 }), host: { data: seedSave([3, 3], { rev: 5 }), delay: 30 } });
    await c.page.waitForFunction(() => window.__game.state().screen === 'home');
    assert.equal(await text(c.page, '#bGo'), 'Continuer · Niveau 3', 'same rev: the copy with more progress');
    await c.context.close();
    c = await open(undefined, { rawSave: seedSave([3, 2], { rev: 5 }), host: { data: seedSave([2, 3], { rev: 5 }), delay: 30 } });
    await c.page.waitForFunction(() => window.__game.state().screen === 'home');
    assert.deepEqual(JSON.parse(await stored(c.page)).stars.slice(0, 2), [3, 2], 'a tie keeps the local copy');
    await c.context.close();
    // no local copy at all, host empty: a clean start
    c = await open(undefined, { host: { data: null } });
    await c.page.waitForFunction(() => window.__game.state().screen === 'home');
    assert.equal(await text(c.page, '#bGo'), 'Continuer · Niveau 1');
    await c.context.close();
  });

  await test('storage: restore messages accepted during the wait and on the home screen when more advanced, validated, ignored otherwise (other game, bad data, in game)', async () => {
    const post = (page, msg) => page.evaluate(m => { window.postMessage(m, '*'); return new Promise(r => setTimeout(r, 60)); }, msg);
    const adv = seedSave([3, 3, 3, 3], { rev: 20 }), mid = seedSave([3, 3], { rev: 10 });
    // during the wait (host answers late with nothing): the restored copy is used
    let { context, page } = await open(undefined, { rawSave: seedSave([3], { rev: 2 }), host: { delay: 900, data: null } });
    await post(page, { target: 'mini-jeu', game: GAME, event: 'restore', data: adv });
    await page.waitForFunction(() => window.__game.state().screen === 'home');
    assert.equal(await text(page, '#bGo'), 'Continuer · Niveau 5');
    assert.equal(JSON.parse(await stored(page)).rev, 20, 'written locally');
    // on the home screen: a more advanced copy is taken, a less advanced one is not
    await post(page, { target: 'mini-jeu', game: GAME, event: 'restore', data: seedSave([3, 3, 3, 3, 3, 3], { rev: 30 }) });
    assert.equal(await text(page, '#bGo'), 'Continuer · Niveau 7');
    await post(page, { target: 'mini-jeu', game: GAME, event: 'restore', data: mid });
    assert.equal(await text(page, '#bGo'), 'Continuer · Niveau 7', 'less advanced: ignored');
    // invalid ones: other game, other target, wrong event, corrupted, too long, not a string
    const before = await stored(page);
    const big = seedSave([3, 3, 3, 3, 3, 3, 3, 3], { rev: 99 });
    for (const m of [
      { target: 'mini-jeu', game: 'autre-jeu', event: 'restore', data: big }, { target: 'autre', game: GAME, event: 'restore', data: big },
      { target: 'mini-jeu', game: GAME, event: 'other', data: big }, { game: GAME, event: 'restore', data: big },
      { target: 'mini-jeu', game: GAME, event: 'restore', data: '{oups' }, { target: 'mini-jeu', game: GAME, event: 'restore', data: JSON.stringify({ rev: 99, stars: [3, 'a'] }) },
      { target: 'mini-jeu', game: GAME, event: 'restore', data: JSON.stringify({ rev: 99, max: 5, stars: new Array(60).fill(3) }) },
      { target: 'mini-jeu', game: GAME, event: 'restore', data: 42 }, { target: 'mini-jeu', game: GAME, event: 'restore' },
    ]) await post(page, m);
    assert.equal(await text(page, '#bGo'), 'Continuer · Niveau 7', 'all ignored');
    assert.equal(await stored(page), before);
    // once in a game, nothing is replaced under the player's fingers
    await tapSel(page, '#bGo');
    await playSteps(page, SOL[6].slice(0, 1));
    const g = await state(page);
    await post(page, { target: 'mini-jeu', game: GAME, event: 'restore', data: big });
    const g2 = await state(page);
    assert.deepEqual([g2.level, g2.ops, g2.total], [g.level, g.ops, g.total], 'ignored in a game');
    assert.ok(JSON.parse(await stored(page)).rev < 99);
    await context.close();
    // without any host store the messages work too
    ({ context, page } = await open(undefined, { rawSave: seedSave([3], { rev: 2 }) }));
    await post(page, { target: 'mini-jeu', game: GAME, event: 'restore', data: adv });
    assert.equal(await text(page, '#bGo'), 'Continuer · Niveau 5');
    await context.close();
  });

  // ---------------------------------------------------------------- hygiene
  await test('no network request, no console or page error; file under 150 KB, single file, no external reference', async () => {
    assert.deepEqual(problems, []);
    const size = fs.statSync(FILE).size;
    assert.ok(size < 150 * 1024, 'size ' + size);
    const html = fs.readFileSync(FILE, 'utf8');
    assert.ok(!/(src|href)\s*=\s*["']https?:/i.test(html), 'external reference');
    assert.ok(!/url\(\s*["']?https?:/i.test(html), 'external css url');
    assert.ok(!/fetch\(|XMLHttpRequest|WebSocket|sendBeacon/.test(html), 'network API');
    assert.ok(!/@import|<link /i.test(html), 'external resource');
    console.log(`        file size: ${size} bytes`);
  });

  await browser.close();
  const failed = results.filter(r => !r).length;
  console.log(`\n${results.length - failed}/${results.length} tests passed in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
