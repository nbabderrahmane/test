# Noss-Noss : textes de l’histoire 12 « La franchise »

**État : proposition, à relire par le propriétaire.** Sources : `histoires.md` (cahier de l’histoire 12), `textes-lot-4b.md`, `textes-lot-4a.md`, `validation-proprietaire.md`.

Conventions de 4a et 4b : « écran » = interface ; `{nom}` = Imane, Hamza ou Si Driss ; « car. » = caractères, variables non remplacées. `…Opt` = titre d’un choix, `…Cost` et `…Plan` = ses sous-lignes. M. Bennis vouvoie. « responsable » pour un salarié qui tient un café ; un franchisé n’est ni salarié ni responsable.

Personnages nouveaux : Anas (le cousin de Rabat, distinct de Yassine), Si Kamal (le commerçant), Nadia (l’ancienne employée).

## Variables

| variable | sens |
|---|---|
| `{enseigne}` | nom de la marque choisi à l’histoire 10 ; « Noss-Noss » par défaut (texte, pas un montant) |
| `{prenom}` | franchisé concerné : Anas, Si Kamal ou Nadia |
| `{ville}` | Rabat (Anas), Marrakech (Si Kamal) ou Tanger (Nadia) |
| `{banlieue}` | F9 : Salé ou Témara (Anas), Tamansourt (Si Kamal), Gzenaya (Nadia) |
| `{nom}` | ton employé : Imane, Hamza ou Si Driss |
| `{objectif}` | DH : redevances à atteindre par semaine (le `{x}` du cahier) |
| `{ouverture}` | DH : coût pour ouvrir toi-même |
| `{formation}` | DH : former un franchisé |
| `{entree}` | DH : droit d’entrée du contrat choisi |
| `{entreeHaute}`, `{entreeBasse}`, `{entreeFixe}` | DH : droit d’entrée des contrats 1, 2, 3 |
| `{partBasse}`, `{partHaute}`, `{part}` | DH de redevance sur 100 DH vendus |
| `{fixe}` | DH par semaine, contrat à somme fixe |
| `{loyer}`, `{porte}` | DH : loyer et sarout (pas-de-porte) du franchisé |
| `{a}`, `{b}`, `{c}`, `{d}` | bas et haut d’une fourchette (DH ou étoiles, selon la ligne) |
| `{ventes}`, `{redev}` | DH : ventes du franchisé, redevance |
| `{du}`, `{moitie}` | DH : redevance en retard, première moitié |
| `{trajet}`, `{aide}`, `{reprise}`, `{geste}` | DH : visite, aide, reprise de l’enseigne, geste au client |
| `{margeHaute}`, `{margeJuste}`, `{marge}` | DH par semaine gagnés sur les grains |
| `{frais}`, `{total}`, `{x}` | DH : autres montants |
| `{note}`, `{avant}`, `{apres}` | note en étoiles, une décimale (pas un montant) |
| `{n}` | nombre de cafés ou de semaines |

## 1. Annonces, deux semaines avant

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `frnAnn2` | Yassine | La semaine prochaine, un cousin va t’appeler. | fin de la semaine A−2 | 45 |
| `frnAnn2Why` | Yassine | Ton nom commence à circuler. C’est une valeur. | à la suite | 46 |
| `frnAnn1Anas` | Anas | Ton café marche fort. J’ai une idée pour Rabat. | fin de la semaine A−1 | 47 |
| `frnAnn1Yas` | Yassine | La semaine prochaine, on calcule avant de dire oui. | à la suite | 51 |
| `frnAnn1Word` | Yassine | On va parler de franchise. Je t’expliquerai. | à la suite | 44 |

## 2. Ouverture et but

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `frnOpenTitle` | écran | La franchise | titre | 12 |
| `frnOpenAnas` | Anas | Je veux ouvrir un {enseigne} à Rabat. Tu veux bien ? | premier message | 52 |
| `frnOpenProblem` | écran | Tu ne peux pas ouvrir et tenir tous les cafés. | problème | 46 |
| `frnOpenWord` | Yassine | Franchisé : quelqu’un qui ouvre à ton nom, avec son argent. | à la suite | 59 |
| `frnOpenFee` | Yassine | Redevance : ce qu’on te paie chaque semaine pour ton nom. | à la suite | 57 |
| `frnOpenEntry` | Yassine | Droit d’entrée : payé une seule fois, au début. | à la suite | 47 |
| `frnOpenRisk` | Yassine | Une mauvaise tasse chez lui abîme ton nom aussi. | à la suite | 48 |
| `frnOpenGoal` | écran | But : 3 franchisés ouverts en 12 semaines. | but chiffré | 42 |
| `frnOpenGoalFee` | écran | Au moins {objectif} DH de redevances par semaine. | but, suite | 49 |
| `frnOpenGoalNote` | écran | Et aucun café sous 3,5 étoiles. | but, suite, avec une étoile | 31 |
| `frnOpenBtn` | écran | Faire le calcul | bouton | 15 |

