'use strict';
// The players of the second café (lot 4b). They only use what the screens show: the forecast of each column.
//   node noss-noss/tools/two.js [seeds]    prints passive against attentive, by first café and place
const { E } = require('./robot');
const eq = require('./equilibre');
const E2 = E;
const can = (g, a) => E2.isLegal(g, a);
const set = (g, k, v) => can(g, { type: 'twoset', k, v }) && !!E2.apply(g, { type: 'twoset', k, v });
const go = g => E2.apply(g, { type: 'twogo' });

const cache = {};
// the opening screen of the chapter, after the loan followed by the forecasts
function atTwo(seed, id, who = 'imane', { offer = 'small', cash } = {}) {
  const key = [seed, id, who, offer].join();
  if (!cache[key]) {
    const g = eq.playBnk(eq.signBnk(eq.atBnk(seed, id, who), offer), 'attentif');
    for (let n = 0; n < 6 && g.phase === 'bnk'; n++) E2.apply(g, { type: 'bnkgo' });
    cache[key] = JSON.stringify(g);
  }
  const g = JSON.parse(cache[key]);
  if (cash !== undefined) { g.cash = cash; g.acc.cash0 = cash; }
  return g;
}
const mid = r => (r[0] + r[1]) / 2;
// every way to answer a week, as the sheets offer it
function answers(g) {
  const P = g.shop.two, extra = P.week === 3 ? 'rule' : P.week === 5 ? 'stock' : P.week === 6 && P.gone0 ? 'd6' : P.week === 7 ? 'd7' : P.week === 8 ? 'd8' : '';
  const out = [];
  for (const here of E2.TWO_VALUES.here) for (const mgr of E2.TWO_VALUES.mgr) {
    if (!can(g, { type: 'twoset', k: 'mgr', v: mgr })) continue;
    if (!extra) out.push({ here, mgr });
    else {
      const t = copy(g); set(t, 'here', here); set(t, 'mgr', mgr);
      for (const v of E2.TWO_VALUES[extra]) if (can(t, { type: 'twoset', k: extra, v })) out.push({ here, mgr, [extra]: v });
    }
  }
  return out;
}
// a game to try an answer on: only the choices of the second café are written, so only they are copied
const copy = g => Object.assign({}, g, { shop: Object.assign({}, g.shop, { two: Object.assign({}, g.shop.two) }) });
function apply_(g, a) { for (const k in a) set(g, k, a[k]); }
const MATCH = { calm: 'small', normal: 'mid', busy: 'big' };
// what is announced for café c: one level, or two (the lower one is read first)
const bandOf = (g, c) => E2.twoBand(g, g.shop.two.week, c).map(i => E2.TWO_LEVELS[i]);
// somebody who copies the announcement: its first word (`copy`) or its second (`copyhi`)
const copied = (g, c, how) => g.shop.two.week >= 2 ? MATCH[bandOf(g, c)[how === 'copyhi' ? 1 : 0]] : 'mid';
// an order for each café: the one given, or the announcement copied
function order(g, how = 'copy') { for (const c of [1, 2]) set(g, 'ord' + c, /^copy/.test(how) ? copied(g, c, how) : how); }
// the orders whose forecasts promise the most for the answer already chosen
function bestOrders(g, more) {
  for (const c of [1, 2]) {
    let best = null;
    for (const v of ORD) { const r = E2.twoRange(g, 'ord' + c, v, more)[c === 1 ? 'one' : 'two']; const w = mid(r) + (g.shop.two.week >= 7 ? 2 * Math.min(0, r[0]) : 0); if (!best || w > best.w) best = { v, w }; }
    set(g, 'ord' + c, best.v);
  }
}
// what the forecasts promise for an answer: the two columns, and a café in the red counts for more
function score(g, a) {
  const P = g.shop.two, w = P.week >= 7 ? 100 : P.week === 6 ? 3 : 0.5;   // the goal is judged from week 7 on
  // a rule or a decision kept goes on: it is read on an ordinary week to come too
  const weeks = a.rule ? [4, 7] : a.d6 ? [P.week, 7] : [P.week];
  return weeks.reduce((total, week) => {
    // a week to come is read as an ordinary one: its announcement is not on screen yet
    const t = copy(g); apply_(t, a); t.shop.two.week = week;
    const more = week !== P.week ? { plain: true } : undefined;
    // what a limited credit holds back one week comes back the next: a player knows it
    if ((a.rule || P.rule) === 'tab') { const s = E2.twoRange(t, undefined, undefined, more).sales; t.shop.two.tab2 = Math.round(E2.TWO.tab * mid(s)); }
    const r = E2.twoRange(t, undefined, undefined, more);
    return total + mid(r.total) + w * (Math.min(0, r.one[0]) + Math.min(0, r.two[0]));
  }, 0) / weeks.length;
}
// the week after, as the screens let a player foresee it: a café left alone once more loses more
function ahead(g, a) {
  const t = copy(g); apply_(t, a);
  const P = t.shop.two;
  P.away1 = a.here === 'two' ? P.away1 + 1 : 0; P.away2 = a.here === 'one' ? P.away2 + 1 : 0; P.half = a.here === 'half' ? P.half + 1 : 0;
  P.week = Math.min(10, P.week + 1);
  // clients turned away by a short order do not come back at once
  const now = E2.twoCalc(g, () => 0.5, Object.assign({}, P, a));
  [1, 2].forEach(c => { const x = c === 1 ? now.one : now.two, gone = x.lost / Math.max(1, x.lost + x.served); P['miss' + c] = P.week > 4 ? Math.min(E2.TWO.missMax, E2.TWO.missShare * gone + E2.TWO.missBack * P['miss' + c]) : 0; });
  return Math.max(...E2.TWO_VALUES.here.flatMap(here => [...new Set([a.mgr, 'none'])].map(mgr => ({ here, mgr }))).map(({ here, mgr }) => {
    const u = copy(t); u.shop.two.here = here; u.shop.two.mgr = mgr; bestOrders(u, { plain: true });
    const r = E2.twoRange(u, undefined, undefined, { plain: true });
    return mid(r.total) + 15 * (Math.min(0, r.one[0]) + Math.min(0, r.two[0]));
  }));
}
// one week of each kind of player; `plan` is a fixed answer
function weekOf(g, mode, plan) {
  const P = g.shop.two;
  if (mode === 'attentif') {
    order(g);
    let best = null;
    for (let a of answers(g)) {
      // each answer is read with the orders its forecasts favour
      if (P.week >= 3) { const t = copy(g); apply_(t, a); bestOrders(t); a = Object.assign({ ord1: t.shop.two.ord1, ord2: t.shop.two.ord2 }, a); }
      const v = score(g, a) + (P.week >= 3 && P.week < 10 ? 0.7 * ahead(g, a) : 0); if (!best || v > best.v) best = { a, v };
    }
    apply_(g, best.a);
  } else {
    // a cycle: `plan.seq` answers the weeks in turn
    const want = mode === 'passif' ? { here: 'one', mgr: 'none', rule: 'price', stock: 'none', d6: 'keep', d7: 'none', d8: 'hold' } : plan.seq ? Object.assign({}, plan, plan.seq[(P.week - 1) % plan.seq.length]) : plan;
    if (mode === 'passif') order(g, 'mid'); else for (const c of [1, 2]) { const how = want['ord' + c] || 'mid'; set(g, 'ord' + c, /^copy/.test(how) ? copied(g, c, how) : how); }
    for (const k of ['here', 'mgr', 'rule', 'stock', 'd6', 'd7', 'd8']) if (want[k] && !set(g, k, want[k]) && k === 'mgr') set(g, 'mgr', 'none');
    if (P.week === 5 && !P.stock) set(g, 'stock', 'none');
    if (P.week === 7 && !P.d7) set(g, 'd7', 'treat');
    if (P.week === 8 && !P.d8) set(g, 'd8', 'offer');
  }
  if (E2.twoOfferOpen(g)) set(g, 'offer', 'keep');
}
// the place with the best dry week, tried one after the other at no cost
function pickSpot(g) {
  let best = null;
  for (const v of E2.twoSpots(g)) {
    if (g.cash < E2.twoNeed(g, v)) continue;
    const t = copy(g); set(t, 'spot', v); go(t);
    const d = E2.twoDry(t), w = mid(d.one) + mid(d.two);
    if (!best || w > best.w) best = { v, w };
  }
  return best && best.v;
}
// the weeks of waiting: an ordinary week each, with the way of running it that adds most (or `plain`: nothing added)
function waitWeeks(g, plain) {
  let weeks = 0;
  for (let n = 0; n < 200 && g.phase !== 'two' && g.shop.two.step === 'paused'; n++) {
    if (can(g, { type: 'tworesume' })) E2.apply(g, { type: 'tworesume' });
    else if (g.phase === 'morning') {
      const best = E2.TWO_VALUES.wait.slice().sort((x, y) => E2.twoWaitGain(g, y) - E2.twoWaitGain(g, x))[0];
      E2.apply(g, { type: 'twopick', v: plain ? 'hold' : best }); E2.apply(g, { type: 'runweek' }); weeks++;
    } else E2.apply(g, { type: 'continue' });
  }
  return weeks;
}
// a place the till does not allow yet: aimed at on the list, waited for with its button
function saveUp(g, spot, plain) {
  for (let n = 0; n < 6 && g.shop.two.step !== 'spots' && g.phase === 'two'; n++) go(g);
  if (g.shop.two.step === 'spots') { set(g, 'spot', spot || E2.twoSpots(g).sort((x, y) => E2.twoNeed(g, x) - E2.twoNeed(g, y))[0]); E2.apply(g, { type: 'twowait' }); }
  return waitWeeks(g, plain);
}
function openReal(g, spot) {
  for (let n = 0; n < 4; n++) {
    if (g.cash < E2.twoNeed(g, spot || undefined)) saveUp(g, spot || undefined);
    if (openTwo(g, spot)) return true;
  }
  return false;
}
// from the opening screen to the signature; false if the till never could
function openTwo(g, spot) {
  for (let n = 0; n < 6 && g.shop.two.step !== 'spots' && g.phase === 'two'; n++) go(g);
  if (g.shop.two.step !== 'spots') return false;
  const s = spot || pickSpot(g);
  if (!s || g.cash < E2.twoNeed(g, s) || !set(g, 'spot', s)) return false;
  go(g);
  return !!E2.apply(g, { type: 'twosign' }) && g.shop.two.signed;
}
function playTwo(g, mode, plan, seen) {
  for (let n = 0; n < 60 && g.shop && g.shop.two && !/^(end|soon|done)$/.test(g.shop.two.step); n++) {
    if (g.shop.two.step === 'week') weekOf(g, mode, plan);
    go(g);
    if (seen && g.shop.two.step === 'rep') seen(g);
  }
  return g;
}
const result = g => { const P = g.shop.two; return { won: E2.twoWon(P), total: Math.round(P.total1 + P.total2), one: Math.round(P.total1), two: Math.round(P.total2), sold: P.sold }; };
// every fixed answer a player could repeat
const PLANS = [], ORD = ['small', 'mid', 'big'];
for (const here of E2.TWO_VALUES.here) for (const mgr of E2.TWO_VALUES.mgr) for (const rule of E2.TWO_VALUES.rule) for (const stock of E2.TWO_VALUES.stock) for (const d6 of E2.TWO_VALUES.d6) for (const ord1 of ORD) for (const ord2 of ORD) PLANS.push({ here, mgr, rule, stock, d6, ord1, ord2 });
function one(seed, id, who, spot, mode, plan, opts) {
  const g = atTwo(seed, id, who, opts);
  if (!openReal(g, spot)) return null;
  return result(playTwo(g, mode, plan));
}
// cycles of two, three and four weeks (place and manager), with a fixed order or the announcement copied
const HOW = ['small', 'mid', 'big'];
const PATTERNS = ['AB', 'AABB', 'ABBA', 'AAB', 'ABB', 'AAAB', 'ABBB', 'ABC'];
function cycles({ rules = ['price', 'tab'], hows = HOW, patterns = PATTERNS } = {}) {
  const pairs = [], out = [];
  for (const here of E2.TWO_VALUES.here) for (const mgr of E2.TWO_VALUES.mgr) pairs.push({ here, mgr });
  let i = 0;
  for (const pattern of patterns) pairs.forEach((a, x) => pairs.forEach((b, y) => {
    if (x === y) return;
    const c = pairs[(x + y) % pairs.length];
    for (const h of hows) { i++; out.push({ pattern, seq: pattern.split('').map(l => ({ A: a, B: b, C: c })[l]), rule: rules[i % rules.length], stock: i % 2 ? 'lend' : 'buy', d6: 'undo', d7: i % 3 ? 'treat' : 'card', d8: i % 5 ? 'offer' : 'hold', ord1: h, ord2: h }); }
  }));
  return out;
}
module.exports = { waitWeeks, cycles, bandOf, bestOrders, atTwo, openReal, saveUp, order, openTwo, playTwo, weekOf, pickSpot, answers, result, one, PLANS };

