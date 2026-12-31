# Habillage illustré `gfx2.js`

Surcouche de `../gfx/gfx.js` (même API, mêmes noms, mêmes nombres d'images). `GFX.v2` vaut `true`, `GFX.ready` se résout quand toutes les images sont chargées ou en échec.

## Remplacé
Sprites (Bûche, Paille, Brique, Huissier, rat), tuiles, portraits (7) et fonds (`cave`, `cave2`, `poubelles`, `chaufferie`, `arene`).

## Reste en v1
- Les affiches `poster` 0-2 et tous les effets `fx`.
- Tout élément dont l'image n'est pas (encore) chargée. Pour `cave2`, le repli est `cave` v1.

## Limites
- Peu de poses dessinées : marche et course alternent 2 à 4 poses ; respiration et rebonds sont simulés par décalage ou étirement.
- Liseré crème volontaire (2 px d'atlas) autour des personnages, pour les fonds sombres.
- Portraits qui parlent : zoom léger seulement, pas de bouche animée.
- Portée dessinée : `strike` 37 px, `slam` 48 px (le moteur annonce 55).

## Intégration dans `index.html` (2 lignes)
1. Après le `</script>` du bloc `GFX`, avant `GFX.init(2)` : `<script src="docs/gfx2/gfx2.js"></script>` (ou coller le fichier, pour la règle du fichier unique).
2. Après `GFX.init(2);` : `GFX.ready.then(function () { /* redessiner les portraits et écrans fixes */ });`

## Clés `TG_MEDIA` (sinon `media/<fichier>`, chemin relatif à la page)
| Clé | Fichier | Octets |
|---|---|---|
| `atlasChars` | `atlas-chars.webp` | 297 804 |
| `atlasProps` | `atlas-props.webp` | 146 458 |
| `atlasPortraits` | `atlas-portraits.webp` | 56 506 |
| `bgCave` | `bg-cave.webp` | 46 600 |
| `bgCave2` | `bg-cave2.webp` | 67 326 |
| `bgPoubelles` | `bg-poubelles.webp` | 42 998 |
| `bgChaufferie` | `bg-chaufferie.webp` | 59 912 |
| `bgArene` | `bg-arene.webp` | 60 336 |

Total : 778 Ko d'images ; `gfx2.js` : 6 976 octets.

## Régénérer
`python3 art/tools/build.py` (Pillow, numpy, scipy) réécrit `media/*.webp`, `art/atlas.json` et `gfx2.js` (source : `art/tools/gfx2.src.js`).
Captures : `python3 -m http.server 8765` dans `trois-gorets/`, puis `node art/tools/shoot.js`.
