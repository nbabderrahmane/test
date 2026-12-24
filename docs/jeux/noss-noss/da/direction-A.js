/* Noss-Noss, art direction A: self-contained drawing source (no image, no font, no request).
   Render: load this file in a page, then DIR.journee(q) | DIR.carte(q) | DIR.histoire(q) | DIR.details(q)
   returns a canvas (320x568 at scale 3). q: 1 = fast, 2 = final quality (direction A only).
   Mock-up code for choosing a look, not production code. */
'use strict';
/* Lettres dessinees : squelettes (cap 0..10, ligne de base 10, descendante 13) traces par trois plumes.
   Aucune police externe. Une chaine = une liste de traits M L C E(llipse) D(point). */
const GL = {
A:[7,'M0 10 L3.5 0 L7 10 M1.3 6.8 L5.7 6.8'],B:[6,'M0 0 L0 10 L3 10 C7 10 7 4.8 3 4.8 L0 4.8 M3 4.8 C6.2 4.8 6.2 0 3 0 L0 0'],
C:[7,'M7 1.9 C5.4 -.9 0 -.8 0 5 C0 10.8 5.4 10.9 7 8.1'],D:[6.8,'M0 0 L0 10 L2.4 10 C8.2 10 8.2 0 2.4 0 L0 0'],
E:[5.2,'M5.2 0 L0 0 L0 10 L5.2 10 M0 4.8 L4.4 4.8'],F:[5,'M5 0 L0 0 L0 10 M0 4.8 L4.2 4.8'],G:[7.2,'M6.9 1.9 C5.3 -.9 0 -.8 0 5 C0 11 7.2 11 7.2 5.8 L4 5.8'],
H:[6.4,'M0 0 L0 10 M6.4 0 L6.4 10 M0 4.8 L6.4 4.8'],I:[0,'M0 0 L0 10'],J:[4.2,'M4.2 0 L4.2 7 C4.2 10.8 .6 10.8 0 8.2'],K:[6,'M0 0 L0 10 M5.7 0 L0 5.9 M2.2 3.8 L6 10'],
L:[4.8,'M0 0 L0 10 L4.8 10'],M:[8,'M0 10 L.6 0 L4 7 L7.4 0 L8 10'],N:[6.6,'M0 10 L0 0 L6.6 10 L6.6 0'],O:[7.8,'E3.9 5 3.9 5'],P:[5.8,'M0 10 L0 0 L3 0 C6.8 0 6.8 5.4 3 5.4 L0 5.4'],
Q:[7.8,'E3.9 5 3.9 5 M5 7.4 L7.8 10.6'],R:[6,'M0 10 L0 0 L3 0 C6.6 0 6.6 5.1 3 5.1 L0 5.1 M3 5.1 L6 10'],S:[5.8,'M5.4 1.7 C4.2 -.8 .3 -.4 .3 2.6 C.3 5.8 5.8 4.4 5.8 7.5 C5.8 10.7 1.2 10.8 0 8'],
T:[6.6,'M0 0 L6.6 0 M3.3 0 L3.3 10'],U:[6.4,'M0 0 L0 6.4 C0 11.2 6.4 11.2 6.4 6.4 L6.4 0'],V:[6.8,'M0 0 L3.4 10 L6.8 0'],W:[9.6,'M0 0 L2.5 10 L4.8 1.4 L7.1 10 L9.6 0'],
X:[6.4,'M0 0 L6.4 10 M6.4 0 L0 10'],Y:[6.6,'M0 0 L3.3 5 L6.6 0 M3.3 5 L3.3 10'],Z:[6,'M0 0 L6 0 L0 10 L6 10'],
a:[5.6,'E2.8 6.9 2.8 3.1 M5.6 3.8 L5.6 10'],b:[5.8,'M0 0 L0 10 E2.9 6.9 2.9 3.1'],c:[5.1,'M5.1 5 C4 3.2 0 3 0 6.9 C0 10.8 4 10.6 5.1 8.8'],d:[5.8,'M5.8 0 L5.8 10 E2.9 6.9 2.9 3.1'],
e:[5.7,'M.1 6.8 L5.7 6.8 C5.7 2.7 0 2.6 0 6.9 C0 10.9 4.2 10.7 5.4 8.7'],f:[3.6,'M3.9 .4 C2.6 -.5 1.5 .4 1.5 2 L1.5 10 M0 4 L3.6 4'],g:[5.8,'E2.9 6.8 2.9 3 M5.8 3.8 L5.8 10.4 C5.8 13.8 1.4 13.8 .5 12.1'],
h:[5,'M0 0 L0 10 M0 6.4 C0 2.9 5 2.7 5 6.2 L5 10'],i:[0,'M0 3.8 L0 10 D0 1.2'],j:[1.4,'M1.4 3.8 L1.4 11 C1.4 13 .4 13.3 -.8 12.9 D1.4 1.2'],k:[5,'M0 0 L0 10 M4.6 3.8 L0 7.4 M1.7 6.1 L5 10'],l:[0,'M0 0 L0 10'],
m:[8,'M0 3.8 L0 10 M0 6.2 C0 2.9 4 2.8 4 6 L4 10 M4 6.2 C4 2.9 8 2.8 8 6 L8 10'],n:[5,'M0 3.8 L0 10 M0 6.4 C0 2.9 5 2.7 5 6.2 L5 10'],o:[6,'E3 6.9 3 3.1'],p:[5.8,'M0 3.8 L0 13.2 E2.9 6.9 2.9 3.1'],q:[5.8,'M5.8 3.8 L5.8 13.2 E2.9 6.9 2.9 3.1'],
r:[3.2,'M0 3.8 L0 10 M0 6.6 C0 4.2 1.6 3.4 3.2 4'],s:[4.8,'M4.5 4.8 C3.5 3.4 .3 3.3 .3 5.3 C.3 7.3 4.8 6.4 4.8 8.4 C4.8 10.6 1 10.5 0 8.9'],t:[3.8,'M1.5 1.4 L1.5 8.2 C1.5 10 2.7 10.2 3.9 9.8 M0 3.9 L3.7 3.9'],
u:[5,'M0 3.8 L0 7.5 C0 11 5 10.8 5 7.3 M5 3.8 L5 10'],v:[5.4,'M0 3.8 L2.7 10 L5.4 3.8'],w:[8,'M0 3.8 L2 10 L4 4.6 L6 10 L8 3.8'],x:[5,'M0 3.8 L5 10 M5 3.8 L0 10'],y:[5.4,'M0 3.8 L2.8 9.8 M5.4 3.8 L2.4 11.6 C1.9 13 1 13.3 0 13'],z:[4.8,'M0 3.8 L4.8 3.8 L0 10 L4.8 10'],
0:[6.2,'E3.1 5 3.1 5'],1:[2.8,'M0 2.2 L2.6 0 L2.6 10'],2:[5.8,'M.2 2.8 C.4 -.9 5.8 -.9 5.6 2.8 C5.5 5 2 7 0 10 L5.8 10'],3:[5.6,'M.2 0 L5 0 L2.4 3.8 C6.6 3.8 6.6 10 2.6 10 C1.3 10 .5 9.3 0 8.4'],4:[6.4,'M4.7 10 L4.7 0 L0 7 L6.4 7'],
5:[5.6,'M5.1 0 L1 0 L.5 4.4 C2 3.4 5.6 3.4 5.6 6.8 C5.6 10.8 1 10.8 0 8.6'],6:[5.8,'M4.8 0 C2.6 1 0 4 0 7 E2.9 7 2.9 3'],7:[5.6,'M0 0 L5.6 0 L2 10'],8:[5.8,'E2.9 2.4 2.4 2.4 E2.9 7.4 2.9 2.6'],9:[5.8,'M1 10 C3.2 9 5.8 6 5.8 3 E2.9 3 2.9 3'],
' ':[2.6,''],'.':[0,'D0 9.6'],',':[.8,'M.7 9.2 L0 11.4'],':':[0,'D0 5 D0 9.6'],'!':[0,'M0 0 L0 6.8 D0 9.6'],'?':[4.8,'M0 2 C.6 -.8 4.8 -.6 4.8 2.4 C4.8 4.6 2.4 4.6 2.4 7 D2.4 9.6'],"'":[.4,'M.4 0 L0 2.4'],'-':[3.4,'M0 6 L3.4 6'],'+':[5.4,'M0 5.4 L5.4 5.4 M2.7 2.7 L2.7 8.1'],
'×':[4.4,'M0 3.4 L4.4 7.8 M4.4 3.4 L0 7.8'],'·':[0,'D0 6'],'/':[4,'M0 11 L4 -1'],'≈':[5.6,'M0 5 C1.8 3 3.6 6.6 5.6 4.6 M0 8 C1.8 6 3.6 9.6 5.6 7.6'],'«':[4,'M2 4.6 L.2 7 L2 9.4 M4.2 4.6 L2.4 7 L4.2 9.4'],'»':[4,'M0 4.6 L1.8 7 L0 9.4 M2.2 4.6 L4 7 L2.2 9.4'],'%':[7,'E1.4 2 1.4 2 M6.4 0 L.8 10 E5.8 8 1.4 2'],'→':[6.4,'M0 6 L6 6 M3.6 3.4 L6.2 6 L3.6 8.6']
};
(function () {
  const acc = { é:'eA', è:'eG', ê:'eH', à:'aG', â:'aH', ù:'uG', û:'uH', ô:'oH', î:'ıH', ç:'cC', É:'EA', À:'AG', ë:'eT', ï:'ıT' };
  GL['ı'] = [0, 'M0 3.8 L0 10'];
  for (const k in acc) {
    const [b, m] = acc[k], [w, p] = GL[b], x = w / 2, up = b === b.toUpperCase() && b !== 'ı' ? -3.4 : 0, y = v => (v + up).toFixed(1);
    GL[k] = [w, p + { A:` M${x-.5} ${y(2.4)} L${x+1} ${y(.4)}`, G:` M${x-1} ${y(.4)} L${x+.5} ${y(2.4)}`, H:` M${x-1.5} ${y(2.3)} L${x} ${y(.6)} L${x+1.5} ${y(2.3)}`, C:` M${x+.3} 10 L${x} 11.2 C${x+1.8} 11 ${x+1.4} 13 ${x-.6} 12.7`, T:` D${x-1.2} 1.4 D${x+1.2} 1.4` }[m]];
  }
  GL['’'] = GL["'"]; GL['–'] = GL['-'];
})();
const _gc = {};
/* glyphe -> polylignes [[x,y],...] ; un point = polyligne d'un seul point */
function strokes(ch) {
  if (_gc[ch]) return _gc[ch];
  const g = GL[ch] || GL['·'], out = []; let cur = null, m;
  const re = /([MLCED])([^MLCED]*)/g;
  while ((m = re.exec(g[1]))) {
    const n = (m[2].match(/-?\d*\.?\d+/g) || []).map(Number);
    if (m[1] === 'M') out.push(cur = [[n[0], n[1]]]);
    else if (m[1] === 'L') cur.push([n[0], n[1]]);
    else if (m[1] === 'D') out.push([[n[0], n[1]]]);
    else if (m[1] === 'E') { const c = []; for (let i = 0; i <= 28; i++) { const a = -Math.PI / 2 + .35 + i / 28 * Math.PI * -2; c.push([n[0] + Math.cos(a) * n[2], n[1] + Math.sin(a) * n[3]]); } out.push(c); }
    else { const p = cur[cur.length - 1]; for (let i = 1; i <= 12; i++) { const t = i / 12, u = 1 - t; cur.push([u*u*u*p[0]+3*u*u*t*n[0]+3*u*t*t*n[2]+t*t*t*n[4], u*u*u*p[1]+3*u*u*t*n[1]+3*u*t*t*n[3]+t*t*t*n[5]]); } }
  }
  return _gc[ch] = out;
}
/* met une ligne en place : renvoie {w, poly} ; sp = approche */
function layout(s, size, o = {}) {
  const k = size / 10, sp = o.sp === undefined ? 2.3 : o.sp, cond = o.cond || 1, poly = []; let x = 0;
  for (const ch of s) { const g = GL[ch] || GL['·']; for (const p of strokes(ch)) poly.push(p.map(q => [(x + q[0] * cond) * k, q[1] * k])); x += g[0] * cond + (ch === ' ' ? 1 : sp); }
  return { w: Math.max(0, x - sp) * k, poly };
}
/* c.text : o = {size, al:'l|c|r', wt, pen:'mono|brush|bille', col, sp, cond, slant, rot, cap} ; y = ligne de base */
function letter(c, s, x, y, o) {
  const size = o.size, L = layout(s, size, o), wt = (o.wt || .16) * size;
  c.save(); c.translate(x, y); if (o.rot) c.rotate(o.rot);
  if (o.slant) c.transform(1, 0, -o.slant, 1, 0, 0);
  c.translate(o.al === 'c' ? -L.w / 2 : o.al === 'r' ? -L.w : 0, -size);
  c.strokeStyle = c.fillStyle = o.col; c.lineCap = o.cap || 'round'; c.lineJoin = o.cap === 'butt' ? 'miter' : 'round'; c.miterLimit = 3;
  for (const p of L.poly) {
    if (p.length === 1) { c.beginPath(); if (o.cap === 'butt') c.rect(p[0][0] - wt * .55, p[0][1] - wt * .55, wt * 1.1, wt * 1.1); else c.arc(p[0][0], p[0][1], wt * .62, 0, 7); c.fill(); continue; }
    if (o.pen === 'brush') {           // pinceau plat : balayage d'un bec incline
      const a = o.nib === undefined ? -.5 : o.nib, nx = Math.cos(a) * wt / 2, ny = Math.sin(a) * wt / 2; c.lineWidth = wt * (o.thin || .42);
      for (let i = 1; i < p.length; i++) { const [ax, ay] = p[i - 1], [bx, by] = p[i]; c.beginPath(); c.moveTo(ax - nx, ay - ny); c.lineTo(ax + nx, ay + ny); c.lineTo(bx + nx, by + ny); c.lineTo(bx - nx, by - ny); c.closePath(); c.fill(); c.stroke(); }
    } else { c.lineWidth = wt; c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.stroke(); }
  }
  c.restore(); return L.w;
}
function rng(a) { return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
/* Direction A - La maquette au couchant.
   Petit moteur 3D logiciel : triangles -> tampon de profondeur -> soleil (ombres douces) + ciel (occlusion) -> canvas 2D.
   Tout est cuit une fois par scene et par moment de la journee ; ensuite le jeu ne fait que copier l'image. */
const hex = h => [1, 3, 5].map(i => Math.pow(parseInt(h.substr(i, 2), 16) / 255, 2.2));
const mixc = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const M = { MAT: 0, PLASTER: 1, ASPHALT: 2, PAVE: 3, GLOW: 4, GLASS: 5, LEAF: 6, WOOD: 7, METAL: 8, TILE: 9, CLOTH: 10, SAND: 11 };
class Scene {
  constructor() { this.v = []; this.f = []; this.st = [[1, 0, 0, 1, 0, 0, 0, 1]]; this.lights = []; this.seg = 1; }
  push(x, y, z, rot = 0, s = 1) { const [a, b, c, d, e, f, g, k] = this.st[this.st.length - 1], cs = Math.cos(rot) * s, sn = Math.sin(rot) * s; this.st.push([a*cs+b*sn, -a*sn+b*cs, c*cs+d*sn, -c*sn+d*cs, e+a*x+b*y, f+c*x+d*y, g+z*k, k*s]); }
  pop() { this.st.pop(); }
  T(p) { const m = this.st[this.st.length - 1]; return [m[0]*p[0]+m[1]*p[1]+m[4], m[2]*p[0]+m[3]*p[1]+m[5], m[6]+p[2]*m[7]]; }
  tri(a, b, c, col, mat = 0, n) {
    a = this.T(a); b = this.T(b); c = this.T(c);
    if (!n) { const u = [b[0]-a[0], b[1]-a[1], b[2]-a[2]], w = [c[0]-a[0], c[1]-a[1], c[2]-a[2]]; n = [u[1]*w[2]-u[2]*w[1], u[2]*w[0]-u[0]*w[2], u[0]*w[1]-u[1]*w[0]]; }
    const l = Math.hypot(...n) || 1; this.v.push(...a, ...b, ...c); this.f.push(n[0]/l, n[1]/l, n[2]/l, col[0], col[1], col[2], mat);
  }
  quad(a, b, c, d, col, mat) { this.tri(a, b, c, col, mat); this.tri(a, c, d, col, mat); }
  box(x0, y0, z0, x1, y1, z1, col, mat, top) {
    const p = (x, y, z) => [x, y, z];
    this.quad(p(x0,y0,z1), p(x1,y0,z1), p(x1,y1,z1), p(x0,y1,z1), top || col, mat);
    this.quad(p(x1,y0,z0), p(x1,y1,z0), p(x1,y1,z1), p(x1,y0,z1), col, mat); this.quad(p(x1,y1,z0), p(x0,y1,z0), p(x0,y1,z1), p(x1,y1,z1), col, mat);
    this.quad(p(x0,y0,z0), p(x1,y0,z0), p(x1,y0,z1), p(x0,y0,z1), col, mat); this.quad(p(x0,y1,z0), p(x0,y0,z0), p(x0,y0,z1), p(x0,y1,z1), col, mat);
    this.quad(p(x0,y1,z0), p(x1,y1,z0), p(x1,y0,z0), p(x0,y0,z0), col, mat);
  }
  /* prisme vertical sur un contour convexe */
  ext(poly, z0, z1, col, mat, top) {
    const n = poly.length; for (let i = 0; i < n; i++) { const a = poly[i], b = poly[(i + 1) % n]; this.quad([a[0],a[1],z0], [b[0],b[1],z0], [b[0],b[1],z1], [a[0],a[1],z1], col, mat); }
    for (let i = 1; i < n - 1; i++) { this.tri([...poly[0], z1], [...poly[i], z1], [...poly[i+1], z1], top || col, mat); this.tri([...poly[0], z0], [...poly[i], z0], [...poly[i+1], z0], col, mat); }
  }
  /* garde-corps : ruban plein suivant un chemin ouvert */
  ring(o, i, z0, z1, col, mat) { for (let k = 0; k < o.length - 1; k++) { const a = o[k], b = o[k+1], c = i[k], d = i[k+1]; this.quad([...a,z0],[...b,z0],[...b,z1],[...a,z1],col,mat); this.quad([...c,z0],[...d,z0],[...d,z1],[...c,z1],col,mat); this.quad([...a,z1],[...b,z1],[...d,z1],[...c,z1],col,mat); } }
  /* prisme horizontal : profil [x,z] extrude selon y */
  prof(pts, y0, y1, col, mat) { const n = pts.length; for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i+1)%n]; this.quad([a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]],col,mat); } for (let i = 1; i < n - 1; i++) for (const y of [y0, y1]) this.tri([pts[0][0],y,pts[0][1]],[pts[i][0],y,pts[i][1]],[pts[i+1][0],y,pts[i+1][1]],col,mat); }
  cyl(x, y, z0, z1, r0, r1, col, mat, n = 14, top) { n = n*this.seg|0; const c = (r, i, z) => { const a = i / n * 6.2832; return [x + Math.cos(a) * r, y + Math.sin(a) * r, z]; };
    for (let i = 0; i < n; i++) { this.quad(c(r0,i,z0), c(r0,i+1,z0), c(r1,i+1,z1), c(r1,i,z1), col, mat); if (r1 > .001) this.tri([x,y,z1], c(r1,i,z1), c(r1,i+1,z1), top || col, mat); } }
  /* roue / disque d'axe y */
  wheel(x, y0, y1, z, r, col, mat, n = 18) { n = n*this.seg|0; const c = (i, y, q = r) => { const a = i / n * 6.2832; return [x + Math.cos(a) * q, y, z + Math.sin(a) * q]; }; for (let i = 0; i < n; i++) { this.quad(c(i,y0), c(i+1,y0), c(i+1,y1), c(i,y1), col, mat); this.tri([x,y1,z], c(i,y1), c(i+1,y1), col, mat); this.tri([x,y0,z], c(i,y0), c(i+1,y0), col, mat); } }
  ball(x, y, z, r, col, mat, n = 12, z0 = -1, z1 = 1, sq = 1) { n = n*this.seg|0; const P = (i, j) => { const a = i / n * 6.2832, b = (z0 + (z1 - z0) * j / n) * 1.5708; return [x + Math.cos(a) * Math.cos(b) * r, y + Math.sin(a) * Math.cos(b) * r, z + Math.sin(b) * r * sq]; };
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) this.quad(P(i,j), P(i+1,j), P(i+1,j+1), P(i,j+1), col, mat); }
  /* tube arrondi entre deux points quelconques */
  tube(a, b, r0, r1, col, mat, n = 9) { n = n*this.seg|0; const d = nrm([b[0]-a[0],b[1]-a[1],b[2]-a[2]]), u = nrm(Math.abs(d[2]) > .9 ? [d[2],0,-d[0]] : [d[1],-d[0],0]), v = [d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]], c = (p,r,i) => { const t = i/n*6.2832; return p.map((q,k) => q+(u[k]*Math.cos(t)+v[k]*Math.sin(t))*r); }; for (let i = 0; i < n; i++) this.quad(c(a,r0,i),c(a,r0,i+1),c(b,r1,i+1),c(b,r1,i),col,mat); this.ball(...a,r0,col,mat,8); this.ball(...b,r1,col,mat,8); }
  bar(a, b, w, col, mat) { const d = [b[0]-a[0], b[1]-a[1], b[2]-a[2]], l = Math.hypot(...d) || 1, u = Math.abs(d[2]) > .9 * l ? [1,0,0] : [0,0,1]; let s = [d[1]*u[2]-d[2]*u[1], d[2]*u[0]-d[0]*u[2], d[0]*u[1]-d[1]*u[0]], q = Math.hypot(...s); s = s.map(v => v/q*w/2); let t = [d[1]*s[2]-d[2]*s[1], d[2]*s[0]-d[0]*s[2], d[0]*s[1]-d[1]*s[0]]; q = Math.hypot(...t); t = t.map(v => v/q*w/2);
    const c = (p, i, j) => p.map((v, k) => v + s[k]*i + t[k]*j), L = [[-1,-1],[1,-1],[1,1],[-1,1]]; for (let i = 0; i < 4; i++) { const m = L[i], n = L[(i+1)%4]; this.quad(c(a,...m), c(a,...n), c(b,...n), c(b,...m), col, mat); } this.quad(...L.map(m => c(a,...m)), col, mat); this.quad(...L.map(m => c(b,...m)), col, mat); }
}
/* bruit de valeur 3D */
function h3(x, y, z) { let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 1440670441) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; }
function vn(x, y, z) { const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z); let u = x - X, v = y - Y, w = z - Z; u = u*u*(3-2*u); v = v*v*(3-2*v); w = w*w*(3-2*w); let r = 0; for (let i = 0; i < 8; i++) { const a = i & 1, b = i >> 1 & 1, c = i >> 2; r += h3(X+a, Y+b, Z+c) * (a ? u : 1-u) * (b ? v : 1-v) * (c ? w : 1-w); } return r; }
function raster(S, P, W, H, zb, ib) {          // P : matrice 3x4 orthographique
  const V = S.va, n = V.length / 9; zb.fill(-1e9); if (ib) ib.fill(-1);
  for (let t = 0; t < n; t++) {
    const q = t * 9, s = [0,0,0,0,0,0,0,0,0];
    for (let k = 0; k < 3; k++) { const x = V[q+k*3], y = V[q+k*3+1], z = V[q+k*3+2]; for (let r = 0; r < 3; r++) s[k*3+r] = P[r*4]*x + P[r*4+1]*y + P[r*4+2]*z + P[r*4+3]; }
    const x0 = s[0], y0 = s[1], x1 = s[3], y1 = s[4], x2 = s[6], y2 = s[7], ar = (x1-x0)*(y2-y0) - (x2-x0)*(y1-y0); if (Math.abs(ar) < 1e-9) continue;
    const ax = Math.max(0, Math.ceil(Math.min(x0,x1,x2) - .5)), bx = Math.min(W-1, Math.floor(Math.max(x0,x1,x2) - .5)), ay = Math.max(0, Math.ceil(Math.min(y0,y1,y2) - .5)), by = Math.min(H-1, Math.floor(Math.max(y0,y1,y2) - .5));
    if (ax > bx || ay > by) continue;
    const i = 1 / ar, dA = (y2-y0)*i, dB = -(y1-y0)*i, eA = -(x2-x0)*i, eB = (x1-x0)*i, z0 = s[2], z1 = s[5]-z0, z2 = s[8]-z0;
    for (let y = ay; y <= by; y++) { const py = y + .5 - y0; let a = (ax+.5-x0)*dA + py*eA, b = (ax+.5-x0)*dB + py*eB, o = y*W + ax;
      for (let x = ax; x <= bx; x++, o++, a += dA, b += dB) if (a >= -1e-6 && b >= -1e-6 && a + b <= 1.000001) { const z = z0 + a*z1 + b*z2; if (z > zb[o]) { zb[o] = z; if (ib) ib[o] = t; } } }
  }
}
const nrm = a => { const l = Math.hypot(...a); return a.map(v => v / l); };
/* cam : {yaw, pitch, s, cx, cy, at} ; env : {sun, sunCol, skyTop, skyHor, bounce, fog, ...} */
function bake(S, W, H, cam, env, q = 1) {
  const SS = q >= 2 ? 2 : 1, w = W * SS, h = H * SS, NS = q >= 2 ? 24 : 8, NK = q >= 2 ? 64 : 20, RS = q >= 2 ? 2200 : 1200, RK = q >= 2 ? 900 : 500;
  S.va = new Float32Array(S.v); const F = S.f, cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw), cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch), k = cam.s * SS, at = cam.at || [0,0,0];
  const R = [sy, -cy, 0], U = [-sp*cy, -sp*sy, cp], D = [cp*cy, cp*sy, sp], dot = (a, b) => a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const P = [R[0]*k, R[1]*k, R[2]*k, cam.cx*SS - dot(R,at)*k, -U[0]*k, -U[1]*k, -U[2]*k, cam.cy*SS + dot(U,at)*k, D[0], D[1], D[2], -dot(D,at)];
  const zb = new Float32Array(w*h), ib = new Int32Array(w*h); raster(S, P, w, h, zb, ib);
  // positions monde
  const N = w*h, px = new Float32Array(N), py = new Float32Array(N), pz = new Float32Array(N), Lr = new Float32Array(N), Lg = new Float32Array(N), Lb = new Float32Array(N);
  for (let y = 0, o = 0; y < h; y++) for (let x = 0; x < w; x++, o++) { if (ib[o] < 0) continue; const a = (x+.5-P[3])/k, b = -(y+.5-P[7])/k, c = zb[o] - P[11], f = ib[o]*7; let nx = F[f], ny = F[f+1], nz = F[f+2]; if (nx*D[0]+ny*D[1]+nz*D[2] < 0) { F[f] = -nx; F[f+1] = -ny; F[f+2] = -nz; }
    px[o] = R[0]*a + U[0]*b + D[0]*c; py[o] = R[1]*a + U[1]*b + D[1]*c; pz[o] = U[2]*b + D[2]*c; }
  let mn = [1e9,1e9,1e9], mx = [-1e9,-1e9,-1e9]; for (let i = 0; i < N; i += 7) if (ib[i] >= 0) { const p = [px[i],py[i],pz[i]]; for (let j = 0; j < 3; j++) { mn[j] = Math.min(mn[j],p[j]); mx[j] = Math.max(mx[j],p[j]); } }
  const cen = mn.map((v, i) => (v + mx[i]) / 2);
  const light = (d, res, col, bias, cos) => {
    const u = nrm(Math.abs(d[2]) > .95 ? [d[2],0,-d[0]] : [d[1],-d[0],0]), v = [d[1]*u[2]-d[2]*u[1], d[2]*u[0]-d[0]*u[2], d[0]*u[1]-d[1]*u[0]]; let e = 0; for (let i = 0; i < 8; i++) { const p = [i&1?mx[0]:mn[0], i&2?mx[1]:mn[1], i&4?mx[2]:mn[2]].map((a, j) => a - cen[j]); e = Math.max(e, Math.abs(dot(p,u)), Math.abs(dot(p,v))); }
    const s = res / 2 / e * .99, Q = [u[0]*s,u[1]*s,u[2]*s,res/2-dot(cen,u)*s, v[0]*s,v[1]*s,v[2]*s,res/2-dot(cen,v)*s, d[0],d[1],d[2],0], z = light.b[res] || (light.b[res] = new Float32Array(res*res)); raster(S, Q, res, res, z); bias = Math.max(bias, 1.9/s);
    for (let o = 0; o < N; o++) { const f = ib[o]; if (f < 0) continue; const g = f*7, nx = F[g], ny = F[g+1], nz = F[g+2]; let c = nx*d[0]+ny*d[1]+nz*d[2]; const leaf = F[g+6] === M.LEAF || F[g+6] === M.CLOTH; if (leaf) c = c*.5+.5; if (c <= .01) continue;
      const x = px[o]+nx*bias, y = py[o]+ny*bias, zz = pz[o]+nz*bias, a = Q[0]*x+Q[1]*y+Q[2]*zz+Q[3] | 0, b = Q[4]*x+Q[5]*y+Q[6]*zz+Q[7] | 0; if (a < 0 || b < 0 || a >= res || b >= res || z[b*res+a] <= d[0]*x+d[1]*y+d[2]*zz + bias*.6) { if (cos) c = cos; Lr[o] += col[0]*c; Lg[o] += col[1]*c; Lb[o] += col[2]*c; } }
  }; light.b = {};
  const r = rng(7), sun = nrm(env.sun), soft = env.soft || .035;
  for (let i = 0; i < NS; i++) { const a = i*2.4, d = Math.sqrt((i+.5)/NS)*soft; const t = nrm([-sun[1],sun[0],0]), b = [sun[1]*t[2]-sun[2]*t[1], sun[2]*t[0]-sun[0]*t[2], sun[0]*t[1]-sun[1]*t[0]]; light(nrm(sun.map((v, j) => v + t[j]*Math.cos(a)*d + b[j]*Math.sin(a)*d)), RS, env.sunCol.map(v => v/NS), env.bias || .05); }
  for (let i = 0; i < NK; i++) { const z = 1 - (i+.5)/NK*.97, a = i*2.39996, q2 = Math.sqrt(1-z*z), d = [Math.cos(a)*q2, Math.sin(a)*q2, z], side = Math.max(0, dot(nrm([d[0],d[1],.001]), nrm([sun[0],sun[1],.001]))), c = mixc(mixc(env.skyHor, env.skyTop, Math.min(1, z*1.3)), env.sunCol, side*(1-z)*.12); light(d, RK, c.map(v => v*2/NK), (env.bias || .05)*2.4); }
  // assemblage
  const img = new ImageData(w, h), px8 = img.data, fog = env.fog;
  for (let o = 0, y = 0; y < h; y++) for (let x = 0; x < w; x++, o++) {
    const f = ib[o]; if (f < 0) continue; const g = f*7, nx = F[g], ny = F[g+1], nz = F[g+2], m = F[g+6], X = px[o], Y = py[o], Z = pz[o]; let cr = F[g+3], cg = F[g+4], cb = F[g+5], t = 1;
    let lr = Lr[o] + env.bounce[0]*(1-nz*.6), lg = Lg[o] + env.bounce[1]*(1-nz*.6), lb = Lb[o] + env.bounce[2]*(1-nz*.6);
    for (const l of S.lights) { const dx = l.p[0]-X, dy = l.p[1]-Y, dz = l.p[2]-Z, d2 = dx*dx+dy*dy+dz*dz, d = Math.sqrt(d2), c = Math.max(0, (nx*dx+ny*dy+nz*dz)/d*.75+.25), i = l.i*c/(1+d2*l.k); lr += l.c[0]*i; lg += l.c[1]*i; lb += l.c[2]*i; }
    if (m === M.PLASTER) { const u = X + Y; t = .84 + .2*vn(X*.55, Y*.55, Z*.5) + .1*vn(X*5, Y*5, Z*5); if (nz < .5) { const s = vn(u*4.5, 0, Z*.35); t *= 1 - .2*Math.max(0, s - .52)*2; t *= 1 - .16*Math.exp(-Z*1.3); } }
    else if (m === M.ASPHALT) t = .8 + .28*vn(X*.5,Y*.5,1) + .22*h3(X*16|0, Y*16|0, 3);
    else if (m === M.PAVE) { const s = 1.0, a = X/s, b = Y/s, i = Math.floor(a), j = Math.floor(b), u = a-i, v = b-j, e = Math.min(u,v,1-u,1-v); t = .86 + .16*h3(i,j,5) + .1*vn(X*3,Y*3,0); if (e < .045) t *= .72; else { const cd = Math.hypot(u-.5, v-.5); if (i+j & 1) { cr *= .93; cg *= .80; cb *= .70; } if (Math.abs(cd-.27) < .035 || Math.abs(Math.abs(u-.5)-Math.abs(v-.5)) < .03 && cd < .2) t *= .88; } }
    else if (m === M.TILE) { const s = env.tile || .5, n1 = nx > .5 ? Y : X, a = n1/s, b = (nz > .5 ? Y : Z)/s, i = Math.floor(a), j = Math.floor(b), u = Math.abs(a-i-.5), v = Math.abs(b-j-.5), star = Math.max(u+v, Math.max(u,v)*1.414); if (star < .3) { cr = .62; cg = .3; cb = .07; } else if (star < .44) { cr = .8; cg = .72; cb = .55; } if (Math.max(u,v) > .47) { cr = cg = cb = .5; } t = .85 + .25*h3(i,j,2); }
    else if (m === M.WOOD) t = .78 + .3*vn(X*1.5+Y*1.5, X*22-Y*22, Z*22) ;
    else if (m === M.LEAF) t = .65 + .6*h3(f, 2, 1);
    else if (m === M.CLOTH) t = .94 + .1*vn(X*9,Y*9,Z*3);
    else if (m === M.SAND) t = .85 + .25*vn(X*.8,Y*.8,1);
    if (m === M.GLOW) { lr = lg = lb = 1.9; }
    if (m === M.GLASS) { const fr = .5 + .5*vn(X*.7+Z*.35, Y*.7, 3); lr = lr*.6 + env.skyHor[0]*fr*2.4; lg = lg*.6 + env.skyHor[1]*fr*2.4; lb = lb*.6 + env.skyHor[2]*fr*2.4; cr += .1; cg += .1; cb += .11; }
    if (m === M.METAL) { const s = Math.pow(Math.max(0, nx*.35+ny*.75+nz*.55), 14)*.9; cr += s*.5; cg += s*.42; cb += s*.3; const e = .5+.5*Math.sin(Z*2.2/(env.bias||.05)*.05+nx*3+1); lr *= .72+.5*e; lg *= .72+.5*e; lb *= .72+.5*e; }
    cr *= lr*t; cg *= lg*t; cb *= lb*t;
    if (fog) { const e = Math.max(0, Math.min(1, (fog.z0 - zb[o])/(fog.z0-fog.z1))), a = e*e*(3-2*e)*fog.a + (fog.low || 0)*Math.exp(-Z*.4)*e; cr += (fog.c[0]-cr)*a; cg += (fog.c[1]-cg)*a; cb += (fog.c[2]-cb)*a; }
    const tm = v => { v *= env.exp || 1; v = v*(2.51*v+.03)/(v*(2.43*v+.59)+.14); return 255*Math.pow(v < 0 ? 0 : v > 1 ? 1 : v, 1/2.2); };
    px8[o*4] = tm(cr*.72); px8[o*4+1] = tm(cg*.72); px8[o*4+2] = tm(cb*.72); px8[o*4+3] = 255;
  }
  const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').putImageData(img, 0, 0); if (SS === 1) return c;
  const c2 = document.createElement('canvas'); c2.width = W; c2.height = H; const g = c2.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(c, 0, 0, W, H); return c2;
}
/* ---------- modeles ---------- */
const C = { chaux:hex('#F6EDDE'), creme:hex('#EFDDBB'), rose:hex('#E8C3A6'), sale:hex('#D9CDBB'), ocre:hex('#DDB173'), bleu:hex('#1E5FB0'), bleuf:hex('#123B73'), lait:hex('#FBF3E2'), rouge:hex('#D2321F'), laiton:hex('#C8871F'), bois:hex('#8A5430'), boisf:hex('#4C2B1A'), vitre:hex('#33434C'), noir:hex('#1E1A1A'), gris:hex('#8C8A88'), acier:hex('#C4C6C8'), feuille:hex('#4F7A34'), feuillef:hex('#2F5A34'), volet:hex('#5F8C86'), voletv:hex('#3F6E55'), brun:hex('#8B4A2B'), asph:hex('#5D5A5E'), trot:hex('#DCC9AC'), chaud:hex('#FFC25E'), cafe:hex('#3B2013'), bougain:hex('#C2347E') };
const rr = rng(11), pick = a => a[rr() * a.length | 0];
/* repere de facade : u le long du mur, o vers la rue. axe 'x' = mur face a +y ; 'y' = mur face a +x */
function wall(S, ax, base) { return { box: (u0, u1, o0, o1, z0, z1, c, m, t) => ax === 'x' ? S.box(u0, base+o0, z0, u1, base+o1, z1, c, m, t) : S.box(base+o0, u0, z0, base+o1, u1, z1, c, m, t), pt: (u, o, z) => ax === 'x' ? [u, base+o, z] : [base+o, u, z] }; }
function windowOn(S, W, u, z, w, h, k = 0, lit = 0) {   // embrasure, menuiserie, volets
  W.box(u-w/2, u+w/2, 0, .02, z, z+h, lit ? C.chaud : C.vitre, lit ? M.GLOW : M.GLASS); W.box(u-w/2-.09, u+w/2+.09, 0, .16, z-.12, z, C.lait, M.PLASTER); W.box(u-w/2-.09, u+w/2+.09, 0, .22, z+h, z+h+.12, C.lait, M.PLASTER);
  W.box(u-.03, u+.03, 0, .06, z, z+h, C.lait);
  if (k === 1 || k === 2) { const c = k === 1 ? C.volet : C.bois; for (const s of [-1, 1]) for (let i = 0; i < 5; i++) W.box(u+s*(w/2+.24)-.2, u+s*(w/2+.24)+.2, 0, .07+(i&1)*.03, z+i*h/5, z+(i+1)*h/5, c); }
  if (k === 3) for (let i = 0; i < 6; i++) W.box(u-w/2, u+w/2, .02, .08+(i&1)*.03, z+h*.45+i*h*.55/6, z+h*.45+(i+1)*h*.55/6, C.sale);
  if (k === 4) { const a = W.pt(u-w/2-.1, .05, z+h), b = W.pt(u+w/2+.1, .05, z+h), c = W.pt(u+w/2+.1, .7, z+h*.55), d = W.pt(u-w/2-.1, .7, z+h*.55); S.quad(a,b,c,d, pick([C.ocre, C.brun, C.lait]), M.CLOTH); }
}
function balcony(S, W, u0, u1, z, d, solid) { W.box(u0, u1, 0, d, z-.18, z, C.chaux, M.PLASTER); if (solid) { W.box(u0, u1, d-.12, d, z, z+.75, C.chaux, M.PLASTER); W.box(u0, u0+.12, 0, d, z, z+.75, C.chaux, M.PLASTER); W.box(u1-.12, u1, 0, d, z, z+.75, C.chaux, M.PLASTER); } else { W.box(u0, u1, d-.07, d, z+.7, z+.78, C.boisf); for (let u = u0+.05; u < u1; u += .26) W.box(u, u+.05, d-.06, d-.01, z, z+.7, C.boisf); } }
function awning(S, W, u0, u1, z, d, c1, c2) { const n = Math.max(3, Math.round((u1-u0)/.5)), w = (u1-u0)/n; for (let i = 0; i < n; i++) { const c = i & 1 ? c2 : c1, a = u0+i*w, b = a+w; S.quad(W.pt(a,.05,z), W.pt(b,.05,z), W.pt(b,d,z-.62), W.pt(a,d,z-.62), c, M.CLOTH); S.quad(W.pt(a,d,z-.62), W.pt(b,d,z-.62), W.pt(b,d,z-.9), W.pt(a,d,z-.9), c, M.CLOTH); } }
function dish(S, x, y, z, a) { S.bar([x,y,z],[x,y,z+.55],.07,C.gris); S.push(x, y, z+.7, a); S.st[S.st.length-1]; const n = 14; for (let i = 0; i < n; i++) { const p = t => [.12+.12*Math.cos(t*6.2832/n)*0, Math.cos(t*6.2832/n)*.45, Math.sin(t*6.2832/n)*.45+.1*Math.sin(t*6.2832/n)]; S.tri([0,0,0], p(i), p(i+1), C.sale); } S.bar([.05,0,0],[.5,0,.05],.05,C.gris); S.pop(); }
function linge(S, a, b, z) { S.bar([...a,z-.9],[...a,z+.1],.07,C.gris); S.bar([...b,z-.9],[...b,z+.1],.07,C.gris); S.bar([...a,z],[...b,z],.03,C.noir); const n = 6; for (let i = 0; i < n; i++) { const t = (i+.15)/n, u = (i+.85)/n, l = .5+rr()*.4, p = q => [a[0]+(b[0]-a[0])*q, a[1]+(b[1]-a[1])*q]; S.quad([...p(t),z],[...p(u),z],[...p(u),z-l],[...p(t),z-l], pick([C.lait, C.lait, C.volet, C.ocre, C.rose, C.rouge]), M.CLOTH); } }
function citerne(S, x, y, z) { S.cyl(x, y, z+.3, z+1.3, .5, .5, C.lait, 0, 12); S.box(x-.4,y-.4,z,x+.4,y+.4,z+.3,C.gris); }
function shop(S, W, u0, u1, k) {               // rez-de-chaussee : vitrine, bandeau, store, enseigne dessinee
  const mid = (u0+u1)/2, col = [C.brun, C.voletv, C.ocre, C.bleuf, C.bois][k % 5];
  W.box(u0+.15, u1-.15, 0, .03, .1, 2.3, k & 1 ? C.boisf : hex('#7A4A22'), k & 1 ? M.GLASS : 0); W.box(u0+.1, u1-.1, 0, .2, 2.35, 3.0, k % 3 ? C.lait : col, M.PLASTER);
  W.box(mid-.05, mid+.05, 0, .08, .1, 2.3, C.lait);
  for (let i = 0; i < 4; i++) W.box(u0+.35+i*.45, u0+.7+i*.45, .03, .3, .3, .5+(i%3)*.3, pick([C.ocre, C.rouge, C.volet, C.lait, C.bougain, C.bleuf]));
  awning(S, W, u0+.05, u1-.05, 2.5, 1.35, [C.brun, C.ocre, C.voletv, hex('#6B4E8A'), hex('#B0663B')][k % 5], C.lait);
}
/* poly : angle arrondi, sommet vers la camera */
function cornerPath(L, R, o) { const p = [[-L, o]]; for (let i = 0; i <= 20; i++) { const a = Math.PI/2 - i/20*Math.PI/2; p.push([-R + Math.cos(a)*(R+o), -R + Math.sin(a)*(R+o)]); } p.push([o, -L]); return p; }
function cornerPoly(L, R, o) { return [...cornerPath(L, R, o), [-L, -L]]; }
function decoCorner(S, cafe = 1) {                       // l'immeuble d'angle : bandeaux, balcons filants, couronnement a gradins
  const L = 8.4, R = 3.4, f = 2.75, n = 4, c = C.chaux;
  S.ext(cornerPoly(L,R,-.45), 0, 3.3, C.boisf, M.GLASS); for (const u of [-8.3,-6.4,-4.6]) { S.box(u-.2,-.5,0,u+.2,0,3.3,c,M.PLASTER); S.box(-.5,u-.2,0,0,u+.2,3.3,c,M.PLASTER); }
  for (const a of [.12,.38,.62,.88]) { const t = a*Math.PI/2; S.cyl(-R+Math.cos(t)*(R-.15), -R+Math.sin(t)*(R-.15), 0, 3.3, .17, .17, c, M.PLASTER, 10); }
  S.ext(cornerPoly(L,R,0), 3.0, 3.75, c, M.PLASTER); S.ext(cornerPoly(L,R,.55), 3.1, 3.3, C.lait, M.PLASTER);
  for (let i = 0; i < n; i++) { const z = 3.75 + i*f, last = i === n-1, o = last ? -1.1 : 0;
    S.ext(cornerPoly(L,R,o-.28), z+.7, z+f-.6, C.vitre, M.GLASS); S.ext(cornerPoly(L,R,o), z, z+.72, c, M.PLASTER); S.ext(cornerPoly(L,R,o), z+f-.72, z+f, c, M.PLASTER); S.ext(cornerPoly(L,R,o+.1), z+f-.78, z+f-.66, C.lait, M.PLASTER);
    for (let u = -L; u < -R; u += 1.25) { const wd = .62; S.box(u,o-.35,z+.7,u+wd,o,z+f-.7,c,M.PLASTER); S.box(o-.35,u,z+.7,o,u+wd,z+f-.7,c,M.PLASTER); }
    for (let k = 0; k <= 6; k++) { const a = k/6*Math.PI/2, r = R+o-.1; S.bar([-R+Math.cos(a)*r,-R+Math.sin(a)*r,z+.7],[-R+Math.cos(a)*r,-R+Math.sin(a)*r,z+f-.7],.1,C.lait); }
    if (i === 1 || i === 3 || last) { const B = last ? 0 : .95, a = cornerPath(L-.6,R,B).slice(1,-1), b = cornerPath(L-.6,R,B-.12).slice(1,-1); const e = last ? L : 5.6; a.unshift([-e,B]); a.push([B,-e]); b.unshift([-e,B-.12]); b.push([B-.12,-e]); S.ext([...a,[B-1.4,-e],[-e,B-1.4]], z-.2, z, c, M.PLASTER); S.ring(a, b, z-.2, z+.62, c, M.PLASTER); for (const s of [[-e,B],[B,-e]]) s[0] < s[1] ? S.box(-e-.1,0,z-.2,-e,B,z+.62,c,M.PLASTER) : S.box(0,-e-.1,z-.2,B,-e,z+.62,c,M.PLASTER); }
  }
  const t = 3.75+n*f; S.ext(cornerPoly(L,R,-1.0), t, t+.5, c, M.PLASTER, C.sale); S.ext(cornerPoly(L-2.6,R-1,-2.2), t, t+1.7, c, M.PLASTER, C.sale); S.ext(cornerPoly(L-4.2,R-1.6,-3), t+1.7, t+2.6, c, M.PLASTER, C.sale);
  for (const d of [-.32,0,.32]) S.bar([-3.0+d,-3.0-d,3.9+3.6],[-3.0+d,-3.0-d,t+3.4],.18,c,M.PLASTER); S.bar([-3.4,-3.4,t+2.5],[-3.4,-3.4,t+5.2],.09,C.gris); dish(S,-7.2,-2,t+.5,.4); dish(S,-2,-6.8,t+.5,1);
  // cafe d'angle : store ocre, enseigne ronde, chaises tournees vers la rue
  if (!cafe) return; const cp = (o, z) => cornerPath(6.6,R,o).map(p => [...p,z]), a = cp(0,3.05), b = cp(1.7,2.45), d = cp(1.7,2.15); for (let i = 0; i < a.length-1; i++) { const m = i === 0 || i === a.length-2 ? 4 : 1; for (let j = 0; j < m; j++) { const q = (P, t) => P[i].map((v, k) => v+(P[i+1][k]-v)*t), s = j/m, e = (j+1)/m, col = (i+j) & 1 ? C.lait : hex('#C98A2B'); S.quad(q(a,s),q(a,e),q(b,e),q(b,s),col,M.CLOTH); S.quad(q(b,s),q(b,e),q(d,e),q(d,s),col,M.CLOTH); } }
}
/* immeubles mitoyens : k = type. wall face +y (axe x) ou +x (axe y) entre u0 et u1, profondeur d */
function block(S, ax, u0, u1, k, fl, o = 0) {
  const f = 2.7, z1 = 3.3, H = z1 + fl*f, W = wall(S, ax, o), wd = u1-u0, col = [C.creme, C.chaux, C.rose, C.sale, C.chaux, C.ocre][k % 6];
  W.box(u0, u1, -9, 0, 0, H, col, M.PLASTER, C.sale); W.box(u0, u1, -.25, .12, H, H+.55, col, M.PLASTER); W.box(u0, u0+.2, -9, 0, H, H+.55, col, M.PLASTER); W.box(u1-.2, u1, -9, 0, H, H+.55, col, M.PLASTER);
  const ns = Math.max(1, Math.round(wd/3)); for (let i = 0; i < ns; i++) shop(S, W, u0+i*wd/ns, u0+(i+1)*wd/ns, k*2+i);
  for (let i = 0; i < fl; i++) { const z = z1 + i*f;
    if (k === 0) { const n = Math.round(wd/1.9); for (let j = 0; j < n; j++) { const u = u0+(j+.5)*wd/n; windowOn(S,W,u,z+.75,.85,1.5, 1, rr()<.12); if (j%2===0) balcony(S,W,u-.75,u+.75,z+.55,.65,false); } W.box(u0,u1,0,.1,z+.02,z+.16,C.lait,M.PLASTER); }
    if (k === 1) { // loggias profondes
      const n = 2; for (let j = 0; j < n; j++) { const a = u0+.35+j*(wd-.35)/n, b = a+(wd-.35)/n-.35; W.box(a,b,.0,.03,z+.3,z+f-.35,C.boisf,M.GLASS); W.box(a-.2,a,0,.95,z-.1,z+f,col,M.PLASTER); W.box(b,b+.2,0,.95,z-.1,z+f,col,M.PLASTER); W.box(a-.2,b+.2,0,.95,z-.14,z+.1,col,M.PLASTER); W.box(a,b,.8,.92,z+.1,z+.85,[C.volet,C.lait,C.rose][(i+j)%3],M.PLASTER); W.box(a+.2,a+.7,.05,.25,z+.4,z+1.9,rr()<.3?C.chaud:C.vitre,rr()<.3?M.GLOW:M.GLASS); if (rr()<.6) { const q = W.pt(a,.85,z+f-.1), r2 = W.pt(b,.85,z+f-.1), s = W.pt(b,1.0,z+1.5), t = W.pt(a,1.0,z+1.5); S.quad(q,r2,s,t,pick([C.ocre,C.brun,C.lait]),M.CLOTH); } } }
    if (k === 2) { const n = Math.round(wd/1.7); for (let j = 0; j < n; j++) windowOn(S,W,u0+(j+.5)*wd/n,z+.6,.75,1.45,2,rr()<.15); W.box(u0,u1,0,.14,z+f-.2,z+f-.05,C.lait,M.PLASTER); }
    if (k === 3) { const n = Math.round(wd/1.5); for (let j = 0; j < n; j++) windowOn(S,W,u0+(j+.5)*wd/n,z+.8,.8,1.15,pick([3,3,4,0]),rr()<.1); if (rr()<.8) W.box(u0+1+i%2,u0+1.7+i%2,0,.4,z+.1,z+.55,C.lait); }
    if (k === 4) { W.box(u0+.3,u1-.3,0,.03,z+.85,z+2.1,C.vitre,M.GLASS); for (let u = u0+.3; u < u1-.2; u += .62) W.box(u,u+.09,0,.42,z+.5,z+2.3,C.lait,M.PLASTER); W.box(u0,u1,0,.5,z+2.25,z+2.45,C.lait,M.PLASTER); W.box(u0,u1,0,.5,z+.4,z+.55,C.lait,M.PLASTER); }
    if (k === 5) { windowOn(S,W,(u0+u1)/2,z+.4,1.0,1.9,1,0); balcony(S,W,(u0+u1)/2-1.2,(u0+u1)/2+1.2,z+.3,.9,true); for (const s of [.16,.84]) windowOn(S,W,u0+wd*s,z+.7,.6,1.3,3,rr()<.3); }
  }
  if (k === 2 || k === 5) { W.box((u0+u1)/2-1.1,(u0+u1)/2+1.1,-.2,.1,H+.5,H+1.1,col,M.PLASTER); W.box((u0+u1)/2-.6,(u0+u1)/2+.6,-.2,.1,H+1.1,H+1.5,col,M.PLASTER); }
  const p = (u, d) => W.pt(u, -d, 0); W.box(u0+wd*.55,u0+wd*.9,-5,-2.6,H,H+2.1,col,M.PLASTER,C.sale);
  let q = p(u0+1,1.6); dish(S,q[0],q[1],H,rr()*1.4); if (k % 2) { q = p(u0+1.4,4.2); citerne(S,q[0],q[1],H); } else { linge(S,p(u0+.6,3).slice(0,2),p(u0+wd*.55,3).slice(0,2),H+1.5); } q = p(u1-1.2,1.5); dish(S,q[0],q[1],H,rr()*1.4);
}
function palm(S, x, y, h, s = 1) { let px = x, py = y; for (let i = 0; i < 14; i++) { const z0 = h*i/14, z1 = h*(i+1)/14, d = .04*i*s*.18; S.cyl(px, py, z0, z1+.02, (.22-.006*i)*s, (.27-.006*i)*s, i&1 ? hex('#9A7650') : hex('#7E5C3E'), 0, 8); px += d; py -= d*.4; }
  for (let k = 0; k < 17; k++) { const a = k*2.4, up = .75 - (k%6)*.26, L = (2.1+(k%3)*.35)*s; let p0 = [px,py,h], dz = up; for (let j = 0; j < 6; j++) { const st = L/6, p1 = [p0[0]+Math.cos(a)*st, p0[1]+Math.sin(a)*st, p0[2]+dz*st]; dz -= .33; const w0 = .34*s*Math.sin((j+.35)/6*2.9), w1 = .34*s*Math.sin(Math.min(1,(j+1.35)/6)*2.9), nx = -Math.sin(a), ny = Math.cos(a), dr = .16*s, col = k%3 ? hex('#5E8A38') : hex('#7B9A3E');
      for (const g of [1,-1]) S.quad(p0, p1, [p1[0]+nx*w1*g,p1[1]+ny*w1*g,p1[2]-dr], [p0[0]+nx*w0*g,p0[1]+ny*w0*g,p0[2]-dr], col, M.CLOTH); p0 = p1; } } S.ball(px,py,h-.12,.26*s,C.ocre,0,8); }
