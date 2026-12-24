# Noss-Noss, lot 1 : diagnostic de jouabilité et refonte de la boucle (24 décembre 2026)

**Verdict : le retour des deux joueurs est fondé.** Le moteur calcule bien des ventes, mais le jeu n'explique pas ce qui les fait bouger, son bilan se trompe de message, et une seule décision suffit pour avancer (« Refaire le plein »). Ajouter la banque ou les investisseurs maintenant n'y changerait rien : il faut d'abord que chaque décision ait un effet visible et compris.

**Méthode**
- **Partie A**, jouée au toucher en 390 × 844 : Salma, carriole, Classique, Maârif, rue Pelvoux (graine 2024). 15 journées de vente, jusqu'au jour 16, en suivant les conseils de Yassine.
- **Partie B** : voiture, Premium, Californie (graine 77), 6 journées d'une joueuse qui ouvre sans jamais acheter de stock.
- **Simulations** : moteur du jeu, 40 à 60 graines, valeurs médianes. Elles neutralisent les tournées, sauf mention contraire.
- Les parties sont jouées par un concepteur qui imite une débutante : cela ne remplace pas une vraie joueuse.

---

## 1. Les incohérences

### Graves : le jeu dit le contraire de ce qui se passe

| # | Écran | Ce que voit la joueuse | Ce que fait le moteur |
|---|---|---|---|
| 1 | Bilan, jour 6 | Elle rembourse toute sa dette : « Étape réussie ! ». Le soir : **« Dépensé ▼ −529 DH »** | Le remboursement (1 100 DH) est compté comme une dépense. Bénéfice réel de la journée : environ +560 DH |
| 2 | Bilan, jours 1 et 2 | Jour 1, sans rien faire : « Gagné 589 DH, dépenses 0 ». Jour 2, elle achète une enseigne et du stock : « Gagné 257 DH » | Le café consommé n'est jamais compté (144 DH le jour 1). Le stock du lendemain et le matériel le sont en entier. **Bien gérer fait baisser le chiffre affiché** |
| 3 | Signature du bail, jour 8 | « Bail signé ! », caisse de 3 006 à **6 DH**, puis « Continuer dans la rue » | 3 000 DH disparaissent, sans local ni remboursement ni confirmation. Le lendemain : 20 gobelets, 20 servis, **89 clients perdus**, étoiles 2,3 → 2,0. Le but du lot est une punition |
| 4 | Enseigne, jour 2 | « Plus de passants s'arrêtent » : 200 DH. Recette du lendemain : 589 DH, **exactement comme la veille** | La machine sert 20 clients par créneau. Les clients gagnés repartent (file : 2 → 8). Sur 15 jours en carriole, l'enseigne seule rapporte moins que rien (5 146 contre 5 189 DH) |
| 5 | Étoiles, partout | « ★ 2,1 → 2,2 » chaque soir | Elles ne jouent que face à un concurrent. Usine, école, route, station et sortie n'en ont pas : **en voiture, les étoiles n'ont aucun effet** (0, 2 ou 3,5 étoiles : même gain, 7 478 DH sur 20 jours) |
| 6 | Conseil de Yassine, jours 5 et 16 | « Thermos ou machine semi-pro » | Elle a déjà le thermos depuis le jour 4 |
| 7 | « Soir de match », jour 5 | « Prévoir plus : −30 DH, +40 % de clients » | Aucun stock n'est ajouté et « Refaire le plein » ignore le match. La machine sature : 35 clients repartent, **−0,2 étoile**. Le bon choix apparent punit. Et les +40 % valent dès le matin |

### Moyennes : logique et réalisme du métier

