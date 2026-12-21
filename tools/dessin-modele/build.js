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
const MAXP = [4, 5, 5, 5, 6, 7, 7, 8, 8, 8, 9, 10, 10, 10, 11];
const GRID = [5, 6, 7, 8, 8, 8, 8, 9, 9, 9, 10, 10, 10, 10, 10];     // grid size per series (10x10 at most)
const LIMITS = { colours: 6, cells: 90, pieces: 12, bboxW: 7, bboxH: 6, minPiece: 2 };   // see docs/jeux/dessin-modele.md
const MINF = [0.6, 0.6, 0.6, 0.6, 0.8, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6, 0.75];   // pieces smaller than MINF*MAXP join a neighbour
const ROWS_UNTIL = 2;                               // series 1-2: row by row; then by parts of the drawing
// Stable identifiers: a drawing keeps its id for ever (saves are keyed by id, not by position). The default id is the
// slug of the name; LEGACY_IDS is the order of the first 100-drawing version, to migrate saves made with numbers.
const slug = n => n.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/œ/g, 'oe').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const LEGACY_IDS = ["un-plus", "une-fleche", "un-losange", "une-etoile", "un-coeur", "un-triangle", "un-rond", "une-cible", "un-carre", "un-damier", "une-banane", "un-citron", "une-carotte", "un-ananas", "une-poire", "une-pomme", "une-orange", "une-fraise", "une-pasteque", "un-kiwi", "une-tortue", "un-canard", "un-oiseau", "un-chien", "un-chat", "un-papillon", "un-lapin", "une-souris", "une-grenouille", "un-cochon", "une-baleine", "une-etoile-de-mer", "un-poisson", "un-parasol", "un-sous-marin", "un-crabe", "une-meduse", "un-seau", "une-pieuvre", "un-coffre", "une-chaise", "une-lampe", "un-parapluie", "une-bougie", "une-tasse", "un-lit", "une-pile-de-livres", "une-maison", "une-horloge", "un-cadre", "un-avion", "un-helicoptere", "un-bateau", "une-voiture", "un-tracteur", "un-train", "une-montgolfiere", "un-camion", "un-camion-de-pompiers", "un-bus", "un-cactus", "une-tulipe", "un-arc-en-ciel", "une-abeille", "un-soleil", "un-arbre", "une-montagne", "un-champignon", "un-tournesol", "une-coccinelle", "la-lune", "une-comete", "une-etoile-filante", "un-satellite", "un-extraterrestre", "une-fusee", "une-planete", "une-soucoupe", "un-astronaute", "la-terre", "une-glace", "des-ballons", "une-sucette", "une-boule-a-facettes", "un-chapeau-de-fete", "un-petit-gateau", "un-gateau", "une-guirlande", "une-couronne", "un-cadeau", "une-girafe", "un-dinosaure", "un-perroquet", "un-phare", "un-robot", "un-hibou", "une-licorne", "un-elephant", "un-chateau", "un-lion"];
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
    const wide = !fitsBox(c, w);
    if (c.length <= maxP && !wide) { out.push(c); continue; }
    const n = Math.max(Math.ceil(c.length / maxP), wide ? 2 : 1), tgt = Math.ceil(c.length / n), rem = new Set(c), mine = [];
    while (rem.size) {
      const s = Math.min(...rem), q = [s], p = [], inq = new Set([s]);
      while (q.length && p.length < tgt) { const j = q.shift(); if (p.length && !fitsBox(p.concat([j]), w)) continue; p.push(j); rem.delete(j); for (const k of nb(j, w, h)) if (rem.has(k) && !inq.has(k)) { inq.add(k); q.push(k); } }
      mine.push(p);
    }
    // tiny leftovers join the neighbouring chunk of the same region when the size allows
    for (let a = mine.length - 1; a > 0; a--) {
      if (mine[a].length >= 3) continue;
      const hit = mine.slice(0, a).findIndex(p => p.length + mine[a].length <= maxP && fitsBox(p.concat(mine[a]), w) && p.some(j => nb(j, w, h).some(k => mine[a].includes(k))));
      if (hit >= 0) { mine[hit] = mine[hit].concat(mine[a]); mine.splice(a, 1); }
    }
    out.push(...mine);
  }
  return out;
}
const bbox = (cells, w) => {
  let x0 = w, x1 = 0, y0 = 1e9, y1 = 0;
  cells.forEach(j => { const x = j % w, y = (j / w) | 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); });
  return [x1 - x0 + 1, y1 - y0 + 1];
};
const fitsBox = (cells, w) => { const b = bbox(cells, w); return b[0] <= LIMITS.bboxW && b[1] <= LIMITS.bboxH; };
// Merges the piece `a` (smallest first) into a neighbouring piece. cap = largest merged size allowed.
function mergeInto(pcs, w, h, a, cap) {
  const adj = (x, y) => x.some(j => nb(j, w, h).some(k => y.includes(k)));
  let best = null;
  pcs.forEach((q, b) => {
    if (a === b || pcs[a].length + q.length > cap || !adj(pcs[a], q)) return;
    if (!fitsBox(pcs[a].concat(q), w)) return;
    const score = q.length;
    if (!best || score < best.score) best = { b, score };
  });
  if (!best) return false;
  const lo = Math.min(a, best.b), hi = Math.max(a, best.b);
  pcs[lo] = pcs[lo].concat(pcs[hi]).sort((x, y) => x - y);
  pcs.splice(hi, 1);
  return true;
}
// Last resort for a lone cell whose neighbours are all full: it takes one cell from a neighbouring piece
// (a cell that leaves that piece in one block), so both pieces have at least two cells.
function stealCell(pcs, w, h, i) {
  const c = pcs[i][0];
  for (const j of nb(c, w, h)) {
    const b = pcs.findIndex((p, k) => k !== i && p.includes(j));
    if (b < 0 || pcs[b].length < 3) continue;
    const rest = pcs[b].filter(x => x !== j);
    if (!connected(rest, w, h) || !fitsBox(pcs[i].concat([j]), w)) continue;
    pcs[b] = rest; pcs[i] = pcs[i].concat([j]).sort((x, y) => x - y);
    return true;
  }
  return false;
}
// Small pieces join a neighbour while the result stays within maxP; then no piece of one cell is left and the
// number of pieces stays within the limit (merging the smallest ones first).
function mergeSmall(pcs, w, h, maxP, minP, name) {
  const smallest = () => pcs.reduce((m, p, i) => p.length < pcs[m].length ? i : m, 0);
  for (let guard = 0; guard < 200; guard++) {                       // soft pass
    const a = pcs.findIndex(p => p.length < minP); if (a < 0) break;
    const i = pcs.reduce((m, p, k) => p.length < minP && (m < 0 || p.length < pcs[m].length) ? k : m, -1);
    if (!mergeInto(pcs, w, h, i, maxP + (pcs[i].length === 1 ? 2 : 0) > 12 ? 12 : maxP + (pcs[i].length === 1 ? 2 : 0))) break;
  }
  for (let guard = 0; guard < 200; guard++) {                       // hard pass: nothing below the minimum
    const i = pcs.findIndex(p => p.length < LIMITS.minPiece); if (i < 0) break;
    if (!mergeInto(pcs, w, h, i, 12) && !stealCell(pcs, w, h, i)) throw new Error(name + ': a piece of one cell cannot be merged at (' + (pcs[i][0] % w) + ',' + ((pcs[i][0] / w) | 0) + ')');
  }
  for (let guard = 0; pcs.length > LIMITS.pieces && guard < 200; guard++) {
    const order = pcs.map((p, i) => i).sort((x, y) => pcs[x].length - pcs[y].length);
    if (!order.some(i => mergeInto(pcs, w, h, i, 12))) throw new Error(name + ': ' + pcs.length + ' pieces, cannot go below');
  }
  return pcs;
}
function connected(cells, w, h) {
  const s = new Set(cells), seen = new Set([cells[0]]), q = [cells[0]];
  while (q.length) { const j = q.shift(); for (const k of nb(j, w, h)) if (s.has(k) && !seen.has(k)) { seen.add(k); q.push(k); } }
  return seen.size === cells.length;
}

