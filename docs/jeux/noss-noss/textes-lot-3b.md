# Noss-Noss : textes du lot 3, séance 3b « Imane »

**État : proposition, à relire par le propriétaire.** 310 textes. Sources : `lot-3.md` (séance 3b détaillée), `textes-lot-3a.md`, `textes-lot-2b.md`, `histoire.md`.

Mêmes conventions qu’en 3a : « écran » = texte d’interface, « client » = client sans nom ; `{x}`, `{y}`, `{a}` à `{e}`, `{s}` (salaire) = valeurs calculées ; « car. » = caractères, variables non remplacées ; `H` / `F` = héros / héroïne. Nouveau : `{nom}` = Imane, Hamza ou Si Driss (les phrases avec `{nom}` n’ont aucun accord).
Longueurs : libellé de bouton 22, lignes de bouton 38 (vérifiées avec « 9 999 » et « Si Driss »), titres 28, autres textes 110 au plus.

## 1. Ouverture et fin du chapitre

Les six lignes du compte reprennent `shopAccSales`, `shopAccGoods`, `shopAccPlace`, `empAccPay`, `shopAccOther`, `shopAccLeft` / `shopAccShort`.

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `empOpenTitle` | écran | Travailler à deux | ouverture, titre | 17 |
| `empOpenProblem` | écran | Tu sers, tu encaisses, tu nettoies. La file s’en va. | ouverture, problème | 52 |
| `empOpenGoal` | écran | But : 4 semaines de suite à plus de {x} DH pour toi, salaire payé. | ouverture, but chiffré | 66 |
| `empOpenBaseH` | Yassine | {x} DH, c’est ce qui te restait seul, en moyenne sur tes 4 dernières semaines normales. | sous le but, héros | 87 |
| `empOpenBaseF` | Yassine | {x} DH, c’est ce qui te restait seule, en moyenne sur tes 4 dernières semaines normales. | sous le but, héroïne | 88 |
| `empOpenTime` | Yassine | On se donne 10 semaines. Ensuite ton café continue, et on regarde ce qui a manqué. | à la suite | 82 |
| `empOpenBtn` | écran | Faire le calcul | ouverture, bouton | 15 |
| `empGoalCount` | écran | Semaines réussies de suite : {x} sur 4 | chaque bilan | 38 |
| `empGoalUp` | écran | Au-dessus de {x} DH : la semaine compte. | bilan, semaine au-dessus ({x} = le seuil) | 40 |
| `empGoalDown` | écran | Pas au-dessus de {x} DH : retour à zéro. | bilan, semaine en dessous | 40 |
| `empGoalDone` | Yassine | Quatre semaines de suite. À deux, ton café gagne plus qu’avant. | bilan, but atteint | 63 |
| `empEndTitle` | écran | Seul et à deux | écran de fin, titre, héros | 14 |
| `empEndTitleF` | écran | Seule et à deux | écran de fin, titre, héroïne | 15 |
| `empEndColAloneH` | écran | Seul | colonne 1, héros | 4 |
| `empEndColAloneF` | écran | Seule | colonne 1, héroïne | 5 |
| `empEndColTwo` | écran | À deux | colonne 2 | 6 |
| `empEndColNote` | écran | Une semaine en moyenne, ligne par ligne. | sous le tableau | 40 |
| `empEndLesson` | écran | Un salaire coûte toutes les semaines. Il rapporte seulement s’il fait entrer plus de clients qu’il ne coûte. | fin, leçon | 108 |
| `empEndWon` | Yassine | But atteint. Les clients servis en plus ont payé le salaire, et il te reste davantage. | fin, but atteint | 86 |
| `empEndLost` | Yassine | But pas encore atteint. Ton café tient, et tu sais quelle ligne regarder. | fin, pas atteint | 73 |
| `empEndWhyQueue` | Yassine | Ce qui a manqué : la file. Trop de gens repartaient encore. | fin, pas atteint, clients perdus | 59 |
| `empEndWhyPay` | Yassine | Ce qui a manqué : des clients. Ceux en plus ne payaient pas le salaire. | fin, pas atteint, salaire non remboursé | 71 |
| `empEndWhyRow` | Yassine | Ce qui a manqué : la régularité. Il fallait 4 bonnes semaines de suite. | fin, pas atteint, semaines irrégulières | 71 |
| `empEndNoneH` | Yassine | Tu as continué seul. Pas de salaire à payer, mais la file est restée. | fin, personne embauché, héros | 69 |
| `empEndNoneF` | Yassine | Tu as continué seule. Pas de salaire à payer, mais la file est restée. | fin, personne embauché, héroïne | 70 |
| `empEndNoneGoal` | Yassine | Sans aide, le but n’était pas possible. Ton café reste ouvert. | fin, personne embauché, à la suite | 62 |
| `empEndBtn` | écran | Voir la suite | fin, bouton | 13 |
| `empNextTitle` | écran | La suite arrive | dernier écran | 15 |
| `empNextText` | écran | Bientôt : la chaîne en face | sous le titre | 27 |
| `empNextBtn` | écran | Continuer à jouer | bouton | 17 |

## 2. Le calcul de Yassine