## 3. Le calcul de Yassine, deux colonnes

Colonne 1 = ouvrir toi-même, colonne 2 = franchiser. Chaque ligne a sa case `Own` et sa case `Frn`.

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `frnCalcTitle` | écran | Qui ouvre ? | titre | 11 |
| `frnCalcColOwn` | écran | Toi-même | colonne 1 | 8 |
| `frnCalcColFrn` | écran | Franchiser | colonne 2 | 10 |
| `frnCalcWord` | Yassine | Franchiser : quelqu’un d’autre ouvre à ton nom et te paie. | sous les titres | 58 |
| `frnCalcCashLabel` | écran | Tu sors au départ | ligne 1, libellé | 17 |
| `frnCalcCashOwn` | écran | {ouverture} DH | ligne 1, colonne 1 | 14 |
| `frnCalcCashFrn` | écran | {formation} DH | ligne 1, colonne 2 | 14 |
| `frnCalcInLabel` | écran | Tu reçois au départ | ligne 2, libellé | 19 |
| `frnCalcInOwn` | écran | 0 DH | ligne 2, colonne 1 | 4 |
| `frnCalcInFrn` | écran | {entree} DH | ligne 2, colonne 2 | 11 |
| `frnCalcWeekLabel` | écran | Prévu par semaine | ligne 3, libellé | 17 |
| `frnCalcWeekOwn` | écran | entre {a} et {b} DH | ligne 3, colonne 1 | 19 |
| `frnCalcWeekFrn` | écran | entre {c} et {d} DH | ligne 3, colonne 2 | 19 |
| `frnCalcBadLabel` | écran | Mauvaise semaine | ligne 4, libellé | 16 |
| `frnCalcBadOwn` | écran | Tu paies les charges | ligne 4, colonne 1 | 20 |
| `frnCalcBadFrn` | écran | Tu reçois moins | ligne 4, colonne 2 | 15 |
| `frnCalcRiskLabel` | écran | Tu risques | ligne 5, libellé | 10 |
| `frnCalcRiskOwn` | écran | Ton argent | ligne 5, colonne 1 | 10 |
| `frnCalcRiskFrn` | écran | Ton nom | ligne 5, colonne 2 | 7 |
| `frnCalcOwn` | Yassine | Seul : tu gagnes tout, mais tu paies tout. | sous la colonne 1 | 42 |
| `frnCalcFrn` | Yassine | Franchise : petite part, peu d’argent à sortir. | sous la colonne 2 | 47 |
| `frnCalcRule` | Yassine | Tu prêtes ton nom. Regarde bien à qui. | conclusion | 38 |
| `frnCalcBtn` | écran | Voir les candidats | bouton | 18 |

## 4. Les trois contrats

Titre de choix, coût d’entrée, redevance, prévision, limite.

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `frnDealTitle` | écran | Quel contrat ? | titre | 14 |
| `frnDealSay` | Yassine | Regarde la personne avant de choisir le contrat. | au-dessus des contrats | 48 |
| `frnDealHighOpt` | écran | Grosse entrée | contrat 1, titre | 13 |
| `frnDealHighEntry` | écran | Droit d’entrée : {entreeHaute} DH | contrat 1, ligne 1 | 33 |
| `frnDealHighFee` | écran | Redevance : {partBasse} DH sur 100 DH vendus | contrat 1, ligne 2 | 44 |
| `frnDealHighHelp` | Yassine | Beaucoup au début, peu ensuite. Il faut avoir de l’argent. | contrat 1, aide | 58 |
| `frnDealLowOpt` | écran | Petite entrée | contrat 2, titre | 13 |
| `frnDealLowEntry` | écran | Droit d’entrée : {entreeBasse} DH | contrat 2, ligne 1 | 33 |
| `frnDealLowFee` | écran | Redevance : {partHaute} DH sur 100 DH vendus | contrat 2, ligne 2 | 44 |
| `frnDealLowHelp` | Yassine | Peu au début. Ta part grandit avec ses ventes. | contrat 2, aide | 46 |
| `frnDealFlatOpt` | écran | Somme fixe | contrat 3, titre | 10 |
| `frnDealFlatEntry` | écran | Droit d’entrée : {entreeFixe} DH | contrat 3, ligne 1 | 32 |
| `frnDealFlatFee` | écran | Redevance : {fixe} DH par semaine | contrat 3, ligne 2 | 33 |
| `frnDealFlatHelp` | Yassine | Simple à compter. La même somme chaque semaine. | contrat 3, aide | 47 |
| `frnDealFlatUnfair` | Yassine | Mauvaise semaine, même somme. C’est injuste pour le franchisé. | contrat 3, à la suite | 62 |
| `frnDealPlan` | écran | Prévu : entre {a} et {b} DH par semaine | chaque contrat | 39 |
| `frnDealBtn` | écran | Essayer à blanc | bouton | 15 |

## 5. Fiches des trois candidats

