# Poings d'Encre (poings-dencre) — fiche

Jeu de boxe, caméra au-dessus de l'épaule, style manga pop art. Demande du propriétaire du produit (2 janvier). Contenu : `tools/poings-dencre/roster.json` (20 boxeurs, 4 ring girls, 4 titres), source unique, à valider par un humain avant publication.

## La règle en cinq lignes
1. Tu choisis un boxeur parmi 20 ; les 19 autres sont tes adversaires, du plus faible au plus fort.
2. En combat : l'adversaire annonce son coup (flèche + côté + couleur) ; tu esquives du bon côté ou tu gardes, puis tu frappes (Direct rapide, Crochet fort). Une esquive réussie ouvre une contre-attaque.
3. Chaque geste coûte du **Souffle** (cardio). Souffle bas : la vue se trouble, tes coups et ta défense ralentissent. Il revient quand tu te calmes.
4. Les coups portés remplissent l'**Encre** : 1 dose = coup spécial 1, 2 doses = coup spécial 2.
5. Avant chaque combat, 2 séances d'entraînement au choix (Attaque, Défense, Cardio). 4 ceintures : Derb (combat 4), Région (9), Maroc (14), Afrique (19).

## Dérogation aux règles 1 et 2 (décidée pour ce jeu, à confirmer par le propriétaire)
La demande impose des visuels et de la musique générés (Suno). Donc :
- `games/poings-dencre/index.html` reste **un seul fichier de code, < 150 Ko, sans dépendance**, et **entièrement jouable sans aucun asset** (dessin canvas de repli, sons synthétisés WebAudio).
- Les médias vivent dans `games/poings-dencre/assets/`, en URL relative, chargés à la demande, jamais bloquants ; tout échec de chargement est silencieux. Aucune requête hors de ce dossier.
- Budgets : image ≤ 70 Ko (WebP), musique ≤ 700 Ko par piste (MP3 mono bas débit), premier combat jouable avec ≤ 400 Ko de médias hors musique. La musique ne se charge qu'après le premier geste, et jamais si le son est coupé.
- `tools/publish` (un fichier) ne couvre pas ce jeu tant que l'intégration n'a pas tranché l'hébergement des médias.

