# Noss-Noss : textes du lot 3, séance 3a « le mois de Ramadan »

**État : proposition, à relire par le propriétaire.** 269 textes. Sources : `lot-3.md` (séance 3a), `textes-lot-2b.md`, `histoire.md`, `validation-proprietaire.md`. La séance 3b n’est pas écrite.

Mêmes conventions qu’en 2b : « écran » = texte d’interface, « client » = client sans nom ; `{x}`, `{y}`, `{a}`, `{b}`, `{c}` = valeurs calculées ; « car. » = caractères, variables non remplacées.
Longueurs : libellé de bouton 22, lignes de bouton 38 (vérifiées avec « 9 999 » à la place des variables), titres 28, autres textes 110 au plus.

## 1. Les trois annonces

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `ramAnn12` | Yassine | Dans trois semaines, c’est le Ramadan. On a le temps de se préparer. | semaine 12, après le bilan | 68 |
| `ramAnn13` | Si Abdellah | Pendant le Ramadan, le loyer reste le même. Je préfère te le dire maintenant. | semaine 13, après le bilan | 77 |
| `ramAnn14` | Yassine | Pendant le mois, on ne vend rien de jour. On ouvre le soir, après le ftour. | fin de la semaine 14 | 75 |

## 2. Ouverture et fin du chapitre

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `ramOpenTitle` | écran | Le mois de Ramadan | écran d’ouverture, titre | 18 |
| `ramOpenProblem` | écran | Tes clients changent d’heure. Ton loyer, lui, ne change pas. | ouverture, problème | 60 |
| `ramOpenGoal` | écran | But : payer les {x} DH de loyer et d’électricité du mois. | ouverture, but chiffré | 57 |
| `ramOpenLesson` | Yassine | Avant un mois différent, on compte l’argent à garder d’avance. | ouverture, sous le but | 62 |
| `ramOpenBtn` | écran | Préparer le mois | ouverture, bouton | 16 |
| `ramEndTitle` | écran | Ton mois de Ramadan | écran de fin, titre | 19 |
| `ramEndPlan` | écran | Prévu : environ {x} DH pour toi. | fin, ce qui était prévu | 32 |
| `ramEndGot` | écran | Constaté : {x} DH pour toi. | fin, ce qui s’est passé | 27 |
| `ramEndGotShort` | écran | Constaté : il t’a manqué {x} DH. | fin, si le mois est négatif | 32 |
| `ramEndLearned` | écran | Le loyer ne bouge pas. On le prévoit avant que les ventes changent. | fin, ce qu’on a appris | 67 |
| `ramEndBetter` | Yassine | Tu as gagné plus qu’un mois normal. Tu avais bien préparé tes soirs. | fin, mieux qu’un mois normal | 68 |
| `ramEndSame` | Yassine | Comme un mois normal. Les heures ont changé, et tu as suivi. | fin, pareil | 60 |
| `ramEndLess` | Yassine | Moins qu’un mois normal. On l’avait prévu, et ton café est toujours là. | fin, moins bien mais prévu | 71 |
| `ramEndAloneH` | Yassine | Tu ne peux plus tout faire seul. | fin, après la phrase, héros | 32 |
| `ramEndAloneF` | Yassine | Tu ne peux plus tout faire seule. | fin, après la phrase, héroïne | 33 |
| `ramEndBtn` | écran | Voir la suite | fin, bouton | 13 |

## 3. La préparation

