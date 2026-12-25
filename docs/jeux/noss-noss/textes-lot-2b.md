# Noss-Noss : textes du lot 2, séance 2b « la carte et la semaine »

**État : proposition, à relire par le propriétaire.** 283 textes. Rien n’est codé.
Sources : `lot-2.md` (E à G, semaines 2 à 14, fin du lot), `textes-lot-2a.md`, `histoire.md`.

**Prénom : Lalla Zineb**, la cuisinière (déjà au cahier, à confirmer). Imane n’a qu’une réplique, à la fin.

Mêmes conventions qu’en 2a : « écran » = texte d’interface, « client » = client sans nom ; `{x}`, `{y}`, `{a}`, `{b}`, `{c}` = valeurs calculées ; « car. » = caractères, variables non remplacées ; `H` / `F` = héros / héroïne.
Longueurs : boutons 22, titres 28, autres textes 110 au plus.
L’annonce du jour 6 reste `shopDay6Morning` (2a) ; 2b ajoute celle du jour 7.

## 1. Passer au tour par semaine

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `shopWeekAnnounce` | Yassine | Tu connais tes matins par cœur. À partir de maintenant, tu décides pour la semaine. | annonce, jour 7, après le bilan | 83 |
| `shopWeekPartyTitle` | écran | Une case, une semaine | fête, le calendrier se plie | 21 |
| `shopWeekPartyText` | écran | Sept jours d’un coup. Tu ne cours plus après la journée. | sous le titre | 56 |
| `shopWeekTrial` | Yassine | On essaie une fois : regarde la prévision. Si la semaine te déplaît, tu la refais. | essai sans perte, semaine 2 | 82 |
| `shopWeekReal` | Yassine | Cette fois, c’est pour de vrai. Une semaine validée reste validée. | semaine 3, avant de lancer | 66 |
| `shopBtnWeekStart` | écran | Passer à la semaine | bouton de la fête | 19 |
| `shopWeekForecast` | écran | Prévu : environ {x} clients sur la semaine. | essai, avant validation | 43 |
| `shopWeekForecastMoney` | écran | Prévu : environ {x} DH pour toi. | essai, avant validation | 32 |
| `shopWeekForecastNote` | écran | C’est une prévision, pas une promesse. | sous la prévision | 38 |
| `shopBtnRedoWeek` | écran | Refaire la semaine | semaine 2, après le bilan, une seule fois | 18 |
| `shopBtnKeepWeek` | écran | Garder ce résultat | second bouton | 18 |
| `shopRedoAsk` | écran | Tu reviens au début de la semaine 2. Tu ne peux le faire qu’une fois. | confirmation | 69 |
| `shopRedoDone` | Yassine | On efface et on recommence. Change une chose, et regarde ce qui bouge. | après « Refaire la semaine » | 70 |

## 2. L’écran de la semaine et les choix

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `shopWkTitle` | écran | Semaine {x} | titre | 11 |
| `shopWkChoose` | écran | Une grande décision cette semaine. | sous le titre | 34 |
| `shopOrderTitle` | écran | Ta commande | titre du choix de rythme | 11 |
| `shopOrderIntro` | Si Brahim | Dis-moi le rythme, je livre chaque matin. | première semaine | 41 |
| `shopOrderSmall` | écran | Petite | choix de commande | 6 |
| `shopOrderNormal` | écran | Normale | choix de commande | 7 |
| `shopOrderBig` | écran | Grande | choix de commande | 6 |
| `shopOrderSmallText` | écran | Peu de restes. Tu risques de manquer. | sous « Petite » | 37 |
| `shopOrderNormalText` | écran | Pour une semaine comme les autres. | sous « Normale » | 34 |
| `shopOrderBigText` | écran | Tu ne manques de rien. Gare aux restes. | sous « Grande » | 39 |
| `shopOrderCost` | écran | Environ {x} DH pour la semaine. | sous chaque choix | 31 |
| `shopWkPrice` | écran | Ton prix pour la semaine | titre du réglage de prix | 24 |
| `shopWkAd` | écran | Publicité cette semaine | titre du réglage de publicité | 23 |
| `shopWkAdCost` | écran | Coût : {x} DH. Environ {y} clients de plus. | sous la publicité | 43 |
| `shopBtnRunWeek` | écran | Lancer la semaine | bouton principal | 17 |
| `shopBtnEndWeek` | écran | Finir | pendant la journée type et les barres | 5 |
| `shopTypicalDay` | écran | Une journée comme les autres | pendant les 10 secondes | 28 |
| `shopWeekEventTitle` | écran | Cette semaine | titre de l’événement | 13 |
| `shopWkNeed` | écran | Le loyer est payé à partir de {x} clients par semaine. | barre du loyer | 54 |
| `shopWkBar` | écran | {x} clients sur {y} cette semaine | étiquette de la barre | 33 |
| `shopWkShort` | écran | Il en manque {x} pour payer la semaine. | avant le seuil | 39 |
| `shopWkShortOne` | écran | Plus qu’un client pour payer la semaine. | il en manque un | 40 |
| `shopWkPaid` | écran | Semaine payée. {x} DH pour toi. | seuil passé | 31 |
| `shopWkExplain` | Yassine | Sept soirs de loyer : {x} DH. C’est ta porte pour la semaine. | première semaine | 61 |
| `shopWkCalc` | écran | {a} ÷ {b} = {c}. Il en faut {x} par semaine. | calcul, montré une fois | 44 |
| `shopWkJar` | écran | Mis de côté cette semaine : {x} DH | tirelire | 34 |

