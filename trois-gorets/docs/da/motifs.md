# Les Trois Gorets — librairie de motifs (canvas 2D)

Sept motifs, tous testés dans `apercu.html` (même code). Règles communes :

- **Tout est pré-rendu une fois** au chargement, puis collé : les trames deviennent des `CanvasPattern` (`createPattern`), les formes deviennent des vignettes hors écran collées par `drawImage`.
- Jamais de `shadowBlur`, de `filter`, de dégradé ni de `globalCompositeOperation` exotique. Seul le scotch utilise `globalAlpha` (une fois, au pré-rendu).
- Coordonnées en pixels logiques (espace 320). Positions entières pour les aplats, demi-pixel pour les traits impairs.
- Aléa toujours à graine (déchirure) : le même dessin à chaque lancement, tests reproductibles.

Aides communes (à déclarer une fois) :

```js
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
// Pre-render any shape once, then ctx.drawImage(sprite, x, y) every frame.
const sprite = (w, h, draw) => { const c = mk(w, h); draw(c.getContext('2d')); return c; };
```

## 1. Trame de points (Ben-Day)

Points en quinconce à 45°. Sert aux ombres des décors (gris sur crème), aux fonds d'affiche, au voile de pause. Léger : `pitch 6, r 1.5` (≈ 20 %). Lourd : `pitch 5, r 2.2` (≈ 55 %). Passer `bg = null` pour une trame transparente à poser sur un aplat.

```js
function dotTile(fg, bg, pitch = 6, r = 1.5) {
  const c = mk(pitch * 2, pitch * 2), x = c.getContext('2d'), p = pitch;
  if (bg) { x.fillStyle = bg; x.fillRect(0, 0, p * 2, p * 2); }
  x.fillStyle = fg;
  for (const [a, b] of [[0, 0], [p * 2, 0], [0, p * 2], [p * 2, p * 2], [p, p]]) {
    x.beginPath(); x.arc(a, b, r, 0, 7); x.fill();
  }
  return c;
}
// once: const DOTS = ctx.createPattern(dotTile('#8A8578', null), 'repeat');
// draw: ctx.fillStyle = DOTS; ctx.fillRect(x, y, w, h);
```

## 2. Hachures

Diagonales à 45°, raccord parfait. Sert aux murs porteurs, à l'ombre sous les rebords, aux zones « interdites ». Gris sur crème pour le décor, noir sur couleur pour un objet.

```js
function hatchTile(fg, bg, s = 8, w = 2) {
  const c = mk(s, s), x = c.getContext('2d');
  if (bg) { x.fillStyle = bg; x.fillRect(0, 0, s, s); }
  x.strokeStyle = fg; x.lineWidth = w; x.lineCap = 'square'; x.beginPath();
  for (const o of [-s, 0, s]) { x.moveTo(o, s); x.lineTo(o + s, 0); }
  x.stroke();
  return c;
}
```

## 3. Éclair

Sept points, dans une boîte de `0.62 h × h`. Symbole de Coach Rillette, séparateur « VS », recharge prête. Contour en onglet (`miter`) : c'est le seul motif, avec l'étoile, qui a le droit d'être pointu.

```js
const BOLT = [[.58, 0], [.08, .56], [.42, .56], [.24, 1], [.92, .38], [.58, .38], [.86, 0]];
function bolt(ctx, x, y, h, fill, line = 3) {
  ctx.beginPath();
  BOLT.forEach(([a, b], i) => ctx[i ? 'lineTo' : 'moveTo'](x + a * h * .62, y + b * h));
  ctx.closePath(); ctx.lineJoin = 'miter';
  ctx.fillStyle = fill; ctx.fill();
  ctx.lineWidth = line; ctx.strokeStyle = '#111111'; ctx.stroke();
}
```

## 4. Étoile d'impact

Bulle d'onomatopée. Pointes irrégulières mais déterministes (`sin(i * 7.3)`), écrasée à 80 % en hauteur. Jaune ou crème, jamais rouge (le rouge est le mot, pas la bulle). Prévoir une marge de `0.25 R` autour pour les pointes.

```js
function burst(ctx, cx, cy, R, fill, n = 12, line = 3) {
  ctx.beginPath();
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 ? R * .58 : R * (1 + .16 * Math.sin(i * 7.3)), a = i * Math.PI / n - 1.2;
    ctx[i ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * r, cy + Math.sin(a) * r * .8);
  }
  ctx.closePath(); ctx.lineJoin = 'miter';
  ctx.fillStyle = fill; ctx.fill();
  ctx.lineWidth = line; ctx.strokeStyle = '#111111'; ctx.stroke();
}
```

