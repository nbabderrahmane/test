'use strict';
// How long does the game last?   node tools/noss-noss/duree.js
// The robot and the simple player (never a price, never a move) play 20 seeds until "ready for a local",
// then sign for rue Pelvoux and play the local to the end of the lot: seven days, then by the week up to the
// screen "Ta porte est payée" (stage 3).
// Decision: a morning choice other than opening the day, once a day per target. Sheet: once a day per sheet.
// The messages of a week and the notebook are opened like a first player does. Stage 3 is shown by phase: the
// first week (by the day), then the weeks 2 to 14, then the month of Ramadan (lot 3a): the preparation, the two
// evenings watched and six turns (the first evening, four weeks, the day after).
// Hollow day: no new rule or explanation, no event, rival, round, notice or stage, and no decision never
// taken before in that game (weekly and small goals are not counted as news).
// The beginner profile (same games as the robot) watches every day to the end and reads everything, taking
// 1.5 times as long over every text, report and sheet.
// Working as two (lot 3b): Imane hired at rue Pelvoux, ten weeks played by the robot who follows the forecasts.
// Minutes (robot): every report read (10 s), 6 s a sheet, half of the days watched (32 s), half skipped (4 s).
// A week is a turn: typical day (10 s), report (10 s) and its sheets.
// The beginner reads at 200 words a minute everything never shown before (figures aside), taken from the real
// screens: the reading is the time of a screen or a sheet, never counted a second time on top of it. A sheet with
// nothing new is not opened again. On top: the days watched whole (32 s), 4 s a decision, 2 s to open and close
// a sheet, 3 s a day or a week to press the button, the visits of the lease.
// "En diagonale": the same, without the messages folded under "+ N messages" (neither read nor opened).
const fs = require('node:fs');
const { chromium } = require('playwright');
const { E, start, act } = require('./robot');
const { playEmp, playChn, playPrt, bnkBest } = require('./equilibre');
const two_ = require('./two');
const { FILE } = require('./engine');

const SEEDS = 20, MAX_DAYS = 200;
const SECONDS = { watched: 32, skipped: 4, sheet: 6, report: 10, visits: 240, week: 20 };   // visits and signature: lot-2.md (the scenes of the weeks are read on their screens)
const WPM = 180, TAP = 4, FAST = 200, OPEN = 2, PRESS = 3;   // reading speed; seconds to choose on a screen of the opening
const PAGE = { ramacc: 'ramacc', stock: 'stock', price: 'price', place: 'place', gear: 'gear', pub: 'pub', repay: 'repay', ask: 'ask', rival: 'rival', week: 'week', fall: 'fall', jar: 'shopjar', wk: 'wk', wknotes: 'wknotes', book: 'wkbook', learn: 'learn', card: 'card', acc: 'acc' };
// for this tool only: draws any engine state in the real page and reads its texts
const HOOK = `window.__peek = function (game, kind) {
  closeSheet(); G = game; screen = game.phase; render();
  if (kind === 'r:notes' && !document.getElementById('ramnote')) return { all: [], news: [], seen: [] };   // a screen without messages has no sheet of them
  if (kind) { closeSheet(); moveTo = null; detail = false; from = 'mouad'; if (kind === 'stock') pickSize(1); if (kind === 'gear' && G.shop) kind = 'shopgear'; sheet(kind); }
  var box = document.getElementById(kind ? 'sheet' : 'app'), walk = document.createTreeWalker(box, NodeFilter.SHOW_TEXT), all = [], news = [], seen = [], n;
  while ((n = walk.nextNode())) {
    var t = n.textContent.trim(), el = n.parentElement;
    if (!t || el.closest('.sr, script, style' + (kind ? '' : ', #sheet'))) continue;
    all.push(t);
    if (!el.closest('[hidden]:not(#sheet)')) seen.push(t);
    if (el.closest('#note, #loss, .msg, .rule, #away, #start, .card.warn')) news.push(t);
  }
  return { all: all, news: news, seen: seen };
};
`;
const SHEET = { buy: 'stock', refill: 'stock', price: 'price', gamme: 'price', move: 'place', service: 'gear', ad: 'pub', repay: 'repay', ask: 'ask', choose: 'event', reply: 'rival', week: 'week', yassine: 'fall', sellsemi: 'fall', remount: 'morning', sign: 'visit', guess: 'guess', gear: 'gear', tables: 'gear', fill: 'jar', pick: 'wk', qty: 'card', card: 'card' };
const ended = g => g.phase === 'shopend' || !!(g.shop && g.shop.ended);