Chaque bouton : libellé, coût, prévu. `ramPrepShort`, `ramPrepOk` et `ramPrepCash` s’excluent.

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `ramPrepTitle` | écran | Prépare ton mois | titre | 16 |
| `ramPrepRent` | Yassine | Ton loyer et ton électricité du mois : 4 × {a} = {x} DH. | calcul, ligne 1 | 56 |
| `ramPrepLess` | Yassine | Si tes soirs font un tiers de clients en moins, il te manquera environ {y} DH. | calcul, ligne 2 | 78 |
| `ramPrepCash` | Yassine | Tu as {a} DH. Si ça se passe mal, il te reste {a} − {y} = {c} DH. | calcul, ligne 3 | 65 |
| `ramPrepShort` | Yassine | Tu as {a} DH. Si ça se passe mal, il te manque {c} DH. On va le prévoir. | ligne 3, caisse trop basse | 72 |
| `ramPrepOk` | Yassine | Même avec moins de monde, ton loyer resterait payé. | lignes 2 et 3, si rien ne manque | 51 |
| `ramPrepRush` | Yassine | Le soir, tout le monde arrive en cinq heures. Si la file est longue, des gens repartent. | sous le calcul | 88 |
| `ramPrepMachine` | Yassine | La grande machine sert plus vite. Elle coûte {x} DH. Compte avant d’acheter. | si la grande machine manque | 76 |
| `ramPlaceSoumaya` | Yassine | Rue Soumaya, les soirs peuvent être très chargés. Surtout la troisième semaine. | Rue Soumaya seulement | 79 |
| `ramPlacePelvoux` | Yassine | Rue Pelvoux, attends du monde la troisième semaine. | Rue Pelvoux seulement | 51 |
| `ramPlaceCalif` | Yassine | Ici, les soirs sont plus calmes. Les clients dépensent plus et aiment emporter. | Californie seulement | 79 |
| `ramPrepChange` | écran | Tu peux tout changer chaque semaine. | sous les trois décisions | 36 |
| `ramHourTitle` | écran | Jusqu’à quelle heure ? | décision 1, titre | 22 |
| `ramHourMid` | écran | Jusqu’à minuit | préparation et R1, libellé | 14 |
| `ramHourMidCost` | écran | Rien à payer en plus | même bouton, coût | 20 |
| `ramHourMidPlan` | écran | Prévu : {x} clients par semaine | même bouton, prévu | 31 |
| `ramHourTwo` | écran | Jusqu’à 2 h | préparation et R1, libellé | 11 |
| `ramHourTwoCost` | écran | Électricité : {x} DH de plus | même bouton, coût | 28 |
| `ramHourTwoPlan` | écran | Prévu : {y} clients par semaine | même bouton, prévu | 31 |
| `ramHourDawn` | écran | Jusqu’à l’aube | préparation et R1, libellé | 14 |
| `ramHourDawnCost` | écran | +{x} DH. 2 semaines sans aide. | même bouton, coût | 30 |
| `ramHourDawnPlan` | écran | Prévu : {y} clients, plus en fin | même bouton, prévu | 32 |
| `ramHourDawnNote` | Yassine | Jusqu’à l’aube sans aide, ça tient deux semaines. Après, on sert moins vite. | sous les horaires, avant de choisir | 76 |
| `ramMenuTitle` | écran | La carte du soir | décision 2, titre | 16 |
| `ramMenuWaste` | écran | Ce qui reste à la fin du soir est jeté. | sous le titre | 39 |
| `ramMenuSoup` | écran | Harira | préparation, libellé | 6 |
| `ramMenuSoupCost` | écran | Coûte {a} DH, vendue {b} DH le bol | même bouton, coût | 34 |
| `ramMenuSoupPlan` | écran | Prévu : {x} DH de plus par semaine | même bouton, prévu | 34 |
| `ramMenuSweet` | écran | Chebakia | préparation, libellé | 8 |
| `ramMenuSweetCost` | écran | Coûte {a} DH, part vendue {b} DH | même bouton, coût | 32 |
| `ramMenuSweetPlan` | écran | Prévu : {x} DH de plus par semaine | même bouton, prévu | 34 |
| `ramMenuBoth` | écran | Les deux | préparation, libellé | 8 |
| `ramMenuBothCost` | écran | Préparation : {a} DH par soir | même bouton, coût | 29 |
| `ramMenuBothPlan` | écran | Prévu : {x} DH de plus par semaine | même bouton, prévu | 34 |
| `ramMenuNone` | écran | Pas de plat du soir | préparation, libellé | 19 |
| `ramMenuNoneCost` | écran | Rien à payer, rien à jeter | même bouton, coût | 26 |
| `ramMenuNonePlan` | écran | Prévu : ta carte reste la même | même bouton, prévu | 30 |
| `ramSaveTitle` | écran | L’argent de côté | décision 3, titre | 16 |
| `ramSaveNote` | Yassine | La tirelire, c’est toujours ton argent. Tu évites juste de le dépenser par erreur. | sous le titre | 82 |
| `ramSaveNone` | écran | Rien de côté | préparation, libellé | 12 |
| `ramSaveNoneCost` | écran | Toute la caisse reste libre | même bouton, coût | 27 |
| `ramSaveNonePlan` | écran | Prévu : risque de dépenser le loyer | même bouton, prévu | 35 |
| `ramSaveOne` | écran | 1 semaine de loyer | préparation, libellé | 18 |
| `ramSaveOneCost` | écran | {a} DH dans la tirelire | même bouton, coût | 23 |
| `ramSaveOnePlan` | écran | Prévu : {b} DH libres en caisse | même bouton, prévu | 31 |
| `ramSaveTwo` | écran | 2 semaines de loyer | préparation, libellé | 19 |
| `ramSaveTwoCost` | écran | {a} DH dans la tirelire | même bouton, coût | 23 |
| `ramSaveTwoPlan` | écran | Prévu : {b} DH libres en caisse | même bouton, prévu | 31 |
| `ramSaveFour` | écran | 4 semaines de loyer | préparation, libellé | 19 |
| `ramSaveFourCost` | écran | {a} DH dans la tirelire | même bouton, coût | 23 |
| `ramSaveFourPlan` | écran | Prévu : {b} DH libres en caisse | même bouton, prévu | 31 |
| `ramPrepGo` | écran | Voir le premier soir | bouton principal | 20 |

