'use strict';
// The search for the rules of the second café: a fixed-seed hill climb over the constants of being away,
// of how busy a week is and of the clients who left. The first runs also searched a rule where a full
// week without you lost clients: the best sets put it at zero, so it was taken out of the game.   node noss-noss/tools/regle.js <worker> <minutes> [start.json]
// Every candidate is judged on seeds 1 to 8, every first café, helper and place:
//   1. the attentive player wins every game, 2. the passive one none, 3. the best blind plan wins as few as it can.
const { E } = require('./robot');
const two = require('./two');

const SEEDS = [1, 2, 3, 4, 5, 6, 7, 8];
const SPACE = {
  missBack: [0.2, 0.4, 0.6, 0.8], missShare: [0, 0.6, 1, 1.4, 2], missMax: [0.3, 0.5, 0.7],
  tire: [0.05, 0.12, 0.2], tireMax: [0.3, 0.6], wear: [0, 0.03, 0.07, 0.12], wearMax: [0.3, 0.54],
  'level.calm': [0.6, 0.7, 0.8, 0.85], 'level.busy': [1.15, 1.3, 1.45, 1.6], 'order.small': [0.7, 0.8, 0.85], 'order.mid': [1.02, 1.05, 1.1], 'order.big': [1.25, 1.35, 1.5],
  vague: [0.18, 0.22, 0.3],
  here: [1.05, 1.1, 1.18], both: [1, 1.04, 1.1], share: [0.9, 0.95, 1], none: [0.2, 0.3], noneHome: [0.6, 0.7], noAide: [0.8, 0.85, 0.95], noise: [0.015, 0.03],
  noneHalf: [0.6, 0.7, 0.8, 0.9, 1], waste: [2, 3, 4], crowd: [0.1, 0.15, 0.2], pro: [1.06, 1.12, 1.18], proPay: [1400, 1700, 2100], nomBonus: [200, 400, 700],
  'fit.pelvoux.kiosk': [1.1, 1.12, 1.18], 'fit.pelvoux.californie': [0.76, 0.82], 'fit.soumaya.californie': [0.86, 0.92], 'fit.californie.kiosk': [1.04, 1.1],
  tab: [0.03, 0.08], 'treat.s': [1.02, 1.05, 1.1], 'card.s': [1.04, 1.07, 1.12], dues: [0.8, 1, 1.2],
};
const BASE = JSON.stringify(E.TWO);
const get = (k, t = E.TWO) => k.split('.').reduce((o, p) => o[p], t);
function apply(c) {
  Object.assign(E.TWO, JSON.parse(BASE));
  for (const k in c) { const p = k.split('.'), last = p.pop(); p.reduce((o, x) => o[x], E.TWO)[last] = c[k]; }
}
const current = () => { apply({}); return Object.fromEntries(Object.keys(SPACE).map(k => [k, get(k)])); };

const keys = [];
for (const id of ['soumaya', 'pelvoux', 'californie']) for (const who of ['imane', 'hamza', 'alone'])
  for (const spot of ['soumaya', 'pelvoux', 'californie', 'kiosk'].filter(x => x !== id)) for (const seed of SEEDS) keys.push({ seed, id, who, spot, lost: 0 });
const open = x => { const g = two.atTwo(x.seed, x.id, x.who); return two.openReal(g, x.spot) ? g : null; };
const won = (raw, mode, plan) => two.result(two.playTwo(JSON.parse(raw), mode, plan)).won;

