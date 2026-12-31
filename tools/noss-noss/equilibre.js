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
  return { weeks, missed, street, cash: g.cash, out: !g.shop, g };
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
function monthOne(i, id, mode, cash, machine, gear = mode === 'attentif') {
  const g = atRamadan(i, id, gear, cash);
  if (g.phase !== 'ram') E.apply(g, { type: 'continue' });
  let missed = 0, left = 0;
  if (machine) { E.apply(g, { type: 'ramgo' }); tryDo(g, { type: 'ramgear' }); }
  playMonth(g, mode, h => { const t = h.shop.ram.rep; if (t.turn >= 1 && t.turn <= 4) left += t.left; if (t.turn >= 1 && t.turn <= 4 && (h.shop.hole > 0 || h.shop.late)) missed++; });
  return { left, normal: g.shop.ram.normal.left, missed };
}
function monthMeasure(id, mode, games = 50, cash = 15000, gear) {
  const rs = Array.from({ length: games }, (_, i) => monthOne(i, id, mode, cash, false, gear === undefined ? mode === 'attentif' : gear));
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
// ---- working as two (lot 3b) -----------------------------------------------------------------------
const empCache = {};
// the café on the screen that opens the chapter: the month played by somebody who touches nothing
// the café the screen of "working as two" opens on, reached by playing: fourteen weeks then the month of Ramadan,
// as a player who equips and leaves the month alone ('equipe') or one who follows the forecasts ('attentif')
function atEmp(i, id, mode = 'equipe') {
  const key = [i, id, mode].join();
  if (!empCache[key]) {
    const { g } = game(i, id, mode);
    g.shop.won = g.shop.won || 1; g.shop.seen.party = 1;
    for (let n = 0; n < 6 && g.phase !== 'ram' && g.shop; n++) E.apply(g, { type: g.phase === 'morning' ? 'runweek' : 'continue' });
    empCache[key] = JSON.stringify(playMonth(g, mode === 'attentif' ? 'attentif' : 'passif'));
  }
  return JSON.parse(empCache[key]);
}
// the choices of one week, one after the other, keeping what the forecast says is worth the most
function empBest(g) {
  const s = g.shop, M_ = s.emp;
  for (const k of ['place', 'e2', 'e3', 'e4', 'e5', 'hours']) {
    let top = null;
    for (const v of E.EMP_VALUES[k]) {
      if (!can(g, { type: 'empset', k, v })) continue;
      const t = E.empTry(g, E.calm(g), k, v);
      let w = t.left;
      // an idea is paid once and serves every week after
      if (k === 'e3' && v === 'try') w += t.bought * 0.9;
      // a tired helper looks elsewhere: no second long week in a row below 3
      if (k === 'hours' && v !== 'same') { if (M_.ran && M_.mood <= 3) continue; w -= 30; }
      if (!top || w > top.w) top = { v, w };
    }
    if (top) E.apply(g, { type: 'empset', k, v: top.v });
  }
}
// plays the chapter. who: a candidate or 'alone'. mode 'attentif' follows the forecasts, 'passif' touches nothing
function playEmp(g, who, mode, seen, stop) {
  for (let n = 0; n < 80 && g.shop && g.shop.emp && g.shop.emp.step !== 'done'; n++) {
    const M_ = g.shop.emp, step = M_.step;
    if (stop && stop()) break;
    if (step === 'list') E.apply(g, { type: 'emptake', v: who });
    else if (step === 'keep') E.apply(g, { type: 'emptake', v: 'keep' });
    else if (step === 'gone') E.apply(g, { type: 'emptake', v: who === 'alone' || !can(g, { type: 'emptake', v: 'list' }) || M_.left[who] ? 'alone' : 'list' });
    else {
      if (step === 'week' && mode === 'attentif') empBest(g);
      E.apply(g, { type: 'empgo' });
      if (seen && step === 'week') seen(g);
    }
  }
  return g;
}
function empOne(i, id, who, mode, path) {
  const g = atEmp(i, id, path), weeks = [];
  playEmp(g, who, mode, h => weeks.push(h.shop.emp.rep));
  const M_ = g.shop.emp;
  return { weeks, won: M_.won, x: M_.base.x, mean: weeks.reduce((t, w) => t + w.left, 0) / weeks.length, two: M_.two.n ? M_.two.left / M_.two.n : 0, out: !g.shop };
}
function empMeasure(id, who, mode, games = 50, path = 'equipe') {
  const rs = Array.from({ length: games }, (_, i) => empOne(i, id, who, mode, path));
  return { won: rs.filter(r => r.won).length, at: median(rs.map(r => r.won || 99)), x: Math.round(median(rs.map(r => r.x))), mean: Math.round(median(rs.map(r => r.mean))), gain: Math.round(median(rs.map(r => r.mean - r.x))) };
}
// ---- the chain across the street (lot 3c) ----------------------------------------------------------
const chnCache = {};
// the café on the screen that opens the chapter, after ten weeks as two (or alone)
function atChn(i, id, who, cash = 15000) {
  const key = [i, id, who].join();
  if (!chnCache[key]) {
    const g = atEmp(i, id);
    playEmp(g, who, 'attentif', null, () => g.shop.emp.step === 'soon');
    E.apply(g, { type: 'empgo' });
    chnCache[key] = JSON.stringify(g);
  }
  const g = JSON.parse(chnCache[key]);
  g.cash = cash; g.acc.cash0 = cash;
  return g;
}
// the answer worth the most over the eight weeks, on the ordinary luck
function chnBestAnswer(g) {
  const worth = v => {
    const h = copy(g);
    for (let n = 0; n < 40 && h.shop.chn.step !== 'end'; n++) { if (h.shop.chn.step === 'week') chnBestEffort(h, v); E.apply(h, { type: 'chngo' }, E.calm(g)); }
    return h.shop.chn.weeks.slice(1).reduce((t, w) => t + w.left + 40 * w.n, 0);
  };
  return E.CHN_VALUES.answer.reduce((a, b) => worth(b) > worth(a) ? b : a);
}
function chnBestEffort(g, answer) {
  E.apply(g, { type: 'chnset', k: 'answer', v: answer });
  for (const k of ['offer', 'depth', 'effort', 'hike', 'copy', 'slate']) {
    if (k === 'offer' && g.shop.emp.mood > 2) continue;   // nothing to answer to a helper who is fine
    const open = E.CHN_VALUES[k].filter(v => v !== 'go' && E.isLegal(g, { type: 'chnset', k, v }));
    if (!open.length) continue;
    const w = v => { const t = E.chnSaid(g, k, v); return t.left + 40 * t.n; };
    E.apply(g, { type: 'chnset', k, v: open.reduce((a, b) => w(b) > w(a) ? b : a) });
  }
}
// mode: 'passif' touches nothing; 'attentif' follows the forecasts; an answer holds it; 'twice' changes it twice
function playChn(g, mode) {
  for (let n = 0; n < 40 && g.shop && g.shop.chn && g.shop.chn.step === 'open'; n++) E.apply(g, { type: 'chngo' });
  let held = E.CHN_VALUES.answer.includes(mode) ? mode : '';
  for (let n = 0; n < 40 && g.shop && g.shop.chn && g.shop.chn.step !== 'end'; n++) {
    const C = g.shop.chn;
    if (C.step === 'day' && mode !== 'passif' && C.day.i < 3) { E.apply(g, { type: 'chnserve', v: E.CHN_GUESTS[E.chnDayGuests(g)[C.day.i]] }); continue; }
    if (C.step === 'week' && mode !== 'passif') {
      if (!held) held = chnBestAnswer(g);
      const other = E.CHN_VALUES.answer.filter(v => v !== held)[0];
      chnBestEffort(g, mode === 'twice' && (C.week === 3 || C.week === 4) ? other : held);
    }
    E.apply(g, { type: 'chngo' });
  }
  return g;
}
function chnOne(i, id, who, mode) {
  const g = playChn(atChn(i, id, who), mode), C = g.shop.chn, s = E.chnSums(C), a = C.base.a;
  return { kept: 100 * C.weeks.reduce((t, w) => t + w.n, 0) / C.weeks.length / a, during: 100 * s.during.n / a, missed: s.missed, end: C.weeks[C.weeks.length - 1].n, a,
    left: C.weeks.slice(1).reduce((t, w) => t + w.left, 0) };
}
function chnMeasure(id, who, mode, games = 50) {
  const rs = Array.from({ length: games }, (_, i) => chnOne(i, id, who, mode)), m = k => Math.round(median(rs.map(r => r[k])));
  return { kept: m('kept'), during: m('during'), missed: m('missed'), end: m('end'), a: rs[0].a, left: m('left') };
}
// ---- your own share (lot 3d) ----------------------------------------------------------------------
const prtCache = {};
// the café on the screen that opens the chapter, after the chain played by somebody who follows the forecasts
function atPrt(i, id, who = 'imane', cash) {
  const key = [i, id, who].join();
  if (!prtCache[key]) {
    const g = playChn(atChn(i, id, who), 'attentif');
    for (let n = 0; n < 5 && g.phase === 'chn'; n++) E.apply(g, { type: 'chngo' });
    prtCache[key] = JSON.stringify(g);
  }
  const g = JSON.parse(prtCache[key]);
  if (cash !== undefined) { g.cash = cash; g.acc.cash0 = cash; }
  return g;
}
// one week of somebody who follows the forecasts: rest before fatigue shows, train early, and take the share that
// the café can bear that week (the high one only if even a poor week keeps the café's part)
function prtBest(g) {
  const P = g.shop.prt, set = (k, v) => can(g, { type: 'prtset', k, v }) && !!E.apply(g, { type: 'prtset', k, v });
  const range = (time, part) => { const t = E.prtRange(g, 'time', time); return [t.keep[0] + P.part - part, t.keep[1] + P.part - part]; };
  const mid = (time, part) => { const r = range(time, part); return (r[0] + r[1]) / 2; };
  set('raise', 'yes'); set('loan', 'keep');
  // the week and the next are known (busy or not); further on, ordinary weeks are assumed. Take the time choice
  // that leads to the most paid weeks, on the middle forecast
  const memo = {}, times = P.who ? ['counter', 'train', 'rest'] : ['counter', 'rest'], plan = (w, full, trained) => {
    if (w > E.PRT.weeks) return [0, 0];
    const key = [w, full, trained].join();
    if (memo[key]) return memo[key];
    let best = null;
    for (const time of times) {
      if (time === 'train' && trained >= E.PRT.trainMax) continue;
      const c = copy(g), q = c.shop.prt; q.week = w <= P.week + 1 ? w : w === 4 ? 4 : 2; q.full = full; q.trained = trained;
      const t = E.prtCalc(c, () => 0.5, { part: P.parts[1], time, raise: P.raise, loan: P.loan });
      const next = plan(w + 1, time === 'rest' ? 0 : full + 1, time === 'train' ? trained + 1 : trained);
      // the trial week counts for nothing; a week is surer when even the poorest forecast pays it
      const poor = E.prtCalc(c, () => 0, { part: P.parts[1], time, raise: P.raise, loan: P.loan }), dry = w === 1;
      const paid = (t.keep - P.parts[1] >= P.cafe ? 0.5 : 0) + (poor.keep - P.parts[1] >= P.cafe ? 0.5 : 0);
      const v = [next[0] + (dry ? 0 : paid), next[1] + (dry ? 0 : t.keep), time];
      if (!best || v[0] > best[0] || v[0] === best[0] && v[1] > best[1]) best = v;
    }
    return memo[key] = best;
  };
  const time = plan(P.week, P.full, P.trained)[2];
  set('time', time);
  set('part', range(time, P.parts[2])[0] >= P.cafe ? P.parts[2] : mid(time, P.parts[1]) >= P.cafe ? P.parts[1] : P.parts[0]);
}
// mode 'passif' takes the high share and looks at nothing, 'milieu' the middle one; 'attentif' follows the
// forecasts; 'train' and 'counter' hold one use of the time, with the middle share
function playPrt(g, mode, stop) {
  for (let n = 0; n < 60 && g.shop && g.shop.prt && g.shop.prt.step !== 'end'; n++) {
    const P = g.shop.prt, set = (k, v) => can(g, { type: 'prtset', k, v }) && E.apply(g, { type: 'prtset', k, v });
    if (stop && stop()) break;
    if (P.step === 'week') {
      if (mode === 'passif') set('part', P.parts[2]);
      else if (mode === 'milieu') set('part', P.parts[1]);
      else if (mode === 'attentif') prtBest(g);
      else { set('part', P.parts[1]); set('time', mode === 'train' && P.who && P.trained < 3 ? 'train' : 'counter'); set('raise', 'yes'); set('loan', 'keep'); }
    }
    E.apply(g, { type: 'prtgo' });
  }
  return g;
}
function prtOne(i, id, who, mode, cash) {
  const g = atPrt(i, id, who, cash), weeks = [];
  playPrt(g, mode, () => { const P = g.shop.prt; if (P.step === 'rep' && P.rep.week > weeks.length) weeks.push(P.rep); return false; });
  const P = g.shop.prt;
  return { paid: P.paid, under: weeks.filter(w => w.under).length, total: P.total, till: g.cash, floor: E.prtFloor(g), margin: weeks.map(w => w.sales - w.goods), rest: P.past.reduce((a, b) => a + b, 0) / P.past.length };
}
function prtMeasure(id, who, mode, games = 20, cash) {
  const rs = Array.from({ length: games }, (_, i) => prtOne(i, id, who, mode, cash)), m = k => Math.round(median(rs.map(r => r[k])));
  return { paid: m('paid'), under: m('under'), total: m('total'), till: m('till'), floor: m('floor'), rest: m('rest'),
    two: Math.round(median(rs.map(r => r.margin[0] + r.margin[1]))), eight: Math.round(median(rs.map(r => r.margin.reduce((a, b) => a + b, 0)))) };
}
// ---- the bank loan (lot 4a) ------------------------------------------------------------------------
const bnkCache = {};
// the café on the screen that opens the chapter, after "your share" followed by the forecasts
function atBnk(i, id, who = 'imane', cash) {
  const key = [i, id, who].join();
  if (!bnkCache[key]) {
    const g = playPrt(atPrt(i, id, who), 'attentif');
    for (let n = 0; n < 5 && g.phase === 'prt'; n++) E.apply(g, { type: 'prtgo' });
    bnkCache[key] = JSON.stringify(g);
  }
  const g = JSON.parse(bnkCache[key]);
  if (cash !== undefined) { g.cash = cash; g.acc.cash0 = cash; }
  return g;
}
// signs the offer from the opening screen
function signBnk(g, offer) {
  for (let n = 0; n < 5 && g.shop.bnk.step !== 'offers'; n++) E.apply(g, { type: 'bnkgo' });
  E.apply(g, { type: 'bnkset', k: 'offer', v: offer }); E.apply(g, { type: 'bnkgo' }); E.apply(g, { type: 'bnksign' });
  return g;
}
const margin = t => t.sales - t.goods;
// one week of somebody who follows the forecasts: the best seats, money only where the till stays safe
function bnkBest(g) {
  const P = g.shop.bnk, set = (k, v) => can(g, { type: 'bnkset', k, v }) && !!E.apply(g, { type: 'bnkset', k, v }), worst = () => 0, mid = () => 0.5;
  const at = (k, v, rng = mid) => E.bnkCalc(g, rng, Object.assign({ seat: P.seat, cash: P.cash, fix: P.fix, ext: P.ext }, k ? { [k]: v } : {}));
  set('seat', (P.open ? E.BNK_VALUES.seat : ['terr', 'take']).reduce((a, b) => margin(at('seat', b)) > margin(at('seat', a)) ? b : a));
  if (P.week === 5) {
    // what each answer to the machine costs, over the weeks left
    const F = E.BNK.fix, m = margin(at('fix', 'new')), id = g.shop.id, left = E.BNK.weeks - 5;
    const cost = { repair: F.repair + 0.03 * m + F.relapse * (1 - F.weak) * m * left, new: F.fresh - (F.boost[id] - 1) * m * left, later: (1 - F.broken) * m * (left + 1) };
    set('fix', Object.keys(cost).filter(v => can(g, { type: 'bnkset', k: 'fix', v })).sort((a, b) => cost[a] - cost[b])[0]);
  }
  // the share waits while a poor week could not pay the next sum
  // the goal asks for six weeks with a share: the smallest one, whenever the next sum stays safe
  if (g.shop.prt && g.shop.prt.step === 'done') { const min = g.shop.prt.parts[0]; g.shop.prt.part = 0; if (E.bnkRange(g).till[0] >= min + Math.min(P.e, P.left) / 2) g.shop.prt.part = min; }
  if (P.week === 7 && can(g, { type: 'bnkset', k: 'ext', v: 'no' })) set('ext', g.cash + E.bnkRange(g, 'ext', 'no').till[0] * 0 >= 0 && E.bnkRange(g, 'ext', 'no').till[0] >= E.bnkFloor(g) ? 'no' : 'yes');
  set('cash', 'keep');
  const safe = E.bnkRange(g).till[0], floor = E.bnkFloor(g);
  const gain = margin(at('cash', 'spend')) - margin(at('cash', 'keep'));
  if (gain > E.BNK.spend.dh * 1.15 && E.bnkRange(g, 'cash', 'spend').till[0] >= floor) set('cash', 'spend');
  // ahead: only with a till that stands well above the floor afterwards
  else if (P.offer !== 'wait' && safe - P.e >= floor + 3 * P.e) set('cash', 'ahead');
}
// mode 'passif' touches nothing (the seats by default, the machine left alone, the calendar unchanged)
function playBnk(g, mode, seen) {
  for (let n = 0; n < 80 && g.shop && g.shop.bnk && g.shop.bnk.step !== 'end'; n++) {
    const P = g.shop.bnk;
    if (P.step === 'week') {
      if (mode === 'attentif') bnkBest(g);
      else { if (P.week === 5) E.apply(g, { type: 'bnkset', k: 'fix', v: 'later' }); if (P.week === 7) E.apply(g, { type: 'bnkset', k: 'ext', v: 'no' }); }
    }
    E.apply(g, { type: 'bnkgo' });
    if (seen && g.shop.bnk.step === 'rep') seen(g);
  }
  return g;
}
function bnkOne(i, id, who, offer, mode, cash) {
  const g = signBnk(atBnk(i, id, who, cash), offer);
  playBnk(g, mode);
  const P = g.shop.bnk;
  // what the player is worth at the end: the money, your own jar included, less what is still owed to the bank and to the family
  return { net: g.cash + g.shop.jar + g.shop.prt.total - P.left - E.owed(g, 'khalti'), misses: P.misses, under: P.under, best: P.best, open: P.open ? 1 : 0, paid: P.paidTotal, left: P.left, till: g.cash, total: P.total };
}
function bnkMeasure(id, who, offer, mode, games = 20, cash) {
  const rs = Array.from({ length: games }, (_, i) => bnkOne(i, id, who, offer, mode, cash)), m = k => Math.round(median(rs.map(r => r[k])));
  return { net: m('net'), misses: m('misses'), under: m('under'), best: m('best'), open: m('open'), paid: m('paid'), till: m('till'), anyMiss: rs.filter(r => r.misses).length, anyUnder: rs.filter(r => r.under).length };
}
module.exports = { prtBest, atBnk, signBnk, playBnk, bnkBest, bnkMeasure, atPrt, playPrt, prtMeasure, atChn, playChn, chnMeasure, game, measure, atRamadan, playMonth, monthOne, monthMeasure, machineGain, choices, PAIRS, atEmp, playEmp, empOne, empMeasure };

if (require.main === module) {
  const games = +process.argv[2] || 50;
  console.log('mois de Ramadan (caisse 15 000) : local, joueur, % d’un mois normal, semaines de loyer ratées, reste / mois normal');
  for (const id of Object.keys(E.SHOPS)) for (const mode of ['passif', 'attentif']) { const m = monthMeasure(id, mode, games); console.log(`${id.padEnd(12)} ${mode.padEnd(9)} ${String(m.pc).padStart(4)} %  ${m.missed}  ${m.left} / ${m.normal}`); }
  console.log('grande machine sur le mois : ' + Object.keys(E.SHOPS).map(id => id + ' ' + machineGain(id, games)).join(', ') + ' (prix ' + E.SHOP.gear.machine.price + ')');
  if (process.argv[3] === 'mois') process.exit(0);
  console.log('travailler à deux : local, embauche, joueur, parties au but, semaine du but (médiane), reste moyen - seul');
  for (const id of Object.keys(E.SHOPS)) for (const who of ['alone', 'imane', 'hamza', 'driss']) for (const mode of who === 'alone' ? ['attentif'] : ['passif', 'attentif']) {
    const m = empMeasure(id, who, mode, games);
    console.log(`${id.padEnd(12)} ${who.padEnd(6)} ${mode.padEnd(9)} ${String(m.won).padStart(3)}/${games}  ${String(m.at).padStart(3)}  ${String(m.gain).padStart(6)}  (seul ${m.x})`);
  }
  if (process.argv[3] === 'deux') process.exit(0);
  console.log('la chaîne en face : local, à deux ou seul, joueur, clients gardés % (promo), semaines ratées, dernière / avant, reste C2-C8');
  for (const id of Object.keys(E.SHOPS)) for (const who of ['imane', 'alone']) for (const mode of ['passif', 'attentif']) {
    const m = chnMeasure(id, who, mode, games);
    console.log(`${id.padEnd(12)} ${who.padEnd(6)} ${mode.padEnd(9)} ${String(m.kept).padStart(4)} % (${m.during})  ${m.missed}  ${m.end} / ${m.a}  ${m.left}`);
  }
  for (const id of Object.keys(E.SHOPS)) console.log(`${id.padEnd(12)} ` + ['price', 'quality', 'loyal', 'twice'].map(v => { const m = chnMeasure(id, 'imane', v, games); return `${v} ${m.left} (${m.kept} %)`; }).join('  '));
  if (process.argv[3] === 'chaine') process.exit(0);
  console.log('ta part à toi : local, à deux ou seul, joueur, semaines payées, sous le seuil, versé, caisse / seuil, reste moyen, marge sur 2 / 8 semaines');
  for (const id of Object.keys(E.SHOPS)) for (const who of ['imane', 'alone']) for (const mode of who === 'alone' ? ['passif', 'attentif'] : ['passif', 'attentif', 'counter', 'train']) {
    const m = prtMeasure(id, who, mode, Math.min(games, 20));
    console.log(`${id.padEnd(12)} ${who.padEnd(6)} ${mode.padEnd(9)} ${m.paid}  ${m.under}  ${m.total}  ${m.till} / ${m.floor}  ${m.rest}  ${m.two} / ${m.eight}`);
  }
  if (process.argv[3] === 'part') process.exit(0);
  console.log('le crédit : local, à deux ou seul, offre, joueur, avoir net, échéances manquées, semaines sous le seuil, meilleure série, salle ouverte, caisse');
  for (const id of Object.keys(E.SHOPS)) for (const who of ['imane', 'alone']) for (const offer of E.BNK_VALUES.offer) for (const mode of ['passif', 'attentif']) {
    const m = bnkMeasure(id, who, offer, mode, Math.min(games, 20));
    console.log(`${id.padEnd(12)} ${who.padEnd(6)} ${offer.padEnd(6)} ${mode.padEnd(9)} ${m.net}  ${m.misses} (${m.anyMiss})  ${m.under} (${m.anyUnder})  ${m.best}  ${m.open}  ${m.till}`);
  }
  if (process.argv[3] === 'credit') process.exit(0);
  console.log('local        joueur    ratées 2-8  caisse fin  gain semaines 4 / 8 / 12 / 14   rue   rejoint  sortis');
  for (const id of Object.keys(E.SHOPS)) for (const mode of ['passif', 'equipe', 'attentif']) {
    const m = measure(id, mode, games);
    console.log(`${id.padEnd(12)} ${mode.padEnd(9)} ${m.missed.toFixed(2).padStart(6)}   ${String(m.cash).padStart(9)}    ${[4, 8, 12, 14].map(w => m.at(w)).join(' / ').padEnd(28)} ${String(m.street).padStart(5)}  ${String(m.joins).padStart(5)}  ${String(m.out).padStart(5)}`);
  }
}