Un à la fois. `{ville}` = ville proposée à ce candidat (Anas : Rabat, Si Kamal : Marrakech, Nadia : Tanger).

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `frnCandTitle` | écran | Le candidat | titre | 11 |
| `frnCandMoney` | écran | Argent | libellé de fiche | 6 |
| `frnCandCare` | écran | Sérieux | libellé de fiche | 7 |
| `frnCandHaste` | écran | Son rythme | libellé de fiche | 10 |
| `frnCandAnasName` | écran | Anas, ton cousin | fiche 1, nom | 16 |
| `frnCandAnasMoney` | écran | Peu d’argent | fiche 1 | 12 |
| `frnCandAnasCare` | écran | Suit la fiche recette | fiche 1 | 21 |
| `frnCandAnasHaste` | écran | Prend son temps | fiche 1 | 15 |
| `frnCandAnasSay` | Anas | Je n’ai pas grand-chose, mais je serai là tôt. | fiche 1, message | 46 |
| `frnCandKamalName` | écran | Si Kamal, commerçant | fiche 2, nom | 20 |
| `frnCandKamalMoney` | écran | Beaucoup d’argent | fiche 2 | 17 |
| `frnCandKamalCare` | écran | Aime faire à sa façon | fiche 2 | 21 |
| `frnCandKamalHaste` | écran | Très pressé | fiche 2 | 11 |
| `frnCandKamalSay` | Si Kamal | L’argent est prêt. On ouvre quand ? | fiche 2, message | 35 |
| `frnCandNadiaName` | écran | Nadia, ton ancienne | fiche 3, nom | 19 |
| `frnCandNadiaMoney` | écran | Un peu d’argent | fiche 3 | 15 |
| `frnCandNadiaCare` | écran | Formée à ton comptoir | fiche 3 | 21 |
| `frnCandNadiaHaste` | écran | Veut bien faire | fiche 3 | 15 |
| `frnCandNadiaSay` | Nadia | J’ai appris chez toi. Je voudrais mon café. | fiche 3, message | 43 |
| `frnCandYesOpt` | écran | Le choisir | bouton, candidat homme | 10 |
| `frnCandYesOptF` | écran | La choisir | bouton, Nadia | 10 |
| `frnCandNextOpt` | écran | Voir un autre | bouton | 13 |

## 6. Fiches des trois villes

Les clés gardent leur ancien nom : `Moh` = Rabat, `Bou` = Marrakech, `Dar` = Tanger.

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `frnCityTitle` | écran | La ville | titre | 8 |
| `frnCityMohOpt` | écran | Rabat | ville 1, titre | 5 |
| `frnCityMohSub` | écran | Bureaux et étudiants. Matins pressés, août calme. | ville 1, sous-ligne | 49 |
| `frnCityBouOpt` | écran | Marrakech | ville 2, titre | 9 |
| `frnCityBouSub` | écran | Habitants et touristes. L’été, on sort le soir. | ville 2, sous-ligne | 47 |
| `frnCityDarOpt` | écran | Tanger | ville 3, titre | 6 |
| `frnCityDarSub` | écran | Port et usines. L’été, les soirées sont longues. | ville 3, sous-ligne | 48 |
| `frnCityPlan` | écran | Prévu : ses ventes entre {a} et {b} DH | chaque ville, par semaine | 38 |
| `frnCityRent` | écran | Son loyer : {loyer} DH par semaine | chaque ville | 34 |
| `frnCitySarout` | écran | Son sarout (pas-de-porte) : {porte} DH | chaque ville | 38 |
| `frnCityWho` | Yassine | Loyer et sarout (pas-de-porte) : le franchisé les paie. | première fois | 55 |

## 7. Le mois pilote, à blanc

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `frnDryBanner` | écran | Mois pilote, à blanc | bandeau | 20 |
| `frnDryExplain` | Yassine | Quatre semaines d’essai chez {prenom}. Ta caisse ne bouge pas. | avant | 62 |
| `frnDryNotSigned` | Yassine | Rien n’est signé. Tu peux renoncer sans frais. | à la suite | 46 |
| `frnDrySales` | écran | Ses ventes : {ventes} DH | chaque semaine pilote | 24 |
| `frnDryPlan` | écran | Ta redevance prévue : entre {a} et {b} DH | prévision | 41 |
| `frnDrySeen` | écran | Constaté à blanc : {redev} DH | constat | 29 |
| `frnDryNote` | écran | Sa note : {note} étoiles | chaque semaine pilote, avec une étoile | 24 |
| `frnDryGood` | Yassine | Ventes correctes, note solide. Ce n’est pas une promesse. | pilote bon | 57 |
| `frnDryWeak` | Yassine | La note baisse. Forme avant de signer. | note sous 3,5 | 38 |
| `frnDryLow` | Yassine | La redevance reste petite. Essaie un autre contrat. | redevance basse | 51 |
| `frnDrySignOpt` | écran | Signer | bouton 1 | 6 |
| `frnDryBackOpt` | écran | Changer de contrat | bouton 2 | 18 |
| `frnDryQuitOpt` | écran | Renoncer | bouton 3 | 8 |
| `frnDrySigned` | {prenom} | C’est signé. Je fais honneur à ton nom. | après « Signer » | 39 |
| `frnDryEntry` | écran | Droit d’entrée reçu : {entree} DH | après « Signer » | 33 |
| `frnDryQuit` | {prenom} | D’accord. Sans rancune, on en reparlera. | après « Renoncer » | 40 |

