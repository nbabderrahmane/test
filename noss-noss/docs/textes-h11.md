# Noss-Noss : textes de l’histoire 11 « La centrale »

**État : proposition, à relire par le propriétaire.** Sources : `histoires.md` (cahier de l’histoire 11), `textes-lot-4a.md`, `textes-lot-4b.md`, `validation-proprietaire.md`.

Conventions des lots 4 : « écran » = interface ; `{nom}` = Imane, Hamza ou Si Driss (aucun accord) ; « car. » = caractères, variables non remplacées. `…Opt` = titre d’un choix, `…Cost`, `…Sub` et `…Plan` = ses sous-lignes. M. Bennis vouvoie ; le grossiste vouvoie aussi. « client » et « voisin » sans nom.

## Variables

| variable | contenu |
|---|---|
| `{a}`, `{b}` | bas et haut d’une fourchette, en dirhams |
| `{x}`, `{y}` | autres montants en dirhams (dans `whlDryStock` : bas et haut du stock ; dans `whlOrderLeft` : quantité avec son unité) |
| `{detail}`, `{gros}`, `{prix}` | prix d’un kilo en dirhams : au détail, au sac, prix annoncé ou avec garde chez le grossiste |
| `{avant}`, `{apres}`, `{gain}` | coût d’une tasse au début, maintenant ou au sac, et leur écart ; en dirhams avec deux décimales |
| `{sac}` | prix d’un sac, en dirhams |
| `{caisse}`, `{reste}`, `{manque}` | caisse, caisse après l’achat, somme manquante |
| `{stock}` | valeur du stock au prix payé, en dirhams |
| `{perte}` | stock jeté, volé ou cassé, au prix payé |
| `{du}` | somme due au grossiste |
| `{loyer}` | loyer du dépôt par semaine |
| `{n}` | nombre (semaines, sacs, unités) ; « semaines » : prévoir le singulier à 1 |
| `{q}` | contenance d’un sac ou d’un carton |
| `{d}` | durée de garde (nombre de semaines, jours ou mois) |
| `{sem}` | numéro de semaine |
| `{date}` | jour limite, ex. « jeudi, semaine 3 » |
| `{produit}` | « grains », « lait », « sucre » ou « gobelets » (après « de » : aucune élision) |

## 1. Annonces, les semaines d’avant

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `whlAnn2` | Yassine | La semaine prochaine, Mouad te parle d’un grossiste. | fin de la semaine A−2 | 52 |
| `whlAnn2Why` | Yassine | Acheter plus, ça peut coûter moins cher. | à la suite | 40 |
| `whlAnn1Mouad` | Mouad | Je connais un grossiste à Derb Omar. On y va ? | fin de la semaine A−1 | 46 |
| `whlAnn1Word` | Yassine | Un grossiste vend en grande quantité, aux commerçants. | à la suite | 54 |
| `whlAnn1Yas` | Yassine | La semaine prochaine, on calcule avant d’acheter. | à la suite | 49 |
| `whlAnnStock` | Yassine | Je te montrerai aussi l’argent qui dort. | à la suite | 40 |

## 2. Ouverture et but

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `whlOpenTitle` | écran | La centrale | titre | 11 |
| `whlOpenTitleHelp` | Yassine | Une centrale, c’est acheter pour tous au même endroit. | sous le titre | 54 |
| `whlOpenG` | grossiste | Au sac, je vous fais un meilleur prix. | premier message | 38 |
| `whlOpenMouad` | Mouad | Il est sérieux. Mais il faut prendre beaucoup. | à la suite | 46 |
| `whlOpenProblem` | écran | Au détail, chaque tasse te coûte cher. | problème | 38 |
| `whlOpenDetail` | Yassine | Au détail : par petites quantités, au prix fort. | sous le problème | 48 |
| `whlOpenGoal` | écran | But : chaque tasse coûte 0,40 DH de moins. | but | 42 |
| `whlOpenGoalStock` | écran | Jamais plus de 3 semaines de ventes en stock. | but, suite | 45 |
| `whlOpenGoalLoss` | écran | Jamais plus de 200 DH jetés par semaine. | but, suite | 40 |
| `whlOpenWeeks` | écran | Tu as 8 semaines. | sous le but | 17 |
| `whlOpenStockWord` | Yassine | Le stock, c’est ce que tu as acheté, pas encore vendu. | à la suite | 54 |
| `whlOpenNew` | Yassine | Une seule chose change : l’argent posé dans le stock. | à la suite | 53 |
| `whlOpenBtn` | écran | Faire le calcul | bouton | 15 |

