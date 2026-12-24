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
const settled = page => page.waitForFunction(() => !window.__game.state().locked);
const tap = async (page, a) => { await settled(page); await page.tap(`[data-a="${a}"]`); };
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
      const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), range = document.createRange(), boxes = [];
      for (let n = walk.nextNode(); n; n = walk.nextNode()) if (n.textContent.trim() && !n.parentElement.closest('.sr')) { range.selectNodeContents(n); boxes.push(...range.getClientRects()); }
      el.querySelectorAll('svg').forEach(v => boxes.push(v.getBoundingClientRect()));
      if (boxes.some(b => b.width && (b.left < r.left + 3 || b.right > r.right - 3 || b.top < r.top || b.bottom > r.bottom))) out.push(`text touches or leaves "${label}"`);
    });
    return out;
  });
  assert.deepEqual(faults, [], name + ' at ' + page.viewportSize().width);
  await shot(page, name + '-' + page.viewportSize().width);
}

// the whole opening by touch, checking every screen, up to the first running day
async function opening(page, check, vehicle = 'cart') {
  const step = async (name, a) => { if (check) await check(page, name); await tap(page, a); };
  await step('intro-a', 'intro');
  await step('intro-b', 'hesit');
  await step('intro-b-bis', 'intro');
  await step('perso', 'to:vehicle');
  await step('vehicle', 'veh:' + vehicle);
  await step('gamme', 'gamme:std');
  await step('district', 'district:maarif');
  if (check) await check(page, 'spot-empty');
  const pin = await page.evaluate(() => window.__game.pin(1));
  await settled(page);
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
    await checkScreen(page, 'profile');   // café name and age, asked on the first report
    await tap(page, 'profile');
    await checkScreen(page, 'report');
    await tap(page, 'g:next');
    if ((await state(page)).ev) { await checkScreen(page, 'event'); await tap(page, 'ev:0'); }
    for (const sheet of ['stock', 'price', 'place', 'gear', 'repay']) {
      await tap(page, 's:' + sheet);
      await checkScreen(page, 'sheet-' + sheet);
      if (sheet === 'place') { await tap(page, 'md:californie'); await tap(page, 'pin:3'); await checkScreen(page, 'sheet-place-other'); }
      if (sheet === 'price') {   // no price wraps on two lines
        const tall = await page.$$eval('#sheet .val', l => l.filter(e => e.getBoundingClientRect().height > 30).map(e => e.textContent));
        assert.deepEqual(tall, []);
      }
      await tap(page, 'close');
    }
    await tap(page, 'menu'); await checkScreen(page, 'menu');
    await tap(page, 'reset?'); await checkScreen(page, 'reset');
    await tap(page, 'close');
    // the last screens of the lot
    await page.evaluate(() => { window.__game.loadLevel(2); });
    await checkScreen(page, 'morning-stage2');
    await page.evaluate(saveWith, { key: KEY, patch: { cash: 2990, ev: null } });
    await page.reload(); await page.waitForFunction(() => window.__game.state().cash === 2990);
    if ((await state(page)).screen === 'morning') {
      if ((await state(page)).ev) await tap(page, 'ev:1');
      await tap(page, 'g:open'); await tap(page, 'g:finish');
      await checkScreen(page, 'report-ready');
      await tap(page, 'g:next');
    }
    await checkScreen(page, 'lotend');
    await tap(page, 'g:continue');
    assert.equal((await state(page)).screen, 'morning');
    if ((await state(page)).ev) await tap(page, 'ev:1');
    await checkScreen(page, 'sheet-week');
    await tap(page, 'week:stars');
    await checkScreen(page, 'morning-week');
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

test('4: stage 1 is won by the simple robot in the bounds of levels, three ranges, car and cart, 20 seeds; a negligent player fails', async () => {
  const page = await open();
  const levels = await page.evaluate(() => window.__game.levels);
  await page.context().close();
  const faults = [];
  for (const gamme of GAMMES) for (const vehicle of ['car', 'cart']) {
    const days = SEEDS.map(seed => play(start(seed, vehicle, gamme), { days: 20, stop: g => g.stage >= 2 }).reached[2] || 99);
    if (!days.every(d => d >= levels[0].min && d <= levels[0].max)) faults.push(`${gamme} ${vehicle}: ${days}`);
    if (gamme === 'std' && median(days) !== 5) faults.push(`${gamme} ${vehicle}: median ${median(days)}, wanted 5`);
    // every district lets both starts go through
    for (const d of E.DISTRICTS) {
      const n = play(start(1, vehicle, gamme, d.id), { days: 20, stop: g => g.stage >= 2 }).reached[2] || 99;
      if (n > levels[0].max) faults.push(`${gamme} ${vehicle} starting in ${d.id}: ${n}`);
    }
    const lazy = SEEDS.filter(seed => (play(start(seed, vehicle, gamme), { days: levels[0].max, negligent: true, stop: g => g.stage >= 2 }).reached[2] || 99) <= levels[0].max);
    if (lazy.length) faults.push(`${gamme} ${vehicle}: the negligent player passes with seeds ${lazy}`);
  }
  assert.deepEqual(faults, []);
});

test('5: stage 2, the deposit is gathered in the bounds of levels without any seizure, three ranges', async () => {
  const page = await open();
  const levels = await page.evaluate(() => window.__game.levels);
  await page.context().close();
  assert.ok(levels[1].max <= 7, 'stage 2 is bounded at 7 days');
  const faults = [];
  for (const gamme of GAMMES) for (const vehicle of ['car', 'cart']) {
    const days = SEEDS.map(seed => {
      const { g, reached } = play(start(seed, vehicle, gamme), { days: 40, stop: x => x.stage === 3 });
      assert.equal(g.seized, 0);
      // the deposit is now noted the evening it is reached (no lease to sign the next morning): days worked
      return (reached[3] || 99) - reached[2] + 1;
    });
    if (!days.every(d => d >= levels[1].min && d <= levels[1].max)) faults.push(`${gamme} ${vehicle}: ${days}`);
  }
  assert.deepEqual(faults, []);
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
      const forward = all.filter(a => ['open', 'finish', 'next', 'choose', 'stay', 'continue'].includes(a.type));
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
  for (const choice of ['stay']) {
    const g = start(1, 'cart');
    Object.assign(g, { cash: 0, stock: { coffee: 0, cups: 0, sugar: 0 }, milk: [], phase: 'seizure', stage: 2 });
    E.apply(g, { type: choice });
    assert.ok(g.cash >= 0 && E.legal(g).length);
    assert.ok(!E.isLegal(g, { type: 'local' }), 'no local to rent yet');
    play(g, { days: g.day + 8, noLease: true });
    assert.ok(g.cash > 100, 'the game goes on after a seizure with nothing: ' + g.cash);
  }
});

// no event, a round drawn as soon as the rules allow it, average days
const calm = (day, subject) => subject === 4 ? 0 : subject === 3 ? 0.99 : 0.5;
function workDay(g) { Object.assign(g.stock, { coffee: 100, cups: 100, sugar: 200 }); g.milk = [[200, 2]];   // never short
  if (g.ev) E.apply(g, { type: 'choose', i: 0 }); E.apply(g, { type: 'open' }, calm); E.apply(g, { type: 'finish' }, calm); }
const nextDay = g => E.apply(g, { type: 'next' }, calm);
function goTo(g, district) {
  const d = E.DISTRICTS.find(x => x.id === district), spot = d.spots.findIndex((s, i) => E.allowed(g.vehicle, district, i));
  E.apply(g, { type: 'move', district, spot }, calm);
  assert.equal(g.district, district);
}
// a fresh game taken to the morning after a round was announced
function announced() {
  const g = E.newGame({ seed: 1, vehicle: 'car', gamme: 'std', district: 'maarif', spot: 4 });
  while (!g.round) { workDay(g); assert.equal(g.warn, 0); nextDay(g); assert.ok(g.day < 30, 'no round'); }
  return g;
}

test('7: the commune rule step by step; whoever respects the rounds is never seized, whoever ignores them is', async () => {
  // announced the day before, five days long, and nothing happens on the day of the announcement
  let g = announced();
  assert.ok(g.round.from >= 4 && g.round.from === g.day + 1, `announced day ${g.day} for day ${g.round.from}`);
  assert.equal(g.round.to - g.round.from + 1, 5, 'a round lasts five days');
  workDay(g); assert.equal(g.warn, 0, 'no warning before the round'); nextDay(g);
  // first warning: polite, and the four slots of the day are worked to the end
  workDay(g);
  assert.equal(g.warn, 1); assert.equal(g.report.warned, true); assert.equal(g.run.slot, 4); assert.ok(g.report.served > 0);
  assert.equal(g.run.t, 60, 'the warned day is worked to its last tick');
  assert.ok(g.report.by.every(v => v > 0), 'every slot of the warned day sells: ' + g.report.by);
  assert.ok(!g.run.seize, 'no seizure at the first warning');
  nextDay(g); assert.equal(g.phase, 'morning');
  // staying away until the end clears the warning
  const to = g.round.to;
  goTo(g, 'californie');
  while (g.day <= to) { workDay(g); assert.equal(g.warn, 1, 'kept while the round lasts'); nextDay(g); }
  assert.equal(g.warn, 0, 'cleared once the round is respected');
  assert.equal(g.round, null);
  assert.equal(g.seized, 0);
  // coming back: second warning without seizure, third one seizes
  g = announced(); workDay(g); nextDay(g);
  workDay(g); assert.equal(g.warn, 1); nextDay(g);
  goTo(g, 'californie'); workDay(g); nextDay(g);
  goTo(g, 'maarif'); workDay(g);
  assert.equal(g.warn, 2); assert.ok(!g.run.seize, 'no seizure at the second warning');
  nextDay(g); assert.equal(g.phase, 'morning'); assert.equal(g.seized, 0);
  workDay(g); assert.equal(g.warn, 3); assert.ok(g.run.seize);
  assert.equal(g.phase, 'report', 'the day is finished first');
  nextDay(g); assert.equal(g.phase, 'seizure'); assert.equal(g.seized, 1);
  // back during the round, then away again: the two warnings stay after the round
  g = announced(); workDay(g); nextDay(g);
  const end = g.round.to;
  workDay(g); assert.equal(g.warn, 1); nextDay(g);
  goTo(g, 'californie'); workDay(g); nextDay(g);
  goTo(g, 'maarif'); workDay(g); assert.equal(g.warn, 2); nextDay(g);
  goTo(g, 'californie');
  while (g.day <= end) { workDay(g); nextDay(g); }
  assert.equal(g.round, null);
  assert.equal(g.warn, 2, 'a round that was not respected keeps its warnings');
  // over long games
  for (const vehicle of ['car', 'cart']) for (const seed of SEEDS) {
    const good = play(start(seed, vehicle), { days: 60, noLease: true }).g;
    assert.equal(good.seized, 0, `respecting, ${vehicle} seed ${seed}`);
    const bad = play(start(seed, vehicle), { days: 60, noLease: true, ignore: true, stop: x => x.seized > 0 }).g;
    assert.ok(bad.seized > 0, `ignoring, ${vehicle} seed ${seed}`);
  }
});

test('8: the two starts earn within 20 % of each other over 5, 10 and 20 days, in the three ranges (median, 20 seeds)', async () => {
  const faults = [];
  for (const gamme of GAMMES) for (const days of [5, 10, 20]) {
    const net = v => median(SEEDS.map(seed => { const g = play(start(seed, v, gamme), { days, noLease: true }).g; return g.cash - g.debt; }));
    const car = net('car'), cart = net('cart');
    if (!(Math.abs(car - cart) / Math.max(car, cart) < 0.2)) faults.push(`${gamme} ${days} days: car ${car}, cart ${cart}`);
  }
  assert.deepEqual(faults, []);
});

test('17: every range is the best somewhere, premium is a trap nowhere (car and cart, 15 days)', () => {
  const faults = [];
  for (const semi of [false, true]) {
    const best = { eco: [], std: [], prem: [] };
    for (const d of E.DISTRICTS) d.spots.forEach((spot, i) => {
      for (const vehicle of ['car', 'cart']) {
        if (!E.allowed(vehicle, d.id, i)) continue;
        const net = gamme => median(SEEDS.map(seed => {
          const g = E.newGame({ seed, vehicle, gamme, district: d.id, spot: i });
          if (semi) g.up.semi = 1;
          play(g, { days: 15, noLease: true, ignore: true });
          return Math.round(g.cash - g.debt);
        }));
        const r = { eco: net('eco'), std: net('std'), prem: net('prem') };
        best[Object.keys(r).sort((x, y) => r[y] - r[x])[0]].push(spot[0] + '@' + d.id);
        if (!(r.prem >= r.std / 2)) faults.push(`${vehicle} ${spot[0]}@${d.id}${semi ? ' semi' : ''}: premium ${r.prem}, classic ${r.std}`);
      }
    });
    const has = (gamme, re) => best[gamme].some(x => re.test(x));
    const need = [['eco', /^factory/], ['eco', /^market/], ['eco', /^school/], ['std', /./], ['prem', /^office/], ['prem', /@(californie|villeverte)$/]];
    for (const where of E.DISTRICTS.flatMap(d => d.spots.map(s => s[0] + '@' + d.id)).filter(w => w.startsWith('dense@')))
      if (!best.std.includes(where)) faults.push(`classic is not the best on ${where}${semi ? ' with the semi-pro machine' : ''}`);
    for (const [gamme, re] of need) if (!has(gamme, re)) faults.push(`${gamme} is the best on no spot ${re}${semi ? ' with the semi-pro machine' : ''}`);
  }
  assert.deepEqual(faults, []);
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
  assert.ok(fs.statSync(FILE).size < 200 * 1024, 'file size ' + fs.statSync(FILE).size);
  assert.ok(!/https?:\/\//.test(fs.readFileSync(FILE, 'utf8')), 'no address in the file');
  const page = await open(VIEWPORTS[0], { still: true });
  await tap(page, 'skipintro');
  await tap(page, 'g:f');
  await page.fill('#name', 'Zineb');
  await tap(page, 'to:vehicle'); await tap(page, 'veh:car'); await tap(page, 'gamme:std'); await tap(page, 'district:maarif'); await tap(page, 'pin:4'); await tap(page, 'start');
  assert.match(await page.textContent('#main'), /Chez Zineb/);
  await tap(page, 'g:open'); await tap(page, 'g:finish');
  await page.fill('#cafe', 'Café Zineb'); await page.fill('#age', '37');
  await tap(page, 'profile');
  // play in the page until the loan is paid, then sign the lease
  await page.evaluate(() => {
    const g = window.__game;
    for (let i = 0; i < 400; i++) {
      const s = g.state();
      if (s.screen === 'lotend') break;
      const has = t => s.legal.filter(a => a.type === t);
      const pick = s.screen === 'run' ? { type: 'finish' } : s.screen === 'report' ? { type: 'next' } : s.screen === 'seizure' ? { type: 'stay' }
        : s.ev ? { type: 'choose', i: 0 } : s.debt > 0 && s.cash >= s.debt + 1000 && has('repay').length ? has('repay').pop()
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
  assert.ok(!/Zineb/.test(out), 'the first name or the café name leaves the phone');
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

test('12: first sale in under 30 s, two story screens, then only first name and gender', async () => {
  const page = await open(VIEWPORTS[0]);
  const t0 = Date.now(), READ = 2000;   // two seconds to read each screen
  let taps = 0;
  const go = async a => { await page.waitForTimeout(READ); await tap(page, a); taps++; };
  await go('intro'); await go('intro');
  assert.equal((await state(page)).screen, 'perso');
  assert.deepEqual(await page.$$eval('#main input, #main button', l => l.map(e => e.id || e.getAttribute('data-a'))), ['g:h', 'g:f', 'name', 'to:vehicle']);
  await go('to:vehicle'); await go('veh:cart'); await go('gamme:std'); await go('district:maarif');
  await go('pin:1'); await go('start');
  if ((await state(page)).ev) await go('ev:0');
  await go('g:open');
  await page.waitForFunction(() => { const s = window.__game.state(); return s.run && s.run.served > 0; });
  const seconds = (Date.now() - t0) / 1000;
  assert.ok(taps <= 9, taps + ' taps');
  assert.ok(seconds < 30, seconds + ' s');
  await page.context().close();
});

test('13: tokens show full and empty; the seizure button is readable; actions can be taken back', async () => {
  const page = await open(VIEWPORTS[0], { still: true });
  await page.evaluate(() => { window.__game.seed(3); window.__game.loadLevel(1); });
  await tap(page, 's:gear'); await tap(page, 'up:sign');
  const dots = await page.$$eval('.tok i', l => l.map(e => getComputedStyle(e).backgroundColor));
  assert.notEqual(dots[0], dots[2], 'full and empty tokens look the same');
  // prices back to the morning's: the decision comes back
  const before = await state(page);
  await tap(page, 's:price');
  await tap(page, 'pr:noir:0.5'); assert.equal((await state(page)).tokens, before.tokens - 1);
  await tap(page, 'pr:noir:-0.5'); assert.equal((await state(page)).tokens, before.tokens);
  // another range costs a decision and half the regulars, going back the same morning undoes it
  await tap(page, 'close');
  await page.evaluate(saveWith, { key: KEY, patch: { reg: { 'maarif:4': 12 } } });
  await page.reload(); await page.waitForFunction(() => window.__game.state().reg['maarif:4'] === 12);
  const start_ = await state(page);
  await tap(page, 's:price'); await tap(page, 'gm:prem');
  let s = await state(page);
  assert.equal(s.gamme, 'prem'); assert.equal(s.reg['maarif:4'], 6); assert.equal(s.tokens, start_.tokens - 1); assert.ok(s.price.noir > start_.price.noir);
  await checkScreen(page, 'sheet-price-prem');
  await tap(page, 'gm:std');
  s = await state(page);
  assert.deepEqual([s.gamme, s.reg['maarif:4'], s.tokens, s.price, s.cash], ['std', 12, start_.tokens, start_.price, start_.cash]);
  await tap(page, 'gm:prem'); await tap(page, 'pr:noir:0.5'); await tap(page, 'gm:std');
  s = await state(page);
  assert.deepEqual([s.gamme, s.tokens, s.price], ['std', start_.tokens, start_.price], 'the price decision comes back with the range');
  await tap(page, 'close');
  // staying home outside a round is confirmed
  await tap(page, 'g:skip'); await checkScreen(page, 'skip');
  await tap(page, 'close'); assert.equal((await state(page)).screen, 'morning');
  await tap(page, 'g:skip'); await tap(page, 'skip!'); assert.equal((await state(page)).screen, 'report');
  // machine upkeep
  await page.evaluate(() => { window.__game.loadLevel(2); });
  await page.evaluate(saveWith, { key: KEY, patch: { wear: 70 } });
  await page.reload(); await page.waitForFunction(() => window.__game.state().wear === 70);
  assert.match(await page.textContent('#main'), /machine fatigue/i);
  if ((await state(page)).ev) await tap(page, 'ev:1');
  await tap(page, 's:gear'); await checkScreen(page, 'sheet-gear-worn'); await tap(page, 'g:service');
  assert.equal((await state(page)).wear, 0);
  await page.context().close();
  // the small text of the main button is white like its label
  const lease = await open(VIEWPORTS[0], { still: true });
  await lease.evaluate(() => { window.__game.loadLevel(2); });
  await lease.evaluate(saveWith, { key: KEY, patch: { phase: 'seizure' } });
  await lease.reload(); await lease.waitForFunction(() => window.__game.state().screen === 'seizure');
  assert.equal(await lease.$eval('[data-a="g:stay"] small', e => getComputedStyle(e).color), 'rgb(255, 255, 255)');
  assert.equal(await lease.$('[data-a="g:local"]'), null);
  await lease.context().close();
});

test('14: every morning message is shown, a round elsewhere leaves the goal in sight', async () => {
  const page = await open(VIEWPORTS[0], { still: true });
  await page.evaluate(() => { window.__game.loadLevel(1); });
  await page.evaluate(saveWith, { key: KEY, patch: { day: 8, ev: null, notice: 'orderok orderko', helped: 8, round: { district: 'californie', from: 7, to: 11, warned: false, abused: false } } });
  await page.reload(); await page.waitForFunction(() => window.__game.state().day === 8);
  const text = await page.textContent('#main');
  for (const re of [/livrée et payée/, /commande annulée/, /famille t’a dépanné/, /Tournée à Californie/]) assert.match(text, re);
  assert.ok(await page.isVisible('#goal'), 'the goal stays');
  await checkScreen(page, 'morning-messages');
  assert.equal(await page.$$eval('#note .m', l => l.filter(e => e.offsetParent).length), 2, 'two messages at most on the screen');
  const h = await page.$eval('.scene', e => e.clientHeight);
  assert.ok(h >= 140, 'the scene keeps its room: ' + h);
  await tap(page, 'notes');
  for (const re of [/livrée et payée/, /commande annulée/, /famille t’a dépanné/]) assert.match(await page.textContent('#sheet'), re);
  await checkScreen(page, 'sheet-notes');
  // stage 2 adds the deposit bar: with a round elsewhere, one message only so that the scene keeps its room
  await page.evaluate(() => { window.__game.loadLevel(2); });
  await page.evaluate(saveWith, { key: KEY, patch: { day: 8, ev: null, notice: 'orderok orderko', helped: 8, round: { district: 'californie', from: 7, to: 11, warned: false, abused: false } } });
  await page.reload(); await page.waitForFunction(() => window.__game.state().day === 8 && window.__game.state().stage === 2);
  assert.ok(await page.isVisible('#goal .gaugebar'), 'the deposit bar is there');
  await checkScreen(page, 'morning-messages-stage2');
  const h2 = await page.$eval('.scene', e => e.clientHeight);
  assert.ok(h2 >= 140, 'the scene keeps its room at stage 2: ' + h2);
  assert.equal(await page.$$eval('#note .m', l => l.filter(e => e.offsetParent).length), 1, 'one message on the screen');
  assert.match(await page.textContent('#note'), /\+ 2 messages/);
  await page.context().close();
});

test('15: event prices follow the range, and no event choice is a plain loser', () => {
  for (const gamme of GAMMES) {
    const g = start(1, 'car', gamme);
    Object.assign(g, { cash: 2000, stage: 2, ev: 'A6', stock: { coffee: 0, cups: 100, sugar: 200 } });
    const full = 2 * E.lotPrice(g, 'coffee');
    E.apply(g, { type: 'choose', i: 0 });
    assert.equal(g.stock.coffee, 100);
    assert.ok(Math.abs(2000 - g.cash - 0.8 * full) < 0.11, `${gamme}: paid ${2000 - g.cash} for ${full} of coffee`);
  }
  // each effect as [dimension, value, higher is better]
  const dims = fx => {
    const d = {};
    const add = (k, v) => { d[k] = (d[k] || 0) + v; };
    for (const [k, v] of fx) {
      if (k === 'ca') add('money', v); else if (k === 'group') { add('money', -v); add('stock', v); } else if (k === 'cl') add('clients', v);
      else if (k === 'eve') add('clients', v); else if (k === 'extra') { add('money', -1); add('stock', 1); } else if (k === 'cap') add('service', v); else if (k === 'cost') add('money', -v); else if (k === 'st') add('stock', 1);
      else if (k === 'us') add('machine', -v); else if (k === 'us=') add('machine', -v);
      else if (k === 'order') { add('money', 1); add('stock', -1); }
      else if (k !== 'rain') add(k, v);
    }
    return d;
  };
  const faults = [];
  for (const e of E.EV) {
    const [a, b] = e.fx.map(dims), keys = [...new Set(Object.keys(a).concat(Object.keys(b)))];
    const beats = (x, y) => keys.some(k => (x[k] || 0) > (y[k] || 0));
    if (!beats(a, b) || !beats(b, a)) faults.push(e.id);
  }
  assert.deepEqual(faults, []);
});

test('16: a damaged save never leaves an empty screen, whichever field is missing', async () => {
  const page = await open(VIEWPORTS[0], { still: true });
  const saves = [];
  const grab = async () => saves.push(await page.evaluate(k => localStorage.getItem(k), KEY));
  await page.evaluate(() => { window.__game.seed(5); window.__game.loadLevel(1); }); await grab();
  await page.evaluate(() => { window.__game.act({ type: 'open' }); window.__game.tick(20); }); await page.evaluate(() => window.__game.act({ type: 'refill' })); await grab();
  await page.evaluate(() => window.__game.act({ type: 'finish' })); await grab();
  const cases = [];
  for (const raw of saves) {
    const s = JSON.parse(raw), paths = [];
    Object.keys(s).forEach(k => paths.push([k]));
    for (const top of ['draft', 'game']) Object.keys(s[top]).forEach(k => paths.push([top, k]));
    for (const sub of ['run', 'report', 'stock', 'price']) if (s.game[sub]) Object.keys(s.game[sub]).forEach(k => paths.push(['game', sub, k]));
    const keep = { screen: s.game.phase, day: s.game.day, cash: s.game.cash };
    for (const p of paths) for (const damage of ['delete', 'null']) {
      const c = JSON.parse(raw); let o = c;
      for (const k of p.slice(0, -1)) o = o[k];
      if (damage === 'delete') delete o[p[p.length - 1]]; else o[p[p.length - 1]] = null;
      const path = p.join('.'), want = Object.assign({}, keep);
      // without its identity (version, vehicle, range, place) a game cannot be rebuilt
      if (path === 'game' || ['v', 'vehicle', 'gamme', 'district', 'spot'].includes(p[p.length - 1])) for (const k in want) delete want[k];
      // the damaged field itself cannot be kept; a lost day or report goes back to the morning
      if (path === 'game.day') delete want.day;
      if (path === 'game.cash') delete want.cash;
      if (path === 'game.phase' || (path === 'game.run' && keep.screen === 'run') || (path === 'game.report' && keep.screen === 'report')) delete want.screen;
      cases.push({ name: `${s.game.phase} ${damage} ${path}`, raw: JSON.stringify(c), want });
    }
  }
  const faults = [];
  for (const c of cases) {
    problems.length = 0;
    await page.evaluate(([key, raw]) => { localStorage.setItem(key, raw); Storage.prototype.setItem = () => {}; }, [KEY, c.raw]);
    await page.reload();
    let got;
    try {
      got = await (await page.waitForFunction(() => {
        if (!window.__game || !document.querySelector('#main button, #sheet button')) return false;
        window.__game.still();
        const s = window.__game.state();
        return { screen: s.screen, day: s.day, cash: s.cash };
      }, null, { timeout: 2000 })).jsonValue();
    } catch (e) { faults.push(c.name + ': no button'); continue; }
    if (problems.length) faults.push(c.name + ': ' + problems[0]);
    for (const k in c.want) if (got[k] !== c.want[k]) { faults.push(`${c.name}: ${k} ${got[k]}, was ${c.want[k]}`); break; }
  }
  problems.length = 0;
  assert.deepEqual(faults, [], cases.length + ' cases');
  await page.context().close();
});

test('18: every first display of a painted scene takes under 600 ms with the processor slowed six times', async () => {
  const context = await browser.newContext({ viewport: VIEWPORTS[1], hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
  const page = await context.newPage();
  page.on('pageerror', e => problems.push('pageerror: ' + e.message));
  const cdp = await context.newCDPSession(page);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 6 });
  const t0 = Date.now();
  await page.goto(URL);
  await page.waitForFunction(() => window.__game && document.getElementById('opening'));
  await page.evaluate(() => document.getElementById('opening').getContext('2d').getImageData(0, 0, 1, 1));
  const times = { opening: Date.now() - t0 };
  // in the page: draw, then read a pixel so the canvas work is really done
  const paint = run => page.evaluate(code => {
    const start = performance.now();
    new Function(code)();
    document.querySelectorAll('canvas').forEach(c => { if (c.width) c.getContext('2d').getImageData(0, 0, 1, 1); });
    return Math.round(performance.now() - start);
  }, run);
  // outside the timing: every canvas of the screen holds a drawing, not one flat fill
  const blank = [];
  const drawn = async name => {
    const counts = await page.evaluate(() => Array.from(document.querySelectorAll('canvas')).map(c => {
      if (!c.width || !c.height) return 0;
      const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, seen = new Set();
      for (let i = 0; i < d.length; i += 4 * 97) seen.add(d[i + 3] < 8 ? 'none' : (d[i] >> 4) + ',' + (d[i + 1] >> 4) + ',' + (d[i + 2] >> 4));
      return seen.size;
    }));
    if (!counts.length || counts.some(n => n < 8)) blank.push(`${name}: colours per canvas ${counts}`);
  };
  const tapCode = a => `document.querySelector('[data-a="${a}"]').click();`;
  await drawn('opening');
  const steps = [['friend', tapCode('intro')], ['perso', tapCode('intro')], ['vehicle', tapCode('to:vehicle')], ['gamme', tapCode('veh:cart')], ['district', tapCode('gamme:std')],
    ['map', tapCode('district:maarif')], ['morning', 'window.__game.loadLevel(1);'], ['run', `window.__game.act({ type: 'choose', i: 0 }); window.__game.act({ type: 'open' });`], ['evening', 'window.__game.tick(46);']];
  for (const [name, code] of steps) {
    await settled(page);
    times[name] = await paint(code);
    await drawn(name);
    if (name === 'morning') await page.evaluate(() => window.__game.still());
  }
  assert.deepEqual(blank, []);
  if (SHOTS) console.log('     first display, ms: ' + JSON.stringify(times));
  for (const [name, ms] of Object.entries(times)) assert.ok(ms < 600, name + ' took ' + ms + ' ms');
  await context.close();
});

test('11: the 13 events follow their fairness rules', async () => {
  const seen = new Set(), drawn = ['A1', 'M1', 'H9'];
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
  assert.equal(all.length, 13);
  assert.deepEqual(all.filter(id => !seen.has(id)), [], 'events never seen');
});

test('19: changing the range revalues the coffee in stock; buying in a cheaper range gains nothing', async () => {
  const fresh = gamme => { const g = E.newGame({ seed: 1, vehicle: 'cart', gamme, district: 'maarif', spot: 0 }); Object.assign(g, { cash: 2000, ev: null, reg: { 'maarif:0': 12 } }); return g; };
  const lots = { type: 'buy', lots: { coffee: 2 } };
  const direct = fresh('prem'); E.apply(direct, lots);
  const trick = fresh('prem');
  E.apply(trick, { type: 'gamme', v: 'eco' }); assert.equal(trick.cash, 2000, 'nothing is given back on the way down');
  E.apply(trick, lots);
  E.apply(trick, { type: 'gamme', v: 'prem' });
  assert.equal(trick.gamme, 'prem');
  assert.equal(trick.stock.coffee, direct.stock.coffee);
  assert.ok(trick.cash <= direct.cash, `the trick leaves ${trick.cash}, buying straight ${direct.cash}`);
  assert.equal(trick.tokens, 0, 'no decision comes back after a purchase');
  assert.ok(trick.reg['maarif:0'] <= 3, 'no regular comes back after a purchase: ' + trick.reg['maarif:0']);
  // going up pays the difference on the stock; going back with nothing bought is a true undo
  const g = fresh('std');
  E.apply(g, { type: 'gamme', v: 'prem' });
  assert.equal(g.cash, 2000 - 2 * (150 - 60));
  E.apply(g, { type: 'gamme', v: 'std' });
  assert.deepEqual([g.cash, g.tokens, g.reg['maarif:0'], g.spent], [2000, 3, 12, 0]);
  // while nothing is bought, the price is counted from the morning's range, whatever was tried in between
  for (const path of [['prem'], ['eco', 'prem'], ['eco', 'std', 'prem'], ['prem', 'eco', 'prem'], ['eco', 'prem', 'eco', 'prem']]) {
    const t = fresh('std');
    for (const v of path) E.apply(t, { type: 'gamme', v });
    assert.deepEqual([t.gamme, t.cash, t.spent, t.tokens], ['prem', 2000 - 2 * (150 - 60), 2 * (150 - 60), 2], path.join(' > '));
    E.apply(t, { type: 'gamme', v: 'eco' }); assert.deepEqual([t.cash, t.spent], [2000, 0], 'below the morning range nothing is owed: ' + path.join(' > '));
    E.apply(t, { type: 'gamme', v: 'std' }); assert.deepEqual([t.cash, t.spent, t.tokens, t.reg['maarif:0']], [2000, 0, 3, 12], 'back to the morning costs nothing: ' + path.join(' > '));
  }
  // not enough money: refused, nothing moves, and the screen says how much
  const poor = fresh('std'); poor.cash = 100;
  const before = JSON.stringify(poor);
  assert.ok(!E.isLegal(poor, { type: 'gamme', v: 'prem' }));
  E.apply(poor, { type: 'gamme', v: 'prem' });
  assert.equal(JSON.stringify(poor), before);
  const page = await open(VIEWPORTS[0], { still: true });
  await page.evaluate(() => { window.__game.loadLevel(1); });
  await page.evaluate(saveWith, { key: KEY, patch: { cash: 100, ev: null } });
  await page.reload(); await page.waitForFunction(() => window.__game.state().cash === 100);
  await tap(page, 's:price');
  assert.ok(await page.isDisabled('[data-a="gm:prem"]'));
  assert.match(await page.textContent('#sheet'), /180\u00a0DH/);
  await checkScreen(page, 'sheet-price-poor');
  await page.context().close();
});

test('20: stage 1 won by repaying in the morning is announced at once, and once only', async () => {
  const page = await open(VIEWPORTS[0], { still: true });
  await page.evaluate(() => { window.__game.loadLevel(1); });
  await page.evaluate(saveWith, { key: KEY, patch: { cash: 2000, debt: 300, ev: null } });
  await page.reload(); await page.waitForFunction(() => window.__game.state().debt === 300);
  await tap(page, 's:repay'); await tap(page, 'pay:300');
  assert.equal((await state(page)).stage, 2);
  assert.match(await page.textContent('#sheet'), /Étape réussie/);
  await checkScreen(page, 'sheet-stage');
  assert.equal(await page.evaluate(() => window.__msgs.filter(m => m.event === 'stage_up').length), 1);
  await tap(page, 'stageok');
  assert.ok(await page.isHidden('#sheet'));
  await page.reload(); await page.waitForFunction(() => window.__game.state().screen === 'morning');
  assert.ok(await page.isHidden('#sheet'), 'told once');
  await page.context().close();
});

test('21: a double tap on "Finir la journée" keeps the report on screen', async () => {
  for (const viewport of VIEWPORTS) {
    const page = await open(viewport, { still: true });
    await page.evaluate(() => { window.__game.seed(3); window.__game.loadLevel(1); });
    if ((await state(page)).ev) await tap(page, 'ev:0');
    await tap(page, 'g:open');
    await settled(page);
    const box = await page.locator('[data-a="g:finish"]').boundingBox(), day = (await state(page)).day;
    for (let i = 0; i < 3; i++) { await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2); await page.waitForTimeout(90); }
    const s = await state(page);
    assert.deepEqual([s.screen, s.day], ['report', day]);
    await tap(page, 'g:next');
    assert.equal((await state(page)).screen, 'morning', 'a tap after the pause works');
    await page.context().close();
  }
  const faults = [];
  for (const viewport of VIEWPORTS) {
    const page = await open(viewport, { still: true }), at = ' at ' + viewport.width;
    const taps = async (a, n = 2) => {
      await settled(page);
      const box = await page.locator(`[data-a="${a}"]`).boundingBox();
      for (let i = 0; i < n; i++) { await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2); await page.waitForTimeout(90); }
    };
    // three quick taps on "C'est mon tour" stop on Yassine's screen
    await taps('intro', 3);
    if (!(await page.$('#friend'))) faults.push('three taps skip the friend');
    // the morning is under every sheet: nothing there may be hit by the second tap
    const morning = async patch => {
      await page.evaluate(() => { window.__game.seed(3); window.__game.loadLevel(1); });
      await page.evaluate(saveWith, { key: KEY, patch: Object.assign({ ev: null, cash: 900 }, patch) });
      await page.reload(); await page.waitForFunction(() => window.__game.state().screen === 'morning');
      await page.evaluate(() => window.__game.still());
    };
    const stays = async (what) => {
      const s = await state(page), sheet = await page.evaluate(() => document.getElementById('sheet').hidden ? '' : document.getElementById('sheet').textContent.slice(0, 30));
      if (s.screen !== 'morning' || sheet) faults.push(`${what}${at}: ${s.screen} ${sheet}`);
    };
    for (const [open_, shut] of [['s:stock', 'close'], ['s:price', 'close'], ['s:gear', 'close'], ['menu', 'close']]) {
      await morning({}); await tap(page, open_); await taps(shut); await stays('double tap on close of ' + open_);
    }
    for (const i of [0, 1]) { await morning({ ev: 'H6' }); await taps('ev:' + i); await stays('double tap on choice ' + (i + 1)); }
    await morning({}); await tap(page, 's:repay'); await taps('pay:300'); await stays('double tap on repay');
    await morning({}); await tap(page, 's:place'); await tap(page, 'pin:5'); await taps('domove'); await stays('double tap on settle here');
    assert.equal((await state(page)).spot, 5, 'settled on the station' + at);
    // the second tap of a button that opens a sheet must not land on the sheet: nothing is paid or played
    for (const [a, patch] of [['s:repay', { cash: 2000 }], ['s:gear', { cash: 2000 }], ['g:skip', {}], ['s:stock', {}], ['s:price', {}], ['s:place', {}], ['menu', {}]]) {
      await morning(patch);
      const before = await state(page);
      await taps(a);
      const after = await state(page);
      const kept = x => JSON.stringify([x.screen, x.day, x.cash, x.debt, x.tokens, x.spent, x.spot, x.price]);
      if (kept(after) !== kept(before) || await page.isHidden('#sheet')) faults.push(`double tap on ${a}${at}: ${kept(before)} -> ${kept(after)}`);
    }
    await morning({}); await tap(page, 's:price');
    const price = (await state(page)).price.noir;
    await taps('pr:noir:0.5');
    assert.equal((await state(page)).price.noir, price + 1, 'both taps on + count' + at);
    await page.context().close();
  }
  assert.deepEqual(faults, [], 'double taps');
});

test('22: rain is named next to the day and its drops move, except with reduced motion', async () => {
  for (const reduced of [false, true]) {
    const page = await open(VIEWPORTS[0], { reduced });
    await page.evaluate(() => { window.__game.loadLevel(1); });
    const day = (await state(page)).day;
    await page.evaluate(saveWith, { key: KEY, patch: { ev: null, mods: [['rain', 0, day, day]] } });
    await page.reload(); await page.waitForFunction(() => window.__game.state().mods.length === 1);
    assert.match(await page.textContent('#hd'), /Pluie/);
    const sky = () => page.evaluate(() => { const c = document.getElementById('scene'); return c.getContext('2d').getImageData(0, 0, c.width, Math.round(c.height * .3)).data.join(); });
    const a = await sky(); await page.waitForTimeout(250); const b = await sky();
    if (!reduced) assert.notEqual(a, b, 'the drops move in the morning');
    else assert.equal(a, b, 'still drops with reduced motion');
    await tap(page, 'g:open');
    assert.match(await page.textContent('#hd'), /Pluie/);
    await page.context().close();
  }
});

// ---- lot 1 bis: the game tells the truth and explains ------------------------------------------
const fixed = () => 0.5;
const rich = () => { const g = E.newGame({ seed: 1, vehicle: 'cart', gamme: 'std', district: 'maarif', spot: 0 }); Object.assign(g.stock, { coffee: 150, cups: 200, sugar: 400 }); g.milk = [[100, 2]]; return g; };
const dayOf = (g, rng) => { E.apply(g, { type: 'open' }, rng); E.apply(g, { type: 'finish' }, rng); return g.report; };
const clone = g => JSON.parse(JSON.stringify(g));
// seeded dice for the tests themselves
const dice = x => n => { x = (Math.imul(x, 1103515245) + 12345) >>> 0; return (x >>> 8) % n; };
const balanced = (r, what) => assert.ok(Math.abs(r.profit + r.used - r.buy - r.equip - r.repaid + r.lent - (r.cash1 - r.cash0)) < 1, what + ' ' + JSON.stringify(r));

test('23: the profit is sales minus what was served and the day costs; repaying and buying do not change it; it adds up with the cash', () => {
  const base = rich(); base.cash = base.acc.cash0 = 2000;
  const plain = dayOf(clone(base), fixed);
  assert.equal(plain.profit, Math.round((plain.sales - plain.used - plain.fees) * 10) / 10);
  assert.ok(plain.used > 0 && plain.profit > 0 && plain.profit < plain.sales);
  const paid = clone(base); E.apply(paid, { type: 'repay', v: paid.debt }, fixed);
  const r1 = dayOf(paid, fixed);
  assert.equal(r1.profit, plain.profit, 'repaying changes the profit');
  assert.equal(r1.repaid, 1500); balanced(r1, 'repay');
  const bought = clone(base); bought.stock.coffee = 100; bought.stock.cups = 100;
  const same = dayOf(clone(bought), fixed);
  E.apply(bought, { type: 'buy', lots: { coffee: 1, cups: 1 } }, fixed);
  const r2 = dayOf(bought, fixed);
  assert.equal(r2.profit, same.profit, 'buying stock changes the profit');
  assert.equal(r2.buy, 100); balanced(r2, 'buy');
  // 200 random days, to the dirham
  const random = dice(99);
  let days = 0, seed = 0;
  while (days < 200) {
    const g = start(++seed, seed % 2 ? 'car' : 'cart', GAMMES[seed % 3]);
    let cash0 = g.cash;
    for (let i = 0; i < 600 && g.day < 25 && days < 200; i++) {
      const all = E.legal(g), forward = all.filter(a => ['open', 'finish', 'next', 'choose', 'stay', 'continue'].includes(a.type));
      const a = random(2) && forward.length ? forward[random(forward.length)] : all[random(all.length)];
      const before = g.cash, was = g.phase;
      E.apply(g, a);
      if (g.phase === 'report' && was !== 'report') {
        const r = g.report; days++;
        assert.equal(r.cash0, cash0, `seed ${seed} day ${r.day}: the day starts from the wrong cash`);
        assert.equal(r.cash1, g.cash);
        balanced(r, `seed ${seed} day ${r.day}`);
      }
      // the next day starts with what is in the till when "next" is tapped
      if (a.type === 'next' || a.type === 'stay') cash0 = before;
    }
  }
});

const sumLost = f => Object.values(f.lost).reduce((a, b) => a + b, 0);
test('24: passing, stopping, served, regulars and the lost customers by cause add up, over 1000 days', () => {
  const random = dice(7), seen = {};
  let days = 0, seed = 0;
  while (days < 1000) {
    const g = start(++seed, seed % 2 ? 'car' : 'cart', GAMMES[seed % 3]);
    for (let i = 0; i < 700 && g.day < 40 && days < 1000; i++) {
      const all = E.legal(g), forward = all.filter(a => ['open', 'finish', 'next', 'choose', 'stay', 'continue'].includes(a.type));
      const was = g.phase;
      E.apply(g, random(3) && forward.length ? forward[random(forward.length)] : all[random(all.length)]);
      if (g.phase !== 'report' || was === 'report') continue;
      const f = g.report.flow; days++;
      assert.equal(f.served, g.report.served);
      assert.equal(sumLost(f), f.pass - f.served, `seed ${seed} day ${g.day}: ${JSON.stringify(f)}`);
      assert.ok(f.served <= f.stop && f.stop <= f.pass && f.back >= 0);
      for (const k in f.lost) { assert.ok(f.lost[k] >= 0, k + ' ' + f.lost[k]); if (f.lost[k]) seen[k] = 1; }
    }
  }
  assert.deepEqual(Object.keys(seen).sort(), ['away', 'price', 'queue', 'rival', 'stock']);
});

test('25: four made-up days each name their own cause first', () => {
  const top = (patch, spot = 0, district = 'maarif') => {
    const g = E.newGame({ seed: 1, vehicle: 'cart', gamme: 'std', district, spot });
    Object.assign(g.stock, { coffee: 200, cups: 200, sugar: 400 }); g.milk = [[200, 2]];
    patch(g);
    const r = dayOf(g, fixed);
    return [E.topLoss(r.flow)[0], JSON.stringify(r.flow)];
  };
  const price = top(g => { g.stars = 3.5; for (const p in g.price) g.price[p] *= 1.5; }, 1);
  const queue = top(g => { g.stars = 3.5; g.up.sign = 1; g.up.parasol = 1; for (const p in g.price) g.price[p] -= 2; }, 0);
  const stock = top(g => { g.stars = 3.5; g.cash = 0; g.stock.cups = 5; }, 1);
  const rival = top(g => { g.stars = 0; }, 1);
  assert.equal(price[0], 'price', price[1]);
  assert.equal(queue[0], 'queue', queue[1]);
  assert.equal(stock[0], 'stock', stock[1]);
  assert.equal(rival[0], 'rival', rival[1]);
});

test('26: the advice never offers something owned and never repeats the day before (20 games, 15 days)', () => {
  const faults = [], keys = new Set();
  for (const seed of SEEDS) {
    const g = start(seed, seed % 2 ? 'car' : 'cart', GAMMES[seed % 3]);
    if (seed % 4 === 1) g.up.thermos = 1;
    if (seed % 4 === 2) Object.assign(g.up, { thermos: 1, semi: 1, sign: 1 });
    let last = '', guard = 0;
    while (g.day <= 15 && guard++ < 2000) {
      const was = g.phase;
      act(g, { negligent: seed % 5 === 0 });
      if (g.phase !== 'report' || was === 'report') continue;
      const k = g.report.tip.k, item = E.CFG.tipItem[k];
      keys.add(k);
      if (k === last) faults.push(`seed ${seed} day ${g.day}: ${k} twice`);
      if (item && g.up[item]) faults.push(`seed ${seed} day ${g.day}: ${k} but ${item} is owned`);
      last = k;
    }
  }
  assert.deepEqual(faults, []);
  assert.ok(keys.size >= 4, 'advice: ' + [...keys]);
});

test('27: one goal with its bar every morning until day 30, rounds included; the starting money adds up (20 games)', async () => {
  const page = await open(VIEWPORTS[0], { still: true });
  let here = 0, ready = 0;
  for (const seed of SEEDS) {
    await page.evaluate(n => { window.__game.seed(n); window.__game.loadLevel(1); }, seed);
    const s = await state(page);
    assert.equal(Math.round((s.start.loan - s.start.vehicle - s.start.stock) * 10) / 10, s.cash, 'seed ' + seed);
    assert.match(await page.textContent('#start'), /1\u00a0500\u00a0DH/);
    const out = await page.evaluate(() => {
      const g = window.__game, faults = [], kinds = {};
      let here = 0, mornings = 0;
      for (let i = 0; i < 400; i++) {
        const s = g.state();
        if (s.day > 30) break;
        if (s.screen === 'morning') {
          mornings++;
          if (s.round && s.round.district === s.district) here++;
          const el = document.getElementById('goal');
          if (!el || !el.offsetParent || !el.querySelector('.gaugebar') || !/\d/.test(el.textContent)) faults.push('day ' + s.day + ' stage ' + s.stage);
          if (s.stage === 3) kinds.week = 1;
        }
        const has = t => s.legal.filter(a => a.type === t);
        // some help so that every game gets past the deposit
        g.act(s.screen === 'run' ? { type: 'finish' } : s.screen === 'report' ? { type: 'next' } : s.screen === 'seizure' ? { type: 'stay' } : s.screen === 'lotend' ? { type: 'continue' }
          : s.ev ? { type: 'choose', i: 0 } : s.debt > 0 && s.cash >= s.debt + 1000 && has('repay').length ? has('repay').pop()
            : has('refill').length && (s.stock.cups < 90 || s.stock.coffee < 70 || s.stock.sugar < 120) ? { type: 'refill' } : { type: 'open' });
      }
      return { faults, here, mornings, day: g.state().day, week: !!kinds.week };
    });
    assert.deepEqual(out.faults, [], 'seed ' + seed);
    assert.ok(out.day > 30 && out.mornings >= 30, `seed ${seed}: day ${out.day}, ${out.mornings} mornings`);
    here += out.here; ready += out.week;
  }
  assert.ok(here > 0, 'no morning with a round here');
  assert.ok(ready > 10, 'weekly goals seen in ' + ready + ' games');
  await page.context().close();
});

test('28: the deposit costs nothing and skips no day; then a weekly goal is chosen among three', () => {
  const g = rich(); Object.assign(g, { stage: 2, debt: 0, cash: 3000, day: 9 });
  assert.ok(!E.legal(g).some(a => a.type === 'lease'));
  const r = dayOf(g, fixed);
  assert.equal(r.stageUp, 3); assert.equal(g.stage, 3);
  assert.ok(g.cash > 3000, 'the till is kept: ' + g.cash);
  const cash = g.cash;
  E.apply(g, { type: 'next' }, fixed); assert.equal(g.phase, 'lotend'); assert.equal(g.day, 9);
  E.apply(g, { type: 'continue' }, fixed);
  assert.deepEqual([g.phase, g.day, g.cash], ['morning', 10, cash]);
  if (g.ev) E.apply(g, { type: 'choose', i: 0 }, fixed);
  const choices = E.legal(g).filter(a => a.type === 'week').map(a => a.v);
  assert.deepEqual(choices.slice(0, 1), ['profit']); assert.equal(new Set(choices).size, 3);
  for (const v of choices) {
    const w = clone(g); E.apply(w, { type: 'week', v }, fixed);
    assert.equal(w.week.kind, v);
    const goal = E.goal(w); assert.ok(goal.target > 0 && goal.now < goal.target, v + ' ' + JSON.stringify(goal));
    assert.ok(!E.legal(w).some(a => a.type === 'week'), 'chosen once');
  }
  // a goal every morning until day 30 and after, whatever happens
  for (let i = 0; i < 400 && g.day <= 40; i++) {
    if (g.phase === 'morning') { const goal = E.goal(g); assert.ok(goal && goal.target > 0, 'day ' + g.day); }
    act(g, {});
  }
  assert.ok(g.day > 30);
  // reached on the evening of a seizure: the seizure first, then the message, no day lost
  const z = rich(); Object.assign(z, { stage: 2, debt: 0, cash: 3000, day: 9, warn: 2, round: { district: 'maarif', from: 9, to: 13, warned: true, abused: true } });
  assert.equal(dayOf(z, fixed).stageUp, 3);
  E.apply(z, { type: 'next' }, fixed); assert.equal(z.phase, 'seizure');
  E.apply(z, { type: 'stay' }, fixed); assert.deepEqual([z.phase, z.day], ['lotend', 10]);
  E.apply(z, { type: 'continue' }, fixed); assert.deepEqual([z.phase, z.day], ['morning', 10]);
  // the other way in: the money arrives in the morning
  const m = rich(); Object.assign(m, { stage: 2, debt: 300, cash: 4000 });
  E.apply(m, { type: 'repay', v: 300 }, fixed);
  assert.deepEqual([m.stage, m.phase, m.day, m.cash], [3, 'lotend', 1, 3700]);
  E.apply(m, { type: 'continue' }, fixed);
  assert.deepEqual([m.phase, m.day], ['morning', 1]);
});

test('29: match night adds the stock it announces, and the crowd comes in the evening', () => {
  const g = rich(); Object.assign(g, { cash: 1000, ev: 'H6', day: 5, stock: { coffee: 20, cups: 20, sugar: 40 }, milk: [] });
  const morning = E.slotDemand(g, g.district, g.spot, 0, 1), before = clone(g), need = E.need(g);
  E.apply(g, { type: 'choose', i: 0 }, fixed);
  const extra = g.stock.cups - before.stock.cups;
  assert.ok(extra >= 10, 'no cup added: ' + extra);
  assert.equal(g.stock.coffee - before.stock.coffee, extra);
  assert.ok(g.cash < before.cash, 'the stock is paid');
  assert.ok(E.need(g).cups > need.cups, 'the refill counts the match');
  assert.equal(E.slotDemand(g, g.district, g.spot, 0, 1), morning);
  const calm = clone(g); calm.mods = [];
  E.apply(g, { type: 'open' }, fixed); E.apply(calm, { type: 'open' }, fixed);
  assert.equal(g.run.queue, calm.run.queue, 'the morning is as usual');
  for (const x of [g, calm]) while (x.run.slot < 3) E.apply(x, { type: 'tick' }, fixed);
  assert.ok(g.run.queue > calm.run.queue, 'the evening is busier');
  const src = fs.readFileSync(FILE, 'utf8');
  assert.match(src.match(/H6: \[[^\]]*\]/)[0], /ce soir/i);
});

test('30: a regular comes only after real sales', () => {
  const g = rich(); Object.assign(g, { stock: { coffee: 0, cups: 0, sugar: 0 }, milk: [], cash: 5000 });
  for (let i = 0; i < 7; i++) { if (g.ev) E.apply(g, { type: 'choose', i: 0 }); E.apply(g, { type: 'open' }, calm); E.apply(g, { type: 'finish' }, calm); g.stock.cups = 0; E.apply(g, { type: 'next' }, calm); }
  assert.equal(g.stay, 0, 'days without a sale count');
});

test('31: a move says its price before it is confirmed; opening with nothing to sell asks first', async () => {
  for (const viewport of VIEWPORTS) {
    const page = await open(viewport, { still: true });
    await opening(page);
    await tap(page, 'g:finish'); await tap(page, 'profile'); await tap(page, 'g:next');
    if ((await state(page)).ev) await tap(page, 'ev:0');
    await tap(page, 's:place'); await tap(page, 'pin:2');
    assert.match(await page.textContent('#sheet'), /matinée perdue/i);
    await checkScreen(page, 'sheet-move-cost');
    await tap(page, 'close');
    for (const k of ['cups', 'coffee']) {
      await page.evaluate(() => { window.__game.loadLevel(1); });
      const stock = { coffee: 100, cups: 100, sugar: 200 }; stock[k] = 0;
      await page.evaluate(saveWith, { key: KEY, patch: { stock, cash: 900, ev: null } });
      await page.reload(); await page.waitForFunction(c => window.__game.state().stock[c] === 0, k);
      await tap(page, 'g:open');
      assert.equal((await state(page)).screen, 'morning', 'opened without ' + k);
      assert.match(await page.textContent('#sheet'), k === 'cups' ? /rien vendre|ne vendras rien/ : /café/);
      await checkScreen(page, 'sheet-empty-' + k);
      await tap(page, 'open!');
      assert.equal((await state(page)).screen, 'run');
      await page.reload(); await page.waitForFunction(() => window.__game.state().screen === 'run');
    }
    await page.context().close();
  }
});

test('32: the shop sign bears the name of the café', async () => {
  const page = await open(VIEWPORTS[1], { still: true });
  const paint = async name => {
    await page.evaluate(() => { window.__game.loadLevel(1); });
    await page.evaluate(({ key, name }) => {
      const s = JSON.parse(localStorage.getItem(key));
      s.game.up = { sign: 1 }; s.draft.cafe = name; s.draft.cafeSet = true; s.rev += 1000;
      localStorage.setItem(key, JSON.stringify(s)); Storage.prototype.setItem = () => {};
    }, { key: KEY, name });
    await page.reload(); await page.waitForFunction(() => window.__game.state().up.sign === 1);
    return page.evaluate(() => document.getElementById('scene').toDataURL());
  };
  assert.notEqual(await paint('Chez Amine'), await paint('Café Zineb'));
  await page.context().close();
});

test('33: the report explains the day and leads to the right screen the next morning', async () => {
  for (const viewport of VIEWPORTS) {
    const page = await open(viewport, { still: true });
    await page.evaluate(() => { window.__game.seed(3); window.__game.loadLevel(1); });
    await page.evaluate(saveWith, { key: KEY, patch: { ev: null, cash: 900, stock: { coffee: 100, cups: 4, sugar: 200 } } });
    await page.reload(); await page.waitForFunction(() => window.__game.state().stock.cups === 4);
    await tap(page, 'g:open');
    await tap(page, 'g:finish');
    const text = await page.textContent('#main');
    for (const re of [/passent/, /s’arrêtent/, /servis/, /reviendront/, /Encaissé/, /Dépensé/, /Il te reste/, /Tes cafés t’ont coûté/, /tu les as vendus/, /repartis/, /gobelets/]) assert.match(text, re);
    assert.ok(!/bénéfice|marge|charges|ticket/i.test(text), 'accounting words on day 1');
    assert.match(await page.textContent('#hd'), /habitué/);
    await checkScreen(page, 'report-stock');
    await tap(page, 'fix');
    assert.equal((await state(page)).screen, 'morning');
    assert.equal((await state(page)).fix, 'stock');
    if ((await state(page)).ev) await tap(page, 'ev:0');
    assert.ok(await page.$eval('[data-a="s:stock"]', e => e.classList.contains('fix')), 'the stock button is put forward');
    await checkScreen(page, 'morning-fix');
    await page.context().close();
  }
});

test('34: the family loan has no fee, no date and no demand; it moves only when money is given back', () => {
  const src = fs.readFileSync(FILE, 'utf8');
  for (const word of [/oncle/i, /échéance/i, /demander un report/i, /dans deux jours/i, /je compte/i]) assert.ok(!word.test(src), 'still in the game: ' + word);
  assert.ok(src.includes('Tu la veux ? Je te la prête.') && !src.includes('Je te la donne'), 'the machine is lent, not given');
  assert.ok(!E.EV.some(e => e.fx.flat().some(f => ['dt', 'due', 'repay'].includes(f[0]))), 'an event touches the family loan');
  // 60 days of play with money never short: the debt only goes down, and only by what is given back
  for (const seed of SEEDS) {
    const g = start(seed, seed % 2 ? 'car' : 'cart', GAMMES[seed % 3]);
    assert.deepEqual(g.loans, { khalti: { lent: 1500, back: 0 } });
    let guard = 0;
    while (g.day <= 30 && guard++ < 3000) {
      g.cash = Math.max(g.cash, 1200);
      const debt = g.debt, back = g.loans.khalti.back;
      act(g, { choice: seed % 2 });
      assert.equal(Math.round(debt - g.debt), Math.round(g.loans.khalti.back - back), 'seed ' + seed);
      assert.equal(Math.round(g.loans.khalti.lent - g.loans.khalti.back), Math.round(g.debt));
    }
  }
  const g = rich(); Object.assign(g, { cash: 900 });
  E.apply(g, { type: 'repay', v: 300 }, fixed);
  assert.deepEqual([g.cash, g.debt, g.loans.khalti.back], [600, 1200, 300]);
});

test('35: nothing costs before a friend has said it; no milk turns before day 4 (20 games)', () => {
  const faults = [];
  let turned = 0, broke = 0;
  for (const seed of SEEDS) {
    const g = start(seed, seed % 2 ? 'car' : 'cart', GAMMES[seed % 3]);
    let guard = 0;
    while (g.day <= 80 && guard++ < 4000) {
      if (g.phase === 'morning' && !g.ev && !(seed % 3)) E.apply(g, { type: 'buy', lots: { milk: 3 } });   // a heavy hand with the milk
      const was = g.phase;
      act(g, { negligent: seed % 4 === 0, choice: seed % 2 });
      if (g.phase === 'morning' && g.ev === 'M1') { broke++; if (!(g.told.wear > 0 && g.told.wear < g.day)) faults.push(`seed ${seed}: breakdown unannounced day ${g.day}`); }
      if (g.phase !== 'report' || was === 'report') continue;
      if (g.report.spoiled) { turned++; if (g.day < 4 || !(g.told.milk < g.day && g.told.milk > 0)) faults.push(`seed ${seed}: milk turned day ${g.day}`); }
      if (g.report.warned && !g.log.some(l => l[1] === 'L1' && l[0] < g.day)) faults.push(`seed ${seed}: warning unannounced day ${g.day}`);
    }
  }
  assert.deepEqual(faults, []);
  assert.ok(turned > 0 && broke > 0, `turned ${turned}, broke ${broke}`);
});

test('36: the price sheet shows cost, price and gain per cup from day 3; the stock sheet shows the milk at risk', async () => {
  for (const viewport of VIEWPORTS) {
    const page = await open(viewport, { still: true });
    await page.evaluate(() => { window.__game.loadLevel(1); });
    await tap(page, 's:price');
    assert.equal(await page.$$eval('#sheet .cup', l => l.length), 0, 'not before day 3');
    await page.evaluate(saveWith, { key: KEY, patch: { day: 6, ev: null, told: { milk: 2, wear: 0 }, milk: [[20, 1]] } });
    await page.reload(); await page.waitForFunction(() => window.__game.state().day === 6);
    await tap(page, 's:price');
    const cups = await page.$$eval('#sheet .cup', l => l.map(e => e.textContent));
    assert.equal(cups.length, 4);
    for (const c of cups) assert.match(c, /coûte .* vendu .* gagné .* par tasse/);
    await checkScreen(page, 'sheet-price-cups');
    await tap(page, 'close'); await tap(page, 's:stock');
    assert.match(await page.textContent('#sheet'), /Le lait ne se garde pas.*20 doses de lait se perdent/);
    await checkScreen(page, 'sheet-stock-milk');
    await page.context().close();
  }
});

test('37: a save of the previous version opens on a working screen', async () => {
  const page = await open(VIEWPORTS[0], { still: true });
  await page.evaluate(() => { window.__game.loadLevel(2); });
  const now = JSON.parse(await page.evaluate(k => localStorage.getItem(k), KEY));
  for (const k of ['unit', 'acc', 'start', 'week', 'best', 'bestServed', 'bestSales', 'fix', 'lastTip', 'told', 'loans']) delete now.game[k];
  const cases = [
    [{ ev: 'F1', debt: 800, due: [7, 100], notice: 'duepaid' }, 'morning'],
    [{ ev: null, cash: 3500 }, 'lotend'],
    [{ ev: null, stage: 3, leased: true, phase: 'lotend' }, 'lotend'],
    [{ phase: 'report', report: { day: 5, rev: 300, by: [100, 100, 100, 0], spent: 0, net: 300, served: 40, lostQ: 3, lostS: 0, stars: 2, starsWas: 2 } }, 'report']
  ];
  for (const [patch, screen] of cases) {
    const save = JSON.parse(JSON.stringify(now)); Object.assign(save.game, patch); save.rev += 1000;
    await page.evaluate(([k, v]) => { localStorage.setItem(k, v); Storage.prototype.setItem = () => {}; }, [KEY, JSON.stringify(save)]);
    await page.reload(); await page.waitForFunction(() => window.__game && document.querySelector('#main button'));
    assert.equal((await state(page)).screen, screen);
    assert.ok(!/undefined|NaN/.test(await page.evaluate(() => document.body.innerText)), screen);
    await checkScreen(page, 'old-save-' + screen);
  }
  await page.context().close();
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
