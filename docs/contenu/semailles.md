# Petit Mil (`semailles`) — règles retenues

**À valider par un humain : les variantes régionales diffèrent.** Les règles de l'awalé (oware, ayo, songo…) varient d'une région à l'autre ; ce qui suit est la variante implémentée, choisie pour être la plus simple et la plus répandue. Aucun contenu factuel (mots, faits, noms de lieux) dans ce jeu.

## Plateau et semis
- 2 rangées de 6 cases ; 4 graines par case au départ classique (48 graines en tout). Le joueur a la rangée du bas, l'adversaire celle du haut.
- On vide une case de son camp et on sème une graine par case, dans le sens inverse des aiguilles d'une montre (vers la droite en bas, vers la gauche en haut).
- Une case de 12 graines ou plus saute sa case de départ (la 12e graine va dans la case suivante).
- Le joueur commence toujours (choix simple, pas de tirage au sort).

## Captures
- Si la dernière graine tombe dans une case du camp adverse et la porte à 2 ou 3, on prend ses graines.
- Les captures s'enchaînent vers l'arrière (cases précédentes) tant que les cases du camp adverse valent 2 ou 3 ; la chaîne ne passe jamais dans son propre camp.
- Seule la dernière case semée décide : une case à 2 ou 3 rencontrée en route ne compte pas.

## Interdiction d'affamer, obligation de nourrir
- Variante retenue (« grand chelem sans prise ») : un coup qui prendrait **toutes** les graines de l'adversaire reste jouable, mais **ne capture rien**.
- Si l'adversaire n'a plus aucune graine, on est obligé de jouer un coup qui lui en donne. Si aucun coup ne le peut, la partie s'arrête.

## Fin de partie
- Le premier à 25 graines capturées gagne aussitôt.
- Si le joueur qui doit jouer n'a pas de coup légal (plus de graines, ou impossible de nourrir), la partie s'arrête : chaque camp garde les graines qui sont de son côté, puis on compare.
- Partie interminable : après 200 coups (100 chacun) on arrête et on compte de la même façon (graines capturées + graines de son côté).
- Égalité possible (24 – 24) : elle ne fait pas gagner le niveau.