## 3. Le bilan de la semaine

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `shopSumTitle` | écran | Ta semaine {x} | titre du bilan | 14 |
| `shopSumBars` | écran | Une barre par jour. | légende | 19 |
| `shopSumGood` | Yassine | Belle semaine. La porte est payée, et il te reste de quoi souffler. | bon, variante 1 | 67 |
| `shopSumGood2` | Yassine | Ça, c’est une semaine de patron. Regarde ton meilleur jour. | bon, variante 2 | 59 |
| `shopSumGoodH` | Khalti Fatima | Tu as bien travaillé, mon grand. Mange quelque chose. | bon, héros, de temps en temps | 53 |
| `shopSumGoodF` | Khalti Fatima | Tu as bien travaillé, ma fille. Mange quelque chose. | bon, héroïne, de temps en temps | 52 |
| `shopSumBad` | Yassine | Semaine dure. Regarde la ligne la plus lourde : on commence par là. | mauvais, variante 1 | 67 |
| `shopSumBad2` | Yassine | Pas assez de monde cette fois. Change une seule chose et regarde. | mauvais, variante 2 | 65 |
| `shopSumNeutral` | Yassine | Semaine tranquille. Rien de cassé, rien de gagné en plus. | neutre, variante 1 | 57 |
| `shopSumNeutral2` | Yassine | Tu tiens. Pour avancer, essaie une chose nouvelle. | neutre, variante 2 | 50 |
| `shopSumBest` | écran | Ton meilleur jour : {x} clients. | sous les barres | 32 |
| `shopSumDaysPaid` | écran | Jours au-dessus du loyer : {x} | sous les barres | 30 |
| `shopBtnSeeAccount` | écran | Voir les comptes | bouton du bilan | 16 |
| `shopBtnSeeCash` | écran | Voir la caisse | bilan de caisse, à un tap | 14 |
| `shopBtnNextWeek` | écran | Semaine suivante | bouton du bilan | 16 |

## 4. Les recettes

