'use strict';
/*
 * Test players (never shipped in the game). All of them choose from a reference-engine state.
 *   strongFor(n, level) : deeper and with a larger node budget than the adversary of level n
 *   naive               : takes the biggest capture, else a random legal move
 */
const R = require('./engine');

const G = require('./game-engine').load();
// Same search as the game, but deeper and with a larger node budget than the adversary:
// levels 1-20: 4 plies deeper, 12 times the nodes; levels 21-50 (bigger budgets): 2 plies deeper, 6 times the nodes.
function strongFor(n, level) {
  const ai = level.ai, heavy = n <= 20;
  const depth = Math.min(ai.d + (heavy ? 4 : 2), heavy ? 11 : 9), nodes = Math.max(ai.n * (heavy ? 12 : 6), 3000);
  return (s, rng, plies) => {
    const b = G.mkBoard(s.pits, s.store);
    return G.bestMoves(b, 0, plies, depth, nodes).moves[0];
  };
}
function naive(s, rng) {
  const mv = R.legalMoves(s);
  let best = -1, pool = [];
  for (const m of mv) {
    const g = R.play(s, m).seeds;
    if (g > best) { best = g; pool = [m]; } else if (g === best) pool.push(m);
  }
  return pool[Math.floor(rng() * pool.length)];
}
module.exports = { strongFor, naive };