// how often each fixed plan and the attentive player reach the goal, over games of every first café, helper and place
function wins(seeds, plans) {
  const games = [];
  for (const id of ['soumaya', 'pelvoux', 'californie']) for (const who of ['imane', 'hamza', 'alone'])
    for (const spot of ['soumaya', 'pelvoux', 'californie', 'kiosk'].filter(x => x !== id)) for (const seed of seeds) {
      const g = atTwo(seed, id, who);
      if (openReal(g, spot)) games.push({ key: [seed, id, who, spot].join(' '), raw: JSON.stringify(g) });
      else games.push({ key: [seed, id, who, spot].join(' '), raw: null });
    }
  for (let i = games.length - 1; i >= 0; i--) if (!games[i].raw) games.splice(i, 1);
  const run = (mode, plan) => games.map(x => result(playTwo(JSON.parse(x.raw), mode, plan)));
  return { games, attentive: run('attentif'), passive: run('passif'), plans: plans.map(plan => ({ plan, won: run('plan', plan).filter(r => r.won).length })) };
}
module.exports.wins = wins;

if (require.main === module) {
  const N = +process.argv[2] || 2, seeds = Array.from({ length: N }, (_, i) => i + 1);
  const sample = PLANS.filter(p => p.rule !== 'broke' && p.stock !== 'none' && p.d6 === 'undo' && p.mgr !== 'none' && p.rule === 'price' && p.stock === 'lend');
  const w = wins(seeds, sample), n = w.games.length;
  console.log('games', n, 'unopened', w.games.filter(x => !x.raw).length);
  console.log('attentive wins', w.attentive.filter(r => r.won).length, 'passive wins', w.passive.filter(r => r.won).length);
  console.log('lost by attentive', w.games.filter((x, i) => !w.attentive[i].won).map(x => x.key).join(' ; '));
  w.plans.sort((a, b) => b.won - a.won);
  console.log('best fixed plans', w.plans.slice(0, 6).map(x => x.won + '/' + n + ' ' + Object.values(x.plan).join('/')).join(' | '));
  const avg = a => Math.round(a.reduce((x, y) => x + y.total, 0) / a.length);
  console.log('average DH: attentive', avg(w.attentive), 'passive', avg(w.passive));
}