Le frigo ouvre déjà le jus d’orange (12 DH) et l’eau (5 DH) : 2b ajoute le msemen et la meskouta.

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `shopRecipeAsk` | client | Et avec le café, tu n’as rien à manger ? | annonce, semaine 2 | 40 |
| `shopRecipeAskYas` | Yassine | Tu l’as entendue ? Un client qui mange, c’est plus d’argent sans nouveau client. | à la suite | 80 |
| `shopRecipeTrial` | Mouad | Cette première semaine, je reprends ce qui ne part pas. Essaie tranquille. | essai sans perte | 74 |
| `shopRecipeReal` | Mouad | Cette fois je les prends. La prochaine, ils sont perdus. | fin de la première semaine de vente | 56 |
| `shopRecipeRealSell` | écran | Maintenant, ce qui reste le soir est jeté. | avant la deuxième semaine de vente | 42 |
| `shopMenuTitle` | écran | Ta carte | titre de la feuille | 8 |
| `shopMenuEmpty` | écran | Pour l’instant, tu ne vends que des boissons. | carte sans recette | 45 |
| `shopMenuMax` | écran | Deux recettes au plus sur ta carte. | sous le titre | 35 |
| `shopMsemenName` | écran | Msemen | nom | 6 |
| `shopMsemenText` | écran | Une crêpe feuilletée, chaude, avec le café. | fiche | 43 |
| `shopMeskoutaName` | écran | Meskouta | nom | 8 |
| `shopMeskoutaText` | écran | Le gâteau maison, coupé en parts. | fiche | 33 |
| `shopRecCost` | écran | Il te coûte {x} DH | fiche, ligne coût | 18 |
| `shopRecPrice` | écran | Tu le vends {x} DH | fiche, ligne prix | 18 |
| `shopRecMargin` | écran | Il te laisse {x} DH | fiche, ligne marge | 19 |
| `shopRecCostF` | écran | Elle te coûte {x} DH | fiche meskouta, ligne coût | 20 |
| `shopRecPriceF` | écran | Tu la vends {x} DH | fiche meskouta, ligne prix | 18 |
| `shopRecMarginF` | écran | Elle te laisse {x} DH | fiche meskouta, ligne marge | 21 |
| `shopMarginExplain` | Yassine | Ta marge, c’est ce qu’une vente te laisse, une fois son coût payé. | première fiche | 66 |
| `shopRecShare` | écran | Environ {x} clients sur 10 en prennent. | fiche | 39 |
| `shopRecQty` | écran | Combien par jour ? | choix de la quantité | 18 |
| `shopRecQtyText` | écran | {x} par jour. Tu paies tout ce que tu prépares. | sous la quantité | 47 |
| `shopBtnAddRecipe` | écran | Ajouter à la carte | bouton de la fiche | 18 |
| `shopBtnDropRecipe` | écran | Retirer de la carte | bouton de la fiche | 19 |
| `shopDropAsk` | écran | Tu la retires ? Tu la sais toujours : tu pourras la remettre. | confirmation | 61 |
| `shopDropDone` | écran | Retirée de la carte. | après le retrait | 20 |
| `shopAddDone` | écran | C’est à la carte. | après l’ajout | 17 |
| `shopRecBefore` | écran | Avant : {x} clients pour payer | effet prévu | 30 |
| `shopRecAfter` | écran | Après : {x} clients pour payer | effet prévu | 30 |
| `shopRecPlan` | écran | Prévu : environ {x} DH de plus par semaine. | effet prévu | 43 |
| `shopRecGot` | écran | Constaté : {x} DH de plus cette semaine. | effet constaté, positif | 40 |
| `shopRecLost` | écran | Constaté : {x} DH perdus cette semaine. | effet constaté, négatif | 39 |
| `shopRecZero` | écran | Constaté : ni gagné ni perdu cette semaine. | effet constaté, nul | 43 |
| `shopRecSold` | écran | {a} préparés, {b} vendus. | détail du soir et de la semaine | 25 |
| `shopRecWaste` | écran | Jetés : {x}, soit {y} DH. | détail des invendus | 25 |
| `shopRecMissed` | écran | Plus rien à servir : environ {x} clients en auraient pris. | quantité trop basse | 58 |
| `shopRecCalcTitle` | écran | Le calcul, avec tes nombres | titre, montré une fois | 27 |
| `shopRecCalc1` | écran | Vendus : {a} × {b} DH = {c} DH | ligne 1 | 30 |
| `shopRecCalc2` | écran | Préparés : {a} × {b} DH = {c} DH | ligne 2 | 32 |
| `shopRecCalc3` | écran | Il te reste : {a} − {b} = {x} DH | ligne 3 | 32 |
| `shopRecSame` | Yassine | Regarde : avec {x} préparés, le même argent, et rien à la poubelle. | seulement si le calcul donne le même montant | 67 |
| `shopRecLess` | Yassine | Avec {x} préparés, tu aurais gagné {y} DH de plus. | si une autre quantité gagnait plus | 50 |
| `shopRecGood` | Yassine | Ça part bien. Tes clients dépensent un peu plus chacun. | bilan recette, bon, v1 | 55 |
| `shopRecGood2` | client | Ton msemen, je reviens pour lui. | bon, v2, msemen seulement | 32 |
| `shopRecBad` | Yassine | Trop de restes. Prépares-en moins la semaine prochaine. | bilan recette, mauvais, v1 | 55 |
| `shopRecBad2` | Mouad | J’ai vu ta poubelle, voisin. Commence plus petit. | mauvais, v2, Maârif, héros | 49 |
| `shopRecBad2F` | Mouad | J’ai vu ta poubelle, voisine. Commence plus petit. | mauvais, v2, Maârif, héroïne | 50 |
| `shopRecNeutral` | Yassine | Ça se vend un peu. Laisse une semaine avant de juger. | bilan recette, neutre, v1 | 53 |
| `shopRecNeutral2` | Yassine | Ni mieux ni moins bien. Essaie une autre quantité. | neutre, v2 | 50 |

## 5. Apprendre une recette

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `shopLearnAnnounce` | Lalla Zineb | Le msemen, ça ne s’apprend pas en vidéo. Enfin, si. Mais c’est plus long. | annonce, semaine 3 | 73 |
| `shopLearnAnnounceYas` | Yassine | Deux chemins : essayer seul avec des vidéos, ou payer Lalla Zineb. | annonce, semaine 2, avant le premier essai | 66 |
| `shopLearnTitle` | écran | Comment l’apprendre ? | titre | 21 |
| `shopLearnFreeTry` | Lalla Zineb | Goûtons d’abord. Regarder et demander ne te coûte rien. | essai sans perte : comparer avant de choisir | 55 |
| `shopLearnReal` | écran | Une fois lancé, l’argent des ingrédients est dépensé. | avant de valider | 53 |
| `shopLearnOnline` | écran | Seul, en vidéo | choix 1 | 14 |
| `shopLearnOnlineText` | écran | Gratuit. {x} DH d’ingrédients par essai, un essai par semaine. | sous le choix 1 | 62 |
| `shopLearnOnlineSum` | écran | 1 à {x} essais, {y} DH au plus. | sous le choix 1 | 31 |
| `shopLearnZineb` | écran | Avec Lalla Zineb | choix 2 | 16 |
| `shopLearnZinebText` | écran | {x} DH. Prête cette semaine, c’est sûr. | sous le choix 2 | 39 |
| `shopBtnTry` | écran | Faire un essai | bouton | 14 |
| `shopBtnPayZineb` | écran | Payer la leçon | bouton | 14 |
| `shopBtnLearnLater` | écran | Plus tard | bouton | 9 |
| `shopTryFail` | Yassine | Raté, les feuilles ont collé. On réessaie la semaine prochaine. | essai raté, msemen | 63 |
| `shopTryFail2` | Yassine | Pas encore ça. Au troisième essai, tu y arrives à coup sûr. | essai raté, variante, toute recette | 59 |
| `shopTryWin` | Yassine | Cette fois, c’est bon. Tu peux le mettre à la carte. | essai réussi | 52 |
| `shopZinebDone` | Lalla Zineb | Voilà. Tes mains ont compris. Fais-en peu au début. | après la leçon payée | 51 |
| `shopZinebLater` | Lalla Zineb | Quand tu veux. Ma pâte ne se sauve pas. | cas neutre : plus tard | 39 |