| # | Où | Constat |
|---|---|---|
| 8 | Départ | On annonce un prêt de 1 500 DH, la partie s'ouvre à **1 088 DH** sans explication (carriole 200, stock 212) |
| 9 | Place | Changer de place en carriole **coûte toute la matinée** : 0 DH au jour 7. Ce n'est écrit nulle part ; le bouton dit seulement « 1 décision » |
| 10 | Quartiers | En Classique, une rue dense donne 71 clients à Maârif, Derb Ghallef et Californie ; des bureaux, 53 partout. Seul le type de place compte. Le quartier ne change que le petit prix et le Premium, dans les quartiers aisés, et ce n'est pas dit |
| 11 | Places | On compare des clients, jamais des dirhams. « ≈ 96 clients » à l'usine est en fait le plafond de la machine, pas la demande |
| 12 | Prix | Le mot « prix d'ici » couvre ± 15 %. À 9 DH au lieu de 8, il ne change pas, alors que la demande de café noir baisse de 19 %. Après un déménagement, les anciens prix restent sans alerte |
| 13 | Ouverture sans stock | Partie B, jours 4 à 6 : 0 gobelet, le jeu laisse ouvrir trois fois. **0 vente, 144 clients perdus**, avec 2 250 DH en caisse |
| 14 | « Client fidèle » | « Un voisin vient chaque matin depuis une semaine » : au jour 6, après deux journées sans aucune vente |
| 15 | « Rupture de café » | « Faire sans » enlève 25 % des clients, mais le fournisseur « en manque » continue de vendre au prix normal |
| 16 | « S'installer devant » | On ne change pas de place |
| 17 | La famille | « Je ne te presse pas », puis « Dans deux jours, 100 DH ? » ; un report coûte 15 DH. Plus tard, c'est « ton oncle » qui réclame l'argent de Khalti Fatima |
| 18 | Habitués | On peut en perdre la moitié ou en gagner 2, mais leur nombre n'est jamais affiché |
| 19 | Usure | « Une machine usée finit par tomber en panne » : en étape 1, aucun effet. Ensuite, seulement par un événement tiré au hasard |
| 20 | Enseigne | Elle nomme « Chez Salma », achète une enseigne : on y lit « Noss-Noss » |
| 21 | Calendrier | Après la signature du bail au jour 8, on passe au jour 9 : le jour 8 n'est jamais joué |

---

## 2. Les moments où une débutante est perdue

| Moment | Ce qui bloque |
|---|---|
| **Avant la première vente** | Quatre choix de gestion sans avoir rien vu : véhicule, gamme, quartier, place. « Il faut une bonne machine » : elle ne sait pas si la sienne l'est. Premium avec la machine offerte rapporte 45 % de moins en voiture (2 691 contre 4 923 DH sur 15 jours) |
| **Matin du jour 1** | Sept boutons, trois « décisions », quatre stocks, un objectif double. Rien ne dit par quoi commencer, ni qu'ouvrir suffit ce jour-là |
| **L'objectif** | « Rendre 1 500 DH, puis garder 1 000 DH » : elle a 1 088 DH. Pas de barre, pas d'étape intermédiaire. **Dès qu'une tournée passe chez elle, l'objectif disparaît** (jours 6 et 7) |
| **Les trois décisions** | Refaire le plein, routine obligatoire, en coûte une ; rembourser aussi. On ne sait pas ce que vaut une décision |
| **Stock** | Combien acheter ? Aucune prévision de clients. Le « ! » signale un stock bas, pas « tu en as pour une demi-journée » |
| **Prix** | Quatre prix à régler, aucune conséquence annoncée ni constatée |
| **Pendant la journée** | Rien à comprendre ni à faire, sauf un réassort. La scène occupe environ les deux tiers de l'écran et ne montre pas pourquoi les gens passent sans s'arrêter |
| **« Partis : file »** | La cause est donnée, pas la limite : le jeu ne dit jamais que la machine sert 20 clients par créneau. C'est pourtant la clé de l'étape |
| **« Ils tournent dans le coin »** | Qui ? Avant le premier avertissement, le mot « commune » n'est que dans le menu et sur la carte des places. Partir ou rester : aucun coût comparé |
| **Après le bail** | « La rue, à ton rythme » : plus aucun but |

**Le manque central** : aucun écran ne relie une décision d'hier au résultat d'aujourd'hui.

---

## 3. Quand et pourquoi ça devient barbant

**Le jeu se vide au jour 6, il est répétitif au jour 11.** Partie A :