## Niveaux, adversaires, étoiles
- 50 niveaux (les 20 premiers n'ont pas changé), déblocage séquentiel : un niveau s'ouvre quand le précédent est gagné. « Continuer » mène au premier niveau non gagné (rejouer un ancien niveau ne le déplace pas).
- L'adversaire est réglé par la profondeur de sa recherche (budget de nœuds, jamais le temps : même graine, même partie) et par une part de coups au hasard tirée du générateur à graine. Au plus 5 demi-coups : à 8 demi-coups, presque personne ne gagnait.
- Étoiles selon l'écart de graines à la fin : 1 = gagner ; 2 = au moins 8 d'avance ; 3 = au moins 16. Critère affiché avant de jouer. Si « Annuler » a servi dans la partie, 2 étoiles au plus (annoncé à l'écran à la première utilisation). Pas d'Annuler ni de Recommencer dans un défi.
- Défi : score = graines capturées, plafonné à 25 (une partie s'arrête à 25) ; cible de 1 à 25, sinon le lien est ignoré ; un défi se joue une fois par ouverture (pas de « Rejouer » : « Renvoyer le défi » si gagné, « Accueil »). Le lien ne contient que origine + chemin + `#defi-N-S`.

### Courbe mesurée, niveaux 1 à 20 (taux de victoire du joueur, 200 parties par case, graines 1 à 200)
Joueurs de référence (`tools/semailles/reference-players.js`) : **débutant** = 1 demi-coup + 20 % de coups au hasard ; **bon joueur** = 4 demi-coups ; **hasard** = coups au hasard (mesure ajoutée pour distinguer les tout premiers niveaux). Le joueur commence toujours. Mesures refaites par `node tools/semailles/calibrate.js 200` ; le test recalcule ces taux sur 100 parties avec une tolérance de 10 points.

| N° | Adversaire | Profondeur / coups au hasard | Départ (annoncé avant la partie) | Hasard | Débutant | Bon joueur |
|---|---|---|---|---|---|---|
| 1 | Pépin | 1 demi-coup, 100 % au hasard | départ avancé : 16 graines déjà prises | 92 % | 100 % | 100 % |
| 2 | Moineau | 1 demi-coup, 100 % au hasard | départ avancé : 10 graines déjà prises | 78 % | 100 % | 100 % |
| 3 | Fourmi | 1 demi-coup, 100 % au hasard | départ avancé : 5 graines déjà prises | 59 % | 98 % | 100 % |
| 4 | Tourterelle | 1 demi-coup, 100 % au hasard | classique | 45 % | 95 % | 100 % |
| 5 | Criquet | 1 demi-coup, 90 % au hasard | classique | 31 % | 94 % | 100 % |
| 6 | Hérisson | 1 demi-coup, 70 % au hasard | départ avancé : 12 graines déjà prises | 56 % | 95 % | 100 % |
| 7 | Écureuil | 1 demi-coup, 70 % au hasard | classique | 14 % | 79 % | 100 % |
| 8 | Pintade | 1 demi-coup, 50 % au hasard | classique | 8 % | 63 % | 100 % |
| 9 | Chacal | 1 demi-coup, 35 % au hasard | classique | 4 % | 50 % | 100 % |
| 10 | Mangouste | 1 demi-coup, 20 % au hasard | classique | 2 % | 39 % | 99 % |
| 11 | Varan | 1 demi-coup, 30 % au hasard | quatre gros tas (6 graines dans les cases 2 à 5) | 3 % | 56 % | 100 % |
| 12 | Buffle | 2 demi-coups, 30 % au hasard | classique | 1 % | 26 % | 100 % |
| 13 | Hyène | 2 demi-coups, 15 % au hasard | classique | 0 % | 10 % | 99 % |
| 14 | Guépard | 3 demi-coups, 15 % au hasard | classique | 0 % | 2 % | 91 % |
| 15 | Éléphant | 3 demi-coups, 30 % au hasard | disette : 2 graines par case, 14 – 10 déjà prises | 13 % | 39 % | 95 % |
| 16 | Babouin | 4 demi-coups, 20 % au hasard | classique | 1 % | 8 % | 88 % |
| 17 | Python | 4 demi-coups, 10 % au hasard | classique | 0 % | 1 % | 74 % |
| 18 | Lionne | 4 demi-coups, 20 % au hasard | gros tas : une case de 12 graines | 0 % | 5 % | 89 % |
| 19 | Griot | 5 demi-coups, 20 % au hasard | classique | 0 % | 3 % | 74 % |
| 20 | Le Sage | 5 demi-coups, 8 % au hasard | classique | 0 % | 1 % | 43 % |

Cibles tenues : débutant ≥ 85 % aux niveaux 1-2 et ≥ 50 % jusqu'au 8 ; bon joueur ≥ 60 % jusqu'au 14 et ≥ 30 % au 20. Chaque niveau se distingue du précédent d'au moins 6 points chez l'un des trois joueurs ; respirations voulues aux niveaux 6, 11, 15 et 18 (départ avantageux ou adversaire plus faible que le précédent). Les points à 100 % du bon joueur (niveaux 1 à 12) sont tenus par le débutant et le hasard.


### Niveaux 21 à 50 (même mesure : 200 parties, graines 1 à 200 ; dernière colonne : 400 parties indépendantes, graines 1001 à 1400)
Pente régulière : à chaque niveau l'adversaire ne peut que se renforcer (budget de nœuds en hausse, part de coups au hasard en baisse : de 8 % à 3 %, budget de 8 000 à 16 100 nœuds, donc de 5 à 7 demi-coups au plus). Pour que le bon joueur y gagne encore, un **départ avancé** (graines déjà prises, annoncé avant le premier coup) est réglé niveau par niveau pour viser un taux qui baisse d'environ un point par niveau, de 52 % à 23 %, avec un petit répit en tête de chaque « monde » de dix niveaux (21, 31, 41). Des départs variés reviennent : quatre gros tas, deux gros tas, escalier, miettes et gros tas, gros tas. Le débutant (0 à 2 %) et le hasard (0 à 1 %) n'y gagnent plus : ces niveaux s'adressent à ceux qui ont fini les 20 premiers.

| N° | Adversaire | Recherche | Départ (annoncé avant la partie) | Hasard | Débutant | Bon joueur | Bon joueur, 400 autres parties |
|---|---|---|---|---|---|---|---|
| 21 | Gazelle | 5 demi-coups max, budget 8000 nœuds, 8 % au hasard | départ avancé : 3 graines déjà prises | 0 % | 1 % | 55 % | 53 % |
| 22 | Pangolin | 5 demi-coups max, budget 8300 nœuds, 8 % au hasard | départ avancé : 2 graines déjà prises | 0 % | 1 % | 52 % | 48 % |
| 23 | Fennec | 5 demi-coups max, budget 8600 nœuds, 8 % au hasard | quatre gros tas (3 déjà prises) | 0 % | 2 % | 53 % | 50 % |
| 24 | Calao | 5 demi-coups max, budget 8800 nœuds, 7 % au hasard | départ avancé : 2 graines déjà prises | 0 % | 0 % | 47 % | 47 % |
| 25 | Okapi | 5 demi-coups max, budget 9100 nœuds, 7 % au hasard | départ avancé : 2 graines déjà prises | 0 % | 0 % | 47 % | 47 % |
| 26 | Aigle | 5 demi-coups max, budget 9400 nœuds, 7 % au hasard | miettes et gros tas (1 déjà prises) | 0 % | 0 % | 44 % | 43 % |
| 27 | Cobra | 5 demi-coups max, budget 9700 nœuds, 7 % au hasard | départ avancé : 2 graines déjà prises | 0 % | 0 % | 47 % | 47 % |
| 28 | Caméléon | 6 demi-coups max, budget 10000 nœuds, 7 % au hasard | départ avancé : 3 graines déjà prises | 0 % | 1 % | 43 % | 37 % |
| 29 | Flamant | 6 demi-coups max, budget 10200 nœuds, 7 % au hasard | escalier (2 déjà prises) | 0 % | 0 % | 42 % | 40 % |
| 30 | Gnou | 6 demi-coups max, budget 10500 nœuds, 6 % au hasard | départ avancé : 3 graines déjà prises | 0 % | 1 % | 40 % | 36 % |
| 31 | Impala | 6 demi-coups max, budget 10800 nœuds, 6 % au hasard | départ avancé : 4 graines déjà prises | 0 % | 1 % | 48 % | 42 % |
| 32 | Zèbre | 6 demi-coups max, budget 11100 nœuds, 6 % au hasard | deux gros tas (3 déjà prises) | 1 % | 1 % | 43 % | 38 % |
| 33 | Suricate | 6 demi-coups max, budget 11400 nœuds, 6 % au hasard | départ avancé : 3 graines déjà prises | 0 % | 1 % | 40 % | 36 % |
| 34 | Ibis | 6 demi-coups max, budget 11600 nœuds, 6 % au hasard | départ avancé : 3 graines déjà prises | 0 % | 1 % | 40 % | 36 % |
| 35 | Lamantin | 6 demi-coups max, budget 11900 nœuds, 6 % au hasard | quatre gros tas (2 déjà prises) | 0 % | 1 % | 43 % | 37 % |
| 36 | Oryx | 6 demi-coups max, budget 12200 nœuds, 5 % au hasard | départ avancé : 4 graines déjà prises | 0 % | 1 % | 41 % | 37 % |
| 37 | Ouistiti | 6 demi-coups max, budget 12500 nœuds, 5 % au hasard | départ avancé : 5 graines déjà prises | 0 % | 1 % | 32 % | 35 % |
| 38 | Tisserin | 6 demi-coups max, budget 12800 nœuds, 5 % au hasard | gros tas (4 déjà prises) | 0 % | 1 % | 35 % | 38 % |
| 39 | Dromadaire | 7 demi-coups max, budget 13000 nœuds, 5 % au hasard | départ avancé : 7 graines déjà prises | 0 % | 1 % | 35 % | 30 % |
| 40 | Rhinocéros | 7 demi-coups max, budget 13300 nœuds, 5 % au hasard | départ avancé : 6 graines déjà prises | 0 % | 2 % | 33 % | 37 % |
| 41 | Hippopotame | 7 demi-coups max, budget 13600 nœuds, 5 % au hasard | miettes et gros tas (8 déjà prises) | 0 % | 1 % | 37 % | 34 % |
| 42 | Girafe | 7 demi-coups max, budget 13900 nœuds, 4 % au hasard | départ avancé : 6 graines déjà prises | 0 % | 1 % | 33 % | 36 % |
| 43 | Crocodile | 7 demi-coups max, budget 14200 nœuds, 4 % au hasard | départ avancé : 7 graines déjà prises | 0 % | 2 % | 29 % | 26 % |
| 44 | Autruche | 7 demi-coups max, budget 14400 nœuds, 4 % au hasard | escalier (7 déjà prises) | 0 % | 1 % | 28 % | 33 % |
| 45 | Mandrill | 7 demi-coups max, budget 14700 nœuds, 4 % au hasard | départ avancé : 7 graines déjà prises | 0 % | 2 % | 29 % | 26 % |
| 46 | Serval | 7 demi-coups max, budget 15000 nœuds, 4 % au hasard | départ avancé : 7 graines déjà prises | 0 % | 2 % | 29 % | 26 % |
| 47 | Caracal | 7 demi-coups max, budget 15300 nœuds, 4 % au hasard | départ avancé : 1 graines déjà prises | 0 % | 0 % | 24 % | 22 % |
| 48 | Vautour | 7 demi-coups max, budget 15600 nœuds, 3 % au hasard | départ avancé : 7 graines déjà prises | 0 % | 1 % | 27 % | 24 % |
| 49 | Phacochère | 7 demi-coups max, budget 15800 nœuds, 3 % au hasard | départ avancé : 4 graines déjà prises | 0 % | 0 % | 22 % | 18 % |
| 50 | Le Maître | 7 demi-coups max, budget 16100 nœuds, 3 % au hasard | départ avancé : 4 graines déjà prises | 0 % | 0 % | 22 % | 18 % |

Aucun mur : le bon joueur (4 demi-coups) gagne au moins 18 % des parties sur chacun de ces niveaux, et le joueur de test, qui cherche 2 demi-coups plus loin avec 6 fois plus de nœuds, les gagne avec une graine fixée (`tools/semailles/seeds.js 21 50` : 27 à 40 victoires sur 40 graines par niveau). Les rangs 21 à 50 ne se distinguent du précédent que par quelques points (pente d'environ un point par niveau) : c'est voulu, le test vérifie la pente, l'absence de marche de plus de 12 points et que chaque monde de dix niveaux est plus dur que le précédent. Le test recalcule 5 de ces taux (niveaux 21, 28, 35, 42, 50) sur 100 parties avec 10 points de tolérance.

## Historique durable (R22)
- Clé `mj:semailles:v1` dans `localStorage`, comme avant ; chaque écriture incrémente un compteur `rev` dans la sauvegarde.
- Si la page hôte donne `window.MJ_CONFIG.storage = { load(): Promise<string|null>, save(str) }` : au démarrage le jeu attend `load()` (3 secondes au plus, écran « Chargement de ta progression… », puis repli sur `localStorage`), garde la sauvegarde au `rev` le plus haut (à égalité : celle de `localStorage`) et ignore toute copie qui n'est pas une sauvegarde lisible. Ensuite chaque sauvegarde va dans `localStorage` **et** vers `storage.save(json)` (au plus une fois par seconde, plus un envoi à `pagehide` et quand la page se cache). Une erreur de l'hôte (refus, exception, silence) ne gêne jamais la partie.
- Chaque sauvegarde est aussi annoncée à la page par `postMessage({source:'mini-jeu', game:'semailles', event:'save', data:<json>})`. Pendant l'attente de `load()`, un message `{target:'mini-jeu', game:'semailles', event:'restore', data:<json>}` est accepté s'il est lisible comme une sauvegarde ; il termine l'attente. Après le démarrage, il est ignoré.
- Une sauvegarde de la version à 20 niveaux garde toutes ses étoiles ; si le niveau 20 était gagné, le niveau 21 s'ouvre.

## Apparence (direction « Soleil », `docs/design/DESIGN-SYSTEM.md`)
Papier chaud et motif de losanges très léger, en-tête noire à liseré vert (accent de Petit Mil `#2A7D3F`), cartes blanches à trait d'encre de 2 px et ombre dure décalée (aucun flou), boutons avec icône et mot, pile de polices du système. Le plateau reste en couleurs chaudes : cases à trait d'encre, graines dorées cernées d'encre, nombre de graines toujours écrit en chiffres. Les étoiles gagnées sont dorées (`--star`), pas vertes : l'accent du jeu sert aux boutons, au liseré et aux cases jouables. Le test mesure le contraste des paires texte/fond principales (au moins 4,5:1) et vérifie que seuls `transform` et `opacity` s'animent, et rien sous `prefers-reduced-motion`.

## Textes affichés (français, à relire)
Aide : « Tu joues en bas, l'adversaire en haut. On sème dans le sens inverse des aiguilles d'une montre… », « Si ta dernière graine tombe chez l'adversaire et porte une case à 2 ou 3, tu prends ces graines… », « Une case de 12 graines ou plus saute sa case de départ. », « Si l'adversaire n'a plus de graines, tu dois lui en donner. Prendre toutes ses graines d'un coup ne rapporte rien. », « Le premier à 25 graines gagne… ».
Noms d'adversaires : des animaux et un « Griot » / « Le Sage » (vérifier que « Griot » ne prête pas à confusion) ; niveaux 21 à 50 : des animaux (Gazelle, Pangolin, Fennec… Phacochère) et « Le Maître » au niveau 50.