## 8. Décisions par tour

Deux choix chaque semaine. La seconde ne s’affiche que s’il y a un franchisé faible.

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `frnTimeTitle` | écran | Ton temps | décision 1, titre | 9 |
| `frnTimeFirst` | Yassine | Une semaine, un seul endroit où mettre ton temps. | première fois | 49 |
| `frnTrainOpt` | écran | Former | choix 1 | 6 |
| `frnTrainCost` | écran | {formation} DH et ta semaine | coût | 28 |
| `frnTrainPlan` | écran | Prévu : sa note entre {a} et {b} étoiles | prévu | 40 |
| `frnCheckOpt` | écran | Contrôler | choix 2 | 9 |
| `frnCheckCost` | écran | {trajet} DH de trajet | coût | 21 |
| `frnCheckPlan` | écran | Tu vois sa tasse et sa vraie note | prévu | 33 |
| `frnSeekOpt` | écran | Chercher le suivant | choix 3 | 19 |
| `frnSeekCost` | écran | Les autres restent sans visite | coût | 30 |
| `frnSeekPlan` | écran | Prévu : un candidat la semaine prochaine | prévu | 40 |
| `frnTimeWho` | écran | Chez qui ? | choix du franchisé, après 1 ou 2 | 10 |
| `frnTrainSay` | {prenom} | Merci. Maintenant, je sais doser. | après « Former » | 33 |
| `frnCheckSay` | écran | Visite faite chez {prenom} : {note} étoiles. | après « Contrôler » | 44 |
| `frnSeekSay` | Mouad | La semaine prochaine, quelqu’un viendra te voir. | après « Chercher » | 48 |
| `frnNewSay` | Mouad | La personne annoncée est là. Regarde sa fiche. | semaine suivante | 46 |
| `frnWeakTitle` | écran | Un café faible | décision 2, titre | 14 |
| `frnWeakFirst` | Yassine | Sa note est sous 3,5. Elle pèse sur la tienne. | première fois | 46 |
| `frnHelpOpt` | écran | Aider | choix 1 | 5 |
| `frnHelpCost` | écran | {aide} DH de matériel et de conseils | coût | 36 |
| `frnHelpPlan` | écran | Prévu : note entre {a} et {b} étoiles | prévu | 37 |
| `frnWarnOpt` | écran | Avertir | choix 2 | 7 |
| `frnWarnCost` | écran | Aucun coût. Une semaine pour corriger. | coût | 38 |
| `frnWarnPlan` | écran | Prévu : il y a un effet, ou aucun | prévu | 33 |
| `frnTakeOpt` | écran | Reprendre l’enseigne | choix 3 | 20 |
| `frnTakeCost` | écran | Tu paies {reprise} DH | coût | 21 |
| `frnTakePlan` | écran | Ton nom est retiré. Sa redevance s’arrête. | prévu | 42 |
| `frnTakeWord` | Yassine | Reprendre l’enseigne : son café ne porte plus ton nom. | sous le choix 3 | 54 |
| `frnHelpSay` | {prenom} | Merci pour le coup de main. Je m’y mets. | après « Aider » | 40 |
| `frnWarnSay` | {prenom} | Compris. Je corrige cette semaine. | après « Avertir » | 34 |
| `frnTakeSay` | {prenom} | Je comprends. Je retire ton nom. | après « Reprendre » | 32 |

## 9. Semaines F1 à F12 : événements et choix