Une ligne par écran ou par message. Variables : `{a}` à `{e}`, chacune décrite dans « quand ».

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `empCalcTitle` | écran | Avant d’embaucher | titre | 17 |
| `empCalcMaxH` | Yassine | Seul, tu sers au plus {a} clients par jour. | ligne 1, héros ({a} = maximum par jour) | 43 |
| `empCalcMaxF` | Yassine | Seule, tu sers au plus {a} clients par jour. | ligne 1, héroïne | 44 |
| `empCalcLost` | Yassine | La semaine dernière, environ {b} clients par jour sont repartis sans attendre. | ligne 2 ({b} = perdus par jour) | 78 |
| `empCalcCost` | Yassine | Un salaire, c’est une charge fixe de plus : {c} DH par semaine, que tu vendes ou non. | ligne 3 ({c} = salaire) | 85 |
| `empCalcBefore` | Yassine | Sans salaire, ton loyer était payé à partir de {d} clients par semaine. | ligne 4 ({d} = seuil avant) | 71 |
| `empCalcAfter` | Yassine | Avec ce salaire, il en faut {e}. | ligne 5 ({e} = seuil après) | 32 |
| `empCalcNeed` | Yassine | Pour que ça vaille le coup, il faut servir au moins {a} clients de plus par semaine. | ligne 6 ({a} = seuil après moins avant) | 84 |
| `empCalcHave` | Yassine | Tu en perds environ {x} par semaine. Ces clients-là, quelqu’un peut les servir. | ligne 7 ({x} = perdus par semaine), si {x} ≥ {a} | 79 |
| `empCalcHaveLow` | Yassine | Tu en perds environ {x} par semaine. C’est juste. Choisis bien, et regarde chaque bilan. | ligne 7, sinon | 88 |
| `empCalcHalf` | Yassine | La première semaine est un essai : le salaire est à moitié. | sous le calcul | 59 |
| `empCalcFree` | Yassine | Après l’essai, tu gardes ou tu arrêtes. Arrêter ne coûte rien. | à la suite | 62 |
| `empCalcBtn` | écran | Voir les candidats | bouton | 18 |

## 3. Les trois candidats

Le montant du salaire vient du cahier : Imane 800, Hamza 650, Si Driss 1 000 (`{s}`).

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `empListTitle` | écran | Qui prendre à l’essai ? | titre | 23 |
| `empListNote` | Yassine | Chacun a une force et un défaut. Lis les deux avant de choisir. | sous le titre | 63 |
| `empImaneName` | écran | Imane | fiche Imane, nom | 5 |
| `empImaneSay` | Imane | Je suis lente au début, chef. Je préfère te le dire. Après, j’apprends vite. | fiche Imane, présentation | 76 |
| `empImanePay` | écran | {s} DH par semaine | fiche Imane, salaire | 18 |
| `empImaneGain` | écran | Sert 40 % de clients en plus | fiche Imane, ce qu’elle change | 28 |
| `empImaneGrow` | écran | Puis +5 % par semaine, 4 semaines | fiche Imane, à la suite | 33 |
| `empImaneFlaw` | écran | Lente la première semaine | fiche Imane, défaut | 25 |
| `empHamzaName` | écran | Hamza | fiche Hamza, nom | 5 |
| `empHamzaSay` | Hamza | Je vais vite, chef. Le matin, des fois j’arrive en retard. Je le dis avant. | fiche Hamza, présentation | 75 |
| `empHamzaPay` | écran | {s} DH par semaine | fiche Hamza, salaire | 18 |
| `empHamzaGain` | écran | Sert 60 % de clients en plus | fiche Hamza, ce qu’il change | 28 |
| `empHamzaNow` | écran | Dès la première semaine | fiche Hamza, à la suite | 23 |
| `empHamzaFlaw` | écran | En retard 1 matin sur 4 : sans lui | fiche Hamza, défaut | 34 |
| `empDrissName` | écran | Si Driss | fiche Si Driss, nom | 8 |
| `empDrissSay` | Si Driss | J’ai longtemps servi en salle, chef. Les gens reviennent. Le comptoir, ce n’est pas pour moi. | fiche Si Driss, présentation | 93 |
| `empDrissPay` | écran | {s} DH par semaine | fiche Si Driss, salaire | 18 |
| `empDrissGain` | écran | Sert 30 % de clients en plus | fiche Si Driss, ce qu’il change | 28 |
| `empDrissRegular` | écran | Ramène 1 habitué de plus par semaine | fiche Si Driss, à la suite | 36 |
| `empDrissFlaw` | écran | En salle seulement | fiche Si Driss, défaut | 18 |
| `empBtnTry` | écran | Prendre à l’essai | bouton de chaque fiche | 17 |
| `empTryCost` | écran | 1re semaine : {x} DH | sous « Prendre à l’essai » | 20 |
| `empTryPlan` | écran | Prévu : {y} clients servis | sous « Prendre à l’essai » | 26 |
| `empBtnAloneH` | écran | Continuer seul | bouton sous les fiches, héros | 14 |
| `empBtnAloneF` | écran | Continuer seule | bouton sous les fiches, héroïne | 15 |
| `empAloneCost` | écran | Aucun salaire à payer | sous « Continuer » | 21 |
| `empAlonePlan` | écran | Prévu : la file reste | sous « Continuer » | 21 |
| `empAloneWarn` | Yassine | Sans aide, la file reste, et le but du chapitre n’est pas possible. C’est toi qui décides. | avant de confirmer | 90 |
| `empAloneOkH` | écran | Rester seul | confirmation, héros | 11 |
| `empAloneOkF` | écran | Rester seule | confirmation, héroïne | 12 |
| `empAloneBack` | écran | Revoir les candidats | confirmation, retour | 20 |
| `empAloneWeek` | écran | {x} clients sont repartis : la file était longue. | bilan sans aide | 49 |
| `empAloneLater` | Yassine | Tu peux revoir les candidats après n’importe quel bilan. | après la confirmation | 56 |
| `empStartImane` | Imane | Bonjour chef. Montre-moi la machine, je note tout. | début de l’essai, Imane | 50 |
| `empStartHamza` | Hamza | Salut chef. Je commence par où ? Le comptoir ? J’y suis. | début de l’essai, Hamza | 56 |
| `empStartDriss` | Si Driss | Bonjour chef. Je regarde d’abord la salle. Ensuite, on sert. | début de l’essai, Si Driss | 60 |
| `empTrialWeek` | écran | Semaine d’essai : salaire à moitié. | bandeau de E1 | 35 |