## 4. La première soirée, jouée seule

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `ramTrialIntro` | Si Abdellah | Ce premier soir, je le compte comme payé, quoi qu’il arrive. | avant de lancer | 60 |
| `ramTrialTry` | Yassine | C’est un essai pour le loyer. Regarde à quelle heure les gens arrivent. | à la suite | 71 |
| `ramTrialTitle` | écran | Le premier soir | titre | 15 |
| `ramTrialGo` | écran | Ouvrir le café | bouton | 14 |
| `ramTrialEmpty` | écran | Avant le ftour, la salle est vide. C’est normal. | avant la vague | 48 |
| `ramPhaseOne` | écran | Après le ftour | temps 1, titre | 14 |
| `ramPhaseOneText` | écran | Les premiers clients arrivent, souvent ensemble. | temps 1 | 48 |
| `ramPhaseTwo` | écran | La soirée | temps 2, titre | 9 |
| `ramPhaseTwoText` | écran | Les tables se remplissent. La machine travaille. | temps 2 | 48 |
| `ramPhaseThree` | écran | La nuit | temps 3, titre | 7 |
| `ramPhaseThreeText` | écran | Il reste moins de monde, mais on vient encore. | temps 3 | 46 |
| `ramPhaseClosed` | écran | Tu as fermé à minuit. | temps 3, si horaires minuit | 21 |
| `ramPhaseRow` | écran | Prévu {x}, constaté {y} | bilan, à côté de chaque temps | 23 |
| `ramTrialSumTitle` | écran | Ton premier soir | bilan, titre | 16 |
| `ramTrialClose` | Yassine | C’est proche de ce qu’on avait prévu. Tu peux t’y fier. | bilan, total à 5 % près | 55 |
| `ramTrialMore` | Yassine | Plus de monde que prévu. Regarde quel moment a été le plus chargé. | bilan, au-dessus | 66 |
| `ramTrialLess` | Yassine | Moins de monde que prévu. Tu peux encore changer tes choix. | bilan, en dessous | 59 |
| `ramTrialQueue` | écran | {x} clients sont repartis : la file était longue. | bilan, si clients perdus | 49 |
| `ramTrialPaid` | Si Abdellah | Voilà, ce premier soir est payé. On se voit pour le reste du mois. | après le bilan | 66 |
| `ramTrialBtn` | écran | Semaine suivante | bouton | 16 |