function build() {
  const out = [], stats = [], issues = [];
  SERIES.forEach((S, si) => {
    const items = S.items.map(d => ({ d, rows: expand(d, S.w) }));
    items.forEach(it => { it.count = it.rows.join('').split('').filter(c => c !== '.').length; });
    items.sort((a, b) => a.count - b.count);
    items.forEach(({ d, rows }) => {
      try {
      if (S.w !== GRID[si]) throw new Error(`${S.name}: grid ${S.w}, want ${GRID[si]}`);
      if (rows.length !== S.w) throw new Error(`${d.name}: ${rows.length} rows, want ${S.w}`);
      rows.forEach((r, y) => { if (r.length !== S.w) throw new Error(`${d.name}: row ${y} has ${r.length} chars, want ${S.w}`); });
      const flat = rows.join(''), pal = [];
      for (const c of flat) { if (c === '.') continue; if (!PALETTE[c]) throw new Error(`${d.name}: unknown letter ${c}`); if (!pal.includes(c)) pal.push(c); }
      if (pal.length < 2 || pal.length > LIMITS.colours) throw new Error(`${d.name}: ${pal.length} colours`);
      const g = flat.split('').map(c => c === '.' ? -1 : pal.indexOf(c));
      const lone = []; g.forEach((v, i) => { if (v >= 0 && !nb(i, S.w, S.w).some(k => g[k] >= 0)) lone.push(`(${i % S.w},${(i / S.w) | 0})`); });
      if (lone.length) throw new Error(`${d.name}: isolated cell ${lone.join(' ')}`);
      let pcs = si < ROWS_UNTIL ? rowPieces(g, S.w, S.w, MAXP[si]) : partPieces(g, S.w, S.w, MAXP[si]);
      pcs = mergeSmall(pcs, S.w, S.w, MAXP[si], Math.ceil(MAXP[si] * MINF[si]), d.name);
      if (si >= ROWS_UNTIL) pcs.sort((x, y) => Math.min(...x) - Math.min(...y));   // parts are played from the top of the drawing down
      if (pcs.length > LIMITS.pieces) throw new Error(`${d.name}: ${pcs.length} pieces`);
      const nc = flat.replace(/\./g, '').length; if (nc > LIMITS.cells || nc < 8) throw new Error(`${d.name}: ${nc} cells`);
      pcs.forEach(p => { if (!fitsBox(p, S.w)) throw new Error(`${d.name}: a piece does not fit the loupe (${bbox(p, S.w)} cells ${p.join(',')})`); });
      const pid = new Array(flat.length).fill('.');
      pcs.forEach((p, k) => p.forEach(j => { pid[j] = B36[k]; }));
      pcs.forEach(p => { if (!connected(p, S.w, S.w)) throw new Error(`${d.name}: a piece is not contiguous`); });
      out.push([d.name, S.w, pal.join(''), g.map(v => v < 0 ? '.' : v).join(''), pid.join(''), d.id || slug(d.name)]);
      stats.push({ series: si + 1, name: d.name, w: S.w, colours: pal.length, cells: flat.replace(/\./g, '').length, pieces: pcs.length, maxPiece: Math.max(...pcs.map(p => p.length)), minPiece: Math.min(...pcs.map(p => p.length)) });
      } catch (e) { issues.push(`S${si + 1} ${e.message}`); }
    });
  });
  const ids = out.map(r => r[5]);
  ids.forEach((id, i) => { if (ids.indexOf(id) !== i) issues.push('duplicate id ' + id); });
  LEGACY_IDS.forEach(id => { if (!ids.includes(id)) issues.push('legacy id missing: ' + id); });
  return { out, stats, issues };
}