| Jour | Décisions prises | Nouveau ? | Effet visible et compris ? |
|---|---|---|---|
| 1 | aucune | tout | oui : « ça vend » |
| 2 | plein, enseigne | enseigne | non : même recette |
| 3 | plein, échéance | échéance | faible |
| 4 | thermos, plein, remboursement | thermos | **oui : 78 → 87 servis, file 11 → 4** |
| 5 | match, plein | match | négatif et inexpliqué |
| 6 | remboursement, plein | étape 2 | contredit par le bilan |
| 7 | commande, place, plein | tournée | matinée perdue inexpliquée |
| 8 | bail | bail | contredit par la caisse |
| 9 et 10 | plein (impossible le jour 9), événement | non | on répare les dégâts du bail |
| 11 | plein, entretien, prix | prix | oui : 797 DH contre 715 pour 90 servis les deux jours, mais aucun texte ne le dit |
| 12 à 16 | **plein**, plus un événement 3 jours sur 5 | non | non |

- **Décisions différentes** : 1 à 2 par journée jusqu'au jour 7, puis une seule, toujours la même. Sur 15 journées, **deux décisions seulement** ont eu un effet positif lisible (thermos, prix).
- **Catalogue épuisé** : quatre améliorations, achetées une fois. Aucun levier nouveau n'arrive avec le temps.
- **Yassine se répète** : 10 bilans sur 15 disent d'acheter du stock. En simulation (tournées évitées, plein chaque matin), « refaire le plein » occupe 71 % des bilans en voiture, et « la file est longue » 49 % en carriole.
- **Le pilote automatique suffit** : plein, remboursement et changement de quartier pendant les tournées mènent au bail vers le jour 9 en carriole, 11 en voiture, sans toucher aux prix ni au matériel.
- **Les événements ne pèsent rien** : toujours prendre le premier choix ou toujours le second change le gain sur 20 jours de moins de 1 % en carriole et de 4 % en voiture.
- **Rien n'évolue autour** : le concurrent est un nombre fixe, la demande varie de ± 8 %.

---

## 4. Les décisions business : vrais choix ou faux choix

| Décision | Verdict | Pourquoi |
|---|---|---|
| Stock | **Routine** | Un bouton donne la bonne réponse. Seul le lait se perd, presque jamais |
| Prix | **Vrai choix, invisible** | En carriole saturée, +12 % rapporte plus (5 575 contre 5 332 DH) ; en voiture, le prix de base gagne. Le jeu ne le montre pas |
| Gamme | **Demi-choix** | Dépend du lieu et de la machine, mais demandée trop tôt ; Premium est un piège au départ |
| Place | **Demi-choix** | Le type compte, le quartier presque pas |
| Machine semi-pro | **Vrai investissement** | En carriole : 6 614 contre 5 189 DH sur 15 jours, prix d'achat déduit. Peu utile en voiture (5 060 contre 4 923) |
| Thermos | **Ordre à trouver** | Bon en carriole saturée, inutile en voiture sans enseigne |
| Enseigne, parasol | **Ordre à trouver** | Bons en voiture, perdus en carriole tant que la machine sature |
| Rembourser | **Factice** | Pas d'intérêt : on rembourse dès qu'on peut |
| Entretenir | **Factice en étape 1** | Aucun effet avant un événement de l'étape 2 |
| Tournée | **Vrai choix, mal expliqué** | Le coût de partir est caché |
| Événements | **Factices pour la plupart** | Écart négligeable, ou piège |
| Marketing, employé, fournisseurs, concurrent, horaires, fidélité | **Absents** | C'est ce que le propriétaire avait demandé |

**Bonne nouvelle** : le moteur contient déjà une vraie idée de gestion. *Attirer ne sert à rien si on ne peut pas servir ; servir vite ne sert à rien si personne ne vient.* Il faut la mettre au centre.

---

## 5. La refonte de la boucle

### Le principe : un café, quatre questions

Tout le jeu se lit dans la même phrase, le matin comme le soir :

> **120 passent devant → 95 s'arrêtent → 80 servis → 12 reviendront demain**

| Question | Leviers | Ce qu'on apprend |
|---|---|---|
| **Combien passent ?** | place, horaires | l'emplacement |
| **Combien s'arrêtent ?** | prix, publicité locale, enseigne, concurrent | le marketing |
| **Combien sont servis ?** | stock, machine, employé | la capacité |
| **Combien reviennent ?** | étoiles, fidélité, qualité | la fidélisation |