let taken = [], shots = [];
const apply = E.apply;
E.apply = (g, a, rng) => {
  const before = JSON.stringify(g), ev = g.ev, out = apply(g, a, rng);
  if (SHEET[a.type] && PAGE[SHEET[a.type]]) shots.push([before, PAGE[SHEET[a.type]]]);
  if (g.phase === 'report' && JSON.parse(before).phase !== 'report') shots.push([JSON.stringify(g), null]);
  if (a.type === 'runweek' && g.phase === 'weekrep') shots.push([JSON.stringify(g), null], [JSON.stringify(g), 'acc']);
  if (a.type === 'learn') shots.push([before, 'learn']);
  if (SHEET[a.type] || a.type === 'upgrade' || a.type === 'skip' || a.type === 'learn') {
    if (JSON.stringify(g) !== before) taken.push({
      key: a.type + ':' + (a.p || a.id || a.district || (a.type === 'choose' ? ev : a.type === 'ad' || a.type === 'reply' ? a.v : a.who || '')),
      sheet: a.type === 'upgrade' ? (a.id === 'sign' || a.id === 'parasol' ? 'pub' : 'gear') : SHEET[a.type] || 'morning'
    });
  }
  return out;
};

const news = g => !!(g.ev || g.notice || g.stageUp || Object.values(g.open).includes(g.day) || Object.values(g.told).includes(g.day) ||
  (g.rival && g.rival.from >= g.day) || (g.round && g.round.from >= g.day));

// the month of Ramadan, played by a player who learns both dishes, puts a week aside and follows the forecasts.
// Each decision opens its sheet; every screen is kept to be read
const RAM_ASK = { prep: ['food', 'hours', 'save'], 1: ['hours', 'qty'], 2: ['tables', 'tea'], 3: ['later', 'cake'], 4: ['hours', 'qty'], after: ['after'] };
function ramadan(g) {
  const s = { days: 8, weeks: 6, decisions: 0, sheets: 0, hollow: 0, words: 0, hollowNew: 0 }, shots = [];
  const see = kind => shots.push([JSON.stringify(g), kind || null]);
  if (g.phase === 'shopend') { see(); E.apply(g, { type: 'continue' }); }
  for (let n = 0; n < 60 && g.shop.ram && g.shop.ram.step !== 'done'; n++) {
    const R = g.shop.ram, step = R.step, keys = RAM_ASK[step === 'week' ? R.turn : step] || [];
    see();
    for (const k of keys) {
      s.decisions++;
      if (k !== 'after') { see('r:' + k); s.sheets++; }
      if (k === 'food') for (const [r, how] of [['harira', 'try'], ['chebakia', 'zineb']]) if (E.isLegal(g, { type: 'ramlearn', r, how })) { E.apply(g, { type: 'ramlearn', r, how }); see('r:food'); }
      const legal = E.RAM_VALUES[k].filter(v => E.isLegal(g, { type: 'ramset', k, v }));
      const worth = v => k === 'save' ? -Math.abs(v - 1) : E.ramTry(g, E.calm(g), k, v).worth;
      if (legal.length) E.apply(g, { type: 'ramset', k, v: legal.reduce((a, b) => worth(b) > worth(a) ? b : a) });
    }
    if (step === 'rep') { see('ramacc'); s.sheets++; }
    E.apply(g, { type: 'ramgo' });
  }
  return { s, shots };
}