## 3. Le calcul de Yassine

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `whlCalcTitle` | écran | Au sac, ça vaut ? | titre | 17 |
| `whlCalcRetail` | Yassine | Au détail, le kilo de grains : {detail} DH. | ligne 1 | 43 |
| `whlCalcBulk` | Yassine | Au sac, le même kilo : {gros} DH. | ligne 2 | 33 |
| `whlCalcCupNow` | Yassine | Aujourd’hui, une tasse te coûte {avant} DH. | ligne 3 | 43 |
| `whlCalcCupThen` | Yassine | Au sac, elle te coûterait {apres} DH. | ligne 4 | 37 |
| `whlCalcGainCup` | Yassine | Tu gagnes {gain} DH sur chaque tasse. | ligne 5 | 37 |
| `whlCalcGainWeek` | Yassine | Par semaine : entre {a} et {b} DH gagnés. | ligne 6 | 41 |
| `whlCalcLock` | Yassine | Mais le sac coûte {sac} DH, payés d’un coup. | ligne 7 | 44 |
| `whlCalcWeeks` | Yassine | Il te durera environ {n} semaines. | ligne 8 | 34 |
| `whlCalcCash` | Yassine | En caisse, tu as {caisse} DH. | sous le total | 29 |
| `whlCalcLeft` | Yassine | Après le sac, il reste {reste} DH en caisse. | si la caisse suffit | 44 |
| `whlCalcShort` | Yassine | Il manque {manque} DH. Rien ne presse. | si la caisse ne suffit pas | 38 |
| `whlCalcSleep` | Yassine | Un sac pas vendu, c’est de l’argent qui dort. | conclusion | 45 |
| `whlCalcRule` | Yassine | Achète ce que tu vas vendre à temps. | conclusion, suite | 36 |
| `whlCalcBtn` | écran | Voir les chemins | bouton | 16 |

## 4. La ligne « Dans le stock »

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `whlStockLine` | écran | Dans le stock | à côté de la caisse | 13 |
| `whlStockAmount` | écran | {stock} DH | sous l’étiquette | 10 |
| `whlStockCash` | écran | En caisse | étiquette de la caisse | 9 |
| `whlStockHelp` | Yassine | Ton argent devenu grains, lait, sucre et gobelets. | premier affichage | 50 |
| `whlStockHelp2` | Yassine | Il revient en caisse quand tu vends les tasses. | à la suite | 47 |
| `whlStockHelp3` | Yassine | Avant, tu ne peux pas le dépenser. | à la suite | 34 |
| `whlStockWeeks` | écran | Environ {n} semaines de ventes | sous le montant | 30 |
| `whlStockLimit` | écran | Limite du but : 3 semaines | sous le montant, repère | 26 |
| `whlStockOver` | écran | Trop de stock : plus de 3 semaines | alerte, avec un symbole | 34 |
| `whlStockSpoil` | écran | Jeté cette semaine : {perte} DH | bilan, avec un symbole | 31 |

## 5. Trois chemins

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `whlPathTitle` | écran | Trois chemins | titre | 13 |
| `whlPathSay` | Yassine | Aucun n’est le meilleur partout. Choisis, puis regarde. | au-dessus | 55 |
| `whlPathWeekOpt` | écran | Petites commandes | chemin 1, titre | 17 |
| `whlPathWeekSub` | écran | Un peu chaque semaine | chemin 1, sous-ligne | 21 |
| `whlPathWeekCost` | écran | Prix fort, presque rien ne dort | chemin 1, coût | 31 |
| `whlPathMonthOpt` | écran | Gros du mois | chemin 2, titre | 12 |
| `whlPathMonthSub` | écran | Un grand achat toutes les 4 semaines | chemin 2, sous-ligne | 36 |
| `whlPathMonthCost` | écran | Bas prix, beaucoup dort, risque de perte | chemin 2, coût | 40 |
| `whlPathGroupOpt` | écran | Achat à trois | chemin 3, titre | 13 |
| `whlPathGroupSub` | écran | Avec Mouad et un autre voisin | chemin 3, sous-ligne | 29 |
| `whlPathGroupCost` | écran | Prix moyen, tu dépends des autres | chemin 3, coût | 33 |
| `whlPathPlan` | écran | Prévu : tasse entre {a} et {b} DH | chaque chemin, prévu | 33 |
| `whlPathGroupWord` | Yassine | Acheter groupé : un gros achat, partagé entre voisins. | première fois, chemin 3 | 54 |
| `whlPathGroupSay` | Mouad | Je prends ma part. L’autre voisin prend la sienne. | chemin 3 choisi | 50 |
| `whlPathGroupWarn` | Yassine | Si l’un tarde, la commande des trois tarde aussi. | à la suite | 49 |
| `whlPathBtn` | écran | Essayer à blanc | bouton | 15 |