## 5. Semaine R1 : la salle se remplit

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `ramR1Ann` | Yassine | Les premiers soirs, on reste en famille. Ensuite, la salle va se remplir. | annonce, avant R1 | 73 |
| `ramR1Scene1` | client | Ce soir je mange chez mes parents. Je passerai dans quelques jours. | ouverture de R1 | 67 |
| `ramR1Scene2` | Yassine | Début calme, fin chargée. Choisis tes heures et ce que tu prépares. | à la suite | 67 |
| `ramR1Hours` | écran | Tes heures cette semaine | décision 1 (boutons `ramHour…`) | 24 |
| `ramR1MidGood` | Yassine | Tu as fermé à minuit sans rien payer de plus. Cette semaine, ça suffisait. | R1, minuit, bon choix | 74 |
| `ramR1MidBad` | Yassine | Tu as fermé à minuit, et des clients cherchaient encore une table. | R1, minuit, mauvais choix | 66 |
| `ramR1TwoGood` | Yassine | Jusqu’à 2 h, les clients en plus ont payé l’électricité. | R1, 2 h, bon choix | 56 |
| `ramR1TwoBad` | Yassine | Jusqu’à 2 h, peu de monde en plus. L’électricité a coûté plus. | R1, 2 h, mauvais choix | 62 |
| `ramR1DawnGood` | Yassine | Jusqu’à l’aube, la nuit t’a rapporté plus qu’elle n’a coûté. | R1, aube, bon choix | 60 |
| `ramR1DawnBad` | Yassine | Jusqu’à l’aube, la salle était presque vide tard. Tu as payé pour peu. | R1, aube, mauvais choix | 70 |
| `ramR1Qty` | écran | Combien préparer ? | décision 2, titre | 18 |
| `ramR1NoFood` | écran | Pas de carte du soir : rien à préparer. | à la place des quantités | 39 |
| `ramR1AddFood` | écran | Ajouter un plat | bouton, si pas de carte | 15 |
| `ramQtyLow` | écran | Petite quantité | R1 à R4, libellé | 15 |
| `ramQtyLowCost` | écran | Tu paies {x} DH par soir | même bouton, coût | 24 |
| `ramQtyLowPlan` | écran | Prévu : {y} restes, tu peux manquer | même bouton, prévu | 35 |
| `ramQtyMid` | écran | Quantité moyenne | R1 à R4, libellé | 16 |
| `ramQtyMidCost` | écran | Tu paies {x} DH par soir | même bouton, coût | 24 |
| `ramQtyMidPlan` | écran | Prévu : {y} restes environ | même bouton, prévu | 26 |
| `ramQtyHigh` | écran | Grande quantité | R1 à R4, libellé | 15 |
| `ramQtyHighCost` | écran | Tu paies {x} DH par soir | même bouton, coût | 24 |
| `ramQtyHighPlan` | écran | Prévu : {y} restes, rien ne manque | même bouton, prévu | 34 |
| `ramR1LowGood` | Yassine | Petite quantité : presque tout est parti. Bon choix pour un début calme. | R1, petite, bon choix | 72 |
| `ramR1LowBad` | Yassine | Petite quantité : tu as manqué dès que la salle s’est remplie. | R1, petite, mauvais choix | 62 |
| `ramR1MedGood` | Yassine | Quantité moyenne : assez pour la salle, et peu de restes. | R1, moyenne, bon choix | 57 |
| `ramR1MedBad` | Yassine | Quantité moyenne : les premiers soirs, une partie est partie à la poubelle. | R1, moyenne, mauvais choix | 75 |
| `ramR1HighGood` | Yassine | Grande quantité : tu as servi tout le monde, avec peu à jeter. | R1, grande, bon choix | 62 |
| `ramR1HighBad` | Yassine | Grande quantité : beaucoup de restes, surtout les premiers soirs. | R1, grande, mauvais choix | 65 |

## 6. Semaine R2 : cartes et télé

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `ramR2Ann` | Yassine | La semaine prochaine, on joue aux cartes et on regarde la télé. Les tables vont rester prises. | fin de R1 | 94 |
| `ramR2Scene1` | client | On reste pour la partie. Tu nous gardes la table ? | ouverture de R2 | 50 |
| `ramR2Scene2` | Yassine | Une table prise longtemps, c’est moins de nouveaux clients. Mais ils peuvent reprendre à boire. | à la suite | 95 |
| `ramR2Tables` | écran | Les tables | décision 1, titre | 10 |
| `ramR2Players` | écran | Garder les joueurs | R2, libellé | 18 |
| `ramR2PlayersCost` | écran | Moins de nouveaux clients aux tables | même bouton, coût | 36 |
| `ramR2PlayersPlan` | écran | Prévu : {x} DH cette semaine | même bouton, prévu | 28 |
| `ramR2Take` | écran | Vendre à emporter | R2, libellé | 17 |
| `ramR2TakeCost` | écran | Gobelets : {a} DH de plus | même bouton, coût | 25 |
| `ramR2TakePlan` | écran | Prévu : {x} DH cette semaine | même bouton, prévu | 28 |
| `ramR2PlayersGood` | Yassine | Tu as gardé les joueurs. Ils ont repris à boire, et ça paie. | R2, joueurs, bon choix | 60 |
| `ramR2PlayersBad` | Yassine | Tu as gardé les joueurs. Les tables pleines ont fait partir d’autres clients. | R2, joueurs, mauvais choix | 77 |
| `ramR2TakeGood` | Yassine | Tu as vendu à emporter. La file a avancé et tu as servi plus de monde. | R2, emporter, bon choix | 70 |
| `ramR2TakeBad` | Yassine | Tu as vendu à emporter. Les joueurs sont moins restés, et ont moins bu. | R2, emporter, mauvais choix | 71 |
| `ramR2Tea` | écran | Le thé | décision 2, titre | 6 |
| `ramR2Pot` | écran | Thé en théière | R2, libellé | 14 |
| `ramR2PotCost` | écran | {a} DH la théière, vendue {b} DH | même bouton, coût | 32 |
| `ramR2PotPlan` | écran | Prévu : {x} DH cette semaine | même bouton, prévu | 28 |
| `ramR2Glass` | écran | Thé au verre | R2, libellé | 12 |
| `ramR2GlassCost` | écran | {a} DH le verre, vendu {b} DH | même bouton, coût | 29 |
| `ramR2GlassPlan` | écran | Prévu : {x} DH cette semaine | même bouton, prévu | 28 |
| `ramR2PotGood` | Yassine | La théière a plu aux tables. Un seul service pour plusieurs personnes. | R2, théière, bon choix | 70 |
| `ramR2PotBad` | Yassine | La théière est peu partie. Tes clients buvaient plutôt un seul verre. | R2, théière, mauvais choix | 69 |
| `ramR2GlassGood` | Yassine | Au verre, chacun a pris ce qu’il voulait. Ça a bien marché. | R2, verre, bon choix | 59 |
| `ramR2GlassBad` | Yassine | Au verre, tu as fait beaucoup d’allers-retours, et la file a attendu. | R2, verre, mauvais choix | 69 |

