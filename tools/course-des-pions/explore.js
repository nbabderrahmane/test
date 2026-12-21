'use strict';
// Win rate of the test player for candidate level configurations (tuning of levels 21+).
//   node tools/course-des-pions/explore.js [games] [seedBase] > candidates.json
// Tuning uses the seed base 100000; the suite and the doc check the table again on other seeds.
const { playGame, E } = require('./play');
const games = +process.argv[2] || 500, base = +process.argv[3] || 100000;
function rate(L) {
  E.LEVELS.push(L);
  let win = 0;
  for (let s = 1; s <= games; s++) { const S = E.levelGame(E.LEVELS.length, base + s * 104729); playGame(S); if (S.winner === 0) win++; }
  E.LEVELS.pop();
  return 100 * win / games;
}
const OPPS = [[3], [5], [2, 4], [4, 4], [5, 5], [3, 5], [2, 2, 2], [3, 3, 3], [4, 4, 4], [5, 5, 5], [2, 4, 5], [3, 4, 5], [4, 5, 5]];
const out = [];
for (const [h, o] of [[2, 2], [3, 3], [2, 3]]) for (const opp of OPPS) for (const hs of [0, 1, 2]) for (const os of [0, 1, 2]) {
  if (hs > h || os > o) continue;
  out.push({ h, o, opp, hs, os, win: rate({ h, o, opp, hs, os }) });
}
console.log(JSON.stringify(out));