## 6. La commande à blanc

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `whlDryBanner` | écran | Commande à blanc | bandeau | 16 |
| `whlDryExplain` | Yassine | Une commande à blanc : on essaie sans payer. | avant | 44 |
| `whlDryNoCash` | Yassine | Aucun dirham ne sort de la caisse. | à la suite | 34 |
| `whlDryChart` | écran | Les 4 prochaines semaines | titre du tableau | 25 |
| `whlDryColCash` | écran | Caisse | colonne | 6 |
| `whlDryColStock` | écran | Dans le stock | colonne | 13 |
| `whlDryColMilk` | écran | Lait bon jusqu’au | colonne | 17 |
| `whlDryWeek` | écran | Semaine {sem} | ligne | 13 |
| `whlDryCash` | écran | Caisse : entre {a} et {b} DH | prévu | 28 |
| `whlDryStock` | écran | Stock : entre {x} et {y} DH | prévu | 27 |
| `whlDryDate` | écran | Date limite du lait : {date} | ligne du lait | 28 |
| `whlDryMilkWord` | Yassine | La date limite : après ce jour, on jette. | première fois | 41 |
| `whlDryGood` | Yassine | Le lait part avant sa date. Ce n’est pas promis. | pas de perte prévue | 48 |
| `whlDryBad` | Yassine | Du lait risque de dépasser sa date. Commande moins. | perte prévue | 51 |
| `whlDryShort` | Yassine | La caisse devient trop basse. Regarde avant de payer. | caisse basse | 53 |
| `whlDryPayOpt` | écran | Commander | bouton 1 | 9 |
| `whlDryBackOpt` | écran | Changer de chemin | bouton 2 | 17 |
| `whlDryQuitOpt` | écran | Annuler | bouton 3 | 7 |
| `whlDryQuit` | grossiste | Pas de souci. Revenez quand vous voulez. | après « Annuler » | 40 |
| `whlDryPaid` | écran | Payé : {x} DH. Le stock arrive. | après « Commander » | 31 |

## 7. Décision 1 : quoi commander

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `whlOrderTitle` | écran | Ta commande | titre | 11 |
| `whlOrderFirst` | Yassine | Choisis quoi et combien. Chaque produit a sa durée. | première fois | 51 |
| `whlOrderGrains` | écran | Grains | ligne produit | 6 |
| `whlOrderMilk` | écran | Lait | ligne produit | 4 |
| `whlOrderSugar` | écran | Sucre | ligne produit | 5 |
| `whlOrderCups` | écran | Gobelets | ligne produit | 8 |
| `whlUnitGrains` | écran | Sac de {q} kg | sous « Grains » | 13 |
| `whlUnitMilk` | écran | Carton de {q} litres | sous « Lait » | 20 |
| `whlUnitSugar` | écran | Sac de {q} kg | sous « Sucre » | 13 |
| `whlUnitCups` | écran | Carton de {q} gobelets | sous « Gobelets » | 22 |
| `whlOrderQty` | écran | {n} commandé(s) | compteur | 15 |
| `whlOrderCovers` | écran | De quoi tenir environ {n} semaines | sous la quantité | 34 |
| `whlOrderLeft` | écran | Il te reste : {x} en réserve | sous la quantité | 28 |
| `whlOrderTotal` | écran | À payer : {x} DH | bas d’écran | 16 |
| `whlOrderPlan` | écran | Prévu : tasse entre {a} et {b} DH | bas d’écran | 33 |
| `whlOrderStock` | écran | Dans le stock après : {stock} DH | bas d’écran | 32 |
| `whlOrderNone` | écran | Rien cette semaine | choix pour ne pas commander | 18 |
| `whlOrderBtn` | écran | Choisir où ranger | bouton | 17 |

