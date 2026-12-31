'use strict';
// The players of the second café (lot 4b). They only use what the screens show: the forecast of each column.
//   node tools/noss-noss/two.js [seeds]    prints passive against attentive, by first café and place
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
  const P = g.shop.two, extra = P.week === 3 ? 'rule' : P.week === 5 ? 'stock' : P.week === 6 && P.gone0 ? 'd6' : '';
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
const copy = g => JSON.parse(JSON.stringify(g));
function apply_(g, a) { for (const k in a) set(g, k, a[k]); }
// what the forecasts promise for an answer: the two columns, and a café in the red counts for more
function score(g, a) {
  const P = g.shop.two, w = P.week >= 6 ? 3 : 0.5;
  // a rule or a decision kept goes on: it is read on an ordinary week to come too
  const weeks = a.rule ? [4, 7] : a.d6 ? [P.week, 7] : [P.week];
  return weeks.reduce((total, week) => {
    const t = copy(g); apply_(t, a); t.shop.two.week = week;
    // what a limited credit holds back one week comes back the next: a player knows it
    if ((a.rule || P.rule) === 'tab') { const s = E2.twoRange(t).sales; t.shop.two.tab = Math.round(E2.TWO.tab * mid(s)); }
    const r = E2.twoRange(t);
    return total + mid(r.total) + w * (Math.min(0, mid(r.one)) + Math.min(0, mid(r.two)));
  }, 0) / weeks.length;
}
// one week of each kind of player; `plan` is a fixed answer
function weekOf(g, mode, plan) {
  const P = g.shop.two;
  if (mode === 'attentif') {
    let best = null;
    for (const a of answers(g)) { const v = score(g, a); if (!best || v > best.v) best = { a, v }; }
    apply_(g, best.a);
  } else {
    const want = mode === 'passif' ? { here: 'one', mgr: 'none', rule: 'price', stock: 'none', d6: 'keep' } : plan;
    for (const k of ['here', 'mgr', 'rule', 'stock', 'd6']) if (want[k] && !set(g, k, want[k]) && k === 'mgr') set(g, 'mgr', 'none');
    if (P.week === 5 && !P.stock) set(g, 'stock', 'none');
  }
  if (E2.twoOfferOpen(g)) set(g, 'offer', 'keep');
}
// the place with the best dry week, tried one after the other at no cost
function pickSpot(g) {
  let best = null;
  for (const v of E2.twoSpots(g)) {
    if (!can(g, { type: 'twoset', k: 'spot', v })) continue;
    const t = copy(g); set(t, 'spot', v); go(t);
    const d = E2.twoDry(t), w = mid(d.one) + mid(d.two);
    if (!best || w > best.w) best = { v, w };
  }
  return best && best.v;
}
// from the opening screen to the signature; false if the till never could
function openTwo(g, spot) {
  for (let n = 0; n < 6 && g.shop.two.step !== 'spots' && g.phase === 'two'; n++) go(g);
  if (g.shop.two.step !== 'spots') return false;
  const s = spot || pickSpot(g);
  if (!s || !set(g, 'spot', s)) return false;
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
const PLANS = [];
for (const here of E2.TWO_VALUES.here) for (const mgr of E2.TWO_VALUES.mgr) for (const rule of E2.TWO_VALUES.rule) for (const stock of E2.TWO_VALUES.stock) for (const d6 of E2.TWO_VALUES.d6) PLANS.push({ here, mgr, rule, stock, d6 });
function one(seed, id, who, spot, mode, plan, opts) {
  const g = atTwo(seed, id, who, opts);
  if (g.cash < 40000) { g.cash = 40000; g.acc.cash0 = 40000; }   // balance is measured with a till that can open anywhere
  if (!openTwo(g, spot)) return null;
  return result(playTwo(g, mode, plan));
}
module.exports = { atTwo, openTwo, playTwo, weekOf, pickSpot, answers, result, one, PLANS };

if (require.main === module) {
  const N = +process.argv[2] || 8, avg = a => Math.round(a.reduce((x, y) => x + y, 0) / a.length);
  console.log('local who    spot        passif won  | attentif won  | best fixed plan won');
  for (const id of ['soumaya', 'pelvoux', 'californie']) for (const who of ['imane', 'hamza', 'alone']) {
    for (const spot of ['soumaya', 'pelvoux', 'californie', 'kiosk'].filter(s => s !== id)) {
      const run = (mode, plan) => Array.from({ length: N }, (_, i) => one(i + 1, id, who, spot, mode, plan));
      const p = run('passif'), a = run('attentif');
      // the best plan on two seeds, then measured on all of them
      const short = PLANS.map(plan => ({ plan, v: avg([1, 2].map(s => one(s, id, who, spot, 'plan', plan).total)) })).sort((x, y) => y.v - x.v).slice(0, 4);
      const fx = short.map(x => { const r = run('plan', x.plan); return { plan: x.plan, v: avg(r.map(t => t.total)), won: r.filter(t => t.won).length }; }).sort((x, y) => y.won - x.won || y.v - x.v)[0];
      console.log(id.padEnd(11), who.padEnd(6), spot.padEnd(11), String(avg(p.map(t => t.total))).padStart(6), String(p.filter(t => t.won).length).padStart(2), '|', String(avg(a.map(t => t.total))).padStart(6), String(a.filter(t => t.won).length).padStart(2), '|', String(fx.v).padStart(6), String(fx.won).padStart(2), Object.values(fx.plan).join('/'));
    }
  }
  // which place the dry weeks point to
  for (const id of ['soumaya', 'pelvoux', 'californie']) {
    const count = {};
    for (let i = 1; i <= 24; i++) { const g = atTwo(i % 6 + 1, id, 'imane'); g.seed = i; g.cash = 40000; for (let n = 0; n < 6 && g.shop.two.step !== 'spots'; n++) go(g); const s = pickSpot(g); count[s] = (count[s] || 0) + 1; }
    console.log('best place for', id, JSON.stringify(count));
  }
}