## 6. Les comptes de la semaine

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `shopAccAnnounce` | Yassine | La caisse te dit ce que tu as. Ça, ça te dit ce que tu gagnes. | annonce, jour 7 | 62 |
| `shopAccTrial` | Yassine | Regarde-le d’abord sur ta première semaine. Rien à décider, juste lire. | essai sans perte, jour 7 | 71 |
| `shopAccReal` | Yassine | À partir d’ici, lis-le chaque semaine avant de décider. | semaine 2, au premier bilan | 55 |
| `shopAccTitle` | écran | Les comptes de la semaine | titre | 25 |
| `shopAccSales` | écran | Ventes | ligne 1 | 6 |
| `shopAccGoods` | écran | Coût de ce qui est vendu | ligne 2 | 24 |
| `shopAccPlace` | écran | Loyer et électricité | ligne 3 | 20 |
| `shopAccOther` | écran | Autres dépenses | ligne 4 | 15 |
| `shopAccLeft` | écran | Il te reste | ligne 5, résultat positif ou nul | 11 |
| `shopAccShort` | écran | Il te manque | ligne 5, résultat négatif | 12 |
| `shopAccSalesHelp` | écran | Tout ce que tes clients t’ont payé cette semaine. | premier affichage, ligne 1 | 49 |
| `shopAccGoodsHelp` | écran | Café, lait, gobelets, nourriture : la part qui est partie chez les clients. | premier affichage, ligne 2 | 75 |
| `shopAccPlaceHelp` | écran | Sept soirs de loyer et d’électricité, même les jours calmes. | premier affichage, ligne 3 | 60 |
| `shopAccOtherHelp` | écran | Les restes jetés, la publicité, les leçons, les réparations. | premier affichage, ligne 4 | 60 |
| `shopAccLeftHelp` | écran | Les ventes, moins les trois lignes de dépenses. | premier affichage, ligne 5 | 47 |
| `shopAccTap` | écran | Touche une ligne pour voir le détail. | sous le tableau | 37 |
| `shopAccWaste` | écran | Restes jetés : {x} DH | détail de la ligne 4 | 21 |
| `shopAccAdLine` | écran | Publicité : {x} DH | détail de la ligne 4 | 18 |
| `shopAccLessonLine` | écran | Essais et leçons : {x} DH | détail de la ligne 4 | 25 |
| `shopAccPlaced` | écran | Placé dans ton café : {x} DH | dessous, à part | 28 |
| `shopAccPlacedHelp` | Yassine | Un achat qui reste chez toi n’est pas une perte de la semaine. | premier affichage | 62 |
| `shopAccPaidBack` | écran | Rendu à tes proches : {x} DH | dessous, à part | 28 |
| `shopAccPaidBackHelp` | Khalti Fatima | Me rendre, ce n’est pas perdre. C’est régler. | premier affichage, si remboursement | 45 |
| `shopAccGood` | Yassine | Il te reste plus que la semaine d’avant. Regarde quelle ligne a changé. | comptes, bon | 71 |
| `shopAccBad` | Yassine | Il te reste moins. Cherche la ligne qui a grossi. | comptes, mauvais | 49 |
| `shopAccNeutral` | Yassine | À peu près comme la semaine d’avant. | comptes, neutre | 36 |
| `shopAccBeatStreet` | Yassine | Ton café a fait mieux que la rue. Je te l’avais dit. | première semaine qui dépasse la rue | 52 |

## 7. Les semaines 2 à 14