## 8. Décision 2 : où ranger

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `whlStoreTitle` | écran | Où ranger ? | titre | 11 |
| `whlStoreFirst` | Yassine | Le stock a besoin d’une place. Elle a un prix. | première fois | 46 |
| `whlStoreCafeOpt` | écran | Ta réserve | choix 1 | 10 |
| `whlStoreCafeSub` | écran | Au café 1. Gratuit, peu de place | sous-ligne | 32 |
| `whlStoreCafePlan` | écran | Place libre : {n} sacs | prévu | 22 |
| `whlStoreDepotOpt` | écran | Dépôt loué | choix 2 | 10 |
| `whlStoreDepotSub` | écran | Grande place : {loyer} DH par semaine | sous-ligne | 37 |
| `whlStoreDepotWord` | Yassine | Un dépôt : une petite pièce louée pour ranger. | première fois | 46 |
| `whlStoreSellerOpt` | écran | Chez le grossiste | choix 3 | 17 |
| `whlStoreSellerSub` | écran | Il garde, mais le prix monte un peu | sous-ligne | 35 |
| `whlStoreSellerPlan` | écran | Au kilo : {prix} DH | prévu | 19 |
| `whlStorePlan` | écran | Prévu : reste entre {a} et {b} DH | prévu, chaque choix | 33 |
| `whlStoreBtn` | écran | Valider la commande | bouton | 19 |

## 9. Durées de garde, écrites sur chaque produit

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `whlKeepLabel` | écran | Se garde | titre de la colonne | 8 |
| `whlKeepGrains` | écran | Grains : {d} semaines, sac fermé | fiche grains | 32 |
| `whlKeepMilk` | écran | Lait : {d} jours, au frais | fiche lait | 26 |
| `whlKeepSugar` | écran | Sucre : {d} mois, au sec | fiche sucre | 24 |
| `whlKeepCups` | écran | Gobelets : sans date, mais fragiles | fiche gobelets | 35 |
| `whlKeepUntil` | écran | Bon jusqu’au {date} | sur chaque lot en stock | 19 |
| `whlKeepSoon` | écran | À vendre vite : {date} | lot proche de sa date, avec un symbole | 22 |
| `whlKeepGone` | écran | Périmé : jeté | lot dépassé, avec un symbole | 13 |
| `whlKeepWord` | Yassine | Périmé : la date est passée, on ne sert plus. | première perte | 45 |
| `whlKeepFirst` | Yassine | On utilise d’abord le plus ancien. | première fois | 34 |

## 10. Semaine G1 : la première commande

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `whlG1Scene` | écran | Première commande chez le grossiste | bandeau | 35 |
| `whlG1Say` | grossiste | Bienvenue. Dites-moi combien, je prépare. | début de G1 | 41 |
| `whlG1Fatima` | Khalti Fatima | Des sacs chez toi ? Range-les loin de l’eau. | début de G1, à la suite | 44 |
| `whlG1AnnMilk` | Yassine | La semaine prochaine, surveille la date du lait. | fin de G1 | 48 |
| `whlG1AnnMilkWhy` | Yassine | Trop de lait d’un coup, et il tourne. | à la suite | 37 |

## 11. G2 : le lait

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `whlG2Say` | {nom} | La date du lait approche. Il en reste beaucoup. | début de G2, avec employé, stock trop gros | 47 |
| `whlG2SayNone` | Mouad | Ton lait, regarde la date. Il en reste pas mal. | début de G2, sans employé | 47 |
| `whlG2Fine` | Yassine | Ton lait part à temps. Bien calculé. | début de G2, pas de risque | 36 |
| `whlG2Title` | écran | Le lait | décision, titre | 7 |
| `whlG2SellOpt` | écran | Écouler le lait | choix 1 | 15 |
| `whlG2SellCost` | écran | Café au lait moins cher : − {x} DH | coût | 34 |
| `whlG2GiveOpt` | écran | Donner à côté | choix 2 | 13 |
| `whlG2GiveCost` | écran | Rien reçu, rien jeté demain | coût | 27 |
| `whlG2KeepOpt` | écran | Garder | choix 3 | 6 |
| `whlG2KeepCost` | écran | Ce qui tourne est jeté | coût | 22 |
| `whlG2Plan` | écran | Prévu : jeté entre {a} et {b} DH | prévu, chaque choix | 32 |
| `whlG2Lost` | écran | Lait tourné : {perte} DH jetés | constat | 30 |
| `whlG2Saved` | écran | Lait vendu à temps : rien jeté | constat | 30 |
| `whlG2Ann` | grossiste | La semaine prochaine, le grain augmente. Je préviens. | fin de G2 | 53 |