## 4. Fin de la semaine d'essai

La séparation est toujours calme. Aucun gag, aucun son de défaite.

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `empKeepTitle` | écran | Fin de l’essai | titre | 14 |
| `empKeepSum` | Yassine | Avec {nom}, tu as servi {x} clients de plus. Le salaire entier sera de {s} DH par semaine. | avant le choix | 90 |
| `empKeepSlowImane` | Yassine | C’était sa première semaine. Imane sera plus rapide les quatre prochaines. | avant le choix, Imane | 74 |
| `empKeepLateHamza` | Yassine | Les matins en retard sont marqués sur les barres. Regarde-les avant de choisir. | avant le choix, Hamza | 79 |
| `empKeepRegDriss` | Yassine | Si Driss a déjà un habitué avec lui. Il en viendra un autre chaque semaine. | avant le choix, Si Driss | 75 |
| `empKeepAskImane` | Imane | Chef, j’ai été lente. Je sais où. Tu me gardes ? | Imane demande | 48 |
| `empKeepAskHamza` | Hamza | Alors chef, on continue ensemble ? Dis-moi franchement. | Hamza demande | 55 |
| `empKeepAskDriss` | Si Driss | C’est à toi de voir, chef. Compte d’abord, réponds après. | Si Driss demande | 57 |
| `empBtnKeep` | écran | Garder {nom} | bouton 1 | 12 |
| `empKeepCost` | écran | Salaire : {s} DH par semaine | sous « Garder » | 28 |
| `empKeepPlan` | écran | Prévu : {x} DH pour toi | sous « Garder » | 23 |
| `empBtnPart` | écran | Se séparer | bouton 2 | 10 |
| `empPartCost` | écran | Rien à payer | sous « Se séparer » | 12 |
| `empPartPlan` | écran | Prévu : tu peux en essayer un autre | sous « Se séparer » | 35 |
| `empKeptImane` | Imane | Merci chef. Demain je viens tôt, je veux revoir la machine. | gardée | 59 |
| `empKeptHamza` | Hamza | Merci chef. On va la faire avancer, cette file. | gardé | 47 |
| `empKeptDriss` | Si Driss | Avec plaisir, chef. Je connais déjà deux ou trois visages. | gardé | 58 |
| `empPartImane` | Imane | Je comprends, chef. Bonne continuation. | séparation, Imane | 39 |
| `empPartHamza` | Hamza | D’accord chef. Merci pour l’essai. Bonne continuation. | séparation, Hamza | 54 |
| `empPartDriss` | Si Driss | Je comprends, chef. Je vous souhaite une bonne continuation. | séparation, Si Driss | 60 |
| `empPartAfter` | Yassine | Essayer puis arrêter, c’est permis. Tu veux voir les autres ? | après la séparation | 61 |
| `empPartOther` | écran | Voir les candidats | bouton | 18 |

## 5. Les deux décisions de chaque semaine

Bouton = libellé, coût, prévu. Les verdicts servent de E1 à E10, après le bilan.

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `empPlaceTitle` | écran | Où travaille {nom} ? | décision 1, titre | 20 |
| `empCounter` | écran | Au comptoir | décision 1, libellé | 11 |
| `empCounterCost` | écran | Rien à payer en plus | même bouton, coût | 20 |
| `empCounterPlan` | écran | Prévu : {x} clients servis | même bouton, prévu | 26 |
| `empRoom` | écran | En salle | décision 1, libellé | 8 |
| `empRoomCost` | écran | Rien à payer en plus | même bouton, coût | 20 |
| `empRoomPlan` | écran | Prévu : {x} DH, les gens reviennent | même bouton, prévu | 35 |
| `empCounterNoDriss` | écran | Si Driss : en salle seulement | ligne sous « Au comptoir » grisé | 29 |
| `empHoursTitle` | écran | Quelles heures ? | décision 2, titre | 16 |
| `empEarly` | écran | Ouvrir 1 h plus tôt | décision 2, libellé | 19 |
| `empEarlyCost` | écran | Électricité : +{x} DH, fatigue | même bouton, coût | 30 |
| `empEarlyPlan` | écran | Prévu : {y} clients de plus | même bouton, prévu | 27 |
| `empLate` | écran | Fermer 1 h plus tard | décision 2, libellé | 20 |
| `empLateCost` | écran | Électricité : +{x} DH, fatigue | même bouton, coût | 30 |
| `empLatePlan` | écran | Prévu : {y} clients de plus | même bouton, prévu | 27 |
| `empSame` | écran | Mêmes heures | décision 2, libellé | 12 |
| `empSameCost` | écran | Rien à payer en plus | même bouton, coût | 20 |
| `empSamePlan` | écran | Prévu : {nom} souffle | même bouton, prévu | 21 |
| `empSumTitle` | écran | Ta semaine à deux | bilan, titre | 17 |
| `empCounterGood` | Yassine | Au comptoir, la file a avancé. Tu as servi plus de monde. | comptoir, bon | 57 |
| `empCounterBad` | Yassine | Au comptoir, il n’y avait pas de file. En salle, l’aide aurait mieux servi. | comptoir, mauvais | 75 |
| `empRoomGood` | Yassine | En salle, les gens sont restés et ont repris quelque chose. | salle, bon | 59 |
| `empRoomBad` | Yassine | En salle, les tables allaient bien, mais la file est repartie. | salle, mauvais | 62 |
| `empEarlyGood` | Yassine | L’heure du matin a rapporté plus que l’électricité. | plus tôt, bon | 51 |
| `empEarlyBad` | Yassine | Tôt le matin, peu de monde. L’heure a coûté plus qu’elle n’a rapporté. | plus tôt, mauvais | 70 |
| `empLateGood` | Yassine | L’heure du soir a rapporté plus que l’électricité. | plus tard, bon | 50 |
| `empLateBad` | Yassine | Tard le soir, la salle était presque vide. L’heure a coûté trop. | plus tard, mauvais | 64 |
| `empSameGood` | Yassine | Mêmes heures : rien à payer en plus, et peu de clients manqués. | mêmes heures, bon | 63 |
| `empSameBad` | Yassine | Mêmes heures, mais des gens ont trouvé la porte fermée. | mêmes heures, mauvais | 55 |

