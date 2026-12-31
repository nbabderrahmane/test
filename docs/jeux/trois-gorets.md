# Les Trois Gorets (trois-gorets) — fiche

Cadrage : `docs/jeux/trois-gorets/BRIEF.md`. Contenus : `scenario/contenu.json` et `scenario/niveau-1.md`. Look : `da/DA.md`, `da/tokens.json`. Graphismes : `gfx/gfx.js` (collé tel quel dans le jeu).

## La règle en cinq lignes
1. Tu diriges Bûche de salle en salle (8 × 4 cases) : marcher, sauter les trous, grimper les rebords, éviter les pics.
2. Plaques, leviers et clés ouvrent les grilles ; deux portes ne s'ouvrent qu'en résolvant un **rébus** (4 choix).
3. Trois cœurs. À zéro, le Syndic te facture et tu repars de l'entrée de la salle : jamais d'impasse.
4. Coach Rillette appelle par radio pour expliquer (ou pas) ; Le Syndic distribue niveaux, succès et pénalités.
5. Au bout du Sous-Sol : duel contre L'Huissier — frapper, parer, et les compétences de Paille, Bûche et Brique.

Public adulte (16+) : ce jeu **ne va pas** dans le lot enfants « Soleil ».

## Architecture (décisions de conception)
- **Simulation déterministe à pas fixe** (30 pas/s), séparée du rendu (interpolé à l'affichage). `sim(state, input)` ne lit ni l'horloge ni `Math.random` : tout aléa vient d'un générateur à graine (`?seed=`, défaut fixe). C'est ce qui permet de rejouer une solution en test.
- **Logique sur grille** : le héros occupe une case ; chaque action (pas, saut de 1 ou 2 cases, grimper, descendre, s'accroupir, frapper, parer) dure un nombre entier de pas et se termine sur une case. Les entrées sont mises en file (1 d'avance) pour une réponse immédiate.
- **Salles** : tableaux de 4 lignes de 8 caractères + liste d'objets liés (plaque→grille, levier→grille, clé→porte, rébus→porte). Point de reprise à l'entrée de chaque salle.
- **Combat de boss** dans le même moteur (arène plate) : attaques télégraphiées (préparation visible ≥ 0,6 s, cases visées marquées d'un symbole), 3 phases, 3 compétences à recharge, PV chiffrés, dégâts affichés, journal de combat du Syndic, montée de niveau et butin à la victoire.
- **LitRPG** : XP (salles, coffres, rébus, boss), niveau, 4 stats affichées en pause, succès. Effet réel simple : le niveau ajoute des dégâts.
- **Radio et encadrés** : la simulation est en pause pendant un appel ; toucher fait avancer, « Passer » toujours visible. Un appel ne se rejoue pas (mémorisé).
- **Son** : effets et boucle musicale en WebAudio synthétisé, démarrés au premier geste, bouton muet. Si la page hôte fournit `window.MJ_CONFIG.media = { music, boss, cover }` (URL ou data URI), le jeu les utilise à la place ; sinon il s'en passe. Aucune requête du jeu seul.
- **Sauvegarde** `mj:trois-gorets:v1` (try/catch) : salle de reprise, PV, XP, objets, appels vus, muet. Reprise instantanée.
- **Écran** : bandeau 40 px (♥ PV, NIV, XP, pause), scène carrée 320×320 logique mise à l'échelle, zone basse = commandes (◀ ▶ | ▲ ▼ ✊, cibles ≥ 56 px) ; en combat, 3 boutons de compétence avec leur recharge chiffrée. Clavier : flèches, espace, 1-2-3.

## Crochets
- Test : `window.__game` = `state()`, `levels`, `loadLevel(n)`, plus `setAuto(bool)` (arrête la boucle temps réel), `step(input, n)` (avance la simulation de `n` pas avec l'entrée donnée), `seed(n)`, `answerRebus(i)` interdit — un rébus se résout par l'interface. Aucune solution embarquée.
- Hôte : `postMessage({source:'mini-jeu', game:'trois-gorets', event, …})`, événements : `ready`, `start`, `checkpoint` `{room}`, `death` `{room}`, `boss` , `win` `{ticks, deaths, level}`, `share`. Aucune donnée personnelle.

## Recette (`node tests/trois-gorets.spec.js`)
- Rejoue `tools/trois-gorets/solution.json` (entrées pas à pas, graine fixée) : traverse toutes les salles, ouvre les deux rébus par l'interface, bat le boss → `win`.
- Une partie du trajet jouée au vrai tactile (boutons) ; mort puis reprise ; rechargement en cours de niveau ; sans `localStorage` ; 320 et 430 px sans défilement ; cibles ≥ 44 px ; zéro requête ; zéro erreur console ; poids < 150 Ko.
