'use strict';
// Real falls: a spendthrift plays from day 1 (borrows all he can, spends it) until Yassine can be called;
// then the robot of the tests takes over. 3 styles x 2 vehicles x 20 seeds.
const { E, act } = require('./robot');

const can = (g, a) => E.isLegal(g, a);
const tryIt = (g, a) => { if (can(g, a)) E.apply(g, a); };
function asks(g) {
  if (!E.canAsk(g) || !E.has(g, 'stock')) return [];
  const costs = [0, 1, 2].map(i => E.askNeed(g, i));
  if (!g.decided) for (const u in E.CFG.upgrades) if (!g.up[u] && E.upOpen(g, u)) costs.push(E.CFG.upgrades[u]);
  return costs.filter(c => c > g.cash).sort((a, b) => b - a);
}
function waste(g, style) {
  if (g.ev) return tryIt(g, can(g, { type: 'choose', i: 0 }) ? { type: 'choose', i: 0 } : { type: 'choose', i: 1 });
  if (E.rivalDue(g)) return tryIt(g, can(g, { type: 'reply', v: 'quality' }) ? { type: 'reply', v: 'quality' } : { type: 'reply', v: 'none' });
  for (let i = 0; i < 3; i++) { const c = asks(g)[0]; if (c) tryIt(g, { type: 'ask', v: c }); }
  for (const p of E.menu(g)) tryIt(g, { type: 'price', p, v: style === 'cher' ? E.maxPrice(g, p) : 2 });
  for (const u of ['semi', 'parasol', 'sign', 'thermos']) tryIt(g, { type: 'upgrade', id: u });
  for (const v of ['tasting', 'loyalty', 'flyers']) tryIt(g, { type: 'ad', v });
  if (style !== 'rien') tryIt(g, { type: 'refill', size: 2 });
  tryIt(g, { type: 'service' });
  E.apply(g, { type: 'open' });
}
// the game on the morning Yassine can be called, or null
function fall(seed, vehicle, style) {
  const g = E.newGame({ seed, vehicle, gamme: 'std', district: 'maarif', spot: vehicle === 'car' ? 4 : 0 });
  for (let n = 0; g.day < 60 && n < 3000; n++) {
    if (g.phase === 'morning') {
      if (!E.fallOpen(g)) waste(g, style);
      else if (g.up.semi) E.apply(g, { type: 'sellsemi' });   // Yassine only comes after that
      else return g;
    }
    else if (g.phase === 'run') E.apply(g, { type: 'finish' });
    else E.apply(g, E.legal(g)[0]);
  }
  return null;
}
function falls() {
  const out = [];
  for (const style of ['bradeur', 'cher', 'rien']) for (const vehicle of ['car', 'cart']) for (let seed = 1; seed <= 20; seed++) {
    const g = fall(seed, vehicle, style);
    if (g) out.push({ g, at: `${style} ${vehicle} seed ${seed}` });
  }
  return out;
}
// Calls Yassine, goes back to the usual prices and plays on: days at the kettle (null: still there after 40)
function climb(g) {
  const from = g.day;
  E.apply(g, { type: 'yassine' });
  for (const p of E.menu(g)) tryIt(g, { type: 'price', p, v: Math.round(E.refPrice(g, p)) });
  for (let n = 0; g.kettle && g.day < from + 40 && n < 4000; n++) act(g, {});
  return g.kettle ? null : g.day - from;
}
module.exports = { falls, fall, climb };

if (require.main === module) {
  const days = falls().map(f => climb(f.g));
  const up = days.filter(d => d !== null).sort((a, b) => a - b);
  console.log('falls', days.length, 'climbed back', up.length, 'days min/median/max', up[0], up[up.length >> 1], up[up.length - 1], 'machine', E.CFG.fall.machine);
}