## 12. G3 : la hausse du grain

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `whlG3Say` | grossiste | La semaine d’après, le kilo passe à {prix} DH. | début de G3 | 46 |
| `whlG3Ask` | Yassine | Stocker avant la hausse ? Compte d’abord. | à la suite | 41 |
| `whlG3Title` | écran | Avant la hausse ? | décision, titre | 17 |
| `whlG3MuchOpt` | écran | Stocker beaucoup | choix 1 | 16 |
| `whlG3MuchCost` | écran | {x} DH de plus dans le stock | coût | 28 |
| `whlG3BitOpt` | écran | Stocker un peu | choix 2 | 14 |
| `whlG3BitCost` | écran | {x} DH de plus dans le stock | coût | 28 |
| `whlG3NoOpt` | écran | Acheter comme avant | choix 3 | 19 |
| `whlG3NoCost` | écran | Tu paieras la hausse | coût | 20 |
| `whlG3Plan` | écran | Prévu : gagné entre {a} et {b} DH | prévu | 33 |
| `whlG3PlanStock` | écran | Stock : {n} semaines de ventes | prévu, sous la ligne | 30 |
| `whlG3Ann` | Mouad | La semaine prochaine, ma part risque d’arriver tard. | fin de G3, achat à trois | 52 |
| `whlG3AnnOther` | Mouad | La semaine prochaine, je te raconte mon achat groupé. | fin de G3, autre chemin | 53 |

## 13. G4 : Mouad est en retard

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `whlG4Say` | Mouad | Désolé, je n’ai pas encore ma part. Jeudi, sûrement. | début de G4, achat à trois | 52 |
| `whlG4SayOther` | Mouad | Mon voisin a tardé. Tout le monde a attendu. | début de G4, autre chemin | 44 |
| `whlG4Title` | écran | La part de Mouad | décision, titre | 16 |
| `whlG4LendOpt` | écran | Avancer sa part | choix 1 | 15 |
| `whlG4LendCost` | écran | {x} DH sortent, Mouad rend jeudi | coût | 32 |
| `whlG4WaitOpt` | écran | Attendre | choix 2 | 8 |
| `whlG4WaitCost` | écran | Commande en retard, stock qui baisse | coût | 36 |
| `whlG4AloneOpt` | écran | Commander seul | choix 3 | 14 |
| `whlG4AloneCost` | écran | Petite quantité, prix fort | coût | 26 |
| `whlG4Plan` | écran | Prévu : ventes entre {a} et {b} DH | prévu | 34 |
| `whlG4Back` | Mouad | Voilà tes {x} DH. Merci, voisin. | après le choix 1, remboursement | 32 |
| `whlG4Thanks` | Mouad | Pas de souci, on attend ensemble. | après le choix 2 | 33 |
| `whlG4Alone` | Mouad | D’accord. La prochaine, je serai à l’heure. | après le choix 3 | 43 |
| `whlG4Ann` | Hajj Larbi | La semaine prochaine, de la pluie, à ce qu’on dit. | fin de G4 | 50 |

## 14. G5 : la semaine de pluie

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `whlG5Scene` | écran | Semaine de pluie | bandeau | 16 |
| `whlG5Say` | client | Avec ce temps, je reste à la maison. | début de G5 | 36 |
| `whlG5Grow` | Yassine | Tu vends moins : le même stock dure plus longtemps. | à la suite | 51 |
| `whlG5Stock` | écran | Le stock gonfle : {n} semaines de ventes | alerte, avec un symbole | 40 |
| `whlG5Title` | écran | Sous la pluie | décision, titre | 13 |
| `whlG5CutOpt` | écran | Commander moins | choix 1 | 15 |
| `whlG5CutCost` | écran | Moins de stock, prix un peu plus fort | coût | 37 |
| `whlG5SameOpt` | écran | Garder la commande | choix 2 | 18 |
| `whlG5SameCost` | écran | Le stock monte, gare aux dates | coût | 30 |
| `whlG5Plan` | écran | Prévu : stock entre {a} et {b} DH | prévu | 33 |
| `whlG5Ann` | grossiste | La semaine prochaine, j’ai une offre pour payer. | fin de G5 | 48 |