## 7. Semaine R3 : les habits de l’Aïd

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `ramR3AnnBusy` | Yassine | La semaine prochaine, les familles achètent les habits de l’Aïd. Ta rue va déborder. | fin de R2, Soumaya et Pelvoux | 84 |
| `ramR3AnnCalm` | Yassine | La semaine prochaine, les familles achètent les habits de l’Aïd ailleurs. Ici, ce sera calme. | fin de R2, Californie | 93 |
| `ramR3SceneBusy` | client | On a fait toutes les boutiques. Il reste une table pour quatre ? | ouverture, Soumaya et Pelvoux | 64 |
| `ramR3SceneCalm` | client | Ici on est tranquille. Je prends un café à emporter. | ouverture, Californie | 52 |
| `ramR3Scene2` | Yassine | La semaine d’après, c’est la veille de l’Aïd. Les gâteaux se commandent et se paient maintenant. | à la suite | 96 |
| `ramR3Late` | écran | La fermeture | décision 1, titre | 12 |
| `ramR3Later` | écran | Fermer plus tard | R3, libellé | 16 |
| `ramR3LaterCost` | écran | Électricité : {x} DH de plus | même bouton, coût | 28 |
| `ramR3LaterPlan` | écran | Prévu : {y} clients de plus | même bouton, prévu | 27 |
| `ramR3Keep` | écran | Garder mes heures | R3, libellé | 17 |
| `ramR3KeepCost` | écran | Rien à payer en plus | même bouton, coût | 20 |
| `ramR3KeepPlan` | écran | Prévu : {x} clients cette semaine | même bouton, prévu | 33 |
| `ramR3LaterGood` | Yassine | Tu as fermé plus tard. Les familles sont venues, et ça a payé. | R3, plus tard, bon choix | 62 |
| `ramR3LaterBad` | Yassine | Tu as fermé plus tard pour peu de monde. L’électricité a coûté plus. | R3, plus tard, mauvais choix | 68 |
| `ramR3KeepGood` | Yassine | Tu as gardé tes heures. Peu de monde tard, tu n’as rien perdu. | R3, mêmes heures, bon choix | 62 |
| `ramR3KeepBad` | Yassine | Tu as gardé tes heures, et des familles ont trouvé la porte fermée. | R3, mêmes heures, mauvais choix | 67 |
| `ramCakeTitle` | écran | Les gâteaux de l’Aïd | décision 2, titre | 20 |
| `ramCakeNote` | écran | Payés maintenant, vendus la semaine prochaine. Les restes sont perdus. | sous le titre | 70 |
| `ramCakeBig` | écran | Grosse commande | R3, libellé | 15 |
| `ramCakeBigCost` | écran | À payer maintenant : {x} DH | même bouton, coût | 27 |
| `ramCakeBigPlan` | écran | Prévu : {y} DH gagnés en R4 | même bouton, prévu | 27 |
| `ramCakeSmall` | écran | Petite commande | R3, libellé | 15 |
| `ramCakeSmallCost` | écran | À payer maintenant : {x} DH | même bouton, coût | 27 |
| `ramCakeSmallPlan` | écran | Prévu : {y} DH gagnés en R4 | même bouton, prévu | 27 |
| `ramCakeNone` | écran | Pas de gâteaux | R3, libellé | 14 |
| `ramCakeNoneCost` | écran | Rien à payer | même bouton, coût | 12 |
| `ramCakeNonePlan` | écran | Prévu : rien de plus en R4 | même bouton, prévu | 26 |
| `ramCakePaid` | écran | Gâteaux payés : {x} DH. Tu les vendras la semaine prochaine. | bilan de R3 | 60 |
| `ramCakeSkip` | écran | Pas de gâteaux commandés. Rien à payer. | bilan de R3, sans commande | 39 |

## 8. Semaine R4 : la veille et le lendemain de l’Aïd

