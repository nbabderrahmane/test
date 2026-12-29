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
// ---- the month of Ramadan (lot 3a) -----------------------------------------------------------------
const cache = {};
// the café on the evening the chapter opens: after week 14, with tables and sign (or bare)
function atRamadan(i, id, gear = true, cash = 15000) {
  const key = [i, id, gear].join();
  if (!cache[key]) {
    const { morning } = require('./choix');
    const g = morning(i, id, 14, gear);
    g.shop.won = g.shop.won || 1;
    E.apply(g, { type: 'runweek' }); E.apply(g, { type: 'continue' }); E.apply(g, { type: 'continue' });
    cache[key] = JSON.stringify(g);
  }
  const g = JSON.parse(cache[key]);
  g.cash = cash; g.acc.cash0 = cash;
  return g;
}
const ASK = { prep: ['food', 'hours'], 1: ['food', 'qty', 'hours'], 2: ['tables', 'tea', 'hours'], 3: ['later', 'cake', 'hours'], 4: ['qty', 'hours'], after: ['after'] };
// takes, one decision at a time, what the forecast says is worth the most
function best(g) {
  const R = g.shop.ram, keys = ASK[R.step === 'week' ? R.turn : R.step] || [];
  for (const k of keys) {
    let top = null;
    for (const v of E.RAM_VALUES[k]) {
      if (!can(g, { type: 'ramset', k, v })) continue;
      const w = E.ramTry(g, E.calm(g), k, v).worth - (k === 'cake' && v === 'none' ? 0 : 0);
      if (!top || w > top.w) top = { v, w };
    }
    if (top) E.apply(g, { type: 'ramset', k, v: top.v });
  }
}
// plays the chapter to its end. 'passif': touches nothing. 'attentif': learns, and follows the forecasts
function playMonth(g, mode, seen) {
  if (!g.shop.ram) E.apply(g, { type: 'continue' });
  for (let n = 0; n < 60 && g.shop && g.shop.ram && g.shop.ram.step !== 'done'; n++) {
    const R = g.shop.ram, step = R.step;
    if (mode === 'attentif' && (step === 'prep' || step === 'week' || step === 'after')) {
      for (const r of Object.keys(E.FOOD)) tryDo(g, { type: 'ramlearn', r, how: 'zineb' });
      if (step === 'prep') tryDo(g, { type: 'ramset', k: 'save', v: 1 });
      best(g);
    }
    E.apply(g, { type: 'ramgo' });
    if (seen && (step === 'trial' || step === 'week' || step === 'after')) seen(g);
  }
  return g;
}
function monthOne(i, id, mode, cash, machine) {
  const g = atRamadan(i, id, mode === 'attentif', cash);
  if (g.phase !== 'ram') E.apply(g, { type: 'continue' });
  let missed = 0, left = 0;
  if (machine) { E.apply(g, { type: 'ramgo' }); tryDo(g, { type: 'ramgear' }); }
  playMonth(g, mode, h => { const t = h.shop.ram.rep; if (t.turn <= 4) left += t.left; if (t.turn >= 1 && t.turn <= 4 && (h.shop.hole > 0 || h.shop.late)) missed++; });
  return { left, normal: g.shop.ram.normal.left, missed };
}
function monthMeasure(id, mode, games = 50, cash = 15000) {
  const rs = Array.from({ length: games }, (_, i) => monthOne(i, id, mode, cash));
  return { pc: Math.round(median(rs.map(r => 100 * r.left / r.normal))), missed: median(rs.map(r => r.missed)), left: Math.round(median(rs.map(r => r.left))), normal: Math.round(median(rs.map(r => r.normal))) };
}
// what the big machine adds to the month of an attentive player who buys it before the first evening
function machineGain(id, games = 50) {
  return Math.round(median(Array.from({ length: games }, (_, i) => monthOne(i, id, 'attentif', 30000, true).left - monthOne(i, id, 'attentif', 30000, false).left)));
}
// every choice of the month against its neighbour, at the turn where it is offered
const PAIRS = [[1, 'hours', 'two', 'mid'], [3, 'hours', 'dawn', 'two'], [1, 'food', 'soup', 'none'], [1, 'food', 'sweet', 'none'], [1, 'food', 'both', 'none'], [1, 'qty', 'low', 'mid'], [1, 'qty', 'high', 'mid'],
  [2, 'tables', 'take', 'players'], [2, 'tea', 'pot', 'glass'], [3, 'later', 'later', 'keep'], [3, 'cake', 'big', 'small'], [3, 'cake', 'small', 'none'], ['after', 'after', 'am', 'pm']];
