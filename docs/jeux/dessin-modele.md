# Petit Pinceau (dessin-modele)

Jeu de dessin pas à pas pour enfants de 5 à 9 ans. Fichier : `games/dessin-modele/index.html` (un seul fichier, hors ligne, environ 55 Ko).

## Règle (en 5 lignes)

1. Le jeu montre un modèle en pixels. En haut, deux vues : le dessin entier (à gauche) et une loupe sur le morceau à faire (à droite).
2. Le dessin est découpé en petits morceaux ; un seul morceau est actif à la fois sur la grande grille.
3. L'enfant choisit une couleur dans la palette (chaque couleur a aussi un symbole) puis touche une case ou glisse le doigt pour en peindre plusieurs. La gomme (en haut) et le repeint corrigent les erreurs.
4. Quand le morceau est juste, une petite animation joue et le morceau suivant s'active ; les morceaux validés restent affichés.
5. À la fin, le dessin entier s'anime, son nom s'affiche (« Un poisson ! ») et une étoile est gagnée.

Pas de chronomètre, pas d'échec, pas de score punitif.

## Contenu

100 dessins originaux, 10 séries de 10, du plus simple au plus difficile :
Formes (5x5), Au marché (6x6), Animaux (7x7), La mer (8x8), La maison (8x8), Les véhicules (9x9), La nature, L'espace, La fête et Grand défi (10x10).
Les dessins sont triés par nombre de cases dans chaque série. Les morceaux sont des zones contiguës : ligne par ligne au début (séries 1-2), puis par parties du dessin.
Stockage compact (palette + chaîne d'indices). Source en ASCII : `tools/dessin-modele/art.js`, régénérée dans le jeu par `node tools/dessin-modele/build.js` (`--check` valide les limites et affiche les statistiques par série, `-v` détaille chaque dessin ; le constructeur refuse un dessin qui sort des limites).
Les noms et la reconnaissabilité des dessins restent à faire valider par un humain.

### Limites de lisibilité (vérifiées par le constructeur et par la suite de tests)

| Limite | Valeur |
| --- | --- |
| Grille | 10x10 au plus |
| Couleurs par dessin | 6 au plus (palette sur une seule ligne) |
| Cases colorées | 90 au plus (8 au moins) |
| Morceaux par dessin | 12 au plus |
| Taille d'un morceau | 2 cases au moins (jamais de morceau d'une seule case), 12 au plus ; 5 au plus pour la série 1 |
| Boîte englobante d'un morceau | 7 colonnes x 6 lignes au plus (pour que la loupe garde des cases de 22 px ou plus à 320 px de large) |
| Cases de la grille à 320x568 | 28 px au moins, sur les 100 dessins |
| Progression | la moyenne de cases par série croît strictement de la série 1 à la 10 ; le premier dessin d'une série a au moins 60 % des cases du dernier de la série précédente |

## Décisions de la deuxième passe (revue de lisibilité)