F2, F4, F5, F7, F9, F11 et F12 suivent le cahier. Chaque événement est annoncé à la fin de la semaine d’avant.

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `frnF1Scene` | écran | Premier café à ton nom, à {ville}. | début de F1 | 34 |
| `frnF1Say` | Khalti Fatima | Ton nom dans une autre ville ! Quelle fierté. | début de F1 | 45 |
| `frnF1Ann` | Yassine | La semaine prochaine, surveille les tasses. La recette peut changer. | fin de F1 | 68 |
| `frnF2Say` | client | Le noss-noss de {ville} a un drôle de goût. | début de F2 | 43 |
| `frnF2Scene` | Yassine | {prenom} a changé la recette pour gagner plus. | à la suite | 46 |
| `frnF2Title` | écran | La recette | décision, titre | 10 |
| `frnF2SheetOpt` | écran | Rappeler la fiche | choix 1 | 17 |
| `frnF2SheetCost` | écran | Aucun coût. {prenom} décide de suivre ou non. | coût | 45 |
| `frnF2SheetPlan` | écran | Prévu : note entre {a} et {b} étoiles | prévu | 37 |
| `frnF2ShowOpt` | écran | Aller montrer | choix 2 | 13 |
| `frnF2ShowCost` | écran | {trajet} DH de trajet et ta semaine | coût | 35 |
| `frnF2ShowPlan` | écran | Prévu : la bonne dose revient | prévu | 29 |
| `frnF2LetOpt` | écran | Laisser faire | choix 3 | 13 |
| `frnF2LetCost` | écran | Rien à payer aujourd’hui | coût | 24 |
| `frnF2LetPlan` | écran | Prévu : note en baisse, la tienne aussi | prévu | 39 |
| `frnF3Say` | {nom} | Des clients parlent déjà de {ville}, chef. | début de F3, avec employé | 42 |
| `frnF3Alone` | Mouad | Ton nom voyage. On m’en parle à l’épicerie. | début de F3, sans employé | 43 |
| `frnF3Ann` | Yassine | La semaine prochaine, une redevance risque d’arriver en retard. | fin de F3 | 63 |
| `frnF4Say` | {prenom} | Semaine dure. Je ne peux pas payer {du} DH maintenant. | début de F4 | 54 |
| `frnF4Title` | écran | La redevance tarde | décision, titre | 18 |
| `frnF4WaitOpt` | écran | Attendre | choix 1 | 8 |
| `frnF4WaitCost` | écran | {du} DH arrivent dans deux semaines | coût | 35 |
| `frnF4WaitPlan` | écran | Sans frais en plus pour {prenom} | prévu | 32 |
| `frnF4SplitOpt` | écran | Étaler | choix 2 | 6 |
| `frnF4SplitCost` | écran | {moitie} DH maintenant, le reste plus tard | coût | 42 |
| `frnF4SplitPlan` | écran | Sans frais en plus pour {prenom} | prévu | 32 |
| `frnF4DropOpt` | écran | Offrir la semaine | choix 3 | 17 |
| `frnF4DropCost` | écran | Tu perds {du} DH | coût | 16 |
| `frnF4DropPlan` | écran | {prenom} souffle. Ta caisse reçoit moins. | prévu | 41 |
| `frnF4Paid` | écran | Retard réglé : {du} DH reçus. | semaine du paiement | 29 |
| `frnF4Ann` | Yassine | La semaine prochaine, parlons des grains de café. | fin de F4 | 49 |
| `frnF5Say` | Yassine | Ta centrale peut leur vendre les grains. | début de F5 | 40 |
| `frnF5Word` | Yassine | La centrale : tes achats en gros, revendus à eux. | à la suite | 49 |
| `frnF5Title` | écran | Les grains | décision, titre | 10 |
| `frnF5HighOpt` | écran | Vendre avec marge | choix 1 | 17 |
| `frnF5HighCost` | écran | Tu gagnes {margeHaute} DH par semaine | coût | 37 |
| `frnF5HighPlan` | écran | Risque : colère s’ils trouvent moins cher | prévu | 41 |
| `frnF5FairOpt` | écran | Au prix juste | choix 2 | 13 |
| `frnF5FairCost` | écran | Tu gagnes {margeJuste} DH par semaine | coût | 37 |
| `frnF5FairPlan` | écran | Prévu : même goût partout | prévu | 25 |
| `frnF5FreeOpt` | écran | Les laisser libres | choix 3 | 18 |
| `frnF5FreeCost` | écran | Aucune marge pour toi | coût | 21 |
| `frnF5FreePlan` | écran | Risque : le goût change d’un café à l’autre | prévu | 43 |
| `frnF5Ann` | Mouad | La semaine prochaine, ils compareront les prix ailleurs. | fin de F5 | 56 |
| `frnF6Angry` | {prenom} | J’ai vu le grain moins cher ailleurs. Tu m’expliques ? | début de F6, marge forte et colère | 54 |
| `frnF6Calm` | {prenom} | Les grains arrivent bien. Le goût reste le même. | début de F6, sinon | 48 |
| `frnF6Ann` | Yassine | La semaine prochaine, une plainte à {ville} peut toucher ta note. | fin de F6 | 65 |
| `frnF7Say` | client | À {ville}, j’ai attendu, et le café était froid. | début de F7 | 48 |
| `frnF7Note` | écran | Ta note à Casa : {avant} puis {apres} étoiles. | à la suite, avec une flèche | 46 |
| `frnF7Yas` | Yassine | Les clients voient un nom, pas deux patrons. | à la suite | 44 |
| `frnF7Title` | écran | La plainte | décision, titre | 10 |
| `frnF7GoOpt` | écran | Aller sur place | choix 1 | 15 |
| `frnF7GoCost` | écran | {trajet} DH et ta semaine | coût | 25 |
| `frnF7GoPlan` | écran | Prévu : la note remonte peu à peu | prévu | 33 |
| `frnF7CallOpt` | écran | Appeler {prenom} | choix 2 | 16 |
| `frnF7CallCost` | écran | Aucun coût | coût | 10 |
| `frnF7CallPlan` | écran | Prévu : effet moins sûr | prévu | 23 |
| `frnF7GiftOpt` | écran | Offrir un café | choix 3 | 14 |
| `frnF7GiftCost` | écran | {geste} DH pour le client | coût | 25 |
| `frnF7GiftPlan` | écran | Prévu : client apaisé, problème encore là | prévu | 41 |
| `frnF7Ann` | Yassine | La semaine prochaine, rien de neuf. Tiens ton rythme. | fin de F7 | 53 |
| `frnF8Scene` | Yassine | Semaine calme. Regarde chaque café, un par un. | début de F8 | 46 |
| `frnF8Ann` | {prenom} | La semaine prochaine, je passe. J’ai une demande. | fin de F8 | 49 |
| `frnF9Say` | {prenom} | Je voudrais un deuxième point à {banlieue}. D’accord ? | début de F9 | 54 |
| `frnF9Word` | Yassine | Un deuxième point : son deuxième café à ton nom. | à la suite | 48 |
| `frnF9Title` | écran | Un deuxième point | décision, titre | 17 |
| `frnF9YesOpt` | écran | Accepter | choix 1 | 8 |
| `frnF9YesCost` | écran | Droit d’entrée reçu : {entree} DH | coût | 33 |
| `frnF9YesPlan` | écran | Prévu : redevance entre {a} et {b} DH | prévu | 37 |
| `frnF9LaterOpt` | écran | Plus tard | choix 2 | 9 |
| `frnF9LaterCost` | écran | Rien ne change cette semaine | coût | 28 |
| `frnF9LaterPlan` | écran | D’abord, un premier café solide | prévu | 31 |
| `frnF9NoOpt` | écran | Refuser | choix 3 | 7 |
| `frnF9NoCost` | écran | Aucun coût. {prenom} sera sans doute déçu. | coût, franchisé homme | 42 |
| `frnF9NoCostF` | écran | Aucun coût. {prenom} sera sans doute déçue. | coût, franchisée | 43 |
| `frnF9NoPlan` | écran | Prévu : la redevance actuelle continue | prévu | 38 |
| `frnF9Weak` | Yassine | La note est fragile. Deux cafés, deux fois le risque. | si note sous 3,5 | 53 |
| `frnF9Ann` | Yassine | La semaine prochaine, rien de neuf. Vérifie les notes. | fin de F9 | 54 |
| `frnF10Scene` | Hajj Larbi | Ton nom, on le voit partout maintenant. Prends-en soin. | début de F10 | 55 |
| `frnF10Ann` | M. Bennis | La semaine prochaine, un fonds veut vous parler de votre marque. | fin de F10 | 64 |
| `frnF11Say` | M. Bennis | Un fonds s’intéresse à votre marque. Écoutez sans vous engager. | début de F11 | 63 |
| `frnF11Word` | Yassine | Un fonds : il apporte de l’argent contre une part. | à la suite | 50 |
| `frnF11Free` | Yassine | Rien à signer aujourd’hui. On en reparle bientôt. | à la suite | 49 |
| `frnF11Title` | écran | Le fonds | décision, titre | 8 |
| `frnF11HearOpt` | écran | Écouter | choix 1 | 7 |
| `frnF11HearCost` | écran | Une heure de café, rien de signé | coût | 32 |
| `frnF11WaitOpt` | écran | Plus tard | choix 2 | 9 |
| `frnF11WaitCost` | écran | Tu restes sur tes cafés | coût | 23 |
| `frnF11HearSay` | M. Bennis | Ils regarderont vos notes et vos revenus. | après « Écouter » | 41 |
| `frnF11WaitSay` | M. Bennis | Très bien. Rien ne presse. | après « Plus tard » | 26 |
| `frnF11Ann` | Yassine | La semaine prochaine, c’est le bilan. | fin de F11 | 37 |
| `frnF12Scene` | Yassine | Douze semaines. Regardons ce que ton nom a gagné. | début de F12 | 49 |

