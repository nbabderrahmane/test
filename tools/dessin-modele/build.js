'use strict';
/*
 * Builds the data block of games/dessin-modele/index.html from tools/dessin-modele/art.js.
 *   node tools/dessin-modele/build.js            rewrites the data block of the game (between the DATA and END markers)
 *   node tools/dessin-modele/build.js --check    only validates and prints statistics
 * A drawing is stored as [name, width, palette letters, colour indices ('.' = empty), piece ids ('.' = empty)]
 * (one character per cell, base-36 piece ids, pieces numbered in play order).
 */
const fs = require('node:fs');
const path = require('node:path');
const SERIES = require('./art');
const FILE = path.join(__dirname, '..', '..', 'games', 'dessin-modele', 'index.html');

// letter -> [French name, hex colour, symbol]
const PALETTE = {
  R: ['rouge', '#E5383B', 'circle'], O: ['orange', '#F9892B', 'square'], Y: ['jaune', '#FFD23F', 'triangle'],
  G: ['vert', '#3FA34D', 'diamond'], L: ['vert clair', '#A5D86A', 'ring'], F: ['vert foncé', '#1F6B3A', 'hsquare'],
  B: ['bleu', '#2A63D4', 'star'], C: ['bleu clair', '#58C4F0', 'plus'], P: ['violet', '#8E4EC6', 'heart'],
  K: ['rose', '#F58FB4', 'cross'], N: ['marron', '#8A5A2E', 'hexagon'], W: ['blanc', '#FFFFFF', 'bar'],
  D: ['noir', '#2B2F3A', 'dtri'], E: ['gris', '#A8B0BC', 'moon'], T: ['beige', '#EBCF8F', 'dots'],
};
const MAXP = [4, 5, 5, 6, 7, 8, 9, 10, 10, 12];
const MINF = [0.6, 0.6, 0.6, 0.8, 0.6, 0.6, 0.6, 0.6, 0.6, 0.75];   // pieces smaller than MINF*MAXP join a neighbour
const ROWS_UNTIL = 2;                               // series 1-2: row by row; then by parts of the drawing
const B36 = '0123456789abcdefghijklmnopqrstuvwxyz';

function expand(d, w) {
  return d.rows.map(r => {
    if (!d.sym) return r;
    const m = w % 2 ? r.slice(0, -1) : r;
    return r + m.split('').reverse().join('');
  });
}
const nb = (i, w, h) => {
  const x = i % w, y = (i / w) | 0, o = [];
  if (y > 0) o.push(i - w); if (x > 0) o.push(i - 1); if (x < w - 1) o.push(i + 1); if (y < h - 1) o.push(i + w);
  return o;
};
// Row by row, in a snake (left to right, then right to left...): consecutive cells stay side by side, so a piece
// may bend round the end of a row. Chains of cells are cut into balanced pieces of at most maxP cells.
function rowPieces(g, w, h, maxP) {
  const seq = [];
  for (let y = 0; y < h; y++) for (let k = 0; k < w; k++) { const x = y % 2 ? w - 1 - k : k, i = y * w + x; if (g[i] >= 0) seq.push(i); }
  const chains = []; let cur = [];
  seq.forEach(i => {
    const last = cur[cur.length - 1];
    if (cur.length && !nb(last, w, h).includes(i)) { chains.push(cur); cur = []; }
    cur.push(i);
  });
  if (cur.length) chains.push(cur);
  const out = [];
  chains.forEach(c => {
    const n = Math.ceil(c.length / maxP);
    for (let k = 0, s = 0; k < n; k++) { const sz = Math.floor((c.length + k) / n); out.push(c.slice(s, s + sz)); s += sz; }
  });
  return out;
}
function partPieces(g, w, h, maxP) {
  const seen = new Array(w * h).fill(false), comps = [];
  for (let i = 0; i < w * h; i++) {
    if (g[i] < 0 || seen[i]) continue;
    const q = [i], c = []; seen[i] = true;
    while (q.length) { const j = q.shift(); c.push(j); for (const k of nb(j, w, h)) if (!seen[k] && g[k] === g[i]) { seen[k] = true; q.push(k); } }
    comps.push(c.sort((a, b) => a - b));
  }
  comps.sort((a, b) => b.length - a.length || a[0] - b[0]);
  const out = [];
  for (const c of comps) {
    if (c.length <= maxP) { out.push(c); continue; }
    const n = Math.ceil(c.length / maxP), tgt = Math.ceil(c.length / n), rem = new Set(c), mine = [];
    while (rem.size) {
      const s = Math.min(...rem), q = [s], p = [], inq = new Set([s]);
      while (q.length && p.length < tgt) { const j = q.shift(); p.push(j); rem.delete(j); for (const k of nb(j, w, h)) if (rem.has(k) && !inq.has(k)) { inq.add(k); q.push(k); } }
      mine.push(p);
    }
    // tiny leftovers join the neighbouring chunk of the same region when the size allows
    for (let a = mine.length - 1; a > 0; a--) {
      if (mine[a].length >= 3) continue;
      const hit = mine.slice(0, a).findIndex(p => p.length + mine[a].length <= maxP && p.some(j => nb(j, w, h).some(k => mine[a].includes(k))));
      if (hit >= 0) { mine[hit] = mine[hit].concat(mine[a]); mine.splice(a, 1); }
    }
    out.push(...mine);
  }
  return out;
}
// Small pieces join a neighbouring piece (any colour) while the result stays within maxP.
function mergeSmall(pcs, w, h, maxP, minP) {
  const adj = (a, b) => a.some(j => nb(j, w, h).some(k => b.includes(k)));
  for (;;) {
    let best = null;
    pcs.forEach((p, a) => {
      if (p.length >= minP) return;
      pcs.forEach((q, b) => {
        if (a === b || p.length + q.length > Math.min(12, maxP + (p.length === 1 ? 2 : 0)) || !adj(p, q)) return;
        const score = p.length * 100 + q.length;
        if (!best || score < best.score) best = { a, b, score };
      });
    });
    if (!best) return pcs;
    const lo = Math.min(best.a, best.b), hi = Math.max(best.a, best.b);
    pcs[lo] = pcs[lo].concat(pcs[hi]).sort((x, y) => x - y);
    pcs.splice(hi, 1);
  }
}
function connected(cells, w, h) {
  const s = new Set(cells), seen = new Set([cells[0]]), q = [cells[0]];
  while (q.length) { const j = q.shift(); for (const k of nb(j, w, h)) if (s.has(k) && !seen.has(k)) { seen.add(k); q.push(k); } }
  return seen.size === cells.length;
}