Les gâteaux sont jugés ici, après la veille. Les décisions de la veille reprennent `ramHour…` et `ramQty…`.

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `ramR4Ann` | Yassine | La veille de l’Aïd sera ton plus gros soir. Le jour de l’Aïd, on ferme. | fin de R3 | 71 |
| `ramR4Scene1` | Khalti Fatima | La veille, tout le monde sort. Prépare-toi bien, et mange avant d’ouvrir. | ouverture de R4 | 73 |
| `ramR4Scene2` | Yassine | On joue la veille à part. Puis tu choisis quand rouvrir après l’Aïd. | à la suite | 68 |
| `ramR4Cakes` | écran | Tes gâteaux sont arrivés : {x} parts. | ouverture de R4, avec commande | 37 |
| `ramCakeBigGood` | Yassine | Ta grosse commande est partie. Tu gagnes {x} DH avec les gâteaux. | grosse commande, bon choix | 65 |
| `ramCakeBigBad` | Yassine | Ta grosse commande n’est pas toute partie. Restes jetés : {x} DH. | grosse commande, mauvais choix | 65 |
| `ramCakeSmallGood` | Yassine | Ta petite commande est partie. Peu de risque, et {x} DH gagnés. | petite commande, bon choix | 63 |
| `ramCakeSmallBad` | Yassine | Ta petite commande est partie trop vite. Des clients en voulaient encore. | petite commande, mauvais choix | 73 |
| `ramCakeNoneGood` | Yassine | Tu n’as pas pris de gâteaux. Peu de demande ici, rien à jeter. | sans gâteaux, bon choix | 62 |
| `ramCakeNoneBad` | Yassine | Tu n’as pas pris de gâteaux, et beaucoup en ont demandé. | sans gâteaux, mauvais choix | 56 |

## 9. Harira et chebakia

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `ramZinebOffer` | Lalla Zineb | Le soir, les gens aiment avoir quelque chose à manger. Je peux te montrer. | avant la préparation | 74 |
| `ramZinebChoice` | Yassine | Harira, chebakia, les deux ou rien. C’est toi qui décides. | à la suite | 58 |
| `ramSoupName` | écran | Harira | fiche, nom | 6 |
| `ramSoupText` | écran | Une soupe chaude, servie au bol. | fiche | 32 |
| `ramSweetName` | écran | Chebakia | fiche, nom | 8 |
| `ramSweetText` | écran | Un gâteau au miel et au sésame. | fiche | 31 |
| `ramLearnTitle` | écran | Comment l’apprendre ? | titre | 21 |
| `ramLearnTry` | Lalla Zineb | Essaie d’abord. Tu verras si ta main suit. | avant le choix | 42 |
| `ramLearnAlone` | écran | Essayer sans aide | fiche recette, libellé | 17 |
| `ramLearnAloneCost` | écran | {x} DH d’ingrédients par essai | même bouton, coût | 30 |
| `ramLearnAlonePlan` | écran | Prévu : au 3e essai au plus tard | même bouton, prévu | 32 |
| `ramLearnLesson` | écran | Leçon de Zineb | fiche recette, libellé | 14 |
| `ramLearnLessonCost` | écran | {x} DH la leçon | même bouton, coût | 15 |
| `ramLearnLessonPlan` | écran | Prévu : prête tout de suite | même bouton, prévu | 27 |
| `ramSoupFail` | Yassine | La harira est trop épaisse. L’argent des ingrédients est dépensé. On réessaiera. | essai raté, harira | 80 |
| `ramSweetFail` | Yassine | La pâte s’est défaite dans l’huile. On réessaiera. | essai raté, chebakia | 50 |
| `ramSoupWin` | Yassine | Elle est bonne. Tu peux la mettre à la carte. | essai réussi, harira | 45 |
| `ramSweetWin` | Yassine | Elles sont bonnes. Tu peux les mettre à la carte. | essai réussi, chebakia | 49 |
| `ramSoupLesson` | Lalla Zineb | Goûte souvent, et ne fais pas trop grand au début. | après la leçon, harira | 50 |
| `ramSweetLesson` | Lalla Zineb | Patience pour le pliage. Fais-en peu la première fois. | après la leçon, chebakia | 54 |
| `ramSoupWaste` | écran | Harira jetée : {x} bols, soit {y} DH. | fin de soirée, restes | 37 |
| `ramSweetWaste` | écran | Chebakia jetée : {x} parts, soit {y} DH. | fin de soirée, restes | 40 |
| `ramFoodOut` | écran | Plus rien à manger : {x} clients en voulaient encore. | quantité trop basse | 53 |
| `ramFoodClean` | écran | Rien à jeter ce soir. | aucun reste | 21 |
| `ramWasteTip` | Yassine | Jeter, c’est payer pour rien. Regarde ton soir le plus calme avant de préparer. | premiers restes | 79 |