Deux variantes par message (suffixe `a` / `b`) : le jeu en tire une avec la graine. « Voisin » : Maârif seulement.

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `shopW2a` | Khalti Fatima | Alors, on mange quoi chez toi ? Un café seul, ça ne tient pas au ventre. | semaine 2 : rien à manger | 72 |
| `shopW2b` | Khalti Fatima | J’ai pensé à toi. Avec une bouchée, les gens restent un peu plus. | semaine 2, variante | 65 |
| `shopW3a` | Lalla Zineb | Il paraît que tu veux faire du msemen. Passe, on en parle. | semaine 3 : payer ou continuer | 58 |
| `shopW3b` | Lalla Zineb | Ton msemen, je peux t’aider. Essaie seul si tu préfères, sans rancune. | semaine 3, variante | 70 |
| `shopW4a` | Si Abdellah | C’est la semaine du loyer. Ta tirelire doit être prête. | semaine 4 : le loyer tombe | 55 |
| `shopW4b` | Si Abdellah | Je passe cette semaine pour le loyer. Bonne journée. | semaine 4, variante | 52 |
| `shopW4Rest` | Yassine | Loyer payé. Ce qui reste, tu le gardes de côté ou tu équipes ? | semaine 4, après paiement | 62 |
| `shopBtnSaveRest` | écran | Garder de côté | semaine 4 | 14 |
| `shopBtnSpendRest` | écran | Équiper le café | semaine 4 | 15 |
| `shopW4Good` | Yassine | Le loyer est parti sans te faire mal. C’est ça, un café qui tient. | semaine 4, bilan bon | 66 |
| `shopW4Bad` | Yassine | Le loyer a pris presque tout. Garde un peu de côté cette fois. | semaine 4, bilan mauvais | 62 |
| `shopW4Neutral` | Yassine | Loyer payé. Le mois prochain, on vise un reste plus gros. | semaine 4, bilan neutre | 57 |
| `shopW5a` | Hajj Larbi | Les jeunes ouvrent vite. Cette semaine, mon café est moins cher. | semaine 5 : Hajj Larbi | 64 |
| `shopW5b` | Hajj Larbi | Bienvenue. Moi, cette semaine, je baisse mon prix. Trente ans de métier. | semaine 5, variante | 72 |
| `shopW5Ask` | Yassine | Tu réponds, ou tu le laisses faire ? Les deux se défendent. | semaine 5, la question | 59 |
| `shopBtnFight` | écran | Baisser mon prix | semaine 5 | 16 |
| `shopBtnHold` | écran | Garder mon prix | semaine 5 | 15 |
| `shopW5Good` | Yassine | Ton choix a tenu : tes clients sont restés. | semaine 5, bilan bon | 43 |
| `shopW5Bad` | Yassine | Des clients sont allés en face. Ils peuvent revenir. | semaine 5, bilan mauvais | 52 |
| `shopW5Neutral` | Yassine | Pas grand-chose n’a bougé. Chacun a gardé les siens. | semaine 5, bilan neutre | 52 |
| `shopWorksWarn` | Mouad | Des travaux arrivent dans ta rue dans deux semaines. Je te préviens tôt. | semaine 4, deux semaines avant | 72 |
| `shopW6a` | Mouad | Les travaux sont là. Les gens voient mal ta porte. | semaine 6 : travaux | 50 |
| `shopW6b` | Mouad | La rue est ouverte en deux. Il faut montrer que tu es là. | semaine 6, variante | 57 |
| `shopBtnBoard` | écran | Mettre un panneau | semaine 6 | 17 |
| `shopBtnWait` | écran | Attendre | semaine 6 | 8 |
| `shopBoardCost` | écran | Panneau : {x} DH | semaine 6 | 16 |
| `shopW6Good` | Yassine | Tu as bien passé les travaux. Ils sont finis. | semaine 6, bilan bon | 45 |
| `shopW6Bad` | Yassine | Semaine creuse à cause des travaux. Ils sont finis, ça remonte. | semaine 6, bilan mauvais | 63 |
| `shopW6Neutral` | Yassine | Les travaux sont finis. Tu as tenu. | semaine 6, bilan neutre | 35 |
| `shopW7a` | client | Demain je viens avec tout le bureau. Tu peux nous arranger ça ? | semaine 7 : un habitué et son bureau | 63 |
| `shopW7b` | client | Mes collègues veulent ton café. Vous faites quelque chose pour un groupe ? | semaine 7, variante | 74 |
| `shopBtnGroup` | écran | Prix de groupe | semaine 7 | 14 |
| `shopBtnTable` | écran | Réserver une table | semaine 7 | 18 |
| `shopW7Group` | écran | Moins cher par tasse, plus de tasses. Environ {x} DH en plus. | semaine 7, sous le premier choix | 61 |
| `shopW7Table` | écran | Prix normal, mais des places en moins pour les autres. | semaine 7, sous le second choix | 54 |
| `shopW7Good` | Yassine | Le bureau est content. Ils reviendront. | semaine 7, bilan bon | 39 |
| `shopW7Bad` | Yassine | Le groupe a pris la place des autres. À régler autrement. | semaine 7, bilan mauvais | 57 |
| `shopW7Neutral` | Yassine | Ils sont venus, ils ont payé. Une semaine normale. | semaine 7, bilan neutre | 50 |
| `shopW8a` | Yassine | Deuxième loyer. Et une vraie question : ton café bat-il la rue ? | semaine 8 : deuxième loyer | 64 |
| `shopW8b` | Yassine | Huit semaines déjà. On compare avec la rue, et tu décides pour la suite. | semaine 8, variante | 72 |
| `shopW8Above` | écran | Cette semaine : {x} DH au café. Ta rue faisait environ {y} DH. | semaine 8, comparaison | 62 |
| `shopBtnBigGear` | écran | Gros équipement | semaine 8 | 15 |
| `shopBtnReserve` | écran | Garder une réserve | semaine 8 | 18 |
| `shopW8Good` | Yassine | Deux loyers payés, et ton café prend de la force. | semaine 8, bilan bon | 49 |
| `shopW8Bad` | Yassine | La rue fait encore mieux. Ton café peut encore grandir. | semaine 8, bilan mauvais | 55 |
| `shopW8Neutral` | Yassine | Loyer payé. Tu es à peu près au niveau de la rue. | semaine 8, bilan neutre | 49 |
| `shopW9a` | client | Bon café, mais j’ai attendu trop longtemps. Je ne suis pas resté. | semaine 9 : avis sévère | 65 |
| `shopW9b` | client | La file n’avance pas. J’ai dû partir au travail sans mon café. | semaine 9, variante | 62 |
| `shopW9Ask` | Yassine | Ça pique, mais c’est utile. Servir plus vite, ou servir moins de monde ? | semaine 9, la question | 72 |
| `shopBtnMachine` | écran | Grande machine | semaine 9 | 14 |
| `shopBtnRaise` | écran | Monter le prix | semaine 9 | 14 |
| `shopW9Good` | Yassine | La file a fondu. Plus personne ne repart. | semaine 9, bilan bon | 41 |
| `shopW9Bad` | Yassine | Des gens repartent encore. Il reste à faire. | semaine 9, bilan mauvais | 44 |
| `shopW9Neutral` | Yassine | Un peu moins d’attente. On garde l’œil dessus. | semaine 9, bilan neutre | 46 |
| `shopWaterWarn` | Mouad | Coupure d’eau annoncée pour demain. Prépare-toi. | semaine 10, la veille | 48 |
| `shopW10a` | Mouad | Demain matin, pas d’eau dans la rue. Tu fais comment ? | semaine 10 : coupure d’eau | 54 |
| `shopW10b` | Mouad | L’eau est coupée demain jusqu’à midi. Mieux vaut le savoir ce soir. | semaine 10, variante | 67 |
| `shopBtnWaterStock` | écran | Acheter des bidons | semaine 10 | 18 |
| `shopBtnOpenNoon` | écran | Ouvrir à midi | semaine 10 | 13 |
| `shopWaterCost` | écran | Bidons : {x} DH | semaine 10 | 15 |
| `shopW10Good` | Yassine | Tu as servi pendant que d’autres attendaient l’eau. | semaine 10, bilan bon | 51 |
| `shopW10Bad` | Yassine | La matinée perdue se voit. La prochaine fois, tu sauras. | semaine 10, bilan mauvais | 56 |
| `shopW10Neutral` | Yassine | L’eau est revenue. Rien de grave. | semaine 10, bilan neutre | 33 |
| `shopW11a` | client | Tu as pensé à une deuxième chose à manger ? | semaine 11 : deuxième recette | 43 |
| `shopW11b` | client | J’aimerais changer, de temps en temps. Tu as autre chose ? | semaine 11, variante | 58 |
| `shopW11Ask` | Yassine | Regarde qui vient chez toi, et choisis la recette qui leur va. | semaine 11, la question | 62 |
| `shopW11Good` | Yassine | Deux choses à manger, et les deux partent. | semaine 11, bilan bon | 42 |
| `shopW11Bad` | Yassine | La nouvelle prend des clients à l’autre. Ajuste les quantités. | semaine 11, bilan mauvais | 62 |
| `shopW11Neutral` | Yassine | La nouvelle démarre doucement. | semaine 11, bilan neutre | 30 |
| `shopW12a` | Si Abdellah | Troisième loyer cette semaine. Et le voisin du dessus se plaint du bruit. | semaine 12 : loyer et voisin du dessus | 73 |
| `shopW12b` | Si Abdellah | Je passe pour le loyer. Au fait, on entend ta machine jusqu’à l’étage. | semaine 12, variante | 70 |
| `shopBtnInsulate` | écran | Isoler la salle | semaine 12 | 15 |
| `shopBtnOpenLater` | écran | Ouvrir plus tard | semaine 12 | 16 |
| `shopInsulateCost` | écran | Isolation : {x} DH | semaine 12 | 18 |
| `shopW12Good` | Yassine | Le voisin dort, et ta porte est payée. | semaine 12, bilan bon | 38 |
| `shopW12Bad` | Yassine | La paix revient, mais elle t’a coûté des clients. | semaine 12, bilan mauvais | 49 |
| `shopW12Neutral` | Yassine | Voisin calmé, loyer réglé. On avance. | semaine 12, bilan neutre | 37 |
| `shopW13a` | client | Je marie mon frère. Tu pourrais faire le café et les gâteaux ? | semaine 13 : commande pour un mariage | 62 |
| `shopW13b` | client | On a une noce samedi. Il nous faudrait {x} parts. Tu peux ? | semaine 13, variante | 59 |
| `shopW13Ask` | Yassine | Grosse commande. Ne promets que ce que tu peux préparer. | semaine 13, la question | 56 |
| `shopBtnAll` | écran | Tout prendre | semaine 13 | 12 |
| `shopBtnPart` | écran | Une partie | semaine 13 | 10 |
| `shopBtnNone` | écran | Refuser | semaine 13 | 7 |
| `shopOrderGain` | écran | Cette commande te laisse environ {x} DH. | semaine 13, sous chaque choix | 40 |
| `shopW13Good` | Yassine | Commande livrée, famille ravie. | semaine 13, bilan bon | 31 |
| `shopW13Bad` | Yassine | Tu as manqué de temps : moins de monde servi au comptoir. | semaine 13, bilan mauvais | 57 |
| `shopW13Neutral` | Yassine | Tu as dit non poliment. Ils reviendront boire un café. | semaine 13, bilan neutre | 54 |
| `shopW14a` | Yassine | La file déborde et je n’en peux plus. Il te faut quelqu’un. | semaine 14 : la file déborde | 59 |
| `shopW14b` | Yassine | Regarde-toi : tu sers, tu encaisses, tu nettoies. Il te faut quelqu’un. | semaine 14, variante | 71 |