// working as two: every screen read, the sheets of the candidates, of each decision and of the account opened
function together(g) {
  const s = { days: 0, weeks: 0, decisions: 0, sheets: 0, hollow: 0, words: 0, hollowNew: 0 }, shots = [];
  const see = kind => shots.push([JSON.stringify(g), kind || null]);
  for (let n = 0; n < 60 && g.shop && g.shop.emp && g.shop.emp.step !== 'done'; n++) {
    const M = g.shop.emp, step = M.step;
    see();
    if (step === 'list') {
      for (const w of ['imane', 'hamza', 'driss']) { see('e:who:' + w); s.sheets++; }
      s.decisions++; E.apply(g, { type: 'emptake', v: 'imane' });
    } else if (step === 'keep') { s.decisions++; E.apply(g, { type: 'emptake', v: 'keep' }); }
    else if (step === 'gone') E.apply(g, { type: 'emptake', v: 'list' });
    else {
      if (step === 'week') {
        s.days++; s.weeks++; see('r:notes');
        for (const k of ['place', 'hours', 'e' + M.week]) if (E.EMP_VALUES[k] && (k[0] !== 'e' || (M.week >= 2 && M.week <= 5))) { see('e:d:' + k); s.sheets++; s.decisions++; }
      }
      if (step === 'rep') { see('e:acc'); see('r:notes'); s.sheets += 2; }
      const before = M.step, week = M.week;
      playOne(g);
      if (g.shop && g.shop.emp.step === before && g.shop.emp.week === week) break;
    }
  }
  return { s, shots };
}
// one week of the chapter as the robot plays it: its choices, then the button
function playOne(g) {
  let n = 0;
  playEmp(g, 'imane', 'attentif', null, () => ++n > 1);
}