## 10. La fatigue

La mention du bouton est `ramHourDawnCost`. Les deux lignes ci-dessous la remplacent ensuite.

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `ramDawnOneLeft` | écran | {x} DH de plus. Encore 1 semaine. | bouton aube, après une semaine | 33 |
| `ramDawnTired` | écran | {x} DH de plus. Service ralenti. | bouton aube, après deux semaines | 32 |
| `ramTiredWarn` | Yassine | Deux semaines jusqu’à l’aube. Si tu continues, tu serviras 15 % moins vite. | fin de la 2e semaine d’aube | 75 |
| `ramTiredNow` | Yassine | La fatigue est là. Cette semaine, tu sers 15 % moins vite. | début de la 3e semaine d’aube | 58 |
| `ramTiredGot` | écran | Fatigue : service 15 % plus lent. {x} clients sont repartis. | constaté, avec clients perdus | 60 |
| `ramTiredNone` | écran | Fatigue : service 15 % plus lent. Personne n’est reparti. | constaté, sans client perdu | 57 |

## 11. La veille, le jour et le lendemain de l’Aïd

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `ramEveTitle` | écran | La veille de l’Aïd | titre, soirée jouée seule | 18 |
| `ramEveForecast` | écran | Prévu : environ {x} clients ce soir. | avant de lancer | 36 |
| `ramEveGo` | écran | Ouvrir le café | bouton | 14 |
| `ramEveOne` | écran | Après le ftour, la salle est vite pleine. | temps 1 | 41 |
| `ramEveTwo` | écran | Les familles passent entre deux courses. | temps 2 | 40 |
| `ramEveThree` | écran | La nuit, on vient encore. | temps 3 | 25 |
| `ramEveGood` | Yassine | Quel soir. Tu avais assez préparé, et la file a avancé. | bilan, bon choix | 55 |
| `ramEveBadOut` | Yassine | Tu as manqué avant la fin. Des clients sont repartis sans rien. | bilan, quantité trop basse | 63 |
| `ramEveBadWaste` | Yassine | Il reste beaucoup à jeter. Tu avais préparé trop grand. | bilan, quantité trop haute | 55 |
| `ramEveBadShut` | Yassine | Tu as fermé alors que les gens arrivaient encore. | bilan, fermé trop tôt | 49 |
| `ramEidTitle` | écran | Jour de l’Aïd | jour fermé, titre | 13 |
| `ramEidClosed` | écran | Aujourd’hui, le café est fermé. Aucune vente. | jour fermé | 45 |
| `ramEidFatima` | Khalti Fatima | Bonne fête. Aujourd’hui tu fermes, et tu viens manger à la maison. | jour fermé | 66 |
| `ramEidRent` | écran | Le loyer du mois est déjà compté, ce jour compris. | jour fermé, en petit | 50 |
| `ramEidBtn` | écran | Jour suivant | bouton | 12 |
| `ramAfterAsk` | Yassine | Demain, les familles sortent. Tu rouvres le matin ou le soir ? | après le jour de l’Aïd | 62 |
| `ramAfterNote` | écran | Le mois est fini : tu peux vendre de jour. | sous la question | 42 |
| `ramAfterMorning` | écran | Rouvrir le matin | lendemain, libellé | 16 |
| `ramAfterMorningCost` | écran | Ouverture : {x} DH | même bouton, coût | 18 |
| `ramAfterMorningPlan` | écran | Prévu : {y} clients | même bouton, prévu | 19 |
| `ramAfterEvening` | écran | Rouvrir le soir | lendemain, libellé | 15 |
| `ramAfterEveningCost` | écran | Ouverture : {x} DH | même bouton, coût | 18 |
| `ramAfterEveningPlan` | écran | Prévu : {y} clients | même bouton, prévu | 19 |
| `ramAfterMorningGood` | Yassine | Tu as rouvert le matin. Les familles sortaient déjà, et tu étais là. | matin, bon choix | 68 |
| `ramAfterMorningBad` | Yassine | Tu as rouvert le matin. La rue dormait encore, la salle est restée calme. | matin, mauvais choix | 73 |
| `ramAfterEveningGood` | Yassine | Tu as rouvert le soir. Tu as profité de la sortie des familles. | soir, bon choix | 63 |
| `ramAfterEveningBad` | Yassine | Tu as rouvert le soir. Beaucoup de familles étaient passées plus tôt. | soir, mauvais choix | 69 |

## 12. Graphique et comptes du mois