- **D1 Modèle lisible.** Deux vues côte à côte. À gauche, le dessin entier sur fond crème quadrillé ; le morceau en cours est cerné d'un contour sombre dessiné à l'EXTÉRIEUR (aucun trait dans les cases) ; tout le reste est voilé par un gris neutre uniforme (rgba 100,100,100 à 65 %) choisi pour qu'aucune couleur voilée ne ressemble à une couleur de la palette (testé). Les morceaux déjà validés sont voilés aussi : c'est la grille de l'enfant qui les montre. À droite, une loupe : le morceau en cours agrandi (cases de 22 px ou plus à 320 px, testé sur les 100 dessins et tous leurs morceaux) avec le symbole de chaque couleur ; les autres cases de sa boîte sont en gris neutre.
- **D2 Blanc différent de vide.** Les cases vides sont crème avec un quadrillage (modèle, loupe, grille, galerie, écran de fin). Le blanc est une vraie couleur : case blanche avec liseré gris et son symbole. Une case active non peinte est jaune pâle avec un point, jamais blanche.
- **D3 Taille.** Grille 10x10 au plus, 6 couleurs au plus, palette sur une seule ligne (la gomme est passée dans la barre du haut, à côté de l'œil, pour que 6 pastilles de 48 px tiennent sur 320 px). Les séries 9 et 10 (11x11 et 12x12) ont été redessinées en 10x10.
- **D4 Réponse immédiate.** Toucher hors du morceau actif fait pulser brièvement la zone active. Quand toutes les cases du morceau sont peintes et qu'il reste des erreurs, les cases fausses tressaillent tout de suite (la bonne couleur n'est pas montrée). L'œil fait clignoter les couleurs attendues et entoure d'un anneau rouge les cases fausses ou encore vides pendant 2 s. L'aide automatique (une case pulse doucement) arrive après 10 s sans progrès (20 s avant).
- **D5 Morceaux.** Aucun morceau d'une seule case : une case isolée est fusionnée avec un voisin ; si tous les voisins sont pleins, elle prend une case à un voisin.
- **D6 Progression.** Voir le tableau des limites. Test dédié.
- **D7 Dessins refaits.** Pastèque, montagne, comète, astronaute, licorne (ratés) ; étoile, raisin (remplacé par une carotte, la série 2 s'appelle donc « Au marché »), poire, citron, fraise, étoile de mer, coffre, bougie, montgolfière, tulipe, arc-en-ciel, boule à facettes, phare, chapeau de fête (douteux). Parasol et parapluie sont nettement différenciés (parasol rouge et blanc planté dans le sable, parapluie bleu à poignée en crochet sous la pluie). La montagne (triangle gris à sommet blanc) et le paysage (remplacé par un lion) ne se ressemblent plus. Le crabe (corps large arrondi, pinces rondes levées, yeux sur tiges) et la pieuvre (tête ronde, tentacules ondulés) changent de silhouette pour ne pas rappeler les ennemis d'un jeu d'arcade connu.
- **D8 Textes.** « Des ballons », « Une étoile » (un seul dessin porte ce nom ; l'autre est « Une étoile filante »), « Un petit gâteau » au lieu de cupcake. Espace fine insécable avant « ! ».
- **D9 Finitions.** Le dessin de fin ne recouvre plus le nom pendant l'animation (rebond sans dépassement, ancré en bas). Dans la galerie, le numéro et l'étoile sont sous l'image, jamais dessus. Une sauvegarde qui pointe sur un dessin verrouillé retombe sur le premier dessin non terminé. Rouvrir un dessin fini, ou en commencer un sans toucher la grille, ne crée plus d'« en cours » vide. Les boutons « suivant » et « maison » de l'écran de fin ignorent les touches pendant 0,7 s après son apparition (sinon le dernier geste de l'enfant, une touche qui valide le dernier morceau, déclenchait « suivant » tout de suite). La suite de tests laisse un délai réaliste entre un glisser et un toucher.

## Progression et sauvegarde

- Accueil : galerie des dessins terminés (vignettes) et gros bouton « jouer » vers le premier dessin non terminé.
- Les dessins se débloquent un par un ; une série commencée reste rejouable.
- Sauvegarde `localStorage` clé `mj:dessin-modele:v1` (try/catch) : dessins terminés, dessin en cours case par case (reprise exacte après fermeture), son. Une sauvegarde corrompue donne un départ propre.
- Son : bips WebAudio, coupé par défaut, bouton pour l'activer. Aucun fichier audio.

## Intégration

- `postMessage({source:'mini-jeu', game:'dessin-modele', event:'level_complete', level})` à la fin de chaque dessin.
- `window.__game` : `levels`, `palette`, `series`, `state()` (écran, niveau, morceau, cases, outil, `pulsing`, `shaking`, `marked`, `hintDelay`, `loupe`, etc.), `loadLevel(n)`, `fill()` (remplit le morceau courant), `solve()`, `cell(i)`, `setHintDelay(ms)`. Les modèles sont exposés dans `levels` (utile aux tests, contrairement à la règle « pas de solution exposée »).

## Tests

`node tests/dessin-modele.spec.js` : validité des 100 modèles (dimensions, indices, limites de lisibilité, morceaux couvrant chaque case une fois, difficulté croissante), parties jouées au toucher (premier et dernier dessin), glisser-peindre, œil, aide, reprise après rechargement, sauvegarde corrompue ou pointant sur un dessin verrouillé, déblocage, vues du haut (fond crème, voile, contour extérieur, loupe), blanc différent de vide, réponses immédiates (pulsation, tressaillement, anneaux), écran de fin, galerie, mises en page 320x568 / 360x640 / 430x932 (cibles de 48 px au moins, palette sur une ligne, cases de 28 px au moins sur les 100 dessins à 320x568), aucune requête réseau ni erreur console, mouvement réduit.
