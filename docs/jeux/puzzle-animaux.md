# Zoo en Morceaux (`puzzle-animaux`) — fiche

**Règle.** Le jeu montre l'image d'un animal ; elle est éclatée en pièces rectangulaires mélangées dans une réserve en bas de l'écran. On les glisse sur le plateau (ou on touche une pièce puis son emplacement) jusqu'à reconstituer l'animal. Pas de chronomètre, pas de compteur de coups, pas d'échec : une pièce lâchée trop loin revient doucement dans la réserve, sans son ni message.

**Public.** Enfant de 5 à 9 ans, téléphone en portrait (320 à 430 px). Presque pas de texte, boutons ≥ 48 px, icônes. Pas de partage, pas de lien externe, pas de défi.

**Parcours.** 60 niveaux : 20 animaux (requin, tortue, lion, éléphant, girafe, perroquet, baleine, manchot, singe, zèbre, hippopotame, crocodile, papillon, hibou, renard, dauphin, pieuvre, chameau, flamant rose, coq), chacun à 3 tailles de découpe. Niveaux 1-7 : 2×2 · 8-14 : 2×3 · 15-22 : 3×3 · 23-30 : 3×4 · 31-38 : 4×4 · 39-46 : 4×5 · 47-53 : 5×5 · 54-60 : 5×6 (30 pièces max). Les 20 premiers niveaux sont en grandes pièces (≤ 9), puis on repasse en plus fin (niveaux 21-40 puis 41-60). Déblocage un par un ; tout niveau terminé reste rejouable depuis l'album. Une étoile par niveau terminé.

**Écrans.** Accueil : compteur d'étoiles, gros bouton « Jouer » (reprend le puzzle en cours, sinon le premier niveau non terminé), album des 20 animaux (grisé tant qu'il n'est pas reconstitué, 3 pastilles = 3 découpes) ; toucher un animal ouvre ses 3 découpes. Jeu : modèle en petit (touchable pour l'agrandir ~2,5 s), barre de progression sans chiffre, bouton œil, bouton son, plateau avec contours, réserve défilable horizontalement (sans défilement de page). Fin : l'image se recompose sans jointures, l'animal bouge (nage, saute, se balance, vole), son nom (« Le requin ! »), étoile, bouton « suivant ».

**Gestes.** Glisser une pièce vers le haut vers le plateau ; elle s'aimante si le centre de la pièce tenue est à moins de 0,8 × la plus petite dimension d'une case de sa place. Un glissement horizontal sur la réserve la fait défiler (c'est le navigateur qui décide, `touch-action: pan-x` sur les pièces). Alternative sans glisser : toucher une pièce (elle se sélectionne), puis son emplacement ; un mauvais emplacement tressaille, la sélection reste.

**Aides sans punition.** Œil : image entière en transparence 2 s. Après 25 s sans pose, l'emplacement d'une pièce de la réserve pulse doucement (avec `prefers-reduced-motion` : surbrillance fixe).

**Mélange.** Graine fixe par niveau (`4242 + 7919 × (n-1)`), l'ordre de la réserve ne met jamais une pièce à son propre rang.

**Sauvegarde.** `localStorage` `mj:puzzle-animaux:v1` : `{v:1, done:[niveaux], cur:{n, placed:[pièces posées]}, scr, sound}`. Reprise exacte du puzzle en cours ; champ invalide → valeur par défaut, sauvegarde illisible → départ propre.

**Intégration.** `postMessage({source:'mini-jeu', game:'puzzle-animaux', event:'level_complete', level})` — seul événement émis, aucune donnée personnelle.

**Son.** Coupé par défaut ; bips WebAudio (pose, fin) si l'enfant active le bouton.

**Illustrations.** 20 scènes SVG originales en ligne (style plat, rond, décor différent par animal : mer, plage, savane, banquise, jungle, rivière, nuit, forêt d'automne, désert, ferme…), aucune image bitmap, aucun personnage sous licence. À faire valider par un humain avant publication (reconnaissance des animaux par un enfant).

**Fichiers.** `games/puzzle-animaux/index.html` (≈ 82 Ko), `tests/puzzle-animaux.spec.js` (page servie en http local, vrais glisser-déposer tactiles par le protocole DevTools).

## Décisions de la deuxième passe (revue Opus, parties jouées)

- **D1 pièces interchangeables.** Au sein d'un niveau, deux pièces dont le rendu est indiscernable (moins de 3 % de pixels différant de plus de 40/255, mesuré sur un rendu 300×300 de l'animal) forment une classe ; une pièce est acceptée sur toute case libre de sa classe (glisser, aimant = case libre la plus proche de la classe, toucher-toucher, aide, sauvegarde). Les classes sont calculées par `tools/puzzle-animaux/classes.js` et embarquées (table des niveaux ayant des jumelles) ; le test les recalcule et échoue si la table est périmée (à relancer après toute retouche d'illustration : `node tools/puzzle-animaux/classes.js`). Victoire = toutes les cases couvertes.
- **D2 prise.** Réserve en `touch-action: none`, défilement piloté par le code. Un glissement qui part vers le haut à plus de 20° au-dessus de l'horizontale prend la pièce ; tout autre glissement fait défiler la réserve ; un appui maintenu 150 ms prend la pièce dans n'importe quelle direction ; un appui maintenu sans bouger sélectionne (toucher-toucher). Niveau 1 : une main animée montre pièce → case jusqu'à la première pose.
- **D3 réserve stable.** Chaque pièce garde sa rangée et sa colonne ; seule une colonne devenue vide se referme (un cran). Si la réserve défile : au moins 3 pièces visibles, la bordure droite coupe une pièce (jamais un espace), dégradé et flèche côté où il reste des pièces, calage du défilement sur la colonne.
- **D4 aide.** La pièce ET sa case pulsent ; la réserve défile jusqu'à la pièce si elle est hors écran.
- **D5 une partie par niveau.** `pr[niveau] = {placed, used}` ; rejouer un animal ne touche pas aux autres puzzles ; « Jouer » ouvre toujours le premier niveau non terminé avec ses pièces posées. L'ancien format (`cur:{n,placed}`) est relu.
- **D6 fin.** Le nom tient sur une ligne (taille adaptative, 34 px puis réduite), espace fine insécable avant « ! ».
- **D7 contours.** Trait plein-couleur `#52688A`, contraste ≥ 3:1 sur le plateau et sur la case.
- **D8 robustesse.** Reprise d'une pièce pendant son retour sans doublon ; après « Suivant », la réserve ignore les touchers 400 ms ; `lostpointercapture`, `visibilitychange` et `blur` annulent le glisser (la pièce revient).
- **D9.** Animal verrouillé : le cadenas tressaille au toucher. Paysage (écran bas) : icône « tourne ton téléphone », sans texte.
- **D10 contenu.** Dauphin gris clair qui saute hors de l'eau, long bec, sans dents (le requin est inchangé) ; tête du zèbre refaite (de face) ; « Le flamant rose », « Le manchot ». Plus d'ombre portée sur les pièces de la réserve (une ombre légère sur la seule pièce tenue).
- **Limites connues.** Les jumelles ne sont pas toutes supprimées des illustrations (grands aplats d'eau, de ciel, d'herbe) : elles sont gérées par D1 plutôt que retouchées ; l'ensemble des niveaux contenant des jumelles est dans le test D1.
