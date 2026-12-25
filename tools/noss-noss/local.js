'use strict';
// Balance of the first local against the street:  node tools/noss-noss/local.js [simple|robot]
// 20 seeds play until "ready", then either stay in the street or sign. Gain of a week = takings less what
// was used, the day's costs and (at the local) rent and power. Medians.
const { E, start, play, act } = require('./robot');

const SEEDS = 20, ALL = ['stock', 'thermos', 'repay', 'count', 'price', 'sign', 'place', 'rival', 'supplier', 'semi', 'gamme'];
const COST = { tables: 900, sign: 1500, fridge: 2000, machine: 6000 };
const median = a => a.slice().sort((x, y) => x - y)[a.length >> 1];
const copy = o => JSON.parse(JSON.stringify(o));
let cache = null;
const entries = () => cache || (cache = Array.from({ length: SEEDS }, (_, i) =>
  play(start(i + 1, i % 2 ? 'cart' : 'car'), { days: 60, stop: g => g.stage === 3 && g.phase === 'morning' }).g));

function equip(g, gear, keep, noFill) {
  if (!g.shop || g.phase !== 'morning' || g.ev || E.legal(g).some(a => a.type === 'reply')) return;
  if (!noFill && E.isLegal(g, { type: 'fill' })) E.apply(g, { type: 'fill' });
  if (E.isLegal(g, { type: 'tables', v: 'back' })) E.apply(g, { type: 'tables', v: gear.includes('tables') && g.cash >= COST.tables ? 'keep' : 'back' });
  for (const v of gear) if (E.isLegal(g, { type: 'gear', v }) && g.cash >= COST[v] + keep) E.apply(g, { type: 'gear', v });
}
// id null: the street. o: cash (in hand when signing), regs (regulars at Maârif), gear, simple, days
function run(g0, id, o = {}) {
  const g = copy(g0), days = o.days || 84, R = { week: [], late: false, first: 0, served: [], back: 0, lostQ: 0 };
  if (g.ev) E.apply(g, E.legal(g).find(a => a.type === 'choose'));
  if (o.cash !== undefined) { g.cash = o.cash; g.acc.cash0 = o.cash; }
  if (o.regs !== undefined) { g.reg = { ['maarif:' + g.spot]: o.regs }; g.district = 'maarif'; }
  if (id) { E.apply(g, { type: 'sign', v: id }); if (!g.shop) throw new Error('cannot sign ' + id); }
  const d0 = g.day;
  for (let guard = 0; g.day < d0 + days && guard < 5000; guard++) {
    if (o.gear) equip(g, o.gear, o.keep === undefined ? 400 : o.keep, o.noFill);
    const ph = g.phase;
    act(g, { simple: o.simple !== false });
    if (ph !== 'report' && g.phase === 'report') {
      const r = g.report, n = g.day - d0 + 1, w = (n - 1) / 7 | 0;
      R.week[w] = (R.week[w] || 0) + r.sales - r.used - r.fees - (r.shopN ? r.charge : 0);
      if (id && !R.first && r.shopN && r.served >= r.need) R.first = r.shopN;
      if (r.rentNews === 'late' && n <= 28) R.late = true;
      if (r.rentNews === 'deposit' && n <= 35) R.lost = true;
      if (r.shopN === 1) R.served1 = r.served;
      R.lostQ += r.lostQ ? 1 : 0;
      if (id && !g.shop) R.back = 1;
    }
  }
  return R;
}
// the figures of one case over the 20 games
function measure(id, o = {}) {
  const rs = entries().map(g => run(g, id, o));
  const at = w => Math.round(median(rs.map(r => r.week[w - 1] || 0)));
  return { w1: at(1), w4: at(4), w8: at(8), w12: at(12), late: rs.filter(r => r.late).length, caught: rs.filter(r => r.late && !r.lost).length, first: median(rs.map(r => r.first || 99)),
    served1: median(rs.map(r => r.served1 || 0)), queued: median(rs.map(r => r.lostQ)) };
}
module.exports = { entries, run, measure, median };

if (require.main === module) {
  const simple = process.argv[2] !== 'robot';
  const show = (name, id, o) => { const m = measure(id, Object.assign({ simple }, o)); console.log(name.padEnd(28), ['w1', 'w4', 'w8', 'w12'].map(k => k + ' ' + String(m[k]).padStart(6)).join(' '), '| late', m.late, 'caught', m.caught, '| paid from day', m.first, '| day 1', m.served1, '| queue days', m.queued); };
  console.log('entry day', median(entries().map(g => g.day)), 'cash', median(entries().map(g => g.cash)), 'semi', entries().filter(g => g.up.semi).length);
  show('street', null, {});
  for (const id of ['soumaya', 'pelvoux', 'californie']) {
    show(id + ' bare', id, { cash: 7400 });
    show(id + ' tables+sign', id, { cash: 7400, gear: ['tables', 'sign'] });
  }
}
