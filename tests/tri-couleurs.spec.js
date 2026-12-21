'use strict';
/*
 * Mobile acceptance tests for games/tri-couleurs, lot A (plain node + playwright + node:assert).
 * Run with `npm test`. Set SHOTS=<dir> to also write screenshots.
 * Solutions live in tools/solutions.json (the game never embeds them).
 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

const FILE = process.env.GAME_FILE || path.join(__dirname, '..', 'games', 'tri-couleurs', 'index.html');
const FILE_URL = pathToFileURL(FILE).href;
// Pages are served over (fake) http by default: a file:// origin loses a localStorage write that is followed
// by a reload in about 1 run out of 8 (measured), which made "write, reload, read back" tests flaky.
// opts.file opens the real file:// address (for the tests about "no link without a base").
const URL = 'http://pile.test/tri-couleurs/index.html';
const KEY = 'mj:tri-couleurs:v1';
const SHOTS = process.env.SHOTS || '';
const MOBILE = { hasTouch: true, isMobile: true, deviceScaleFactor: 2 };
const SOL = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'tools', 'solutions.json'), 'utf8'));
const P = n => SOL.levels[n - 1].length;     // moves of the reference solution of level n

// What each world adds, in play order: [cap, empty tubes, short tubes, mystery].
const WORLD_RULES = [
  [4, 2, 0, false], [5, 2, 0, false], [4, 2, 0, true], [4, 1, 1, false], [4, 2, 0, false],
  [4, 1, 0, false], [4, 1, 1, true], [4, 1, 0, true], [5, 1, 0, false], [5, 1, 1, true],
  [4, 1, 1, true], [4, 1, 0, false], [5, 1, 1, false], [5, 1, 1, true], [5, 1, 0, false],   // worlds 11 to 15
];
const MYST_COUNT = () => WORLD_RULES.filter(r => r[3]).length * 20;
const QA = require('../tools/qa/lib');
// Another seed for every simulation: TEST_SEED=5555 node tests/tri-couleurs.spec.js
const SEED = +process.env.TEST_SEED || 90001;
// Fingerprint of the level set, as the game computes it (FNV-1a over the level strings).
const FP = (() => {
  const D = QA.loadAll();
  let h = 0x811c9dc5;
  const str = D.levels.map(l => l.raw).join(',');   // the 200 levels only (decision 19)
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16);
})();
const { runAll } = require('./helpers/analysis');

let browser;
const problems = [];   // console errors, page errors, unexpected requests (all pages)
const results = [];

// Opens the game. opts.save seeds localStorage once (a reload keeps what the game stored);
// opts.config sets window.MJ_CONFIG; opts.hash opens a link. Every message to the host is
// collected in window.__msgs (the page is its own parent here).
async function open(viewport = { width: 360, height: 640 }, opts = {}) {
  const context = await browser.newContext({ ...MOBILE, viewport, ...(opts.extra || {}) });
  if (opts.clock) await context.clock.install({ time: opts.clock });   // a fake clock (Date only matters: time keeps flowing)
  if (opts.hostBox) {   // a host storage kept in node: survives the page (and a fresh browser context)
    await context.exposeFunction('__hostLoad', () => opts.hostBox.load());
    await context.exposeFunction('__hostSave', s => opts.hostBox.save(s));
  }
  if (opts.script) await context.addInitScript(opts.script, opts.arg);
  await context.addInitScript(({ save, key, config }) => {
    window.__msgs = [];
    window.addEventListener('message', e => { if (e.data && e.data.source === 'mini-jeu') window.__msgs.push(e.data); });
    try { if (save && !localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(save)); } catch (e) { /* ignore */ }
    if (config) window.MJ_CONFIG = config;
  }, { save: opts.save ? (opts.rawSave ? opts.save : { fp: FP, ...opts.save }) : null, key: KEY, config: opts.config || null });
  if (!opts.file) await context.route('http://pile.test/**', r => r.fulfill({ status: 200, contentType: 'text/html', body: fs.readFileSync(FILE, 'utf8') }));
  const page = await context.newPage();
  page.on('console', m => { if (m.type() === 'error') problems.push('console.error: ' + m.text()); });
  page.on('pageerror', e => problems.push('pageerror: ' + e.message));
  page.on('request', r => { if (r.url().split('#')[0] !== (opts.file ? FILE_URL : URL)) problems.push('request: ' + r.url()); });
  await page.goto((opts.file ? FILE_URL : URL) + (opts.hash || ''));
  await page.waitForFunction(() => !!window.__game);
  return { context, page };
}
const state = page => page.evaluate(() => window.__game.state());
// messages are delivered asynchronously: let the queue drain before reading them
const allMsgs = page => page.evaluate(() => new Promise(r => setTimeout(() => r(window.__msgs), 40)));
// the 'save' event (durable history) fires at every write: tests about the other events do not see it
const msgs = async page => (await allMsgs(page)).filter(m => m.event !== 'save');
const events = async (page, name) => (await msgs(page)).filter(m => m.event === name);
const tube = (page, i) => page.locator(`[data-tube="${i}"]`);
async function tapMove(page, from, to) {
  await tube(page, from).tap();
  await tube(page, to).tap();
}
// Fast real taps: touchscreen taps at the centre of the tubes (the layout is fixed during a level).
async function tapMoves(page, moves) {
  const c = await page.evaluate(() => [...document.querySelectorAll('[data-tube]')].map(e => {
    const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2];
  }));
  for (const [f, t] of moves) {
    await page.touchscreen.tap(c[f][0], c[f][1]);
    await page.touchscreen.tap(c[t][0], c[t][1]);
  }
}
const playLevel = (page, n) => page.evaluate(([k, sol]) => {
  window.__game.loadLevel(k);
  sol.forEach(([f, t]) => window.__game.applyMove(f, t));
  return window.__game.state();
}, [n, SOL.levels[n - 1]]);
const playToday = page => page.evaluate(sol => {
  const g = window.__game, i = g.state().todayIndex;
  g.loadDaily(i);
  sol[i].forEach(([f, t]) => g.applyMove(f, t));
  return g.state();
}, SOL.daily);
const dateOf = n => new Date(Date.UTC(2026, 0, 1) + n * 864e5).toISOString().slice(0, 10);
const dayNum = n => Math.floor(Date.UTC(2026, 0, 1) / 864e5) + n;
async function shot(page, name) {
  if (!SHOTS) return;
  fs.mkdirSync(SHOTS, { recursive: true });
  await page.waitForTimeout(700);
  await page.screenshot({ path: path.join(SHOTS, name + '.png') });
}
async function test(name, fn) {
  if (process.env.ONLY && !new RegExp(process.env.ONLY).test(name)) return;   // ONLY=<regex>: run some tests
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
const stars = (n, v) => new Array(n).fill(v);

// Pure-JS model of the rules, used to find specific positions (illegal moves, dead ends).
const canMove = (t, caps, a, b) => a !== b && t[a].length > 0 && t[b].length < caps[b] &&
  (t[b].length === 0 || t[b][t[b].length - 1] === t[a][t[a].length - 1]);
function bfs(tubes, caps, goal, limit = 200000) {
  // BFS to the nearest position satisfying goal(tubes) ; returns the move path or null.
  const key = t => t.map(x => x.join('')).join('|');
  const seen = new Set([key(tubes)]);
  let frontier = [{ t: tubes, path: [] }];
  while (frontier.length && seen.size < limit) {
    const next = [];
    for (const node of frontier) {
      if (goal(node.t)) return node.path;
      for (let a = 0; a < node.t.length; a++) for (let b = 0; b < node.t.length; b++) {
        if (!canMove(node.t, caps, a, b)) continue;
        const t = node.t.map(x => x.slice());
        t[b].push(t[a].pop());
        const k = key(t);
        if (seen.has(k)) continue;
        seen.add(k);
        next.push({ t, path: node.path.concat([[a, b]]) });
      }
    }
    frontier = next;
  }
  return null;
}
const done = (t, caps) => t.every((x, i) => x.length === 0 || (x.length === caps[i] && x.every(c => c === x[0])));
const noMove = (t, caps) => { for (let a = 0; a < t.length; a++) for (let b = 0; b < t.length; b++) if (canMove(t, caps, a, b)) return false; return true; };

// A walk of `steps` legal moves that never meets the same position twice and never ends stuck or won.
function selfAvoidingWalk(L, steps) {
  for (let attempt = 1; attempt < 300; attempt++) {
    const t = L.tubes.map(x => x.slice()), seen = new Set(), walk = [];
    const key = u => u.map(x => x.join(',')).join('|');
    let seed = attempt * 7919;
    const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
    seen.add(key(t));
    while (walk.length < steps) {
      const opts = [];
      for (let a = 0; a < t.length; a++) for (let b = 0; b < t.length; b++) {
        if (!canMove(t, L.caps, a, b)) continue;
        const u = t.map(x => x.slice()); u[b].push(u[a].pop());
        if (!seen.has(key(u)) && !done(u, L.caps) && !noMove(u, L.caps)) opts.push([a, b, u]);
      }
      if (!opts.length) break;
      const [a, b, u] = opts[Math.floor(rnd() * opts.length)];
      walk.push([a, b]); seen.add(key(u)); t[b].push(t[a].pop());
    }
    if (walk.length === steps) return walk;
  }
  throw new Error('fixture: no self-avoiding walk');
}

// A winning move list for level L that is longer than `par` (a few random moves, then the shortest way out).
function longerWin(L, par) {
  for (let k = 1; k <= 8; k++) {
    const walk = selfAvoidingWalk(L, k), t = L.tubes.map(x => x.slice());
    walk.forEach(([a, b]) => t[b].push(t[a].pop()));
    const rest = bfs(t, L.caps, u => done(u, L.caps));
    if (rest && walk.length + rest.length > par) return walk.concat(rest);
  }
  throw new Error('fixture: no longer win');
}

// Layout metrics of the current screen.
const measure = (page, sel) => page.evaluate(selector => {
  const de = document.documentElement, b = document.body;
  window.scrollTo(50, 50);
  const r = el => { const q = el.getBoundingClientRect(); return { l: q.left, t: q.top, r: q.right, b: q.bottom, w: q.width, h: q.height }; };
  const vis = el => { const q = el.getBoundingClientRect(); return q.width > 0 && q.height > 0 && getComputedStyle(el).visibility !== 'hidden'; };
  return {
    iw: window.innerWidth, ih: window.innerHeight,
    sw: Math.max(de.scrollWidth, b.scrollWidth), sh: Math.max(de.scrollHeight, b.scrollHeight),
    sx: window.scrollX, sy: window.scrollY,
    vv: window.visualViewport ? window.visualViewport.scale : 1,
    targets: [...document.querySelectorAll(selector)].filter(vis).map(r),
  };
}, sel);
function checkFit(m, tag) {
  assert.ok(m.sw <= m.iw, `${tag}: horizontal scroll (${m.sw} > ${m.iw})`);
  assert.ok(m.sh <= m.ih, `${tag}: vertical scroll (${m.sh} > ${m.ih})`);
  assert.equal(m.sx, 0, tag + ': scrolled x'); assert.equal(m.sy, 0, tag + ': scrolled y');
  assert.equal(m.vv, 1, tag + ': zoomed');
  assert.ok(m.targets.length > 0, tag + ': no target found');
  m.targets.forEach((q, i) => {
    assert.ok(q.w >= 44 && q.h >= 44, `${tag}: target ${i} is ${Math.round(q.w)}x${Math.round(q.h)}`);
    assert.ok(q.l >= -0.5 && q.t >= -0.5 && q.r <= m.iw + 0.5 && q.b <= m.ih + 0.5, `${tag}: target ${i} out of screen`);
  });
}

(async () => {
  browser = await chromium.launch();
  console.log('tri-couleurs (lot A)');

  // ---------------------------------------------------------------- weight, network, data
  await test('file is a single HTML under 150 KB, no external reference, no solutions inside', async () => {
    const size = fs.statSync(FILE).size;
    assert.ok(size < 150 * 1024, `index.html is ${size} bytes`);
    const html = fs.readFileSync(FILE, 'utf8');
    assert.ok(!/(src|href)\s*=\s*["'](https?:)?\/\//i.test(html), 'external src/href found');
    assert.ok(!/url\(\s*["']?(https?:)?\/\//i.test(html), 'external css url found');
    assert.ok(!/@import|<link\b/i.test(html), 'stylesheet link/import found');
    assert.ok(!/SOLUTIONS/.test(html), 'solutions are embedded in the game');
    assert.ok(!/\bfetch\s*\(|XMLHttpRequest|WebSocket|sendBeacon/.test(html), 'network API used');
    console.log(`        size: ${size} bytes (${(size / 1024).toFixed(1)} KB)`);
  });

  await test('hooks: 300 levels in 15 worlds, 120 daily levels, world rules, curve shape, no solutions in __game', async () => {
    const { context, page } = await open();
    const info = await page.evaluate(() => ({
      levels: window.__game.levels, daily: window.__game.daily, solutions: window.__game.solutions,
      fns: ['loadLevel', 'loadDaily', 'applyMove', 'setToday', 'state'].map(k => typeof window.__game[k]),
      st: window.__game.state(),
    }));
    assert.equal(info.levels.length, 300);
    assert.equal(info.daily.length, 120);
    assert.equal(info.solutions, undefined, '__game.solutions must be gone');
    assert.deepEqual(info.fns, new Array(5).fill('function'));
    for (const k of ['level', 'tubes', 'moves', 'won']) assert.ok(k in info.st, 'state() lacks ' + k);
    assert.equal(info.st.level, 1, 'fresh start is level 1');
    assert.equal(SOL.levels.length, 300);
    assert.equal(SOL.daily.length, 120);

    // consistency of every level / daily level
    const all = info.levels.concat(info.daily);
    const seen = new Set();
    all.forEach((l, i) => {
      const tag = i < 300 ? 'level ' + (i + 1) : 'daily ' + (i - 300);
      const count = {};
      l.tubes.flat().forEach(c => { count[c] = (count[c] || 0) + 1; });
      for (const c in count) assert.equal(count[c], l.cap, `${tag}: colour ${c} count`);
      assert.ok(Object.keys(count).every(c => +c >= 0 && +c <= 9), tag + ': colour out of the 10 available');
      assert.equal(l.caps.length, l.tubes.length);
      l.tubes.forEach((t, k) => assert.ok(t.length <= l.caps[k], `${tag}: tube ${k} over capacity`));
      const key = l.tubes.map((t, k) => l.caps[k] + t.join(',')).sort().join('|');
      assert.ok(!seen.has(key), tag + ': duplicate');
      seen.add(key);
      {
        assert.ok(l.tubes.every(t => t.length === 0 || new Set(t).size > 1 || t.length < 3), tag + ': looks sorted');
      }
    });
    // world rules: tall tubes, empty tubes, short tube, mystery, colour count
    let maxColors = 0;
    info.levels.forEach((l, i) => {
      const w = Math.floor(i / 20);
      if (i < 5) { assert.ok(l.cap === (i < 2 ? 3 : l.cap) && (l.cap === 3 || l.cap === 4), `level ${i + 1}: the first levels are 3 or 4 high`); return; }
      const [cap, empty, short, myst] = WORLD_RULES[w];
      assert.equal(l.cap, cap, `level ${i + 1}: height`);
      assert.equal(l.tubes.filter((t, k) => !t.length && l.caps[k] === cap).length, empty, `level ${i + 1}: empty tubes`);
      assert.equal(l.caps.filter(c => c < cap).length, short, `level ${i + 1}: short tubes`);
      if (short) assert.ok(l.caps.every(c => c === cap || c === 2));
      assert.equal(l.mystery, myst, `level ${i + 1}: mystery`);
      maxColors = Math.max(maxColors, new Set(l.tubes.flat()).size);
    });
    assert.equal(maxColors, 10, 'ten colours are used');
    info.daily.forEach((l, i) => assert.ok(!l.mystery && l.cap === 4 && l.caps.every(c => c === 4), `daily ${i}: plain level`));
    // solutions agree with the levels
    info.levels.forEach((l, i) => assert.equal(SOL.levels[i].length, l.par, `level ${i + 1}: par = solution length`));
    info.daily.forEach((l, i) => assert.equal(SOL.daily[i].length, l.par, `daily ${i}: par = solution length`));
    // sawtooth: the 20th is the hardest of its world, the first is gentle, breathers inside the world
    const pars = info.levels.map(l => l.par);
    for (let w = 0; w < 15; w++) {
      const p = pars.slice(w * 20, w * 20 + 20);
      assert.equal(Math.max(...p), p[19], `world ${w + 1}: level 20 is not the hardest (${p})`);
      assert.equal(p.filter(x => x === p[19]).length, 1, `world ${w + 1}: hardest level is not unique`);
      let breathers = 0;
      for (let i = 1; i < 20; i++) if (p[i] < p[i - 1]) breathers++;
      assert.ok(breathers >= 2, `world ${w + 1}: no breathing space (${p})`);
      assert.ok(Math.max(...p.slice(0, 5)) < p[19]);
    }
    const dpars = info.daily.map(l => l.par);
    console.log(`        pars: world 1 ${pars.slice(0, 20)} | world 10 ${pars.slice(180)} | daily ${Math.min(...dpars)}-${Math.max(...dpars)}`);
    await context.close();
  });

  // ---------------------------------------------------------------- level quality (decisions after the level QA)
  // Independent recount on the data embedded in the game file: first moves and optimal length with the
  // QA solver, win rate of a random player with another implementation and other seeds.
  const DATA = QA.loadAll();
{   // worlds 11 to 15 sit in their own block (MORE); the QA loader only knows the first 200
  const more = /var MORE=\[([\s\S]*?)\];/.exec(fs.readFileSync(FILE, 'utf8'));
  if (more) DATA.levels = DATA.levels.concat(JSON.parse('[' + more[1] + ']').map(QA.decode));
}
  const ALL = DATA.levels.map((l, i) => ({ id: 'N' + (i + 1), n: i + 1, w: Math.floor(i / 20), pos: i % 20, l, par: DATA.sol.levels[i].length }))
    .concat(DATA.daily.map((l, i) => ({ id: 'J' + i, daily: true, l, par: DATA.sol.daily[i].length })));
  let measured = null;
  const recount = async () => {
    if (measured) return measured;
    const t = Date.now();
    const myst = ALL.filter(x => x.l.mystery);
    const [first, win, opt, att, two] = await Promise.all([
      runAll(ALL.map(x => ({ type: 'first', id: x.id, raw: x.l.raw }))),
      runAll(ALL.map((x, k) => ({ type: 'win', id: x.id, raw: x.l.raw, par: x.par, seed: SEED + 17 * k, games: 800 }))),
      runAll(ALL.map(x => ({ type: 'opt', id: x.id, raw: x.l.raw, maxNodes: 400000 }))),
      runAll(ALL.map((x, k) => ({ type: 'att', id: x.id, raw: x.l.raw, seed: SEED + 4001 + 31 * k, games: x.daily ? 100 : 300 }))),
      runAll(myst.map(x => ({ type: 'two', id: x.id, raw: x.l.raw }))),
    ]);
    const twoById = {};
    two.forEach(r => { twoById[r.id] = r; });
    measured = ALL.map((x, k) => ({ ...x, first: first[k], win: win[k].win, opt: opt[k], att: att[k].win, two: twoById[x.id] || null, d: x.par + 40 * (1 - win[k].win) }));
    console.log(`        recount of ${ALL.length} levels: ${((Date.now() - t) / 1000).toFixed(0)} s`);
    return measured;
  };
  const median = a => { const v = a.slice().sort((x, y) => x - y), m = v.length >> 1; return v.length % 2 ? v[m] : (v[m - 1] + v[m]) / 2; };

  await test('decision 1: no trap at the first move (<= 25 % of first moves lose, 0 % for the first 3 levels of a world and for mystery levels)', async () => {
    const M = await recount();
    const worst = {};
    M.forEach(x => {
      assert.equal(x.first.unknown, 0, `${x.id}: a first move could not be decided`);
      const frac = x.first.fatal / x.first.legal;
      const limit = x.daily ? 0.25 : (x.pos < 3 || x.l.mystery) ? 0 : 0.25;
      assert.ok(frac <= limit, `${x.id}: ${x.first.fatal}/${x.first.legal} first moves lose (limit ${limit * 100} %)`);
      if (!x.daily) worst[x.w] = Math.max(worst[x.w] || 0, frac);
    });
    console.log('        worst first-move trap per world: ' + Object.keys(worst).map(w => `${+w + 1}:${Math.round(worst[w] * 100)}%`).join(' '));
  });

  await test('decision 2: the measured difficulty (length + random-player win rate) climbs in steps with breathers, worlds never get easier', async () => {
    const M = (await recount()).filter(x => !x.daily);
    const TOL = 1.5;                                       // sampling noise of the recount
    const med = [];
    for (let w = 0; w < 15; w++) {
      const W = M.slice(w * 20, w * 20 + 20), d = W.map(x => x.d);
      med.push(median(d));
      assert.ok(d[19] >= Math.max(...d) - TOL, `world ${w + 1}: level 20 is not the hardest (${d.map(Math.round)})`);
      assert.equal(Math.max(...W.map(x => x.par)), W[19].par, `world ${w + 1}: level 20 is not the longest`);
      for (let i = 0; i < 20; i++) {
        const prev = w * 20 + i > 0 ? M[w * 20 + i - 1].d : null;
        if (prev === null) continue;
        const x = d[i];
        if (i < 19) assert.ok(x <= Math.max(prev * 1.25, prev + 3) + TOL, `level ${w * 20 + i + 1}: difficulty ${x.toFixed(1)} after ${prev.toFixed(1)} (peak of more than 25 %)`);
        if (i % 5 === 0 && !(w === 0 && i < 10)) assert.ok(x < prev + TOL, `level ${w * 20 + i + 1}: no breather (${x.toFixed(1)} after ${prev.toFixed(1)})`);
        else if (i < 19) assert.ok(x > prev - TOL, `level ${w * 20 + i + 1}: difficulty drops inside a rising run`);
      }
    }
    for (let w = 1; w < 15; w++) {
      assert.ok(med[w] >= med[w - 1], `median of world ${w + 1} (${med[w].toFixed(1)}) is below world ${w} (${med[w - 1].toFixed(1)})`);
      assert.ok(med[w] <= 1.3 * med[w - 1], `median of world ${w + 1} (${med[w].toFixed(1)}) is more than 30 % above world ${w} (${med[w - 1].toFixed(1)})`);
    }
    console.log('        median difficulty per world: ' + med.map(m => m.toFixed(0)).join(' '));
  });

  await test('decision 3 and 12: daily levels are homogeneous (random player wins 28 % to 57 %, a margin inside the 25-60 % of the spec)', async () => {
    const D = (await recount()).filter(x => x.daily);
    assert.equal(D.length, 120);
    D.forEach(x => assert.ok(x.win >= 0.28 && x.win <= 0.57, `${x.id}: random player wins ${(100 * x.win).toFixed(1)} %`));
    console.log(`        daily win rates: ${Math.round(100 * Math.min(...D.map(x => x.win)))}-${Math.round(100 * Math.max(...D.map(x => x.win)))} %`);
  });

  await test('decision 4: the star reference is the shortest solution (A* recount)', async () => {
    const M = await recount();
    let proven = 0;
    M.forEach(x => {
      if (x.opt.status !== 'solved') return;
      proven++;
      assert.ok(x.par <= x.opt.len, `${x.id}: reference ${x.par} is longer than the optimum ${x.opt.len}`);
      assert.equal(x.par, x.opt.len, `${x.id}: reference ${x.par} is shorter than the optimum ${x.opt.len}?!`);
    });
    assert.equal(proven, M.length, `only ${proven}/${M.length} optima could be recomputed`);
    console.log(`        optimum recomputed and equal to the reference on ${proven}/${M.length} levels`);
  });

  // ---------------------------------------------------------------- every level is winnable
  await test('all 300 levels and 120 daily levels are won by replaying their solution (applyMove)', async () => {
    const { context, page } = await open();
    const r = await page.evaluate(sol => {
      const g = window.__game, bad = [];
      sol.levels.forEach((s, i) => {
        const s0 = g.loadLevel(i + 1);
        if (s0.won || s0.moves !== 0) bad.push('level ' + (i + 1) + ' not fresh');
        s.forEach(([f, t], k) => { if (!g.applyMove(f, t)) bad.push('level ' + (i + 1) + ' move ' + k + ' refused'); });
        const st = g.state();
        const caps = st.caps;
        if (!st.won) bad.push('level ' + (i + 1) + ' not won');
        if (st.moves !== s.length) bad.push('level ' + (i + 1) + ' moves ' + st.moves);
        if (st.stars !== 3) bad.push('level ' + (i + 1) + ' stars ' + st.stars);
        if (!st.tubes.every((t, k) => !t.length || (t.length === caps[k] && new Set(t).size === 1))) bad.push('level ' + (i + 1) + ' tubes not sorted');
        if (g.applyMove(0, 1)) bad.push('level ' + (i + 1) + ' accepts moves after the win');
      });
      sol.daily.forEach((s, i) => {
        g.loadDaily(i);
        s.forEach(([f, t], k) => { if (!g.applyMove(f, t)) bad.push('daily ' + i + ' move ' + k + ' refused'); });
        const st = g.state();
        if (!st.won || st.moves !== s.length) bad.push('daily ' + i + ' not won');
      });
      return bad;
    }, SOL);
    assert.deepEqual(r, []);
    const m = await msgs(page);
    assert.equal(m.filter(x => x.event === 'level_complete').length, 300);
    await context.close();
  });

  await test('real taps win one level per world (all mechanics: tall, one empty tube, short, mystery)', async () => {
    const { context, page } = await open();
    const picks = [...Array(15).keys()].map(w => w * 20 + 1).concat(300);   // first level of each world + the last one
    for (const n of picks) {
      const s0 = await page.evaluate(k => window.__game.loadLevel(k), n);
      assert.equal(s0.level, n);
      assert.equal(await page.locator('[data-tube]').count(), s0.tubes.length);
      const sol = SOL.levels[n - 1];
      await tapMoves(page, sol.slice(0, -1));
      assert.equal((await state(page)).won, false, `level ${n} won too early`);
      await tapMoves(page, sol.slice(-1));
      const s = await state(page);
      assert.equal(s.won, true, `level ${n} not won by taps`);
      assert.equal(s.moves, sol.length);
      assert.equal(s.stars, 3);
      await page.locator('#win').waitFor({ state: 'visible' });
      assert.equal(await page.locator('#wStars svg.on').count(), 3);
      assert.equal((await page.locator('#wMoves').textContent()).trim(), String(sol.length));
    }
    await context.close();
  });

  await test('real taps win a daily level', async () => {
    const { context, page } = await open();
    await page.evaluate(() => window.__game.setToday('2026-02-10'));
    const i = (await state(page)).todayIndex;
    await page.evaluate(k => window.__game.loadDaily(k), i);
    await tapMoves(page, SOL.daily[i]);
    const s = await state(page);
    assert.equal(s.won, true);
    assert.equal(s.mode, 'daily');
    await page.locator('#win').waitFor({ state: 'visible' });
    assert.equal((await page.locator('#bNext').textContent()).trim(), 'Accueil');
    await context.close();
  });

  // ---------------------------------------------------------------- mechanics
  await test('mystery: a hidden ball shows no colour and no symbol, is revealed when uncovered and stays revealed', async () => {
    const { context, page } = await open();
    const n = 41;                                           // first level of the first mystery world
    const s0 = await page.evaluate(k => window.__game.loadLevel(k), n);
    assert.equal(s0.mystery, true);
    assert.deepEqual(s0.hidden, s0.tubes.map(t => Math.max(0, t.length - 1)), 'only the top ball is visible');
    const dom = () => page.evaluate(() => ({
      hid: [...document.querySelectorAll('.ball.hid')].map(e => ({ look: e.className + '|' + e.innerHTML, style: e.getAttribute('style') })),
      open: [...document.querySelectorAll('.ball:not(.hid)')].map(e => ({ look: e.innerHTML, style: e.getAttribute('style') })),
      labels: [...document.querySelectorAll('[data-tube]')].map(e => e.getAttribute('aria-label')),
    }));
    let d = await dom();
    const sumHidden = s => s.hidden.reduce((a, b) => a + b, 0);
    assert.equal(d.hid.length, sumHidden(s0));
    assert.equal(new Set(d.hid.map(h => h.look)).size, 1, 'hidden balls must all look the same (no colour, no symbol leaked)');
    assert.ok(d.hid.every(h => !/background/.test(h.style)), 'hidden ball carries a colour style');
    assert.ok(!/fill="#/.test(d.hid[0].look), 'hidden ball carries a symbol fill');
    assert.ok(d.open.every(h => /background/.test(h.style) && /<path/.test(h.look)));
    assert.equal(d.open.length, s0.tubes.filter(t => t.length).length, 'one visible ball per tube');
    // the aria labels name only the top ball
    d.labels.forEach((l, i) => assert.ok((l.match(/, (rouge|bleu|jaune|vert|violet|orange|rose|turquoise|gris|citron)\b/g) || []).length <= 1, 'label leaks: ' + l));

    // Play the solution: hidden never grows (a revealed ball stays revealed, even when covered or after undo)
    const sol = SOL.levels[n - 1];
    let prev = sumHidden(s0);
    let reveals = 0;
    for (const [f, t] of sol.slice(0, 12)) {
      await page.evaluate(([a, b]) => window.__game.applyMove(a, b), [f, t]);
      const s = await state(page);
      assert.ok(sumHidden(s) <= prev, 'a ball was hidden again');
      s.tubes.forEach((tb, i) => assert.ok(s.hidden[i] <= Math.max(0, tb.length - 1), 'top ball must be visible'));
      if (sumHidden(s) < prev) reveals++;
      prev = sumHidden(s);
      d = await dom();
      assert.equal(d.hid.length, prev, 'DOM and state agree on the hidden balls');
      assert.ok(d.hid.every(h => h.look === d.hid[0].look && !/background/.test(h.style)));
    }
    assert.ok(reveals >= 1, 'no ball was revealed by the first moves');
    for (let k = 0; k < 12; k++) await page.locator('#bUndo').tap();
    let s = await state(page);
    assert.equal(s.moves, 0);
    assert.equal(sumHidden(s), prev, 'undo keeps revealed balls revealed');
    assert.deepEqual(s.tubes, s0.tubes);
    // Restart keeps what was revealed
    const revealed = s.hidden.slice();
    await page.evaluate(([a, b]) => window.__game.applyMove(a, b), sol[0]);
    await page.locator('#bReset').tap();
    s = await state(page);
    assert.deepEqual(s.hidden, revealed, 'restart must not hide the balls again');
    assert.deepEqual(s.tubes, s0.tubes);
    // A full solution wins and shows every ball
    await page.evaluate(sl => sl.forEach(([f, t]) => window.__game.applyMove(f, t)), sol);
    s = await state(page);
    assert.equal(s.won, true);
    assert.equal((await page.locator('.ball.hid').count()), 0, 'win reveals every ball');
    await shot(page, 'mystery-won');
    await context.close();
  });

  await test('short tube: holds 2 balls, refuses a third one (state and taps)', async () => {
    const { context, page } = await open();
    const levels = await page.evaluate(() => window.__game.levels);
    const n = 61;                                           // first level of the short-tube world
    const L = levels[n - 1];
    const s = L.caps.findIndex(c => c < L.cap);
    assert.ok(s >= 0 && L.caps[s] === 2, 'fixture: a tube of capacity 2');
    // find two balls of one colour in the short tube and a third one ready on top of another tube
    const path = bfs(L.tubes.map(t => t.slice()), L.caps, t => t[s].length === 2 && t[s][0] === t[s][1] &&
      t.some((x, i) => i !== s && x.length && x[x.length - 1] === t[s][0]) && !noMove(t, L.caps));
    assert.ok(path, 'fixture: position with a full short tube and a matching third ball');
    await page.evaluate(k => window.__game.loadLevel(k), n);
    await tapMoves(page, path);
    let st = await state(page);
    assert.equal(st.tubes[s].length, 2);
    assert.equal(await page.locator('.tube.short').count(), 1, 'the short tube is drawn differently');
    const src = st.tubes.findIndex((x, i) => i !== s && x.length && x[x.length - 1] === st.tubes[s][0]);
    assert.equal(await page.evaluate(([a, b]) => window.__game.applyMove(a, b), [src, s]), false, 'applyMove refuses');
    await tapMove(page, src, s);                            // third ball by tapping
    st = await state(page);
    assert.equal(st.tubes[s].length, 2, 'a third ball got in');
    assert.match(await page.locator('#msg').textContent(), /court|plein/i);
    await tube(page, src).tap();                            // put the ball back down
    assert.equal((await state(page)).selected, -1);
    // a short tube never counts as "done"
    assert.equal(await page.locator('.tube.short.done').count(), 0);
    await shot(page, 'short-tube');
    await context.close();
  });

  await test('the 10 colours have 10 distinct symbols and colours', async () => {
    const { context, page } = await open();
    // find a level that uses colour 9 and make sure all its colours are drawn differently
    const all = await page.evaluate(() => window.__game.levels);
    const n = all.findIndex(l => new Set(l.tubes.flat()).size === 10) + 1;
    assert.ok(n > 0, 'fixture: a level with 10 colours');
    await page.evaluate(k => window.__game.loadLevel(k), n);
    const st = await state(page);
    assert.equal(new Set(st.tubes.flat()).size, 10, 'fixture: 10 colours on screen');
    const balls = await page.evaluate(() => [...document.querySelectorAll('.ball')].map(e => ({
      bg: e.style.background, d: e.querySelector('path').getAttribute('d'),
    })));
    assert.equal(new Set(balls.map(b => b.bg)).size, 10);
    assert.equal(new Set(balls.map(b => b.d)).size, 10);
    await context.close();
  });

  await test('illegal moves (other colour, full tube, empty source) leave the state untouched', async () => {
    const { context, page } = await open();
    const levels = await page.evaluate(() => window.__game.levels);
    const pickN = levels.findIndex((l, i) => i >= 3 && l.cap === 4 && l.tubes.some(t => !t.length) &&
      l.tubes.some((t, a) => l.tubes.some((u, b) => a !== b && t.length === l.cap && u.length === l.cap && t[l.cap - 1] === u[l.cap - 1]))) + 1;
    assert.ok(pickN > 3, 'fixture: a level with two full tubes with the same top colour and an empty tube');
    const L = levels[pickN - 1];                            // every non-empty tube is full at start
    const full = L.tubes.findIndex((t, a) => t.length === L.cap && L.tubes.some((u, b) => a !== b && u.length === L.cap && u[L.cap - 1] === t[L.cap - 1]));
    const sameTopFull = L.tubes.findIndex((t, i) => i !== full && t.length === L.cap && t[t.length - 1] === L.tubes[full][L.cap - 1]);
    assert.ok(sameTopFull >= 0, 'fixture: need two full tubes with the same top colour');
    const before = await page.evaluate(k => window.__game.loadLevel(k), pickN);
    await tapMove(page, full, sameTopFull);                 // same colour but full tube
    let s = await state(page);
    assert.deepEqual(s.tubes, before.tubes);
    assert.equal(s.moves, 0);
    await tube(page, full).tap();                           // put the ball back down
    assert.equal((await state(page)).selected, -1);
    const empty = L.tubes.findIndex(t => !t.length);
    await tapMove(page, full, empty);                       // legal: frees one slot in `full`
    const mid = await state(page);
    assert.equal(mid.moves, 1);
    const other = mid.tubes.findIndex((t, i) => i !== full && t.length &&
      t[t.length - 1] !== mid.tubes[full][mid.tubes[full].length - 1]);
    assert.ok(mid.tubes[full].length < L.cap && other >= 0);
    assert.ok(!canMove(mid.tubes, mid.caps, other, full));
    await tapMove(page, other, full);                       // room, but wrong colour
    s = await state(page);
    assert.deepEqual(s.tubes, mid.tubes);
    assert.equal(s.moves, 1);
    assert.ok((await page.locator('#msg').textContent()).length > 0, 'the refusal is explained');
    await tube(page, other).tap();
    const empty2 = mid.tubes.findIndex(t => !t.length);
    await tube(page, empty2).tap();                         // empty tube with nothing in hand
    s = await state(page);
    assert.deepEqual(s.tubes, mid.tubes);
    assert.equal(s.selected, -1);
    await context.close();
  });

  await test('undo restores the previous state (unlimited), restart restores the level', async () => {
    const { context, page } = await open();
    const sol = SOL.levels[3];
    const trail = [await page.evaluate(() => window.__game.loadLevel(4))];
    assert.ok(await page.locator('#bUndo').isDisabled());
    for (const [from, to] of sol.slice(0, 8)) {
      await tapMove(page, from, to);
      trail.push(await state(page));
    }
    assert.equal(trail[8].moves, 8);
    for (let k = 7; k >= 0; k--) {                          // undo all the way back
      await page.locator('#bUndo').tap();
      const s = await state(page);
      assert.deepEqual(s.tubes, trail[k].tubes, 'undo to step ' + k);
      assert.equal(s.moves, k);
    }
    assert.ok(await page.locator('#bUndo').isDisabled());
    for (const [from, to] of sol.slice(0, 5)) await tapMove(page, from, to);
    assert.notDeepEqual((await state(page)).tubes, trail[0].tubes);
    await page.locator('#bReset').tap();
    const s = await state(page);
    assert.deepEqual(s.tubes, trail[0].tubes);
    assert.equal(s.moves, 0);
    assert.equal(s.level, 4);
    await context.close();
  });

  for (const [label, from, to] of [['first levels', 1, 20], ['short-tube levels', 61, 80], ['mystery levels', 141, 160]]) {
    await test(`dead end (${label}): the game says so and offers undo / restart`, async () => {
      const { context, page } = await open();
      const levels = await page.evaluate(() => window.__game.levels);
      let n = -1, dead = null;
      for (let i = from - 1; i < to && !dead; i++) {
        dead = bfs(levels[i].tubes, levels[i].caps, t => !done(t, levels[i].caps) && noMove(t, levels[i].caps));
        n = i + 1;
      }
      assert.ok(dead, 'no dead end found in ' + label);
      await page.evaluate(k => window.__game.loadLevel(k), n);
      await tapMoves(page, dead);
      let s = await state(page);
      assert.equal(s.stuck, true);
      assert.equal(s.won, false);
      assert.match(await page.locator('#msg').textContent(), /aucun coup possible/i);
      assert.ok(await page.locator('#msg').isVisible());
      assert.ok(await page.locator('#bUndo').isEnabled());
      assert.ok(await page.locator('#bReset').isEnabled());
      if (from === 1) await shot(page, 'dead-end-360x640');
      await page.locator('#bUndo').tap();
      s = await state(page);
      assert.equal(s.stuck, false);
      assert.equal(s.moves, dead.length - 1);
      assert.doesNotMatch(await page.locator('#msg').textContent(), /aucun coup/i);
      await context.close();
    });
  }

  // ---------------------------------------------------------------- review fixes
  await test('long press: a touch held 800 ms taps once, on the start tube and on the end tube', async () => {
    const { context, page } = await open();
    const cdp = await context.newCDPSession(page);
    const c = await page.evaluate(() => [...document.querySelectorAll('[data-tube]')].map(e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }));
    const press = async (i, ms) => {
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: c[i][0], y: c[i][1] }] });
      await page.waitForTimeout(ms);
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await page.waitForTimeout(150);
    };
    await page.evaluate(() => window.__game.loadLevel(1));
    const [from, to] = SOL.levels[0][0];
    const before = await state(page);
    await press(from, 800);
    let s = await state(page);
    assert.equal(s.selected, from, 'the ball must stay lifted after a long press on the start tube');
    await press(to, 800);
    s = await state(page);
    assert.equal(s.moves, 1, 'one move');
    assert.equal(s.selected, -1);
    assert.notDeepEqual(s.tubes, before.tubes);
    assert.equal(s.tubes[to].length, before.tubes[to].length + 1, 'the dropped ball stays dropped');
    await context.close();
  });

  await test('midnight: a daily level started on day J and won on J+1 counts for J', async () => {
    const { context, page } = await open();
    await page.evaluate(d => window.__game.setToday(d), dateOf(0));
    await playToday(page);                                       // series: 1
    await page.evaluate(d => window.__game.setToday(d), dateOf(1));
    const idx = (await state(page)).todayIndex;
    await page.evaluate(k => window.__game.loadDaily(k), idx);
    const sol = SOL.daily[idx];
    await page.evaluate(m => m.forEach(([f, t]) => window.__game.applyMove(f, t)), sol.slice(0, -1));
    await page.evaluate(d => window.__game.setToday(d), dateOf(2));    // midnight passes while playing
    let s = await state(page);
    assert.equal(s.streak, 1, 'the series is not broken while the level of the day before is still being played');
    await page.evaluate(m => window.__game.applyMove(m[0], m[1]), sol[sol.length - 1]);
    s = await state(page);
    assert.equal(s.won, true);
    assert.equal(s.streak, 2, 'counted, not an "entraînement"');
    assert.equal(s.lastDay, dayNum(1));
    const dc = await events(page, 'daily_complete');
    assert.deepEqual(dc.map(e => [e.day, e.streak]), [[dayNum(0), 1], [dayNum(1), 2]]);
    assert.equal((await events(page, 'streak_lost')).length, 0);
    await page.locator('#win').waitFor({ state: 'visible' });
    assert.match(await page.locator('#wRec').textContent(), /Série\u00a0: 2/);
    // and the new day's level is still to be played
    await page.locator('#bNext').tap();
    assert.match(await page.locator('#hDailyT').textContent(), /pas encore joué/i);
    await context.close();
  });

  await test('opening a challenge never changes the saved run (level, game in progress); only a win writes', async () => {
    const hist = SOL.levels[11].slice(0, 6);
    const save = { level: 12, max: 12, stars: stars(11, 3), best: stars(11, 20), cur: { level: 12, hist } };
    const { context, page } = await open({ width: 360, height: 640 }, { save, hash: `#defi-3-${P(3) + 4}` });
    let s = await state(page);
    assert.equal(s.level, 3);
    assert.equal(s.challenge.target, P(3) + 4);
    const stored = () => page.evaluate(k => JSON.parse(localStorage.getItem(k)), KEY);
    let st = await stored();
    assert.equal(st.level, 12);
    assert.equal(st.max, 12);
    assert.deepEqual(st.cur, { level: 12, hist });
    await tapMoves(page, SOL.levels[2].slice(0, 4));            // playing the challenge does not touch it either
    st = await stored();
    assert.deepEqual(st.cur, { level: 12, hist });
    assert.equal(st.level, 12);
    // go home: "Continuer" still resumes level 12 with its 6 moves
    await page.locator('#bHome').tap();
    assert.match(await page.locator('#bGo').textContent(), /Niveau 12/);
    await page.locator('#bGo').tap();
    await page.locator('#bLeave').tap();                       // the challenge in progress is given up (decision 21)
    s = await state(page);
    assert.equal(s.level, 12);
    assert.equal(s.moves, 6);
    assert.equal(s.challenge, null);
    await context.close();

    // a win on an unlocked level writes its stars and nothing about the run
    const b = await open({ width: 360, height: 640 }, { save, hash: `#defi-3-${P(3) + 4}` });
    await tapMoves(b.page, SOL.levels[2]);
    await b.page.locator('#win').waitFor({ state: 'visible' });
    const w = await b.page.evaluate(k => JSON.parse(localStorage.getItem(k)), KEY);
    assert.equal(w.level, 12, 'the run in progress is not moved by a challenge win');
    assert.deepEqual(w.cur, { level: 12, hist });
    assert.equal(w.stars[2], 3);
    assert.ok(w.badges.includes('defi'));
    await b.context.close();
  });

  await test('resume move by move after a reload: daily level, mystery level (revealed balls), challenge (even locked)', async () => {
    // daily level (real date: a reload loses the simulated one)
    let { context, page } = await open();
    const idx = (await state(page)).todayIndex;
    await page.evaluate(k => window.__game.loadDaily(k), idx);
    await page.evaluate(m => m.forEach(([f, t]) => window.__game.applyMove(f, t)), SOL.daily[idx].slice(0, 5));
    const mid = await state(page);
    assert.equal(mid.moves, 5);
    await page.reload();
    await page.waitForFunction(() => !!window.__game);
    assert.equal((await state(page)).screen, 'home');
    await page.locator('#bDaily').tap();
    let s = await state(page);
    assert.equal(s.mode, 'daily');
    assert.equal(s.moves, 5);
    assert.deepEqual(s.tubes, mid.tubes);
    await page.locator('#bUndo').tap();
    assert.equal((await state(page)).moves, 4, 'undo works after the resume');
    await context.close();

    // mystery level
    ({ context, page } = await open());
    await page.evaluate(k => window.__game.loadLevel(k), 41);
    const first = await state(page);
    await page.evaluate(m => m.forEach(([f, t]) => window.__game.applyMove(f, t)), SOL.levels[40].slice(0, 8));
    const m1 = await state(page);
    assert.ok(m1.hidden.reduce((a, b) => a + b, 0) < first.hidden.reduce((a, b) => a + b, 0), 'fixture: something was revealed');
    await page.reload();
    await page.waitForFunction(() => !!window.__game);
    await page.locator('#bGo').tap();
    s = await state(page);
    assert.equal(s.moves, 8);
    assert.deepEqual(s.tubes, m1.tubes);
    assert.deepEqual(s.hidden, m1.hidden, 'revealed balls are still revealed after the reload');
    assert.equal(await page.locator('.ball.hid').count(), s.hidden.reduce((a, b) => a + b, 0));
    for (let k = 0; k < 8; k++) await page.locator('#bUndo').tap();
    await page.reload();                                         // even back to move 0, then a reload
    await page.waitForFunction(() => !!window.__game);
    await page.locator('#bGo').tap();
    assert.deepEqual((await state(page)).hidden, m1.hidden);
    await context.close();

    // challenge on a locked level
    ({ context, page } = await open({ width: 360, height: 640 }, { hash: `#defi-7-${P(7) + 6}` }));
    await tapMoves(page, SOL.levels[6].slice(0, 5));
    const c1 = await state(page);
    await page.reload();
    await page.waitForFunction(() => !!window.__game);
    s = await state(page);
    assert.equal(s.screen, 'game');
    assert.equal(s.level, 7);
    assert.equal(s.moves, 5);
    assert.deepEqual(s.tubes, c1.tubes);
    assert.equal(s.challenge.target, P(7) + 6);
    assert.match(await page.locator('#chal').textContent(), new RegExp('Objectif\u00a0: ' + (P(7) + 6)));
    const st = await page.evaluate(k => JSON.parse(localStorage.getItem(k)), KEY);
    assert.equal(st.level, 1); assert.equal(st.max, 1);
    await tapMoves(page, SOL.levels[6].slice(5));
    await page.locator('#win').waitFor({ state: 'visible' });
    await page.reload();                                         // won: nothing left to resume
    await page.waitForFunction(() => !!window.__game);
    assert.equal((await state(page)).screen, 'home');
    await context.close();
  });

  await test('badly started game: a discreet message after 2x the reference, or after 3 returns to a known position', async () => {
    const { context, page } = await open();
    const levels = await page.evaluate(() => window.__game.levels);
    // (a) a long game with no repeated position
    const n = 22, L = levels[n - 1], par = SOL.levels[n - 1].length;
    const walk = selfAvoidingWalk(L, 2 * par + 1);
    await page.evaluate(k => window.__game.loadLevel(k), n);
    await page.evaluate(m => m.forEach(([a, b]) => window.__game.applyMove(a, b)), walk.slice(0, 2 * par));
    assert.doesNotMatch(await page.locator('#msg').textContent(), /mal engagée/, 'no message at exactly 2x');
    await page.evaluate(m => window.__game.applyMove(m[0], m[1]), walk[2 * par]);
    assert.match(await page.locator('#msg').textContent(), /mal engagée.*Annule.*recommence/i);
    assert.ok(await page.locator('#bUndo').isEnabled());
    await shot(page, 'nudge');

    // (b) three returns to a known position, well under 2x the reference
    let cyc = null;
    for (let i = 3; i < 60 && !cyc; i++) {
      const l = levels[i], e = l.tubes.findIndex((x, k) => !x.length && l.caps[k] === l.cap);
      const a = l.tubes.findIndex(x => x.length >= 2 && x[x.length - 1] === x[x.length - 2]);
      if (e >= 0 && a >= 0 && SOL.levels[i].length >= 8) cyc = { n: i + 1, a, e };
    }
    assert.ok(cyc, 'fixture: a level where a ball can go to the empty tube and back');
    await page.evaluate(k => window.__game.loadLevel(k), cyc.n);
    const go = (x, y) => page.evaluate(([f, t]) => window.__game.applyMove(f, t), [x, y]);
    await go(cyc.a, cyc.e);                                 // new position
    await go(cyc.e, cyc.a);                                 // back to the start: 1st return
    await go(cyc.a, cyc.e);                                 // 2nd
    assert.doesNotMatch(await page.locator('#msg').textContent(), /mal engagée/);
    await go(cyc.e, cyc.a);                                 // 3rd return to a known position
    assert.match(await page.locator('#msg').textContent(), /mal engagée/);
    assert.ok((await state(page)).moves <= 2 * SOL.levels[cyc.n - 1].length, 'under 2x the reference');

    // (c) undo then redo is not a return
    await page.evaluate(k => window.__game.loadLevel(k), cyc.n);
    for (let k = 0; k < 5; k++) {
      await page.evaluate(([a, e]) => window.__game.applyMove(a, e), [cyc.a, cyc.e]);
      await page.locator('#bUndo').tap();
    }
    assert.doesNotMatch(await page.locator('#msg').textContent(), /mal engagée/, 'undo/redo must not trigger the message');
    await context.close();
  });

  await test('mystery: Rejouer and any new game of a level hide the balls again; one game keeps them revealed', async () => {
    const { context, page } = await open();
    const n = 41, sol = SOL.levels[n - 1];
    const s0 = await page.evaluate(k => window.__game.loadLevel(k), n);
    const sum = s => s.hidden.reduce((a, b) => a + b, 0);
    await page.evaluate(m => m.forEach(([a, b]) => window.__game.applyMove(a, b)), sol.slice(0, 6));
    const mid = await state(page);
    assert.ok(sum(mid) < sum(s0), 'fixture: something was revealed');
    await page.locator('#bReset').tap();                    // Recommencer: still revealed
    assert.deepEqual((await state(page)).hidden, mid.hidden);
    await page.reload();                                    // reload: still revealed
    await page.waitForFunction(() => !!window.__game);
    await page.locator('#bGo').tap();
    assert.deepEqual((await state(page)).hidden, mid.hidden);
    // leaving for another level and coming back is a new game: hidden again
    await page.evaluate(k => window.__game.loadLevel(k), 42);
    const again = await page.evaluate(k => window.__game.loadLevel(k), n);
    assert.deepEqual(again.hidden, s0.hidden, 'a new game of the level starts hidden');
    // win, then Rejouer: hidden again
    await page.evaluate(m => m.forEach(([a, b]) => window.__game.applyMove(a, b)), sol.slice(0, 6));
    await page.evaluate(m => m.forEach(([a, b]) => window.__game.applyMove(a, b)), sol.slice(6));
    assert.equal((await state(page)).won, true);
    await page.locator('#win').waitFor({ state: 'visible' });
    await page.locator('#bAgain').tap();
    const re = await state(page);
    assert.deepEqual(re.hidden, s0.hidden, 'Rejouer hides the balls again');
    assert.equal(await page.locator('.ball.hid').count(), sum(s0));
    await context.close();
  });

  await test('decision 17: rank names fit at 320 px (the longest included); "Méticuleux" replaces "Perfectionniste"', async () => {
    const html = fs.readFileSync(FILE, 'utf8');
    assert.ok(!/Maniaque|Perfectionniste/.test(html));
    const thresholds = [0, 15, 40, 80, 140, 230, 360, 520, 650, 780, 870];
    const names = ['Fouillis', 'Apprenti', 'Trieur', 'Rangeur', 'Organisé', 'Méticuleux', 'Maître trieur', 'Pile Poil', 'Virtuose', 'Prodige', 'Légende'];
    const widths = [];
    for (let r = 0; r < 11; r++) {
      const T = thresholds[r], full = Math.floor(T / 3), rest = T - 3 * full;
      const st = stars(full, 3).concat(rest ? [rest] : []);
      const { context, page } = await open({ width: 320, height: 568 }, { save: { level: Math.min(300, st.length + 1), max: Math.min(300, st.length + 1), stars: st, best: stars(st.length, 30), cur: null, rankSeen: r } });
      const m = await page.evaluate(() => { const e = document.getElementById('hRankN'); return { t: e.textContent.trim(), sw: e.scrollWidth, cw: e.clientWidth }; });
      assert.equal(m.t, names[r]);
      assert.ok(m.sw <= m.cw, `rank "${m.t}" is cut at 320 px (${m.sw} > ${m.cw})`);
      widths.push(`${m.t}:${m.sw}/${m.cw}`);
      await context.close();
    }
    console.log('        rank name widths at 320 px: ' + widths.join(' '));
  });

  await test('decision 19 (15 revised): a stale save (other levels, or no fingerprint) restarts progress, keeps series, jokers, series and challenge badges and what the host was told; the player is told once', async () => {
    const old = { level: 30, max: 30, stars: stars(29, 3), best: stars(29, 20), cur: { level: 30, hist: [[0, 1]] }, rankSeen: 5,
      streak: 9, jokers: 1, lastDay: Math.floor(Date.now() / 864e5), badges: ['serie7', 'monde1', 'defi', 'etoiles100'],
      rev: { L41: [0, 0] }, daily: { idx: 1, day: 5, hist: [[0, 1]] }, chalGame: { kind: 'level', n: 3, day: 0, target: 9, hist: [] }, fp: 'not-this-game' };
    for (const fp of ['not-this-game', undefined]) {   // undefined: a save without any fingerprint (lot 1 or an earlier lot A)
      const save = { ...old }; if (fp === undefined) delete save.fp;
      let { context, page } = await open({ width: 360, height: 640 }, { save, rawSave: true });
      const s = await state(page);
      assert.equal(s.screen, 'home', 'a stale challenge in progress is not resumed');
      assert.equal(s.total, 0, 'stars restart');
      assert.match(await page.locator('#bGo').textContent(), /Niveau 1\b/);
      assert.equal(s.streak, 9); assert.equal(s.jokers, 1);
      assert.deepEqual(s.badges, ['serie7', 'defi'], 'series badges and the challenge badge stay');
      let st = await page.evaluate(k => JSON.parse(localStorage.getItem(k)), KEY);
      assert.equal(st.cur, null); assert.equal(st.daily, null); assert.equal(st.chalGame, null); assert.deepEqual(st.rev, {});
      assert.equal(st.rankSeen, 5, 'the rank already announced to the host stays announced');
      assert.deepEqual([...st.sent].sort(), ['defi', 'etoiles100', 'monde1', 'serie7'], 'the badges already announced stay announced');
      assert.equal(st.fp, FP);
      assert.equal((await msgs(page)).length, 0);
      // the player is told once, on the home screen
      assert.ok(await page.locator('#renewed').isVisible(), 'the notice is shown');
      assert.equal((await page.locator('#renewed p').textContent()).trim(),
        'Les niveaux ont été renouvelés : tes étoiles repartent de zéro. Ta série et tes jokers sont gardés.');
      assert.equal((await page.locator('#bRenewed').textContent()).trim(), 'Compris');
      await page.locator('#bRenewed').tap();
      assert.ok(await page.locator('#renewed').isHidden());
      await page.reload(); await page.waitForFunction(() => window.__game && window.__game.state().screen === 'home');
      assert.ok(await page.locator('#renewed').isHidden(), 'once only: not shown again after a reload');
      st = await page.evaluate(k => JSON.parse(localStorage.getItem(k)), KEY);
      assert.equal(st.streak, 9); assert.equal(st.rankSeen, 5);
      await context.close();
    }
    // the same content under the right fingerprint is kept, and no notice
    {
      const { context, page } = await open({ width: 360, height: 640 }, { save: { ...old, fp: FP, cur: null, daily: null, chalGame: null }, rawSave: true });
      assert.equal((await state(page)).total, 87);
      assert.ok(await page.locator('#renewed').isHidden());
      await context.close();
    }
    // the fingerprint covers the 200 levels, not the daily levels: a save written for the same 200 levels is valid
    {
      const lv = QA.loadAll().levels.map(l => l.raw).join(',');
      let h = 0x811c9dc5; for (let i = 0; i < lv.length; i++) { h ^= lv.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
      const { context, page } = await open({ width: 360, height: 640 }, { save: { ...old, fp: h.toString(16), cur: null, daily: null, chalGame: null }, rawSave: true });
      assert.equal((await state(page)).total, 87, 'daily levels are not part of the fingerprint');
      await context.close();
    }
    // after a reset, the host is never told twice about a rank or a badge it already knows
    {
      const save = { ...old, rankSeen: 3, badges: ['monde1', 'serie7'], fp: 'not-this-game' };
      const { context, page } = await open({ width: 360, height: 640 }, { save, rawSave: true });
      for (let n = 1; n <= 20; n++) await playLevel(page, n);          // 60 stars: rank 3 and "Premier monde" again
      assert.equal((await state(page)).total, 60);
      const ev = await msgs(page);
      assert.equal(ev.filter(e => e.event === 'rank_up').length, 0, 'rank 3 was already announced');
      assert.deepEqual(ev.filter(e => e.event === 'badge').map(e => e.id), ['parfait'], '"monde1" was already announced; "parfait" is new');
      await context.close();
    }
  });

  await test('decision 16: choosing the level in progress in the grid resumes it, whatever the game on screen', async () => {
    const hist = SOL.levels[11].slice(0, 6);
    const save = { level: 12, max: 12, stars: stars(11, 3), best: stars(11, 20), cur: { level: 12, hist } };
    const { context, page } = await open({ width: 360, height: 640 }, { save, hash: `#defi-3-${P(3) + 4}` });
    assert.equal((await state(page)).level, 3, 'fixture: a challenge is on screen');
    await page.locator('#bMap').tap();
    await page.locator('#bGBack').tap();
    await page.locator('[data-world="0"]').tap();
    await page.locator('[data-level="12"]').tap();
    await page.locator('#bLeave').tap();                       // a challenge in progress: confirmation (decision 21)
    let s = await state(page);
    assert.equal(s.level, 12);
    assert.equal(s.moves, 6, 'the 6 moves in progress are resumed');
    assert.equal(s.challenge, null);
    // and from a daily level on screen
    await page.evaluate(() => window.__game.loadDaily(0));
    await page.locator('#bHome').tap();                      // back to the home screen
    await page.locator('#bWorlds').tap();
    await page.locator('[data-world="0"]').tap();
    await page.locator('[data-level="12"]').tap();
    s = await state(page);
    assert.equal(s.level, 12); assert.equal(s.moves, 6);
    const st = await page.evaluate(k => JSON.parse(localStorage.getItem(k)), KEY);
    assert.deepEqual(st.cur, { level: 12, hist });
    await context.close();
  });

  await test('decision 14: a challenge has its own revealed balls; the normal game keeps (and never loses) its own', async () => {
    const { context, page } = await open();
    const n = 41, sol = SOL.levels[n - 1];
    const sum = x => x.hidden.reduce((a, b) => a + b, 0);
    const s0 = await page.evaluate(k => window.__game.loadLevel(k), n);
    await page.evaluate(m => m.forEach(([a, b]) => window.__game.applyMove(a, b)), sol.slice(0, 8));
    await page.locator('#bUndo').tap(); await page.locator('#bUndo').tap();
    const normal = await state(page);                        // 6 moves, some balls revealed (and 2 undone)
    assert.ok(sum(normal) < sum(s0), 'fixture: a reveal happened');
    const rev = () => page.evaluate(k => JSON.parse(localStorage.getItem(k)).rev, KEY);
    const before = (await rev()).L41;
    // open the challenge on the same level without playing, then "Continuer"
    await page.evaluate(h => { location.hash = h; }, `#defi-${n}-99`);
    await page.waitForFunction(() => window.__game.state().challenge !== null);
    const ch = await state(page);
    assert.deepEqual(ch.hidden, s0.hidden, 'the challenge starts with everything hidden');
    assert.deepEqual((await rev()).L41, before, 'opening a challenge leaves the normal game alone');
    await page.locator('#bHome').tap();
    await page.locator('#bGo').tap();
    await page.locator('#bLeave').tap();
    const back = await state(page);
    assert.equal(back.challenge, null);
    assert.deepEqual(back.hidden, normal.hidden, 'Continuer: the normal game has its balls as it left them');
    assert.equal(back.moves, 6);
    // play the challenge: its reveals do not leak into the normal game; winning it does not erase them
    await page.evaluate(h => { location.hash = h; }, `#defi-${n}-99`);
    await page.waitForFunction(() => window.__game.state().challenge !== null);
    await page.evaluate(m => m.forEach(([a, b]) => window.__game.applyMove(a, b)), sol.slice(0, 5));
    const r1 = await rev();
    assert.deepEqual(r1.L41, before, 'the normal revealed balls are untouched while the challenge is played');
    assert.ok(r1.CL41, 'the challenge keeps its own');
    await page.evaluate(m => m.forEach(([a, b]) => window.__game.applyMove(a, b)), sol.slice(5));
    assert.equal((await state(page)).won, true);
    const r2 = await rev();
    assert.deepEqual(r2.L41, before, 'winning the challenge does not erase the normal revealed balls');
    assert.equal(r2.CL41, undefined, 'it erases its own');
    await context.close();
  });

  await test('decision 13: the "badly started" message stays until Undo, Restart or the end; threshold on the challenge objective; counter rebuilt on reload', async () => {
    const { context, page } = await open();
    const levels = await page.evaluate(() => window.__game.levels);
    const findWalk = (n, steps) => selfAvoidingWalk(levels[n - 1], steps);
    const msg = () => page.locator('#msg').textContent();
    // (a) persistent message
    const n = 22, par = SOL.levels[n - 1].length, walk = findWalk(n, 2 * par + 3);
    await page.evaluate(k => window.__game.loadLevel(k), n);
    await page.evaluate(m => m.forEach(([a, b]) => window.__game.applyMove(a, b)), walk.slice(0, 2 * par + 1));
    assert.match(await msg(), /mal engagée/);
    await tube(page, walk[2 * par + 1][0]).tap();            // selecting a ball does not wipe it
    assert.match(await msg(), /mal engagée/, 'still there after selecting a tube');
    await tube(page, walk[2 * par + 1][1]).tap();            // ... nor does the next move
    assert.match(await msg(), /mal engagée/, 'still there after the next move');
    await page.evaluate(m => window.__game.applyMove(m[0], m[1]), walk[2 * par + 2]);
    assert.match(await msg(), /mal engagée/);
    await page.locator('#bUndo').tap();
    assert.doesNotMatch(await msg(), /mal engagée/, 'Undo dismisses it');
    await page.evaluate(m => m.forEach(([a, b]) => window.__game.applyMove(a, b)), [walk[2 * par + 2]]);
    assert.doesNotMatch(await msg(), /mal engagée/, 'once per game until Restart');
    await page.locator('#bReset').tap();
    assert.doesNotMatch(await msg(), /mal engagée/, 'Restart dismisses it');
    await page.evaluate(m => m.forEach(([a, b]) => window.__game.applyMove(a, b)), walk.slice(0, 2 * par + 1));
    assert.match(await msg(), /mal engagée/, 'and it can come back after a Restart');
    // (b) the threshold of a challenge is its objective
    const n3 = 3, target = 3 * P(n3), walk3 = findWalk(n3, 2 * target + 1);   // the loosest objective a link can carry
    await page.evaluate(h => { location.hash = h; }, `#defi-${n3}-${target}`);
    await page.waitForFunction(() => window.__game.state().challenge !== null);
    await page.evaluate(m => m.forEach(([a, b]) => window.__game.applyMove(a, b)), walk3.slice(0, 2 * target));
    assert.doesNotMatch(await msg(), /mal engagée/);
    await page.evaluate(m => window.__game.applyMove(m[0], m[1]), walk3[2 * target]);
    assert.match(await msg(), /mal engagée/, 'twice the objective of the challenge, not twice the reference');
    await context.close();

    // (c) returns are counted again after a reload
    const b = await open();
    let cyc = null;
    const lv = await b.page.evaluate(() => window.__game.levels);
    for (let i = 3; i < 60 && !cyc; i++) {
      const l = lv[i], e = l.tubes.findIndex((x, k) => !x.length && l.caps[k] === l.cap);
      const a = l.tubes.findIndex(x => x.length >= 2 && x[x.length - 1] === x[x.length - 2]);
      if (e >= 0 && a >= 0 && SOL.levels[i].length >= 8) cyc = { n: i + 1, a, e };
    }
    assert.ok(cyc, 'fixture: a cycle');
    await b.page.evaluate(k => window.__game.loadLevel(k), cyc.n);
    const go = (x, y) => b.page.evaluate(([f, t]) => window.__game.applyMove(f, t), [x, y]);
    await go(cyc.a, cyc.e); await go(cyc.e, cyc.a); await go(cyc.a, cyc.e);   // 2 returns so far
    await b.page.reload();
    await b.page.waitForFunction(() => !!window.__game);
    await b.page.locator('#bGo').tap();
    assert.equal((await state(b.page)).moves, 3);
    await b.page.evaluate(([f, t]) => window.__game.applyMove(f, t), [cyc.e, cyc.a]);   // the 3rd return
    assert.match(await b.page.locator('#msg').textContent(), /mal engagée/, 'returns seen before the reload still count');
    await b.context.close();
  });

  await test('decision 10: no wall (an attentive player wins >= 10 % of every level, medians never fall by more than a third, world 15 is the hardest and stays >= 15 %)', async () => {
    const M = (await recount()).filter(x => !x.daily);
    const all = await recount();
    all.forEach(x => assert.ok(x.att >= 0.10, `${x.id}: the attentive player wins ${(100 * x.att).toFixed(1)} %`));
    const am = [], dm = [];
    for (let w = 0; w < 15; w++) {
      const W = M.slice(w * 20, w * 20 + 20);
      am.push(median(W.map(x => x.att))); dm.push(median(W.map(x => x.d)));
    }
    for (let w = 1; w < 15; w++) assert.ok(am[w] >= am[w - 1] * 2 / 3, `attentive median falls from ${(100 * am[w - 1]).toFixed(0)} % to ${(100 * am[w]).toFixed(0)} % (world ${w} -> ${w + 1})`);
    assert.ok(am[14] >= 0.15, `world 15: attentive median ${(100 * am[14]).toFixed(0)} %`);
    assert.equal(dm.indexOf(Math.max(...dm)), 14, 'world 15 has the highest difficulty');
    console.log('        attentive median win per world: ' + am.map(a => Math.round(100 * a) + '%').join(' ') + ' (lowest level: ' + Math.round(100 * Math.min(...all.map(x => x.att))) + '%)');
  });

  await test('decision 11: mystery levels: at most 25 % of the two-move openings lose the level', async () => {
    const M = (await recount()).filter(x => x.l.mystery);
    assert.equal(M.length, MYST_COUNT());
    let worst = 0;
    M.forEach(x => {
      assert.equal(x.two.unknown, 0, `${x.id}: a position could not be decided`);
      const f = x.two.fatal / x.two.pairs;
      worst = Math.max(worst, f);
      assert.ok(f <= 0.25, `${x.id}: ${x.two.fatal}/${x.two.pairs} two-move openings lose the level`);
    });
    console.log(`        worst two-move trap on a mystery level: ${Math.round(100 * worst)} %`);
  });

  // ---------------------------------------------------------------- fourth pass (decisions 18 to 24)
  await test('decision 18: the challenge link is origin + path + #defi only, never the query string nor an old hash (also with a configured base)', async () => {
    const serve = async (config, url) => {
      const ctx = await browser.newContext({ ...MOBILE, viewport: { width: 360, height: 640 } });
      if (config) await ctx.addInitScript(c => { window.MJ_CONFIG = c; }, config);
      await ctx.route('http://pile.test/**', r => r.fulfill({ status: 200, contentType: 'text/html', body: fs.readFileSync(FILE, 'utf8') }));
      const p = await ctx.newPage();
      p.on('pageerror', e => problems.push('pageerror(http): ' + e.message));
      await p.goto(url);
      await p.waitForFunction(() => !!window.__game);
      await p.evaluate(() => {
        window.__shared = [];
        Object.defineProperty(navigator, 'share', { configurable: true, value: d => { window.__shared.push(d); return Promise.resolve(); } });
      });
      await p.evaluate(k => window.__game.loadLevel(k), 1);
      await tapMoves(p, SOL.levels[0]);
      await p.locator('#win').waitFor({ state: 'visible' });
      await p.locator('#bChal').tap();
      const text = (await p.evaluate(() => window.__shared))[0].text;
      await ctx.close();
      return text;
    };
    const t1 = await serve(null, 'http://pile.test/jeux/pile-poil/index.html?token=SECRET&msisdn=0612345678&x=1#ancien');
    assert.ok(!/token|msisdn|SECRET|0612345678|\?|ancien/.test(t1), 'no query, no old hash: ' + t1);
    assert.ok(t1.includes(`http://pile.test/jeux/pile-poil/index.html#defi-1-${P(1)}`), t1);
    const t2 = await serve({ shareBaseUrl: 'https://share.test/pile/?token=SECRET&msisdn=0612345678#vieux' }, 'http://pile.test/jeux/index.html?token=OTHER');
    assert.ok(!/token|msisdn|SECRET|OTHER|0612345678|vieux/.test(t2), 'a configured base is cleaned too: ' + t2);
    assert.ok(t2.includes(`https://share.test/pile/#defi-1-${P(1)}`), t2);
  });

  await test('decision 20: a daily level started on day J and reloaded on J+1 is resumed move for move and counts for J (series not broken)', async () => {
    const J = Math.floor(Date.UTC(2026, 2, 10) / 864e5);
    const { context, page } = await open({ width: 360, height: 640 }, { clock: new Date('2026-03-10T23:50:00'),
      save: { streak: 5, jokers: 0, lastDay: J - 1, level: 1, max: 1 } });
    let s = await state(page);
    assert.equal(s.today, J);
    assert.equal(s.streak, 5);
    const idx = s.todayIndex;
    await page.evaluate(k => window.__game.loadDaily(k), idx);
    await page.evaluate(m => m.forEach(([f, t]) => window.__game.applyMove(f, t)), SOL.daily[idx].slice(0, 3));
    const before = await state(page);
    assert.equal(before.moves, 3);
    await context.clock.setFixedTime(new Date('2026-03-11T00:10:00'));
    await page.reload();
    await page.waitForFunction(() => !!window.__game);
    s = await state(page);
    assert.equal(s.today, J + 1, 'fixture: it is the next day');
    assert.equal(s.streak, 5, 'the series is not broken by a level of the day before still in progress');
    assert.equal((await events(page, 'streak_lost')).length, 0);
    assert.match(await page.locator('#hDailyT').textContent(), /d’abord celui d’hier/);
    await page.locator('#bDaily').tap();                       // "Jouer": the level of day J comes first
    s = await state(page);
    assert.equal(s.mode, 'daily');
    assert.equal(s.dailyIndex, idx, 'the grid of day J, not that of J+1');
    assert.equal(s.moves, 3, 'resumed move for move');
    assert.deepEqual(s.tubes, before.tubes);
    await page.evaluate(m => m.forEach(([f, t]) => window.__game.applyMove(f, t)), SOL.daily[idx].slice(3));
    s = await state(page);
    assert.equal(s.won, true);
    assert.equal(s.streak, 6, 'the win counts for day J');
    assert.equal(s.lastDay, J);
    assert.deepEqual((await events(page, 'daily_complete')).map(e => [e.day, e.streak]), [[J, 6]]);
    await page.locator('#win').waitFor({ state: 'visible' });
    await page.locator('#bNext').tap();
    assert.match(await page.locator('#hDailyT').textContent(), /pas encore joué/i, 'the level of J+1 is still to play');
    await context.close();
  });

  await test('decision 21: a challenge never moves the run; afterwards "Continuer" returns to the level in progress; leaving a challenge asks first', async () => {
    const hist = SOL.levels[29].slice(0, 4);
    const save = { level: 30, max: 30, stars: stars(29, 3), best: stars(29, 20), cur: { level: 30, hist } };
    const stored = page => page.evaluate(k => JSON.parse(localStorage.getItem(k)), KEY);
    let { context, page } = await open({ width: 360, height: 640 }, { save, hash: `#defi-2-${P(2) + 3}` });
    await tapMoves(page, SOL.levels[1]);
    await page.locator('#win').waitFor({ state: 'visible' });
    assert.equal((await page.locator('#bNext').textContent()).trim(), 'Continuer');
    await page.locator('#bNext').tap();
    let s = await state(page);
    assert.equal(s.mode, 'level'); assert.equal(s.level, 30); assert.equal(s.moves, 4, 'the game in progress is intact');
    assert.equal(s.challenge, null);
    let st = await stored(page);
    assert.equal(st.level, 30, 'save.level untouched'); assert.deepEqual(st.cur, { level: 30, hist }, 'save.cur untouched');
    await context.close();

    // a daily challenge as well
    ({ context, page } = await open({ width: 360, height: 640 }, { save }));
    await page.evaluate(d => window.__game.setToday(d), dateOf(10));
    await page.evaluate(d => { location.hash = '#defi-jour-' + d + '-60'; }, dayNum(10));
    await page.waitForFunction(() => window.__game.state().mode === 'daily');
    await tapMoves(page, SOL.daily[(await state(page)).dailyIndex]);
    await page.locator('#win').waitFor({ state: 'visible' });
    await page.locator('#bNext').tap();
    s = await state(page);
    assert.equal(s.level, 30); assert.equal(s.moves, 4);
    st = await stored(page);
    assert.equal(st.level, 30); assert.deepEqual(st.cur, { level: 30, hist });
    await context.close();

    // leaving a challenge in progress: confirmation, from every way out
    ({ context, page } = await open({ width: 360, height: 640 }, { save, hash: `#defi-2-${P(2) + 3}` }));
    await tapMoves(page, SOL.levels[1].slice(0, 2));
    const ways = [
      ['Continuer (home)', async () => { await page.locator('#bHome').tap(); await page.locator('#bGo').tap(); }],
      ['Jouer (home)', async () => { await page.locator('#bHome').tap(); await page.locator('#bDaily').tap(); }],
      ['Reprendre (grid)', async () => { await page.locator('#bMap').tap(); await page.locator('#bBack').tap(); }],
      ['a level of the grid', async () => { await page.locator('#bMap').tap(); await page.locator('[data-level="5"]').tap(); }],
    ];
    for (const [name, go] of ways) {
      await go();
      assert.ok(await page.locator('#confirm').isVisible(), name + ': confirmation asked');
      assert.equal((await page.locator('#cfT').textContent()).trim(), 'Abandonner le défi ?');
      assert.equal((await state(page)).challenge !== null, true, name + ': the challenge is still there while asking');
      await page.locator('#bStay').tap();
      s = await state(page);
      assert.equal(s.screen, 'game', name + ': "Continuer le défi" goes back to it');
      assert.ok(s.challenge && s.moves === 2, name + ': challenge intact');
      assert.ok(await page.locator('#confirm').isHidden());
    }
    await page.locator('#bHome').tap();                         // going home alone is not giving up
    assert.ok(await page.locator('#confirm').isHidden());
    await page.locator('#bGo').tap();
    await page.locator('#bLeave').tap();
    s = await state(page);
    assert.equal(s.challenge, null); assert.equal(s.level, 30); assert.equal(s.moves, 4);
    assert.ok(await page.locator('#confirm').isHidden());
    assert.equal((await stored(page)).chalGame, null);
    await context.close();
  });

  await test('decision 22: a challenge objective stays between the optimum and 3 times the optimum; "Défi relevé" needs <= 2 times the optimum; the nudge never comes sooner than in a normal game', async () => {
    const banner = page => page.locator('#chal').textContent();
    let { context, page } = await open({ width: 360, height: 640 }, { hash: '#defi-200-1' });
    assert.equal((await state(page)).challenge.target, P(200), 'below the optimum: raised to it');
    assert.match(await banner(page), new RegExp(`Objectif : ${P(200)} coups ou moins`));
    assert.deepEqual((await events(page, 'challenge_open')).map(e => e.target), [P(200)]);
    await context.close();

    // far above: brought back to 3 times, the win is shown but earns no badge
    ({ context, page } = await open({ width: 360, height: 640 }, { hash: '#defi-1-9999' }));
    assert.equal((await state(page)).challenge.target, 3 * P(1));
    await tapMoves(page, SOL.levels[0]);
    await page.locator('#win').waitFor({ state: 'visible' });
    assert.match(await page.locator('#wChal').textContent(), /Défi relevé/, 'the win is shown');
    assert.ok(!(await state(page)).badges.includes('defi'), 'but no badge for a loose objective');
    assert.equal((await events(page, 'badge')).filter(e => e.id === 'defi').length, 0);
    await context.close();

    // the badge boundary: exactly 2 times the optimum earns it, one more does not
    for (const [target, badge] of [[2 * P(5), true], [2 * P(5) + 1, false]]) {
      ({ context, page } = await open({ width: 360, height: 640 }, { hash: `#defi-5-${target}` }));
      await tapMoves(page, SOL.levels[4]);
      await page.locator('#win').waitFor({ state: 'visible' });
      assert.equal((await state(page)).badges.includes('defi'), badge, `objective ${target} (optimum ${P(5)})`);
      await context.close();
    }

    // a daily challenge is bounded by its own level
    ({ context, page } = await open());
    await page.evaluate(d => window.__game.setToday(d), dateOf(40));
    await page.evaluate(d => { location.hash = '#defi-jour-' + d + '-1'; }, dayNum(40));
    await page.waitForFunction(() => window.__game.state().mode === 'daily');
    const s = await state(page);
    const dpar = (await page.evaluate(() => window.__game.daily))[s.dailyIndex].par;
    assert.equal(s.challenge.target, dpar);
    await context.close();

    // the nudge: a challenge asking for 1 move is an objective of the optimum, so the threshold is the normal one
    const n = 22, par = P(n);
    ({ context, page } = await open({ width: 360, height: 640 }, { hash: `#defi-${n}-1` }));
    const levels = await page.evaluate(() => window.__game.levels);
    const walk = selfAvoidingWalk(levels[n - 1], 2 * par + 1);
    await page.evaluate(m => m.forEach(([a, b]) => window.__game.applyMove(a, b)), walk.slice(0, 2 * par));
    assert.doesNotMatch(await page.locator('#msg').textContent(), /mal engagée/, 'not before twice the optimum');
    await page.evaluate(m => window.__game.applyMove(m[0], m[1]), walk[2 * par]);
    assert.match(await page.locator('#msg').textContent(), /mal engagée/);
    await context.close();
  });

  await test('decision 23: "À toi de faire aussi bien !" and a no-break space before ! ? : in every displayed text', async () => {
    // (a) source: every string literal of the script and the static HTML text
    const html = fs.readFileSync(FILE, 'utf8');
    const script = html.slice(html.indexOf('<script>'), html.lastIndexOf('</script>')).replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g, '');
    const lits = [...script.matchAll(/'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"/g)].map(m => (m[1] !== undefined ? m[1] : m[2]).replace(/\\u00a0/g, ' ').replace(/\\u202f/g, ' '));
    const staticText = html.slice(html.indexOf('<body>'), html.indexOf('<script>')).replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '\n').replace(/&nbsp;/g, ' ');
    const missing = /(^|[^\u00a0\u202f])[!?:](?=\s|$)/;   // ! ? : not glued to the word by a no-break space
    const bad = [];
    lits.filter(t => /\s/.test(t) && !/^\(prefers-/.test(t)).forEach(t => { if (missing.test(t)) bad.push('literal: ' + t); });
    staticText.split('\n').forEach(t => { if (missing.test(t)) bad.push('html: ' + t); });
    assert.deepEqual(bad, [], 'plain space (or none) before ! ? : in: ' + bad.join(' | '));
    assert.ok(!/faire mieux/.test(html), 'old wording gone');

    // (b) what is really displayed, on every screen and message
    const { context, page } = await open({ width: 360, height: 640 }, { save: { level: 11, max: 11, stars: stars(10, 3), best: stars(10, 20), cur: null, rankSeen: 0 } });
    await page.evaluate(() => {
      window.__shared = [];
      Object.defineProperty(navigator, 'share', { configurable: true, value: d => { window.__shared.push(d); return Promise.resolve(); } });
    });
    const dom = () => page.evaluate(() => {
      const out = [];
      document.querySelectorAll('#app *').forEach(e => {
        [...e.childNodes].forEach(n => { if (n.nodeType === 3 && n.textContent.trim()) out.push(n.textContent); });
        ['aria-label', 'title'].forEach(a => { if (e.getAttribute(a)) out.push(e.getAttribute(a)); });
      });
      return out;
    });
    const seen = new Set();
    const grab = async () => (await dom()).forEach(t => seen.add(t));
    await grab();                                              // home (and the hidden dialogs)
    for (const b of ['#bWorlds', '#bWBack', '#bBadges', '#bBBack']) { await page.locator(b).tap(); await grab(); }
    await page.evaluate(k => window.__game.loadLevel(k), 3);   // world 1 hint, message line
    await tube(page, 5).tap(); await tube(page, 5).tap();
    await tapMoves(page, [[0, 3]]); await grab();
    await page.evaluate(k => window.__game.loadLevel(k), 21); await grab();      // world hints of worlds 2-10
    for (const n of [21, 41, 61, 81, 101, 121, 141, 161, 181]) { await page.evaluate(k => window.__game.loadLevel(k), n); await grab(); }
    await page.evaluate(k => window.__game.loadLevel(k), 1);
    await tapMoves(page, SOL.levels[0]);
    await page.locator('#win').waitFor({ state: 'visible' }); await grab();
    await page.locator('#bChal').tap(); await grab();
    await page.locator('#bShare').tap(); await grab();
    const shared = (await page.evaluate(() => window.__shared)).map(d => d.text);
    assert.ok(shared[0].includes('À toi de faire aussi bien !'), shared[0]);
    shared.forEach(t => seen.add(t));
    const offenders = [...seen].filter(t => missing.test(t));
    assert.deepEqual(offenders, [], 'displayed with a plain space or none before ! ? : ' + offenders.join(' | '));
    assert.ok([...seen].some(t => / [!?:]/.test(t)), 'fixture: the sweep saw punctuation');
    await context.close();
  });

  await test('decision 24: a direct way home during a game (one tap, >= 44 px, no overflow at 320 px), aria labels match the destination', async () => {
    for (const vp of [{ width: 320, height: 568 }, { width: 360, height: 640 }, { width: 430, height: 932 }]) {
      const save = { level: 200, max: 200, stars: stars(199, 3), best: stars(199, 30), cur: null };
      const { context, page } = await open(vp, { save });
      await page.locator('#bGo').tap();                        // level 200: the longest brand line ("Monde 10 · Pile Poil")
      const m = await measure(page, '#bHome, #bMap, #bUndo, #bReset');
      checkFit(m, `${vp.width}x${vp.height} game header`);
      assert.equal(m.targets.length, 4, 'home, levels, undo, restart are all visible');
      const t = await page.evaluate(() => ['brand', 'lvl', 'mv'].map(i => { const e = document.getElementById(i); return [i, e.scrollWidth, e.clientWidth]; }));
      t.forEach(([i, sw, cw]) => assert.ok(sw <= cw, `${vp.width}: #${i} is cut (${sw} > ${cw})`));
      assert.equal(await page.locator('#bHome').getAttribute('aria-label'), 'Accueil');
      await page.locator('#bHome').tap();                      // one tap
      assert.equal((await state(page)).screen, 'home');
      assert.match(await page.locator('#bGo').textContent(), /Niveau 200/, 'the game in progress is still there');
      await page.locator('#bGo').tap();
      await page.locator('#bMap').tap();
      assert.equal((await state(page)).screen, 'wgrid', 'the "Niveaux" button leads to the grid');
      assert.equal(await page.locator('#bMap').getAttribute('aria-label'), 'Niveaux');
      await context.close();
    }
    // daily level: only one button leads out, and it says where
    const { context, page } = await open({ width: 320, height: 568 });
    await page.evaluate(() => window.__game.loadDaily(0));
    assert.ok(await page.locator('#bMap').isHidden(), 'no "Niveaux" button on the daily level (it would lead home)');
    const m = await measure(page, '#bHome, #bUndo, #bReset');
    checkFit(m, 'daily header at 320');
    const t = await page.evaluate(() => ['brand', 'lvl'].map(i => { const e = document.getElementById(i); return [i, e.scrollWidth, e.clientWidth]; }));
    t.forEach(([i, sw, cw]) => assert.ok(sw <= cw, `daily #${i} is cut (${sw} > ${cw})`));
    assert.equal(await page.locator('#bHome').getAttribute('aria-label'), 'Accueil');
    await page.locator('#bHome').tap();
    assert.equal((await state(page)).screen, 'home');
    await context.close();
  });

  await test('the win screen never opens over another screen', async () => {
    const { context, page } = await open();
    await playLevel(page, 1);                                    // won; the win screen is due in ~480 ms
    await page.locator('#bMap').tap();                           // leave at once
    assert.equal((await state(page)).screen, 'wgrid');
    await page.waitForTimeout(900);
    assert.ok(await page.locator('#win').isHidden(), 'win screen opened over the grid');
    assert.ok(await page.locator('#wgrid').isVisible());
    await context.close();
  });

  // ---------------------------------------------------------------- screens, saving, migration
  await test('home: one tap to play, worlds, world grid, badges', async () => {
    const { context, page } = await open();
    let s = await state(page);
    assert.equal(s.screen, 'home');
    assert.ok(await page.locator('#home').isVisible());
    assert.match(await page.locator('#bGo').textContent(), /Continuer.*Niveau 1/);
    assert.ok(await page.locator('#hStreak').isVisible());
    assert.ok(await page.locator('#hRank').isVisible());
    assert.match(await page.locator('#hDailyT').textContent(), /pas encore joué/i);
    await shot(page, 'home-fresh');
    await page.locator('#bWorlds').tap();                    // worlds: 15 cards, only world 1 open
    assert.equal(await page.locator('#wlist [data-world]').count(), 15);
    assert.ok(await page.locator('[data-world="0"]').isEnabled());
    assert.ok(await page.locator('[data-world="1"]').isDisabled());
    assert.equal((await page.locator('#mTotal').textContent()).trim(), '0/900');
    await shot(page, 'worlds-fresh');
    await page.locator('[data-world="0"]').tap();            // grid of 20 levels
    assert.equal(await page.locator('#grid [data-level]').count(), 20);
    assert.ok(await page.locator('[data-level="1"]').isEnabled());
    assert.ok(await page.locator('[data-level="2"]').isDisabled());
    assert.equal((await page.locator('#gTotal').textContent()).trim(), '0/60');
    await shot(page, 'grid-fresh');
    await page.locator('#bGBack').tap();
    await page.locator('#bWBack').tap();
    assert.equal((await state(page)).screen, 'home');
    await page.locator('#bBadges').tap();                    // badges: 8, none earned
    assert.equal(await page.locator('#blist .bd').count(), 8);
    assert.equal(await page.locator('#blist .bd.got').count(), 0);
    await page.locator('#bBBack').tap();
    await page.locator('#bGo').tap();                        // one tap to play
    s = await state(page);
    assert.equal(s.screen, 'game');
    assert.equal(s.level, 1);
    assert.ok(await page.locator('#home').isHidden());
    assert.ok(await page.locator('#hand').isVisible(), 'animated hand on the very first move');
    await context.close();
  });

  await test('progress survives a reload; win screen, next level, world grid and storage-less play', async () => {
    const { context, page } = await open();
    const sol1 = SOL.levels[0];
    await page.locator('#bGo').tap();
    await tapMoves(page, sol1);
    assert.equal((await state(page)).won, true);
    await page.locator('#win').waitFor({ state: 'visible' });
    await shot(page, 'win-360x640');
    const saved = JSON.parse(await page.evaluate(k => localStorage.getItem(k), KEY));
    assert.equal(saved.stars[0], 3);
    assert.equal(saved.best[0], sol1.length);

    await page.reload();                                     // closed on the win screen: resume at level 2
    await page.waitForFunction(() => !!window.__game);
    assert.match(await page.locator('#bGo').textContent(), /Niveau 2/);
    await page.locator('#bGo').tap();
    let s = await state(page);
    assert.equal(s.level, 2);
    assert.equal(s.moves, 0);

    const sol2 = SOL.levels[1];
    await tapMoves(page, sol2.slice(0, 2));                  // two moves into level 2, then reload
    const mid = await state(page);
    await page.reload();
    await page.waitForFunction(() => !!window.__game);
    await page.locator('#bGo').tap();
    s = await state(page);
    assert.equal(s.level, 2);
    assert.deepEqual(s.tubes, mid.tubes, 'unfinished level is resumed as it was');
    assert.equal(s.moves, 2);
    await page.locator('#bUndo').tap();                      // undo still works after a resume
    assert.equal((await state(page)).moves, 1);

    await tapMoves(page, sol2.slice(1));
    assert.equal((await state(page)).won, true);
    await page.locator('#win').waitFor({ state: 'visible' });
    await page.locator('#bNext').tap();                      // next level in one tap
    s = await state(page);
    assert.equal(s.level, 3);
    assert.ok(await page.locator('#win').isHidden());

    await page.locator('#bMap').tap();                       // grid of the current world
    await page.locator('#wgrid').waitFor({ state: 'visible' });
    assert.equal(await page.locator('#grid [data-level]').count(), 20);
    assert.equal(await page.locator('[data-level="1"] .s svg.on').count(), 3);
    assert.equal(await page.locator('[data-level="2"] .s svg.on').count(), 3);
    assert.equal(await page.locator('[data-level="3"] .s svg.on').count(), 0);
    assert.ok(await page.locator('[data-level="3"]').isEnabled());
    assert.ok(await page.locator('[data-level="4"]').isDisabled());
    assert.equal((await page.locator('#gTotal').textContent()).trim(), '6/60');
    await page.locator('[data-level="4"]').tap({ force: true });   // locked: nothing happens
    assert.equal((await state(page)).level, 3);
    await page.locator('[data-level="1"]').tap();
    await page.locator('#wgrid').waitFor({ state: 'hidden' });
    assert.equal((await state(page)).level, 1);
    await context.close();

    // Storage unavailable: the game still boots and plays.
    const blocked = await browser.newContext({ ...MOBILE, viewport: { width: 360, height: 640 } });
    await blocked.addInitScript(() => {
      Object.defineProperty(window, 'localStorage', { get() { throw new Error('denied'); } });
    });
    const p2 = await blocked.newPage();
    p2.on('pageerror', e => problems.push('pageerror(no storage): ' + e.message));
    await p2.goto(FILE_URL);
    await p2.waitForFunction(() => !!window.__game);
    await p2.locator('#bGo').tap();
    await tapMoves(p2, sol1);
    assert.equal((await state(p2)).won, true);
    await blocked.close();
  });

  await test('save: read without loss, level in progress resumed, garbage ignored; stale saves restart (decision 15)', async () => {
    const mine = { level: 11, max: 11, stars: [3, 3, 2, 3, 1, 2, 3, 3, 2, 3], best: [3, 6, 14, 17, 25, 22, 24, 27, 30, 34], cur: null };
    let { context, page } = await open({ width: 360, height: 640 }, { save: mine });
    let s = await state(page);
    assert.equal(s.total, 25, 'total stars kept');
    assert.equal((await msgs(page)).length, 0, 'nothing celebrated for stars already won');
    assert.match(await page.locator('#bGo').textContent(), /Niveau 11/);
    await page.locator('#bWorlds').tap();
    assert.equal((await page.locator('#mTotal').textContent()).trim(), '25/900');
    await page.locator('[data-world="0"]').tap();
    assert.equal(await page.locator('[data-level="10"] .s svg.on').count(), 3);
    assert.equal(await page.locator('[data-level="5"] .s svg.on').count(), 1);
    assert.ok(await page.locator('[data-level="11"]').isEnabled(), 'level 11 unlocked');
    assert.ok(await page.locator('[data-level="12"]').isDisabled());
    const stored = JSON.parse(await page.evaluate(k => localStorage.getItem(k), KEY));
    assert.deepEqual(stored.stars.slice(0, 10), mine.stars);
    assert.deepEqual(stored.best.slice(0, 10), mine.best);
    assert.equal(stored.stars.length, 300);
    assert.equal(stored.fp, FP, 'the save carries the fingerprint of the level set');
    assert.equal(s.streak, 0); assert.equal(s.jokers, 0);
    await context.close();

    // a level in progress is resumed move by move
    const hist = SOL.levels[3].slice(0, 5);
    const mid = { level: 4, max: 4, stars: [3, 3, 3], best: [3, 6, 13], cur: { level: 4, hist } };
    ({ context, page } = await open({ width: 360, height: 640 }, { save: mid }));
    assert.match(await page.locator('#bGo').textContent(), /Niveau 4/);
    await page.locator('#bGo').tap();
    s = await state(page);
    assert.equal(s.level, 4);
    assert.equal(s.moves, 5);
    await page.locator('#bUndo').tap();
    assert.equal((await state(page)).moves, 4);
    await context.close();

    // garbage in the save never breaks the game
    ({ context, page } = await open({ width: 360, height: 640 }, { save: { level: 'x', max: -5, stars: 'no', best: [null, 'a'], cur: { hist: 'bad' }, streak: -3, jokers: 99, badges: ['nope', 'defi'] } }));
    s = await state(page);
    assert.equal(s.level, 1);
    assert.deepEqual(s.badges, ['defi']);
    assert.equal(s.jokers, 2);
    await context.close();
  });

  // ---------------------------------------------------------------- series
  await test('series: +1 a day, replay without effect, practice daily does not count, missed day resets', async () => {
    const { context, page } = await open();
    await page.evaluate(d => window.__game.setToday(d), dateOf(0));
    let s = await state(page);
    assert.equal(s.streak, 0);
    assert.equal(s.today, dayNum(0));
    s = await playToday(page);
    assert.equal(s.won, true);
    assert.equal(s.streak, 1);
    assert.equal(s.lastDay, dayNum(0));
    const idx = s.todayIndex;
    let dc = await events(page, 'daily_complete');
    assert.deepEqual(dc, [{ source: 'mini-jeu', game: 'tri-couleurs', event: 'daily_complete', day: dayNum(0), moves: SOL.daily[idx].length, streak: 1 }]);
    // replaying the same day changes nothing
    s = await playToday(page);
    assert.equal(s.streak, 1);
    assert.equal((await events(page, 'daily_complete')).length, 1);
    // another daily level (not today's) is practice: no effect
    await page.evaluate(([k, sol]) => { window.__game.loadDaily(k); sol.forEach(([f, t]) => window.__game.applyMove(f, t)); }, [(idx + 1) % 120, SOL.daily[(idx + 1) % 120]]);
    assert.equal((await state(page)).streak, 1);
    assert.equal((await events(page, 'daily_complete')).length, 1);
    // next day: +1
    await page.evaluate(d => window.__game.setToday(d), dateOf(1));
    assert.equal((await state(page)).streak, 1, 'still alive the next morning');
    s = await playToday(page);
    assert.equal(s.streak, 2);
    assert.equal(s.jokers, 0);
    assert.equal((await events(page, 'streak_lost')).length, 0);
    // two days later without joker: lost, then a new series starts at 1
    await page.evaluate(d => window.__game.setToday(d), dateOf(3));
    s = await state(page);
    assert.equal(s.streak, 0, 'a missed day without joker resets the series');
    const lost = await events(page, 'streak_lost');
    assert.deepEqual(lost, [{ source: 'mini-jeu', game: 'tri-couleurs', event: 'streak_lost' }]);
    s = await playToday(page);
    assert.equal(s.streak, 1);
    const stored = JSON.parse(await page.evaluate(k => localStorage.getItem(k), KEY));
    assert.equal(stored.streak, 1); assert.equal(stored.lastDay, dayNum(3)); assert.equal(stored.jokers, 0);
    // the home screen shows it
    await page.locator('#win').waitFor({ state: 'visible' });
    await page.locator('#bNext').tap();
    assert.equal((await state(page)).screen, 'home');
    assert.equal((await page.locator('#hStreakN').textContent()).trim(), '1');
    assert.match(await page.locator('#hDailyT').textContent(), /fait/i);
    await page.evaluate(d => window.__game.setToday(d), dateOf(4));
    assert.match(await page.locator('#hDailyT').textContent(), /pas encore joué/i, 'reminder on a new day');
    await shot(page, 'home-reminder');
    await context.close();
  });

  await test('series: joker earned on day 7, spent on a missed day, 2 at most, badges for 7 and 30 days', async () => {
    const { context, page } = await open();
    const log = [];
    for (let k = 0; k < 30; k++) {
      await page.evaluate(d => window.__game.setToday(d), dateOf(k));
      const s = await playToday(page);
      assert.equal(s.streak, k + 1);
      log.push(s.jokers);
    }
    assert.deepEqual([log[5], log[6], log[12], log[13], log[20], log[27], log[29]], [0, 1, 1, 2, 2, 2, 2], 'jokers at days 6, 7, 13, 14, 21, 28, 30: ' + log);
    const badges = (await events(page, 'badge')).map(e => e.id);
    assert.ok(badges.includes('serie7') && badges.includes('serie30'), 'series badges: ' + badges);
    assert.equal(badges.filter(b => b === 'serie7').length, 1, 'a badge is announced once');
    // 2 jokers, miss 2 days: both are used, the series goes on
    await page.evaluate(d => window.__game.setToday(d), dateOf(32));   // days 30 and 31 missed
    let s = await state(page);
    assert.equal(s.streak, 30);
    assert.equal(s.jokers, 0, 'jokers are spent as soon as the game opens, one per missed day');
    s = await playToday(page);
    assert.equal(s.streak, 31);
    assert.equal(s.jokers, 0, 'one joker per missed day');
    assert.equal((await events(page, 'streak_lost')).length, 0);
    await context.close();

    // 7 days then one missed day: the joker saves it
    const b = await open();
    for (let k = 0; k < 7; k++) { await b.page.evaluate(d => window.__game.setToday(d), dateOf(k)); await playToday(b.page); }
    assert.equal((await state(b.page)).jokers, 1);
    await b.page.evaluate(d => window.__game.setToday(d), dateOf(8));
    assert.equal((await state(b.page)).streak, 7, 'the joker covers the missed day');
    assert.equal((await state(b.page)).jokers, 0, 'and is spent on opening');
    let t = await playToday(b.page);
    assert.equal(t.streak, 8);
    assert.equal(t.jokers, 0);
    // 7 days, then two missed days with a single joker: lost
    await b.context.close();
    const c = await open();
    for (let k = 0; k < 7; k++) { await c.page.evaluate(d => window.__game.setToday(d), dateOf(k)); await playToday(c.page); }
    await c.page.evaluate(d => window.__game.setToday(d), dateOf(9));
    t = await state(c.page);
    assert.equal(t.streak, 0, 'a single joker cannot cover two days');
    assert.equal(t.jokers, 0, 'a lost series loses its jokers');
    assert.equal((await events(c.page, 'streak_lost')).length, 1);
    await c.context.close();
  });

  await test('series: a clock that goes back adds nothing and breaks nothing', async () => {
    const { context, page } = await open();
    for (let k = 10; k <= 12; k++) { await page.evaluate(d => window.__game.setToday(d), dateOf(k)); await playToday(page); }
    let s = await state(page);
    assert.equal(s.streak, 3);
    await page.evaluate(d => window.__game.setToday(d), dateOf(9));
    s = await state(page);
    assert.equal(s.streak, 3, 'going back does not break the series');
    s = await playToday(page);                                 // a "new" day in the past
    assert.equal(s.streak, 3, 'and adds nothing');
    assert.equal(s.lastDay, dayNum(12));
    assert.equal((await msgs(page)).filter(m => m.event === 'daily_complete' || m.event === 'streak_lost').length, 3, 'only the 3 real days were reported');
    await page.evaluate(d => window.__game.setToday(d), dateOf(13));
    s = await playToday(page);
    assert.equal(s.streak, 4, 'moving forward again goes on from where it was');
    await context.close();
  });

  // ---------------------------------------------------------------- ranks and badges
  await test('300 levels: badges "300 étoiles" and "Tour des mondes", ranks up to Légende (900 stars), badge names fit at 320 px', async () => {
    let { context, page } = await open({ width: 320, height: 568 }, { save: { level: 100, max: 100, stars: stars(99, 3), best: stars(99, 30), cur: null, badges: ['monde1', 'parfait', 'etoiles100'], rankSeen: 8 } });
    assert.equal((await state(page)).total, 297);
    const s = await playLevel(page, 100);
    assert.equal(s.total, 300);
    assert.deepEqual(s.badges.filter(b => b === 'etoiles300'), ['etoiles300']);
    assert.ok(!s.badges.includes('tour'));
    await context.close();
    ({ context, page } = await open({ width: 320, height: 568 }, { save: { level: 300, max: 300, stars: stars(299, 3), best: stars(299, 30), cur: null, badges: ['monde1', 'parfait', 'etoiles100', 'etoiles300'], rankSeen: 9 } }));
    const t = await playLevel(page, 300);
    assert.equal(t.total, 900);
    assert.ok(t.badges.includes('tour'));
    assert.equal(t.rank, 11, '900 stars: the last rank');
    assert.deepEqual((await events(page, 'badge')).map(e => e.id), ['tour']);
    await page.locator('#win').waitFor({ state: 'visible' });
    assert.match(await page.locator('#wNews').textContent(), /Nouveau rang\u00a0: Légende/);
    await page.locator('#bHome').tap();
    await page.locator('#bBadges').tap();
    const cut = await page.evaluate(() => [...document.querySelectorAll('#blist .bd')].map(e => ({ t: e.textContent.slice(0, 20), h: e.scrollHeight - e.clientHeight, w: e.scrollWidth - e.clientWidth })).filter(x => x.h > 1 || x.w > 1));
    assert.deepEqual(cut, [], 'no badge card overflows at 320 px');
    assert.equal(await page.locator('#blist .bd').count(), 8);
    assert.equal(await page.locator('#blist .bd.got').count(), 5, 'world, perfect world, 100, 300 stars, tour');
    await context.close();
  });

  await test('rank: a rank-up is celebrated once; badges: world, perfect world, 100 stars', async () => {
    // rank: 13 stars -> a 3-star win makes 16 (rank 2 starts at 15)
    let { context, page } = await open({ width: 360, height: 640 }, { save: { level: 6, max: 6, stars: [3, 3, 3, 3, 1], best: [3, 6, 13, 17, 30], cur: null } });
    let s = await state(page);
    assert.equal(s.rank, 1);
    assert.equal(s.total, 13);
    s = await playLevel(page, 6);
    assert.equal(s.rank, 2);
    assert.deepEqual(await events(page, 'rank_up'), [{ source: 'mini-jeu', game: 'tri-couleurs', event: 'rank_up', rank: 2 }]);
    await page.locator('#win').waitFor({ state: 'visible' });
    assert.match(await page.locator('#wNews').textContent(), /Nouveau rang\u00a0: Apprenti/);
    // winning the same level again does not celebrate again
    await playLevel(page, 6);
    assert.equal((await events(page, 'rank_up')).length, 1);
    await page.waitForTimeout(600);
    assert.doesNotMatch(await page.locator('#wNews').textContent(), /rang/);
    const stored = JSON.parse(await page.evaluate(k => localStorage.getItem(k), KEY));
    assert.equal(stored.rankSeen, 1, 'rank seen is saved');
    await context.close();

    // perfect first world: badges "premier monde" and "monde parfait", and level 21 opens
    ({ context, page } = await open({ width: 360, height: 640 }, { save: { level: 20, max: 20, stars: stars(19, 3), best: stars(19, 20), cur: null, rankSeen: 0 } }));
    s = await state(page);
    assert.deepEqual(s.badges, []);
    await playLevel(page, 20);
    s = await state(page);
    assert.deepEqual(s.badges.sort(), ['monde1', 'parfait']);
    assert.deepEqual((await events(page, 'badge')).map(e => e.id).sort(), ['monde1', 'parfait']);
    assert.equal(s.total, 60);
    const ru = await events(page, 'rank_up');
    assert.deepEqual(ru.map(e => e.rank), [3], '60 stars: rank 3 (Trieur)');
    await page.locator('#win').waitFor({ state: 'visible' });
    assert.equal(await page.locator('#wNews span').count(), 3, 'rank + 2 badges announced');
    await shot(page, 'win-news-360x640');
    await page.locator('#bNext').tap();
    assert.equal((await state(page)).level, 21);
    await page.locator('#bMap').tap();
    await page.locator('#bGBack').tap();
    assert.ok(await page.locator('[data-world="1"]').isEnabled(), 'world 2 is open');
    await page.locator('#bWBack').tap();
    await page.locator('#bBadges').tap();
    assert.equal(await page.locator('#blist .bd.got').count(), 2);
    await shot(page, 'badges-360x640');
    await context.close();

    // finished (not perfect) world: only "premier monde"
    ({ context, page } = await open({ width: 360, height: 640 }, { save: { level: 20, max: 20, stars: stars(19, 1), best: stars(19, 40), cur: null } }));
    s = await playLevel(page, 20);
    assert.deepEqual(s.badges, ['monde1']);
    await context.close();

    // 100 stars
    ({ context, page } = await open({ width: 360, height: 640 }, { save: { level: 34, max: 34, stars: stars(32, 3).concat([2]), best: stars(33, 30), cur: null } }));
    s = await state(page);
    assert.equal(s.total, 98);
    s = await playLevel(page, 34);
    assert.equal(s.total, 101);
    assert.ok(s.badges.includes('etoiles100'));
    assert.equal((await events(page, 'badge')).filter(e => e.id === 'etoiles100').length, 1);
    await context.close();
  });

  // ---------------------------------------------------------------- challenge
  await test('challenge: link generated without the solution, configurable base URL, daily link', async () => {
    const base = 'https://example.test/jeux/pile-poil/';
    const { context, page } = await open({ width: 360, height: 640 }, { config: { shareBaseUrl: base } });
    await page.evaluate(() => {
      window.__shared = [];
      Object.defineProperty(navigator, 'share', { configurable: true, value: d => { window.__shared.push(d); return Promise.resolve(); } });
    });
    const sol = SOL.levels[4];
    await page.evaluate(k => window.__game.loadLevel(k), 5);
    await tapMoves(page, sol);
    await page.locator('#win').waitFor({ state: 'visible' });
    await page.locator('#bChal').tap();
    const sh = await page.evaluate(() => window.__shared);
    assert.equal(sh.length, 1);
    const text = sh[0].text;
    const link = text.match(/https?:\/\/\S+/)[0];
    assert.equal(link, `${base}#defi-5-${sol.length}`);
    assert.match(link.split('#')[1], /^[A-Za-z0-9-]+$/, 'fragment: letters, digits and hyphens only');
    assert.ok(!/\[\[|\],\[/.test(text) && !/solution/i.test(text), 'no solution in the text');
    assert.ok(text.includes(`${sol.length} coups`));
    assert.deepEqual(await events(page, 'share'), [{ source: 'mini-jeu', game: 'tri-couleurs', event: 'share', kind: 'challenge' }]);
    // the plain share is a different kind
    await page.locator('#bShare').tap();
    assert.deepEqual((await events(page, 'share')).map(e => e.kind), ['challenge', 'result']);
    assert.ok(!/https?:/.test((await page.evaluate(() => window.__shared))[1].text));

    // daily link
    await page.evaluate(d => window.__game.setToday(d), dateOf(20));
    const s = await playToday(page);
    await page.locator('#win').waitFor({ state: 'visible' });
    await page.locator('#bChal').tap();
    const sh2 = await page.evaluate(() => window.__shared);
    assert.equal(sh2[sh2.length - 1].text.match(/https?:\/\/\S+/)[0], `${base}#defi-jour-${dayNum(20)}-${s.moves}`);
    await context.close();

    // no config and a file: address: no link at all (a link to a local file is useless)
    const b = await open({ width: 360, height: 640 }, { file: true });
    await b.page.evaluate(() => {
      window.__shared = [];
      Object.defineProperty(navigator, 'share', { configurable: true, value: d => { window.__shared.push(d); return Promise.resolve(); } });
    });
    await b.page.evaluate(k => window.__game.loadLevel(k), 1);
    await tapMoves(b.page, SOL.levels[0]);
    await b.page.locator('#win').waitFor({ state: 'visible' });
    await b.page.locator('#bChal').tap();
    const t2 = (await b.page.evaluate(() => window.__shared))[0].text;
    assert.ok(!/https?:|file:|#defi/.test(t2) && t2.includes(`${P(1)} coups`), 'no link without a base: ' + t2);
    await b.context.close();

    // no config but served over http(s): the current address is the base
    const ctx = await browser.newContext({ ...MOBILE, viewport: { width: 360, height: 640 } });
    await ctx.route('http://pile.test/**', r => r.fulfill({ status: 200, contentType: 'text/html', body: fs.readFileSync(FILE, 'utf8') }));
    const hp = await ctx.newPage();
    hp.on('pageerror', e => problems.push('pageerror(http): ' + e.message));
    await hp.goto('http://pile.test/jeux/pile-poil/index.html');
    await hp.waitForFunction(() => !!window.__game);
    await hp.evaluate(() => {
      window.__shared = [];
      Object.defineProperty(navigator, 'share', { configurable: true, value: d => { window.__shared.push(d); return Promise.resolve(); } });
    });
    await hp.evaluate(k => window.__game.loadLevel(k), 1);
    await tapMoves(hp, SOL.levels[0]);
    await hp.locator('#win').waitFor({ state: 'visible' });
    await hp.locator('#bChal').tap();
    const t3 = (await hp.evaluate(() => window.__shared))[0].text;
    assert.ok(t3.includes(`http://pile.test/jeux/pile-poil/index.html#defi-1-${P(1)}`), t3);
    await ctx.close();
  });

  await test('challenge: opened by the link (even on a locked level), banner, won, lost, and nothing saved', async () => {
    // won: level 7 is locked, the target is 6 moves above the solution
    let { context, page } = await open({ width: 360, height: 640 }, { hash: `#defi-7-${P(7) + 6}` });
    let s = await state(page);
    assert.equal(s.screen, 'game');
    assert.equal(s.level, 7);
    assert.deepEqual(s.challenge, { target: P(7) + 6, level: 7, day: 0 });
    assert.ok(await page.locator('#chal').isVisible());
    assert.match(await page.locator('#chal').textContent(), new RegExp(`Objectif\u00a0: ${P(7) + 6} coups ou moins`));
    assert.ok(await page.locator('#goal').isHidden(), 'one objective on screen: the star reference is hidden');
    assert.deepEqual(await events(page, 'challenge_open'), [{ source: 'mini-jeu', game: 'tri-couleurs', event: 'challenge_open', level: 7, target: P(7) + 6 }]);
    assert.equal(await page.evaluate(() => location.hash), '', 'the link is consumed');
    await shot(page, 'challenge-banner');
    await tapMoves(page, SOL.levels[6]);
    await page.locator('#win').waitFor({ state: 'visible' });
    assert.match(await page.locator('#wChal').textContent(), /Défi relevé/);
    assert.deepEqual(await events(page, 'challenge_result'), [{ source: 'mini-jeu', game: 'tri-couleurs', event: 'challenge_result', level: 7, moves: P(7), target: P(7) + 6, won: true }]);
    assert.ok((await events(page, 'badge')).some(e => e.id === 'defi'), 'first challenge won: badge');
    assert.match(await page.locator('#bChal').textContent(), /Renvoyer/);
    assert.equal((await page.locator('#bNext').textContent()).trim(), 'Continuer', 'after a challenge: back to the run, not "next level"');
    const stored = JSON.parse(await page.evaluate(k => localStorage.getItem(k), KEY));
    assert.equal(stored.stars[6] || 0, 0, 'a locked level played for a challenge is not recorded');
    assert.equal(stored.max, 1, 'and does not unlock anything');
    await page.locator('#bAgain').tap();                        // "Rejouer" keeps the challenge
    assert.match(await page.locator('#chal').textContent(), new RegExp(`Objectif\u00a0: ${P(7) + 6} coups ou moins`));
    await context.close();

    // lost: the link asks for fewer moves than the optimum (it is raised to the optimum, decision 22) and the player
    // wins with a detour of a few extra moves
    ({ context, page } = await open({ width: 360, height: 640 }, { hash: `#defi-7-${P(7) - 4}` }));
    const lv7 = await page.evaluate(() => window.__game.levels[6]);
    const longer = longerWin(lv7, P(7));
    const extra = longer.length - P(7);
    await tapMoves(page, longer);
    await page.locator('#win').waitFor({ state: 'visible' });
    assert.match(await page.locator('#wChal').textContent(), new RegExp(`^À ${extra} coups? près$`));
    assert.doesNotMatch(await page.locator('#wRec').textContent(), /étoiles en/, 'no second objective on the win screen');
    assert.deepEqual(await events(page, 'challenge_result'), [{ source: 'mini-jeu', game: 'tri-couleurs', event: 'challenge_result', level: 7, moves: longer.length, target: P(7), won: false }]);
    assert.equal((await events(page, 'badge')).filter(e => e.id === 'defi').length, 0);
    assert.match(await page.locator('#bChal').textContent(), /Renvoyer/, 'offers to send the challenge back');
    await shot(page, 'challenge-lost');
    await context.close();

    // an unlocked level: normal play, the result is saved
    ({ context, page } = await open({ width: 360, height: 640 }, { save: { level: 3, max: 3, stars: [3, 3], best: [3, 6], cur: null }, hash: `#defi-3-${P(3)}` }));
    s = await state(page);
    assert.equal(s.level, 3);
    await tapMoves(page, SOL.levels[2]);
    await page.locator('#win').waitFor({ state: 'visible' });
    assert.match(await page.locator('#wChal').textContent(), /Défi relevé/);
    assert.equal((await page.locator('#bNext').textContent()).trim(), 'Continuer');
    assert.equal((await state(page)).total, 9);
    await context.close();

    // already open page: a pasted link (hash change) opens the challenge; a daily challenge opens today's level
    ({ context, page } = await open());
    await page.evaluate(d => window.__game.setToday(d), dateOf(40));
    await page.evaluate(d => { location.hash = '#defi-jour-' + d + '-50'; }, dayNum(40));
    await page.waitForFunction(() => window.__game.state().mode === 'daily');
    s = await state(page);
    assert.equal(s.dailyIndex, s.todayIndex);
    assert.equal(s.challenge.target, 50);
    assert.equal(s.challenge.day, dayNum(40));
    assert.deepEqual((await events(page, 'challenge_open')).map(e => [e.level, e.day, e.target]), [[0, dayNum(40), 50]]);
    await tapMoves(page, SOL.daily[s.dailyIndex]);
    await page.locator('#win').waitFor({ state: 'visible' });
    assert.match(await page.locator('#wChal').textContent(), /Défi relevé/);
    const res = (await events(page, 'challenge_result'))[0];
    assert.equal(res.won, true);
    assert.equal((await state(page)).streak, 1, 'the daily of the day still counts for the series');
    await context.close();

    // junk links are ignored
    ({ context, page } = await open());
    for (const h of ['#defi-999-3', '#defi-abc', '#defi-0-3', '#defi-5-0', '#autre']) {
      await page.evaluate(x => { location.hash = x; }, h);
      await page.waitForTimeout(60);
      assert.equal((await state(page)).challenge, null, 'junk link accepted: ' + h);
      assert.equal((await state(page)).screen, 'home');
    }
    assert.equal((await events(page, 'challenge_open')).length, 0);
    await context.close();
  });

  // ---------------------------------------------------------------- host events
  // ---------------------------------------------------------------- durable history (host storage adapter)
  // MJ_CONFIG.storage = { load(): Promise<string|null>, save(str) } is faked here: in-memory in node (the box),
  // reachable from any fresh browser context, so "localStorage emptied" is a really new context.
  const hostInit = ({ mode }) => {
    window.__calls = { load: 0, save: [] };
    window.MJ_CONFIG = {
      storage: {
        load() {
          window.__calls.load++;
          if (mode === 'mute') return new Promise(() => {});
          if (mode === 'reject') return Promise.reject(new Error('host refuses'));
          if (mode === 'throw') throw new Error('host broken');
          return window.__hostLoad();
        },
        save(s) {
          window.__calls.save.push({ t: performance.now(), s });
          if (mode === 'throw') throw new Error('host broken');
          if (mode === 'savereject') return Promise.reject(new Error('host refuses'));
          return window.__hostSave(s);
        },
      },
    };
  };
  const makeBox = (data = null) => ({ data, saves: 0, load() { return this.data; }, save(s) { this.data = s; this.saves++; } });
  const hostOpen = (mode, box, extra = {}) => open({ width: 360, height: 640 }, { script: hostInit, arg: { mode }, hostBox: box, ...extra });
  const progressSave = (n, seq, stars3 = 3) => ({ fp: FP, seq, level: n + 1, max: n + 1, stars: stars(n, stars3), best: stars(n, 30), cur: null });
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const until = async (fn, ms = 6000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await fn()) return true; await sleep(25); } return false; };

  await test('storage: progress found again on a fresh device (localStorage emptied) through the host storage', async () => {
    const box = makeBox();
    const a = await hostOpen('box', box);
    await a.page.waitForFunction(() => window.__game.state().screen === 'home');
    await playLevel(a.page, 1); await playLevel(a.page, 2);
    assert.ok(await until(() => { try { return box.data && JSON.parse(box.data).stars[1] === 3; } catch (e) { return false; } }), 'the host never got the second level');
    await a.context.close();
    const b = await hostOpen('box', box);   // a new context: empty localStorage
    await b.page.waitForFunction(() => window.__game.state().screen === 'home');
    assert.equal(await b.page.evaluate(k => localStorage.getItem(k) === null || JSON.parse(localStorage.getItem(k)).stars.length > 0, KEY), true);
    const st = await state(b.page);
    assert.equal(st.total, 6, 'the 6 stars of the first device');
    assert.match(await b.page.locator('#bGo').textContent(), /Niveau\s*3/);
    assert.ok((await b.page.evaluate(() => window.__calls.load)) === 1, 'load() is called once');
    await b.context.close();
  });

  await test('storage: a mute host never blocks the game: waiting screen, then start at about 3 s with this device\'s progress', async () => {
    const t0 = Date.now();
    const { context, page } = await hostOpen('mute', makeBox(), { save: progressSave(4, 4) });
    assert.equal((await state(page)).screen, 'wait', 'a discreet waiting screen first');
    assert.ok(await page.locator('#wait').isVisible());
    await page.waitForFunction(() => window.__game.state().screen === 'home', null, { timeout: 8000 });
    const dt = Date.now() - t0;
    assert.ok(dt >= 2900 && dt <= 5000, `started after ${dt} ms`);
    assert.equal((await state(page)).total, 12, 'the local progress is used');
    assert.ok(await page.locator('#wait').isHidden());
    await context.close();
  });

  await test('storage: a host that rejects or throws is ignored (immediate start, local progress, no error, the game keeps being saved)', async () => {
    const before = problems.length;
    for (const mode of ['reject', 'throw', 'savereject']) {
      const t0 = Date.now();
      const { context, page } = await hostOpen(mode, makeBox(), { save: progressSave(3, 3) });
      await page.waitForFunction(() => window.__game.state().screen === 'home', null, { timeout: 2500 });
      assert.ok(Date.now() - t0 < 2500, mode + ': no 3 s wait when the host answers (even badly)');
      assert.equal((await state(page)).total, 9, mode + ': local progress');
      await playLevel(page, 4);
      assert.equal(await page.evaluate(k => JSON.parse(localStorage.getItem(k)).stars[3], KEY), 3, mode + ': still saved on this device');
      assert.equal(await page.evaluate(() => window.__game.state().won), true);
      await context.close();
    }
    assert.deepEqual(problems.slice(before), [], 'no console or page error');
  });

  await test('storage: a corrupt host save is ignored (this device\'s save is used, no error)', async () => {
    const before = problems.length;
    for (const bad of ['not json {', '[1,2,3]', '"text"', JSON.stringify({ fp: FP, seq: 99, stars: 'nope', level: 'x', max: {} }), JSON.stringify({ seq: 99, fp: 'other', stars: stars(50, 3) })]) {
      const { context, page } = await hostOpen('box', makeBox(bad), { save: progressSave(2, 2) });
      await page.waitForFunction(() => window.__game.state().screen === 'home', null, { timeout: 4000 });
      const st = await state(page);
      assert.equal(st.total, 6, `corrupt host save ${bad.slice(0, 20)}: local progress kept`);
      await context.close();
    }
    assert.deepEqual(problems.slice(before), []);
  });

  await test('storage: of the two saves (device, host) the more advanced one wins (write counter, then stars)', async () => {
    const cases = [
      ['host ahead', progressSave(2, 4), progressSave(5, 9), 15],
      ['device ahead', progressSave(5, 9), progressSave(2, 4), 15],
      ['equal counters: more stars', progressSave(2, 7), progressSave(4, 7), 12],
      ['no device save', null, progressSave(3, 2), 9],
      ['no host save', progressSave(3, 2), null, 9],
    ];
    for (const [label, local, remote, total] of cases) {
      const { context, page } = await hostOpen('box', makeBox(remote ? JSON.stringify(remote) : null), local ? { save: local } : {});
      await page.waitForFunction(() => window.__game.state().screen === 'home', null, { timeout: 4000 });
      assert.equal((await state(page)).total, total, label);
      await context.close();
    }
  });

  await test('storage: the host can restore a save by message during the wait ({target, game, event:"restore", data}); wrong ones are ignored', async () => {
    const { context, page } = await hostOpen('mute', makeBox());
    assert.equal((await state(page)).screen, 'wait');
    const send = m => page.evaluate(msg => { window.postMessage(msg, '*'); return new Promise(r => setTimeout(r, 60)); }, m);
    const good = JSON.stringify(progressSave(4, 5));
    await send({ target: 'mini-jeu', game: 'tri-couleurs', event: 'restore', data: 'garbage' });
    await send({ target: 'mini-jeu', game: 'tri-couleurs', event: 'restore', data: '[]' });
    await send({ target: 'mini-jeu', game: 'autre-jeu', event: 'restore', data: good });
    await send({ target: 'autre', game: 'tri-couleurs', event: 'restore', data: good });
    assert.equal((await state(page)).screen, 'wait', 'nothing valid yet: the wait goes on');
    const t0 = Date.now();
    await send({ target: 'mini-jeu', game: 'tri-couleurs', event: 'restore', data: good });
    await page.waitForFunction(() => window.__game.state().screen === 'home', null, { timeout: 2000 });
    assert.ok(Date.now() - t0 < 2000, 'no need to wait for the end of the 3 s');
    assert.equal((await state(page)).total, 12);
    await context.close();
  });

  await test('storage: host calls at most once a second, a last one when the page is hidden; "save" events for the host page', async () => {
    const box = makeBox();
    const { context, page } = await hostOpen('box', box);
    await page.waitForFunction(() => window.__game.state().screen === 'home');
    for (const n of [1, 2, 3, 4, 5]) await playLevel(page, n);   // five writes in well under a second
    const calls = await page.evaluate(() => window.__calls.save.length);
    assert.ok(calls <= 2, `${calls} host writes in a burst`);
    await page.evaluate(() => {   // the tab goes to the background: the last state is sent now
      Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' });
      document.dispatchEvent(new Event('visibilitychange'));
    });
    const last = await page.evaluate(() => window.__calls.save[window.__calls.save.length - 1].s);
    assert.equal(last, await page.evaluate(k => localStorage.getItem(k), KEY), 'the host got the very last save');
    assert.equal(JSON.parse(last).stars[4], 3);
    // spacing: after a write, the next one waits for a full second
    const n0 = await page.evaluate(() => window.__calls.save.length);
    await playLevel(page, 6);
    assert.equal(await page.evaluate(() => window.__calls.save.length), n0, 'a write right after another one is held back');
    assert.ok(await until(() => page.evaluate(n => window.__calls.save.length > n, n0), 3000), 'and sent later');
    const ts = await page.evaluate(() => window.__calls.save.map(x => x.t));
    assert.ok(ts[ts.length - 1] - ts[ts.length - 2] >= 900, `held back ${Math.round(ts[ts.length - 1] - ts[ts.length - 2])} ms`);
    // postMessage events carry the same json, counter strictly rising
    const saves = (await allMsgs(page)).filter(m => m.event === 'save');
    assert.ok(saves.length >= 6);
    saves.forEach(m => { assert.deepEqual(Object.keys(m).sort(), ['data', 'event', 'game', 'source']); assert.equal(typeof m.data, 'string'); });
    const seqs = saves.map(m => JSON.parse(m.data).seq);
    seqs.forEach((s, i) => { if (i) assert.ok(s > seqs[i - 1], 'write counter rises'); });
    await context.close();
  });

  await test('levels added later: a current save keeps all its stars (the fingerprint covers the first 200 levels only) and opens the next world', async () => {
    const full = { fp: FP, seq: 40, level: 200, max: 200, stars: stars(200, 3).map((s, i) => (i % 7 === 0 ? 2 : s)), best: stars(200, 30), cur: null, badges: ['monde1'], rankSeen: 8 };
    const total = full.stars.reduce((a, b) => a + b, 0);
    const { context, page } = await open({ width: 360, height: 640 }, { save: full });
    assert.equal(await page.locator('#renewed').isHidden(), true, 'no "levels renewed" notice');
    assert.equal((await state(page)).total, total);
    assert.match(await page.locator('#bGo').textContent(), /Niveau\s*201/, 'the level after the last finished one is open');
    await page.locator('#bWorlds').tap();
    assert.equal(await page.locator('.wc').count(), 15);
    assert.equal(await page.locator('.wc[disabled]').count(), 4, 'worlds 12 to 15 are still locked');
    await playLevel(page, 201);
    const stored = await page.evaluate(k => JSON.parse(localStorage.getItem(k)), KEY);
    assert.equal(stored.stars.length, 300);
    assert.deepEqual(stored.stars.slice(0, 200), full.stars, 'the 200 first levels keep their stars');
    assert.equal(stored.stars[200], 3);
    assert.equal(stored.max, 202);
    await context.close();
  });

  // ---------------------------------------------------------------- look "Soleil": text size and contrast (AA)
  const lum = ([r, g, b]) => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const rgb = s => { const m = /rgba?\(([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)(?:[, /]+([\d.]+))?\)/.exec(s); return m ? [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]] : null; };
  const hex = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16));
  // every visible element that carries its own text: size, colour and the first opaque background behind it
  const probeText = page => page.evaluate(() => {
    const out = [];
    const bgOf = el => { for (let e = el; e; e = e.parentElement) { const c = getComputedStyle(e).backgroundColor; if (c && !/rgba\(.*, 0\)$|transparent/.test(c)) return c; } return 'rgb(255, 247, 234)'; };
    document.querySelectorAll('body *').forEach(el => {
      const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
      if (!r.width || !r.height || cs.visibility === 'hidden' || cs.display === 'none') return;
      for (let e = el; e; e = e.parentElement) if (e.hidden || getComputedStyle(e).display === 'none') return;
      const own = [...el.childNodes].filter(n => n.nodeType === 3 && n.nodeValue.trim()).map(n => n.nodeValue.trim()).join(' ');
      if (!own) return;
      out.push({ t: own.slice(0, 30), id: el.id || el.className || el.tagName, fs: parseFloat(cs.fontSize), fw: +cs.fontWeight, up: cs.textTransform === 'uppercase', color: cs.color, bg: bgOf(el), op: +cs.opacity });
    });
    return out;
  });
  const checkText = (list, tag) => list.forEach(x => {
    assert.ok(x.fs >= (x.up ? 11 : 14), `${tag}: "${x.t}" (${x.id}) is ${x.fs}px${x.up ? ' (capitals)' : ''}`);
    const need = x.fs >= 24 || (x.fs >= 18.66 && x.fw >= 700) ? 3 : 4.5;
    const c = ratio(rgb(x.color), rgb(x.bg));
    assert.ok(c >= need, `${tag}: "${x.t}" (${x.id}) contrast ${c.toFixed(2)} < ${need} (${x.color} on ${x.bg})`);
  });

  await test('worlds: the 15 world names, the star counts and the lock fit in their card at 320 px', async () => {
    const { context, page } = await open({ width: 320, height: 568 }, { save: { level: 300, max: 300, stars: stars(299, 3), best: stars(299, 30), cur: null } });
    await page.locator('#bWorlds').tap();
    const r = await page.evaluate(() => [...document.querySelectorAll('#wlist .wc')].map(c => {
      const q = c.getBoundingClientRect(), nm = c.querySelector('.nm'), sc = c.querySelector('.sc'), n = nm.getBoundingClientRect(), s = sc.getBoundingClientRect();
      return { t: nm.textContent, cut: nm.scrollWidth - nm.clientWidth, room: q.right - 4 - Math.max(n.right, s.right, n.left + nm.scrollWidth), h: q.height };
    }));
    assert.equal(r.length, 15);
    r.forEach(x => { assert.ok(x.cut <= 0, `"${x.t}" is cut`); assert.ok(x.room >= 0, `"${x.t}" touches the edge of its card (${x.room.toFixed(1)} px)`); assert.ok(x.h >= 44); });
    await context.close();
  });

  await test('look: tokens as in the design system, no text under 14 px (11 px only for short capitals), AA contrast on every screen, symbols readable on the 10 colours', async () => {
    const { context, page } = await open({ width: 320, height: 568 }, { save: progressSave(60, 60) });
    const root = await page.evaluate(() => { const cs = getComputedStyle(document.documentElement); return Object.fromEntries(['--bg', '--sf', '--sand', '--hd', '--ink', '--ink2', '--line', '--ok', '--err', '--accent', '--on-accent', '--accent-text', '--r', '--rb', '--bw', '--lift'].map(k => [k, cs.getPropertyValue(k).trim()])); });
    assert.deepEqual(root, { '--bg': '#FFF7EA', '--sf': '#FFFFFF', '--sand': '#F3E3C8', '--hd': '#141010', '--ink': '#1B1612', '--ink2': '#5A4E44', '--line': '#1B1612', '--ok': '#1E7A46', '--err': '#B3261E', '--accent': '#FFB81C', '--on-accent': '#1B1612', '--accent-text': '#7A5C00', '--r': '14px', '--rb': '14px', '--bw': '2px', '--lift': '0 3px 0 #1B1612' });
    const pairs = [['--ink', '--bg'], ['--ink', '--sf'], ['--ink', '--sand'], ['--ink2', '--bg'], ['--ink2', '--sf'], ['--ink2', '--sand'], ['--accent-text', '--bg'], ['--accent-text', '--sf'],
      ['--on-accent', '--accent'], ['--sf', '--hd'], ['--sf', '--ok'], ['--sf', '--err']];
    pairs.forEach(([f, b]) => assert.ok(ratio(hex(root[f]), hex(root[b])) >= 4.5, `${f} on ${b}: ${ratio(hex(root[f]), hex(root[b])).toFixed(2)}`));
    // screens
    checkText(await probeText(page), 'accueil');
    await page.locator('#bWorlds').tap(); checkText(await probeText(page), 'mondes');
    await page.locator('.wc').first().tap(); checkText(await probeText(page), 'grille');
    await page.locator('#bGBack').tap(); await page.locator('#bWBack').tap();
    await page.locator('#bBadges').tap(); checkText(await probeText(page), 'badges');
    await page.locator('#bBBack').tap();
    await page.evaluate(() => window.__game.loadLevel(100));
    checkText(await probeText(page), 'jeu');
    // the symbol of each of the 10 colours is a graphic: 3:1 at least against its ball
    const balls = await page.evaluate(() => [...document.querySelectorAll('.ball:not(.hid)')].map(e => ({ bg: getComputedStyle(e).backgroundColor, fg: getComputedStyle(e.querySelector('svg')).fill })));
    const uniq = new Map(balls.map(b => [b.bg, b]));
    assert.equal(uniq.size, 10, 'ten colours on level 100');
    uniq.forEach(b => assert.ok(ratio(rgb(b.fg), rgb(b.bg)) >= 3, `symbol ${b.fg} on ${b.bg}: ${ratio(rgb(b.fg), rgb(b.bg)).toFixed(2)}`));
    await playLevel(page, 100);
    await page.locator('#win').waitFor({ state: 'visible' });
    checkText(await probeText(page), 'victoire');
    await context.close();
    // the dialogs
    const r2 = await open({ width: 320, height: 568 }, { hash: '#defi-30-60', save: progressSave(40, 4) });
    await r2.page.locator('#bHome').tap();
    await r2.page.locator('#bGo').tap();
    await r2.page.locator('#confirm').waitFor({ state: 'visible' });
    checkText(await probeText(r2.page), 'confirmation');
    await r2.context.close();
    const r3 = await open({ width: 320, height: 568 }, { save: { fp: 'other', level: 3, max: 3, stars: [3, 3], best: [], cur: null } });
    await r3.page.locator('#renewed').waitFor({ state: 'visible' });
    checkText(await probeText(r3.page), 'niveaux renouvelés');
    await r3.context.close();
  });

  await test('host events: only the listed ones, with only the listed fields', async () => {
    const { context, page } = await open({ width: 360, height: 640 }, { hash: `#defi-2-${P(2) + 3}` });
    await tapMoves(page, SOL.levels[1]);                         // challenge result + level_complete
    await page.locator('#win').waitFor({ state: 'visible' });
    await page.evaluate(d => window.__game.setToday(d), dateOf(60));
    await playToday(page);                                       // daily_complete
    await page.evaluate(d => window.__game.setToday(d), dateOf(70));   // streak_lost
    const m = await allMsgs(page);
    const allowed = {
      save: ['data'],
      level_complete: ['level', 'moves', 'stars'], daily_complete: ['day', 'moves', 'streak'], streak_lost: [],
      rank_up: ['rank'], badge: ['id'], share: ['kind'], challenge_open: ['level', 'target', 'day'],
      challenge_result: ['level', 'moves', 'target', 'won', 'day'],
    };
    const names = new Set(m.map(x => x.event));
    for (const e of ['level_complete', 'daily_complete', 'streak_lost', 'challenge_open', 'challenge_result']) assert.ok(names.has(e), 'missing event ' + e);
    m.forEach(x => {
      assert.ok(x.event in allowed, 'unlisted event ' + x.event);
      assert.equal(x.source, 'mini-jeu'); assert.equal(x.game, 'tri-couleurs');
      Object.keys(x).filter(k => !['source', 'game', 'event'].includes(k)).forEach(k => assert.ok(allowed[x.event].includes(k), `${x.event}: unexpected field ${k}`));
    });
    const lc = m.find(x => x.event === 'level_complete');
    assert.deepEqual(lc, { source: 'mini-jeu', game: 'tri-couleurs', event: 'level_complete', level: 2, moves: SOL.levels[1].length, stars: 3 });
    await context.close();
  });

  await test('share: result text without spoiler, clipboard fallback', async () => {
    const { context, page } = await open();
    await page.evaluate(() => {
      window.__shared = [];
      Object.defineProperty(navigator, 'share', { configurable: true, value: d => { window.__shared.push(d); return Promise.resolve(); } });
    });
    await page.locator('#bGo').tap();
    await tapMoves(page, SOL.levels[0]);
    await page.locator('#win').waitFor({ state: 'visible' });
    await page.locator('#bShare').tap();
    const shared = await page.evaluate(() => window.__shared);
    assert.equal(shared.length, 1);
    assert.equal(shared[0].text, `Pile Poil · Niveau 1 en ${SOL.levels[0].length} coups ⭐⭐⭐`);
    await page.evaluate(() => {
      Object.defineProperty(navigator, 'share', { configurable: true, value: undefined });
      window.__copied = [];
      Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: t => { window.__copied.push(t); return Promise.resolve(); } } });
    });
    await page.locator('#bShare').tap();
    await page.waitForFunction(() => document.getElementById('bShare').textContent === 'Copié\u00a0!');
    assert.deepEqual(await page.evaluate(() => window.__copied), [shared[0].text]);
    await context.close();
  });

  // ---------------------------------------------------------------- layout
  for (const vp of [{ width: 320, height: 568 }, { width: 360, height: 640 }, { width: 430, height: 932 }]) {
    await test(`layout ${vp.width}x${vp.height}: home, world grid, heaviest levels, win screen: no scroll, targets >= 44 px`, async () => {
      const save = { level: 40, max: 40, stars: stars(39, 2), best: stars(39, 30), cur: null, streak: 12, jokers: 2, lastDay: Math.floor(Date.now() / 864e5) - 1, badges: ['monde1'], rankSeen: 3 };
      const { context, page } = await open(vp, { save });
      const tag = `@${vp.width}x${vp.height}`;
      // home
      checkFit(await measure(page, '#home button'), 'home ' + tag);
      await shot(page, `home-${vp.width}x${vp.height}`);
      // worlds, grid of a world, badges
      await page.locator('#bWorlds').tap();
      checkFit(await measure(page, '#worlds button'), 'worlds ' + tag);
      await shot(page, `worlds-${vp.width}x${vp.height}`);
      await page.locator('[data-world="1"]').tap();
      checkFit(await measure(page, '#wgrid button'), 'world grid ' + tag);
      await shot(page, `grid-${vp.width}x${vp.height}`);
      await page.locator('#bGBack').tap(); await page.locator('#bWBack').tap();
      await page.locator('#bBadges').tap();
      checkFit(await measure(page, '#badges button'), 'badges ' + tag);
      const rows = await measure(page, '#blist .bd');
      assert.equal(rows.targets.length, 8);
      rows.targets.forEach(q => assert.ok(q.b <= rows.ih && q.h >= 44, 'badge row out of screen'));
      await shot(page, `badges-${vp.width}x${vp.height}`);
      await page.locator('#bBBack').tap();
      // game: the most loaded levels
      const picks = await page.evaluate(() => {
        const L = window.__game.levels, score = l => l.tubes.length * 100 + l.cap * 10 + (l.mystery ? 1 : 0);
        let heavy = 0, tall = 0, short = -1, myst = -1;
        L.forEach((l, i) => {
          if (score(l) > score(L[heavy])) heavy = i;
          if (l.cap === 4 && l.tubes.length >= 12 && !l.mystery) tall = i;
          if (short < 0 && l.caps.some(c => c < l.cap) && !l.mystery) short = i;
          if (myst < 0 && l.mystery) myst = i;
        });
        return [1, 10, heavy + 1, tall + 1, short + 1, myst + 1];
      });
      for (const n of picks) {
        await page.evaluate(k => window.__game.loadLevel(k), n);
        const m = await measure(page, '[data-tube], header button, footer button');
        const t = `level ${n} ${tag}`;
        checkFit(m, t);
        const tubes = (await page.evaluate(() => [...document.querySelectorAll('[data-tube]')].map(e => { const q = e.getBoundingClientRect(); return { l: q.left, t: q.top, r: q.right, b: q.bottom }; })));
        const info = await page.evaluate(() => ({
          board: (q => ({ t: q.top, b: q.bottom }))(document.getElementById('board').getBoundingClientRect()),
          footer: document.querySelector('footer').getBoundingClientRect().top,
          balls: [...document.querySelectorAll('.ball')].map(e => { const q = e.getBoundingClientRect(); return { l: q.left, t: q.top, r: q.right, b: q.bottom, w: q.width }; }),
          iw: window.innerWidth, ih: window.innerHeight,
        }));
        tubes.forEach((q, i) => {
          assert.ok(q.t >= info.board.t - 0.5 && q.b <= info.board.b + 0.5, `${t}: tube ${i} out of the board`);
          assert.ok(q.b <= info.footer, `${t}: tube ${i} under the buttons`);
        });
        for (let i = 0; i < tubes.length; i++) for (let j = i + 1; j < tubes.length; j++) {
          const a = tubes[i], c = tubes[j];
          assert.ok(a.r <= c.l + 0.5 || c.r <= a.l + 0.5 || a.b <= c.t + 0.5 || c.b <= a.t + 0.5, `${t}: tubes ${i} and ${j} overlap`);
        }
        info.balls.forEach((q, i) => {
          assert.ok(q.l >= 0 && q.t >= 0 && q.r <= info.iw && q.b <= info.ih, `${t}: ball ${i} out of screen`);
          assert.ok(q.w >= 24, `${t}: balls too small (${q.w}px)`);
        });
        await tube(page, 0).tap();                           // a lifted ball stays on screen too
        await page.waitForTimeout(250);
        const lifted = await page.evaluate(() => [...document.querySelectorAll('.ball')].map(e => e.getBoundingClientRect().top));
        assert.ok(Math.min(...lifted) >= info.board.t - 0.5, `${t}: lifted ball leaves the board`);
        if (n === picks[2]) await shot(page, `heaviest-${vp.width}x${vp.height}`);
        else if (n === picks[5]) await shot(page, `mystery-${vp.width}x${vp.height}`);
        else if (n === picks[4]) await shot(page, `short-${vp.width}x${vp.height}`);
        await tube(page, 0).tap();
      }
      await context.close();

      // win screen with a challenge result, a rank-up and two badges: the longest content
      const b = await open(vp, { save: { level: 20, max: 20, stars: stars(19, 3), best: stars(19, 20), cur: null, rankSeen: 0 }, hash: '#defi-20-5' });
      await b.page.evaluate(sol => sol.forEach(([f, t]) => window.__game.applyMove(f, t)), SOL.levels[19]);
      await b.page.locator('#win').waitFor({ state: 'visible' });
      await b.page.waitForTimeout(500);
      const w = await measure(b.page, '#win .btn');
      checkFit({ ...w, sw: w.sw, sh: w.sh }, `win ${tag}`);
      const card = await b.page.evaluate(() => { const q = document.querySelector('#win .card').getBoundingClientRect(); return { t: q.top, b: q.bottom, l: q.left, r: q.right, ih: window.innerHeight, iw: window.innerWidth }; });
      assert.ok(card.t >= 0 && card.b <= card.ih && card.l >= 0 && card.r <= card.iw, `win card out of screen ${tag}: ${JSON.stringify(card)}`);
      await shot(b.page, `win-full-${vp.width}x${vp.height}`);
      await b.context.close();
    });
  }

  await test('reduced motion: still playable, no confetti', async () => {
    const { context, page } = await open({ width: 360, height: 640 }, { extra: { reducedMotion: 'reduce' } });
    await page.locator('#bGo').tap();
    await tapMoves(page, SOL.levels[0]);
    await page.locator('#win').waitFor({ state: 'visible' });
    assert.equal(await page.locator('#win .bit').count(), 0);
    await context.close();
  });

  await test('no network request besides the file itself, no console error', async () => {
    assert.deepEqual(problems, []);
  });

  await browser.close();
  const failed = results.filter(ok => !ok).length;
  console.log(`\n${results.length - failed}/${results.length} passed`);
  process.exit(failed ? 1 : 0);
})().catch(async e => {
  console.error(e);
  if (browser) await browser.close();
  process.exit(1);
});