## 8. Vers la fin du lot

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `shopGoalWeeks` | Yassine | Objectif : quatre semaines de suite où ta porte est payée. | annonce, semaine 2 | 58 |
| `shopGoalCount` | écran | Semaines payées de suite : {x} sur {y} | écran de la semaine | 38 |
| `shopGoalOne` | Yassine | Encore une. Ne change pas tout d’un coup. | il en manque une | 41 |
| `shopGoalReset` | Yassine | La série repart de zéro, pas ton café. On recommence. | semaine sous le seuil | 53 |
| `shopHelpOffer` | Khalti Fatima | Je vois que c’est dur. Je viens t’aider en salle, et trois bonnes semaines suffiront. | six semaines sans réussir | 85 |
| `shopHelpYas` | Yassine | On regarde les comptes ensemble. Commence par la ligne la plus lourde. | à la suite | 70 |
| `shopEndTitle` | écran | Ta porte est payée | écran de fin | 18 |
| `shopEndWeeks` | écran | Tes {x} semaines au café | au-dessus des barres | 24 |
| `shopEndBefore` | écran | Le premier jour | photo du local avant | 15 |
| `shopEndNow` | écran | Aujourd’hui | photo du local après | 11 |
| `shopEndYas` | Yassine | Tu sais ce que tu vends, ce que ça te coûte et ce qui reste. C’est du métier. | écran de fin | 77 |
| `shopEndFatima` | Khalti Fatima | Je suis passée devant. Il y avait du monde. Je suis fière de toi. | écran de fin | 65 |
| `shopEndImane` | Imane | Bonjour, j’ai vu l’annonce. | Imane au comptoir | 27 |
| `shopNextTitle` | écran | La suite arrive | écran de fin | 15 |
| `shopNextText` | écran | Bientôt : travailler à deux. En attendant, ton café reste ouvert. | sous le titre | 65 |
| `shopBtnKeepPlaying` | écran | Continuer à jouer | écran de fin | 17 |
| `shopBtnPhoto` | écran | Partager la photo | écran de fin | 17 |
| `shopFreeGoal` | Yassine | Ton café tourne. Choisis un but pour la semaine, si tu veux. | jeu libre après la fin | 60 |