## 15. G6 : payer à trente jours

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `whlG6Say` | grossiste | Prenez aujourd’hui, payez dans trente jours. | début de G6 | 44 |
| `whlG6Word` | Yassine | Payer à trente jours : tu reçois maintenant, tu paies dans un mois. | à la suite | 67 |
| `whlG6Free` | grossiste | Sans frais. Le prix reste le même. | à la suite | 34 |
| `whlG6Warn` | Yassine | L’argent reste en caisse, mais tu le dois. | avant le choix | 42 |
| `whlG6Title` | écran | Payer quand ? | décision, titre | 13 |
| `whlG6LaterOpt` | écran | Payer plus tard | choix 1 | 15 |
| `whlG6LaterCost` | écran | Dans 30 jours : {x} DH, semaine {sem} | coût | 37 |
| `whlG6NowOpt` | écran | Payer maintenant | choix 2 | 16 |
| `whlG6NowCost` | écran | {x} DH sortent aujourd’hui | coût | 26 |
| `whlG6Plan` | écran | Prévu : caisse entre {a} et {b} DH | prévu | 34 |
| `whlG6LaterSay` | grossiste | C’est noté. {x} DH en semaine {sem}. | après le choix 1 | 36 |
| `whlG6NowSay` | grossiste | Merci. Tout est réglé. | après le choix 2 | 22 |
| `whlG6Owed` | écran | Dû au grossiste : {du} DH, semaine {sem} | sous la caisse | 40 |
| `whlG6Paid` | écran | Grossiste payé : − {x} DH, sans frais | compte, semaine dite | 37 |
| `whlG6AnnLock` | Mouad | Le cadenas du dépôt ne tient plus. Fais attention. | fin de G6, dépôt loué | 50 |
| `whlG6AnnLockCafe` | Mouad | La porte de ta réserve ferme mal. Fais attention. | fin de G6, réserve du café 1 | 49 |
| `whlG6AnnSeller` | grossiste | La semaine prochaine, je déplace mes sacs. Ça peut casser. | fin de G6, chez le grossiste | 58 |

## 16. G7 : vol ou casse

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `whlG7Title` | écran | Le cadenas | décision, titre, dépôt ou réserve | 10 |
| `whlG7Ask` | Yassine | Le cadenas est faible depuis une semaine. On change ? | avant le choix | 53 |
| `whlG7ChangeOpt` | écran | Changer le cadenas | choix 1 | 18 |
| `whlG7ChangeCost` | écran | {x} DH, le stock est protégé | coût | 28 |
| `whlG7KeepOpt` | écran | Laisser ainsi | choix 2 | 13 |
| `whlG7KeepCost` | écran | Rien à payer, risque de perte | coût | 29 |
| `whlG7Plan` | écran | Prévu : perte entre {a} et {b} DH | prévu | 33 |
| `whlG7Theft` | écran | Il manque des sacs : {perte} DH perdus | constat, vol | 38 |
| `whlG7Break` | écran | Des cartons abîmés : {perte} DH perdus | constat, casse | 38 |
| `whlG7Safe` | écran | Rien ne manque au dépôt | constat, rien | 23 |
| `whlG7Comfort` | Khalti Fatima | Ça arrive. Compte ce qui reste, puis continue. | après une perte | 46 |
| `whlG7Ann` | Yassine | La semaine prochaine, on fait le bilan. | fin de G7 | 39 |
| `whlG8Scene` | Yassine | Huit semaines. Posons la tasse, le stock et les pertes. | début de G8 | 55 |

## 17. Bilans de semaine

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `whlSumTitle` | écran | Ta semaine | titre | 10 |
| `whlSumCup` | écran | Une tasse : {apres} DH | ligne 1 | 22 |
| `whlSumCupDown` | écran | {x} DH de moins qu’au début | sous la ligne 1 | 27 |
| `whlSumCupUp` | écran | {x} DH de plus qu’au début | sous la ligne 1, hausse | 26 |
| `whlSumStock` | écran | Dans le stock : {stock} DH | ligne 2 | 26 |
| `whlSumWeeks` | écran | Soit {n} semaines de ventes | sous la ligne 2 | 27 |
| `whlSumLoss` | écran | Jeté : {perte} DH | ligne 3 | 17 |
| `whlSumCash` | écran | En caisse : {caisse} DH | ligne 4 | 23 |
| `whlAccBuy` | écran | − Achats au grossiste | compte | 21 |
| `whlAccDepot` | écran | − Loyer du dépôt | compte | 16 |
| `whlAccLoss` | écran | Perdu ou jeté | compte, hors caisse | 13 |
| `whlAccLossHelp` | Yassine | Ce stock est déjà payé. Jeté, il ne revient pas. | première perte | 48 |
| `whlSumRange` | écran | Prévu : {a} à {b} DH. Constaté : {x} DH. | sous chaque ligne prévue | 40 |
| `whlSumGoalCup` | écran | Tasse : but atteint | suivi, avec un symbole | 19 |
| `whlSumGoalCupNot` | écran | Tasse : encore {x} DH à gagner | suivi, avec un symbole | 30 |
| `whlSumGoalStock` | écran | Stock : sous 3 semaines | suivi, avec un symbole | 23 |
| `whlSumGoalStockNot` | écran | Stock : plus de 3 semaines | suivi, avec un autre symbole | 26 |
| `whlSumGoalLoss` | écran | Pertes : sous 200 DH | suivi, avec un symbole | 20 |
| `whlSumGoalLossNot` | écran | Pertes : plus de 200 DH | suivi, avec un autre symbole | 23 |
| `whlSumGood` | Yassine | Moins cher, peu de stock, peu de pertes. Bien joué. | verdict, bon | 51 |
| `whlSumSleep` | Yassine | Le prix est bon, mais beaucoup d’argent dort. | verdict, stock haut | 45 |
| `whlSumDear` | Yassine | Rien ne dort, mais ta tasse reste chère. | verdict, prix haut | 40 |
| `whlSumWaste` | Yassine | Tu as trop jeté. Commande plus petit. | verdict, pertes | 37 |

