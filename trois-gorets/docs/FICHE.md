# Les Trois Gorets (trois-gorets) — fiche

## La règle en cinq lignes
1. Tu diriges Bûche de salle en salle (10 salles de 6 × 3 cases) : marcher, sauter, grimper, glisser, éviter pièges et bestioles.
2. Plaque, levier et clé débloquent le chemin ou le coffre ; trois portes ne s'ouvrent qu'en résolvant un **rébus** (4 choix).
3. À zéro PV, le Syndic commente et tu repars de l'entrée de la salle : jamais d'impasse.
4. Coach Rillette appelle par radio, le Syndic facture, six locataires rendent chacun un service.
5. Au bout du Sous-Sol : duel contre L'Huissier en trois phases, avec les compétences de Bûche, Paille et Brique.

Public adulte (16+) : ce jeu **ne va pas** dans le lot enfants « Soleil ».

Cadrage : `BRIEF.md`. Contenus : `scenario/contenu.json`, `scenario/niveau-1.md`. Look : `gfx3/README.md`, `gfx3/ui.md`.

## Les salles
| n | Salle | Contenu | Locataire (service, prix) |
|---|---|---|---|
| 1 | La cave à vin (vide) | marche, rebords | |
| 2 | Les casiers des locataires | saut, grimper, bière | Capitaine Gomina (encaisse un coup au boss, 0 €) |
| 3 | Le local poubelles | plaque, grille, tessons | |
| 4 | Sous les tuyaux | glissade, tessons | |
| 5 | Le local à vélos (sans vélo) | dalle, clé, limace, rébus | Monsieur Velours (réponse du prochain rébus, 15 €) |
| 6 | La chaufferie | levier, vapeur, zombie, coffre, rébus | Clé-de-Douze (+1 dégât, 25 €) |
| 7 | Le Gruyère Palace | deux rats de cabaret | Dame Braise (+1 PV, 7 €) |
| 8 | Ruelle du Sous-Sol Levant | limace | Mademoiselle Banco (quitte ou double sur les charges, 0 €) |
| 9 | Le couloir des compteurs | dalle, tessons, limace, rébus | Miso Kagé (+2 PV, 0 €) |
| 10 | Le bureau provisoire | boss | |

- Départ à 5 PV. Le coffre (clé de la salle 5 obligatoire pour quitter la salle) donne les baguettes (2 dégâts) et le niveau 2 ; à défaut, le niveau 2 vient à l'arène. Niveau 3 à la victoire.
- Locataires facultatifs, ✊ à côté : dialogue plein écran, offre Oui / Non, chaque service une fois par partie. Un soin à PV pleins n'est ni consommé ni facturé.
- Boss : 20 PV ; il n'encaisse les coups que coincé, essoufflé, étourdi ou en train de lécher une enveloppe. Phase 1 : tampon (deux cases devant lui). Phase 2 (≤ 12 PV) : lettre haute puis lettre basse. Phase 3 (≤ 5 PV) : deux coups d'affilée.
- Compétences : solo (4 dégâts, 12 s de recharge), sérénade (+2 PV, 15 s), liste (boss étourdi 3 s, 18 s). Critique au 4e coup porté.
- Défaite au boss : reprise à l'entrée de l'arène, +15 € de charges.

## Architecture
- **Simulation déterministe à 30 pas/s**, séparée du rendu (interpolé). Ni horloge ni `Math.random` : aléa à graine (`?seed=`, défaut 1987).
- **Logique sur grille** : chaque action dure un nombre entier de pas et finit sur une case ; une entrée peut être mise en file.
- **Plans** : constante `ROOMS` (3 lignes de 6 caractères, ennemis, locataire, décor, rébus, fond). Géométrie : `GFX.geom` (360 × 420, case 60 × 140).
- **Panneaux bloquants** (radio, rébus, dialogue, avis, écrans de boss) : la simulation est en pause.
- **Textes** : `contenu.json` collé tel quel dans `index.html`.
- **Graphismes** : librairie `GFX` v3 ; `gfx3/gfx.js` et `gfx3/fonts.css` (polices Bangers, Permanent Marker, Special Elite) collés tels quels. Images chargées depuis `media/` avec délai limite ; en cas d'échec, formes et glyphes de secours.
- **Médias** : tout chemin passe par `M()`. La page hôte peut les remplacer avec `window.TG_MEDIA = { 'theme.mp3': url, 'ui/radio.webp': url, … }` (clé = chemin sous `media/`).
- **Son** : effets et boucles en WebAudio, démarrés au premier geste, bouton son dans la pause. `theme.mp3` et `boss.mp3` remplacent les boucles quand ils se chargent.
- **Sauvegarde** `tg:v1` (try/catch) : point de reprise à l'entrée de la salle (PV, niveau, XP, clé, coffre, services), charges, décès, temps, appels vus, muet, victoire.
- **Commandes** : ◀ ▶ | ▲ ▼ ✊ ; en combat, 3 boutons de compétence avec recharge chiffrée. Clavier : flèches, espace, 1-2-3, Échap (pause).

## Crochets de test
`window.__game` : `levels`, `state()`, `loadLevel(n)`, `setAuto(bool)`, `step(input, n)` (entrées `L R U D A 1 2 3`), `seed(n)`, `ready`, `draws`, `audio`. Un rébus se résout par l'interface. Aucune solution embarquée.

## Événements vers l'hôte
`postMessage({source:'mini-jeu', game:'trois-gorets', event, …}, '*')`, sans donnée personnelle : `ready`, `start`, `checkpoint` `{room}`, `death` `{room}`, `boss`, `win` `{ticks, deaths, level}`, `share`.

## Recette
Depuis la racine du dépôt (Playwright) :

```
node trois-gorets/tests/jeu.spec.js          # 390 × 844
SMALL=1 node trois-gorets/tests/jeu.spec.js  # 320 × 568
SHOTS=1 node trois-gorets/tests/jeu.spec.js  # avec captures dans tests/shots/
```

- Rejoue `tests/solution.json` (graine 1987) : dix salles, trois rébus, boss, écran de fin, partage sans spoiler.
- Couvre aussi : tactile réel, mort et défaite, rechargement, sans `localStorage`, médias absents ou muets, ennemis, locataires, compétences, tailles d'écran, poids, absence d'URL externe.

## Images
`python3 art/tools/build.py` (Pillow, numpy, scipy), depuis `trois-gorets/`, régénère `media/`, `art/atlas.json`, `docs/gfx3/gfx.js` et `fonts.css` ; recoller ensuite ces deux derniers dans `index.html`.