function build() {
  const out = [], stats = [];
  SERIES.forEach((S, si) => {
    const items = S.items.map(d => ({ d, rows: expand(d, S.w) }));
    items.forEach(it => { it.count = it.rows.join('').split('').filter(c => c !== '.').length; });
    items.sort((a, b) => a.count - b.count);
    items.forEach(({ d, rows }) => {
      if (rows.length !== S.w) throw new Error(`${d.name}: ${rows.length} rows, want ${S.w}`);
      rows.forEach((r, y) => { if (r.length !== S.w) throw new Error(`${d.name}: row ${y} has ${r.length} chars, want ${S.w}`); });
      const flat = rows.join(''), pal = [];
      for (const c of flat) { if (c === '.') continue; if (!PALETTE[c]) throw new Error(`${d.name}: unknown letter ${c}`); if (!pal.includes(c)) pal.push(c); }
      if (pal.length < 2 || pal.length > 7) throw new Error(`${d.name}: ${pal.length} colours`);
      const g = flat.split('').map(c => c === '.' ? -1 : pal.indexOf(c));
      let pcs = si < ROWS_UNTIL ? rowPieces(g, S.w, S.w, MAXP[si]) : partPieces(g, S.w, S.w, MAXP[si]);
      pcs = mergeSmall(pcs, S.w, S.w, MAXP[si], Math.ceil(MAXP[si] * MINF[si]));
      if (si >= ROWS_UNTIL) pcs.sort((x, y) => Math.min(...x) - Math.min(...y));   // parts are played from the top of the drawing down
      if (pcs.length > 36) throw new Error(`${d.name}: ${pcs.length} pieces`);
      const pid = new Array(flat.length).fill('.');
      pcs.forEach((p, k) => p.forEach(j => { pid[j] = B36[k]; }));
      pcs.forEach(p => { if (!connected(p, S.w, S.w)) throw new Error(`${d.name}: a piece is not contiguous`); });
      out.push([d.name, S.w, pal.join(''), g.map(v => v < 0 ? '.' : v).join(''), pid.join('')]);
      stats.push({ series: si + 1, name: d.name, w: S.w, colours: pal.length, cells: flat.replace(/\./g, '').length, pieces: pcs.length, maxPiece: Math.max(...pcs.map(p => p.length)), minPiece: Math.min(...pcs.map(p => p.length)) });
    });
  });
  return { out, stats };
}

if (require.main === module) {
  const { out, stats } = build();
  const pal = {}; Object.keys(PALETTE).forEach(k => { pal[k] = PALETTE[k]; });
  const names = SERIES.map(s => s.name);
  const block = '/*DATA*/\nconst PAL=' + JSON.stringify(pal) + ';\nconst SERIES=' + JSON.stringify(names) + ';\nconst DATA=[\n' + out.map(r => JSON.stringify(r)).join(',\n') + '\n];\n/*END*/';
  if (process.argv.includes('--check')) {
    const per = {}; stats.forEach(s => { (per[s.series] = per[s.series] || []).push(s); });
    const small = stats.filter(s => s.minPiece < 2).map(s => s.name);
    if (small.length) console.log('pieces of one cell in:', small.join(', '));
    for (const k in per) { const a = per[k], m = f => (a.reduce((t, s) => t + f(s), 0) / a.length).toFixed(1); console.log(`S${k} ${SERIES[k - 1].name}: ${a.length} dessins, cases ${m(s => s.cells)}, couleurs ${m(s => s.colours)}, morceaux ${m(s => s.pieces)}, taille moy ${m(s => s.cells / s.pieces)}, max ${Math.max(...a.map(s => s.maxPiece))}`); }
    console.log('total', out.length, 'bytes', block.length);
  } else {
    let src = fs.readFileSync(FILE, 'utf8');
    const i = src.indexOf('/*DATA*/'), j = src.indexOf('/*END*/');
    if (i < 0 || j < 0) throw new Error('markers missing in game file');
    src = src.slice(0, i) + block + src.slice(j + 7);
    fs.writeFileSync(FILE, src);
    console.log('written', out.length, 'drawings,', block.length, 'bytes of data');
  }
}
module.exports = { build, PALETTE };