function ficus(S, x, y, h, r) { S.cyl(x,y,0,h,.17,.13,C.boisf,0,8); const q = rng(x*31+y*17|0); S.ball(x,y,h+r*.75,r*.86,C.feuillef,M.LEAF,9,-1,1,.85); for (let i = 0; i < 520; i++) { const z = q()*2-1, a = q()*6.283, s = Math.sqrt(1-z*z), R = r*(.88+q()*.16), c = [x+Math.cos(a)*s*R, y+Math.sin(a)*s*R, h+r*.75+z*R*.85], e = .2+q()*.12, d = () => (q()-.5)*e*2; S.tri([c[0]+d(),c[1]+d(),c[2]+d()],[c[0]+d(),c[1]+d(),c[2]+d()],[c[0]+d(),c[1]+d(),c[2]+d()], mixc(C.feuille,q()<.5?C.feuillef:hex('#86A544'),q()*.7), M.LEAF, [Math.cos(a)*s,Math.sin(a)*s,z+.3]); } }
const SKIN = ['#E9BE94','#C98F62','#A8714A','#7C4F34'].map(hex);
/* figurine ~2.9 m, a facettes douces. dir = angle du regard */
function person(S, x, y, dir, o) {
  S.push(x, y, 0, dir, o.s || 1); const sk = SKIN[o.skin||0], T = o.top, L = o.leg || C.bleuf;      // regard vers +x local
  if (o.robe) { S.cyl(0,0,.05,1.15,.52,.40,T,M.CLOTH,14); S.cyl(0,0,1.15,1.95,.42,.30,T,M.CLOTH,14); S.box(.30,-.05,.3,.47,.05,1.7,C.lait); }
  else { const w = o.walk ? .24 : 0; S.push(w,-.18,0); S.cyl(0,0,.05,.95,.15,.19,L,M.CLOTH,10); S.box(-.16,-.13,0,.24,.13,.14,C.noir); S.pop(); S.push(-w,.18,0); S.cyl(0,0,.05,.95,.15,.19,L,M.CLOTH,10); S.box(-.16,-.13,0,.24,.13,.14,C.noir); S.pop(); S.cyl(0,0,.85,1.35,.36,.40,T,M.CLOTH,14); S.cyl(0,0,1.35,1.95,.40,.27,T,M.CLOTH,14); }
  if (o.band) S.cyl(0,0,1.28,1.45,.415,.415,o.band,0,14); if (o.apron) { S.quad([.4,-.27,.75],[.4,.27,.75],[.4,.24,1.65],[.4,-.24,1.65],C.lait,M.CLOTH); }
  const arm = (s, up) => { const e = up > 1 ? [.1,s*.78,1.62] : [.12+up*.2, s*.50, 1.42-.05*up], h = up > 1 ? [.12,s*1.2,1.86] : up ? [.55,s*.38,1.6] : [.05,s*.52,.98]; S.tube([0,s*.31,1.76], e, .13, .12, T, M.CLOTH); S.tube(e, h, .12, .09, T, M.CLOTH); S.ball(h[0],h[1],h[2],.12,sk,0,8); return h; };
  const h1 = arm(1, o.pose || (o.cup ? 1 : 0)); arm(-1, o.phone ? 1 : 0); if (o.cup) { S.cyl(h1[0]+.12,h1[1],h1[2]+.02,h1[2]+.18,.085,.1,C.cafe); S.cyl(h1[0]+.12,h1[1],h1[2]+.18,h1[2]+.34,.1,.115,C.lait); } if (o.phone) S.box(.6,-.48,1.6,.66,-.26,1.98,C.noir);
  S.cyl(0,0,1.9,2.08,.13,.13,sk,0,10); S.ball(.03,0,2.42,.40,sk,0,16,-1,1,1.02);
  for (const s of [-1,1]) S.ball(.385,s*.14,2.45,.05,C.noir,0,6); S.ball(.43,0,2.36,.055,sk,0,6); if (S.seg > 1) { for (const s of [-1,1]) { S.bar([.375,s*.08,2.585],[.345,s*.21,2.585],.03,o.hair||C.noir); S.ball(0,s*.4,2.4,.08,sk,0,8); S.ball(.352,s*.2,2.31,.055,hex('#D08A6A'),0,6); } for (let i = 0; i < 6; i++) { const a = -.5+i/5, b = a+.2; if (i<5) S.bar([.392-a*a*.12,a*.24,2.235+a*a*.16],[.392-b*b*.12,b*.24,2.235+b*b*.16],.024,hex('#5A2418')); } }
  const H = o.hair || C.noir;
  if (o.hat === 'cap') { S.ball(0,0,2.5,.435,H,M.CLOTH,14,0,1,.9); S.cyl(.32,0,2.49,2.55,.3,.3,H,M.CLOTH,12); if (o.mous) S.box(.38,-.14,2.24,.45,.14,2.31,C.noir); }
  else if (o.hat === 'helmet') { S.ball(0,0,2.5,.47,C.laiton,0,14,0,1,.95); S.cyl(.05,0,2.48,2.53,.55,.55,C.laiton,0,16); }
  else if (o.hat === 'scarf') { S.ball(-.06,0,2.43,.46,H,M.CLOTH,14); S.cyl(0,0,1.75,2.2,.46,.3,H,M.CLOTH,14); S.push(.13,0,0); S.ball(.05,0,2.41,.345,sk,0,14); for (const s of [-1,1]) S.ball(.355,s*.13,2.45,.05,C.noir,0,6); S.pop(); }
  else if (o.hat === 'long') { S.ball(-.05,0,2.48,.45,H,0,14,-.1,1); S.cyl(-.17,0,1.7,2.5,.33,.4,H,0,14); }
  else { S.ball(-.05,0,2.5,.435,H,0,14,.02,1); S.ball(-.12,0,2.45,.40,H,0,14,-.45,1); if (o.grey) {} }
  if (o.bag) { S.box(-.68,-.3,1.0,-.33,.3,1.85,o.bag,M.CLOTH); } S.pop();
}
const CROWD = { chauffeur:{ top:hex('#8A6B4C'), leg:hex('#4B4A52'), hat:'cap', hair:hex('#4B4A52'), mous:1, skin:2 }, etudiante:{ top:hex('#E3A634'), leg:hex('#35507A'), hat:'long', hair:C.boisf, bag:hex('#B5453B'), skin:1, phone:1 }, voisin:{ robe:1, top:hex('#E6DCC6'), hair:hex('#B9B4AC'), skin:1, cup:1 }, ouvrier:{ top:hex('#E8782A'), band:C.lait, leg:hex('#5D6470'), hat:'helmet', skin:3 }, employee:{ robe:1, top:hex('#6F5A8E'), hat:'scarf', hair:hex('#3F7F80'), skin:0 }, toi:{ top:C.bleu, apron:1, skin:1, leg:hex('#3A3A44') } };
function machine(S) { const r = hex('#C23B28'), a = C.acier;
  S.prof([[-.9,0],[.9,0],[.9,.2],[-.9,.2]],-.62,.62,a,M.METAL); S.box(-.84,-.1,.2,.84,.56,.23,C.noir); for (let i = 0; i < 12; i++) S.box(-.8+i*.138,-.05,.23,-.74+i*.138,.52,.245,a,M.METAL);
  S.box(-.86,-.6,.2,.86,-.12,1.02,a,M.METAL); S.box(-.8,-.12,.32,.8,-.1,.92,hex('#8E9296'),M.METAL);
  const p = [[-.62,1.0],[.3,1.0],[.5,1.1],[.52,1.26],[.4,1.36],[-.62,1.36]]; S.push(0,0,0,Math.PI/2); S.prof(p,-.95,.95,r); S.prof(p.map(q => [q[0]*1.03,(q[1]-1.18)*1.03+1.18]),-1.0,-.95,a,M.METAL); S.prof(p.map(q => [q[0]*1.03,(q[1]-1.18)*1.03+1.18]),.95,1.0,a,M.METAL); S.pop(); S.box(-.9,.505,1.14,.9,.53,1.2,C.lait);
  for (const x of [-.62,0,.62]) { S.wheel(x,.5,.56,1.17,x?.05:.1,x?C.laiton:C.lait,0,12); } S.bar([0,.57,1.17],[.05,.57,1.23],.02,C.noir);
  for (const x of [-.42,.42]) { S.cyl(x,.22,.84,1.02,.16,.18,C.noir,0,14); S.cyl(x,.22,.74,.84,.17,.17,a,M.METAL,14); S.tube([x,.35,.78],[x,.86,.7],.045,.06,C.boisf,0,8); S.cyl(x,.22,.66,.74,.03,.05,a,M.METAL,8); S.cyl(x,.22,.245,.38,.09,.105,C.cafe,0,12); S.cyl(x,.22,.38,.55,.105,.125,C.lait,0,12); }
  for (const x of [-.8,.8]) S.tube([x,.4,1.0],[x*1.06,.5,.4],.022,.018,a,M.METAL,6); for (let j = 0; j < 2; j++) for (let i = 0; i < 6; i++) S.cyl(-.68+i*.27,-.4+j*.3,1.36,1.58,.09,.12,i%3===1?hex('#E9D3A8'):C.lait,0,12); S.box(-.86,.02,1.4,.86,.05,1.44,a,M.METAL); }