## 6. Semaine E2 : la matinée chargée

L’annonce tombe à la fin de E1, après le choix de garder. Les boutons et les verdicts sont communs aux trois locaux.

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `empE2AnnSoumaya` | Yassine | La semaine prochaine, gros arrivage à la joutia. Un matin, ta rue sera pleine. | annonce, Rue Soumaya | 78 |
| `empE2AnnPelvoux` | Yassine | La semaine prochaine, fête à l’école d’à côté. Un matin, parents et profs passeront. | annonce, Rue Pelvoux | 84 |
| `empE2AnnCalif` | Yassine | La semaine prochaine, un car de supporters s’arrête sur le boulevard un matin. | annonce, Boulevard de Californie | 78 |
| `empE2SouA` | client | Je viens de la joutia. Un café vite, mon frère garde mes affaires. | scène, Rue Soumaya, 1 | 66 |
| `empE2SouB` | client | On est cinq. Tu peux nous faire ça ensemble ? | scène, Rue Soumaya, 2 | 45 |
| `empE2PelA` | client | La sortie est dans dix minutes. Un café avant les enfants, s’il te plaît. | scène, Rue Pelvoux, 1 | 73 |
| `empE2PelB` | client | Deux noss-noss et une eau. Les petits attendent dehors. | scène, Rue Pelvoux, 2 | 55 |
| `empE2CalA` | client | Le car repart dans un quart d’heure. On est toute une rangée. | scène, Californie, 1 | 61 |
| `empE2CalB` | client | Des cafés à emporter, c’est possible ? On paie un par un. | scène, Californie, 2 | 57 |
| `empE2Ask` | Yassine | Ce matin-là, une personne tient la caisse, l’autre prépare. Qui fait quoi ? | avant les boutons | 75 |
| `empE2SayImane` | Imane | Chef, je sais rendre la monnaie vite. La machine, je la connais moins. | avis d’Imane | 70 |
| `empE2SayHamza` | Hamza | Je peux faire les deux, chef. Mais choisis maintenant, pas ce matin-là. | avis de Hamza | 71 |
| `empE2SayDriss` | Si Driss | La caisse pour un matin, d’accord. Le comptoir toute la semaine, non. | avis de Si Driss | 69 |
| `empE2Me` | écran | Je tiens la caisse | libellé 1 | 18 |
| `empE2MeCost` | écran | {nom} prépare les boissons | même bouton, coût | 26 |
| `empE2MePlan` | écran | Prévu : {x} clients servis | même bouton, prévu | 26 |
| `empE2Them` | écran | {nom} à la caisse | libellé 2 | 17 |
| `empE2ThemCost` | écran | Tu prépares les boissons | même bouton, coût | 24 |
| `empE2ThemPlan` | écran | Prévu : {y} clients servis | même bouton, prévu | 26 |
| `empE2MeGood` | Yassine | Tu as tenu la caisse et {nom} a préparé. La file a bien avancé. | toi à la caisse, bon | 63 |
| `empE2MeBad` | Yassine | Tu as tenu la caisse, et les boissons ont pris du retard. Des gens sont partis. | toi à la caisse, mauvais | 79 |
| `empE2ThemGood` | Yassine | {nom} à la caisse, toi à la machine : les boissons sont sorties vite. | employé à la caisse, bon | 69 |
| `empE2ThemBad` | Yassine | {nom} à la caisse : la monnaie a pris du temps, et la file a attendu. | employé à la caisse, mauvais | 69 |

## 7. Semaine E3 : l’idée

