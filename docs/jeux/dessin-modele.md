# Petit Pinceau (dessin-modele)

Jeu de dessin pas à pas pour enfants de 5 à 9 ans. Fichier : `games/dessin-modele/index.html` (un seul fichier, hors ligne, environ 51 Ko).

## Règle (en 5 lignes)

1. Le jeu montre un modèle en pixels, en petit, en haut de l'écran.
2. Le dessin est découpé en petits morceaux ; un seul morceau est actif à la fois sur la grande grille.
3. L'enfant choisit une couleur dans la palette (chaque couleur a aussi un symbole) puis touche une case ou glisse le doigt pour en peindre plusieurs. Une gomme et le repeint corrigent les erreurs.
4. Quand le morceau est juste, une petite animation joue et le morceau suivant s'active ; les morceaux validés restent affichés.
5. À la fin, le dessin entier s'anime, son nom s'affiche (« Un poisson ! ») et une étoile est gagnée.

Pas de chronomètre, pas d'échec, pas de score punitif. Aide sans pénalité : bouton « oeil » (les couleurs attendues clignotent 2 s) ; après environ 20 s sans progrès, une case fausse ou vide pulse doucement.

## Contenu

100 dessins originaux, 10 séries de 10, du plus simple au plus difficile :
Formes (5x5), Fruits (6x6), Animaux (7x7), La mer (8x8), La maison (8x8), Les véhicules (9x9), La nature (10x10), L'espace (10x10), La fête (11x11), Grand défi (12x12).
De 2 à 7 couleurs, morceaux de 3-4 cases (série 1) jusqu'à environ 7 cases en moyenne (série 10, 12 cases au plus).
Les morceaux sont des zones contiguës : ligne par ligne au début (séries 1-2), puis par parties du dessin.
Les dessins sont stockés de façon compacte (palette + chaîne d'indices) ; la source en ASCII est `tools/dessin-modele/art.js`, régénérée dans le jeu par `node tools/dessin-modele/build.js` (`--check` affiche des statistiques par série).
Les noms et la reconnaissabilité des dessins sont à faire valider par un humain (planche de contrôle générable avec Playwright).

## Progression et sauvegarde

- Accueil : galerie des dessins terminés (vignettes) et gros bouton « jouer » vers le premier dessin non terminé.
- Les dessins se débloquent un par un ; une série commencée reste rejouable.
- Sauvegarde `localStorage` clé `mj:dessin-modele:v1` (try/catch) : dessins terminés, dessin en cours case par case (reprise exacte après fermeture), son. Une sauvegarde corrompue donne un départ propre.
- Son : bips WebAudio, coupé par défaut, bouton pour l'activer. Aucun fichier audio.

## Intégration

- `postMessage({source:'mini-jeu', game:'dessin-modele', event:'level_complete', level})` à la fin de chaque dessin.
- `window.__game` : `levels`, `palette`, `series`, `state()`, `loadLevel(n)`, `fill()` (remplit le morceau courant), `solve()`, `cell(i)`, `setHintDelay(ms)`. Les modèles sont exposés dans `levels` (utile aux tests, contrairement à la règle « pas de solution exposée »).

## Tests

`node tests/dessin-modele.spec.js` : validité des 100 modèles (dimensions, indices, morceaux couvrant chaque case une fois, difficulté croissante), parties jouées au toucher (premier et dernier dessin), glisser-peindre, oeil, reprise après rechargement, sauvegarde corrompue, déblocage, mises en page 320x568 / 360x640 / 430x932 (cibles >= 48 px), aucune requête réseau ni erreur console, mouvement réduit.

Le bouton « suivant » et « maison » de l'écran de fin ignorent les touches pendant 0,7 s après l'apparition, pour éviter un clic fantôme du dernier geste.