/* la carriole, nez vers +x ; ~5 m */
function cart(S) {
  const bl = C.bleu, cr = C.lait; S.box(-2.3,-1.05,.75,2.3,1.05,1.05,C.bleuf); S.box(-2.3,-1.05,1.05,2.3,1.05,1.75,bl); S.box(-2.32,-1.07,1.55,2.32,1.07,1.75,cr); S.box(-2.45,-1.25,1.75,2.45,1.25,1.88,hex('#C98A55'),M.WOOD);
  for (let i = 0; i < 5; i++) { const x = -1.85+i*.92; S.push(x,1.06,1.3); const d = (r, c, y) => S.quad([-r,y,0],[0,y,-r],[r,y,0],[0,y,r],c); d(.21,cr,0); d(.12,C.laiton,.01); S.pop(); } for (let i = 0; i < 2; i++) { S.push(2.31,-.5+i,1.3); S.quad([0,-.21,0],[0,0,-.21],[0,.21,0],[0,0,.21],cr); S.pop(); }
  for (const x of [-1.35,1.35]) for (const y of [1.12]) { S.wheel(x,y,y+.16,.72,.72,C.noir); S.wheel(x,y+.13,y+.19,.72,.5,cr); S.wheel(x,y+.17,y+.23,.72,.15,C.laiton,M.METAL); for (let i = 0; i < 8; i++) { const a = i/8*6.283; S.bar([x,y+.2,.72],[x+Math.cos(a)*.5,y+.2,.72+Math.sin(a)*.5],.07,C.bleu); } }
  for (const y of [-.7,.7]) S.bar([-2.3,y,1.5],[-3.4,y,1.75],.13,C.bois,M.WOOD);
  for (const x of [-2.2,2.2]) for (const y of [-1.1,1.1]) S.bar([x,y,1.8],[x,y,3.95],.11,C.laiton,M.METAL);
  const n = 9, w = 5.6/n; for (let i = 0; i < n; i++) { const a = -2.8+i*w, b = a+w, c = i&1 ? cr : bl; S.quad([a,0,4.75],[b,0,4.75],[b,1.75,3.95],[a,1.75,3.95],c,M.CLOTH); S.quad([a,0,4.75],[b,0,4.75],[b,-1.75,3.95],[a,-1.75,3.95],c,M.CLOTH); const m = (a+b)/2; S.quad([a,1.75,3.95],[b,1.75,3.95],[b,1.78,3.68],[a,1.78,3.68],c,M.CLOTH); for (let j = 0; j < 6; j++) { const t = j/6*Math.PI, u = (j+1)/6*Math.PI; S.tri([m,1.78,3.68],[m+Math.cos(t)*w/2,1.78,3.68-Math.sin(t)*.17],[m+Math.cos(u)*w/2,1.78,3.68-Math.sin(u)*.17],c,M.CLOTH); } }
  for (let j = 0; j < 6; j++) { const y0 = -1.75+j*3.5/6, y1 = y0+3.5/6, z = y => 4.75-.8*Math.abs(y)/1.75; S.quad([2.8,y0,z(y0)],[2.8,y1,z(y1)],[2.8,y1,3.68],[2.8,y0,3.68],j&1?cr:bl,M.CLOTH); }
  // machine a deux groupes
  S.push(-.95,-.15,1.88); machine(S); S.pop();
  for (let i = 0; i < 5; i++) { const x = .35+i*.36; S.cyl(x,.75,1.88,2.05,.1,.115,C.cafe,0,10); S.cyl(x,.75,2.05,2.24,.115,.13,C.lait,0,10); } S.cyl(1.2,-.3,1.88,2.6,.22,.22,hex('#7A4A2A'),M.GLASS,14); S.cyl(1.2,-.3,2.6,2.72,.24,.24,C.laiton,M.METAL,14); S.cyl(1.75,-.3,1.88,2.45,.2,.2,C.lait,0,14); S.cyl(1.75,-.3,2.45,2.55,.21,.21,C.laiton,M.METAL,14);
  for (let i = 0; i < 9; i++) { const x = -2.6+i*.65; S.ball(x,1.62,3.42+.07*Math.abs(i%2),.09,C.chaud,M.GLOW,8); }
}
function profBox(S, pts, y0, y1, c, m) { S.prof(pts, y0, y1, c, m); }
/* voitures : petit taxi, voiture du pere (hayon ouvert) */
function car(S, o) {
  const c = o.col, w = 1.05; const body = [[-2.3,.45],[2.3,.45],[2.35,1.05],[2.1,1.2],[.95,1.3],[-2.15,1.35],[-2.35,1.0]], cab = o.wagon ? [[1.05,1.28],[.35,2.05],[-2.0,2.05],[-2.2,1.32]] : [[1.0,1.28],[.35,2.0],[-1.35,2.0],[-2.0,1.32]];
  if (o.open) { S.prof(body.map(p => p[0] < -2 ? [-1.45,p[1]] : p), -w, w, c, M.METAL); S.box(-2.35,-w,.45,-1.4,w,.72,c,M.METAL); S.box(-2.35,w-.1,.7,-1.4,w,1.3,c,M.METAL); S.box(-2.35,-w,.7,-1.4,-w+.1,1.3,c,M.METAL); }
  else S.prof(body, -w, w, c, M.METAL);
  S.prof(cab, -w+.14, w-.14, c, M.METAL); const gl = o.wagon ? [[[.85,1.36],[.3,1.93],[-.5,1.93],[-.5,1.36]],[[-.6,1.36],[-.6,1.93],[-1.7,1.93],[-1.95,1.36]]] : [[[.8,1.36],[.28,1.88],[-.45,1.88],[-.45,1.36]],[[-.55,1.36],[-.55,1.88],[-1.28,1.88],[-1.75,1.36]]];
  for (const g of gl) for (const y of [-w+.12, w-.12]) S.prof(g, y-.02, y+.02, C.vitre, M.GLASS); S.quad([1.03,-w+.2,1.33],[1.03,w-.2,1.33],[.42,w-.24,1.95],[.42,-w+.24,1.95],C.vitre,M.GLASS);
  S.box(-2.38,-w-.02,.62,2.38,w+.02,.7,o.trim||C.lait,M.METAL); for (const x of [-1.45,1.45]) for (const y of [-w-.03, w-.12]) { S.wheel(x,y,y+.15,.45,.45,C.noir); S.wheel(x,y-.01,y+.17,.45,.24,C.acier,M.METAL); }
  for (const s of [-1,1]) { S.box(2.3,s*.72-.18,.8,2.38,s*.72+.18,1.02,C.lait,M.GLOW); if (!o.open) S.box(-2.4,s*.75-.15,.85,-2.32,s*.75+.15,1.1,hex('#8E1B12')); }
  if (o.taxi) { for (const x of [-1.1,-.4,.2]) S.bar([x,-.85,2.12],[x,.85,2.12],.08,C.acier); for (const y of [-.85,.85]) S.bar([-1.2,y,2.12],[.3,y,2.12],.08,C.acier); S.box(-.75,-.4,2.12,-.1,.4,2.42,C.lait); S.box(-.7,-.39,2.18,-.15,.42,2.36,C.laiton,M.GLOW); }
  if (o.open) { S.bar([-1.6,-.8,1.25],[-2.4,-.8,2.7],.05,C.gris); S.bar([-1.6,.8,1.25],[-2.4,.8,2.7],.05,C.gris); S.quad([-1.95,-w+.15,2.05],[-1.95,w-.15,2.05],[-2.75,w-.15,3.25],[-2.75,-w+.15,3.25],c,M.METAL); S.quad([-1.98,-w+.2,2.0],[-1.98,w-.2,2.0],[-2.78,w-.2,3.18],[-2.78,-w+.2,3.18],C.bleuf);
    S.box(-2.6,-.9,.95,-1.4,.9,1.05,hex('#C98A55'),M.WOOD); S.box(-1.5,-.9,1.05,-1.42,.9,1.95,C.chaud,M.GLOW); S.box(-2.15,-.75,1.05,-1.55,.1,1.8,C.acier,M.METAL); S.box(-2.2,-.8,1.65,-1.5,.15,1.9,hex('#C23B28'),M.METAL); for (let i = 0; i < 3; i++) { S.cyl(-2.35,.25+i*.24,1.05,1.2,.08,.09,C.cafe,0,10); S.cyl(-2.35,.25+i*.24,1.2,1.35,.09,.1,C.lait,0,10); } }
}
function chairTable(S, x, y, a) { S.push(x,y,0,a); S.cyl(.55,0,0,1.0,.06,.06,C.noir,0,8); S.cyl(.55,0,1.0,1.07,.48,.48,C.laiton,M.METAL,18,C.lait); S.cyl(.55,.15,1.07,1.3,.07,.08,C.cafe,0,8); for (const s of [-.75,.75]) { S.box(-.35,s-.28,.55,.15,s+.28,.62,hex('#A8622F'),M.WOOD); S.box(-.4,s-.28,.6,-.32,s+.28,1.3,hex('#A8622F'),M.WOOD); for (const i of [-.33,.1]) for (const j of [-.24,.24]) S.bar([i,s+j,0],[i,s+j,.6],.06,C.noir); } S.pop(); }
function lamp(S, x, y, h, a) { S.cyl(x,y,0,h,.08,.05,C.noir,0,8); S.push(x,y,h,a); S.bar([0,0,0],[1.1,0,.25],.07,C.noir); S.box(.8,-.12,.12,1.35,.12,.24,C.lait); S.pop(); }
function scooter(S, x, y, a) { S.push(x,y,0,a); for (const u of [-.75,.75]) { S.wheel(u,-.07,.07,.3,.3,C.noir); S.wheel(u,-.09,.09,.3,.15,C.acier,M.METAL); } S.box(-.95,-.18,.42,-.1,.18,.72,C.volet,M.METAL); S.box(-.9,-.2,.72,.05,.2,.84,C.boisf); S.box(-.1,-.15,.3,.5,.15,.38,C.volet,M.METAL); S.bar([.75,0,.35],[.5,0,1.2],.13,C.volet,M.METAL); S.bar([.48,-.32,1.2],[.48,.32,1.2],.06,C.noir); S.box(-1.35,-.28,.8,-.8,.28,1.25,hex('#C98A2B')); S.pop(); }
/* ---------- scenes et interface ---------- */
const GOLD = { sun:[-.60,.80,.50], sunCol:[3.5,1.85,.70], skyTop:[.30,.42,.82], skyHor:[.58,.47,.58], bounce:[.11,.06,.05], exp:.76, fog:{ z0:-9, z1:-50, a:.9, c:[1.7,1.1,.72] } };
const up = Math.PI/180;
const cnv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
function screen(f) { const c = cnv(960,1704), g = c.getContext('2d'); g.scale(3,3); f(g); return c; }
function streetScene() {
  const S = new Scene(); S.box(-34,-34,-.4,8.6,8.6,0,C.trot,M.PAVE); S.box(8.6,-46,-.4,8.9,8.9,.02,C.lait,0); S.box(-46,8.6,-.4,8.9,8.9,.02,C.lait,0); S.box(-10,-46,-.6,40,40,-.18,C.asph,M.ASPHALT); S.box(-46,8.9,-.6,-10,40,-.18,C.asph,M.ASPHALT);
  for (let i = 0; i < 7; i++) S.box(-5.4+i*1.25,9.3,-.18,-4.75+i*1.25,13.4,-.16,C.lait,M.ASPHALT); for (let i = 0; i < 9; i++) S.box(12.9,-34+i*4.4,-.18,13.1,-31.6+i*4.4,-.16,C.lait,M.ASPHALT);
  decoCorner(S);
  let u = -8.4; [[6.2,1,4],[5.6,2,2],[6.6,0,4],[5.8,5,2]].forEach(([w,k,f]) => { block(S,'x',u-w,u,k,f); u -= w; });
  u = -8.4; [[5.8,5,2],[6.8,4,3],[5.4,0,2],[6.4,1,3]].forEach(([w,k,f]) => { block(S,'y',u-w,u,k,f); u -= w; });
  const q = rng(5); for (const [a,b,h] of [[-14,-14,12],[-22,-13.5,10],[-13.5,-22.5,13],[-22.5,-22,9],[-30.5,-14,12.5],[-14,-31,9.5]]) { const i = -b|0; S.box(a-4,b-4,0,a+4,b+4,h,pick([C.chaux,C.creme,C.rose,C.sale]),M.PLASTER); S.box(a-1.5,b-1.5,h,a+1.5,b+1.5,h+2,C.chaux,M.PLASTER); if (i%3===0) citerne(S,a+2.5,b+2.5,h); for (let z = 5; z < h-1; z += 2.7) for (let j = -3; j < 3.5; j += 1.8) { S.box(a+j,b+4,z,a+j+.9,b+4.03,z+1.3,C.vitre,M.GLASS); S.box(a+4,b+j,z,a+4.03,b+j+.9,z+1.3,q()<.2?C.chaud:C.vitre,M.GLASS); } }
  palm(S,-14.6,5.6,12.5,1.2); palm(S,6.4,-13.6,10.5,1.1); ficus(S,-8.2,6.4,2.5,1.45); ficus(S,6.6,-8.2,2.5,1.5); lamp(S,8,-5,8,0); lamp(S,-18.6,8,8,Math.PI/2);
  for (const [x,y,a] of [[-4.4,1.7,Math.PI/2],[-2,1.7,Math.PI/2],[1.75,-3.9,0],[1.75,-6.3,0]]) chairTable(S,x,y,a); return S;
}
function journeeScene() {
  const S = streetScene(); S.push(1.3,5.9,0,0,1.5); cart(S); S.pop();
  const P = (n,x,y,d,o={}) => person(S,x,y,d,{...CROWD[n],s:1.12,...o});
  P('toi',1.2,3.7,1.4); P('chauffeur',7.0,6.2,Math.PI*.98); P('etudiante',7.7,4.1,Math.PI*.8); P('voisin',7.3,1.8,Math.PI*.7,{cup:0}); P('ouvrier',-5.4,7.3,.05,{cup:1,walk:1}); P('employee',5.2,-1.8,1.2,{});
  person(S,1.5,-6.7,0,{robe:1,top:hex('#B8926A'),skin:2,hair:C.sale,s:.9}); person(S,-4.4,1.0,Math.PI/2,{top:hex('#7A5A46'),leg:C.noir,skin:1,s:.9});
  S.push(-9.6,12.2,-.18,0,1.4); car(S,{col:C.rouge,taxi:1}); S.pop(); S.push(10.6,-7.2,-.18,Math.PI/2,1.4); scooter(S,0,0,0); S.pop();
  S.lights.push({p:[1.6,7.4,4.4],c:[1,.62,.26],i:3,k:.14}); return S;
}
const CAM = { yaw:45*up, pitch:27*up, s:34, cx:470, cy:890, at:[1,1,0] };
function ciel(g, W, H) { const s = g.createLinearGradient(0,0,0,H); s.addColorStop(0,'#3F6FA8'); s.addColorStop(.35,'#8FA9C0'); s.addColorStop(.68,'#EFC596'); s.addColorStop(1,'#FFAF5C'); g.fillStyle = s; g.fillRect(0,0,W,H); }
function halo(g, x, y, r, c) { const s = g.createRadialGradient(x,y,0,x,y,r); s.addColorStop(0,c+'FF'); s.addColorStop(.12,c+'AA'); s.addColorStop(.4,c+'33'); s.addColorStop(1,c+'00'); g.fillStyle = s; g.fillRect(x-r,y-r,2*r,2*r); }
function rr2(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x,y,w,h,r); }
const T = (g, s, x, y, size, col, o = {}) => letter(g, s, x, y, { size, col, cap:'butt', wt:.17, sp:2.2, ...o });
/* plaque emaillee, comme une plaque de rue */
function plaque(g, x, y, w, h, c = '#17539C', r = 5) { g.save(); g.shadowColor = 'rgba(20,10,30,.5)'; g.shadowBlur = 9; g.shadowOffsetY = 9; g.fillStyle = '#0B2A55'; rr2(g,x,y,w,h,r); g.fill(); g.restore(); const s = g.createLinearGradient(x,y,x+w*.4,y+h); s.addColorStop(0,'#fff'); s.addColorStop(.25,c); s.addColorStop(1,c); g.fillStyle = c; rr2(g,x,y,w,h,r); g.fill(); g.save(); rr2(g,x,y,w,h,r); g.clip(); g.globalAlpha = .13; g.fillStyle = '#fff'; g.beginPath(); g.moveTo(x,y); g.lineTo(x+w*.62,y); g.lineTo(x+w*.34,y+h); g.lineTo(x,y+h); g.fill(); g.globalAlpha = .3; g.fillStyle = '#000'; g.fillRect(x,y+h-1.6,w,1.6); g.restore(); g.strokeStyle = '#FBF3E2'; g.lineWidth = 1.5; rr2(g,x+3,y+3,w-6,h-6,r-2); g.stroke(); }
const BC = { yaw:90*up, pitch:16*up, s:3, cx:0, cy:0, at:[0,0,0] }, BP = (x, y, z) => [x, 568 - z*Math.cos(BC.pitch) + y*Math.sin(BC.pitch)];
const SHOPL = { sun:[-.55,.62,.62], sunCol:[3.5,2.2,1.15], skyTop:[.5,.52,.72], skyHor:[.62,.5,.46], bounce:[.12,.08,.06], exp:.78, bias:.7, tile:16 };
function meuble() {                            // le comptoir de la carriole, vu par le vendeur
  const S = new Scene(), Z = 152; const box = (a,b,c,d,e,f,col,m,t) => S.box(a,b,c,d,e,f,col,m,t);
  box(-10,-46,-20,330,0,66,C.bleu,0); box(-10,-46,134,330,0,144,C.bleu,0); box(-10,-46,66,9,0,134,C.bleu,0); box(311,-46,66,330,0,134,C.bleu,0); box(-10,-47,60,330,-44,140,C.bleuf,0);
  box(-10,-60,144,330,9,Z,hex('#C98A55'),M.WOOD); box(-10,-44,62,330,5,68,hex('#C98A55'),M.WOOD); box(-10,4,60,330,7,73,hex('#C98A55'),M.WOOD);
  // jarres
  const jar = (x, r, h, lvl, c, lid) => { S.cyl(x,-20,68,70,r,r,C.lait,0,30); S.cyl(x,-20,70,70+h*lvl,r-1.4,r-1.4,c,0,30); if (lid) S.cyl(x,-20,70+h,70+h+5,r*.86,r*.86,C.laiton,M.METAL,30); };
  jar(27,14,44,.62,C.cafe,1); const rb = rng(3); for (let i = 0; i < 60; i++) { const a = rb()*6.28, r = Math.sqrt(rb())*11; S.ball(27+Math.cos(a)*r,-20+Math.sin(a)*r,70+44*.62,1.7,mixc(C.cafe,C.brun,rb()*.5),0,6); }
  S.cyl(102,-20,70,75,12,12,C.lait,0,30); S.cyl(102,-20,107,114,5.4,5.4,hex('#C23B28'),0,20);
  for (let i = 0; i < 9; i++) S.cyl(176,-20,68+i*4.6,68+i*4.6+7,8.6,11.6,i&1?C.lait:C.creme,0,28); S.cyl(196,-14,68,86,7.4,9.6,C.lait,0,24,C.cafe);
  S.cyl(247,-20,68,102,14.5,5,hex('#54489A'),M.CLOTH,30); S.cyl(247,-20,102,118,5,1.2,C.lait,M.SAND,24); S.cyl(247,-20,79,83,11,9.4,C.lait,M.CLOTH,30); for (let i = 0; i < 4; i++) S.box(262+i%2*7,-12-(i>>1)*8,68,268+i%2*7,-6-(i>>1)*8,74,C.lait);
  // caisse enregistreuse en laiton
  box(10,-52,Z,132,-6,Z+16,C.bois,M.WOOD); box(14,-50,Z+16,128,-10,Z+58,C.laiton,M.METAL); box(20,-10,Z+20,122,-9.5,Z+53,hex('#F6EBD2')); box(20,-10,Z+53,122,-6,Z+56,C.laiton,M.METAL); box(20,-10,Z+18,122,-6,Z+20.5,C.laiton,M.METAL); for (const [x,r] of [[43,12],[99,12],[71,19]]) { S.wheel(x,-28,-20,Z+57,r,C.laiton,M.METAL,30); S.wheel(x,-20,-19,Z+57,r*.72,r>15?C.rouge:C.bleu,0,30); } for (let i = 0; i < 9; i++) S.ball(26+i*11.2,-8,Z+8,3,i%4===3?C.rouge:C.lait,0,10); S.ball(136,-28,Z+34,5,C.noir,0,12); S.bar([128,-28,Z+22],[136,-28,Z+34],3,C.acier,M.METAL);
  // piles de pieces, une par moment
  [161,108,135,48].forEach((v, k) => { const n = Math.round(v/12), x = 163+k*41, r = rng(k+4); S.cyl(x,-26,Z,Z+1.2,17,17,C.bleuf,0,30); for (let i = 0; i < n; i++) S.cyl(x+(r()-.5)*2.4,-26+(r()-.5)*2,Z+1.4+i*3.6,Z+4.4+i*3.6,12.4,12.4,i%3===1?hex('#EDC25A'):C.laiton,M.METAL,28); });
  // rideau de fer = finir la journee ; bouton rond = vitesse
  box(64,-3,7,314,-1,59,C.bleuf,0); for (let i = 0; i < 7; i++) { const z = 10+i*6.6; S.quad([68,-1,z],[310,-1,z],[310,4,z+2.4],[68,4,z+2.4],hex('#F2A71F')); S.quad([68,4,z+2.4],[310,4,z+2.4],[310,4,z+4.4],[68,4,z+4.4],hex('#F2A71F')); S.quad([68,4,z+4.4],[310,4,z+4.4],[310,-1,z+6.6],[68,-1,z+6.6],hex('#F2A71F')); } box(64,-2,54,314,7,58,C.laiton,M.METAL); box(168,2,9,210,9,13,C.acier,M.METAL);
  box(82,4,19,296,8,49,C.lait,0); for (const x of [88,290]) S.wheel(x,8,9.4,34,2.6,C.laiton,M.METAL,14); S.wheel(34,0,5,33,24.5,C.laiton,M.METAL,40); S.wheel(34,5,8,33,20.5,C.lait,0,40); return S;
}
function verre(g, x, z0, z1, r) { const a = BP(x-r,-20,z1), b = BP(x+r,-20,z0), y0 = a[1], h = b[1]-a[1]; const s = g.createLinearGradient(x-r,0,x+r,0); s.addColorStop(0,'rgba(255,255,255,.5)'); s.addColorStop(.12,'rgba(255,255,255,.12)'); s.addColorStop(.22,'rgba(255,255,255,.62)'); s.addColorStop(.32,'rgba(255,255,255,.08)'); s.addColorStop(.85,'rgba(255,255,255,.04)'); s.addColorStop(1,'rgba(255,240,210,.45)'); g.fillStyle = s; rr2(g,x-r,y0,2*r,h+3,4); g.fill(); }
function bouteille(g, x, lvl) { const [, y0] = BP(x,-20,70), y = v => y0 - v*.96; const p = () => { g.beginPath(); g.moveTo(x-12,y(0)); g.lineTo(x-12,y(20)); g.bezierCurveTo(x-12,y(28),x-5,y(28),x-5,y(38)); g.lineTo(x+5,y(38)); g.bezierCurveTo(x+5,y(28),x+12,y(28),x+12,y(20)); g.lineTo(x+12,y(0)); g.closePath(); }; g.save(); p(); g.clip(); g.fillStyle = 'rgba(210,228,240,.25)'; g.fillRect(x-13,y(40),26,42); g.fillStyle = '#FFF8EA'; g.fillRect(x-13,y(lvl),26,60); g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(x-9,y(30),3,28); g.fillStyle = 'rgba(120,80,60,.25)'; g.fillRect(x+7,y(30),5,40); g.restore(); p(); g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 1; g.stroke(); }
const encre = '#2A1712', lait = '#FFF6E4';
function etoile(g, x, y, r, c) { g.fillStyle = c; g.beginPath(); for (let i = 0; i < 16; i++) { const a = -Math.PI/2+i*Math.PI/8, q = i&1 ? r*.72 : r; g.lineTo(x+Math.cos(a)*q, y+Math.sin(a)*q); } g.fill(); }
function hud(g, caisse, jour, note) {
  plaque(g,6,9,102,38); T(g,caisse,57,35,14.5,lait,{al:'c',wt:.18}); plaque(g,212,9,52,38); etoile(g,226,28,7.5,'#FFC94A'); T(g,note,236,33.5,12,lait); plaque(g,270,6,44,44,'#17539C',22); g.fillStyle = lait; for (const y of [20.5,26.7,33]) g.fillRect(282,y,20,2.6);
}
/* six pictos dans un disque, pour la carte */
function picto(g, k, x, y, s, c) { g.save(); g.translate(x,y); g.scale(s,s); g.strokeStyle = g.fillStyle = c; g.lineWidth = 1.7; g.lineJoin = g.lineCap = 'round'; const P = d => g.stroke(new Path2D(d)), F = d => g.fill(new Path2D(d));
  if (k === 0) { P('M-5 7V-7H5V7Z'); F('M-3 -5h2v2h-2zM1 -5h2v2h-2zM-3 -1h2v2h-2zM1 -1h2v2h-2zM-1.5 3h3v4h-3z'); }
  if (k === 1) { P('M-7 -1L-5 -6H5L7 -1Z'); P('M-5 -1V7H5V-1'); F('M-1.5 2h3v5h-3z'); }
  if (k === 2) { P('M0 1V8M0 5C-3 5 -4 3 -4 2'); for (let i = 0; i < 5; i++) { const a = i*1.2566-1.57; g.beginPath(); g.arc(Math.cos(a)*3,-3.4+Math.sin(a)*3,2,0,7); g.fill(); } }
  if (k === 3) { P('M-8 -2L0 -6L8 -2L0 2Z'); P('M-4.5 0V5C-2 7 2 7 4.5 5V0'); }
  if (k === 4) { P('M-7 3V0L-4 -1L-2 -5H4L6 -1L8 0V3Z'); g.beginPath(); g.arc(-4,4,1.8,0,7); g.arc(5,4,1.8,0,7); g.fill(); }
  if (k === 5) { P('M-5 7V-7H2V7Z'); F('M-3.4 -5.4h3.8v3.6h-3.8z'); P('M2 0H4V4C4 6 7 6 7 4V-2L4.6 -4.4'); }
  if (k === 'pers') { g.beginPath(); g.arc(0,-4.2,2.9,0,7); g.fill(); F('M-4.6 7V3C-4.6 -1 4.6 -1 4.6 3V7Z'); }
  if (k === 'tasse') { F('M-6 -3H4V2C4 6 -6 6 -6 2Z'); P('M4 -1.5C8 -2 8 3 4 2.6'); P('M-3 -5.4V-7M1 -5.4V-7'); }
  if (k === 'sifflet') { g.beginPath(); g.arc(2,1.5,4.6,0,7); g.fill(); F('M-7.5 -3.5H3V1H-7.5Z'); }
  g.restore(); }