Une idée par candidat. Refuser ne fait pas baisser le moral. Essayer le fait monter.

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `empE3Ann` | Yassine | {nom} a une idée. Vous en parlez la semaine prochaine. | annonce, fin de E2 | 54 |
| `empE3Imane1` | Imane | Chef, on oublie des commandes quand il y a du monde. Je l’ai compté. | scène Imane, 1 | 68 |
| `empE3Imane2` | Imane | Une ardoise près de la machine. On écrit, on sert, on efface. | scène Imane, 2 | 61 |
| `empE3Hamza1` | Hamza | Chef, des gens passent pressés. Ils voient la file et continuent. | scène Hamza, 1 | 65 |
| `empE3Hamza2` | Hamza | Je vends à la fenêtre. Café à la main, ils ne rentrent même pas. | scène Hamza, 2 | 64 |
| `empE3Driss1` | Si Driss | Chef, certains viennent chaque matin. Ils trouvent leur table prise. | scène Si Driss, 1 | 68 |
| `empE3Driss2` | Si Driss | Gardons-leur une table le matin. Un habitué content en amène un autre. | scène Si Driss, 2 | 70 |
| `empE3Try` | écran | Essayer l’idée | libellé 1 | 14 |
| `empE3BoardCost` | écran | L’ardoise : {x} DH, une fois | coût, Imane | 28 |
| `empE3BoardPlan` | écran | Prévu : moins d’oublis, {y} DH | prévu, Imane | 30 |
| `empE3WindowCost` | écran | Gobelets en plus : {x} DH | coût, Hamza | 25 |
| `empE3WindowPlan` | écran | Prévu : {y} clients de plus | prévu, Hamza | 27 |
| `empE3TableCost` | écran | Une table gardée le matin | coût, Si Driss | 25 |
| `empE3TablePlan` | écran | Prévu : {y} habitués de plus | prévu, Si Driss | 28 |
| `empE3Skip` | écran | Pas maintenant | libellé 2 | 14 |
| `empE3SkipCost` | écran | Rien à payer | même bouton, coût | 12 |
| `empE3SkipPlan` | écran | Prévu : comme la semaine d’avant | même bouton, prévu | 32 |
| `empE3YesImane` | Imane | Merci chef. Je l’installe ce soir. | idée acceptée, Imane | 34 |
| `empE3YesHamza` | Hamza | Super. J’ouvre la fenêtre dès demain. | idée acceptée, Hamza | 37 |
| `empE3YesDriss` | Si Driss | Bien. Je sais déjà pour qui est la table. | idée acceptée, Si Driss | 41 |
| `empE3NoImane` | Imane | D’accord chef. Je garde les commandes en tête. | idée refusée, Imane | 46 |
| `empE3NoHamza` | Hamza | Pas de souci, chef. L’idée reste là. | idée refusée, Hamza | 36 |
| `empE3NoDriss` | Si Driss | Comme vous voulez, chef. On en reparlera. | idée refusée, Si Driss | 41 |
| `empE3BoardGood` | Yassine | L’ardoise marche : moins d’oublis, et moins de boissons refaites. | ardoise, bon | 65 |
| `empE3BoardBad` | Yassine | L’ardoise a peu servi cette semaine : il n’y avait pas assez de commandes à la fois. | ardoise, mauvais | 84 |
| `empE3WindowGood` | Yassine | La fenêtre marche : des passants ont acheté sans entrer. | fenêtre, bon | 56 |
| `empE3WindowBad` | Yassine | La fenêtre a peu vendu. Les gobelets ont coûté plus que les ventes en plus. | fenêtre, mauvais | 75 |
| `empE3TableGood` | Yassine | La table gardée plaît. Tes habitués sont revenus, et pas seuls. | table, bon | 63 |
| `empE3TableBad` | Yassine | La table est restée vide des heures, et des clients cherchaient une place. | table, mauvais | 74 |
| `empE3SkipGood` | Yassine | Tu as attendu. Cette semaine, l’idée n’aurait pas payé son coût. | refus, bon | 64 |
| `empE3SkipBad` | Yassine | Tu as attendu, et cette idée aurait aidé cette semaine. | refus, mauvais | 55 |

## 8. Semaine E4 : deux jours malade

L’annonce tombe une semaine avant, pour que la maladie ne soit jamais une surprise.

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `empE4Ann` | Khalti Fatima | Tu as mauvaise mine. La semaine prochaine, repose-toi deux jours, je te le dis. | annonce, fin de E3 | 79 |
| `empE4Ann2` | Yassine | Prépare ces deux jours : café fermé, ou {nom} avec la clé. | à la suite | 58 |
| `empE4Scene1` | Khalti Fatima | Reste au lit. Je t’apporte de la soupe. | début de E4 | 39 |
| `empE4KeyImane` | Imane | Chef, je peux tenir. J’irai moins vite sans toi. Je préfère te le dire. | scène Imane | 71 |
| `empE4KeyHamza` | Hamza | Repose-toi, chef. Je viens pour l’ouverture. Si j’ai du retard, je préviens. | scène Hamza | 76 |
| `empE4KeyDriss` | Si Driss | Soignez-vous, chef. La salle, je la connais. La file ira doucement. | scène Si Driss | 67 |
| `empE4Close` | écran | Fermer 2 jours | libellé 1 | 14 |
| `empE4CloseCost` | écran | Aucune vente, loyer à payer | même bouton, coût | 27 |
| `empE4ClosePlan` | écran | Prévu : {x} DH cette semaine | même bouton, prévu | 28 |
| `empE4Key` | écran | Confier la clé | libellé 2 | 14 |
| `empE4KeyCost` | écran | {nom} tient sans toi | même bouton, coût | 20 |
| `empE4KeyPlan` | écran | Prévu : {y} DH cette semaine | même bouton, prévu | 28 |
| `empE4CloseGood` | Yassine | Fermer était sage : ces deux jours n’auraient pas rapporté assez. | fermé, bon | 65 |
| `empE4CloseBad` | Yassine | Fermé, tu as payé le loyer sans rien vendre. Avec la clé, il te restait plus. | fermé, mauvais | 77 |
| `empE4KeyGood` | Yassine | {nom} a tenu le café. Les ventes de ces deux jours sont là. | clé, bon | 59 |
| `empE4KeyBad` | Yassine | {nom} a tenu, mais à sa vitesse il y a eu trop peu de ventes pour ce que ça a coûté. | clé, mauvais | 84 |
| `empE4BackImane` | Imane | Tout est noté, chef : les ventes, et le lait qui reste. | retour, si clé, Imane | 55 |
| `empE4BackHamza` | Hamza | Ça a tourné, chef. Je suis content que tu sois debout. | retour, si clé, Hamza | 54 |
| `empE4BackDriss` | Si Driss | Vos habitués ont demandé de vos nouvelles, chef. | retour, si clé, Si Driss | 48 |
| `empE4Alone` | écran | Malade : le café ferme 2 jours. | sans employé, annoncé par empE4AnnAlone | 31 |
| `empE4AnnAlone` | Khalti Fatima | Tu as mauvaise mine. La semaine prochaine, ferme deux jours et repose-toi. | annonce, sans employé | 74 |