if (require.main === module) {
  const { out, stats, issues } = build();
  if (issues.length) { console.log('PROBLEMS:\n  ' + issues.join('\n  ')); if (!process.argv.includes('--check')) process.exit(1); }
  const pal = {}; Object.keys(PALETTE).forEach(k => { pal[k] = PALETTE[k]; });
  const names = SERIES.map(s => s.name);
  const block = '/*DATA*/\nconst PAL=' + JSON.stringify(pal) + ';\nconst SERIES=' + JSON.stringify(names) + ';\nconst LEGACY=' + JSON.stringify(LEGACY_IDS) + ';\nconst DATA=[\n' + out.map(r => JSON.stringify(r)).join(',\n') + '\n];\n/*END*/';
  if (process.argv.includes('--check')) {
    const per = {}; stats.forEach(s => { (per[s.series] = per[s.series] || []).push(s); });
    for (const k in per) {
      const a = per[k], m = f => (a.reduce((t, s) => t + f(s), 0) / a.length).toFixed(1), cs = a.map(s => s.cells);
      console.log(`S${k} ${SERIES[k - 1].name} (${GRID[k - 1]}x${GRID[k - 1]}): ${a.length} dessins, cases ${m(s => s.cells)} [${Math.min(...cs)}..${Math.max(...cs)}], couleurs ${m(s => s.colours)}, morceaux ${m(s => s.pieces)} (max ${Math.max(...a.map(s => s.pieces))}), taille moy ${m(s => s.cells / s.pieces)}, max ${Math.max(...a.map(s => s.maxPiece))}`);
      if (process.argv.includes('-v')) console.log('   ' + a.map(s => `${s.name.replace(/^(Un|Une|Des|Du|La|Le) /, '')}:${s.cells}/${s.colours}c/${s.pieces}p`).join('  '));
    }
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
module.exports = { build, PALETTE, LEGACY_IDS };