// the chain across the street: every screen read, the sheet of each decision and of the account opened
function chain(g) {
  const s = { days: 0, weeks: 0, decisions: 0, sheets: 0, hollow: 0, words: 0, hollowNew: 0 }, shots = [];
  const see = kind => shots.push([JSON.stringify(g), kind || null]);
  for (let n = 0; n < 60 && g.shop && g.shop.chn && g.shop.chn.step !== 'done'; n++) {
    const C = g.shop.chn, step = C.step;
    see();
    if (step === 'day') {
      s.days++; s.weeks++;
      for (let i = 0; i < 3; i++) { E.apply(g, { type: 'chnserve', v: E.CHN_GUESTS[E.chnDayGuests(g)[i]] }); s.decisions++; see(); }
    }
    if (step === 'week') {
      s.days++; s.weeks++; see('r:notes');
      for (const k of ['answer', 'effort'].concat(C.week === 3 && C.who ? 'offer' : [], C.answer ? 'depth' : []).concat(C.week >= 6 ? 'hike' : [], C.week === 7 && C.answer ? 'copy' : [], C.week === 8 ? 'slate' : [])) { if (k === 'depth') E.apply(g, { type: 'chnset', k: 'answer', v: C.answer || 'price' }); see('c:d:' + k); s.sheets++; s.decisions++; }
    }
    if (step === 'rep') { see('c:acc'); see('r:notes'); s.sheets += 2; }
    const week = C.week;
    if (step === 'week' || step === 'rep') playChnOne(g); else E.apply(g, { type: 'chngo' });
    if (g.shop && g.shop.chn && g.shop.chn.step === step && g.shop.chn.week === week) break;
  }
  return { s, shots };
}
// your own share: every screen read, the sheet of each decision and of the account opened
function ownShare(g) {
  const s = { days: 0, weeks: 0, decisions: 0, sheets: 0, hollow: 0, words: 0, hollowNew: 0 }, shots = [];
  const see = kind => shots.push([JSON.stringify(g), kind || null]);
  for (let n = 0; n < 60 && g.shop && g.shop.prt && g.shop.prt.step !== 'done'; n++) {
    const P = g.shop.prt, step = P.step, week = P.week;
    see();
    if (step === 'week') {
      s.days++; s.weeks++; see('r:notes');
      for (const k of ['part', 'time'].concat(P.week === 2 && P.who ? 'raise' : [], P.week === 6 && E.prtLoanLeft(g) ? 'loan' : [])) { see('p:d:' + k); s.sheets++; s.decisions++; }
    }
    if (step === 'rep') { see('p:acc'); see('r:notes'); s.sheets += 2; }
    if (step === 'week' || step === 'rep') { let k = 0; playPrt(g, 'attentif', () => ++k > 1); } else E.apply(g, { type: 'prtgo' });
    if (g.shop && g.shop.prt && g.shop.prt.step === step && g.shop.prt.week === week) break;
  }
  return { s, shots };
}
// the loan of the bank, with the small weekly sum: every screen read, the three offers, the sheet of each decision and of the account
function bank(g) {
  const s = { days: 0, weeks: 0, decisions: 0, sheets: 0, hollow: 0, words: 0, hollowNew: 0 }, shots = [];
  const see = kind => shots.push([JSON.stringify(g), kind || null]);
  for (let n = 0; n < 80 && g.phase === 'bnk' && g.shop.bnk.step !== 'done'; n++) {
    const P = g.shop.bnk, step = P.step, week = P.week;
    see();
    if (step === 'offers') { s.decisions++; E.apply(g, { type: 'bnkset', k: 'offer', v: 'small' }); see(); }
    if (step === 'week') {
      s.days++; s.weeks++; see('r:notes');
      for (const k of (week === 5 ? ['fix'] : []).concat(week === 7 && E.isLegal(g, { type: 'bnkset', k: 'ext', v: 'no' }) ? ['ext'] : [], ['seat'], ['cash'])) { see('b:d:' + k); s.sheets++; s.decisions++; }
      bnkBest(g);
    }
    if (step === 'rep') { see('b:acc'); see('r:notes'); s.sheets += 2; }
    E.apply(g, { type: step === 'dry' ? 'bnksign' : 'bnkgo' });
  }
  return { s, shots };
}
// the second café: every screen read, the three places, the sheet of each decision
function second(g) {
  const s = { days: 0, weeks: 0, decisions: 0, sheets: 0, hollow: 0, words: 0, hollowNew: 0 }, shots = [];
  const see = kind => shots.push([JSON.stringify(g), kind || null]);
  for (let n = 0; n < 60 && g.phase === 'two' && g.shop.two.step !== 'done'; n++) {
    const P = g.shop.two, step = P.step, week = P.week;
    see();
    if (step === 'spots') { s.decisions++; E.apply(g, { type: 'twoset', k: 'spot', v: two_.pickSpot(g) }); see(); }
    if (step === 'week') {
      s.days++; s.weeks++; see('r:notes');
      for (const k of ['here', 'mgr'].concat(week === 3 ? ['rule'] : [], week === 5 ? ['stock'] : [], week === 6 && P.gone0 ? ['d6'] : [], week === 7 ? ['d7'] : [], week === 8 ? ['d8'] : [], E.twoOfferOpen(g) ? ['offer'] : [])) { see('t:d:' + k); s.sheets++; s.decisions++; }
      if (week >= 2) { see('t:d:ord'); s.sheets++; s.decisions += 2; }
      two_.weekOf(g, 'attentif');
    }
    if (step === 'rep') { see('r:notes'); s.sheets++; }
    E.apply(g, { type: step === 'dry' ? 'twosign' : 'twogo' });
    if (g.shop && g.shop.two.step === step && g.shop.two.week === week) break;
  }
  return { s, shots };
}
// the robot picks what the forecasts say, then presses the button
function playChnOne(g) {
  const C = g.shop.chn;
  if (C.step === 'week') {
    for (const k of ['offer', 'answer', 'depth', 'effort', 'hike', 'copy', 'slate']) {
      let top = null;
      for (const v of E.CHN_VALUES[k]) {
        if (v === 'go' || (k === 'offer' && g.shop.emp.mood > 2)) continue;
        if (!E.isLegal(g, { type: 'chnset', k, v }) || (k === 'answer' && C.held && v !== C.held)) continue;
        const t = E.chnSaid(g, k, v), w = t.left + 40 * t.n;
        if (!top || w > top.w) top = { v, w };
      }
      if (top) E.apply(g, { type: 'chnset', k, v: top.v });
    }
  }
  E.apply(g, { type: 'chngo' });
}