## 9. Semaine E5 : l’offre de Hajj Larbi

`{x}` = 100 (cahier). Hajj Larbi reste un concurrent correct : il parle au joueur en face.

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `empE5Ann` | Mouad | Hajj Larbi cherche quelqu’un. Il a regardé travailler {nom}. | annonce, fin de E4 | 60 |
| `empE5Larbi1` | Hajj Larbi | Je ne fais rien en cachette. Je propose {x} DH de plus par semaine à {nom}. | scène, 1 | 75 |
| `empE5Larbi2` | Hajj Larbi | C’est {nom} qui décide avec toi. Tu as la semaine pour répondre. | scène, 2 | 64 |
| `empE5Imane` | Imane | Chef, je préfère rester. Mais {x} DH, pour moi, ça compte. | scène, Imane | 58 |
| `empE5Hamza` | Hamza | Je te le dis direct, chef : je reste si tu peux suivre. | scène, Hamza | 55 |
| `empE5Driss` | Si Driss | Je ne veux pas vous presser, chef. Faites vos comptes. | scène, Si Driss | 54 |
| `empE5Match` | écran | Payer {x} DH de plus | libellé 1 | 20 |
| `empE5MatchCost` | écran | Salaire : {s} DH par semaine | même bouton, coût | 28 |
| `empE5MatchPlan` | écran | Prévu : {y} DH pour toi | même bouton, prévu | 23 |
| `empE5Let` | écran | Laisser partir | libellé 2 | 14 |
| `empE5LetCost` | écran | Puis un nouvel essai, à moitié prix | même bouton, coût | 35 |
| `empE5LetPlan` | écran | Prévu : une semaine d’adaptation | même bouton, prévu | 32 |
| `empE5Stay` | Yassine | {nom} reste. Ton seuil monte un peu : regarde-le sur la barre. | après « Payer » | 62 |
| `empE5MatchGood` | Yassine | Garder {nom} valait ces {x} DH : les clients en plus les paient. | gardé, bon | 64 |
| `empE5MatchBad` | Yassine | {nom} reste, mais ce nouveau salaire mange ce que l’aide te rapporte. | gardé, mauvais | 69 |
| `empE5LetGood` | Yassine | Laisser partir a protégé ton compte. Le nouvel essai coûte moins. | parti, bon | 65 |
| `empE5LetBad` | Yassine | Sans {nom}, la file est revenue. Le temps de reprendre quelqu’un, tu as perdu. | parti, mauvais | 78 |
| `empE5ByeImane` | Imane | Je comprends, chef. J’ai appris ici. Bonne continuation. | départ, Imane | 56 |
| `empE5ByeHamza` | Hamza | Pas de souci, chef. Merci pour tout. Bonne continuation. | départ, Hamza | 56 |
| `empE5ByeDriss` | Si Driss | Je comprends, chef. Ce fut un plaisir. Bonne continuation. | départ, Si Driss | 58 |

## 10. Le moral

Jauge de 1 à 5 : un chiffre et des points, jamais la couleur seule. L’alerte tombe sous 2, une semaine avant tout départ.

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `empMoodTitle` | écran | {nom}, moral : {x} sur 5 | au-dessus de la jauge | 24 |
| `empMood5` | écran | En pleine forme | niveau 5 | 15 |
| `empMood4` | écran | Ça va bien | niveau 4 | 10 |
| `empMood3` | écran | Ça va | niveau 3 | 5 |
| `empMood2` | écran | La fatigue monte | niveau 2 | 16 |
| `empMood1` | écran | Pense à partir | niveau 1 | 14 |
| `empMoodRule` | Yassine | Des heures en plus deux semaines de suite, et le moral baisse. Une semaine normale l’aide. | première apparition de la jauge | 90 |
| `empMoodIdea` | Yassine | Essayer son idée, ça fait aussi monter le moral. | à la suite | 48 |
| `empMoodWarnBtn` | écran | Attention : le moral va baisser | sur le bouton d’heure en plus | 31 |
| `empMoodDownImane` | Imane | Chef, deux semaines longues. Je commence à fatiguer. | moral baisse, Imane | 52 |
| `empMoodDownHamza` | Hamza | Chef, je tiens, mais les longues journées pèsent. | moral baisse, Hamza | 49 |
| `empMoodDownDriss` | Si Driss | Chef, mes jambes sentent les longues journées. | moral baisse, Si Driss | 46 |
| `empLeaveImane` | Imane | Chef, je préfère te le dire : je cherche ailleurs. Il me reste une semaine à décider. | alerte, Imane | 85 |
| `empLeaveHamza` | Hamza | Chef, je suis à bout. Je cherche ailleurs. Cette semaine, ça peut encore changer. | alerte, Hamza | 81 |
| `empLeaveDriss` | Si Driss | Chef, je cherche ailleurs. Je vous préviens une semaine avant. | alerte, Si Driss | 62 |
| `empLeaveHow` | Yassine | Une semaine sans heure en plus, et {nom} peut rester. | sous l’alerte | 53 |
| `empUpImane` | Imane | Ça va mieux, chef. Je reste. | moral remonte après l’alerte, Imane | 28 |
| `empUpHamza` | Hamza | J’ai dormi, chef. Je reste, on continue. | moral remonte après l’alerte, Hamza | 40 |
| `empUpDriss` | Si Driss | Cette semaine était juste, chef. Je reste. | moral remonte après l’alerte, Si Driss | 42 |
| `empUpSmall` | écran | {nom} : le moral remonte. | moral monte, sans alerte avant | 25 |
| `empQuitImane` | Imane | Chef, je m’arrête là, comme je te l’avais dit. Bonne continuation. | départ, Imane | 66 |
| `empQuitHamza` | Hamza | Je m’arrête, chef. Merci pour le travail. Bonne continuation. | départ, Hamza | 61 |
| `empQuitDriss` | Si Driss | Je m’arrête ici, chef. Je vous souhaite une bonne continuation. | départ, Si Driss | 63 |
| `empQuitAfter` | Yassine | Tu peux prendre quelqu’un à l’essai, ou souffler une semaine. | après le départ | 61 |