Chaque soir, le jeu montre **où l'on perd le plus** et propose d'y remédier. C'est la réponse à « pourquoi on fait les choses ».

*Exemple d'affichage. « Passent » compte les gens intéressés par un café, pas toute la rue : 1 020 passants pour 71 clients décourageraient.*

### Une journée, 40 à 60 secondes

1. **Matin : une carte, une question.** Un personnage nomme le problème et propose deux ou trois réponses, chacune avec son coût et son effet prévu : « Hier, 11 clients sont partis : la file était trop longue. » → *Thermos, 150 DH : +16 servis au plus* · *Prix +1 DH : moins de file, plus par tasse* · *Rien aujourd'hui*.
2. **La commande** : préremplie, hors décision, trois tailles (« pour 70, 90 ou 110 cafés ») avec la prévision du jour, match et pluie compris.
3. **La journée** : on regarde 15 s, ou « Finir ». Les gens qui passent sans s'arrêter ont une bulle : prix, file, rupture, concurrent.
4. **Soir : le bilan en trois lignes.** Le bénéfice réel · l'effet de la décision du matin · la plus grosse perte et sa cause.
5. **Demain** : un fait déjà connu (« Match demain soir »).

**Une grande décision par journée** au lieu de trois. Commande, prix, entretien et remboursement sont libres. Motif : la rareté doit porter sur les vrais choix, pas sur la routine.

### Règle d'or

- Avant : chaque bouton annonce coût et effet prévu.
- Après : le bilan dit ce qui s'est réellement passé, **même si l'effet est nul, et pourquoi** : « L'enseigne a arrêté 10 personnes de plus. 8 sont reparties : ta machine est au maximum. »

### Le rythme des 15 premières journées

Un levier nouveau tous les un à deux jours, amené par un personnage, toujours en réponse à un problème que la joueuse vient de voir. Les autres boutons n'existent pas encore.

| Jour | Nouveauté | Amenée par | Décision | Ce qu'elle voit et comprend | Lot |
|---|---|---|---|---|---|
| 1 | ouvrir | Yassine : « Ouvre, on regarde. » | aucune | on vend, on gagne ; le bilan montre le vrai bénéfice | 1 bis |
| 2 | **la commande** | Mouad l'épicier | petite, normale ou grande | trop peu : des clients repartent | 1 bis |
| 3 | **le prix** | Yassine | −1, pareil, +1 DH sur toute la carte | moins de clients, plus par tasse : le gain compte, pas la foule | 1 bis |
| 4 | **la file** | Yassine | thermos, ou garder l'argent | la capacité | 1 bis |
| 5 | **la publicité locale** | Mouad | prospectus, dégustation ou carte de fidélité | trois actions, trois problèmes différents | 1 bis |
| 6 | **la dette** | Khalti Fatima | rendre 300 DH ou investir | arbitrer entre sécurité et croissance | 1 bis |
| 7 | **bilan de semaine** | Yassine | choisir le but suivant | l'évolution de la semaine, meilleur jour | 1 bis |
| 8 | **la place** | Mouad annonce la tournée | partir (matinée perdue, affichée) ou rester | le coût d'un déménagement | 1 bis |
| 9 | **le concurrent** | Hajj Larbi baisse ses prix | s'aligner, soigner la qualité ou fidéliser | la part de clients se partage | 1 bis |
| 10 | **le fournisseur** | Si Brahim | moins cher mais livré le lendemain | prix contre délai | 1 ter |
| 11 | **un produit** | une cliente | ajouter msemen ou boisson glacée | panier plus gros, invendus jetés | 1 ter |
| 12 | **l'employée** | Imane | l'embaucher, ou acheter la machine | salaire chaque jour contre gros achat | 1 ter |
| 13 | **les horaires** | Imane | ouvrir plus tôt, ou finir plus tard | un créneau de plus a un coût | 1 ter |
| 14 | **le grand jour** | calendrier (match) | tout préparer la veille | utiliser tous les leviers ensemble | 1 ter |
| 15 | **le local** | un voisin | louer, ou rester dans la rue | loyer chaque semaine contre plus de place | 2 |