## 18. Écran de fin

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `whlEndTitle` | écran | Ton stock | titre | 9 |
| `whlEndWeeks` | écran | Sur huit semaines | sous le titre | 17 |
| `whlEndBefore` | écran | Une tasse, avant : {avant} DH | ligne 1 | 29 |
| `whlEndAfter` | écran | Une tasse, après : {apres} DH | ligne 2 | 29 |
| `whlEndSleep` | écran | En moyenne, {stock} DH dormaient | ligne 3 | 32 |
| `whlEndSleepWord` | Yassine | En moyenne : une semaine ordinaire, sur les huit. | sous la ligne 3 | 49 |
| `whlEndLoss` | écran | Jeté ou perdu : {perte} DH | ligne 4 | 26 |
| `whlEndOwed` | écran | Encore dû au grossiste : {du} DH | si paiement non échu | 32 |
| `whlEndLesson` | Yassine | Le bon prix, c’est celui du sac que tu vends. | phrase de fin | 45 |
| `whlEndGood` | Yassine | But atteint : ta tasse coûte moins, sans gâchis. | but atteint | 48 |
| `whlEndMissCup` | Yassine | Rien n’a débordé, mais la tasse reste chère. | but manqué, prix | 44 |
| `whlEndMissStock` | Yassine | Bon prix, mais le stock a dépassé 3 semaines. | but manqué, stock | 45 |
| `whlEndMissLoss` | Yassine | Bon prix, mais une semaine a trop jeté. | but manqué, pertes | 39 |
| `whlEndMissBoth` | Yassine | Tu vois où ça coince. Un autre chemin peut aider. | plusieurs buts manqués | 49 |
| `whlEndMouad` | Mouad | Tu achètes comme un pro, voisin. | fin, but atteint | 32 |
| `whlEndMouadNot` | Mouad | La prochaine fois, on calcule ensemble. | fin, but manqué | 39 |
| `whlEndFatima` | Khalti Fatima | Viens manger. Les sacs attendront. | fin | 34 |
| `whlEndBtn` | écran | Voir la suite | bouton | 13 |
| `whlNextTitle` | écran | La suite arrive | dernier écran | 15 |
| `whlNextText` | écran | Bientôt : d’autres ouvrent sous ton nom | sous le titre | 39 |
| `whlNextBtn` | écran | Continuer à jouer | bouton | 17 |

## 19. Erreurs et cas limites

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `whlErrBoth` | écran | Fais tes deux choix pour continuer. | choix manquant | 35 |
| `whlErrCash` | écran | La caisse ne peut pas payer {x} DH. | choix grisé | 35 |
| `whlErrRoom` | écran | Pas assez de place. Choisis un autre endroit. | choix 1 grisé | 45 |
| `whlErrEmpty` | écran | Plus de {produit} en stock. | pendant la semaine, avec un symbole | 27 |
| `whlErrEmptySay` | responsable | Il n’y a plus de {produit}. Je sers quoi ? | rupture, avec responsable | 42 |
| `whlErrEmptyNone` | client | Plus de café au lait ? Dommage. | rupture, sans responsable | 31 |
| `whlErrEmptyWord` | Yassine | Une rupture : il ne reste plus rien à vendre. | première rupture | 45 |
| `whlErrEmptyRetail` | écran | Racheté au détail : {x} DH | compte, dépannage | 26 |
| `whlErrNoOrder` | Yassine | Rien commandé. Vérifie qu’il en reste assez. | aucune commande, stock bas | 44 |
| `whlErrBig` | Yassine | Cette commande dépasse 3 semaines de ventes. | avant de valider | 44 |
| `whlErrMilk` | Yassine | Il risque de rester du lait après sa date. | avant de valider | 42 |
| `whlErrGroupLate` | écran | L’achat à trois arrive en retard. | bandeau | 33 |
| `whlErrDueCash` | grossiste | Il manque {x} DH pour me payer. | trente jours, caisse insuffisante | 31 |
| `whlErrDueWait` | grossiste | Payez-moi la semaine prochaine. Sans frais. | à la suite | 43 |
| `whlErrBennis` | M. Bennis | Il manque {x} DH pour votre échéance. | crédit en cours | 37 |
| `whlErrBennisStock` | M. Bennis | Votre stock ne paie pas la banque. La caisse, oui. | à la suite | 50 |
| `whlErrHelp` | Khalti Fatima | Je te prête {x} DH. Sans frais, sans intérêt. | aide de famille | 45 |
| `whlErrHelpBack` | Khalti Fatima | Tu me rends quand tu peux. | à la suite | 26 |
| `whlErrHelpOwed` | Khalti Fatima | Tu me dois encore. Cette fois, je donne {x} DH. | aide partielle | 47 |
| `whlErrHelpNo` | Khalti Fatima | Je ne peux pas plus. Vends d’abord ton stock. | plus d’aide | 45 |
| `whlErrSave` | écran | Partie non enregistrée sur ce téléphone. | stockage indisponible | 40 |

