'use strict';
// Every choice of the weeks against the free one:  node tools/noss-noss/choix.js [games]
// Two situations, "full" (tables and sign, machine from week 9 measured apart) and "bare". For each: the gain
// announced on the screen (the ordinary luck) and the gain lived (the game's own luck), medians of the games.
const { E } = require('./robot');
const { entry, median } = require('./local');

const copy = o => JSON.parse(JSON.stringify(o));
const price = v => E.SHOP.gear[v].price;

// the morning of week w: nothing chosen before, a full till
function morning(i, id, w, gear) {
  const g = copy(entry(i % 20));
  if (i >= 20) g.seed += 1000 * (i / 20 | 0);
  if (g.ev) E.apply(g, E.legal(g).find(a => a.type === 'choose'));
  g.cash = 30000; g.acc.cash0 = 30000; g.phase = 'morning';
  E.apply(g, { type: 'sign', v: id });
  for (let n = 0; n < 500 && g.shop && !(g.shop.wk && E.wkNo(g) === w && g.phase === 'morning'); n++) {
    if (g.phase === 'morning') {
      if (g.shop.wk) { g.wear = 0; E.apply(g, { type: 'runweek' }); continue; }
      if (g.ev) { E.apply(g, E.legal(g).find(a => a.type === 'choose')); continue; }
      if (gear) for (const v of ['tables', 'sign']) if (g.cash > price(v) + 300 && E.isLegal(g, { type: 'gear', v })) E.apply(g, { type: 'gear', v });
      if (E.isLegal(g, { type: 'reply', v: 'none' })) E.apply(g, { type: 'reply', v: 'none' });
      E.apply(g, { type: 'refill' }); E.apply(g, { type: 'open' });
    } else E.apply(g, { type: g.phase === 'run' ? 'finish' : g.phase === 'report' ? 'next' : 'continue' });
  }
  g.wear = 0;
  // by week 11 both recipes are learnt: the client asks for something else
  if (w >= 11) for (const r of Object.keys(E.RECIPES)) { g.cash += E.WK.lesson; E.apply(g, { type: 'learn', r, how: 'zineb' }); }
  return g;
}
function choice(id, w, c, gear, games) {
  const said = [], lived = [];
  for (let i = 0; i < games; i++) {
    const g = morning(i, id, w, gear);
    if (!E.wkChoices(g).includes(c)) return null;
    said.push(E.wkDelta(g, c, E.calm(g))); lived.push(E.wkDelta(g, c));
  }
  return { said: Math.round(median(said)), lived: Math.round(median(lived)) };
}
const CHOICES = [[4, 'match'], [5, 'fight'], [6, 'board'], [7, 'group'], [7, 'table'], [8, 'cheap'], [9, 'machine'], [9, 'raise'], [10, 'bidons'], [11, 'formula'], [12, 'insulate'], [13, 'all'], [13, 'part'], [14, 'extra']];
module.exports = { choice, morning, CHOICES };

if (require.main === module) {
  const games = +process.argv[2] || 50;
  console.log('gain contre le choix gratuit, annoncé / constaté (DH de la semaine)');
  console.log('choix'.padEnd(14) + ['soumaya', 'pelvoux', 'californie'].map(x => (x + ' équipé').padEnd(20)).join('') + ['soumaya', 'pelvoux', 'californie'].map(x => (x + ' nu').padEnd(20)).join(''));
  for (const [w, c] of CHOICES) {
    const cells = [];
    for (const gear of [true, false]) for (const id of ['soumaya', 'pelvoux', 'californie']) {
      const r = choice(id, w, c, gear, games);
      cells.push((r ? `${r.said} / ${r.lived}` : '-').padEnd(20));
    }
    console.log(`s${w} ${c}`.padEnd(14) + cells.join(''));
  }
}