Chaque temps porte aussi un symbole ou un motif, jamais la couleur seule. Les cinq lignes du compte reprennent `shopAccSales`, `shopAccGoods`, `shopAccPlace`, `shopAccOther`, `shopAccLeft` / `shopAccShort`.

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `ramChartTitle` | écran | Tes sept soirs | titre du graphique | 14 |
| `ramChartNote` | écran | Une barre par soir, en trois parties. | légende | 37 |
| `ramChartOne` | écran | Après le ftour | légende, partie basse | 14 |
| `ramChartTwo` | écran | Soirée | légende, milieu | 6 |
| `ramChartThree` | écran | Nuit | légende, haut | 4 |
| `ramChartMon` | écran | Lun | sous la barre | 3 |
| `ramChartTue` | écran | Mar | sous la barre | 3 |
| `ramChartWed` | écran | Mer | sous la barre | 3 |
| `ramChartThu` | écran | Jeu | sous la barre | 3 |
| `ramChartFri` | écran | Ven | sous la barre | 3 |
| `ramChartSat` | écran | Sam | sous la barre | 3 |
| `ramChartSun` | écran | Dim | sous la barre | 3 |
| `ramChartClosed` | écran | Fermé | barre du jour de l’Aïd | 5 |
| `ramChartBest` | écran | Ton meilleur soir : {x} clients. | sous le graphique | 32 |
| `ramChartTap` | écran | Touche une barre pour voir le détail. | sous le graphique | 37 |
| `ramChartDetail` | écran | {a} après le ftour, {b} en soirée, {c} la nuit | détail d’une barre | 46 |
| `ramAccTitle` | écran | Deux mois, côte à côte | comptes, titre | 22 |
| `ramAccNormal` | écran | Mois normal | colonne 1 | 11 |
| `ramAccRamadan` | écran | Mois de Ramadan | colonne 2 | 15 |
| `ramAccDiffUp` | écran | {x} DH de plus qu’un mois normal | sous le tableau | 32 |
| `ramAccDiffDown` | écran | {x} DH de moins qu’un mois normal | sous le tableau | 33 |
| `ramAccDiffSame` | écran | Le même résultat qu’un mois normal | sous le tableau | 34 |
| `ramAccSaved` | écran | Dans ta tirelire : {x} DH, toujours à toi. | sous le tableau | 42 |

## 13. Reprise d’une vieille sauvegarde

Partie arrêtée sur l’ancien écran de fin de la semaine 14 : ce résumé, puis `ramOpen…`.

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `ramBackTitle` | écran | Avant de reprendre | titre | 18 |
| `ramBackOne` | Yassine | Le Ramadan arrive. | résumé, annonce 1 | 18 |
| `ramBackTwo` | Si Abdellah | Le loyer reste le même pendant le mois. | résumé, annonce 2 | 39 |
| `ramBackThree` | Yassine | Rien n’est vendu de jour. On ouvre après le ftour. | résumé, annonce 3 | 50 |
| `ramBackBtn` | écran | Voir le chapitre | bouton | 16 |

## Formulations à faire relire par le propriétaire (Casablancais)

- **Plats** : « harira » au féminin, « chebakia » (« jetée », « vendue la part » : dit-on à la pièce ou au poids ?), « une soupe chaude, servie au bol », « un gâteau au miel et au sésame ».
- **Gestes** : « la pâte s’est défaite dans l’huile », « patience pour le pliage », « la harira est trop épaisse ».
- **Ftour** : « après le ftour », orthographe et usage. « Le Ramadan » ou « Ramadan » sans article ?
- **Fête** : « Bonne fête » (Khalti Fatima), « la veille de l’Aïd », « les habits de l’Aïd », « tu viens manger à la maison ».
- **Soirs** : « cartes et télé », « thé en théière » au café, « tu nous gardes la table ? ».
- **Lieux** : « Ta rue va déborder » (Soumaya, Pelvoux), « les clients aiment emporter » (Californie) : juste, sans cliché ?
- **Adresses** : « Lalla Zineb », « Leçon de Zineb » sur le bouton (sans « Lalla », pour la place).

## À trancher (le cahier ne le dit pas)

- **But chiffré** : « payer le loyer et l’électricité du mois » a été retenu.
- **R3** : « ouvrir plus tard » est écrit « fermer plus tard » (rester ouvert plus longtemps).
- **R4** : la veille reprend les choix d’heures et de quantité.
- **Essai d’une recette** : écrit comme en 2b, réussi au troisième essai au plus tard. La leçon rend la recette prête tout de suite.
- **Loyer du jour de l’Aïd** (`ramEidRent`) : à vérifier avec le code.

## Compte

**269 textes, 1971 mots.** Plus de 80 caractères (à vérifier à 320 px) : 7 textes.