## 9. Erreurs et boutons grisés

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `shopNeedMoney` | écran | Il te faut {x} DH | bouton grisé | 17 |
| `shopShortMoney` | écran | Il te manque {x} DH. | sous un bouton grisé | 20 |
| `shopShortOrder` | écran | Pas assez en caisse pour cette commande. Choisis plus petit. | commande trop chère | 60 |
| `shopShortAll` | écran | Caisse trop basse, même pour une petite commande. | aucune commande possible | 49 |
| `shopBtnAskFamily` | écran | Demander à un proche | à côté du message précédent | 20 |
| `shopNeedFridge` | écran | Il te faut d’abord le frigo vitrine. | choix qui demande le frigo | 36 |
| `shopNeedRecipe` | écran | Apprends d’abord la recette. | ajout grisé | 28 |
| `shopMenuFull` | écran | Ta carte est pleine. Retire une recette d’abord. | troisième recette | 48 |
| `shopTriedThisWeek` | écran | Un essai par semaine. Le prochain : semaine prochaine. | essai grisé | 54 |
| `shopRedoUsed` | écran | Tu as déjà refait cette semaine. | bouton grisé | 32 |
| `shopOneDecision` | écran | Ta grande décision est prise pour cette semaine. | second choix grisé | 48 |
| `shopBtnChange` | écran | Changer d’avis | avant « Lancer la semaine » | 14 |
| `shopSaveFail` | écran | Impossible d’enregistrer. Tu peux quand même jouer. | stockage absent | 51 |

