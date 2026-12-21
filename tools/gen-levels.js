#!/usr/bin/env node
'use strict';
/*
 * Offline level generator + solver for games/tri-couleurs (lot A: 200 levels + 120 daily levels).
 *
 *   node tools/gen-levels.js            -> generates, prints the table of worlds, writes nothing
 *   node tools/gen-levels.js --write    -> rewrites the LEVELS block of games/tri-couleurs/index.html
 *                                          and writes tools/solutions.json (solutions are NOT in the game)
 *   options: --jobs N (worker threads, default = CPU count)
 *
 * Rules modelled (single-ball moves): take the top ball of a tube, drop it on a ball of the same
 * colour or into an empty tube, never into a full tube. A tube has its own capacity (a "short" tube
 * holds 2). Won when every tube is empty or full (to its own capacity) with one colour. Mystery balls
 * only change what the player sees, not the rules, so the solver ignores them.
 *
 * Solver: weighted A* (weight 1 = optimal) with an admissible heuristic. Small levels are solved
 * optimally; bigger ones fall back to heavier weights, so their solution is valid but maybe not
 * the shortest (the star reference is the length of the solution found). Budgets are counted in
 * expanded nodes, never in seconds, so the output is reproducible on any machine.
 *
 * Level string format (one per level):  "<par>|<cap>[m]|<tube>/<tube>/..."
 *   tube = letters a..j, bottom to top; "~" prefix = short tube (capacity 2); empty string = empty tube.
 *   "m" after cap = mystery level.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { Worker, isMainThread, parentPort } = require('worker_threads');

const BASE_SEED = 20261124;
const SHORT_CAP = 2;

// Worlds of 20 levels, in the order they are played (reordered after the level QA so that the
// measured difficulty never goes down from one world to the next).
//   colors = [fewest, most] colours; m = target median of the composite difficulty.
const WORLDS = [
  { name: 'Le Tiroir',    mech: 'bases',                       cap: 4, empty: 2, short: 0, mystery: false, colors: [2, 7],  m: 28, att: 85 },
  { name: 'Le Grenier',   mech: 'tube haut',                   cap: 5, empty: 2, short: 0, mystery: false, colors: [4, 7],  m: 28, att: 85 },
  { name: 'La Brume',     mech: 'billes mystère',              cap: 4, empty: 2, short: 0, mystery: true,  colors: [5, 8],  m: 35, att: 60 },
  { name: 'La Cave',      mech: 'tube court',                  cap: 4, empty: 1, short: 1, mystery: false, colors: [5, 8],  m: 40, att: 55 },
  { name: "L'Étagère",    mech: 'plus de couleurs',            cap: 4, empty: 2, short: 0, mystery: false, colors: [7, 10], m: 44, att: 55 },
  { name: 'Le Placard',   mech: 'un seul tube vide',           cap: 4, empty: 1, short: 0, mystery: false, colors: [4, 6],  m: 52, att: 56 },
  { name: 'Le Garage',    mech: 'court + mystère',             cap: 4, empty: 1, short: 1, mystery: true,  colors: [6, 8],  m: 56, att: 45 },
  { name: 'Le Hangar',    mech: 'un seul vide + mystère',      cap: 4, empty: 1, short: 0, mystery: true,  colors: [5, 7],  m: 62, att: 25 },
  { name: "L'Atelier",    mech: 'haut + un seul vide',         cap: 5, empty: 1, short: 0, mystery: false, colors: [4, 6],  m: 66, att: 25 },
  { name: 'Pile Poil',    mech: 'tout ensemble',               cap: 5, empty: 1, short: 1, mystery: true,  colors: [6, 8],  m: 72, att: 22 },
];
// Worlds 11 to 15 (the "extension", generated apart with --extend so that levels 1 to 200 and the daily
// levels never change): the same mechanics combined differently, a little harder at each step.
const NEW_WORLDS = process.env.GEN_WORLDS ? JSON.parse(process.env.GEN_WORLDS) : [   // GEN_WORLDS: development hook (try other recipes)
  // seedW: the world number the pools were first tuned under (the worlds were reordered afterwards by measured difficulty)
  { name: 'Le Cellier',   mech: 'beaucoup de couleurs, court + mystère', cap: 4, empty: 1, short: 1, mystery: true,  colors: [8, 9], m: 80, att: 25, seedW: 10 },
  { name: 'La Mansarde',  mech: 'beaucoup de couleurs, un seul vide',    cap: 4, empty: 1, short: 0, mystery: false, colors: [8, 9], m: 77, att: 20, seedW: 12 },
  { name: 'La Réserve',   mech: 'hauts + court',                         cap: 5, empty: 1, short: 1, mystery: false, colors: [7, 8], m: 79, att: 22, seedW: 11 },
  { name: 'La Malle',     mech: 'hauts, court + mystère',                cap: 5, empty: 1, short: 1, mystery: true,  colors: [7, 8], m: 90, att: 18, seedW: 14 },
  { name: 'Le Fenil',     mech: 'hauts, un seul vide',                   cap: 5, empty: 1, short: 0, mystery: false, colors: [7, 8], m: 95, att: 20, seedW: 13 },
];
const ALL = WORLDS.concat(NEW_WORLDS);
// World 1: levels 1 to 5 can be small (height 3, so that the first steps stay gentle), levels 4 to 10 climb slowly (a random player loses
// more and more often as colours are added, so 6 colours is already a lot for a first world).
const W1_COLORS = [2, 3, 4, 4, 5, 5, 5, 6, 6, 6];
const W1_TARGETS = [5, 8, 10, 12, 15, 18, 21, 24, 27, 30];
const DAILY_COUNT = 120;
const DAILY_COLORS = [6, 7, 8];
const DAILY_BAND = [0.34, 0.50];          // random-player win rate of a daily level; the test accepts 28 % to 57 %
const GAMES = 800;                        // random games per win-rate measurement
const ATT_GAMES = 160;                    // attentive-player games per measurement
const ATT_FLOOR = 0.10;                   // every level: the attentive player wins at least 10 % (spec decision 10)
const TWO_MAX = 0.25;                     // mystery levels: share of two-move openings that lose the level
const FATAL_MAX = 0.25;                   // share of first moves that may lose the level

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---- rules -----------------------------------------------------------------
function isWon(tubes, caps) {
  return tubes.every((t, i) => t.length === 0 || (t.length === caps[i] && t.every(c => c === t[0])));
}
function canMove(tubes, caps, from, to) {
  if (from === to) return false;
  const a = tubes[from], b = tubes[to];
  if (!a.length || b.length >= caps[to]) return false;
  return b.length === 0 || b[b.length - 1] === a[a.length - 1];
}
function verify(tubesArr, caps, moves) {
  const t = tubesArr.map(x => x.slice());
  for (const [f, to] of moves) {
    if (!canMove(t, caps, f, to)) return false;
    t[to].push(t[f].pop());
  }
  return isWon(t, caps);
}

// ---- solver (tubes are strings, one char per ball, bottom -> top) ------------
const mono = t => { for (let i = 1; i < t.length; i++) if (t[i] !== t[0]) return false; return true; };

class Heap {
  constructor() { this.a = []; }
  get size() { return this.a.length; }
  less(x, y) { return x.f < y.f || (x.f === y.f && x.h < y.h); }
  push(n) {
    const a = this.a; let i = a.push(n) - 1;
    while (i > 0) { const p = (i - 1) >> 1; if (!this.less(a[i], a[p])) break; [a[i], a[p]] = [a[p], a[i]]; i = p; }
  }
  pop() {
    const a = this.a, top = a[0], last = a.pop();
    if (a.length) {
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1; let m = i;
        if (l < a.length && this.less(a[l], a[m])) m = l;
        if (r < a.length && this.less(a[r], a[m])) m = r;
        if (m === i) break;
        [a[i], a[m]] = [a[m], a[i]]; i = m;
      }
    }
    return top;
  }
}

function makeSearcher(caps) {
  const maxCap = Math.max.apply(null, caps);
  const uniform = caps.every(c => c === caps[0]);
  const pre = caps.map(c => String.fromCharCode(48 + c));
  const isShort = caps.map(c => c < maxCap);
  const keyOf = uniform ? t => t.slice().sort().join('|') : t => t.map((s, i) => pre[i] + s).sort().join('|');
  // Lower bound on remaining moves. Every ball above the bottom single-colour run must move at least
  // once; among tubes sharing a bottom colour only one run can stay; every ball in a short tube
  // must leave it (a colour never fits in it).
  function heuristic(tubes) {
    let h = 0;
    const sum = {}, max = {};
    for (let i = 0; i < tubes.length; i++) {
      const t = tubes[i];
      if (!t.length) continue;
      if (isShort[i]) { h += t.length; continue; }
      let run = 1;
      while (run < t.length && t[run] === t[0]) run++;
      h += t.length - run;
      sum[t[0]] = (sum[t[0]] || 0) + run;
      if (!(max[t[0]] >= run)) max[t[0]] = run;
    }
    for (const c in sum) h += sum[c] - max[c];
    return h;
  }
  const goalT = (t, i) => t.length === 0 || (t.length === caps[i] && mono(t));

  // exact = no pruning heuristics (only the symmetry of equal empty tubes): needed to prove an optimum.
  function search(start, w, budget, exact) {
    const open = new Heap(), best = new Map();
    let expanded = 0;
    const h0 = heuristic(start), k0 = keyOf(start);
    open.push({ tubes: start, g: 0, h: h0, f: w * h0, key: k0, parent: null, move: null });
    best.set(k0, 0);
    while (open.size) {
      const node = open.pop();
      if (best.get(node.key) < node.g) continue;       // stale
      const tubes = node.tubes;
      if (tubes.every(goalT)) {
        const moves = [];
        for (let n = node; n.parent; n = n.parent) moves.push(n.move);
        return { moves: moves.reverse(), expanded };
      }
      if (++expanded > budget) return { moves: null, expanded, exhausted: false };
      for (let i = 0; i < tubes.length; i++) {
        const a = tubes[i];
        if (!a.length) continue;
        const aMono = mono(a);
        if (!exact && aMono && a.length === caps[i] && !isShort[i]) continue;   // finished tube: never useful to break
        const ball = a[a.length - 1];
        let tried = 0;                                                 // bit per empty-tube capacity already tried
        for (let j = 0; j < tubes.length; j++) {
          if (j === i) continue;
          const b = tubes[j];
          if (b.length >= caps[j]) continue;
          if (b.length === 0) {
            if ((tried >> caps[j]) & 1) continue;                      // symmetric empty tubes
            if (!exact && aMono && caps[j] <= caps[i]) continue;       // pointless shuffle
            tried |= 1 << caps[j];
          } else if (b[b.length - 1] !== ball) continue;
          const next = tubes.slice();
          next[i] = a.slice(0, -1);
          next[j] = b + ball;
          const g = node.g + 1, k = keyOf(next), seen = best.get(k);
          if (seen !== undefined && seen <= g) continue;
          best.set(k, g);
          const h = heuristic(next);
          open.push({ tubes: next, g, h, f: g + w * h, key: k, parent: node, move: [i, j] });
        }
      }
    }
    return { moves: null, expanded, exhausted: true };
  }
  return { search, heuristic };
}

// Status of a position: 'yes' (solvable), 'no' (the search ran out of positions) or 'unknown' (node
// budget exhausted). The search prunes (a finished tube is never broken, no pointless shuffle into an
// empty tube), so 'no' is a very reliable verdict, not a formal proof: the level tests recount the
// first and second moves with the unpruned QA solver (tools/qa/lib.js). Weighted search: only the
// status matters.
function status(tubesArr, caps, budget, weight) {
  const start = tubesArr.map(t => t.map(c => String.fromCharCode(97 + c)).join(''));
  const r = makeSearcher(caps).search(start, weight || 3, budget || 150000);
  return r.moves ? 'yes' : r.exhausted ? 'no' : 'unknown';
}
// First legal moves of a position and how many of them lose the level for good.
function firstMoves(tubesArr, caps, budget) {
  let legal = 0, fatal = 0, unknown = 0;
  for (let a = 0; a < tubesArr.length; a++) for (let b = 0; b < tubesArr.length; b++) {
    if (!canMove(tubesArr, caps, a, b)) continue;
    legal++;
    const t = tubesArr.map(x => x.slice());
    t[b].push(t[a].pop());
    const st = isWon(t, caps) ? 'yes' : status(t, caps, budget);
    if (st === 'no') fatal++; else if (st === 'unknown') unknown++;
  }
  return { legal, fatal, unknown };
}
// Random player (same policy as tools/qa/sim.js "naive"): never undoes the previous move, likes
// stacking on a colour, dislikes breaking a tube that is already one colour. Returns the win rate.
function naiveWinRate(tubesArr, caps, par, rnd, games) {
  const cap = Math.max(120, par * 4);
  let won = 0;
  for (let g = 0; g < games; g++) {
    const t = tubesArr.map(x => x.slice());
    let prev = null, k = 0;
    for (;;) {
      if (isWon(t, caps)) { won++; break; }
      const mv = [];
      for (let a = 0; a < t.length; a++) for (let b = 0; b < t.length; b++) if (canMove(t, caps, a, b)) mv.push([a, b]);
      if (!mv.length || k >= cap) break;
      const wts = mv.map(([a, b]) => {
        if (prev && a === prev[1] && b === prev[0]) return 0;
        let w = t[b].length ? 3 : 1;
        const m = t[a].every(c => c === t[a][0]);
        if (m && (t[b].length === 0 || t[a].length === t[b].length + 1)) w *= 0.15;
        else if (m) w *= 0.5;
        return w;
      });
      const sum = wts.reduce((x, y) => x + y, 0);
      let pick;
      if (sum === 0) pick = mv[Math.floor(rnd() * mv.length)];
      else { let r = rnd() * sum, i = 0; while (r >= wts[i]) { r -= wts[i]; i++; } pick = mv[i]; }
      t[pick[1]].push(t[pick[0]].pop());
      prev = pick; k++;
    }
  }
  return won / games;
}
// "Attentive" player (same policy as tools/qa/smart.js, not a human): greedy on the visible
// information, 10 % noise, never plays into a position without legal move, uses Undo (backs up 3
// moves) when stuck or looping. Budget 4 x par + 30 moves, undos included. On mystery levels it
// only reads tops and balls already revealed. Returns the win rate.
function above(t) {              // balls sitting above the bottom single-colour run of their tube
  let s = 0;
  for (const x of t) {
    if (!x.length) continue;
    let k = 1;
    while (k < x.length && x[k] === x[0]) k++;
    s += x.length - k;
  }
  return s;
}
function hasMove(t, caps) {
  for (let a = 0; a < t.length; a++) if (t[a].length) for (let b = 0; b < t.length; b++) if (canMove(t, caps, a, b)) return true;
  return false;
}
function attentiveWinRate(tubesArr, caps, par, mystery, rnd, games) {
  let won = 0;
  const budget = 4 * par + 30;
  for (let g = 0; g < games; g++) {
    const t = tubesArr.map(x => x.slice());
    const hid = t.map(x => mystery ? Math.max(0, x.length - 1) : 0);
    const hist = [], seen = new Map();
    let used = 0;
    for (;;) {
      if (isWon(t, caps)) { won++; break; }
      if (used >= budget) break;
      const last = hist.length ? hist[hist.length - 1] : null;
      const mv = [];
      for (let a = 0; a < t.length; a++) for (let b = 0; b < t.length; b++)
        if (canMove(t, caps, a, b) && !(last && last[0] === b && last[1] === a)) mv.push([a, b]);
      const safe = mv.filter(([a, b]) => {
        t[b].push(t[a].pop());
        const ok = isWon(t, caps) || hasMove(t, caps);
        t[a].push(t[b].pop());
        return ok;
      });
      const k0 = t.map(x => x.join(',')).join('|');
      seen.set(k0, (seen.get(k0) || 0) + 1);
      if (!safe.length || seen.get(k0) > 2) {
        let u = Math.min(3, hist.length);
        if (!u) break;
        while (u--) { const [a, b] = hist.pop(); t[a].push(t[b].pop()); used++; }
        continue;
      }
      const h0 = mystery ? 0 : above(t);
      let best = null, bs = -1e9;
      for (const [a, b] of safe) {
        const A = t[a], B = t[b], c = A[A.length - 1];
        let sc = rnd() * 0.9;
        sc += B.length ? 3 : 0;
        const mono = A.every((x, k) => k >= hid[a] && x === A[0]);
        if (mono && A.length === caps[a]) sc -= 6; else if (mono && !B.length) sc -= 3;
        if (A.length === 1) sc += 2;
        if (!mystery) { B.push(A.pop()); sc += (h0 - above(t)) * 2.5; A.push(B.pop()); }
        else if (A.length >= 2 && A.length - 2 >= hid[a] && A[A.length - 2] === c && B.length) sc -= 1;
        if (sc > bs) { bs = sc; best = [a, b]; }
      }
      if (rnd() < 0.1) best = safe[Math.floor(rnd() * safe.length)];
      const [a, b] = best;
      t[b].push(t[a].pop()); hist.push([a, b]); used++;
      if (hid[a] > 0 && hid[a] === t[a].length) hid[a]--;
    }
  }
  return won / games;
}
// Share of two-move openings (first move, then a second one that does not undo it) after which the
// level is lost for good; mystery levels hide the outcome from the player, so it must stay small.
function secondMoves(tubesArr, caps, budget) {
  let pairs = 0, fatal = 0, unknown = 0;
  for (let a = 0; a < tubesArr.length; a++) for (let b = 0; b < tubesArr.length; b++) {
    if (!canMove(tubesArr, caps, a, b)) continue;
    const t = tubesArr.map(x => x.slice());
    t[b].push(t[a].pop());
    for (let c = 0; c < t.length; c++) for (let d = 0; d < t.length; d++) {
      if (!canMove(t, caps, c, d) || (c === b && d === a)) continue;
      const u = t.map(x => x.slice());
      u[d].push(u[c].pop());
      pairs++;
      const st = isWon(u, caps) ? 'yes' : status(u, caps, budget);
      if (st === 'no') fatal++; else if (st === 'unknown') unknown++;
    }
  }
  return { pairs, fatal, unknown };
}
// Composite difficulty: solution length + 40 x (1 - random-player win rate).
const difficulty = (par, win) => par + 40 * (1 - win);

// Returns {moves, optimal, expanded} or null (unsolvable, or too hard for the budgets below).
function solve(tubesArr, caps) {
  const start = tubesArr.map(t => t.map(c => String.fromCharCode(97 + c)).join(''));
  const balls = start.reduce((s, t) => s + t.length, 0);
  const stages = balls <= 36
    ? [[1, 400000], [1.5, 150000], [2.5, 200000], [5, 250000], [10, 300000]]
    : [[1.5, 200000], [2, 200000], [3, 250000], [6, 250000], [12, 400000]];
  const S = makeSearcher(caps);
  for (const [w, budget] of stages) {
    const r = S.search(start, w, budget);
    if (r.exhausted) return null;
    if (r.moves) return { moves: r.moves, optimal: w === 1, expanded: r.expanded };
  }
  return null;
}

// Share of random playouts (random legal moves, 2 x par moves at most) that end stuck: how
// treacherous the level is. Deterministic given the rnd.
function deadRate(tubesArr, caps, par, rnd, runs) {
  let dead = 0;
  for (let r = 0; r < runs; r++) {
    const t = tubesArr.map(x => x.slice());
    for (let step = 0; step < par * 2; step++) {
      if (isWon(t, caps)) break;
      const opts = [];
      for (let a = 0; a < t.length; a++) for (let b = 0; b < t.length; b++) if (canMove(t, caps, a, b)) opts.push([a, b]);
      if (!opts.length) { dead++; break; }
      const [a, b] = opts[Math.floor(rnd() * opts.length)];
      t[b].push(t[a].pop());
    }
  }
  return dead / runs;
}


// ---- generation --------------------------------------------------------------
function randomLevel(spec, rnd) {
  const balls = [];
  for (let c = 0; c < spec.colors; c++) for (let k = 0; k < spec.cap; k++) balls.push(c);
  for (let i = balls.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [balls[i], balls[j]] = [balls[j], balls[i]];
  }
  const tubes = [], caps = [];
  for (let c = 0; c < spec.colors; c++) { tubes.push(balls.slice(c * spec.cap, (c + 1) * spec.cap)); caps.push(spec.cap); }
  for (let e = 0; e < spec.empty; e++) { tubes.push([]); caps.push(spec.cap); }
  for (let s = 0; s < spec.short; s++) { tubes.push([]); caps.push(SHORT_CAP); }
  return { tubes, caps };
}
function looksGood(tubes) {
  for (const t of tubes) {
    if (!t.length) continue;
    // no tube already sorted, no long same-colour block: it must look mixed
    let run = 1, longest = 1;
    for (let i = 1; i < t.length; i++) { run = t[i] === t[i - 1] ? run + 1 : 1; if (run > longest) longest = run; }
    if (longest >= Math.min(3, t.length)) return false;
  }
  return true;
}
// Candidates of one pool (a world at a given colour count): solvable, verified, no trap at the first
// move (spec decision 1), scored with the composite difficulty. Pure function of the spec (seeded).
function makePool(spec) {
  const rnd = mulberry32(spec.seed);
  const pool = [], seen = new Set();
  let attempts = 0, evals = 0;
  while (pool.length < spec.tries && attempts < spec.maxAttempts) {
    attempts++;
    const { tubes, caps } = randomLevel(spec, rnd);
    const sig = JSON.stringify(tubes);
    if (seen.has(sig) || !looksGood(tubes)) continue;
    seen.add(sig);
    const sol = solve(tubes, caps);
    if (!sol || !verify(tubes, caps, sol.moves)) continue;
    if (++evals > spec.tries * 40) break;      // bounded work per pool (a reproducible node-like count, not time)
    const fm = firstMoves(tubes, caps, 60000);
    if (fm.unknown || fm.fatal / fm.legal > spec.maxFatal) continue;
    const par = sol.moves.length;
    if (spec.mystery) {                       // decision 11: the second move must not be a gamble either
      const sm = secondMoves(tubes, caps, 8000);
      if (sm.unknown || sm.fatal / sm.pairs > TWO_MAX) continue;
    }
    // decision 10: a level the attentive player can win (cheap first look, then the real measurement)
    const arnd = mulberry32(spec.seed + attempts * 6007);
    const first = attentiveWinRate(tubes, caps, par, spec.mystery, arnd, 40);
    if (first < spec.attMin - 0.15) continue;
    const att = (first * 40 + attentiveWinRate(tubes, caps, par, spec.mystery, arnd, ATT_GAMES - 40) * (ATT_GAMES - 40)) / ATT_GAMES;
    if (att < spec.attMin) continue;
    const win = naiveWinRate(tubes, caps, par, mulberry32(spec.seed ^ (attempts * 2654435761)), GAMES);
    pool.push({ tubes, caps, moves: sol.moves, par, optimal: sol.optimal, fatal: fm.fatal / fm.legal, win, att, d: difficulty(par, win) });
  }
  return { id: spec.id, attempts, pool };
}
// Daily pool: plain levels whose random-player win rate sits well inside the band (two independent
// measurements, so that a recount with other seeds stays inside it too).
function makeDailyPool(spec) {
  const rnd = mulberry32(spec.seed);
  const pool = [], seen = new Set();
  let attempts = 0;
  while (pool.length < spec.tries && attempts < spec.maxAttempts) {
    attempts++;
    const { tubes, caps } = randomLevel(spec, rnd);
    const sig = JSON.stringify(tubes);
    if (seen.has(sig) || !looksGood(tubes)) continue;
    seen.add(sig);
    const sol = solve(tubes, caps);
    if (!sol || !verify(tubes, caps, sol.moves)) continue;
    const par = sol.moves.length;
    const w1 = naiveWinRate(tubes, caps, par, mulberry32(spec.seed + attempts * 7919), GAMES);
    if (w1 < DAILY_BAND[0] - 0.04 || w1 > DAILY_BAND[1] + 0.04) continue;
    const w2 = naiveWinRate(tubes, caps, par, mulberry32(spec.seed + attempts * 104729 + 1), GAMES);
    const win = (w1 + w2) / 2;
    if (win < DAILY_BAND[0] || win > DAILY_BAND[1]) continue;
    const fm = firstMoves(tubes, caps, 60000);
    if (fm.unknown || fm.fatal / fm.legal > FATAL_MAX) continue;
    pool.push({ tubes, caps, moves: sol.moves, par, optimal: sol.optimal, fatal: fm.fatal / fm.legal, win, d: difficulty(par, win) });
  }
  return { id: spec.id, attempts, pool };
}
// Shortest solution we can prove (spec decision 4: the star reference is the best known solution).
function optimize(tubesArr, caps, par) {
  const start = tubesArr.map(t => t.map(c => String.fromCharCode(97 + c)).join(''));
  const r = makeSearcher(caps).search(start, 1, 6000000, true);
  return r.moves && r.moves.length < par && verify(tubesArr, caps, r.moves) ? r.moves : null;
}

// ---- level strings -----------------------------------------------------------
function encode(level) {
  const tubes = level.tubes.map((t, i) => (level.caps[i] < level.cap ? '~' : '') + t.map(c => String.fromCharCode(97 + c)).join(''));
  return `${level.par}|${level.cap}${level.mystery ? 'm' : ''}|${tubes.join('/')}`;
}
function decode(str) {
  const [par, head, body] = str.split('|');
  const cap = parseInt(head, 10);
  const caps = [], tubes = body.split('/').map(s => {
    caps.push(s[0] === '~' ? SHORT_CAP : cap);
    return s.replace('~', '').split('').filter(Boolean).map(ch => ch.charCodeAt(0) - 97);
  });
  return { par: +par, cap, caps, mystery: /m/.test(head), tubes };
}
const canon = c => c.tubes.map((t, i) => c.caps[i] + t.join(',')).sort().join('|');

// ---- pools and slots -------------------------------------------------------------
// Sawtooth: groups of 5 levels; the first of a group is a breather, the 5th the group's peak; peaks
// rise through the world and the 20th is its hardest. curve(i) is in [0.1, 1].
function curve(i) {
  const g = Math.floor(i / 5), j = i % 5;
  const peak = 0.5 + 0.5 * g / 3;
  return 0.1 + (peak - 0.1) * j / 4;
}
const targetOf = (w, i) => (w === 0 && i < 10) ? W1_TARGETS[i] : (w === 0 ? 30 : ALL[w].m) * (i === 19 ? 1.25 : 0.88 + 0.26 * curve(i));
function poolSpecs(from, to) {
  const specs = [];
  const add = (w, colors, cap, empty, tries) => {
    const W = ALL[w], tubesN = colors + empty + W.short;
    const heavy = tubesN >= 12 || (cap === 5 && tubesN >= 10);
    const hardPools = w >= 10;   // worlds 11 to 15 sit near the ceiling of what exists: many candidates are needed to climb
    specs.push({ id: `P${w}:${colors}:${cap}:${empty}`, kind: 'pool', world: w, colors, cap, empty, short: W.short, mystery: W.mystery,
      maxFatal: W.mystery ? 0 : FATAL_MAX, attMin: Math.max(ATT_FLOOR + 0.05, W.att / 100),
      tries: tries || (hardPools ? 60 : [4, 5, 6, 7].includes(w) ? (heavy ? 30 : 56) : heavy || (empty + W.short < 2 && W.mystery && colors >= 8) ? 14 : tubesN >= 9 ? 22 : 28),
      maxAttempts: w >= 10 ? 480000 : 120000, seed: BASE_SEED + 1000 * (W.seedW === undefined ? w : W.seedW) + 31 * colors + cap + 7 * empty });
  };
  if (from === 0) {
    add(0, 2, 3, 1, 12); add(0, 3, 3, 2, 12); add(0, 4, 3, 2, 12); add(0, 5, 3, 2, 12);
    for (let c = 4; c <= 7; c++) add(0, c, 4, 2);
  }
  for (let w = Math.max(from, 1); w < to; w++) for (let c = ALL[w].colors[0]; c <= ALL[w].colors[1]; c++) add(w, c, ALL[w].cap, ALL[w].empty);
  if (from === 0) for (const c of DAILY_COLORS) specs.push({ id: 'D' + c, kind: 'daily', colors: c, cap: 4, empty: 2, short: 0, mystery: false,
    tries: 70, maxAttempts: 200000, seed: BASE_SEED + 500000 + c * 977 });
  return specs;
}
// Pools a level may draw from.
function allowed(w, i) {
  if (w === 0) {
    if (i === 0) return [`P0:2:3:1`];
    if (i === 1) return [`P0:3:3:2`];
    if (i === 2) return [`P0:4:3:2`];
    if (i === 3) return [`P0:4:3:2`, `P0:5:3:2`];
    if (i === 4) return [`P0:5:3:2`, `P0:4:4:2`, `P0:5:4:2`];
    const out = [], c0 = i < 10 ? W1_COLORS[i] : 0;
    for (let c = 4; c <= 7; c++) if (i < 10 ? Math.abs(c - c0) <= 1 : c >= 5 && c <= (i >= 15 ? 7 : 6)) out.push(`P0:${c}:4:2`);
    return out;
  }
  const out = [];
  for (let c = ALL[w].colors[0]; c <= ALL[w].colors[1]; c++) out.push(`P${w}:${c}:${ALL[w].cap}:${ALL[w].empty}`);
  return out;
}

// ---- selection (sequential, uses the pools) -------------------------------------
const MED_RISE_EXT = 1.2;                        // worlds 11 to 15: least rise of the median difficulty from one world to the next
const RISE_EXT = 1.6;                            // worlds 11 to 15: least rise inside a group of 5 (2.5 before; the test tolerates 1.5 of noise, the recount differs by 0.6 at most)
const STEP = 1.17, STEP_ABS = 3.4;             // generator margins; the check allows 1.25 and +3
// Worlds 11 to 15 (the extension) climb close to the ceiling of what exists, where a greedy pick runs out of
// candidates and flattens the curve. Here the 19 first levels of a world are chosen together: dynamic programming
// over the candidates of each slot, the same rules as the greedy pick (rise of at least 2.5 inside a group of 5, a
// breather at the start of the next one, a bounded step), the cost being the distance to the target curve.
function dpChain(w, W, prevD, used, byId, topD, topPar) {
  const banned = new Set();
  for (let attempt = 0; attempt < 60; attempt++) {
    const C = [];
    for (let i = 0; i < 19; i++) {
      const maxFatal = i < 3 ? 0 : (W.mystery ? 0 : FATAL_MAX), out = [], seen = new Set();
      allowed(w, i).forEach(id => byId[id].pool.forEach((c, k) => {
        const key = canon(c);
        if (c.fatal <= maxFatal && c.att >= Math.max(ATT_FLOOR + 0.05, W.att / 100) && !used.has(key) && !seen.has(key) &&
            c.d <= topD && c.par <= topPar && !banned.has(i + ':' + key)) { seen.add(key); out.push({ c, id, k, key }); }
      }));
      C.push(out);
    }
    const cost = [], back = [];
    for (let i = 0; i < 19; i++) {
      cost.push(new Array(C[i].length).fill(Infinity)); back.push(new Array(C[i].length).fill(-1));
      const t = targetOf(w, i), rising = i % 5 > 0;
      C[i].forEach((x, a) => {
        const own = (x.c.d - t) * (x.c.d - t);
        if (i === 0) { if (x.c.d < prevD - 2) cost[0][a] = own; return; }
        C[i - 1].forEach((y, b) => {
          if (cost[i - 1][b] === Infinity) return;
          const pd = y.c.d;
          const ok = rising ? (x.c.d >= pd + RISE_EXT && x.c.d <= Math.max(pd * STEP, pd + STEP_ABS)) : x.c.d < pd - 2;
          if (ok && cost[i - 1][b] + own < cost[i][a]) { cost[i][a] = cost[i - 1][b] + own; back[i][a] = b; }
        });
      });
    }
    let best = -1;
    cost[18].forEach((v, a) => { if (v < Infinity && (best < 0 || v < cost[18][best])) best = a; });
    if (best < 0) return null;
    const chain = new Array(19);
    for (let i = 18, a = best; i >= 0; a = back[i][a], i--) chain[i] = C[i][a];
    const firstAt = {};
    let dup = -1;
    chain.forEach((x, i) => { if (firstAt[x.key] !== undefined && dup < 0) dup = i; else if (firstAt[x.key] === undefined) firstAt[x.key] = i; });
    if (dup < 0) return chain;
    banned.add(dup + ':' + chain[dup].key);   // the same level twice: forbid it at the later slot, solve again
  }
  return null;
}
function select(results, from = 0, to = 10, usedInit = [], prevD0 = 0) {
  const warnings = [], used = new Set(usedInit), byId = {};
  results.forEach(r => { byId[r.id] = r; });
  const levels = [], meta = [];
  let prevD = prevD0;
  for (let w = from; w < to; w++) {
    const W = ALL[w], worldD = [], worldPar = [];
    // the 20th level must beat every other one: keep the top of the pools for it
    const everything = [];
    for (let i = 3; i < 20; i++) allowed(w, i).forEach(id => byId[id].pool.forEach(c => { if (c.att >= Math.max(ATT_FLOOR + 0.05, W.att / 100) && c.fatal <= (W.mystery ? 0 : FATAL_MAX)) everything.push(c); }));
    const fresh = everything.filter(c => !used.has(canon(c))), t19 = targetOf(w, 19);
    // the 20th: hard enough (difficulty near its target or above) and the longest solution available there
    const hardEnough = fresh.filter(c => c.d >= t19 - 5 && c.d <= t19 + 12);
    const lastPick = (hardEnough.length ? hardEnough : fresh).slice().sort((a, b) => b.par - a.par || Math.abs(a.d - t19) - Math.abs(b.d - t19))[0];
    if (!lastPick) throw new Error('no candidate for the last level of world ' + (w + 1));
    // shorten the last level's solution now: the others must stay strictly shorter than its final length
    const better = optimize(lastPick.tubes, lastPick.caps, lastPick.par);
    if (better) { lastPick.moves = better; lastPick.par = better.length; lastPick.d = difficulty(lastPick.par, lastPick.win); }
    const topD = lastPick.d - 3.5, topPar = lastPick.par - 1;
    const chain = from > 0 ? dpChain(w, W, prevD, used, byId, topD, topPar) : null;
    if (from > 0 && !chain) warnings.push(`world ${w + 1}: no consistent chain of levels, greedy pick used`);
    for (let i = 0; i < 20; i++) {
      const n = w * 20 + i + 1, target = targetOf(w, i);
      const rising = (w === 0 && i > 0 && i < 10) || (i % 5 > 0), last = i === 19;
      const maxD = Math.max.apply(null, worldD.concat([0])), maxPar = Math.max.apply(null, worldPar.concat([0]));
      const maxFatal = i < 3 ? 0 : (W.mystery ? 0 : FATAL_MAX);
      let cands = [];
      allowed(w, i).forEach(id => byId[id].pool.forEach((c, k) => cands.push({ c, id, k })));
      cands = cands.filter(x => x.c.fatal <= maxFatal && x.c.att >= Math.max(ATT_FLOOR + 0.05, W.att / 100) && !used.has(canon(x.c)));
      const rules = [
        x => last ? (x.c.d > maxD + 3 && x.c.par > maxPar)
          : (x.c.d > topD || x.c.par > topPar) ? false
          : rising ? (x.c.d >= prevD + (prevD < 15 ? 1 : 2.5) && x.c.d <= Math.max(prevD * STEP, prevD + STEP_ABS))
            : (i === 0 && w === 0) || x.c.d < prevD - 2,
      ];
      let pickFrom = last ? [{ c: lastPick, id: '', k: 0 }] : chain ? [chain[i]] : cands.filter(rules[0]), relaxed = false;
      if (!pickFrom.length) {
        relaxed = true;
        warnings.push(`level ${n}: no candidate satisfies the curve (previous ${prevD.toFixed(1)}, target ${target.toFixed(1)}); relaxed`);
        const capped = cands.filter(x => x.c.d <= topD && x.c.par <= topPar);
        pickFrom = rising ? capped.filter(x => x.c.d > prevD) : capped.filter(x => x.c.d < prevD);
        if (!pickFrom.length) pickFrom = capped.length ? capped : cands;
      }
      if (!pickFrom.length) throw new Error('no candidate at all for level ' + n);
      pickFrom.sort((a, b) => Math.abs(a.c.d - target) - Math.abs(b.c.d - target) || a.c.fatal - b.c.fatal || (a.id < b.id ? -1 : a.id > b.id ? 1 : a.k - b.k));
      const ch = pickFrom[0].c;
      used.add(canon(ch));
      levels.push({ par: ch.par, cap: Math.max.apply(null, ch.caps), caps: ch.caps, mystery: W.mystery, tubes: ch.tubes, moves: ch.moves, optimal: ch.optimal });
      meta.push({ d: ch.d, win: ch.win, att: ch.att, fatal: ch.fatal, world: w, i });
      worldD.push(ch.d); worldPar.push(ch.par);
      prevD = ch.d;
    }
  }
  if (from > 0) return { levels, meta, daily: [], dailyMeta: [], warnings, from };
  // daily levels: spread over the colour counts, deterministic order
  const dailyPools = DAILY_COLORS.map(c => byId['D' + c].pool.filter(x => !used.has(canon(x))));
  const daily = [], dailyMeta = [];
  for (let k = 0; k < DAILY_COUNT; k++) {
    const pool = dailyPools[k % DAILY_COLORS.length];
    const ch = pool.shift();
    if (!ch) throw new Error('daily pool exhausted at ' + k);
    used.add(canon(ch));
    daily.push({ par: ch.par, cap: 4, caps: ch.caps, mystery: false, tubes: ch.tubes, moves: ch.moves, optimal: ch.optimal });
    dailyMeta.push({ d: ch.d, win: ch.win, fatal: ch.fatal });
  }
  return { levels, meta, daily, dailyMeta, warnings, from: 0 };
}
const median = a => { const s = a.slice().sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
// Checks the curve rules on the final numbers (after the solutions were shortened). Returns problems.
function check(res) {
  const out = [], from = res.from || 0, nw = res.levels.length / 20;
  let prev = null;
  const meds = from ? [BASE_MED] : [], am = from ? [BASE_ATT] : [];
  for (let k = 0; k < nw; k++) {
    const w = from + k;
    const m = res.meta.slice(k * 20, k * 20 + 20), p = res.levels.slice(k * 20, k * 20 + 20).map(l => l.par);
    const d = m.map((x, i) => x.d - (res.levels[k * 20 + i].par0 - res.levels[k * 20 + i].par));   // par shrank: so does d
    meds.push(median(d));
    am.push(median(m.map(x => x.att)));
    for (let i = 0; i < 20; i++) {
      if (prev !== null && i < 19 && d[i] > Math.max(prev * 1.25, prev + 3)) out.push(`level ${w * 20 + i + 1}: peak ${d[i].toFixed(1)} after ${prev.toFixed(1)}`);
      prev = d[i];
    }
    if (Math.max.apply(null, d) !== d[19] || Math.max.apply(null, p) !== p[19]) out.push(`world ${w + 1}: level 20 is not the hardest`);
  }
  const o = from ? from : 1;   // meds[k] is the world number o + k (o - 1 when a base median was prepended)
  for (let k = 1; k < am.length; k++) if (am[k] < am[k - 1] * 2 / 3) out.push(`worlds ${o + k - (from ? 1 : 0)}-${o + k + 1 - (from ? 1 : 0)}: attentive median ${(100 * am[k - 1]).toFixed(0)} % -> ${(100 * am[k]).toFixed(0)} % (drops by more than a third)`);
  if (am[am.length - 1] < 0.15) out.push(`last world: attentive median ${(100 * am[am.length - 1]).toFixed(0)} % (< 15 %)`);
  for (let k = 1; k < meds.length; k++) if (meds[k] < meds[k - 1] + (from ? MED_RISE_EXT : 2) || meds[k] > 1.3 * meds[k - 1]) out.push(`median ${meds[k - 1].toFixed(1)} -> ${meds[k].toFixed(1)} (world ${o + k - (from ? 1 : 0) + 1})`);
  return out;
}
const BASE_MED = 71, BASE_ATT = 0.33;   // medians of world 10 as shipped (the extension continues from them)

// ---- output -------------------------------------------------------------------
function renderBlock(res) {
  const L = res.levels.map(l => '  ' + JSON.stringify(encode(l))).join(',\n');
  const D = res.daily.map(l => '  ' + JSON.stringify(encode(l))).join(',\n');
  return `/*LEVELS:BEGIN (generated by tools/gen-levels.js, do not edit by hand)*/\n` +
    `var LEVELS=[\n${L}\n];\n` +
    `var DAILY=[\n${D}\n];\n` +
    `/*LEVELS:END*/`;
}
function table(res) {
  const out = ['| Monde | Nom | Mécaniques | Hauteur | Vides | Couleurs | Solution min / médiane / max | Difficulté médiane | Victoire au hasard (moy.) | Victoire du joueur attentif (médiane) | Premiers coups fatals (max) |', '|---|---|---|---|---|---|---|---|---|---|---|'];
  const first = res.from || 0, ws = ALL.slice(first, first + res.levels.length / 20);
  ws.forEach((w, k) => {
    const wi = first + k, ls = res.levels.slice(k * 20, k * 20 + 20), m = res.meta.slice(k * 20, k * 20 + 20);
    const pars = ls.map(l => l.par), cols = ls.map(l => new Set(l.tubes.flat()).size);
    const avg = a => a.reduce((x, y) => x + y, 0) / a.length;
    out.push(`| ${wi + 1} | ${w.name} | ${w.mech} | ${wi === 0 ? '4 (3 aux niveaux 1 à 4)' : w.cap} | ${w.empty}${w.short ? ' + 1 tube court' : ''} | ${Math.min(...cols)}-${Math.max(...cols)} | ${Math.min(...pars)} / ${median(pars)} / ${Math.max(...pars)} | ${median(m.map(x => x.d)).toFixed(0)} | ${(100 * avg(m.map(x => x.win))).toFixed(0)} % | ${(100 * median(m.map(x => x.att))).toFixed(0)} % | ${(100 * Math.max(...m.map(x => x.fatal))).toFixed(0)} % |`);
  });
  if (!res.daily.length) { out.push('', 'Difficulté par niveau : ' + res.meta.map(x => x.d.toFixed(0)).join(' ')); return out.join('\n'); }
  const dp = res.daily.map(l => l.par), dm = res.dailyMeta;
  out.push(`| Jour (120) | | 4 de haut, 2 vides | 4 | 2 | ${Math.min(...res.daily.map(l => new Set(l.tubes.flat()).size))}-${Math.max(...res.daily.map(l => new Set(l.tubes.flat()).size))} | ${Math.min(...dp)} / ${median(dp)} / ${Math.max(...dp)} | ${median(dm.map(x => x.d)).toFixed(0)} | ${(100 * Math.min(...dm.map(x => x.win))).toFixed(0)}-${(100 * Math.max(...dm.map(x => x.win))).toFixed(0)} % | n/a | ${(100 * Math.max(...dm.map(x => x.fatal))).toFixed(0)} % |`);
  out.push('', 'Difficulté par niveau : ' + res.meta.map(x => x.d.toFixed(0)).join(' '));
  return out.join('\n');
}

// ---- parallel work: pools, then optimal solutions ------------------------------------
function runJobs(jobs, nWorkers, label) {
  return new Promise((resolve, reject) => {
    if (!jobs.length) return resolve([]);
    const results = new Array(jobs.length);
    let next = 0, done = 0;
    const workers = [];
    const feed = w => {
      if (next >= jobs.length) return;
      w.__idx = next;
      w.postMessage(jobs[next++]);
    };
    for (let k = 0; k < Math.min(nWorkers, jobs.length); k++) {
      const w = new Worker(__filename);
      w.on('message', r => {
        results[w.__idx] = r;
        done++;
        if (done % 10 === 0 || done === jobs.length) console.error(`  ${label}: ${done}/${jobs.length}`);
        if (done === jobs.length) { workers.forEach(x => x.terminate()); resolve(results); } else feed(w);
      });
      w.on('error', reject);
      workers.push(w);
      feed(w);
    }
  });
}

if (!isMainThread) {
  parentPort.on('message', job => {
    if (job.kind === 'opt') parentPort.postMessage({ id: job.id, moves: optimize(job.tubes, job.caps, job.par) });
    else {
      const t0 = Date.now(), r = job.kind === 'daily' ? makeDailyPool(job) : makePool(job);
      if (process.env.GEN_LOG) console.error(`  ${job.id}: ${r.pool.length}/${job.tries} in ${((Date.now() - t0) / 1000).toFixed(0)} s (${r.attempts} attempts)`);
      parentPort.postMessage(r);
    }
  });
} else if (require.main === module) {
  (async () => {
    const t0 = Date.now();
    const jobsArg = process.argv.indexOf('--jobs');
    const jobs = jobsArg > 0 ? +process.argv[jobsArg + 1] : os.cpus().length;
    const EXT = process.argv.includes('--extend');   // worlds 11-15 only; levels 1-200 and the daily levels are read, never regenerated
    const file = path.join(__dirname, '..', 'games', 'tri-couleurs', 'index.html');
    const solFile = path.join(__dirname, 'solutions.json');
    const html0 = fs.readFileSync(file, 'utf8');
    const arrayOf = name => JSON.parse(new RegExp('var ' + name + '=(\\[[\\s\\S]*?\\]);').exec(html0)[1]);
    const usedBase = EXT ? arrayOf('LEVELS').concat(arrayOf('DAILY')).map(x => canon(decode(x))) : [];
    const specs = EXT ? poolSpecs(10, ALL.length) : poolSpecs(0, 10);
    console.error(`solving ${specs.length} pools on ${jobs} workers...`);
    // GEN_POOLS=<file>: development cache of the pools (tuning the selection without recomputing them)
    const cache = process.env.GEN_POOLS;
    let pools;
    if (cache && fs.existsSync(cache)) pools = JSON.parse(fs.readFileSync(cache, 'utf8'));
    else {
      pools = await runJobs(specs, jobs, 'pools');
      if (cache) fs.writeFileSync(cache, JSON.stringify(pools));
    }
    if (EXT) {
      // the difficulty of a candidate counts its reference solution: prove it for every candidate before choosing, so that the
      // chosen levels keep the numbers they were chosen with (the test recounts with the shortest solution)
      const todo = [];
      pools.forEach(p => p.pool.forEach(c => { if (!c.optimal && !c.exact) todo.push(c); }));
      if (todo.length) {
        console.error(`proving ${todo.length} candidate solutions...`);
        const done = await runJobs(todo.map((c, k) => ({ kind: 'opt', id: k, tubes: c.tubes, caps: c.caps, par: c.par })), jobs, 'candidates');
        done.forEach((r, k) => { const c = todo[k]; if (r.moves) { c.moves = r.moves; c.par = r.moves.length; } c.exact = true; c.d = difficulty(c.par, c.win); });
        if (cache) fs.writeFileSync(cache, JSON.stringify(pools));
      }
    }
    pools.forEach(p => { const s = specs.find(x => x.id === p.id); if (p.pool.length < s.tries) console.error(`WARNING pool ${p.id}: ${p.pool.length}/${s.tries} candidates after ${p.attempts} attempts`); });
    const res = EXT ? select(pools, 10, 15, usedBase, 90) : select(pools);
    // spec decision 4: shortest known solution as the star reference
    const all = res.levels.concat(res.daily);
    all.forEach(l => { l.par0 = l.par; });
    const shorter = await runJobs(all.map((l, k) => ({ kind: 'opt', id: k, tubes: l.tubes, caps: l.caps, par: l.par })), jobs, 'optimal');
    let improved = 0;
    shorter.forEach((r, k) => { if (r.moves) { all[k].moves = r.moves; all[k].par = r.moves.length; improved++; } });
    console.error(`${improved} of ${all.length} reference solutions shortened by the optimal search`);
    res.warnings.concat(check(res).map(x => 'CHECK ' + x)).forEach(w => console.error('WARNING ' + w));
    console.log(table(res));
    console.error(`done in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
    if (process.argv.includes('--write')) {
      const old = fs.existsSync(solFile) ? JSON.parse(fs.readFileSync(solFile, 'utf8')) : { levels: [], daily: [] };
      if (EXT) {
        const block = '/*MORE:BEGIN (worlds 11 to 15, generated by tools/gen-levels.js --extend, do not edit by hand)*/\n' +
          'var MORE=[\n' + res.levels.map(l => '  ' + JSON.stringify(encode(l))).join(',\n') + '\n];\n/*MORE:END*/';
        const re = /\/\*MORE:BEGIN[\s\S]*?\/\*MORE:END\*\//;
        const html1 = fs.readFileSync(file, 'utf8');   // read again: the file may have been edited during the long run
        fs.writeFileSync(file, re.test(html1) ? html1.replace(re, () => block) : html1.replace('/*LEVELS:END*/', () => '/*LEVELS:END*/\n' + block));
        fs.writeFileSync(solFile, JSON.stringify({ levels: old.levels.slice(0, 200).concat(res.levels.map(l => l.moves)), daily: old.daily }) + '\n');
      } else {
        const re = /\/\*LEVELS:BEGIN[\s\S]*?\/\*LEVELS:END\*\//;
        if (!re.test(html0)) throw new Error('LEVELS markers not found in ' + file);
        fs.writeFileSync(file, html0.replace(re, () => renderBlock(res)));
        fs.writeFileSync(solFile, JSON.stringify({ levels: res.levels.map(l => l.moves).concat(old.levels.slice(200)), daily: res.daily.map(l => l.moves) }) + '\n');
      }
      console.error('written: games/tri-couleurs/index.html and tools/solutions.json');
    }
  })().catch(e => { console.error(e); process.exit(1); });
}
module.exports = { attentiveWinRate, secondMoves, status, firstMoves, naiveWinRate, difficulty, mulberry32, randomLevel, looksGood, makePool, solve, optimize, verify, isWon, canMove, encode, decode, WORLDS };