## 10. Bilans de semaine et « Revenus de la marque »

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `frnSumTitle` | écran | Ta semaine | titre | 10 |
| `frnAccShops` | écran | Revenus de tes cafés | ligne du compte | 20 |
| `frnAccBrand` | écran | Revenus de la marque | ligne du compte, avec un symbole | 20 |
| `frnAccBrandHelp` | Yassine | Ici, ce que ton nom te rapporte chez les autres. | premier affichage | 48 |
| `frnAccFee` | écran | Redevances : {redev} DH | détail | 23 |
| `frnAccEntry` | écran | Droits d’entrée : {entree} DH | détail, semaine de signature | 29 |
| `frnAccGrain` | écran | Marge sur les grains : {marge} DH | détail, après F5 | 33 |
| `frnAccCosts` | écran | − Temps et visites : {frais} DH | détail | 31 |
| `frnAccTotal` | écran | Total : {total} DH | bas du compte | 18 |
| `frnAccRange` | écran | Prévu : {a} à {b} DH. Constaté : {x} DH. | chaque bilan | 40 |
| `frnRowName` | écran | {prenom}, {ville} | fiche d’un franchisé | 17 |
| `frnRowSales` | écran | Ventes : {ventes} DH | fiche d’un franchisé | 20 |
| `frnRowFee` | écran | Te paie : {redev} DH | fiche d’un franchisé | 20 |
| `frnRowRule` | écran | {part} DH sur 100 DH vendus | fiche, contrat à la part | 27 |
| `frnRowRuleFlat` | écran | Somme fixe : {fixe} DH | fiche, contrat fixe | 22 |
| `frnRowNoteOk` | écran | {note} étoiles, ça tient | note 3,5 ou plus, avec une coche | 24 |
| `frnRowNoteLow` | écran | {note} étoiles, sous 3,5 | note sous 3,5, avec un triangle | 24 |
| `frnRowLate` | écran | En retard : {du} DH | redevance en retard, avec une horloge | 19 |
| `frnGoalShops` | écran | Cafés ouverts : {n} sur 3 | suivi du but | 25 |
| `frnGoalFee` | écran | Redevances : {redev} sur {objectif} DH | suivi du but | 38 |
| `frnGoalNote` | écran | Note la plus basse : {note} étoiles | suivi du but | 35 |
| `frnSumGood` | Yassine | Les redevances rentrent et les notes tiennent. | verdict, bon | 46 |
| `frnSumMid` | Yassine | L’argent rentre, mais une note faiblit. | verdict, moyen | 39 |
| `frnSumBad` | Yassine | Ton nom souffre. Choisis un café et agis. | verdict, mauvais | 41 |
| `frnSumFlat` | {prenom} | Peu vendu, même somme à payer. C’est lourd. | somme fixe, mauvaise semaine | 43 |
| `frnSumPull` | écran | La note de {prenom} fait baisser la tienne. | effet sur ta note | 43 |