function atTurn(i, id, turn, k) {
  const g = atRamadan(i, id, true, 30000);
  if (g.phase !== 'ram') E.apply(g, { type: 'continue' });
  for (let n = 0; n < 40; n++) {
    const R = g.shop.ram;
    if (R.step === 'prep') { for (const r of Object.keys(E.FOOD)) E.apply(g, { type: 'ramlearn', r, how: 'zineb' }); if (k === 'qty') E.apply(g, { type: 'ramset', k: 'food', v: 'both' }); }
    if (turn === 'after' ? R.step === 'after' : R.step === 'week' && R.turn === turn) return g;
    E.apply(g, { type: 'ramgo' });
  }
  throw new Error('no turn ' + turn);
}
function choices(games = 50) {
  const rows = [];
  for (const id of Object.keys(E.SHOPS)) for (const [turn, k, a, b] of PAIRS) {
    const said = { [a]: [], [b]: [] }, lived = { [a]: [], [b]: [] }, delta = [];
    for (let i = 0; i < games; i++) {
      const g = atTurn(i, id, turn, k);
      for (const v of [a, b]) { said[v].push(E.ramTry(g, E.calm(g), k, v).worth); lived[v].push(E.ramTry(g, E.hashRng(g.seed), k, v).worth); }
      delta.push(said[a][i] - said[b][i]);
    }
    rows.push({ name: `t${turn} ${k} ${a}/${b}`, id, option: a, said: Math.round(median(said[a])), lived: Math.round(median(lived[a])), delta: Math.round(median(delta)) });
    rows.push({ id, turn, k, option: b, said: Math.round(median(said[b])), lived: Math.round(median(lived[b])) });
  }
  return rows;
}
module.exports = { game, measure, atRamadan, playMonth, monthOne, monthMeasure, machineGain, choices, PAIRS };

if (require.main === module) {
  const games = +process.argv[2] || 50;
  console.log('mois de Ramadan (caisse 15 000) : local, joueur, % d’un mois normal, semaines de loyer ratées, reste / mois normal');
  for (const id of Object.keys(E.SHOPS)) for (const mode of ['passif', 'attentif']) { const m = monthMeasure(id, mode, games); console.log(`${id.padEnd(12)} ${mode.padEnd(9)} ${String(m.pc).padStart(4)} %  ${m.missed}  ${m.left} / ${m.normal}`); }
  console.log('grande machine sur le mois : ' + Object.keys(E.SHOPS).map(id => id + ' ' + machineGain(id, games)).join(', ') + ' (prix ' + E.SHOP.gear.machine.price + ')');
  if (process.argv[3] === 'mois') process.exit(0);
  console.log('local        joueur    ratées 2-8  caisse fin  gain semaines 4 / 8 / 12 / 14   rue   rejoint  sortis');
  for (const id of Object.keys(E.SHOPS)) for (const mode of ['passif', 'equipe', 'attentif']) {
    const m = measure(id, mode, games);
    console.log(`${id.padEnd(12)} ${mode.padEnd(9)} ${m.missed.toFixed(2).padStart(6)}   ${String(m.cash).padStart(9)}    ${[4, 8, 12, 14].map(w => m.at(w)).join(' / ').padEnd(28)} ${String(m.street).padStart(5)}  ${String(m.joins).padStart(5)}  ${String(m.out).padStart(5)}`);
  }
}
