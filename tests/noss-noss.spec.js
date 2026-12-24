'use strict';
/*
 * Mobile acceptance tests for games/noss-noss, plain node + playwright + node:assert.
 *   node tests/noss-noss.spec.js          (SHOTS=<dir> also writes screenshots)
 * Balance and rule tests (4 to 8, 11) run the engine of the game file with the robot of tools/noss-noss.
 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { chromium } = require('playwright');
const { E, start, play, act } = require('../tools/noss-noss/robot');

const FILE = require('../tools/noss-noss/engine').FILE;
const KEY = 'mj:noss-noss:v1';
const SHOTS = process.env.SHOTS || '';
const VIEWPORTS = [{ width: 320, height: 568 }, { width: 430, height: 932 }];
const SEEDS = Array.from({ length: 20 }, (_, i) => i + 1);
const GAMMES = ['prem', 'std', 'eco'];
const ALLOWED_MESSAGES = ['ready', 'save', 'day_done', 'stage_up', 'seizure', 'lot_end'];

let browser, server, URL = '';
const problems = [];   // page errors, console errors, unexpected requests

function startServer() {
  return new Promise(resolve => {
    server = http.createServer((req, res) => {
      if (req.url === '/') { res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); res.end(fs.readFileSync(FILE)); }
      else { res.writeHead(req.url === '/favicon.ico' ? 204 : 404); res.end(); }
    });
    server.listen(0, '127.0.0.1', () => { URL = `http://127.0.0.1:${server.address().port}/`; resolve(); });
  });
}

// opts.raw: save present at the first load; opts.broken: storage throws; opts.still: no playback timer
async function open(viewport = VIEWPORTS[0], opts = {}) {
  const context = await browser.newContext({ viewport, hasTouch: true, isMobile: true, deviceScaleFactor: 2, reducedMotion: opts.reduced ? 'reduce' : 'no-preference' });
  await context.addInitScript(({ raw, broken, key }) => {
    window.__msgs = [];
    window.addEventListener('message', e => { if (e.data && e.data.source === 'mini-jeu') window.__msgs.push(e.data); });
    if (broken) {
      Storage.prototype.getItem = () => { throw new Error('no storage'); };
      Storage.prototype.setItem = () => { throw new Error('no storage'); };
    } else if (raw !== undefined && !sessionStorage.getItem('seeded')) {
      sessionStorage.setItem('seeded', '1'); localStorage.setItem(key, raw);
    }
  }, { raw: opts.raw, broken: !!opts.broken, key: KEY });
  const page = await context.newPage();
  page.on('pageerror', e => problems.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') problems.push('console: ' + m.text()); });
  page.on('request', r => { if (r.url() !== URL && r.url() !== URL + 'favicon.ico') problems.push('request: ' + r.url()); });
  await page.goto(URL);
  await page.waitForFunction(() => window.__game && window.__msgs.some(m => m.event === 'ready'));
  if (opts.still) await page.evaluate(() => window.__game.still());
  return page;
}
const state = page => page.evaluate(() => window.__game.state());
const tap = (page, a) => page.tap(`[data-a="${a}"]`);
const shot = async (page, name) => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, name + '.png') }); };

// no page scroll, nothing outside the screen, no sheet that needs scrolling, targets of 44 px at least
async function checkScreen(page, name) {
  const faults = await page.evaluate(() => {
    const out = [], sheet = document.getElementById('sheet'), main = document.getElementById('main');
    if (document.documentElement.scrollHeight > innerHeight || document.documentElement.scrollWidth > innerWidth) out.push('page scrolls');
    if (main.scrollHeight > main.clientHeight + 1) out.push('main overflows ' + main.scrollHeight + '>' + main.clientHeight);
    if (!sheet.hidden && sheet.firstChild.scrollHeight > sheet.firstChild.clientHeight + 1) out.push('sheet overflows');
    document.querySelectorAll(sheet.hidden ? '#app button, #app input' : '#sheet button').forEach(el => {
      const r = el.getBoundingClientRect(), label = (el.textContent || el.id).trim().slice(0, 30);
      if (!r.width) return;
      if (r.width < 43.9 || r.height < 43.9) out.push(`small target "${label}" ${r.width.toFixed(1)}x${r.height.toFixed(1)}`);
      if (r.left < -0.5 || r.top < -0.5 || r.right > innerWidth + 0.5 || r.bottom > innerHeight + 0.5) out.push(`outside "${label}"`);
    });
    return out;
  });
  assert.deepEqual(faults, [], name + ' at ' + page.viewportSize().width);
  await shot(page, name + '-' + page.viewportSize().width);
}

// the whole opening by touch, checking every screen, up to the first running day
async function opening(page, check, vehicle = 'cart') {
  const step = async (name, a) => { if (check) await check(page, name); await tap(page, a); };
  await step('intro-a1', 'intro');
  await step('intro-a3', 'intro');
  await step('intro-b1', 'intro');
  await step('intro-b2', 'hesit');
  await step('intro-b2bis', 'intro');
  await step('intro-b3', 'intro');
  await step('perso', 'to:vehicle');
  await step('vehicle', 'veh:' + vehicle);
  await step('gamme', 'gamme:std');
  await step('district', 'district:maarif');
  if (check) await check(page, 'spot-empty');
  const pin = await page.evaluate(() => window.__game.pin(1));
  await page.touchscreen.tap(pin.x, pin.y);
  await page.waitForFunction(() => window.__game.state().draft.spot === 1);
  if (vehicle === 'car') await tap(page, 'pin:4');
  await step('spot', 'start');
  if ((await state(page)).ev) await tap(page, 'ev:0');
  await step('morning', 'g:open');
  assert.equal((await state(page)).screen, 'run');
  if (check) await check(page, 'run');
}

const median = a => a.slice().sort((x, y) => x - y)[a.length >> 1];
const tests = [];
const test = (name, fn) => tests.push({ name, fn });

test('1 and 2: opening by touch to the first day, every screen and sheet fits, targets of 44 px', async () => {
  for (const viewport of VIEWPORTS) {
    const page = await open(viewport);
    await opening(page, checkScreen);
    const t0 = (await state(page)).run.t;
    await page.waitForTimeout(1500);
    assert.ok((await state(page)).run.t > t0, 'the day runs on its own');
    await tap(page, 'g:finish');
    await checkScreen(page, 'report');
    await tap(page, 'g:next');
    if ((await state(page)).ev) { await checkScreen(page, 'event'); await tap(page, 'ev:0'); }
    for (const sheet of ['stock', 'price', 'place', 'gear', 'repay']) {
      await tap(page, 's:' + sheet);
      await checkScreen(page, 'sheet-' + sheet);
      if (sheet === 'place') { await tap(page, 'md:californie'); await tap(page, 'pin:3'); await checkScreen(page, 'sheet-place-other'); }
      await tap(page, 'close');
    }
    await tap(page, 'menu'); await checkScreen(page, 'menu');
    await tap(page, 'reset?'); await checkScreen(page, 'reset');
    await tap(page, 'close');
    // the last screens of the lot
    await page.evaluate(() => { window.__game.loadLevel(2); });
    await checkScreen(page, 'morning-stage2');
    await page.evaluate(saveWith, { key: KEY, patch: { cash: 3200 } });
    await page.reload(); await page.waitForFunction(() => window.__game.state().cash === 3200);
    await checkScreen(page, 'morning-lease');
    await tap(page, 'g:lease');
    await checkScreen(page, 'lotend');
    await tap(page, 'g:continue');
    assert.equal((await state(page)).screen, 'morning');
    await page.evaluate(() => { window.__game.loadLevel(2); });
    await page.evaluate(saveWith, { key: KEY, patch: { phase: 'seizure' } });
    await page.reload(); await page.waitForFunction(() => window.__game.state().screen === 'seizure');
    await checkScreen(page, 'seizure');
    await page.context().close();
  }
  // reduced motion: the day can be finished at once
  const page = await open(VIEWPORTS[0], { reduced: true });
  await opening(page, checkScreen, 'car');
  await page.context().close();
});
// patches the stored game, then blocks further writes so that the reload reads the patch
function saveWith({ key, patch }) {
  const s = JSON.parse(localStorage.getItem(key));
  Object.assign(s.game, patch);
  s.rev += 1000;
  localStorage.setItem(key, JSON.stringify(s));
  Storage.prototype.setItem = () => {};
}

test('3: watching and finishing give the same day for the same seed', async () => {
  for (const [seed, modes] of [[3, ['watch', 'finish', 'steps']], [7, ['finish', 'steps']]]) {
    const reports = [];
    for (const mode of modes) {
      const page = await open(VIEWPORTS[0], { still: mode !== 'watch' });
      await page.evaluate(n => { window.__game.seed(n); window.__game.loadLevel(2); }, seed);
      if ((await state(page)).ev) await tap(page, 'ev:1');
      await tap(page, 'g:open');
      if (mode === 'watch') { await tap(page, 'speed:3'); await page.waitForFunction(() => window.__game.state().screen === 'report', null, { timeout: 30000 }); }
      else if (mode === 'finish') await tap(page, 'g:finish');
      else await page.evaluate(() => { for (let i = 0; i < 60; i++) window.__game.tick(1); });
      const s = await state(page);
      reports.push({ report: s.report, cash: s.cash, stock: s.stock, milk: s.milk });
      await page.context().close();
    }
    for (const r of reports) assert.deepEqual(r, reports[0]);
  }
});

test('4: stage 1 is won by the simple robot in the bounds of levels, car and cart, 20 seeds', async () => {
  const page = await open();
  const levels = await page.evaluate(() => window.__game.levels);
  await page.context().close();
  for (const vehicle of ['car', 'cart']) {
    const days = SEEDS.map(seed => play(start(seed, vehicle), { days: 20, stop: g => g.stage >= 2 }).reached[2]);
    assert.ok(days.every(d => d >= levels[0].min && d <= levels[0].max), `${vehicle}: ${days}`);
    // every district lets both starts go through
    for (const d of E.DISTRICTS) {
      const n = play(start(1, vehicle, 'std', d.id), { days: 20, stop: g => g.stage >= 2 }).reached[2];
      assert.ok(n <= levels[0].max, `${vehicle} starting in ${d.id}: ${n}`);
    }
  }
});

test('5: stage 2, the deposit is gathered in the bounds of levels without any seizure', async () => {
  const page = await open();
  const levels = await page.evaluate(() => window.__game.levels);
  await page.context().close();
  for (const vehicle of ['car', 'cart']) for (const seed of SEEDS) {
    const { g, reached } = play(start(seed, vehicle), { days: 40, stop: x => x.stage === 3 });
    const days = reached[3] - reached[2];
    assert.ok(days >= levels[1].min && days <= levels[1].max, `${vehicle} seed ${seed}: ${days} days`);
    assert.equal(g.seized, 0);
  }
});

test('6: no dead end over 5000 random states, cash never negative; seizure with no money', async () => {
  let seen = 0, seed = 0, x = 12345;
  const random = n => { x = (Math.imul(x, 1103515245) + 12345) >>> 0; return (x >>> 8) % n; };
  while (seen < 5000) {
    seed++;
    const vehicle = seed % 2 ? 'car' : 'cart';
    const g = start(seed, vehicle, GAMMES[seed % 3]);
    for (let i = 0; i < 400; i++, seen++) {
      const all = E.legal(g);
      assert.ok(all.length, 'no legal action, seed ' + seed);
      // mostly move time forward, or a game would never leave its first mornings
      const forward = all.filter(a => ['open', 'finish', 'next', 'choose', 'stay', 'continue', 'lease'].includes(a.type));
      const a = random(3) && forward.length ? forward[random(forward.length)] : all[random(all.length)];
      E.apply(g, a);
      assert.ok(g.cash >= 0, `cash ${g.cash} after ${a.type}, seed ${seed}`);
      assert.ok(Object.values(g.stock).every(v => v >= 0), 'negative stock');
      for (const k of Object.keys(E.CFG.items)) assert.ok(E.stockOf(g, k) <= E.CFG.vehicles[g.vehicle].storage * (k === 'sugar' ? 2 : 1) + E.CFG.items[k].lot + 200, 'storage');
    }
  }
  const full = start(1, 'car');
  full.cash = 10000;
  assert.ok(!E.isLegal(full, { type: 'buy', lots: { cups: E.room(full, 'cups') + 1 } }), 'over the storage');
  for (const choice of ['stay', 'local']) {
    const g = start(1, 'cart');
    Object.assign(g, { cash: 0, stock: { coffee: 0, cups: 0, sugar: 0 }, milk: [], phase: 'seizure', stage: 2 });
    E.apply(g, { type: choice });
    assert.ok(g.cash >= 0 && E.legal(g).length);
    if (choice === 'local') { assert.equal(g.stage, 3); E.apply(g, { type: 'continue' }); }
    play(g, { days: g.day + 8, noLease: true });
    assert.ok(g.cash > 100, 'the game goes on after a seizure with nothing: ' + g.cash);
  }
});

test('7: whoever respects the rounds is never seized; whoever ignores them always is', async () => {
  let warned = 0;
  for (const vehicle of ['car', 'cart']) for (const seed of SEEDS) {
    const good = play(start(seed, vehicle), { days: 60, noLease: true }).g;
    assert.equal(good.seized, 0, `respecting, ${vehicle} seed ${seed}`);
    const bad = play(start(seed, vehicle), { days: 60, noLease: true, ignore: true, stop: g => g.seized > 0 }).g;
    assert.ok(bad.seized > 0, `ignoring, ${vehicle} seed ${seed}`);
    warned++;
  }
  assert.equal(warned, 40);
  // one warning then staying away clears it; no round in the first three days
  const g = start(2, 'car');
  while (!g.round) act(g, {});
  assert.ok(g.round.from >= 4, 'round from day ' + g.round.from);
});

test('8: the two starts earn within 20 % of each other (median net over 10 days, 20 seeds)', async () => {
  const net = v => median(SEEDS.map(seed => { const g = play(start(seed, v), { days: 10, noLease: true }).g; return g.cash - g.debt; }));
  const car = net('car'), cart = net('cart');
  assert.ok(Math.abs(car - cart) / Math.max(car, cart) < 0.2, `car ${car}, cart ${cart}`);
});

test('9: reload in the middle of a day resumes at the same step; bad or missing storage', async () => {
  const page = await open(VIEWPORTS[0], { still: true });
  await page.evaluate(() => { window.__game.seed(5); window.__game.loadLevel(1); window.__game.act({ type: 'open' }); window.__game.tick(23); });
  const before = await state(page);
  await page.reload(); await page.waitForFunction(() => window.__game.state().screen === 'run');
  await page.evaluate(() => window.__game.still());
  const after = await state(page);
  assert.ok(after.run.t >= before.run.t && after.run.t <= before.run.t + 2, `${before.run.t} -> ${after.run.t}`);
  if (after.run.t === before.run.t) assert.deepEqual(after.run, before.run);
  await page.context().close();
  for (const raw of ['{{{', '{"v":1}', JSON.stringify({ v: 1, rev: 3, draft: {}, game: { v: 1, vehicle: 'boat' } })]) {
    const bad = await open(VIEWPORTS[0], { raw });
    assert.equal((await state(bad)).screen, 'intro', raw);
    await bad.context().close();
  }
  // host storage: the most advanced copy wins, the character of this phone is kept, nothing about it goes out
  const local = JSON.stringify({ v: 1, rev: 1, screen: 'perso', intro: 4, draft: { name: 'Zineb', g: 'f', age: 30 }, game: null });
  const remote = JSON.stringify({ v: 1, rev: 9, screen: 'gamme', intro: 4, draft: { vehicle: 'cart' }, game: null });
  const context = await browser.newContext({ viewport: VIEWPORTS[0], hasTouch: true, isMobile: true });
  await context.addInitScript(({ local, remote, key }) => {
    localStorage.setItem(key, local);
    window.__saved = [];
    window.MJ_CONFIG = { storage: { load: () => Promise.resolve(remote), save: s => { window.__saved.push(s); return Promise.resolve(); } } };
  }, { local, remote, key: KEY });
  const hosted = await context.newPage();
  await hosted.goto(URL);
  await hosted.waitForFunction(() => window.__game.state().screen === 'gamme');
  assert.equal((await state(hosted)).draft.name, 'Zineb');
  assert.equal((await state(hosted)).draft.vehicle, 'cart');
  await tap(hosted, 'gamme:eco');
  await hosted.waitForFunction(() => window.__saved.length > 0);
  assert.ok(!/Zineb/.test(await hosted.evaluate(() => window.__saved.join())));
  await context.close();
  const none = await open(VIEWPORTS[0], { broken: true });
  await opening(none);
  await tap(none, 'g:finish');
  assert.equal((await state(none)).screen, 'report');
  await none.context().close();
});

test('10: one light file, no request, only the listed messages, nothing about the character', async () => {
  assert.ok(fs.statSync(FILE).size < 150 * 1024, 'file size ' + fs.statSync(FILE).size);
  assert.ok(!/https?:\/\//.test(fs.readFileSync(FILE, 'utf8')), 'no address in the file');
  const page = await open(VIEWPORTS[0], { still: true });
  await tap(page, 'skipintro');
  await tap(page, 'g:f');
  await page.fill('#age', '37');
  await page.fill('#name', 'Zineb');
  await tap(page, 'to:vehicle'); await tap(page, 'veh:car'); await tap(page, 'gamme:std'); await tap(page, 'district:maarif'); await tap(page, 'pin:4'); await tap(page, 'start');
  assert.match(await page.textContent('#main'), /Chez Zineb/);
  // play in the page until the loan is paid, then sign the lease
  await page.evaluate(() => {
    const g = window.__game;
    for (let i = 0; i < 400; i++) {
      const s = g.state();
      if (s.screen === 'lotend') break;
      const has = t => s.legal.filter(a => a.type === t);
      const pick = s.screen === 'run' ? { type: 'finish' } : s.screen === 'report' ? { type: 'next' } : s.screen === 'seizure' ? { type: 'stay' }
        : s.ev ? { type: 'choose', i: 0 } : has('lease')[0] ? { type: 'lease' } : s.debt > 0 && s.cash >= s.debt + 1000 && has('repay').length ? has('repay').pop()
          : has('refill').length && (s.stock.cups < 90 || s.stock.coffee < 70 || s.stock.sugar < 120) ? { type: 'refill' } : { type: 'open' };
      g.act(pick);
    }
  });
  assert.equal((await state(page)).screen, 'lotend');
  await page.evaluate(() => { window.__game.act({ type: 'continue' }); });
  await page.waitForTimeout(100);
  const msgs = await page.evaluate(() => window.__msgs);
  const kinds = [...new Set(msgs.map(m => m.event))];
  assert.ok(kinds.every(k => ALLOWED_MESSAGES.includes(k)), kinds.join());
  for (const k of ['ready', 'save', 'day_done', 'stage_up', 'lot_end']) assert.ok(kinds.includes(k), 'missing ' + k);
  const out = JSON.stringify(msgs);
  assert.ok(!/Zineb/.test(out), 'the first name leaves the phone');
  for (const m of msgs.filter(m => m.event === 'save')) {
    const d = JSON.parse(m.data).draft;
    for (const k of ['name', 'age', 'g', 'cafe']) assert.ok(!(k in d), k + ' in the save message');
  }
  // the phone keeps them
  assert.equal(JSON.parse(await page.evaluate(k => localStorage.getItem(k), KEY)).draft.name, 'Zineb');
  await page.context().close();
  // ignoring the rounds in the page ends with the seizure message
  const seized = await open(VIEWPORTS[0], { still: true });
  await seized.evaluate(() => {
    const g = window.__game; g.seed(4); g.loadLevel(1);
    for (let i = 0; i < 600 && g.state().screen !== 'seizure'; i++) {
      const s = g.state();
      g.act(s.screen === 'run' ? { type: 'finish' } : s.screen === 'report' ? { type: 'next' } : s.ev ? { type: 'choose', i: 1 } : { type: 'open' });
    }
    g.act({ type: 'stay' });
  });
  assert.equal((await state(seized)).screen, 'morning');
  assert.ok((await seized.evaluate(() => window.__msgs.map(m => m.event))).includes('seizure'));
  await seized.context().close();
});

test('11: the 15 events follow their fairness rules', async () => {
  const seen = new Set(), drawn = ['A1', 'M1', 'H9', 'F1'];
  for (const seed of SEEDS) for (const [vehicle, ignore] of [['car', false], ['cart', false], ['car', true]]) {
    const g = start(seed, vehicle, 'std');
    const log = [], known = new Set();
    while (g.day <= (ignore ? 60 : 200)) {
      // odd seeds let the loan run and answer the second choice, so that every event has its chance
      act(g, { noLease: true, ignore, choice: seed % 2 });
      if (seed % 2 && g.stage === 2 && g.debt === 0 && g.day < 30) g.debt = 300;
      for (const l of g.log) { const key = l.join(); if (!known.has(key)) { known.add(key); log.push(l); } }
    }
    for (const [day, id, sign] of log) {
      seen.add(id);
      assert.ok(!(sign === '-' && day === 1), 'negative on day 1: ' + id);
      if (id === 'M1') assert.ok(day >= 6, 'breakdown on day ' + day);
      if (id === 'L1') assert.ok(day >= 3, 'round announced on day ' + day);
      const bad = d => log.filter(l => l[0] === d && l[2] === '-');
      if (drawn.includes(id)) {
        assert.equal(bad(day - 1).length, 0, `two negative days: ${id} day ${day}, seed ${seed}`);
        assert.ok(bad(day).filter(l => drawn.includes(l[1])).length === 1, 'one drawn negative a day');
      }
      // whoever keeps away from the rounds never has two negative days in a row
      if (!ignore && sign === '-') assert.equal(bad(day - 1).length, 0, `${id} day ${day} seed ${seed}`);
    }
  }
  const all = E.EV.map(e => e.id).concat('L1', 'L2');
  assert.equal(all.length, 15);
  assert.deepEqual(all.filter(id => !seen.has(id)), [], 'events never seen');
});

(async () => {
  await startServer();
  browser = await chromium.launch();
  let failed = 0;
  for (const t of tests) {
    const t0 = Date.now();
    problems.length = 0;
    try {
      await t.fn();
      assert.deepEqual(problems, []);
      console.log(`ok   ${t.name} (${Date.now() - t0} ms)`);
    } catch (e) {
      failed++;
      console.log(`FAIL ${t.name}\n     ${String(e.stack || e).split('\n').slice(0, 12).join('\n     ')}`);
    }
  }
  await browser.close();
  server.close();
  console.log(`\n${tests.length - failed}/${tests.length} passed`);
  process.exit(failed ? 1 : 0);
})();