## 10. Le carnet de Yassine

Chaque entrée arrive après que le joueur a vu la chose.

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `shopBookWeek` | Yassine | Un patron regarde la semaine : un mauvais jour ne dit pas tout. | jour 8 | 63 |
| `shopBookMargin` | Yassine | La marge : ce qu’une vente te laisse, une fois son coût payé. | première recette vendue | 61 |
| `shopBookWaste` | Yassine | Préparer trop, c’est jeter de l’argent. Préparer trop peu, c’est en rater. | premiers restes | 74 |
| `shopBookBasket` | Yassine | Un client qui prend aussi à manger t’aide à payer la porte plus vite. | première semaine avec recette | 69 |
| `shopBookAccount` | Yassine | Ce qui entre, ce qui sort, ce qui reste : on appelle ça le compte de résultat. | semaine 2, après lecture | 78 |
| `shopBookCharges` | Yassine | Loyer et électricité tombent même sans vente : ce sont des charges fixes. | semaine 2 | 73 |
| `shopBookProfit` | Yassine | Quand il reste de l’argent après toutes les dépenses, c’est le bénéfice. | première semaine positive | 72 |
| `shopBookLoss` | Yassine | Quand les dépenses dépassent les ventes, on dit que c’est une perte. | première semaine négative | 68 |
| `shopBookPlaced` | Yassine | Un frigo ou une machine, c’est un investissement : de l’argent placé pour durer. | premier achat après les comptes | 80 |
| `shopBookRival` | Yassine | Baisser son prix, c’est gagner moins sur chaque tasse. Compte avant. | semaine 5 | 68 |
| `shopBookReserve` | Yassine | Une réserve, c’est l’argent gardé pour la semaine qui tourne mal. | semaine 8 | 65 |

## 11. Partage

Sans divulgâcher : aucun personnage, aucun événement. Le second texte sert après l’écran de fin.

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `shopShareWeek` | écran | Ma semaine au café : {x} clients. Et ton café, il paierait son loyer ? | partage d’un bilan | 70 |
| `shopShareEnd` | écran | Ma porte est payée. {x} semaines de café à Casablanca. À toi d’essayer. | partage de fin | 71 |
| `shopBtnShare` | écran | Partager | bilan et fin | 8 |
| `shopShareCopied` | écran | Texte copié. | repli presse-papiers | 12 |

## À faire valider par un Casablancais

- **Mots** : msemen, meskouta, Lalla, Si, Hajj, Khalti. « Lalla Zineb » : registre juste ?
- **Nourriture** : « crêpe feuilletée » pour expliquer le msemen ; « les feuilles ont collé » pour un essai raté.
- **Vie locale** : « bidons » pendant une coupure d’eau, travaux « la rue est ouverte en deux », « une noce samedi ».
- **Ton** : « Mange quelque chose », « mon grand » / « ma fille » (Khalti Fatima) ; « voisin » / « voisine » (Mouad).

## À relire par le propriétaire

- **Noms** : Lalla Zineb ; Si Abdellah prévient aussi du bruit à l’étage (semaine 12).
- **Prix** : tous les montants affichés sont des variables, sauf ceux du cahier rappelés en note (jus 12 DH, eau 5 DH). Restent à confirmer : msemen 6 DH, meskouta 8 DH, leçon 600 DH, essai 40 DH.
- **Cinq lignes** : « Autres dépenses » regroupe restes jetés, publicité, essais, leçons et réparations. La ligne 2 ne compte donc que ce qui est vendu. Le cahier dit quatre lignes avec les restes dans la ligne 2 : le code et le test 10 doivent suivre.
- **Restes repris par Mouad** la première semaine : ils ne doivent alors pas apparaître dans les comptes.
- **Décimales** : le cahier les permet « par tasse » ; la meskouta demande aussi « par part » (2,50 et 5,50 DH).
- **Semaine 2** : `shopRecipeAsk` vient d’une cliente, `shopW2a`/`shopW2b` de Khalti Fatima. En garder un seul si l’écran est chargé.
- **Semaines 6, 7, 9, 10, 12, 13** : les choix (panneau, prix de groupe, bidons, isolation, commande) demandent des effets chiffrés que le cahier ne fixe pas.
- **Semaine 9** : « Grande machine » suppose qu’elle n’est pas encore achetée. Sinon, prévoir un autre choix.
- **Semaine 5** : écrit pour Hajj Larbi dans les deux locaux.
- **Fin** : « Bientôt : travailler à deux » annonce l’étape 4. À retirer si vous ne voulez rien promettre.
- **Aide après six semaines** : j’ai choisi Khalti Fatima, qui aide en salle sans argent. Le cahier ne nomme personne.

## Compte

**283 textes, 2170 mots.** Textes hors longueur : aucun.
Plus de 80 caractères (à vérifier sur 320 px, risque de trois lignes) : `shopWeekAnnounce`, `shopWeekTrial`, `shopHelpOffer`.