// one game: the figures of each stage
function run(seed, opts) {
  const g = start(seed, seed % 2 ? 'car' : 'cart');
  const stages = [1, 2, 3, 4].map(() => ({ days: 0, weeks: 0, decisions: 0, sheets: 0, hollow: 0, words: 0, hollowNew: 0 })), known = new Set();
  let day = null;
  const days = [];
  const close = () => {
    if (!day) return;
    const s = stages[day.stage - 1], keys = new Set(day.taken.map(t => t.key));
    const fresh = [...keys].filter(k => !known.has(k));
    fresh.forEach(k => known.add(k));
    s.days++; s.weeks += day.week ? 1 : 0; s.decisions += keys.size; s.sheets += new Set(day.taken.map(t => t.sheet).filter(x => x !== 'morning')).size;
    if (!day.news && !fresh.length) s.hollow++;
    days.push({ stage: day.stage - 1, shots: day.shots, fresh: fresh.length, ev: day.ev });
    day = null;
  };
  for (let n = 0; n < 20000 && !ended(g) && g.day <= MAX_DAYS; n++) {
    const morning = !day && g.phase === 'morning';
    if (morning) day = { week: !!(g.shop && g.shop.wk), shots: [[JSON.stringify(g), null]].concat(g.shop && g.shop.wk ? [[JSON.stringify(g), 'wknotes'], [JSON.stringify(g), 'wkbook']] : []), ev: g.ev || '',
      stage: g.shop && g.shop.wk ? 4 : g.shop || g.stage >= 3 ? 3 : g.stage, news: news(g) || !!(g.shop && [1, 2, 4, 5, 6, 7].includes(g.shop.n)), taken: [] };
    taken = []; shots = [];
    act(g, opts);
    if (day) { day.taken.push(...taken); day.shots.push(...shots); if (g.ev) { day.news = true; day.ev = g.ev; } }
    if (day && (g.phase === 'report' || g.phase === 'weekrep')) close();
  }
  close();
  const done = ended(g);
  if (done && g.shop) {
    const month = ramadan(g);
    stages.push(month.s); days.push({ stage: 4, shots: month.shots, fresh: 1, ev: '' });
    const two = together(g);
    stages.push(two.s); days.push({ stage: 5, shots: two.shots, fresh: 1, ev: '' });
    const chn = chain(g);
    stages.push(chn.s); days.push({ stage: 6, shots: chn.shots, fresh: 1, ev: '' });
    const own = ownShare(g);
    stages.push(own.s); days.push({ stage: 7, shots: own.shots, fresh: 1, ev: '' });
    const loan = bank(g);
    stages.push(loan.s); days.push({ stage: 8, shots: loan.shots, fresh: 1, ev: '' });
    const cafe2 = second(g);
    stages.push(cafe2.s); days.push({ stage: 9, shots: cafe2.shots, fresh: 1, ev: '' });
  }
  return { stages, days, done };
}