- Après le jour 15 : semaine de cinq jours, un but choisi, un mouvement du concurrent, un imprévu utile. Banque et investisseurs suivent le local.
- *Msemen dans la rue : contraire à `strategie.md`, qui réserve la nourriture au local. À trancher par le propriétaire, c'est une question de terrain.*

### Trois vrais arbitrages à garantir

1. **Attirer ou servir** : publicité, ou capacité ?
2. **Moins cher ou mieux** : volume, ou marge ?
3. **Maintenant ou plus tard** : rembourser, garder, ou investir ?

Règle d'équilibre : aucune réponse ne doit gagner dans plus de deux situations types sur trois. Un test le mesure.

### À retirer ou simplifier

- **À l'ouverture** : gamme et quartier. On choisit le véhicule, puis entre **deux** places. Gamme Classique imposée ; Premium s'ouvre avec la machine semi-pro.
- Les **trois jetons**, remplacés par une grande décision.
- **Quatre prix** → un seul réglage pour la carte (le détail plus tard).
- **Quatre stocks** → « de quoi faire 62 cafés », détail d'un tap.
- L'**usure en %** → un message quand il faut agir.
- **« Rester chez toi »** hors tournée.
- L'**âge** au premier bilan : il ne sert à rien dans le jeu.
- Les **événements sans enjeu** : réécrire « Soir de match », « Rupture de café », « Client fidèle » ; retirer les autres tant que leur effet n'est pas visible.
- La **scène du matin** (56 % de l'écran) : la ramener vers un tiers pour laisser parler le personnage. Garder la direction artistique.

### Moteur ou interface

| Moteur | Interface |
|---|---|
| bénéfice réel (matière consommée, charges), séparé de la caisse | bilan en trois lignes, phrase « passent → s'arrêtent → servis → reviennent » |
| calcul des causes : rejouer la demande sans chaque facteur et noter l'écart | carte du matin : problème, réponses, effet prévu |
| prévision d'une décision, événements compris | boutons qui apparaissent au bon jour |
| étoiles utiles partout, quartiers différents | objectif unique avec barre, toujours visible |
| publicité, concurrent qui agit, puis employé, fournisseurs, horaires | bulles des clients perdus |
| calendrier des nouveautés, dans l'état sauvegardé | textes des personnages |

Tout reste du calcul léger et du texte, dans un seul fichier : aucun risque pour un téléphone d'entrée de gamme. **Le poids** : 148 664 octets pour un test à 153 600. Il faut relever ce seuil (dérogation du propriétaire : 1 Mo) ; je propose 200 Ko.

---

## 6. Lot 1 bis : dix changements

Classés par effet sur la compréhension et l'envie de rejouer. Les chiffres sont des valeurs de départ, **non simulées**.

| # | Changement | Où | Test qui le prouve |
|---|---|---|---|
| **1** | **Un bilan juste.** « Bénéfice du jour » = ventes − matière consommée − charges du jour. Achats de stock, matériel et remboursement sur une ligne à part : « Placé dans ton café » | moteur + interface | rejouer le jour 6 : le bénéfice affiché est positif ; le même jour avec ou sans remboursement donne le même bénéfice |
| **2** | **Le bilan explique.** Passent, s'arrêtent, servis, reviennent ; la plus grosse perte avec sa cause ; un bouton « Régler ça » qui ouvre le bon écran. Yassine ne propose jamais un objet déjà acheté, ni deux fois de suite la même phrase | moteur + interface | la somme des causes égale les clients perdus sur 1 000 journées ; quatre situations fabriquées (prix, file, rupture, étoiles) donnent la bonne cause ; aucune répétition sur 20 parties |
| **3** | **Une nouveauté à la fois**, jours 1 à 9, selon le tableau ci-dessus. Jour 1 : un seul bouton, « Ouvrir ». Ouverture réduite au véhicule et à deux places | moteur + interface | au jour N, seuls les boutons prévus sont visibles et seules leurs actions sont légales ; première vente en moins de 30 s |
| **4** | **Un objectif, une barre, toujours visible.** « Rendre 1 500 DH : 300 / 1 500 », puis un but à la fois. L'argent du départ est détaillé : 1 500 − 200 − 212 = 1 088 | interface | l'objectif est présent chaque matin de 20 parties, y compris pendant une tournée ; le détail égale la caisse |
| **5** | **Prévu, puis constaté.** Chaque décision affiche coût et effet prévu ; le bilan affiche l'effet réel, nul compris, avec la raison | moteur + interface | tout bouton de décision porte un coût et un effet ; prévu et constaté à moins de 15 % d'écart hors imprévu ; enseigne en carriole saturée : le bilan nomme la machine |
| **6** | **Une grande décision par jour, la routine est libre.** Commande préremplie en trois tailles avec prévision, événements annoncés compris. Alerte si on ouvre sans stock | moteur + interface | commande, prix, entretien et remboursement laissent la décision intacte ; jour de match, la commande normale couvre la demande servable ; ouvrir à 0 gobelet demande confirmation |
| **7** | **Des leviers qui agissent vraiment.** Étoiles utiles sur toutes les places ; quartiers différents (passage et prix) ; mots de prix liés à l'effet réel ; habitués affichés ; matinée perdue annoncée | moteur + interface | 3,5 étoiles rapportent plus que 2 sur les huit types ; une même place diffère d'au moins 15 % entre deux quartiers ; le coût du déplacement est lisible avant de valider |
| **8** | **La publicité locale.** Prospectus (plus de gens s'arrêtent, 3 jours), dégustation (étoiles), carte de fidélité (habitués). Une seule à la fois | moteur + interface | chaque action est la meilleure dans au moins une situation type, aucune dans toutes ; en capacité saturée, les prospectus ne rapportent rien et le bilan le dit |
| **9** | **Hajj Larbi réagit.** Un concurrent nommé, une action annoncée la veille, trois ripostes. « Ta part : 4 clients sur 10 », avec la mention « concurrent simulé » | moteur + interface | même graine, mêmes actions ; toujours annoncé la veille ; chaque riposte gagne dans au moins une situation |
| **10** | **Un palier qui récompense.** Tant que le local n'existe pas, ne plus prendre les 3 000 DH : « Tu es prête pour un local », la caisse reste. Puis un but de semaine choisi : meilleur bénéfice, part de clients ou habitués | moteur + interface | la caisse n'est pas débitée ; le jour ne saute pas ; un but existe chaque matin jusqu'au jour 30 |

**Ordre de réalisation** : 1, 2 et 4 d'abord, car ils réparent la compréhension du jeu existant. Puis 6, 5 et 3 (la nouvelle journée). Puis 7, 8 et 9 (la profondeur). Le 10 peut partir avec le premier groupe.

**À ne pas faire dans ce lot** : employé, second fournisseur, horaires, nouveaux produits (lot 1 ter) ; local, banque, investisseurs (lot 2) ; nouveaux décors.

**Documents à aligner si la refonte est retenue** : `lot-1.md` et la fiche (« trois décisions par journée »), les tests existants sur les jetons, le bail et le poids.

### Mesurer si ça marche

Refaire jouer la même joueuse, ou mieux cinq débutants, sans aide, dix journées. Seuils proposés :
- **Jour 1** : quatre sur cinq disent sans aide ce qu'il faut faire.
- **Jour 5** : quatre sur cinq expliquent pourquoi ils ont perdu des clients la veille.
- **Jour 10** : trois sur cinq veulent continuer, et nomment ce qu'ils feront demain.

---

## 7. Ce qui n'a pas été vérifié

- Pas d'essai sur un vrai téléphone, ni sur la webview de la super-app.
- Aucune observation directe de la joueuse : les blocages de la section 2 sont déduits des écrans et des deux parties.
- La saisie et le retour pendant une tournée n'ont pas été joués à l'écran.
- La refonte n'est ni codée ni simulée ; les chiffres du lot 1 bis sont à régler au robot.
- Le réalisme du métier s'appuie sur les réponses déjà données par le propriétaire ; les points neufs (msemen, dégustation, horaires) sont à lui confirmer.
