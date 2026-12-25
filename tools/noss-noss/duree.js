'use strict';
// How long does the game last?   node tools/noss-noss/duree.js
// The robot and the simple player (never a price, never a move) play 20 seeds until "ready for a local",
// then sign for rue Pelvoux and play the local up to the end of its seventh day (stage 3).
// Decision: a morning choice other than opening the day, once a day per target. Sheet: once a day per sheet.
// Hollow day: no new rule or explanation, no event, rival, round, notice or stage, and no decision never
// taken before in that game (weekly and small goals are not counted as news).
// Minutes: every report read (10 s), 6 s a sheet, half of the days watched (32 s), half skipped (4 s).
const { E, start, act } = require('./robot');

const SEEDS = 20, MAX_DAYS = 200;
const SECONDS = { watched: 32, skipped: 4, sheet: 6, report: 10, visits: 240 };   // visits and signature: lot-2.md
const SHEET = { buy: 'stock', refill: 'stock', price: 'price', gamme: 'price', move: 'place', service: 'gear', ad: 'pub', repay: 'repay', ask: 'ask', choose: 'event', reply: 'rival', week: 'week', yassine: 'fall', sellsemi: 'fall', remount: 'morning', sign: 'visit', guess: 'guess', gear: 'gear', tables: 'gear', fill: 'jar' };

let taken = [];
const apply = E.apply;
E.apply = (g, a, rng) => {
  const before = JSON.stringify(g), ev = g.ev, out = apply(g, a, rng);
  if (SHEET[a.type] || a.type === 'upgrade' || a.type === 'skip') {
    if (JSON.stringify(g) !== before) taken.push({
      key: a.type + ':' + (a.p || a.id || a.district || (a.type === 'choose' ? ev : a.type === 'ad' || a.type === 'reply' ? a.v : a.who || '')),
      sheet: a.type === 'upgrade' ? (a.id === 'sign' || a.id === 'parasol' ? 'pub' : 'gear') : SHEET[a.type] || 'morning'
    });
  }
  return out;
};

const news = g => !!(g.ev || g.notice || g.stageUp || Object.values(g.open).includes(g.day) || Object.values(g.told).includes(g.day) ||
  (g.rival && g.rival.from >= g.day) || (g.round && g.round.from >= g.day));

// one game: the figures of each stage
function run(seed, opts) {
  const g = start(seed, seed % 2 ? 'car' : 'cart');
  const stages = [1, 2, 3].map(() => ({ days: 0, decisions: 0, sheets: 0, hollow: 0 })), known = new Set();
  let day = null;
  const close = () => {
    if (!day) return;
    const s = stages[day.stage - 1], keys = new Set(day.taken.map(t => t.key));
    const fresh = [...keys].filter(k => !known.has(k));
    fresh.forEach(k => known.add(k));
    s.days++; s.decisions += keys.size; s.sheets += new Set(day.taken.map(t => t.sheet).filter(x => x !== 'morning')).size;
    if (!day.news && !fresh.length) s.hollow++;
    day = null;
  };
  for (let n = 0; n < 20000 && !(g.shop && g.shop.week.length >= 7 && g.phase !== 'report') && g.day <= MAX_DAYS; n++) {
    if (!day && g.phase === 'morning') day = { stage: g.shop || g.stage >= 3 ? 3 : g.stage, news: news(g) || !!(g.shop && [1, 2, 4, 5, 6, 7].includes(g.shop.n)), taken: [] };
    taken = [];
    act(g, opts);
    if (day) { day.taken.push(...taken); if (g.ev) day.news = true; }
    if (day && g.phase === 'report') close();
  }
  close();
  return { stages, done: !!g.shop && g.shop.week.length >= 7 };
}

const minutes = (s, visits) => (s.days * (SECONDS.report + (SECONDS.watched + SECONDS.skipped) / 2) + s.sheets * SECONDS.sheet + (visits ? SECONDS.visits : 0)) / 60;
const spread = list => {
  const a = list.slice().sort((x, y) => x - y);
  return [a[0], a[a.length >> 1], a[a.length - 1]].map(v => Math.round(v)).join(' / ');
};
const row = cells => cells.map((c, i) => String(c).padEnd([14, 11, 15, 16, 16, 15, 14][i])).join('');

console.log(row(['joueur', 'étape', 'jours', 'décisions', 'feuilles', 'jours creux', 'minutes']) + '\n(min / médiane / max)');
for (const [name, opts] of [['robot', {}], ['simple', { simple: true }]]) {
  const games = Array.from({ length: SEEDS }, (_, i) => run(i + 1, { ...opts, lease: 'pelvoux' })), done = games.filter(x => x.done);
  const sum = x => x.stages.reduce((t, s) => Object.fromEntries(Object.keys(s).map(k => [k, t[k] + s[k]])), { days: 0, decisions: 0, sheets: 0, hollow: 0 });
  for (const [label, pick] of [['1', x => x.stages[0]], ['2', x => x.stages[1]], ['3', x => x.stages[2]], ['total', sum]]) {
    const s = done.map(pick);
    console.log(row([name, label, spread(s.map(x => x.days)), spread(s.map(x => x.decisions)), spread(s.map(x => x.sheets)), spread(s.map(x => x.hollow)), spread(s.map(x => minutes(x, label === '3' || label === 'total')))]));
  }
  console.log(`${name} : ${done.length}/${SEEDS} parties arrivées à la fin du 7e jour au local`);
}
