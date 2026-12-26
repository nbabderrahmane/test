'use strict';
// Balance of the weeks:  node tools/noss-noss/equilibre.js [games]
// Players at the local from the signature to week 14. Passive: orders for week 1, then only launches the week.
// Equipped: passive, buys the tables and the sign. Attentive: serves the machine, equips, learns, tunes the
// price and takes the choice announced as the most profitable.
const { E } = require('./robot');
const { entry, median } = require('./local');

const copy = o => JSON.parse(JSON.stringify(o));
const can = (g, a) => E.isLegal(g, a);
const tryDo = (g, a) => can(g, a) && !!E.apply(g, a);
const price = v => E.SHOP.gear[v].price;

function weekOne(g, mode) {
  for (let n = 0; n < 200 && g.shop && !g.shop.wk; n++) {
    if (g.phase === 'morning') {
      if (g.ev) { E.apply(g, E.legal(g).find(a => a.type === 'choose')); continue; }
      tryDo(g, { type: 'reply', v: 'none' });
      if (mode === 'attentif') { tryDo(g, { type: 'guess', v: E.shopNeed(g) }); tryDo(g, { type: 'fill' }); }
      if (mode !== 'passif') for (const v of ['tables', 'sign']) { if (v === 'tables' && can(g, { type: 'tables', v: 'keep' })) E.apply(g, { type: 'tables', v: 'keep' }); else if (g.cash > price(v) + 300) tryDo(g, { type: 'gear', v }); }
      tryDo(g, { type: 'refill' }); E.apply(g, { type: 'open' });
    } else E.apply(g, { type: g.phase === 'run' ? 'finish' : g.phase === 'report' ? 'next' : 'continue' });
  }
}

function attentive(g) {
  tryDo(g, { type: 'fill' });
  if (g.wear >= 70) tryDo(g, { type: 'service' });
  for (const v of ['tables', 'sign', 'machine', 'fridge']) if (g.cash > price(v) + 600) tryDo(g, { type: 'gear', v });
  for (const r of Object.keys(E.RECIPES)) if (!g.shop.learned[r] && !(r === 'meskouta' && g.shop.id === 'soumaya')) {
    if (g.cash > E.WK.lesson + 1500) tryDo(g, { type: 'learn', r, how: 'zineb' }); else if (g.cash > 400) tryDo(g, { type: 'learn', r, how: 'try' });
  }
  // one notch at a time, as long as the announced week gains
  for (const by of [1, -1]) for (let k = 0; k < 2; k++) {
    const h = copy(g); E.menu(h).forEach(p => { h.price[p] += by; });
    if (E.menu(g).some(p => g.price[p] + by > E.maxPrice(g, p) || g.price[p] + by < 2)) break;
    if (E.runWeek(h, E.calm(h)).left > E.runWeek(copy(g), E.calm(g)).left + 30) E.menu(g).forEach(p => { g.price[p] += by; }); else break;
  }
  let best = { v: null, dh: 20 };
  for (const v of E.wkChoices(g).slice(1)) {
    if (!can(g, { type: 'pick', v }) || E.wkCost(v) > Math.max(0, g.cash - 600)) continue;
    const dh = E.wkDelta(g, v, E.calm(g));
    // what stays after the week: the equipment and the quiet mornings are read over the lot
    if (v === 'machine' || v === 'fridge2' || v === 'vitrine' || v === 'insulate') { if (g.cash > E.wkCost(v) + 3000) best = { v, dh: 1e9 }; } else if (dh > best.dh) best = { v, dh };
  }
  if (best.v) E.apply(g, { type: 'pick', v: best.v });
}

// one game: the weeks (served, need, left, till), the missed ones from 2 to 8, the street left behind
function game(i, id, mode, opts = {}) {
  const g = copy(entry(i % 20));
  if (i >= 20) g.seed += 1000 * (i / 20 | 0);
  if (g.ev) E.apply(g, E.legal(g).find(a => a.type === 'choose'));
  g.cash = opts.cash || 7400; g.acc.cash0 = g.cash; g.phase = 'morning';
  E.apply(g, { type: 'sign', v: id });
  const street = g.shop.street, weeks = [];
  weekOne(g, mode);
  if (g.shop) weeks.push(g.shop.hist[0]);
  for (let w = 2; w <= 14 && g.shop; w++) {
    if (mode === 'attentif') attentive(g);
    else if (mode === 'equipe' && g.wear >= 70) tryDo(g, { type: 'service' });
    if (mode === 'equipe') for (const v of ['tables', 'sign']) if (g.cash > price(v) + 300) tryDo(g, { type: 'gear', v });
    E.apply(g, { type: 'runweek' });
    const t = g.shop && g.shop.rep;
    if (!t) break;
    weeks.push([t.served, t.need, t.left, g.cash]);
    E.apply(g, { type: 'continue' }); if (g.phase === 'shopend') E.apply(g, { type: 'continue' });
  }
  const missed = weeks.slice(1, 8).filter(w => w[0] < w[1]).length + Math.max(0, 8 - Math.max(1, weeks.length));
  return { weeks, missed, street, cash: g.cash, out: !g.shop };
}

function measure(id, mode, games = 50, opts) {
  const rs = Array.from({ length: games }, (_, i) => game(i, id, mode, opts));
  const at = w => Math.round(median(rs.map(r => r.weeks[w - 1] ? r.weeks[w - 1][2] : 0)));
  const street = Math.round(median(rs.map(r => r.street)));
  let joins = 99;
  for (let w = 14; w >= 2 && at(w) >= street; w--) joins = w;
  return { missed: rs.reduce((t, r) => t + r.missed, 0) / games, cash: Math.round(median(rs.map(r => r.cash))), at, street, joins, out: rs.filter(r => r.out).length };
}
module.exports = { game, measure };

if (require.main === module) {
  const games = +process.argv[2] || 50;
  console.log('local        joueur    ratées 2-8  caisse fin  gain semaines 4 / 8 / 12 / 14   rue   rejoint  sortis');
  for (const id of Object.keys(E.SHOPS)) for (const mode of ['passif', 'equipe', 'attentif']) {
    const m = measure(id, mode, games);
    console.log(`${id.padEnd(12)} ${mode.padEnd(9)} ${m.missed.toFixed(2).padStart(6)}   ${String(m.cash).padStart(9)}    ${[4, 8, 12, 14].map(w => m.at(w)).join(' / ').padEnd(28)} ${String(m.street).padStart(5)}  ${String(m.joins).padStart(5)}  ${String(m.out).padStart(5)}`);
  }
}
