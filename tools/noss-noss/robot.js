'use strict';
// Simple player: restocks under a threshold, keeps the reference prices, stands at the best allowed
// spot, leaves a district during a round (unless opts.ignore). Never embedded in the game.
//   node tools/noss-noss/robot.js [seeds]     prints the balance table
const E = require('./engine').load();

// expected daily margin of a spot for this state
function value(g, d, i) {
  const cap = E.CFG.machines[g.up.semi ? 'semi' : 'gift'].rate * E.CFG.gammes[g.gamme].rate * 4;
  const t = E.spotType(d, i);
  const pay = E.DISTRICTS.find(x => x.id === d).pay;
  return Math.min(E.estimate(g, d, i), cap) * (t.ref * pay * E.CFG.gammes[g.gamme].price - 2.2);
}
function bestSpot(g, avoid) {
  let best = null;
  for (const d of E.DISTRICTS) {
    if (d.id === avoid) continue;
    d.spots.forEach((s, i) => {
      if (!E.allowed(g.vehicle, d.id, i)) return;
      // a small preference for the current district, so the regulars are not thrown away
      const v = value(g, d.id, i) * (d.id === g.district && i === g.spot ? 1.08 : 1);
      if (!best || v > best.v) best = { district: d.id, spot: i, v };
    });
  }
  return best;
}
const can = (g, a) => E.isLegal(g, a);
const low = g => { const n = E.need(g); return Object.keys(n).some(k => E.stockOf(g, k) < n[k]); };

// a negligent player: taps "open" every morning and never looks at the stock (repays when he can)
function neglect(g) {
  if (g.stage === 1 && g.debt > 0 && g.cash >= g.debt + E.CFG.keep) E.apply(g, { type: 'repay', v: g.debt });
  return E.apply(g, { type: 'open' });
}
// one morning: decisions then open (or stay home); the reference price follows the spot
function morning(g, opts) {
  if (g.ev) return E.apply(g, { type: 'choose', i: opts.choice || 0 });
  // Hajj Larbi moves: the answer that fits
  const answer = E.legal(g).filter(a => a.type === 'reply');
  if (answer.length) return E.apply(g, { type: 'reply', v: opts.ignoreRival || opts.negligent ? 'none' : { price: 'price', machine: 'quality', promo: 'loyal' }[g.rival.k] });
  if (opts.negligent) return neglect(g);
  const r = g.round;
  // the district to leave: the one a round is in today
  const danger = !opts.ignore && r && g.day >= r.from && g.day <= r.to ? r.district : null;
  if (!opts.ignore) {
    const target = bestSpot(g, danger);
    const better = target.v > value(g, g.district, g.spot) * 1.25;
    if ((danger === g.district || better) && (target.district !== g.district || target.spot !== g.spot)) {
      const move = { type: 'move', district: target.district, spot: target.spot };
      if (can(g, move)) E.apply(g, move);
    }
    if (danger === g.district) return E.apply(g, { type: 'skip' });
  }
  for (const p of E.menu(g)) {
    // the small goal of the day may ask for a dirham more on the black coffee
    const dearer = p === 'noir' && g.mini && g.mini.k === 'price' && !g.mini.done && g.stage === 2;
    const v = dearer ? g.mini.target : Math.max(p === 'noir' ? E.CFG.minNoir || 0 : 0, Math.round(E.refPrice(g, p)));
    if (g.price[p] !== v && can(g, { type: 'price', p, v })) E.apply(g, { type: 'price', p, v });
  }
  const want = g.stage === 2 && g.mini && !g.mini.done ? g.mini.k : '';
  if (low(g) && can(g, { type: 'refill' })) E.apply(g, { type: 'refill' });
  if (want === 'supplier' && can(g, { type: 'refill', size: 2, from: 'brahim' })) E.apply(g, { type: 'refill', size: 2, from: 'brahim' });
  // pays back once a day of orders would still be there afterwards
  if (g.stage === 1 && g.debt > 0 && g.cash >= g.debt + E.CFG.keep + 200) {
    const a = E.legal(g).filter(x => x.type === 'repay').pop();
    if (a) E.apply(g, a);
  }
  if (!g.up.sign && g.cash > 700) E.apply(g, { type: 'upgrade', id: 'sign' });
  if (g.stage >= 2 && !g.up.semi && g.cash > 1500) E.apply(g, { type: 'upgrade', id: 'semi' });
  if (want === 'ad') E.apply(g, { type: 'ad', v: 'loyalty' });
  return E.apply(g, { type: 'open' });
}
function act(g, opts) {
  if (g.phase === 'morning') return morning(g, opts);
  if (g.phase === 'run') return E.apply(g, { type: 'finish' });
  if (g.phase === 'report') return E.apply(g, { type: 'next' });
  if (g.phase === 'seizure') return E.apply(g, { type: 'stay' });
  return E.apply(g, { type: 'continue' });
}
// a new game, at the better of the two places offered at the start (or in a given district)
function start(seed, vehicle, gamme = 'std', districtId) {
  const make = (district, spot) => E.newGame({ seed, vehicle, gamme, district, spot });
  if (districtId) return make(districtId, firstSpot(vehicle, districtId));
  const offered = E.CFG.firstSpots[vehicle].map(spot => ({ spot, v: value(make('maarif', spot), 'maarif', spot) }));
  return make('maarif', offered.sort((a, b) => b.v - a.v)[0].spot);
}
function firstSpot(vehicle, id) { return E.DISTRICTS.find(d => d.id === id).spots.findIndex((s, i) => E.allowed(vehicle, id, i)); }

// Plays until stop(g) is true or `days` days are over. Returns the game and the day each stage began.
function play(g, { days = 60, stop, ...opts } = {}) {
  const reached = {};
  let guard = 0;
  while (g.day <= days && guard++ < 20000) {
    act(g, opts);
    if (g.stage >= 2 && !reached[2]) reached[2] = g.day;
    if (g.stage >= 3 && !reached[3]) reached[3] = g.day;
    if (stop && stop(g)) break;
  }
  return { g, reached };
}
module.exports = { E, start, play, act, value, bestSpot };

if (require.main === module) {
  const n = Number(process.argv[2] || 20);
  const med = a => a.slice().sort((x, y) => x - y)[a.length >> 1];
  for (const gamme of ['eco', 'std', 'prem']) for (const veh of ['car', 'cart']) {
    const s1 = [], s2 = [], net = []; let seized = 0;
    for (let seed = 1; seed <= n; seed++) {
      const { reached, g } = play(start(seed, veh, gamme), { days: 40, stop: x => x.stage === 3 });
      s1.push(reached[2] || 99); s2.push(reached[3] ? reached[3] - reached[2] : 99); seized += g.seized;
      const w = play(start(seed, veh, gamme), { days: 10, noLease: true }).g;
      net.push(Math.round(w.cash - w.debt));
    }
    console.log(gamme, veh, 'stage1', Math.min(...s1), med(s1), Math.max(...s1), '| stage2', Math.min(...s2), med(s2), Math.max(...s2), '| net 10d', med(net), '| seized', seized);
  }
}