const plans = two.PLANS.concat(two.cycles()).map(plan => ({ plan, strong: 0 }));
// stops as soon as the candidate cannot do better than `bound` ([games the attentive loses, best blind plan])
function judge(c, bound) {
  apply(c);
  keys.sort((a, b) => b.lost - a.lost);   // the games most often lost are tried first
  const games = []; let fails = 0, passive = 0;
  for (const k of keys) {
    const g = open(k);
    if (!g) { fails++; if (fails > bound[0]) return null; continue; }
    const raw = JSON.stringify(g);
    games.push(raw);
    if (!won(raw, 'attentif')) { k.lost++; if (++fails > bound[0]) return null; }
    if (won(raw, 'passif')) passive++;
  }
  if (passive) return null;
  if (fails) return [fails, games.length];
  plans.sort((a, b) => b.strong - a.strong);
  const limit = fails < bound[0] ? games.length : bound[1];
  let best = 0, top = null;
  for (const p of plans) {
    let n = 0;
    for (let i = 0; i < games.length && n + games.length - i > best; i++) if (won(games[i], 'plan', p.plan)) n++;
    if (n > best) { best = n; top = p; if (best > limit) { p.strong++; return null; } }
  }
  if (top) top.strong++;
  return [0, best, top && top.plan];
}

// every place is the best and the worst of the three in some dry week of the same start
function places() {
  for (const id of ['soumaya', 'pelvoux', 'californie']) {
    const spots = ['soumaya', 'pelvoux', 'californie', 'kiosk'].filter(x => x !== id), best = new Set(), worst = new Set();
    for (let seed = 1; seed <= 24 && (best.size < 3 || worst.size < 3); seed++) {
      const g = two.atTwo(seed % 4 + 1, id, 'imane', { cash: 40000 }); g.seed = seed;
      for (let n = 0; n < 4 && g.shop.two.step !== 'spots'; n++) E.apply(g, { type: 'twogo' });
      const w = spots.map(sp => {
        const h = JSON.parse(JSON.stringify(g)); E.apply(h, { type: 'twoset', k: 'spot', v: sp }); E.apply(h, { type: 'twogo' });
        const d = E.twoDry(h); return [sp, d.one[0] + d.one[1] + d.two[0] + d.two[1]];
      }).sort((a, b) => b[1] - a[1]);
      best.add(w[0][0]); worst.add(w[2][0]);
    }
    if (best.size < 3 || worst.size < 3) return false;
  }
  return true;
}
// no one waits more than seven weeks for the money of a place
function waits() {
  for (const plain of [false, true]) for (const id of ['soumaya', 'pelvoux', 'californie']) for (const who of ['imane', 'alone']) for (const seed of SEEDS)
    for (const spot of ['soumaya', 'pelvoux', 'californie', 'kiosk'].filter(x => x !== id)) {
      const g = two.atTwo(seed, id, who), w = two.saveUp(g, spot, plain);
      if (g.shop.two.step === 'paused' || w > 7) return false;
    }
  return true;
}
function search(worker, minutes, start) {
  let r = worker * 104729 + 17;
  const rnd = () => (r = (r * 48271) % 2147483647) / 2147483647, pick = a => a[Math.floor(rnd() * a.length)];
  const names = Object.keys(SPACE), end = Date.now() + minutes * 6e4;
  let cur = Object.assign(current(), start), mark = judge(cur, [keys.length, keys.length]), tried = 1;
  if (!places() || !waits()) mark = [mark[0], keys.length];   // a start that breaks a rule is only a place to start from
  console.log(JSON.stringify({ tried, mark, c: cur }));
  while (Date.now() < end) {
    const next = Object.assign({}, cur);
    for (let i = Math.floor(rnd() * 3); i >= 0; i--) { const k = pick(names); next[k] = pick(SPACE[k]); }
    const m = judge(next, mark[0] ? [mark[0], keys.length] : [0, mark[1]]); tried++;
    if (m && (m[0] < mark[0] || (m[0] === mark[0] && (m[0] || m[1] <= mark[1]))) && places() && waits()) { cur = next; mark = m; console.log(JSON.stringify({ tried, mark, c: cur })); }
  }
  console.log(JSON.stringify({ end: true, tried, mark, c: cur }));
}
module.exports = { SPACE, apply, current, judge, keys, places, waits };
if (require.main === module) search(+process.argv[2] || 1, +process.argv[3] || 5, process.argv[4] ? JSON.parse(require('fs').readFileSync(process.argv[4], 'utf8')) : {});