## 11. Hamza en retard, les habitués de Si Driss, Imane qui apprend

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `empLateAnnOne` | Hamza | Chef, la semaine prochaine, un matin, j’aurai du retard. | annonce, avant la semaine (1 matin) | 56 |
| `empLateAnnTwo` | Hamza | Chef, la semaine prochaine, deux matins, j’aurai du retard. | annonce, avant la semaine (2 matins) | 59 |
| `empLateNoteH` | écran | Ces matins-là, tu sers seul. | sous l’annonce, héros | 28 |
| `empLateNoteF` | écran | Ces matins-là, tu sers seule. | sous l’annonce, héroïne | 29 |
| `empLateBar` | écran | Retard | repère sous la barre du jour, avec un symbole | 6 |
| `empLateGot` | écran | Retard de Hamza : {x} clients sont repartis. | bilan | 44 |
| `empLateGotNone` | écran | Retard de Hamza : personne n’est reparti. | bilan, sans client perdu | 41 |
| `empLateSorry` | Hamza | Désolé pour le retard, chef. Je prends la file. | matin concerné | 47 |
| `empRegNew` | Si Driss | Je vous présente un ancien client à moi. Il veut son café ici. | première fois | 62 |
| `empRegWeek` | écran | Un habitué de plus grâce à Si Driss. | chaque semaine | 36 |
| `empRegCount` | écran | Habitués venus avec Si Driss : {x} | bilan | 34 |
| `empRegClient` | client | Si Driss m’a dit qu’il travaillait ici. Alors me voilà. | de temps en temps | 55 |
| `empRegLeft` | écran | Si Driss est parti : ses habitués viendront moins. | après son départ | 50 |
| `empLearn1` | Imane | Chef, j’ai compris la machine. Je vais déjà un peu plus vite. | Imane, 2e semaine | 61 |
| `empLearn2` | Imane | Je connais les prix par cœur. La monnaie va plus vite. | Imane, 3e semaine | 54 |
| `empLearn3` | Imane | Je prépare les verres avant le monde. Ça change tout. | Imane, 4e semaine | 53 |
| `empLearn4` | Imane | Maintenant je sais qui prend quoi, chef. Je commence avant qu’on parle. | Imane, 5e semaine | 71 |
| `empLearnRow` | écran | Imane apprend : +5 % de clients servis | bilan, les 4 semaines | 38 |

## 12. La ligne « Salaire » et la caisse trop basse

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `empAccPay` | écran | − Salaire | compte, entre loyer et autres dépenses | 9 |
| `empAccPayHelp` | écran | Ce que tu paies à {nom}. Il tombe chaque semaine, même calme. | premier affichage | 61 |
| `empAccPayHalf` | écran | Essai : salaire à moitié, {x} DH | détail de la ligne, E1 | 32 |
| `empAccPayNone` | écran | Aucun salaire cette semaine | détail, sans employé | 27 |
| `empAccLeftHelp` | écran | Les ventes, moins les quatre lignes de dépenses. | remplace shopAccLeftHelp | 48 |
| `empBarNeed` | écran | Loyer et salaire payés à partir de {x} clients par semaine. | barre du seuil | 59 |
| `empBarPaid` | écran | Loyer et salaire payés. {x} DH pour toi. | seuil passé | 40 |
| `empCashWarn` | Yassine | Ta caisse risque de ne pas payer {nom} la semaine prochaine. Il manquerait {x} DH. | une semaine avant | 82 |
| `empCashWarn2` | Yassine | Cette semaine compte : si la caisse remonte, {nom} reste. | à la suite | 57 |
| `empCashSafe` | Yassine | C’est bon, la caisse peut payer le salaire. | le risque est passé | 43 |
| `empCashStop` | Yassine | La caisse ne peut pas payer une semaine de plus. {nom} s’arrête là. Tu ne dois rien. | départ | 84 |
| `empCashByeImane` | Imane | Je comprends, chef. Tu as fait ce que tu pouvais. Bonne continuation. | départ, Imane | 69 |
| `empCashByeHamza` | Hamza | Ça arrive, chef. Merci pour ces semaines. Bonne continuation. | départ, Hamza | 61 |
| `empCashByeDriss` | Si Driss | Je comprends, chef. Merci pour ces semaines. Bonne continuation. | départ, Si Driss | 64 |

