# Les Trois Gorets

Jeu de plateforme à salles fixes, pop art punk, humour 16+, LitRPG : dix salles et un boss en trois phases. **Projet séparé des mini-jeux** du dépôt : il n'entre pas dans `npm test` ni dans le lot enfants.

## Contenu du dossier
- `index.html` : le jeu (un seul fichier de code, vanilla, hors ligne, polices embarquées).
- `media/` : images (`.webp`, `cover.jpg`) et musiques (`theme.mp3`, `boss.mp3`). Nécessaires au look ; sans elles le jeu reste jouable (dessins de secours, musique synthétisée).
- `art/` : sources des images (`src/`, `src3/`), polices et licences (`fonts/`), découpe (`tools/build.py`). Images et musiques générées avec Suno.
- `docs/` : `BRIEF.md` (cadrage), `FICHE.md` (règles, architecture, recette), `scenario/`, `gfx3/` (librairie graphique en service), `da/` (bible de direction artistique initiale).
- `docs/gfx/` et `docs/gfx2/` : **obsolètes**, conservés pour mémoire ; le jeu ne les utilise pas.
- `tests/` : recette Playwright (téléphone, tactile).

## Lancer
Ouvrir `index.html`, en gardant `media/` à côté.

Recette, depuis la racine du dépôt : `node trois-gorets/tests/jeu.spec.js`

## Règles
Reprises de `../AGENTS.md` : 3 à 5, 7 à 10 et les rôles. Différences :
- poids : code < 250 Ko hors polices, `index.html` < 400 Ko ;
- médias locaux autorisés, hors de `index.html` ;
- sauvegarde `tg:v1` ;
- événements `postMessage` avec `game:'trois-gorets'`.