## 11. Écran de fin

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `frnEndTitle` | écran | Ton nom travaille | titre | 17 |
| `frnEndWeeks` | écran | Sur douze semaines | sous le titre | 18 |
| `frnEndColShops` | écran | Tes cafés | colonne 1 | 9 |
| `frnEndColBrand` | écran | Ta marque | colonne 2 | 9 |
| `frnEndAmount` | écran | {x} DH | sous chaque colonne | 6 |
| `frnEndLesson` | Yassine | Ton nom travaille même quand tu dors. Surveille-le. | phrase de fin | 51 |
| `frnEndGood` | Yassine | But atteint : trois cafés, des redevances, et de bonnes notes. | but atteint | 62 |
| `frnEndFew` | Yassine | Ton nom tient, mais il manque des cafés. | moins de 3 franchisés | 40 |
| `frnEndFee` | Yassine | Trois cafés, mais les redevances restent sous le but. | redevance sous le but | 53 |
| `frnEndNote` | Yassine | Des redevances, oui. Mais une note abîme ton nom. | une note sous 3,5 | 49 |
| `frnEndBad` | Yassine | La marque a souffert. Tu sais maintenant quoi surveiller. | plusieurs buts manqués | 57 |
| `frnEndNone` | Yassine | Pas de franchise cette fois. Ton nom reste intact. | renoncement | 50 |
| `frnEndFatima` | Khalti Fatima | Trois cafés à ton nom ! Viens fêter ça à la maison. | fin, but atteint | 51 |
| `frnEndFatimaNot` | Khalti Fatima | Passe manger ce soir. On en parlera tranquillement. | fin, but manqué | 51 |
| `frnEndLarbi` | Hajj Larbi | Donner son enseigne, c’est prêter sa parole. Bravo. | fin, but atteint | 46 |
| `frnEndBtn` | écran | Voir la suite | bouton | 13 |
| `frnNextTitle` | écran | La suite arrive | dernier écran | 15 |
| `frnNextText` | écran | Bientôt : un associé | sous le titre | 20 |
| `frnNextBtn` | écran | Continuer à jouer | bouton | 17 |

## 12. Erreurs et cas limites

