'use strict';
// The players of the tests. They only use what a player sees: the words of the price sheet, the forecasts and
// past takings on the map, and the effect announced on each button. Never embedded in the game.
//   node tools/noss-noss/robot.js [seeds]     prints the balance table
// opts.simple: never touches a price and never moves (stays home while the commune is there).
const E = require('./engine').load();

// "about N clients a day", as written on the card of a spot
function clients(g, district, spot) { return E.forecast(Object.assign({}, g, { district, spot })); }
function bestSpot(g, avoid) {
  let best = null;
  for (const d of E.DISTRICTS) {
    if (d.id === avoid || d.strict) continue;   // the players of the tests stay out of the gamble
    d.spots.forEach((s, i) => {
      if (!E.allowed(g.vehicle, d.id, i)) return;
      // a small preference for the current district, so the regulars are not thrown away
      const v = clients(g, d.id, i) * (d.id === g.district && i === g.spot ? 1.08 : 1);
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
// one morning: decisions then open (or stay home)
function morning(g, opts) {
  if (g.ev) { const want = { type: 'choose', i: opts.choice || 0 }; return E.apply(g, can(g, want) ? want : { type: 'choose', i: 1 - want.i }); }
  // Hajj Larbi moves: the answer the sheet announces as the most profitable, if any is
  if (E.legal(g).some(a => a.type === 'reply')) {
    let best = { v: 'none', dh: 0 };
    if (!(opts.simple || opts.ignoreRival || opts.negligent)) for (const v of ['price', 'quality', 'loyal']) {
      const p = E.replyPreview(g, v);
      if (p.dh > best.dh) best = { v, dh: p.dh };
    }
    return E.apply(g, { type: 'reply', v: best.v });
  }
  if (opts.negligent) return neglect(g);
  const r = g.round;
  // the district to leave: the one a round is in today
  const danger = !opts.ignore && r && g.day >= r.from && g.day <= r.to ? r.district : null;
  if (!opts.ignore) {
    if (!opts.simple) {
      const target = bestSpot(g, danger);
      // moving would lose the regulars the small goal of the day asks for
      const stay = g.mini && g.mini.k === 'habit' && !g.mini.done;
      const better = !stay && target.v > clients(g, g.district, g.spot) * 1.25;
      if ((danger === g.district || better) && (target.district !== g.district || target.spot !== g.spot)) {
        const move = { type: 'move', district: target.district, spot: target.spot };
        if (can(g, move)) E.apply(g, move);
      }
    }
    if (danger === g.district) return E.apply(g, { type: 'skip' });
  }
  if (!opts.simple) for (const p of E.menu(g)) {
    // until the sheet says "prix d'ici"; the small goal of the day may ask for a dirham more on the black coffee
    const goal = p === 'noir' && g.mini && g.mini.k === 'price' && !g.mini.done && g.stage === 2;
    if (goal) { if (g.price[p] !== g.mini.target) E.apply(g, { type: 'price', p, v: g.mini.target }); continue; }
    for (let i = 0; i < 40 && E.priceWord(g, p) !== 1; i++) {
      const move = { type: 'price', p, v: g.price[p] + (E.priceWord(g, p) ? -1 : 1) };
      if (!can(g, move)) break;
      E.apply(g, move);
    }
  }
  const want = g.stage === 2 && g.mini && !g.mini.done ? g.mini.k : '';
  // asks a relative only when the money does not pay an order
  const ask = E.legal(g).find(a => a.type === 'ask');
  if (ask) E.apply(g, ask);
  // at the kettle: a used machine as soon as it is paid and an order stays possible
  if (g.kettle && g.cash >= E.CFG.fall.machine + 100) E.apply(g, { type: 'remount' });
  if (low(g) && can(g, { type: 'refill' })) E.apply(g, { type: 'refill' });
  if (want === 'supplier' && can(g, { type: 'refill', size: 2, from: 'brahim' })) E.apply(g, { type: 'refill', size: 2, from: 'brahim' });
  // pays back once a day of orders would still be there afterwards
  // the smallest debt first
  const owing = ['khalti', 'rachid', 'mouad', 'yassine'].filter(w => E.owed(g, w) > 0).sort((a, b) => E.owed(g, a) - E.owed(g, b))[0];
  if (owing && !g.kettle && g.cash >= E.owed(g, owing) + E.CFG.keep + 200) E.apply(g, { type: 'repay', who: owing, v: E.owed(g, owing) });
  if (g.kettle) return E.apply(g, { type: 'open' });
  if (!g.up.sign && g.cash > 700) E.apply(g, { type: 'upgrade', id: 'sign' });
  if (g.stage >= 2 && !g.up.semi && g.cash > 1500) E.apply(g, { type: 'upgrade', id: 'semi' });
  if (want === 'ad') {
    const ads = E.legal(g).filter(a => a.type === 'ad');
    if (ads.length) E.apply(g, ads.find(a => E.adPreview(g, a.v).cups > 0) || ads[ads.length - 1]);
  }
  return E.apply(g, { type: 'open' });
}
// the local, when asked for (opts.lease: which one): sign, answer the question, equip with money to spare
function local(g, opts) {
  if (!g.shop) {
    const sign = { type: 'sign', v: opts.lease };
    if (g.stage >= 3 && can(g, sign)) E.apply(g, sign);
    return;
  }
  if (g.shop.n >= 2 && !g.shop.asked) E.apply(g, { type: 'guess', v: E.shopNeed(g) });
  if (can(g, { type: 'tables', v: 'back' })) E.apply(g, { type: 'tables', v: g.cash > 1500 ? 'keep' : 'back' });
  if (can(g, { type: 'fill' })) E.apply(g, { type: 'fill' });
  if (!opts.simple) for (const v of ['sign', 'tables', 'machine']) {
    const buy = { type: 'gear', v };
    if (can(g, buy) && g.cash > E.SHOP.gear[v].price + 1000) E.apply(g, buy);
  }
}
// by the week (lot 2b): learns a recipe, takes the choice announced as the most profitable, launches the week.
// The simple player changes nothing and only launches.
function week(g, opts) {
  if (!opts.simple) {
    for (const how of ['zineb', 'try']) for (const r of Object.keys(E.RECIPES)) {
      const learn = { type: 'learn', r, how };
      if (can(g, learn) && (how === 'try' || g.cash > 2500)) E.apply(g, learn);
    }
    if (g.wear >= 70 && can(g, { type: 'service' })) E.apply(g, { type: 'service' });
    for (const v of ['sign', 'tables', 'fridge', 'machine']) {
      const buy = { type: 'gear', v };
      if (can(g, buy) && g.cash > E.SHOP.gear[v].price + 1000) E.apply(g, buy);
    }
    let best = { v: null, dh: 0 };
    for (const v of E.wkChoices(g)) {
      if (!can(g, { type: 'pick', v }) || E.wkCost(v) > g.cash / 2) continue;
      const dh = E.wkDelta(g, v, E.calm(g));
      if (dh > best.dh) best = { v, dh };
    }
    if (best.v) E.apply(g, { type: 'pick', v: best.v });
  }
  return E.apply(g, { type: 'runweek' });
}
function act(g, opts) {
  if (g.phase === 'morning' && g.shop && g.shop.wk) return week(g, opts);
  if (g.phase === 'morning') {
    if (opts.lease && !g.ev && !E.legal(g).some(a => a.type === 'reply')) local(g, opts);
    return morning(g, opts);
  }
  if (g.phase === 'run') return E.apply(g, { type: 'finish' });
  if (g.phase === 'report') return E.apply(g, { type: 'next' });
  if (g.phase === 'seizure') return E.apply(g, { type: 'stay' });
  if (g.phase === 'ram') return E.apply(g, { type: 'ramgo' });
  return E.apply(g, { type: 'continue' });
}
// a new game, at the better of the two places offered at the start (or in a given district)
function start(seed, vehicle, gamme = 'std', districtId) {
  const make = (district, spot) => E.newGame({ seed, vehicle, gamme, district, spot });
  if (districtId) return make(districtId, firstSpot(vehicle, districtId));
  const offered = E.CFG.firstSpots[vehicle].map(spot => ({ spot, v: E.dayMargin(make('maarif', spot)).dh }));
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
module.exports = { E, start, play, act, bestSpot };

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
