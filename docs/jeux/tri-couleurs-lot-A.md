# Pile Poil — lot A : 300 niveaux et habitude

Aucune dépendance serveur ni super-app. Tout reste dans `games/tri-couleurs/index.html` (< 150 Ko), hors ligne.

## 1. Niveaux
- **300 niveaux fixes**, en **15 mondes de 20** (cinquième passe : les mondes 11 à 15 s'ajoutent aux 200 niveaux et aux 120 niveaux du jour, qui n'ont pas changé d'un octet). Les 10 niveaux actuels restent les niveaux 1 à 10 (la progression des joueurs est conservée).
- Produits hors ligne par `tools/gen-levels.js` : génération en masse, notation par le solveur (longueur de solution, nombre d'impasses rencontrées), sélection.
- **Courbe en dents de scie** : dans un monde, la difficulté monte, avec une respiration tous les 4 à 5 niveaux ; le dernier niveau d'un monde est son plus dur ; le premier du monde suivant est facile et présente la nouveauté.
- **Mécaniques**, introduites une par une, puis combinées :
  | Mécanique | Règle |
  |---|---|
  | Tube haut | hauteur 5 au lieu de 4 |
  | Un seul tube vide | moins de marge |
  | Tube court | un tube de capacité 2 remplace un tube vide |
  | Billes mystère | seule la bille du dessus est visible ; les autres se révèlent quand on les découvre, et restent révélées, y compris après Annuler, Recommencer et un rechargement |
- **Table finale des mondes**, dans l'ordre de jeu (mesurée par `tools/gen-levels.js`, graine fixe, régénérée après la deuxième recette). « Solution » = longueur de la meilleure solution connue (repère des étoiles, prouvée optimale par A*, 420 niveaux sur 420) ; « vides » = tubes vides de pleine hauteur ; « difficulté » = longueur de solution + 40 × (1 − taux de victoire d'un joueur au hasard) ; « victoire au hasard » = taux moyen de la simulation « naïf » ; « attentif » = médiane de victoire du joueur attentif simulé (glouton sur l'information visible, 10 % de bruit, Annuler) ; « premiers coups fatals » = part maximale, dans le monde, des premiers coups légaux qui perdent le niveau :

  | Monde | Nom | Mécaniques | Hauteur | Vides | Couleurs | Solution min / médiane / max | Difficulté médiane | Victoire au hasard (moy.) | Victoire du joueur attentif (médiane) | Premiers coups fatals (max) |
  |---|---|---|---|---|---|---|---|---|---|---|
  | 1 | Le Tiroir | bases | 4 (3 aux niveaux 1 à 4) | 2 | 2-7 | 5 / 20 / 27 | 28 | 83 % | 100 % | 0 % |
  | 2 | Le Grenier | tube haut | 5 | 2 | 5-7 | 21 / 25 / 34 | 32 | 84 % | 99 % | 0 % |
  | 3 | La Brume | billes mystère | 4 | 2 | 5-8 | 18 / 23 / 32 | 38 | 65 % | 83 % | 0 % |
  | 4 | La Cave | tube court | 4 | 1 + 1 tube court | 5-8 | 18 / 23 / 33 | 43 | 50 % | 83 % | 0 % |
  | 5 | L'Étagère | plus de couleurs | 4 | 2 | 7-10 | 22 / 27 / 39 | 46 | 53 % | 93 % | 0 % |
  | 6 | Le Placard | un seul tube vide | 4 | 1 | 4-6 | 16 / 24 / 29 | 53 | 28 % | 67 % | 20 % |
  | 7 | Le Garage | court + mystère | 4 | 1 + 1 tube court | 6-8 | 20 / 28 / 35 | 57 | 27 % | 54 % | 0 % |
  | 8 | Le Hangar | un seul vide + mystère | 4 | 1 | 5-7 | 20 / 25 / 38 | 62 | 9 % | 43 % | 0 % |
  | 9 | L'Atelier | haut + un seul vide | 5 | 1 | 4-6 | 24 / 33.5 / 47 | 67 | 17 % | 46 % | 25 % |
  | 10 | Pile Poil | tout ensemble | 5 | 1 + 1 tube court | 6-8 | 31 / 37.5 / 50 | 72 | 16 % | 33 % | 0 % |
  | 11 | Le Cellier | beaucoup de couleurs, court + mystère | 4 | 1 + 1 tube court | 8-9 | 32 / 36 / 40 | 72 | 8 % | 35 % | 0 % |
  | 12 | La Mansarde | beaucoup de couleurs, un seul vide | 4 | 1 | 8-9 | 33 / 39 / 46 | 75 | 10 % | 34 % | 25 % |
  | 13 | La Réserve | hauts + court | 5 | 1 + 1 tube court | 7-8 | 37 / 43 / 52 | 78 | 14 % | 34 % | 0 % |
  | 14 | La Malle | hauts, court + mystère | 5 | 1 + 1 tube court | 7-8 | 41 / 45 / 53 | 81 | 10 % | 24 % | 0 % |
  | 15 | Le Fenil | hauts, un seul vide | 5 | 1 | 7-8 | 43 / 49 / 64 | 86 | 12 % | 41 % | 25 % |
  | Jour (120) | | plat | 4 | 2 | 6-8 | 17 / 26 / 33 | 49 | 34-50 % | n/a | 13 % |

  Ordre des mondes : tube haut, mystère, tube court, couleurs, un seul vide, puis les combinaisons (court + mystère, un seul vide + mystère, haut + un seul vide, tout). Difficulté médiane : jamais en baisse d'un monde au suivant (+4 à +6), jamais de plus de +30 % (28, 32, 38, 43, 46, 53, 57, 62, 67, 72).
  Courbe : 4 groupes de 5 niveaux par monde (respiration au 1er de chaque groupe, pointe au 5e) ; le 20e est le plus dur et le plus long du monde, seul de sa longueur. Pas de pic de plus de 25 % hors 20e niveau (plancher de +3 points pour les tout premiers niveaux, difficulté 5, 8, 10…). Monde 1 : hauteur 3 aux niveaux 1 à 4.
  Seuils des décisions 1, 10 et 11, tous atteints, aucun relâché : premiers coups fatals ≤ 25 % (maximum recompté : 20 % au monde 6, 25 % au monde 9), 0 % pour les 3 premiers niveaux de chaque monde et tous les niveaux mystère ; deux coups sur les niveaux mystère : au plus 25 % de suites perdantes (maximum atteint : 25 %) ; joueur attentif : tout niveau gagné au moins 10 % du temps (minimum mesuré : 17 à 21 % selon la graine de test), médianes par monde 100, 99, 81, 83, 91, 65, 55, 45, 42, 33 % (aucune chute de plus d'un tiers ; le monde 10 est le plus dur et reste au-dessus de 15 %).
  Pour les mondes 6 à 10 la longueur de solution est restée modeste (médianes 24 à 37 coups) : à joueur attentif exigé, les niveaux très longs et très piégés n'existent plus ; la difficulté monte par l'étroitesse (un seul vide, tube court, mystère) plutôt que par la longueur.
  Niveaux du jour (120) : hauteur 4, 2 tubes vides, sans mécanique, 6 à 8 couleurs, 17 à 33 coups, victoire au hasard visée entre 34 % et 50 % (deux mesures indépendantes de 800 parties) et recomptée entre 32 % et 55 % par les tests, avec 4 graines différentes ; le test accepte 28 % à 57 %.
  **Mondes 11 à 15 (cinquième passe).** Mêmes mécaniques, combinées autrement, plus étroites (un seul tube vide partout) et avec plus de couleurs (jusqu'à 9) ; difficulté médiane 72, 75, 78, 81, 86 (le monde 10 : 71), chaque pas d'au moins +1,2 et d'au plus +30 %. Ils sont produits à part par `node tools/gen-levels.js --extend [--write]` (graines fixes, environ 8 minutes sur 4 cœurs : les candidats de ces mondes sont rares près du plafond de difficulté) : le mode ne relit que les niveaux 1 à 200 et les niveaux du jour (pour ne jamais les redonner) et n'écrit que le bloc `MORE` du fichier et la suite de `tools/solutions.json`. Les 19 premiers niveaux d'un monde sont choisis ensemble (programmation dynamique, pas de montée de moins de 1,6 dans un groupe de 5, respiration au début du suivant, pic borné) et la référence de chaque candidat est prouvée optimale avant le choix, de sorte que le recomptage des tests retrouve les mêmes chiffres à ±2,5 près. Garanties des décisions 10 à 12 tenues : premiers coups fatals ≤ 25 % (maximum recompté : 25 % aux mondes 12 et 15, 0 % sur tout niveau mystère), niveaux mystère : au plus 25 % de deux-coups perdants (maximum : 25 %), joueur attentif ≥ 10 % sur chaque niveau (minimum recompté : 11 %), médianes attentives 33, 36, 34, 25, 41 % (le monde 14, le plus piégé, reste au-dessus de 15 %), difficulté médiane recomptée 72, 75, 78, 82, 86. Les mondes 11 à 15 portent la difficulté à ce que l'on sait produire (au-delà, il n'existe plus assez de niveaux gagnables par un joueur attentif).
  Génération des 200 premiers niveaux : environ 2 minutes sur 4 cœurs, reproductible (graine fixe).
  Solutions : rejouées par les tests ; le test refait indépendamment la recherche du plus court chemin (QA, A* sans élagage) et retrouve exactement le repère sur 420 niveaux sur 420 (300 niveaux + 120 du jour).
- Le solveur garantit que tout niveau est gagnable. Au-delà de ce qu'un A* optimal résout en temps raisonnable, une solution non optimale suffit : le repère d'étoiles est la longueur de la solution trouvée.
- **Format compact** dans le fichier (une chaîne par niveau). Les **solutions ne sont pas embarquées** dans le jeu : elles vivent dans `tools/solutions.json`, lu par les tests. `window.__game.solutions` disparaît.

## 2. Niveau du jour
- Réserve de **120 niveaux du jour** pré-générés et prouvés gagnables, de difficulté moyenne (2 à 3 min). Le niveau du jour = réserve[numéro du jour local modulo 120] : le même pour tous, sans serveur.
- Un seul résultat compte par jour (le premier gagné) ; rejouer reste possible sans effet sur la série.

## 3. Série
- +1 par jour où le niveau du jour est gagné. Un jour manqué remet à zéro, sauf **joker** : 1 joker gagné tous les 7 jours de série, 2 en réserve au plus, consommé automatiquement, un par jour manqué, dès l'ouverture du jeu (l'accueil affiche donc toujours les jokers réellement disponibles). Une série perdue remet les jokers à zéro.
- Le niveau du jour commencé un jour et gagné le lendemain compte pour le jour où il a été commencé.
- Horloge du téléphone : si la date recule, on n'ajoute rien et on ne casse rien.
- Visible sur l'accueil (flamme + nombre), et rappel « niveau du jour pas encore joué ».

## 4. Rangs et badges
- **Rang** = total d'étoiles (900 possibles), 11 paliers nommés : Fouillis 0, Apprenti 15, Trieur 40, Rangeur 80, Organisé 140, Méticuleux 230, Maître trieur 360, Pile Poil 520, Virtuose 650, Prodige 780, Légende 870. Passage de rang célébré une fois ; aucun nom n'est tronqué à 320 px.
- **Badges** (8) : premier monde fini, monde parfait (60 étoiles), série de 7, série de 30, 100 étoiles, premier défi relevé, 300 étoiles, tour des mondes (les 300 niveaux finis).

## 5. Défi à un ami
- Depuis l'écran de victoire : « Défier un ami » partage un texte sans solution + un lien `…#defi-<niveau>-<coups>` (ou `#defi-jour-<numéro du jour>-<coups>`).
- La base du lien vient de `window.MJ_CONFIG.shareBaseUrl`, sinon de l'adresse courante ; on n'en garde que l'origine et le chemin (jamais la query string ni un ancien fragment, décision 18). Le fragment n'emploie que lettres, chiffres et tirets.
- À l'ouverture d'un lien de défi : le niveau s'ouvre (même verrouillé) avec le bandeau « Objectif : 23 coups ou moins » (égaler suffit) ; à la victoire, « Défi relevé » ou « À 2 coups près », et proposition de renvoyer le défi. L'objectif d'un lien est ramené entre le repère optimal du niveau et 3 fois ce repère (décision 22).
- Partage : `navigator.share`, repli presse-papiers.

## 6. Écrans
Accueil (niveau du jour, série, rang, « Continuer ») · mondes (15 cartes, 2 colonnes) · grille des 20 niveaux d'un monde · jeu · victoire · badges · écran d'attente discret (« Un instant… », seulement avec un stockage hôte, 3 s au plus). Un tap depuis l'accueil pour jouer.

**Habillage « Soleil »** (cinquième passe, choisi parmi les directions de `docs/design/DESIGN-SYSTEM.md`, §3, §4, §8, §9) : jetons §4.1 repris tels quels (papier `#FFF7EA` à motif de losanges très léger, cartes blanches à trait d'encre de 2 px et ombre portée dure sans flou, entête noire avec filet d'accent `#FFB81C`, boutons à icône + mot, police système, aucune police ni image externe) ; billes à contour d'encre et symbole (rouge, bleu, jaune, vert du design ; violet, orange, rose, turquoise, gris, citron assortis) ; tubes blancs à trait d'encre ; animations limitées à `transform` et `opacity`, sous `prefers-reduced-motion: no-preference`. Texte jamais sous 14 px (11 px seulement pour les très courtes légendes en capitales) ; contrastes AA vérifiés par les tests (jetons, textes réellement affichés sur 8 écrans, symboles des 10 couleurs).

## 7. Stockage
Clé `mj:tri-couleurs:v1` conservée et étendue (étoiles par niveau, série, jokers, dernier jour joué, badges, rang vu, événements déjà annoncés à l'hôte, empreinte des 200 premiers niveaux, compteur d'écritures `seq`). **Historique durable (R22).** Par défaut `localStorage`. Si `window.MJ_CONFIG.storage = { load(): Promise<string|null>, save(str) }` existe : au démarrage le jeu attend `load()` (3 s au plus, écran d'attente discret, puis repli sur `localStorage`), garde la plus avancée des deux sauvegardes (compteur d'écritures, puis nombre d'étoiles ; une sauvegarde faite pour d'autres niveaux ne bat jamais une valide), puis à chaque écriture écrit `localStorage` ET appelle `storage.save(json)` (au plus une fois par seconde, le dernier état gagne, avec un envoi final à `pagehide` et quand la page passe en arrière-plan). Aucune erreur de l'hôte (refus, exception, promesse rejetée, réponse mal formée) ne casse le jeu. Un message `{target:'mini-jeu', game:'tri-couleurs', event:'restore', data:<json>}` reçu pendant l'attente est accepté s'il est valide (sinon ignoré, l'attente continue). Une sauvegarde du lot 1, ou toute sauvegarde sans empreinte valide, est remise à zéro (étoiles, records, parties en cours) ; série, jokers, badges de série et de défi et ce qui a déjà été annoncé à l'hôte sont gardés, et le joueur en est prévenu une fois (décision 19).

## 8. Événements vers la page hôte
`postMessage({source:'mini-jeu', game:'tri-couleurs', event, …})` pour : `level_complete` (level, moves, stars), `daily_complete` (day, moves, streak), `streak_lost`, `rank_up` (rank), `badge` (id), `share` (kind), `challenge_open` (level, target), `challenge_result` (level, moves, target, won) — pour un défi du jour, `level` vaut 0 et un champ `day` est ajouté. Aucune donnée personnelle. Sauvegarde : `save` (data = le JSON de la sauvegarde, à chaque écriture) ; en retour, la page hôte peut envoyer `restore` (voir §7).

## 9. Crochets de test
`window.__game` : `state()`, `levels` (300), `daily` (120), `loadLevel(n)`, `loadDaily(i)`, `applyMove(from,to)` (même logique que le tap, sans animation), `setToday('AAAA-MM-JJ')` (date simulée, pour les tests de série).

## 10. Preuves attendues (`npm test`)
- Les 300 niveaux et les 120 niveaux du jour sont gagnés en rejouant leur solution par `applyMove` ; un niveau par monde et un niveau par mécanique sont gagnés par de vrais taps.
- Mystère : une bille cachée n'expose ni couleur ni symbole dans le DOM avant d'être découverte. Tube court : refuse une troisième bille.
- Série : +1, jour manqué avec et sans joker, gain de joker au 7e jour, date qui recule.
- Rangs, badges, remise à zéro d'une sauvegarde du lot 1 ou sans empreinte (avec ce qui reste gardé).
- Défi : lien généré, ouverture par fragment, résultat gagné et perdu.
- Mise en page à 320x568, 360x640, 430x932 sur l'accueil, la grille d'un monde, et le niveau le plus chargé : aucun défilement de page, cibles ≥ 44 px.
- Historique durable (stockage hôte simulé en mémoire) : progression retrouvée sur un appareil neuf, hôte muet (départ à 3 s), hôte qui refuse ou lève une exception, sauvegarde hôte corrompue, la plus avancée gagne, restauration par message, au plus un appel par seconde plus un envoi à la mise en arrière-plan, événement `save`.
- Niveaux ajoutés : une sauvegarde à jour garde toutes ses étoiles et ouvre le niveau 201 sans message de renouvellement ; règles des 15 mondes ; décisions 1 à 4 et 10 à 12 recomptées sur 300 + 120 niveaux.
- Habillage : jetons, aucune police sous 14 px, contraste AA des textes affichés et des symboles, noms de mondes sans troncature à 320 px.
- Aucune requête réseau, aucune erreur console, fichier < 150 Ko.

## Hors périmètre
Classement, identité, récompenses, son, notifications.

## Décisions après revue (24 novembre)
- Ouvrir un défi ne modifie jamais la progression ni la partie en cours ; seule une victoire écrit.
- La partie en cours est reprise coup pour coup dans tous les modes (niveau, niveau du jour, défi).
- Limite connue, acceptée : une victoire enregistrée avec une horloge avancée par erreur bloque la série jusqu'à cette date.
- Les crochets de test exposent les couleurs cachées : accepté, ils ne sont pas accessibles à un joueur dans la webview.

## Décisions après recette des niveaux (24 novembre) — voir `docs/qa/RECETTE-NIVEAUX.md`
1. **Pas de premier coup piégé.** Un niveau n'est retenu que si au plus 25 % de ses premiers coups légaux mènent à une position perdue ; 0 % pour les 3 premiers niveaux de chaque monde. Pour les niveaux mystère : aucun premier coup fatal parmi ceux qu'un joueur ne peut pas distinguer.
2. **Courbe mesurée, pas supposée.** La difficulté d'un niveau = longueur de solution + taux de victoire d'un joueur au hasard (simulation de `tools/qa/sim.js`). Dans un monde, cette difficulté monte par paliers avec respirations ; d'un monde au suivant, la médiane ne baisse pas et ne monte pas de plus de 30 %. L'ordre des mondes peut changer pour y arriver ; aucun pic de plus de 25 % par rapport au niveau précédent hors dernier niveau d'un monde.
3. **Niveaux du jour homogènes** : taux de victoire au hasard entre 25 % et 60 %.
4. **Repères d'étoiles** : toujours la meilleure solution connue (les 13 solutions plus courtes trouvées par la recette sont reprises).
5. **Partie mal engagée** : quand le joueur dépasse 2 fois le repère, ou revient 3 fois sur une position déjà vue, un message discret propose Annuler ou Recommencer. Pas de solveur dans le jeu.
6. **Mystère** : « Rejouer » et toute nouvelle partie d'un niveau déjà gagné recachent les billes ; elles restent révélées pendant une même partie (Annuler, Recommencer, rechargement).
7. **Défi** : un seul objectif à l'écran (celui du défi remplace le repère d'étoiles). Résultat perdu : « À N coups près ». Sans `MJ_CONFIG.shareBaseUrl` et hors http(s), le partage n'inclut pas de lien.
8. **Textes** : le rang « Maniaque » devient « Perfectionniste ».
9. Les niveaux 1 à 10 peuvent changer : il n'y a pas encore de joueurs.

## Décisions après deuxième recette et deuxième revue (24 novembre) — voir `docs/qa/RECETTE-NIVEAUX-2.md`
10. **Pas de mur.** La difficulté se mesure aussi avec un joueur « attentif » simulé (celui de la recette, `tools/qa/`). Tout niveau est gagné par ce joueur au moins 10 % du temps ; d'un monde au suivant, sa médiane de victoire ne chute pas de plus d'un tiers ; le monde 10 reste le plus dur mais sa médiane ne descend pas sous 15 %. Si un seuil est infaisable, appliquer le plus strict atteignable et le dire avec les chiffres.
11. **Mystère, deuxième coup.** Pour un niveau mystère, au plus 25 % des suites de deux coups légaux mènent à une position perdue.
12. **Marges.** Le générateur vise des marges au moins égales aux tolérances des tests (pente de difficulté : +2 points ; niveaux du jour : 28 à 57 %), pour que les tests ne dépendent pas de la graine. Le test des repères exige 320 optima sur 320.
13. **Message « partie mal engagée ».** Il reste affiché jusqu'à Annuler, Recommencer ou la fin du niveau (il ne s'efface pas au tap suivant). En défi, le seuil se calcule sur l'objectif du défi. Le compteur de retours est reconstruit au rechargement.
14. **Défi et billes mystère.** Un défi a ses propres billes révélées ; il ne lit, n'écrit ni n'efface celles de la partie normale.
15. **Sauvegarde et jeu de niveaux.** La sauvegarde porte une empreinte du jeu de niveaux ; si elle change, étoiles, records, parties en cours et billes révélées repartent de zéro (série, jokers et badges de série sont gardés).
16. **Grille.** Choisir dans la grille le niveau en cours reprend la partie en cours.
17. **Rang.** « Perfectionniste » devient « Méticuleux » ; aucun nom de rang ne doit être tronqué à 320 px (testé sur le plus long).

## Décisions après la revue Opus du code (quatrième passe)
18. **Lien de partage.** Le lien est `origine + chemin + #defi…` et rien d'autre : jamais la query string de la page hôte (jetons, numéros), jamais l'ancien fragment, y compris quand `MJ_CONFIG.shareBaseUrl` est fourni (on en retire query et fragment). Test : page servie avec `?token=SECRET&msisdn=…`.
19. **Empreinte et remise à zéro (révise la 15).** (a) L'empreinte ne porte que sur les 200 niveaux, plus sur les niveaux du jour. (b) À la remise à zéro on garde aussi le badge `defi`, les badges de série et un ensemble « déjà annoncé à l'hôte » (rang vu et badges émis) : `rank_up` et `badge` ne sont jamais émis deux fois pour le même rang ou badge. (c) Le joueur est prévenu une fois, à l'accueil : « Les niveaux ont été renouvelés : tes étoiles repartent de zéro. Ta série et tes jokers sont gardés. » (bouton « Compris »). (d) Une sauvegarde sans empreinte est remise à zéro (la fiche disait « lue sans perte » : corrigé).
20. **Niveau du jour à cheval sur minuit.** Un niveau du jour commencé le jour J et rechargé à J+1 est repris coup pour coup (grille de J) et sa victoire compte pour J ; au démarrage la série n'est pas cassée tant qu'une partie de la veille est en cours. « Jouer » propose de finir celui de J d'abord (« Finis d'abord celui d'hier »).
21. **Un défi ne touche jamais à la progression** (ni `save.level`, ni `save.cur`). Après un défi, « Suivant » devient « Continuer » et ramène au niveau en cours avec la partie intacte. Quitter un défi en cours (grille, Reprendre, Jouer, Continuer) demande confirmation : « Abandonner le défi ? ».
22. **Bornes d'un défi.** La cible d'un lien est ramenée dans [repère optimal, 3 × repère]. Le badge « Défi relevé » exige une cible ≤ 2 × le repère (sinon victoire affichée, pas de badge). Le seuil « partie mal engagée » en défi ne descend jamais sous celui de la partie normale.
23. **Textes.** « À toi de faire mieux ! » devient « À toi de faire aussi bien ! » ; une espace insécable (U+00A0) précède « ! », « ? » et « : » dans tous les textes de l'interface ; un test balaie les chaînes du code et les textes affichés.
24. **Navigation.** Pendant une partie, un bouton « Accueil » direct (un tap, 44 px, sans débordement à 320 px) ; sur le niveau du jour, où « Niveaux » ramenait à l'accueil, ce second bouton disparaît : chaque libellé annonce sa destination.

## Décisions de la cinquième passe
25. **Historique durable.** Adaptateur de stockage décrit au §7 (`MJ_CONFIG.storage`, attente de 3 s, la plus avancée gagne, écriture double, au plus un appel par seconde, envoi final à `pagehide`/arrière-plan, message `restore`) ; un événement `save` (data) part à chaque écriture. Une réponse de l'hôte qui n'a pas la forme d'une sauvegarde (étoiles qui n'est pas une liste, nombres qui sont du texte…) est ignorée ; la sauvegarde locale, elle, reste lue avec indulgence (champs invalides ignorés un à un).
26. **300 niveaux, aucune remise à zéro.** L'empreinte (`6b688eb`) ne porte que sur les 200 premiers niveaux : ajouter des mondes ne remet rien à zéro. Une sauvegarde dont le dernier niveau ouvert (200) est fini ouvre le niveau 201 au démarrage. Les 200 niveaux et les 120 niveaux du jour sont identiques au caractère près à ceux de la quatrième passe (vérifié par comparaison des blocs et de `tools/solutions.json`).
27. **Mondes 11 à 15.** Voir le tableau du §1 ; générés par `--extend` (programmation dynamique sur des candidats prouvés optimaux, pas de montée minimale de 1,6, médiane en hausse d'au moins 1,2). Le niveau 20 de chaque monde reste le plus dur et le plus long. Rangs jusqu'à « Légende » (870) et badges « 300 étoiles » et « Tour des mondes ».
28. **Habillage Soleil.** Voir le §6. L'écran de victoire s'ouvre sous l'entête (le bouton Accueil reste atteignable), tient dans 320x568 même avec rang, deux badges et résultat de défi ; la ligne de message du jeu a une hauteur fixe pour que le plateau ne change pas de taille quand un conseil s'affiche.