## 20. Variantes et reprise d’une sauvegarde de fin d’histoire 10

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `whlBackTitle` | écran | Avant de reprendre | titre | 18 |
| `whlBackOne` | Yassine | Ta recette est posée. Voyons le prix des sacs. | résumé 1 | 46 |
| `whlBackKeep` | écran | Ta caisse et ta carte sont là. | résumé 2 | 30 |
| `whlBackNews` | Mouad | Je connais un grossiste à Derb Omar. | résumé 3 | 36 |
| `whlBackBtn` | écran | Voir la suite | bouton | 13 |
| `whlVarTwoCafes` | Yassine | Un seul stock pour tes deux cafés. | ouverture, deux cafés | 34 |
| `whlVarTwoStore` | écran | Au café 1, pour les deux cafés | choix 1, sous-ligne, deux cafés | 30 |
| `whlVarNom` | {nom} | Je compte les sacs chaque lundi, si vous voulez. | ouverture, avec employé | 48 |
| `whlVarAlone` | Yassine | Sans aide, tu comptes les sacs toi-même. | ouverture, sans employé | 40 |

## Doutes (à faire relire par un Casablancais)

Mots de langue locale ou références locales :

- « Derb Omar » : le bon endroit pour le gros (question 17 du cahier) ?
- « Grossiste » : le mot dit à Casa, ou dit-on autrement ?
- « Au détail », « au sac » : naturels à l’oral ?
- « Dépôt » (petite pièce louée) : compris, ou dit-on « le magasin » ?
- « Lait en carton » chez un café de quartier : ou plutôt en sachets, livré chaque matin ?
- « Voisin » (Mouad qui t’appelle « voisin ») : ton juste ?
- « Il tourne » (le lait), « gare aux dates », « gâchis », « ça coince » : naturels ?
- « Payer à trente jours » : se fait-il pour un petit café (question 18), ou dit-on « le carnet » ?
- « Imane », « Hamza », « Si Driss », « Khalti », « Hajj Larbi » : déjà validés ou en usage dans les lots précédents.

## À trancher (le cahier ne le dit pas)

- **Trente jours** : offerts en G6, l’échéance tombe vers G10, après la fin. Le test « retiré à la bonne semaine » demande une offre en G4 au plus tard, ou un délai raccourci. `whlEndOwed` couvre le cas sinon.
- **0,40 DH** : moyenne des huit semaines, ou coût de la dernière ? La hausse du grain en G3 peut rendre le but impossible.
- **3 semaines de ventes** : ventes passées ou prévues ? La pluie (G5) peut faire dépasser sans nouvel achat.
- **Gros du mois** : un achat pour 4 semaines dépasse les 3 semaines du but. Est-ce voulu ?
- **Choix des événements** (lait G2, retard G4, pluie G5, cadenas G7) : proposés ici, absents du cahier.
- **Vol ou casse** : le cahier dit « cadenas faible ». Que devient l’annonce si le stock est chez le grossiste (`whlG6AnnSeller`) ?
- **Durées de garde et contenances** : aucun chiffre dans le cahier.
- **Essai à blanc** : « Annuler » finit-il le chapitre, ou renvoie-t-il aux chemins ?
- **Chemins** : choix unique pour les 8 semaines, ou modifiable chaque semaine ?

## Compte

**282 textes, 1648 mots.**