Assets (noms fixes ; le jeu ne suppose jamais qu'ils existent) :
`f-<id>.webp` boxeur de face détouré 384×384, pieds en bas · `t-<id>.webp` vignette 128×128 (tête et gants) pour la grille de choix · `g-<id>.webp` ring girl détourée 384×384 · `bg-<tier>.webp` salle 540×540 vue depuis le ring (local, regional, national, continental) · `title.webp` 540×540 · `m-combat.mp3`, `m-menu.mp3`, `m-victoire.mp3`.

## Écrans
Accueil (Continuer / Nouvelle carrière / son) → Choix du boxeur (grille 4×5, fiche : nom, surnom, origine, histoire, 2 spéciaux, 2 danses, profil) → Carte de carrière (19 combats, 4 ceintures, prochain adversaire) → Entraînement (2 séances) → Face-à-face (VS) → Combat → Entre-rounds (ring girl + panneau du round) → Résultat (danse de victoire au choix parmi les 2 du vainqueur, ou défaite : « Revanche ») → Ceinture (ring girl du titre, sa phrase, partage).
Après le combat 19 : écran Champion d'Afrique, puis « Nouvelle carrière » avec un autre boxeur (les boxeurs déjà couronnés portent une ceinture dans la grille).

## Combat
- Vue : un canvas 2D logique 360×640 (mis à l'échelle). Fond de salle, cordes, adversaire de face (image détourée animée par transformations : penche, glisse, recule, flash, chute ; gros gant dessiné par le code qui fonce vers la caméra), effets manga (onomatopées, lignes de vitesse, trame de points pré-rendue), puis **ton boxeur de dos en bas de l'écran** (nuque, épaules, deux gants, dessinés par le code aux couleurs du boxeur). HUD en DOM.
- Commandes (zone basse, cibles ≥ 48 px) : `◀ Esquive` · `Garde` (maintenir) · `Esquive ▶` ; `Direct` · `Crochet` ; deux boutons spéciaux avec nom et coût en Encre.
- Adversaire : cycle garde → annonce (durée selon le rang, 0,9 s au combat 1 à 0,45 s au 19 ; plancher relevé après revue, 0,35 s étant hors de portée d'un réflexe humain) → coup → ouverture. Annonce = flèche ◀/▶ + gant qui s'allume du côté du coup + mot (« GAUCHE ! »/« DROITE ! »). Coup venant de la gauche : esquive à droite ou garde (et inversement). Garde : encaisse 30 % et coûte du Souffle. Esquive réussie : fenêtre de contre 0,6 s, dégâts ×2, Encre bonus.
- Frapper un adversaire en garde : 20 % des dégâts. Il s'ouvre après son propre coup, et de plus en plus quand il s'essouffle.
- Vie : à 0, mise au sol (compte affiché, relevé automatique à 50 % puis 35 %) ; troisième mise au sol = K.O. 3 rounds de 40 s ; sans K.O., décision aux points (dégâts infligés). Entre rounds : Vie +20 %, Souffle +50 %.
- **Souffle** : Direct 4, Crochet 7, Esquive 3, Garde maintenue en continu ; remonte à l'arrêt. Sous 35 % : effets progressifs jusqu'à 0 % — flou (voir plus bas), délais de frappe/esquive/garde jusqu'à +60 %, dégâts jusqu'à −30 %. Vaut aussi pour l'adversaire (annonces plus lentes, ouvertures plus longues) : le faire frapper dans le vide est une stratégie.
- **Flou sans filtre coûteux** : la scène est rendue dans un canvas hors écran réduit (jusqu'à 1/6) puis agrandie avec lissage, plus une image fantôme décalée. Pas de `filter: blur`, pas de `shadowBlur`.
- **Encre** : 0 à 2 doses. Spécial 1 = 1 dose, spécial 2 = 2 doses. 8 familles d'effet, paramétrées par boxeur (nom, couleur, onomatopée) :
  `puissance` gros dégâts, esquivable seulement · `rafale` 4 coups rapides · `brise-garde` traverse la garde et étourdit 1 s · `contre` posture 1,5 s : le prochain coup adverse est renvoyé · `souffle` vide 40 % du Souffle adverse · `eclair` annonce très courte, étourdit · `regain` rend 50 % de son Souffle · `feinte` l'annonce ment puis change de côté à mi-course.
  L'adversaire utilise aussi ses deux spéciaux, toujours annoncés par une bannière avec leur nom.
- Caractéristiques Attaque / Défense / Cardio de 1 à 10. Joueur : départ selon le `profile` du boxeur choisi, puis entraînement. Adversaire : selon son rang (1 à 19) et son profil.
- Défaite : « Revanche » immédiate avec une séance d'entraînement offerte. Aucune impasse.

## Entraînement (20 s par séance, 0 à 3 étoiles, fait monter la caractéristique)
- **Attaque — Pattes d'ours** : une cible apparaît à gauche ou à droite avec le coup demandé ; toucher le bon bouton dans le temps.
- **Défense — Pluie de gants** : le coach annonce des coups ; esquiver du bon côté ou garder.
- **Cardio — Corde à sauter** : toucher au rythme d'un repère qui bat ; la justesse fait les étoiles.
Toujours possible de passer une séance (0 étoile).

## Danses de victoire
Chaque boxeur a 2 danses nommées (`roster.json`), suites de 3 pas pris dans 10 primitives (`epaules, shuffle, toupie, saut, moulinet, vague, pompes, salut, robot, chasse`) jouées par transformation de son image (ou du dessin de repli), 4 s, en boucle jusqu'au bouton « Suite ». Le joueur choisit sa danse ; l'adversaire vainqueur tire la sienne au sort (graine).

## Ring girls
4 personnages adultes (une par titre) : panneau « ROUND n » entre les rounds (texte dessiné par le code sur la pancarte blanche qu'elle tient : zone sûre commune aux 4 images, x 122 à 262, y 12 à 62 dans le sprite 384 ; sans image, panneau dessiné seul), et remise de ceinture avec sa phrase. Tenue sportive, ton bon enfant.

## Technique
- Simulation à pas fixe (1/60 s), séparée du rendu ; tout aléa vient d'un générateur à graine.
- Règle 8 : chaque boxeur a une couleur **et** un symbole ; le côté d'un coup est donné par la flèche, la position et le mot, jamais par la couleur seule. Symboles dessinés de façon sûre (pas d'emoji).
- `prefers-reduced-motion` : pas de secousse d'écran ni de flash.
- Sauvegarde `mj:poings-dencre:v1` (boxeur, combat en cours, caractéristiques, ceintures, boxeurs couronnés, son, `rev`), dans un `try/catch`, plus l'historique durable R22 tel que décrit dans `docs/jeux/les-familles.md` (`MJ_CONFIG.storage`, événements `save` / `restore`).
- Son coupé tant qu'il n'y a pas eu de geste ; bouton son persistant.
- Crochets de test : `window.__game` = `state()`, `levels` (les 19 combats du boxeur courant), `loadLevel(n, fighterId?)` (place le joueur au niveau de caractéristiques attendu à ce stade : 2 étoiles par séance), plus `setSeed(n)` et `advance(ms)` (fait tourner la simulation sans attendre l'horloge). Aucune solution embarquée.
- Événements `postMessage` (source `mini-jeu`, game `poings-dencre`) : `ready`, `fight_start {n}`, `fight_end {n, win, rounds, ko}`, `title {tier}`, `career_end`, `save {data}`. Rien d'autre ne sort.
- Partage : `navigator.share`, repli presse-papiers ; texte sans spoiler (« J'ai décroché la ceinture du Derb dans Poings d'Encre 🥊 »).

## Tests (`node tests/poings-dencre.spec.js`)
Un robot lit `state()` et joue par les vrais boutons (tactile) en avançant la simulation : il gagne les 19 combats avec une graine fixée, pour au moins le premier et le dernier boxeur de la liste. Plus : jouable de 320 à 430 px sans défilement, cibles ≥ 44 px, poids du fichier < 150 Ko, aucune requête hors `assets/`, jeu jouable avec `assets/` vide, sauvegarde/reprise, stockage indisponible, effets du Souffle bas (délais mesurés, flou actif), 40 spéciaux et 40 danses tous déclenchables, événements `postMessage`.

## Lots
- **Lot 1** : moteur, combat, Souffle/flou, Encre et spéciaux, 20 boxeurs, carrière, sauvegarde, crochets, tests de victoire.
- **Lot 2** : entraînement, danses, ring girls et ceintures, médias (images, musique), partage, fin de carrière.

## Décision du propriétaire (2 janvier) : aucun personnage ni objet dessiné par le code
« Des jeux de cercles et de carrés pour faire un personnage, c'est non. » Tout ce qui est personnage ou objet à l'écran est une image générée (Suno) puis intégrée. Cette section l'emporte sur tout passage contraire plus haut (boxeur de dos « dessiné par le code », gros gant « dessiné par le code », dessin de repli, ceinture et pattes d'ours dessinées).
- Images ajoutées dans `assets/` (toutes en WebP détouré) :
  `b-<id>` boxeur de dos 384×384, pieds en bas (ton boxeur en combat, gants levés de chaque côté de la tête) ·
  `gk-<id>` gant 192×192 vu de derrière, à la couleur du boxeur (ton coup qui part vers l'adversaire) ·
  `gf-<id>` gant 192×192 de face, à la couleur du boxeur (le coup adverse qui fonce vers la caméra) ·
  `belt` ceinture 256 (plaque centrale vide : le titre s'écrit dessous, pas dessus) · `coach` le coach de face avec ses deux pattes d'ours 256 · `pad` patte d'ours seule 256 · `impact` éclat d'impact 256 · `rope` boxeur qui saute à la corde 256.
- Le code n'anime que des images (translation, rotation, échelle, opacité) et n'ajoute que du texte (onomatopées, ROUND n, titres), des lignes de vitesse et des trames.
- Tant qu'une image n'est pas chargée, ou si elle échoue : rien à la place du personnage, sauf une étiquette sobre (nom + symbole). Jamais de silhouette en formes. Le combat ne démarre (gong) qu'une fois les images du combat chargées ou après 3 s d'attente ; la logique reste jouable sans image.
- Budget médias révisé : 1,7 Mo d'images au total, un combat charge environ 250 Ko (fond, adversaire, ton dos, 2 gants, impact).