## 5. Bande de scotch

Rectangle translucide aux bouts crantés, toujours de travers (`rot` entre ±0.3 et ±0.7 rad). Tient les affiches, les portraits, les panneaux de rébus. Jaune par défaut, rose en variante ; jamais vert.

```js
function tape(ctx, cx, cy, w, h, rot, fill = '#FFE600') {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot);
  ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(w / 2, -h / 2);
  for (let y = -h / 2, i = 0; y < h / 2; y += 4, i++) ctx.lineTo(w / 2 + (i % 2 ? 0 : 3), y + 4);
  ctx.lineTo(-w / 2, h / 2);
  for (let y = h / 2, i = 0; y > -h / 2; y -= 4, i++) ctx.lineTo(-w / 2 - (i % 2 ? 0 : 3), y - 4);
  ctx.closePath(); ctx.globalAlpha = .8; ctx.fillStyle = fill; ctx.fill();
  ctx.globalAlpha = 1; ctx.lineWidth = 1; ctx.strokeStyle = '#111111'; ctx.stroke();
  ctx.restore();
}
```

## 6. Déchirure de papier

Bord haut déchiqueté d'une feuille qui remplit `w × h`. Pour l'épaisseur du papier, dessiner deux fois : une passe grise 4 px plus haut (autre graine), puis la passe crème. Sert au bord de la zone de dialogue, aux transitions de salle, à l'écran titre.

```js
function tornEdge(ctx, x, y, w, h, fill, seed = 7, amp = 5) {
  let s = seed; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
  ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x, y + amp * rnd());
  for (let px = x + 4; px < x + w; px += 3 + rnd() * 6) ctx.lineTo(px, y + amp * rnd());
  ctx.lineTo(x + w, y + amp * rnd()); ctx.lineTo(x + w, y + h); ctx.closePath();
  ctx.fillStyle = fill; ctx.fill();
}
// tornEdge(ctx, 0, 356, 320, 12, '#8A8578', 11); tornEdge(ctx, 0, 360, 320, 8, '#FFF6E0', 7);
```

## 7. Damier

Carreaux de 8 px. Sol du local poubelles, bandeau de l'écran de boss, liseré de victoire. Noir et crème uniquement.

```js
function checkTile(a, b, s = 8) {
  const c = mk(s * 2, s * 2), x = c.getContext('2d');
  x.fillStyle = b; x.fillRect(0, 0, s * 2, s * 2);
  x.fillStyle = a; x.fillRect(0, 0, s, s); x.fillRect(s, s, s, s);
  return c;
}
```

## Lettrage d'affiche (complément, 12 lignes)

Ordre des passes : ombre en aplat décalée, contour, remplissage. `measureText` avant de poser : si le mot dépasse, réduire le corps, ne jamais couper.

```js
function posterText(ctx, t, x, y, size, fill, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate((o.rot || 0) * Math.PI / 180);
  ctx.transform(1, 0, -(o.skew ?? .18), 1, 0, 0);
  ctx.font = '900 ' + size + 'px ' + FONT_AFFICHE; ctx.textAlign = o.align || 'center';
  ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  const d = o.drop ?? Math.max(2, Math.round(size / 9));
  ctx.fillStyle = o.shadow || '#111111'; ctx.fillText(t, d, d);
  ctx.lineWidth = o.line ?? Math.max(3, Math.round(size / 7)); ctx.strokeStyle = '#111111';
  if (o.shadow) ctx.strokeText(t, d, d);
  ctx.strokeText(t, 0, 0); ctx.fillStyle = fill; ctx.fillText(t, 0, 0);
  ctx.restore();
}
```

## Budget et recettes

| Usage | Recette | Coût par image |
|---|---|---|
| Fond de salle | aplat crème + `dotTile(gris)` sur les murs + `hatchTile(gris)` sous les rebords, le tout dans **un** canvas 320×320 par salle, redessiné seulement au changement de salle | 1 `drawImage` |
| Voile de pause (radio, Syndic modal) | `dotTile(noir, null, 4, 1.4)` plein écran sur la zone de jeu figée | 1 `fillRect` |
| Onomatopée | `burst` + `posterText` pré-rendus dans une vignette 96×72 par mot | 1 `drawImage` |
| Recharge de compétence | disque de couleur + secteur en `hatchTile(noir)` + chiffre | 1 arc + 1 texte |
| Scanlines radio | tuile 4×4 avec 1 ligne `radioMid` à 45 % | 1 `fillRect` |

Poids : les sept fonctions et `posterText` pèsent de l'ordre de 2 Ko une fois minifiés.