## 13. E6 à E10 : les semaines calmes

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `empCalmAnn` | Yassine | Maintenant, cinq semaines calmes. C’est là que le but se joue. | annonce, fin de E5 | 62 |
| `empCalmWeek` | écran | Semaine calme : la place et les heures. | bandeau, E6 à E10 | 39 |
| `empE6Hour` | Yassine | Et toi, tu gagnes combien de l’heure ? | E6, après le bilan | 38 |
| `empE6Note` | Yassine | Pas la peine de répondre aujourd’hui. On en reparle bientôt. | à la suite | 60 |
| `empE6Btn` | écran | J’y penserai | bouton | 12 |

## 14. Répliques d’ambiance (E6 à E10)

Une par semaine, au hasard à graine, sans répétition. Chaque ligne n’est montrée que si elle est vraie dans la partie.

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `empTalkImane1` | Imane | Chef, la machine fait un bruit. Je préfère te le dire. | machine à entretenir | 54 |
| `empTalkImane2` | Imane | La file grossit tôt le matin. Après, ça se calme. | matin chargé | 49 |
| `empTalkImane3` | Imane | La table près de la porte reste vide. Il y a de la place pour plus de monde. | place libre en salle | 76 |
| `empTalkImane4` | Imane | Trois clients viennent chaque jour à la même heure. Je prépare avant. | habitués présents | 69 |
| `empTalkImane5` | Imane | Quand le lait est prêt avant le monde, personne n’attend. | file courte | 57 |
| `empTalkImane6` | Imane | Des gens restent longtemps avec un seul verre. La salle est vite pleine. | tables prises | 72 |
| `empTalkHamza1` | Hamza | Ça attendait jusqu’à la porte, chef. Un deuxième bras au comptoir aide. | file longue, employé en salle | 71 |
| `empTalkHamza2` | Hamza | Deux tables libres tout l’après-midi, chef. On a de la place. | salle calme | 61 |
| `empTalkHamza3` | Hamza | Le monsieur au noir sans sucre est revenu. Je ne demande plus. | habitués présents | 62 |
| `empTalkHamza4` | Hamza | La machine chauffe lentement, chef. Un entretien lui ferait du bien. | machine à entretenir | 68 |
| `empTalkHamza5` | Hamza | Beaucoup prennent et partent. Les gobelets descendent vite. | ventes à emporter | 59 |
| `empTalkHamza6` | Hamza | Tard, c’est calme. L’heure en plus, regarde si elle paie. | heure tardive peu fréquentée | 57 |
| `empTalkDriss1` | Si Driss | Un client qu’on salue par son nom revient, chef. | habitués présents | 48 |
| `empTalkDriss2` | Si Driss | La table du fond est la préférée. On se la dispute le matin. | tables prises | 60 |
| `empTalkDriss3` | Si Driss | Certains repartent quand aucune chaise n’est libre. | salle pleine | 51 |
| `empTalkDriss4` | Si Driss | La machine a un son différent, chef. Faites-la regarder avant la panne. | machine à entretenir | 71 |
| `empTalkDriss5` | Si Driss | La file fait hésiter les passants. Ceux qui sont pressés ne restent pas. | file longue | 72 |
| `empTalkDriss6` | Si Driss | Une salle propre et calme, les gens y reprennent un verre. | employé en salle | 58 |

## 15. Reprise d’une vieille sauvegarde

Partie arrêtée sur la fin du chapitre du Ramadan : ce résumé, puis `empOpen…`.

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `empBackTitle` | écran | Avant de reprendre | titre | 18 |
| `empBackOne` | Yassine | Le mois est passé. Ton café a repris ses heures de jour. | résumé 1 | 56 |
| `empBackTwo` | Yassine | La file revient, et deux mains ne suffisent plus. | résumé 2 | 49 |
| `empBackKeep` | écran | Ta caisse et ta carte sont là. | résumé 3 | 30 |
| `empBackBtn` | écran | Voir le chapitre | bouton | 16 |

## Formulations à faire relire par le propriétaire (Casablancais)

- **« Chef »** : adressé aussi à une héroïne. « Chef » ou « cheffe » ?
- **Tutoiement** : Imane et Hamza disent « tu », Si Driss dit « vous ». Juste pour un ancien serveur qui parle à son patron ?
- **Adresses** : « Si Driss », « mon frère garde mes affaires » (client de la rue Soumaya).
- **Lieux** : « gros arrivage à la joutia », « fête à l’école d’à côté » (rue Pelvoux), « un car de supporters s’arrête sur le boulevard » (Californie) : crédibles, sans cliché ?
- **Maison** : « je t’apporte de la soupe », « tu as mauvaise mine » (Khalti Fatima).
- **Café** : « à la fenêtre », « une ardoise des commandes », « le monsieur au noir sans sucre », « noss-noss ».
- **Hajj Larbi** : « je ne fais rien en cachette » : est-ce ainsi qu’on proposerait un poste à l’employé d’un voisin ?

## À trancher (le cahier ne le dit pas)

- **Perdus par jour** : le cahier dit « la semaine dernière, P » puis « P × 7 ». Écrit ici : `{b}` = perdus par jour (ligne 2), `{x}` = par semaine (ligne 7). Le code doit suivre.
- **Si Driss à la caisse (E2)** : accepté pour un matin, malgré « en salle seulement ».
- **Ligne « − Salaire »** : le signe est dans le texte. Le retirer si l’écran l’ajoute déjà.
- **Sans employé** : E2, E3 et E5 n’ont pas de scène ; E4 ferme le café (`empE4Alone`).
- **Moral** : refuser une idée ne le fait pas baisser.
- **Répliques d’ambiance** : la condition de la colonne « quand » doit être vraie avant d’afficher la ligne.

## Compte

**310 textes, 2619 mots.** Plus de 80 caractères (à vérifier à 320 px) : 19 textes.