const count = text => (text.match(/[A-Za-zÀ-ÿ’'-]{2,}/g) || []).length;
const shape = text => text.replace(/\d+([ ,\u00a0]\d+)*/g, '#');
let failed = 0;
// reads every screen of a game in order: new words, and the days that bring nothing never seen
async function read(page, game) {
  const seen = new Set(), heard = new Set(), events = new Set(), glanced = new Set();
  for (const s of game.stages) Object.assign(s, { words: 0, skim: 0, opened: 0, glanced: 0 });
  for (const day of game.days) {
    const s = game.stages[day.stage];
    let fresh = day.fresh > 0;
    if (day.ev && !events.has(day.ev)) { events.add(day.ev); fresh = true; }
    for (const [state, kind] of day.shots) {
      const texts = await page.evaluate(([g, k]) => { try { return window.__peek(JSON.parse(g), k); } catch (e) { return null; } }, [state, kind]);
      if (!texts) { failed++; continue; }
      let new_ = false, glance = false;
      for (const t of texts.all) if (!seen.has(shape(t))) { seen.add(shape(t)); s.words += count(t); new_ = true; }
      if (kind !== 'r:notes' && kind !== 'wknotes') for (const t of texts.seen) if (!glanced.has(shape(t))) { glanced.add(shape(t)); s.skim += count(t); glance = true; }
      if (kind && new_) s.opened++;
      if (kind && glance) s.glanced++;
      for (const t of texts.news) if (!heard.has(shape(t))) { heard.add(shape(t)); fresh = true; }
    }
    if (!fresh) s.hollowNew++;
  }
}

// the story and the setup, as a first player reads them
async function opening(page) {
  const seen = new Set();
  let words = 0, screens = 0;
  const look = async () => {
    for (const t of (await page.innerText('#app')).split('\n')) if (!seen.has(t)) { seen.add(t); words += count(t); }
    screens++;
  };
  for (const a of ['intro', 'hesit', 'intro', 'to:vehicle', 'veh:cart', 'pick:0']) {
    await look();
    await page.tap(`[data-a="${a}"]`);
    await page.waitForTimeout(400);
  }
  await look();
  return words / WPM * 60 + screens * TAP;
}

const minutes = (s, visits) => ((s.days - s.weeks) * (SECONDS.report + (SECONDS.watched + SECONDS.skipped) / 2) + s.weeks * SECONDS.week + s.sheets * SECONDS.sheet +
  (visits ? SECONDS.visits : 0)) / 60;
// reading (`words`) and the sheets opened for it, by profile
const beginner = (s, visits, words, opened) => ((s.days - s.weeks) * SECONDS.watched + s.days * PRESS + s.decisions * TAP + opened * OPEN + (visits ? SECONDS.visits : 0)) / 60 + words / FAST;
const spread = list => {
  const a = list.slice().sort((x, y) => x - y);
  return [a[0], a[a.length >> 1], a[a.length - 1]].map(v => Math.round(v)).join(' / ');
};
const row = cells => cells.map((c, i) => String(c).padEnd([8, 10, 14, 16, 14, 14, 17, 14, 17][i])).join('');

(async () => {
  const browser = await chromium.launch(), context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const html = fs.readFileSync(FILE, 'utf8').replace('function run() {', () => HOOK + 'function run() {');
  await context.route('**/*', r => r.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: html }));
  const page = await context.newPage();
  await page.goto('http://duree.local/');
  await page.waitForFunction(() => window.__peek);
  const start_ = await opening(page);
  console.log(`ouverture : ${Math.round(start_)} s`);
  console.log(row(['joueur', 'étape', 'jours', 'décisions', 'feuilles', 'creux avant', 'creux maintenant', 'min avant', 'min maintenant']) + '\n(min / médiane / max)');
  for (const [name, opts] of [['robot', {}], ['simple', { simple: true }]]) {
    const games = Array.from({ length: SEEDS }, (_, i) => run(i + 1, { ...opts, lease: 'pelvoux' })), done = games.filter(x => x.done);
    for (const game of done) await read(page, game);
    const sum = x => x.stages.reduce((t, s) => Object.fromEntries(Object.keys(s).map(k => [k, (t[k] || 0) + s[k]])), {});
    for (const [label, pick] of [['1', x => x.stages[0]], ['2', x => x.stages[1]], ['3 s1', x => x.stages[2]], ['3 s2-14', x => x.stages[3]], ['Ramadan', x => x.stages[4]], ['à deux', x => x.stages[5]], ['la chaîne', x => x.stages[6]], ['ta part', x => x.stages[7]], ['le crédit', x => x.stages[8]], ['café 2', x => x.stages[9]], ['total', sum]]) {
      const s = done.map(pick), visits = label === '3 s1' || label === 'total', first = label === '1' || label === 'total';
      console.log(row([name, label, spread(s.map(x => x.days)), spread(s.map(x => x.decisions)), spread(s.map(x => x.sheets)), spread(s.map(x => x.hollow)), spread(s.map(x => x.hollowNew)),
        spread(s.map(x => minutes(x, visits))), spread(s.map(x => minutes(x, visits) + x.words / WPM + (first ? start_ / 60 : 0)))]));
      if (name === 'robot') console.log(`        ${label} débutant : ${spread(s.map(x => beginner(x, visits, x.words, x.opened) + (first ? start_ / 60 : 0)))} min, en diagonale : ${spread(s.map(x => beginner(x, visits, x.skim, x.glanced) + (first ? start_ / 60 : 0)))} min`);
    }
    console.log(`${name} : ${done.length}/${SEEDS} parties arrivées à la fin du lot (porte payée)`);
  }
  if (failed) console.log(`${failed} écrans non lus`);
  await browser.close();
})();