const SPOTS = ['Bureaux','Rue Pelvoux','Marché aux fleurs','École','Bord de route','Station-service'];
/* etal de fleurs */
function etal(S, x, y, a) { S.push(x,y,0,a); const q = rng(x*9+y*5|0); for (const u of [-1.9,1.9]) for (const v of [-.8,.8]) S.bar([u,v,0],[u,v,2.7],.1,C.bois); for (let i = 0; i < 8; i++) S.quad([-2.1+i*.53,-1.2,3.0],[-1.57+i*.53,-1.2,3.0],[-1.57+i*.53,1.3,2.4],[-2.1+i*.53,1.3,2.4],i&1?C.lait:hex('#B0663B'),M.CLOTH); for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) { const u = -1.7+i*.68, v = -.6+j*.65; S.cyl(u,v,0,.9-j*.25,.2,.27,C.gris,0,8); const c = [C.bougain,C.laiton,C.lait,C.rouge,hex('#E98BB0'),hex('#8A5FB0')][(i+j*2)%6]; for (let k = 0; k < 9; k++) S.ball(u+(q()-.5)*.55,v+(q()-.5)*.5,1.15-j*.25+q()*.3,.13,k%4?c:C.feuille,0,5); } S.pop(); }
function quartierScene() {
  const S = new Scene(), N = 58; S.box(-200,-200,-12,200,200,-7,hex('#4F3222'),M.WOOD); S.box(0,0,-7,N,N,-1.6,hex('#C9A27A'),M.SAND); S.box(0,0,-1.6,N,N,-.4,C.asph,M.ASPHALT);
  const ilot = (x, y, w, d) => { S.box(x,y,-.4,x+w,y+d,0,C.trot,M.PAVE); };
  const A = [[1,1,24,22],[34,1,23,22],[1,32,24,25],[34,32,23,25]]; A.forEach(a => ilot(...a));
  const inM = (x,y,f) => { S.push(x,y,0,0,.86); f(); S.pop(); };
  // fond gauche : rue Pelvoux, immeuble d'angle rond
  inM(22.5,20.5,() => { decoCorner(S,0); block(S,'x',-14.4,-8.4,2,3); block(S,'x',-20.6,-14.4,1,4); block(S,'y',-14.4,-8.4,5,2); block(S,'y',-21,-14.4,3,4); S.box(-22,-22,0,-9,-9,9,C.sale,M.PLASTER); citerne(S,-14,-14,9); dish(S,-11,-11,9,1); });
  // fond droit : bureaux
  inM(54,20.5,() => { S.box(-12,-12,0,-1,-1,21,C.sale,M.GLASS); for (let i = 0; i < 8; i++) { S.box(-12.6,-12.6,3+i*2.4,-.4,-.4,3.7+i*2.4,C.lait,M.PLASTER); } for (let i = 0; i < 9; i++) { S.box(-12.4+i*1.35,-.7,3,-12.1+i*1.35,-.3,21.5,C.lait); S.box(-.7,-12.4+i*1.35,3,-.3,-12.1+i*1.35,21.5,C.lait); } S.box(-9,-9,21,-5,-5,24,C.chaux,M.PLASTER); block(S,'x',-18.6,-12.8,0,2); block(S,'x',-23.6,-18.6,5,1); block(S,'y',-21,-13,4,3); });
  // devant gauche : ecole basse, cour et palmier
  inM(22.5,54,() => { S.box(-24,-15,0,-13,-6,5.6,C.creme,M.PLASTER,C.sale); S.box(-24,-6.1,5.5,-13,-5.4,6,hex('#B0663B')); for (let i = 0; i < 6; i++) { S.box(-23.4+i*1.8,-6.02,.6,-22.2+i*1.8,-5.95,2.3,C.vitre,M.GLASS); S.box(-23.4+i*1.8,-6.02,3.2,-22.2+i*1.8,-5.95,4.8,C.vitre,M.GLASS); } S.ring([[-25,1.5],[-12.4,1.5],[-12.4,-15]],[[-25,1.3],[-12.6,1.3],[-12.6,-15]],0,1.2,C.lait,M.PLASTER); });
  palm(S,7,50,7,.9); ficus(S,11.6,52,1.6,1.2); inM(22.8,45,() => { block(S,'x',-10,-.2,4,2); block(S,'y',-14,-.2,2,3); }); 
  etal(S,29.2,26,0);
  // devant droit : marche aux fleurs + station
  etal(S,38,36.5,0); etal(S,43.6,36.5,0); etal(S,38,40.6,0); etal(S,43.6,40.6,0); etal(S,49.2,36.5,0); inM(55.4,34.6,() => 0); ficus(S,36,45,1.8,1.4); ficus(S,48,41,1.8,1.4);
  S.push(47,51,0); S.box(-5.5,-3.4,3.7,6,3.4,4.3,C.lait,M.PLASTER); S.box(-5.6,3.4,3.7,6,3.5,4.3,C.ocre); S.box(6,-3.4,3.7,6.1,3.4,4.3,C.ocre); for (const u of [-3.6,3.8]) S.box(u-.2,-.2,0,u+.2,.2,3.7,C.gris); for (const u of [-1.5,1.6]) { S.box(u-.4,-.3,0,u+.4,.3,1.7,C.laiton); S.box(u-.3,.3,.8,u+.3,.33,1.5,C.noir); } S.pop(); S.push(39.4,53.5,0,0,.8); car(S,{col:C.lait}); S.pop();
  for (let i = 0; i < 9; i++) for (const o of [0,1]) o ? S.box(28.3,2+i*6.4,-.4,28.7,5+i*6.4,-.38,C.lait) : S.box(2+i*6.4,27.3,-.4,5+i*6.4,27.7,-.38,C.lait);
  ficus(S,24,31,0,.01); for (const [x,y] of [[4,24.8],[35,24.6],[52,24.6]]) ficus(S,x,y-2.4,1.7,1.1);
  S.push(9,29.6,-.4,0,.92); car(S,{col:C.rouge,taxi:1}); S.pop(); S.push(30.8,44,-.4,Math.PI/2,.92); car(S,{col:hex('#5E7F8C')}); S.pop(); S.push(20,25.6,0,0,.8); cart(S); S.pop();
  const q = rng(8); for (let i = 0; i < 16; i++) person(S,[25.3,35.2,24.2,40+q()*12][i%4]+q()*.6,[4+q()*44,3+q()*40,34+q()*20,44+q()*2][i%4],q()*6,{...Object.values(CROWD)[i%5],s:.62}); return S;
}
const MC = { yaw:45*up, pitch:37*up, s:11.4, cx:480, cy:500, at:[29,29,0] };
function proj(cam, x, y, z) { const cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw), sp = Math.sin(cam.pitch), cp = Math.cos(cam.pitch), a = cam.at, X = x-a[0], Y = y-a[1], Z = z-a[2]; return [(cam.cx + (sy*X-cy*Y)*cam.s)/3, (cam.cy + (sp*(cy*X+sy*Y) - cp*Z)*cam.s)/3]; }
/* bouton en email epais */
function bouton(g, x, y, w, h, s, size, c = '#F2A71F', t = encre, r = 9) { g.save(); g.shadowColor = 'rgba(15,5,0,.55)'; g.shadowBlur = 12; g.shadowOffsetY = 10; g.fillStyle = '#7A4306'; rr2(g,x,y+4,w,h,r); g.fill(); g.restore(); const q = g.createLinearGradient(0,y,0,y+h); q.addColorStop(0,'rgba(255,255,255,.45)'); q.addColorStop(.12,'rgba(255,255,255,.12)'); q.addColorStop(.6,'rgba(255,255,255,0)'); q.addColorStop(1,'rgba(90,30,0,.28)'); g.fillStyle = c; rr2(g,x,y,w,h,r); g.fill(); g.fillStyle = q; g.fill(); g.strokeStyle = 'rgba(255,246,228,.75)'; g.lineWidth = 1.2; rr2(g,x+3.5,y+3.5,w-7,h-7,r-3); g.stroke(); T(g,s,x+w/2,y+h/2+size/2,size,t,{al:'c'}); }
function jeton(g, x, y, r, n, st) { g.save(); g.shadowColor = 'rgba(15,5,0,.55)'; g.shadowBlur = 8; g.shadowOffsetY = 7; const q = g.createLinearGradient(x-r,y-r,x+r,y+r); if (st === 2) { q.addColorStop(0,'#9A8A78'); q.addColorStop(1,'#6E6054'); } else { q.addColorStop(0,'#FFE7A0'); q.addColorStop(.5,'#D9A032'); q.addColorStop(1,'#8E5D12'); } g.fillStyle = q; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); g.restore(); g.fillStyle = st === 1 ? '#17539C' : st === 2 ? '#B9A994' : '#FFF6E4'; g.beginPath(); g.arc(x,y,r*.8,0,7); g.fill(); if (st === 1) { g.strokeStyle = lait; g.lineWidth = 1.2; g.beginPath(); g.arc(x,y,r*.68,0,7); g.stroke(); } T(g,''+n,x,y+r*.4,r*.8,st===1?lait:encre,{al:'c',wt:.18}); }
/* silhouette lointaine, dans la brume */
function lointain(g, y) { const r = rng(21); for (let k = 0; k < 3; k++) { g.fillStyle = ['rgba(236,190,150,.55)','rgba(214,158,128,.6)','rgba(188,130,116,.65)'][k]; let x = -6; while (x < 326) { const w = 12+r()*24, h = 14+r()*30-k*7; g.fillRect(x,y-h+k*12,w+.5,120); if (r() < .4) g.fillRect(x+w*.4,y-h+k*12-5,w*.3,6); x += w; } } }
const DIR = {
  journee(q) { const st = bake(journeeScene(),960,1230,CAM,GOLD,q), m = bake(meuble(),960,1704,{...BC,cy:1704},SHOPL,q); return screen(g => {
    ciel(g,320,300); halo(g,222,74,170,'#FFE9B0'); lointain(g,112); g.drawImage(st,0,0,320,410); halo(g,222,74,110,'#FFD58A');
    // moment de la journee : plaque et course du soleil
    plaque(g,114,9,92,38); T(g,'Jour 1 · 19 h',160,26,11,lait,{al:'c',wt:.18}); g.strokeStyle = 'rgba(255,246,228,.6)'; g.lineWidth = 2; g.lineCap = 'round'; g.beginPath(); g.moveTo(124,36); g.lineTo(196,36); g.stroke(); g.strokeStyle = '#FFC94A'; g.beginPath(); g.moveTo(124,36); g.lineTo(180,36); g.stroke(); etoile(g,180,36,6,'#FFC94A');
    hud(g,'1 740 DH','','2,0'); g.save(); g.shadowColor = 'rgba(40,10,0,.45)'; g.shadowBlur = 14; g.shadowOffsetY = -4; g.drawImage(m,0,0,320,568); g.restore();
    // chiffres poses sur les objets
    let p = BP(71,-9,167); T(g,'452 DH',71,p[1]-17.6,18,encre,{al:'c',wt:.17}); T(g,'56 servis · 2 partis',71,p[1]-5.6,8.2,encre,{al:'c',wt:.15,sp:2});
    [['Matin',161],['Midi',108],['A.-m.',135],['Soir',48]].forEach(([a,b],k) => { const x = 163+k*41, y = BP(0,9,146)[1]; T(g,a,x,y-2.2+3,9,k===3?'#7A1408':encre,{al:'c',wt:.17,sp:2}); });
    verre(g,27,70,114,14); bouteille(g,102,7);
    [[52,'50'],[120,'6'],[206,'44'],[279,'138']].forEach(([x,s],i) => { const y = BP(0,-10,97)[1]; T(g,s,x-(i===3?4:0),y,14,i===1?'#FFD9CF':lait,{wt:.18,sp:1.9}); });
    g.fillStyle = '#C22A17'; g.beginPath(); g.moveTo(143,BP(0,-10,116)[1]); g.lineTo(154,BP(0,-10,95)[1]); g.lineTo(132,BP(0,-10,95)[1]); g.closePath(); g.fill(); g.strokeStyle = lait; g.lineWidth = 1.2; g.stroke(); T(g,'!',143,BP(0,-10,97)[1],9,lait,{al:'c',wt:.2});
    ['Café','Lait','Gobelets','Sucre'].forEach((s,i) => { const x = [42,114,192,264][i], y = BP(0,7,62)[1]; T(g,s,x,y,9,encre,{al:'c',wt:.16,sp:2}); });
    p = BP(34,8,33); T(g,'×3',34,p[1]+7,15,encre,{al:'c',wt:.18}); p = BP(190,4,33); T(g,'Finir la journée',190,p[1]+7,17.5,encre,{al:'c',wt:.18});
    // piece qui monte
    g.save(); g.shadowColor = 'rgba(40,10,0,.5)'; g.shadowBlur = 8; g.shadowOffsetY = 6; const x = 143, y = 212, w = g.createLinearGradient(x-20,y-12,x+20,y+12); w.addColorStop(0,'#FFE9A8'); w.addColorStop(.6,'#E3A52C'); w.addColorStop(1,'#9A6414'); g.fillStyle = w; rr2(g,x-31,y-12,62,24,12); g.fill(); g.restore(); T(g,'+8 DH',x,y+6,12.5,encre,{al:'c',wt:.19});
  }); },
  carte(q) { const m = bake(quartierScene(),960,1704,MC,{...GOLD,fog:null,sun:[-.62,.72,.72],exp:.72},q); return screen(g => {
    g.drawImage(m,0,0,320,568); const v = g.createRadialGradient(160,150,120,160,190,380); v.addColorStop(0,'rgba(30,10,5,0)'); v.addColorStop(1,'rgba(30,10,5,.72)'); g.fillStyle = v; g.fillRect(0,0,320,568);
    plaque(g,8,9,196,34); T(g,'Maârif : où ?',106,33,16,lait,{al:'c'}); 
    [[48,18,22],[21.5,22,0],[41,41,3],[12,50,6],[29.5,52,0],[48,52,4.5]].forEach(([x,y,z],i) => { const p = proj(MC,x,y,z), t = [p[0],p[1]-(i===1?40:26)]; g.strokeStyle = '#3A1D0C'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(...t); g.lineTo(...p); g.stroke(); g.strokeStyle = '#E3B04A'; g.lineWidth = 1.2; g.stroke(); jeton(g,t[0],t[1],i===1?17:13,i+1,i===1?1:i>3?2:0); });
    for (let i = 0; i < 6; i++) { jeton(g,29+i*52.4,336,22,i+1,i===1?1:i>3?2:0); if (i > 3) { g.save(); g.fillStyle = encre; picto(g,4,29+i*52.4,350,.62,encre); g.restore(); } }
    // etiquette cartonnee
    g.save(); g.shadowColor = 'rgba(15,5,0,.6)'; g.shadowBlur = 16; g.shadowOffsetY = 10; g.fillStyle = '#F7E8C9'; rr2(g,10,368,300,122,4); g.fill(); g.restore(); const r = rng(4); g.save(); rr2(g,10,368,300,122,4); g.clip(); for (let i = 0; i < 900; i++) { g.fillStyle = r() < .5 ? 'rgba(130,80,30,.10)' : 'rgba(255,255,255,.22)'; g.fillRect(10+r()*300,364+r()*126,r()*7,.5); } g.restore(); for (const x of [19,301]) { g.fillStyle = '#8E5D12'; g.beginPath(); g.arc(x,377,3.4,0,7); g.fill(); g.fillStyle = '#F3CF74'; g.beginPath(); g.arc(x-.8,376.2,2,0,7); g.fill(); }
    T(g,'Rue Pelvoux',28,393,17,'#17539C',{wt:.18}); T(g,'Rue dense · carriole',28,409,10.6,'#5B3A26',{wt:.15});
    [['Passage','pers',4,'bon'],['Concurrence','tasse',3,'café voisin'],['Commune','sifflet',3,'parfois']].forEach(([a,k,n,b],j) => { const y = 432+j*21; T(g,a,30,y,11.4,encre,{wt:.155}); for (let i = 0; i < 5; i++) { g.globalAlpha = i < n ? 1 : .2; picto(g,k,140+i*16,y-6,.86,encre); g.globalAlpha = 1; } T(g,b,226,y,11,'#5B3A26',{wt:.145}); });
    plaque(g,212,374,82,40); T(g,'71',253,393.5,13,lait,{al:'c',wt:.19}); T(g,'clients/jour',253,406.5,8.4,lait,{al:'c',wt:.16,sp:1.8});
    bouton(g,10,500,216,50,'Je m’installe ici',16); bouton(g,234,500,76,50,'Autre',12.5,'#F7E8C9');
  }); },
  histoire(q) {
    const S = new Scene(), W = wall(S,'x',0); S.seg = 3; S.box(-20,0,-.3,20,20,0,C.trot,M.PAVE); S.box(-20,-.6,0,-3.3,0,12,hex('#B8B4C6'),M.PLASTER); S.box(3.3,-.6,0,20,0,12,hex('#B8B4C6'),M.PLASTER); S.box(-3.3,-.6,4.3,3.3,0,12,hex('#B8B4C6'),M.PLASTER); S.box(-20,.0,0,-3.3,.08,1.5,hex('#2E6E78'),0); S.box(3.3,0,0,20,.08,1.5,hex('#2E6E78'),0);
    S.box(-3.3,-7,0,3.3,-6.8,5,hex('#E8C08A'),M.PLASTER); S.box(-3.4,-7,0,-3.3,0,5,hex('#E8C08A'),M.PLASTER); S.box(3.3,-7,0,3.4,0,5,hex('#E8C08A'),M.PLASTER); S.box(-3.3,-7,-.1,3.3,0,.02,hex('#9A6A44'),M.PAVE); for (let i = 0; i < 6; i++) { const z = 3.35+i*.28; S.quad([-3.3,-.1,z],[3.3,-.1,z],[3.3,.02,z+.14],[-3.3,.02,z+.14],hex('#3A7C86')); S.quad([-3.3,.02,z+.14],[3.3,.02,z+.14],[3.3,-.1,z+.28],[-3.3,-.1,z+.28],hex('#3A7C86')); } S.box(-3.5,-.05,4.9,3.5,.45,5.4,hex('#2A5C66'));
    for (const [x,y,w,h] of [[-2.4,-5.8,1.3,1.6],[-1.2,-6,1,.9],[1.9,-5.9,1.5,1.2],[2.2,-5.9,1,2.2]]) S.box(x-w/2,y-.5,0,x+w/2,y+.5,h,hex('#B98352'),M.WOOD); S.wheel(2.5,-3.6,-3.4,.8,.8,C.noir);
    S.box(-1.75,.5,0,.95,2.3,.12,C.bois,M.WOOD); for (const x of [-1.6,-.4,.8]) S.box(x-.1,.5,.12,x+.1,2.3,.5,C.bois,M.WOOD); for (let i = 0; i < 5; i++) S.box(-1.75,.5+i*.37,.5,.95,.8+i*.37,.62,hex('#B98352'),M.WOOD); S.push(-.4,1.35,.62,0,1.42); machine(S); S.pop();
    person(S,1.9,1.5,1.72,{top:hex('#C8472F'),leg:hex('#3B4A66'),skin:1,hair:C.noir,pose:2,s:1.22}); S.lights.push({p:[0,-2.2,4.1],c:[1,.58,.22],i:3.4,k:.07},{p:[-.4,3.6,3.9],c:[1,.66,.36],i:2.2,k:.16}); S.ball(0,-2.2,4.3,.16,C.chaud,M.GLOW,8); S.bar([0,-2.2,4.4],[0,-2.2,5],.04,C.noir);
    scooter(S,-4.6,2.3,.25); S.box(-6.4,.0,0,-6.2,.2,12,C.sale);
    windowOn(S,W,5.6,3,1.3,2.2,1,1); windowOn(S,W,-5.4,5.4,1.2,2,1,0); windowOn(S,W,0,7.2,1.2,2,1,0); 
    const m = bake(S,960,1080,{yaw:77*up,pitch:13*up,s:150,cx:500,cy:900,at:[0,1.5,0]},{ sun:[-.7,.5,.5], sunCol:[.14,.2,.42], skyTop:[.10,.15,.36], skyHor:[.20,.20,.36], bounce:[.03,.03,.05], exp:1.15 },q);
    return screen(g => { g.fillStyle = '#14182E'; g.fillRect(0,0,320,568); g.drawImage(m,0,0,320,360); const v = g.createLinearGradient(0,300,0,362); v.addColorStop(0,'rgba(14,14,30,0)'); v.addColorStop(1,'rgba(14,14,30,1)'); g.fillStyle = v; g.fillRect(0,300,320,62); g.fillStyle = '#0E0E1E'; g.fillRect(0,361,320,210); 
      // telephone pose au premier plan
      g.save(); g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = 24; g.shadowOffsetY = -4; const b = g.createLinearGradient(14,320,306,560); b.addColorStop(0,'#4A4550'); b.addColorStop(.1,'#1B1820'); b.addColorStop(1,'#0D0B12'); g.fillStyle = b; rr2(g,14,318,292,280,26); g.fill(); g.restore(); g.fillStyle = '#F3E3C6'; rr2(g,21,326,278,270,19); g.fill(); const s = g.createLinearGradient(21,326,299,470); s.addColorStop(0,'rgba(255,255,255,.55)'); s.addColorStop(.5,'rgba(255,255,255,0)'); g.fillStyle = s; g.fill(); g.fillStyle = '#17539C'; rr2(g,21,326,278,36,[19,19,0,0]); g.fill(); g.fillStyle = '#C8472F'; g.beginPath(); g.arc(44,344,12,0,7); g.fill(); g.fillStyle = '#C98F62'; g.beginPath(); g.arc(44,343,7,0,7); g.fill(); g.fillStyle = '#1E1A1A'; g.beginPath(); g.arc(44,341,7.4,Math.PI,0); g.fill(); T(g,'Yassine',64,350,13.5,lait); T(g,'21 h 40',286,349,9.5,lait,{al:'r',wt:.15});
      const bul = (y,h,ls) => { g.fillStyle = '#fff'; g.save(); g.shadowColor = 'rgba(80,40,10,.3)'; g.shadowBlur = 5; g.shadowOffsetY = 3; rr2(g,32,y,250,h,[4,13,13,13]); g.fill(); g.restore(); ls.forEach((l,i) => T(g,l,43,y+18+i*17,12.2,encre,{wt:.15})); }; bul(371,61,['Salam Amine. J’ai une machine','à café qui ne tourne pas.','J’ai pensé à toi.']); bul(438,44,['Tu la veux ? Je te la donne.','Lance ton truc.']);
      bouton(g,30,492,150,50,'Je la prends',15); bouton(g,188,492,102,50,'J’hésite…'.replace('…','...'),13,'#FFF9EC');
    }); },
  details(q) { const W = 1880, H = 900, S = new Scene(); S.seg = 2; // bande : stand, voiture, clients, immeubles
    S.box(-60,-60,-.4,60,60,0,hex('#D98F80'),0); const at = (u, v, f, s = 1, a = 0) => { S.push(u*.7071+v*.7071, -u*.7071+v*.7071, 0, a, s); f(); S.pop(); };
    at(-11.4,1,() => cart(S),1.1); at(-5.1,1.3,() => car(S,{col:C.bleu,open:1,wagon:1}),1.15,Math.PI); at(.2,3.4,() => person(S,0,0,.9,CROWD.chauffeur),1.4); at(2.2,3.4,() => person(S,0,0,.9,CROWD.etudiante),1.4); at(4.2,3.4,() => person(S,0,0,.9,CROWD.voisin),1.4);
    at(8.4,-1,() => decoCorner(S,1),.56); at(13.6,1.5,() => { block(S,'x',-3,3,0,3,3); S.box(3,-6,0,3.01,3,11,C.creme,M.PLASTER); },.7);
    const c = cnv(W,H), g = c.getContext('2d'); g.drawImage(bake(S,W,H,{yaw:45*up,pitch:24*up,s:56,cx:850,cy:690,at:[0,0,0]},{...GOLD,fog:null},q),0,0); return c; },
  titre(q) { const S = new Scene(), W = 1240, H = 1080; S.push(0,0,34); const txt = (s, x0, z0, k, c, d) => { const L = layout(s,k*10,{sp:3.2}); for (const p of L.poly) for (let i = 1; i < p.length; i++) { S.bar([x0-L.w/2+p[i-1][0],0,z0-p[i-1][1]],[x0-L.w/2+p[i][0],0,z0-p[i][1]],d,c,0); S.wheel(x0-L.w/2+p[i][0],-d/2,d/2+.002,z0-p[i][1],d/2,c,0,16); if (i===1) S.wheel(x0-L.w/2+p[0][0],-d/2,d/2+.002,z0-p[0][1],d/2,c,0,16); } return L.w; };
    S.box(-60,-4,-44,60,-.2,-2.2,C.ocre,M.PLASTER); S.box(-60,-4,-2.2,60,.5,-1.6,C.rose,M.PLASTER); for (const x of [-20,-12,-4,4,12,20]) { S.bar([x-1,-1.6,-1.6],[x-1,-1.6,12],.18,C.gris); } S.bar([-23,-1.6,3],[23,-1.6,3],.16,C.gris); S.bar([-23,-1.6,9],[23,-1.6,9],.16,C.gris);
    txt('Noss-Noss',0,9.0,.66,C.bleu,1.3); for (const e of [0,-9.5,-19]) for (let i = 0; i < 9; i++) { S.box(-36+i*8.4,-.19,-8.4+e,-33+i*8.4,-.1,-3.8+e,C.vitre,M.GLASS); S.box(-36.4+i*8.4,-.2,-8.8+e,-32.6+i*8.4,.3,-8.4+e,C.creme,M.PLASTER); } dish(S,-15.5,-1,-1.6,1.2);
    const c = cnv(W,H), g = c.getContext('2d'); ciel(g,W,H*.9); halo(g,1000,660,520,'#FFE3A0'); g.drawImage(bake(S,W,H,{yaw:72*up,pitch:9*up,s:21.5,cx:626,cy:620,at:[0,0,34]},{...GOLD,fog:null,bias:.06},q),0,0); return c; }
};
