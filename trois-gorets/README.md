# Les Trois Gorets

Jeu de plateforme à salles fixes, pop art punk, humour 16+, LitRPG. **Projet séparé des mini-jeux** du dépôt (il n'entre pas dans `npm test` ni dans le lot enfants).

- `index.html` — le jeu (un seul fichier de code, vanilla, hors ligne).
- `media/` — médias Suno facultatifs (`cover.jpg`, `theme.mp3`, `boss.mp3`). Le jeu marche sans.
- `docs/` — `BRIEF.md` (cadrage), `FICHE.md` (règles et architecture), `da/`, `scenario/`, `gfx/`.
- `tests/` — `node trois-gorets/tests/jeu.spec.js` (Playwright, téléphone, tactile).

Règles reprises de `../AGENTS.md` : 3 à 5, 7 à 10 et les rôles (Sonnet code, Opus relit, Haiku contrôle). Différences : poids < 250 Ko, médias locaux autorisés, sauvegarde `tg:v1`, événements `postMessage` avec `game:'trois-gorets'`.