Les prêts de famille sont toujours sans frais ni intérêt. La reprise d’une vieille sauvegarde de fin d’histoire 11 est incluse.

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `frnErrChoice` | écran | Fais ton choix pour continuer. | fin de semaine, choix manquant | 30 |
| `frnErrWho` | écran | Choisis d’abord un franchisé. | temps sans destinataire | 29 |
| `frnErrCash` | écran | La caisse ne peut pas payer {x} DH. | choix grisé | 35 |
| `frnErrRisk` | Yassine | La semaine prochaine, il peut manquer {x} DH. | une semaine avant | 45 |
| `frnErrHelp` | Khalti Fatima | Je te prête {x} DH. Sans frais, sans intérêt. | aide de famille | 45 |
| `frnErrHelpBack` | Khalti Fatima | Tu me rends quand tu peux. | à la suite | 26 |
| `frnErrHelpOwed` | Khalti Fatima | Tu me dois encore. Cette fois, je donne {x} DH. | aide réduite | 47 |
| `frnErrHelpNo` | Khalti Fatima | Je ne peux pas plus. Regardons ensemble quoi arrêter. | plus d’aide | 53 |
| `frnErrLoanAcc` | écran | Prêt de Khalti : {x} DH, sans frais | compte | 35 |
| `frnErrNoCand` | écran | Plus de candidat pour le moment. | liste vide | 32 |
| `frnErrCandBack` | Mouad | La semaine prochaine, un candidat peut revenir. | à la suite | 47 |
| `frnErrMax` | écran | Tes trois franchisés sont ouverts. | « Chercher » grisé | 34 |
| `frnErrLeft` | écran | Il te reste {n} semaines pour le but. | 3 semaines avant la fin | 37 |
| `frnErrStillLate` | écran | Toujours dû par {prenom} : {du} DH. | retard non réglé à la fin | 35 |
| `frnErrNoteWarn` | Yassine | La note de {prenom} approche de 3,5. Va voir. | note qui baisse | 45 |
| `frnErrTakeAsk` | écran | Retirer ton nom chez {prenom} ? | confirmation de reprise | 31 |
| `frnErrTakeYesOpt` | écran | Retirer | confirmation, bouton 1 | 7 |
| `frnErrTakeNoOpt` | écran | Annuler | confirmation, bouton 2 | 7 |
| `frnErrSave` | écran | Partie non enregistrée sur ce téléphone. | stockage indisponible | 40 |
| `frnBackTitle` | écran | Avant de reprendre | titre, vieille sauvegarde | 18 |
| `frnBackCafe` | Yassine | Tes cafés tournent et ta centrale est en place. | résumé 1 | 47 |
| `frnBackKeep` | écran | Ta caisse et ta fiche recette sont là. | résumé 2 | 38 |
| `frnBackNews` | Anas | J’ai une idée pour Rabat. On en parle ? | résumé 3 | 39 |
| `frnBackBtn` | écran | Voir la suite | bouton | 13 |

## Doutes (à faire relire par un Casablancais)

- « Franchisé », « franchise », « redevance », « droit d’entrée » (question 20) : compris avec une phrase d’explication ?
- Anas, Si Kamal, Nadia : prénoms et « Si » justes, sans cliché ni personne connue ?
- Les trois villes : « août calme » à Rabat, « l’été, on sort le soir » à Marrakech, « soirées longues » à Tanger : justes ?
- « Sarout (pas-de-porte) » : orthographe voulue ; se paie-t-il vraiment à Rabat, Marrakech et Tanger ?
- « Enseigne », « reprendre l’enseigne », « point » (de vente) : dit-on cela à l’oral ?
- « Noss-noss » dans `frnF2Say` : boisson et marque, pas de confusion ?
- « Sans rancune », « coup de main », « fais honneur à ton nom » : oral naturel à Casa ?
- « Donner son enseigne, c’est prêter sa parole » (Hajj Larbi) : pas entendu comme « prête-nom » ?
- « Ton ancienne » (`frnCandNadiaName`) : ambigu ? Sinon « Nadia, formée chez toi ».
- « Épicerie » (`frnF3Alone`) : cohérent avec Mouad, l’épicier voisin ?
- « Chef » adressé à une héroïne (question ouverte depuis 3b).

## À trancher (le cahier ne le dit pas)

- **Nom de la marque** : le cahier dit « un Noss-Noss », l’histoire 10 fait choisir une enseigne. Écrit `{enseigne}`.
- **Candidat et ville** (tranché le 30 décembre) : Anas à Rabat, Si Kamal à Marrakech, Nadia à Tanger.
- **Contrat** : un par franchisé ou un seul pour tous ? Écrit : un par franchisé.
- **Droit d’entrée du contrat à somme fixe** : non précisé ; `{entreeFixe}` peut valoir 0.
- **Calcul « peu d’argent »** : la dépense du côté franchise est écrite comme la formation.
- **Mois pilote** : quatre semaines avant F1, ou incluses dans les douze ? Écrit : avant. Pas de pilote pour les franchisés 2 et 3.
- **Trois franchisés** : le deuxième point de F9 compte-t-il dans les trois ? Une reprise fait-elle redescendre le compteur ?
- **« Sous 3,5 »** : à la fin seulement, ou à tout moment des douze semaines ?
- **Choix de F2, F7 et F9** : non décrits au cahier ; trois choix proposés pour chacun.
- **F4** : délai de deux semaines et paiement en deux fois inventés pour écrire le coût.
- **Colère de F5** : écrite en F6 ; le cahier ne fixe ni la semaine ni l’effet.
- **Qui est fâché ou fautif** en F2, F4, F9 : tiré au sort (graine) ou selon le candidat ? Les textes prennent `{prenom}`.
- **Fonds (F11)** : annoncé par M. Bennis, choix sans effet chiffré.

## Compte

**297 textes, 1623 mots.** Plus de 70 caractères : 0. Boutons et titres de choix : 22 au plus. Titres d’écran : 20 au plus.
