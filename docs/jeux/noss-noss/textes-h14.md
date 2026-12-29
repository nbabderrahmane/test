# Noss-Noss : textes de l’histoire 14 « Le patron »

**État : proposition, à relire par le propriétaire.** Sources : `histoires.md` (cahiers 14, 13, 12), `textes-h12.md`, `textes-lot-4b.md`, `histoire.md` (la voix), `validation-proprietaire.md`.

Conventions des textes précédents : « écran » = interface ; « car. » = caractères, variables non remplacées ; `…Opt` = titre d’un choix, `…Cost` et `…Plan` = ses sous-lignes. M. Bennis vouvoie ; l’associé aussi. « responsable » = qui tient un café ; « directeur » = qui en suit plusieurs.

Personnages nouveaux : Meryem, Reda, Samira (directeurs).

## Variables

| variable | sens |
|---|---|
| `{n}` | nombre de cafés suivis |
| `{heures}`, `{jours}`, `{journee}` | heures de suivi par semaine, journées que cela fait, durée d’une journée |
| `{h}` | heures (de ton temps) |
| `{s}` | numéro de semaine, ou nombre de semaines |
| `{x}`, `{y}` | autre nombre ou montant, selon la ligne |
| `{a}`, `{b}` | bas et haut d’une fourchette |
| `{salaire}`, `{feu}` | DH : un directeur par semaine ; coût d’un problème vu tard |
| `{coutZone}`, `{coutMetier}`, `{coutSiege}` | DH par semaine, chaque organisation |
| `{ventes}` | DH : ventes moyennes par café (dans le détail : ventes du café) |
| `{marge}` | DH : marge (groupe ou café) |
| `{note}` | étoiles, une décimale |
| `{avant}` | même chiffre, la semaine d’avant |
| `{caisse}`, `{total}` | DH : caisse ; total du compte |
| `{v}`, `{m}`, `{e}` | baisse annoncée : ventes (DH), marge (DH), note (étoiles) |
| `{seuil}`, `{seuilHaut}`, `{seuilBas}` | étoiles : seuil d’alerte |
| `{prime}`, `{primeVert}` | DH : prime des formules 1 et 3 |
| `{part}` | DH de prime sur 100 DH de ventes en plus |
| `{hausse}` | DH de salaire en plus par semaine |
| `{cafe}` | nom du café |
| `{zone}`, `{poste}` | zone du directeur ; Achats, Cafés ou Argent |
| `{prenom}`, `{directeur}`, `{directeur2}` | Meryem, Reda ou Samira ; Yassine au siège |
| `{responsable}` | prénom de la personne qui tient le café concerné |
| `{associe}` | associé de l’histoire 13 : le fonds, Ammi Brahim ou les franchisés |
| `{objectif}` | libellé du choix : `ceoGoalSalesOpt`, `ceoGoalMarginOpt` ou `ceoGoalNoteOpt` |
| `{chiffre}` | Ventes, Marge ou Note |
| `{resultat}` | `ceoEndHeld` ou `ceoEndDropped` |

## 1. Annonces, deux semaines avant

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `ceoAnn2` | Yassine | La semaine prochaine, il faudra parler de ton temps. | fin de la semaine A−2 | 52 |
| `ceoAnn2Why` | Yassine | Dix cafés, et tu cours partout. | à la suite | 31 |
| `ceoAnn1Mouad` | Mouad | Je t’appelle, tu ne réponds plus. Tu dors où ? | fin de la semaine A−1 | 46 |
| `ceoAnn1Yas` | Yassine | La semaine prochaine, on compte tes heures. | à la suite | 43 |
| `ceoAnn1Word` | Yassine | Je te montrerai un tableau de bord. Trois chiffres. | à la suite | 51 |

## 2. Ouverture, mots nouveaux et but

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `ceoOpenTitle` | écran | Le patron | titre | 9 |
| `ceoOpenYas` | Yassine | Tu passes tes journées à éteindre des feux. | premier message | 43 |
| `ceoOpenFire` | Yassine | Un feu : un problème urgent qui tombe sur toi. | à la suite | 46 |
| `ceoOpenProblem` | écran | Tu ne peux plus tout voir. | problème | 26 |
| `ceoOpenBoard` | Yassine | Tableau de bord : trois chiffres qui disent si ça va. | à la suite | 53 |
| `ceoOpenGoalWord` | Yassine | Objectif : le chiffre que tu demandes à un directeur. | à la suite | 53 |
| `ceoOpenDir` | Yassine | Directeur : il suit plusieurs cafés pour toi. | à la suite | 45 |
| `ceoOpenMgr` | Yassine | Le responsable, lui, tient un seul café. | à la suite | 40 |
| `ceoOpenGoal` | écran | But : 8 semaines dans le vert sur 10. | but chiffré | 37 |
| `ceoOpenGoalAway` | écran | Et 2 semaines sans toi, sans baisse. | but, suite | 36 |
| `ceoOpenBtn` | écran | Compter mon temps | bouton | 17 |

## 3. Le calcul de Yassine : ton temps

`{heures}` = `{n}` × 7 ; `{jours}` = `{heures}` ÷ `{journee}`, arrondi à une décimale.

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `ceoCalcTitle` | écran | Ton temps | titre | 9 |
| `ceoCalcShops` | écran | Tes cafés : {n} | ligne 1 | 15 |
| `ceoCalcPerDay` | écran | 1 heure par café, chaque jour | ligne 2 | 29 |
| `ceoCalcHours` | écran | Il te faut {heures} heures par semaine | ligne 3 | 38 |
| `ceoCalcDays` | écran | Soit {jours} journées de {journee} heures | ligne 4 | 41 |
| `ceoCalcWeek` | écran | La semaine n’a que 7 jours | ligne 5 | 26 |
| `ceoCalcVerdict` | Yassine | Tu ne rentres pas dans ta propre semaine. | si {jours} dépasse 7 | 41 |
| `ceoCalcVerdictTight` | Yassine | Ça rentre à peine, et tu ne dors plus. | si {jours} fait 7 ou moins | 38 |
| `ceoCalcCostTitle` | écran | Payer ou ne pas voir | sous-titre | 20 |
| `ceoCalcDirCost` | écran | Un directeur : {salaire} DH par semaine | colonne 1 | 39 |
| `ceoCalcFireCost` | écran | Un feu vu tard : environ {feu} DH | colonne 2 | 33 |
| `ceoCalcRule` | Yassine | Un directeur coûte. Un feu oublié coûte aussi. | conclusion | 46 |
| `ceoCalcBtn` | écran | Choisir l’équipe | bouton | 16 |

## 4. Le tableau de bord : trois chiffres

Couleur, symbole et mot vont toujours ensemble. Vert = ✓, orange = ▲, rouge = ✕.

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `ceoBoardTitle` | écran | Tableau de bord | titre | 15 |
| `ceoBoardSales` | écran | Ventes | chiffre 1, libellé | 6 |
| `ceoBoardMargin` | écran | Marge | chiffre 2, libellé | 5 |
| `ceoBoardNote` | écran | Note | chiffre 3, libellé | 4 |
| `ceoBoardSalesVal` | écran | {ventes} DH | chiffre 1, par café | 11 |
| `ceoBoardMarginVal` | écran | {marge} DH | chiffre 2, groupe | 10 |
| `ceoBoardNoteVal` | écran | {note} étoiles | chiffre 3, avec une étoile | 14 |
| `ceoBoardOk` | écran | ✓ Vert | état, fond vert | 6 |
| `ceoBoardWarn` | écran | ▲ Orange | état, fond orange | 8 |
| `ceoBoardBad` | écran | ✕ Rouge | état, fond rouge | 7 |
| `ceoBoardSalesHelp` | Yassine | Ventes : en moyenne, ce qu’un café encaisse. | aide, premier affichage | 44 |
| `ceoBoardMarginHelp` | Yassine | Marge : ce qui reste d’une vente, coût enlevé. | aide, premier affichage | 46 |
| `ceoBoardNoteHelp` | Yassine | Note : ce que les clients pensent, en étoiles. | aide, premier affichage | 46 |
| `ceoBoardColorHelp` | Yassine | ✓ tout va. ▲ surveille. ✕ agis vite. | légende | 36 |
| `ceoBoardWeekOk` | écran | ✓ Semaine verte | les trois chiffres en vert | 15 |
| `ceoBoardWeekNo` | écran | ✕ Semaine pas verte | un chiffre hors du vert | 19 |
| `ceoBoardCount` | écran | Semaines vertes : {x} sur 8 | suivi du but | 27 |
| `ceoBoardAway` | écran | Sans toi : {x} sur 2 | suivi du but | 20 |

## 5. Les trois organisations

Choisie après le calcul. Coûts par semaine.

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `ceoOrgTitle` | écran | Ton organisation | titre | 16 |
| `ceoOrgSay` | Yassine | Regarde la taille et tes franchisés avant de choisir. | au-dessus | 53 |
| `ceoOrgZoneOpt` | écran | Par quartier | choix 1, titre | 12 |
| `ceoOrgZoneDo` | écran | Un directeur par zone de cafés | choix 1, ligne | 30 |
| `ceoOrgZoneCost` | écran | {coutZone} DH par semaine | choix 1, coût | 25 |
| `ceoOrgZoneHelp` | Yassine | Chacun voit ses cafés de près. Ça coûte. | choix 1, aide | 40 |
| `ceoOrgJobOpt` | écran | Par métier | choix 2, titre | 10 |
| `ceoOrgJobDo` | écran | Un pour les achats, les cafés, l’argent | choix 2, ligne | 39 |
| `ceoOrgJobCost` | écran | {coutMetier} DH par semaine | choix 2, coût | 27 |
| `ceoOrgJobHelp` | Yassine | Chacun connaît son métier. Ils doivent se parler. | choix 2, aide | 49 |
| `ceoOrgHqOpt` | écran | Tout au siège | choix 3, titre | 13 |
| `ceoOrgHqDo` | écran | Toi et Yassine, sans directeur | choix 3, ligne | 30 |
| `ceoOrgHqCost` | écran | {coutSiege} DH par semaine | choix 3, coût | 26 |
| `ceoOrgHqHelp` | Yassine | Pas cher, mais fragile. Un imprévu, et ça bloque. | choix 3, aide | 49 |
| `ceoOrgHqWord` | Yassine | Le siège : le bureau d’où on dirige. | sous le choix 3 | 36 |
| `ceoOrgFrn` | Yassine | Chez un franchisé, tu conseilles. Tu ne commandes pas. | si franchisés | 54 |
| `ceoOrgBtn` | écran | Observer une semaine | bouton | 20 |

## 6. La semaine d’observation, à blanc

Rien ne change : caisse, notes, semaines vertes.

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `ceoDryBanner` | écran | Semaine à blanc | bandeau | 15 |
| `ceoDryExplain` | Yassine | Une semaine pour regarder. Tu ne décides rien. | avant | 46 |
| `ceoDryFree` | Yassine | Ta caisse ne bouge pas. | à la suite | 23 |
| `ceoDrySeenTitle` | écran | Passé inaperçu | titre du constat | 14 |
| `ceoDrySales` | écran | {cafe} : ventes en baisse de {x} DH | constat | 35 |
| `ceoDryMargin` | écran | {cafe} : marge en baisse de {x} DH | constat | 34 |
| `ceoDryNote` | écran | {cafe} : note tombée à {note} étoiles | constat | 37 |
| `ceoDryNone` | Yassine | Rien de grave cette fois. Ce n’est pas promis. | rien à signaler | 46 |
| `ceoDryLesson` | Yassine | Sans tableau, tu l’aurais su trop tard. | conclusion | 39 |
| `ceoDryBtn` | écran | Donner un objectif | bouton | 18 |
| `ceoDryBackBtn` | écran | Changer d’équipe | bouton | 16 |
| `ceoDryBtnHq` | écran | Fixer l’objectif | bouton, au siège | 16 |
| `ceoDryAnn` | Yassine | La semaine prochaine, tu donneras tes premiers objectifs. | fin de la semaine à blanc | 57 |

## 7. Les fiches des trois directeurs

Trois prénoms, trois caractères. Aucun n’est « le mauvais ». En organisation par métier, `{poste}` = Achats, Cafés ou Argent.

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `ceoDirTitle` | écran | Tes directeurs | titre | 14 |
| `ceoDirZone` | écran | {prenom} : zone {zone} | en-tête, par quartier | 22 |
| `ceoDirJob` | écran | {prenom} : {poste} | en-tête, par métier | 18 |
| `ceoDirPostBuy` | écran | Achats | valeur de {poste} | 6 |
| `ceoDirPostShops` | écran | Cafés | valeur de {poste} | 5 |
| `ceoDirPostMoney` | écran | Argent | valeur de {poste} | 6 |
| `ceoDirWay` | écran | Son caractère | libellé de fiche | 13 |
| `ceoDirRisk` | écran | Son risque | libellé de fiche | 10 |
| `ceoDirMeryemName` | écran | Meryem | fiche 1 | 6 |
| `ceoDirMeryemWay` | écran | Précise, compte tout | fiche 1 | 20 |
| `ceoDirMeryemRisk` | écran | Peut oublier le client | fiche 1 | 22 |
| `ceoDirMeryemSay` | Meryem | Donne-moi un chiffre clair. Je le tiens. | fiche 1, message | 40 |
| `ceoDirRedaName` | écran | Reda | fiche 2 | 4 |
| `ceoDirRedaWay` | écran | Fonceur, aime vendre | fiche 2 | 20 |
| `ceoDirRedaRisk` | écran | Peut aller trop vite | fiche 2 | 20 |
| `ceoDirRedaSay` | Reda | Fais-moi confiance, les files vont grandir. | fiche 2, message | 43 |
| `ceoDirSamiraName` | écran | Samira | fiche 3 | 6 |
| `ceoDirSamiraWay` | écran | Proche des équipes | fiche 3 | 18 |
| `ceoDirSamiraRisk` | écran | Regarde peu les coûts | fiche 3 | 21 |
| `ceoDirSamiraSay` | Samira | Si l’équipe va bien, la tasse est bonne. | fiche 3, message | 40 |
| `ceoDirBtn` | écran | Commencer P1 | bouton | 12 |

## 8. Les deux décisions de chaque tour

Décision 1 : un seul chiffre par directeur. Au siège, `{directeur}` = Yassine. Les pertes affichées sont celles que le jeu applique.

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `ceoGoalTitle` | écran | Son objectif | décision 1, titre | 12 |
| `ceoGoalFor` | écran | Objectif de {directeur} | sous l'en-tête | 23 |
| `ceoGoalFirst` | Yassine | Un seul chiffre à la fois. Le reste glisse. | première fois | 43 |
| `ceoGoalSalesOpt` | écran | Vendre plus | choix 1 | 11 |
| `ceoGoalSalesPlan` | écran | Prévu : ventes entre {a} et {b} DH | choix 1, prévu | 34 |
| `ceoGoalSalesCost` | écran | Marge −{m} DH, note −{e} étoile | choix 1, non suivi | 31 |
| `ceoGoalMarginOpt` | écran | Garder la marge | choix 2 | 15 |
| `ceoGoalMarginPlan` | écran | Prévu : marge entre {a} et {b} DH | choix 2, prévu | 33 |
| `ceoGoalMarginCost` | écran | Ventes −{v} DH, note −{e} étoile | choix 2, non suivi | 32 |
| `ceoGoalNoteOpt` | écran | Soigner la note | choix 3 | 15 |
| `ceoGoalNotePlan` | écran | Prévu : note entre {a} et {b} étoiles | choix 3, prévu | 37 |
| `ceoGoalNoteCost` | écran | Ventes −{v} DH, marge −{m} DH | choix 3, non suivi | 29 |
| `ceoGoalNoneOpt` | écran | Aucun objectif | choix 4 | 14 |
| `ceoGoalNonePlan` | écran | Ventes, marge et note peuvent baisser | choix 4, prévu | 37 |
| `ceoGoalSaySales` | {directeur} | Compris. Je vais chercher des ventes. | après choix 1 | 37 |
| `ceoGoalSayMargin` | {directeur} | Compris. Je surveille chaque dirham. | après choix 2 | 36 |
| `ceoGoalSayNote` | {directeur} | Compris. La tasse d’abord. | après choix 3 | 26 |
| `ceoGoalSayNone` | {directeur} | D’accord. Je fais au mieux. | après choix 4 | 27 |
| `ceoDigTitle` | écran | Tu creuses quoi ? | décision 2, titre | 17 |
| `ceoDigFirst` | Yassine | Choisis un chiffre. Touche un café pour voir. | première fois | 45 |
| `ceoDigSalesOpt` | écran | Les ventes | choix 1 | 10 |
| `ceoDigMarginOpt` | écran | La marge | choix 2 | 8 |
| `ceoDigNoteOpt` | écran | La note | choix 3 | 7 |
| `ceoDigPick` | écran | Touche un café | consigne | 14 |
| `ceoDigHead` | écran | {cafe}, semaine {s} | détail, titre | 19 |
| `ceoDigSales` | écran | Ventes : {ventes} DH, avant {avant} DH | détail ventes | 38 |
| `ceoDigClients` | écran | {x} clients, {y} repartis sans acheter | détail ventes, cause | 38 |
| `ceoDigMargin` | écran | Marge : {marge} DH, avant {avant} DH | détail marge | 36 |
| `ceoDigCost` | écran | Restes jetés : {x} DH | détail marge, cause | 21 |
| `ceoDigNote` | écran | Note : {note} étoiles, avant {avant} | détail note | 36 |
| `ceoDigWait` | écran | Les clients disent : trop d’attente | détail note, cause 1 | 35 |
| `ceoDigTaste` | écran | Les clients disent : le goût a changé | détail note, cause 2 | 37 |
| `ceoDigClean` | écran | Les clients disent : salle mal tenue | détail note, cause 3 | 36 |
| `ceoDigMgr` | écran | Responsable : {responsable} | détail | 27 |
| `ceoDigFrn` | écran | Franchisé : tu peux seulement conseiller | détail, café franchisé | 40 |
| `ceoDigFix` | écran | Vu à temps : {x} DH sauvés | après avoir creusé | 26 |
| `ceoDigBack` | écran | Retour au tableau | bouton | 17 |
| `ceoTurnBtn` | écran | Lancer la semaine | bouton | 17 |

## 9. Semaines P1 à P10

Chaque événement est annoncé à la fin de la semaine d’avant (celle de P1 : `ceoDryAnn`).

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `ceoP1Scene` | Yassine | Première semaine avec des objectifs. Regarde les trois. | début de P1 | 55 |
| `ceoP1Ann` | Yassine | La semaine prochaine, vérifie les trois chiffres, pas un seul. | fin de P1 | 62 |
| `ceoP2Say` | Yassine | {directeur} tient sa marge. La note baisse. | début de P2 | 43 |
| `ceoP2Cause` | client | Le verre est plus petit, non ? | à la suite | 30 |
| `ceoP2Title` | écran | Chiffre tenu, abîmé | décision, titre | 19 |
| `ceoP2SwitchOpt` | écran | Changer d’objectif | choix 1 | 18 |
| `ceoP2SwitchCost` | écran | La marge peut perdre {x} DH | coût | 27 |
| `ceoP2SwitchPlan` | écran | Prévu : la note remonte | prévu | 23 |
| `ceoP2FloorOpt` | écran | Fixer une limite | choix 2 | 16 |
| `ceoP2FloorCost` | écran | Marge tenue, sauf si note sous {seuil} | coût | 38 |
| `ceoP2FloorPlan` | écran | Prévu : marge un peu plus basse | prévu | 31 |
| `ceoP2KeepOpt` | écran | Ne rien changer | choix 3 | 15 |
| `ceoP2KeepCost` | écran | Rien à payer aujourd’hui | coût | 24 |
| `ceoP2KeepPlan` | écran | Prévu : la note baisse encore | prévu | 29 |
| `ceoP2SayOk` | {directeur} | Ah, je ne regardais que la marge. | après choix 1 ou 2 | 33 |
| `ceoP2Ann` | Yassine | La semaine prochaine, une alerte pourrait arriver tard. | fin de P2 | 55 |
| `ceoP3Say` | {responsable} | La note a chuté depuis une semaine. Vous saviez ? | début de P3 | 49 |
| `ceoP3Word` | Yassine | Seuil d’alerte : la limite qui te prévient. | à la suite | 43 |
| `ceoP3Title` | écran | Seuil d’alerte | décision, titre | 14 |
| `ceoP3EarlyOpt` | écran | Tôt : {seuilHaut} | choix 1, note en étoiles | 17 |
| `ceoP3EarlyCost` | écran | Beaucoup d’alertes : {h} heures par semaine | coût | 43 |
| `ceoP3MidOpt` | écran | Moyen : {seuil} | choix 2 | 15 |
| `ceoP3MidCost` | écran | Quelques alertes : {h} heures par semaine | coût | 41 |
| `ceoP3LateOpt` | écran | Tard : {seuilBas} | choix 3 | 17 |
| `ceoP3LateCost` | écran | Peu d’alertes, {x} DH à risque | coût | 30 |
| `ceoP3Set` | écran | ▲ Alerte sous {seuil} étoiles | réglage, sur le tableau | 29 |
| `ceoP3Alert` | écran | ▲ {cafe} : note sous {seuil} étoiles | alerte | 36 |
| `ceoP3Ann` | Yassine | La semaine prochaine, on parle de prime. | fin de P3 | 40 |
| `ceoP4Say` | Reda | Si on réussit, qu’est-ce qu’on gagne ? | début de P4 | 38 |
| `ceoP4Word` | Yassine | Prime : de l’argent en plus, si l’objectif est atteint. | à la suite | 55 |
| `ceoP4Title` | écran | La prime | décision, titre | 8 |
| `ceoP4FixOpt` | écran | Somme fixe | formule 1 | 10 |
| `ceoP4FixRule` | écran | {prime} DH si l’objectif est atteint | formule | 36 |
| `ceoP4FixPlan` | écran | Prévu : simple, mais un seul chiffre | prévu | 36 |
| `ceoP4PartOpt` | écran | Part du surplus | formule 2 | 15 |
| `ceoP4PartRule` | écran | {part} DH sur 100 DH de ventes en plus | formule | 38 |
| `ceoP4PartPlan` | écran | Prévu : ventes en hausse, marge à surveiller | prévu | 44 |
| `ceoP4GreenOpt` | écran | Tout au vert | formule 3 | 12 |
| `ceoP4GreenRule` | écran | {primeVert} DH si les trois sont verts | formule | 38 |
| `ceoP4GreenPlan` | écran | Prévu : plus dur à gagner, plus sûr | prévu | 35 |
| `ceoP4Cost` | écran | Coût prévu : entre {a} et {b} DH | sous chaque formule | 32 |
| `ceoP4Say2` | Meryem | C’est clair. On sait ce qu’on vise. | après le choix | 35 |
| `ceoP4Ann` | Yassine | La semaine prochaine, deux directeurs vont se disputer. | fin de P4 | 55 |
| `ceoP5SayA` | {directeur} | Les grains arrivent tard. Ce n’est pas moi. | début de P5 | 43 |
| `ceoP5SayB` | {directeur2} | La commande est partie trop tard. Pas moi non plus. | à la suite | 51 |
| `ceoP5Title` | écran | Qui s’en occupe ? | décision, titre | 17 |
| `ceoP5NameOpt` | écran | Désigner quelqu’un | choix 1 | 18 |
| `ceoP5NameCost` | écran | L’autre boudera une semaine | coût | 27 |
| `ceoP5NamePlan` | écran | Prévu : réglé vite | prévu | 18 |
| `ceoP5BothOpt` | écran | Les asseoir ensemble | choix 2 | 20 |
| `ceoP5BothCost` | écran | {h} heures de ton temps | coût | 23 |
| `ceoP5BothPlan` | écran | Prévu : réglé, et durable | prévu | 25 |
| `ceoP5MeOpt` | écran | Le faire moi-même | choix 3 | 17 |
| `ceoP5MeCost` | écran | Tu ne creuses rien cette semaine | coût | 32 |
| `ceoP5MePlan` | écran | Prévu : ils te l’apporteront encore | prévu | 35 |
| `ceoP5Done` | écran | Grains : {x} DH de ventes perdues | bilan de P5 | 33 |
| `ceoP5Ann` | Yassine | La semaine prochaine, tu pars. Rien à décider. | fin de P5 | 46 |
| `ceoP6Ann` | Yassine | La semaine prochaine, Moon Coffee peut tenter ton équipe. | fin de P6 | 57 |
| `ceoP7Say` | {directeur} | Moon Coffee m’a appelé. Ils paient plus. | début de P7, directeur homme | 40 |
| `ceoP7SayF` | {directeur} | Moon Coffee m’a appelée. Ils paient plus. | début de P7, directrice | 41 |
| `ceoP7Title` | écran | Appel de Moon Coffee | décision, titre | 20 |
| `ceoP7RaiseOpt` | écran | Augmenter | choix 1 | 9 |
| `ceoP7RaiseCost` | écran | {hausse} DH de plus par semaine | coût | 31 |
| `ceoP7RaisePlan` | écran | Prévu : reste dans l’équipe | prévu | 27 |
| `ceoP7TrustOpt` | écran | Donner plus de champ | choix 2 | 20 |
| `ceoP7TrustCost` | écran | Aucun coût, tu décides moins | coût | 28 |
| `ceoP7TrustPlan` | écran | Prévu : reste, ou part quand même | prévu | 33 |
| `ceoP7LetOpt` | écran | Laisser partir | choix 3 | 14 |
| `ceoP7LetCost` | écran | {responsable} monte : {x} DH de formation | coût | 41 |
| `ceoP7LetPlan` | écran | Prévu : {s} semaines plus faibles | prévu | 33 |
| `ceoP7Stay` | {directeur} | Je reste. Merci de me le dire clairement. | s'il reste | 41 |
| `ceoP7Gone` | {directeur} | Merci pour tout. Je passerai boire un café. | s'il part | 43 |
| `ceoP7Ann` | Yassine | La semaine prochaine, ton associé aura une demande. | fin de P7 | 51 |
| `ceoP8Say` | {associe} | Trois chiffres, c’est peu. Et la caisse ? | début de P8 | 41 |
| `ceoP8Say2` | M. Bennis | La banque aimerait voir la caisse aussi. | début de P8, sans associé | 40 |
| `ceoP8Word` | Yassine | La caisse : l’argent que tu as vraiment sous la main. | à la suite | 53 |
| `ceoP8Title` | écran | Un quatrième chiffre | décision, titre | 20 |
| `ceoP8YesOpt` | écran | L’ajouter | choix 1 | 9 |
| `ceoP8YesCost` | écran | Un chiffre de plus : {h} heures par semaine | coût | 43 |
| `ceoP8YesPlan` | écran | Prévu : la confiance monte | prévu | 26 |
| `ceoP8MonthOpt` | écran | Une fois par mois | choix 2 | 17 |
| `ceoP8MonthCost` | écran | {h} heures par mois | coût | 19 |
| `ceoP8MonthPlan` | écran | Prévu : la confiance tient | prévu | 26 |
| `ceoP8NoOpt` | écran | Refuser et expliquer | choix 3 | 20 |
| `ceoP8NoCost` | écran | Aucun coût | coût | 10 |
| `ceoP8NoPlan` | écran | Prévu : la confiance baisse | prévu | 27 |
| `ceoP8Cash` | écran | Caisse : {caisse} DH | quatrième case, si ajoutée | 20 |
| `ceoP8TrustUp` | écran | La confiance monte | après le choix, flèche haut | 18 |
| `ceoP8TrustSame` | écran | La confiance tient | après le choix, trait | 18 |
| `ceoP8TrustDown` | écran | La confiance baisse | après le choix, flèche bas | 19 |
| `ceoP8Ann` | Yassine | La semaine prochaine, tu repars. Vérifie tes objectifs. | fin de P8 | 55 |
| `ceoP9Ann` | Yassine | La semaine prochaine, c’est le bilan des dix semaines. | fin de P9 | 54 |
| `ceoP10Scene` | Yassine | Dix semaines. Regardons le tableau, ligne par ligne. | début de P10 | 52 |

## 10. Les deux semaines « sans toi » (P6 et P9)

Aucun bouton de décision. Le résultat dépend des objectifs, des primes et des seuils déjà choisis.

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `ceoAwayTitle` | écran | Semaine sans toi | titre | 16 |
| `ceoAwayBefore` | Yassine | Vérifie tes objectifs maintenant. Après, tu ne touches rien. | fin de P5 et de P8 | 60 |
| `ceoAwayLock` | écran | Aucune décision cette semaine | à la place des choix | 29 |
| `ceoAwayKhalti` | Khalti Fatima | Viens manger. Laisse le téléphone dans ton sac. | début de P6 | 47 |
| `ceoAwayMouad` | Mouad | Toi à la plage ? Je n’y crois pas. | début de P9 | 34 |
| `ceoAwayFollow` | écran | {directeur} suit : {objectif} | une ligne par directeur | 29 |
| `ceoAwayFollowNone` | écran | {directeur} n’a pas d’objectif | sans objectif | 30 |
| `ceoAwayWatch` | écran | Regarde seulement | sous le tableau | 17 |
| `ceoAwayBtn` | écran | Voir le résultat | bouton | 16 |
| `ceoAwayOk` | écran | ✓ Rien n’a baissé sans toi | résultat bon | 26 |
| `ceoAwayDown` | écran | ✕ {chiffre} en baisse sans toi | résultat mauvais | 30 |
| `ceoAwayOkSay` | Yassine | Tu n’étais pas là, et ça a tenu. | résultat bon | 32 |
| `ceoAwayDownSay` | Yassine | Ça a glissé. Regarde quel objectif manquait. | résultat mauvais | 44 |
| `ceoAwayFire` | écran | {cafe} : problème réglé par {directeur} | si l'alerte a servi | 39 |

## 11. Bilans de semaine

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `ceoSumTitle` | écran | Semaine P{s} | titre | 12 |
| `ceoSumRange` | écran | Prévu : {a} à {b} DH. Constaté : {x} DH. | ventes et marge | 40 |
| `ceoSumRangeNote` | écran | Prévu : {a} à {b}. Constaté : {note} étoiles. | note | 45 |
| `ceoSumSales` | écran | Ventes par café : {ventes} DH | ligne | 29 |
| `ceoSumMargin` | écran | Marge du groupe : {marge} DH | ligne | 28 |
| `ceoSumNote` | écran | Note du groupe : {note} étoiles | ligne | 31 |
| `ceoSumPrime` | écran | Prime versée : {x} DH | ligne | 21 |
| `ceoSumPrimeFix` | écran | Objectif atteint : {prime} DH | détail formule 1 | 29 |
| `ceoSumPrimePart` | écran | {x} DH en plus × {part} ÷ 100 = {y} DH | détail formule 2 | 38 |
| `ceoSumPrimeGreen` | écran | Trois chiffres verts : {primeVert} DH | détail formule 3 | 37 |
| `ceoSumPrimeNo` | écran | Objectif manqué : aucune prime | détail | 30 |
| `ceoSumTeam` | écran | Salaires du siège et des directeurs : {x} DH | ligne | 44 |
| `ceoSumTotal` | écran | Total : {total} DH | bas du compte | 18 |
| `ceoSumBlind` | écran | Non suivi : {chiffre} −{x} | une ligne par chiffre | 26 |
| `ceoSumGood` | Yassine | Trois verts. Tu as dirigé sans courir. | semaine verte | 38 |
| `ceoSumMid` | Yassine | Un chiffre en orange. Creuse celui-là. | un ▲ | 38 |
| `ceoSumBad` | Yassine | Un chiffre en rouge. Choisis-le et regarde. | un ✕ | 43 |
| `ceoSumAllBad` | Yassine | Tout glisse. Reprends un objectif à la fois. | plusieurs ✕ | 44 |
| `ceoSumBtn` | écran | Semaine suivante | bouton | 16 |

## 12. Écran de fin

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `ceoEndTitle` | écran | Tes dix semaines | titre | 16 |
| `ceoEndGrid` | écran | P{s} : ✓ Ventes ✓ Marge ✓ Note | une ligne par semaine (symbole selon l'état) | 30 |
| `ceoEndGreen` | écran | Semaines vertes : {x} sur 10 | total | 28 |
| `ceoEndAway6` | écran | P6 sans toi : {resultat} | semaine sans toi 1 | 24 |
| `ceoEndAway9` | écran | P9 sans toi : {resultat} | semaine sans toi 2 | 24 |
| `ceoEndHeld` | écran | ✓ Tenu | valeur de {resultat} | 6 |
| `ceoEndDropped` | écran | ✕ En baisse | valeur de {resultat} | 11 |
| `ceoEndLesson` | Yassine | Un patron ne fait pas. Il fait faire, et il vérifie. | phrase de fin | 52 |
| `ceoEndGood` | Yassine | But atteint : ton équipe tient sans toi. | but atteint | 40 |
| `ceoEndFew` | Yassine | Sans toi ça tient, mais pas assez de vert. | moins de 8 vertes | 42 |
| `ceoEndAwayBad` | Yassine | Assez de vert, mais ça baisse quand tu pars. | sans toi en baisse | 44 |
| `ceoEndBad` | Yassine | Les chiffres ont glissé. Tu sais quoi suivre maintenant. | deux buts manqués | 56 |
| `ceoEndFatima` | Khalti Fatima | Tu as enfin le temps de venir manger ! | fin, but atteint | 38 |
| `ceoEndFatimaNot` | Khalti Fatima | Passe ce soir. On en parlera tranquillement. | fin, but manqué | 44 |
| `ceoEndLarbi` | Hajj Larbi | Moi aussi, j’ai dû apprendre à lâcher la louche. | fin | 48 |
| `ceoEndRetry` | écran | Rejouer ces semaines | bouton, but manqué | 20 |
| `ceoEndBtn` | écran | Voir la suite | bouton | 13 |
| `ceoNextTitle` | écran | La suite arrive | dernier écran | 15 |
| `ceoNextText` | écran | Bientôt : la Bourse | sous le titre | 19 |
| `ceoNextBtn` | écran | Continuer à jouer | bouton | 17 |

## 13. Erreurs et cas limites

Aucune impasse : chaque message dit quoi faire. La reprise d’une vieille sauvegarde de fin d’histoire 13 est incluse.

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `ceoErrGoal` | écran | Choisis un objectif pour {directeur}. | semaine lancée sans choix | 37 |
| `ceoErrDig` | écran | Choisis un chiffre à creuser. | semaine lancée sans choix | 29 |
| `ceoErrChoice` | écran | Fais ton choix pour continuer. | événement sans réponse | 30 |
| `ceoErrCash` | écran | La caisse ne peut pas payer {x} DH. | choix grisé | 35 |
| `ceoErrRisk` | Yassine | La semaine prochaine, il peut manquer {x} DH. | une semaine avant | 45 |
| `ceoErrNoOrg` | écran | Trop peu de cafés pour cette équipe. | organisation grisée | 36 |
| `ceoErrNoDir` | écran | Plus de directeur ici. Choisis un remplaçant. | départ | 45 |
| `ceoErrReplace` | écran | Nommer {responsable} | bouton | 20 |
| `ceoErrShopShut` | écran | {cafe} : fermé cette semaine, aucun chiffre | café fermé | 43 |
| `ceoErrNoData` | écran | Pas encore de chiffre à comparer | première semaine | 32 |
| `ceoErrUndo` | écran | Changer mon choix | bouton, avant de lancer | 17 |
| `ceoErrRestart` | écran | Recommencer P1 | menu | 14 |
| `ceoErrRestartAsk` | écran | Effacer ces semaines et recommencer ? | confirmation | 37 |
| `ceoErrYes` | écran | Recommencer | confirmation, bouton 1 | 11 |
| `ceoErrNo` | écran | Annuler | confirmation, bouton 2 | 7 |
| `ceoErrSave` | écran | Partie non enregistrée sur ce téléphone. | stockage indisponible | 40 |
| `ceoBackTitle` | écran | Avant de reprendre | titre, vieille sauvegarde | 18 |
| `ceoBackCafe` | Yassine | Tu as tes cafés, ta marque et ton associé. | résumé 1 | 42 |
| `ceoBackCafeAlone` | Yassine | Tu as tes cafés et ta marque. | résumé 1, sans associé | 29 |
| `ceoBackKeep` | écran | Ta caisse et tes comptes sont là. | résumé 2 | 33 |
| `ceoBackNews` | Yassine | Maintenant, il faut diriger sans tout faire. | résumé 3 | 44 |
| `ceoBackBtn` | écran | Voir la suite | bouton | 13 |

## Doutes (à faire relire par un Casablancais)

- « Directeur », « zone », « siège » (question 23) : naturels pour une petite chaîne ?
- « Prime » sur objectif (question 24) : courante, ou mal vue ?
- Meryem, Reda, Samira : prénoms justes, sans cliché ni personne connue ?
- « Tableau de bord » : compris sans penser à la voiture ?
- « Bouder », « donner plus de champ », « lâcher la louche » : dit-on cela ?
- « Creuser » un chiffre : clair à l’oral ?
- « Toi à la plage ? Je n’y crois pas. » (Mouad) : ton juste, héros comme héroïne ?
- « Viens manger » (Khalti Fatima) et « Passe ce soir » : naturels ?
- « Franchisé » : déjà en question 20.
- « Ammi Brahim » (histoire 13) peut parler en P8 : sa phrase sonne-t-elle juste ?

## À trancher (le cahier ne le dit pas)

- **Au siège**, pas de directeur : l’objectif et les événements P2, P5, P7 visent-ils Yassine, un responsable ? Écrit : `{directeur}` = Yassine ; P7 à adapter.
- **Vert, orange, rouge** : seuils des trois chiffres non fixés. « Dans le vert » = les trois en ✓ (écrit ainsi).
- **« Sans qu’ils baissent »** : par rapport à la semaine d’avant, ou simplement rester verts ? Et ces semaines comptent-elles dans les huit ?
- **Marge et ventes** : ventes par café (moyenne), marge du groupe en DH, note moyenne : à confirmer.
- **Dix cafés** : franchisés compris ? Sur un café franchisé, seul le conseil est écrit.
- **Directeurs** : trois en quartier et en métier ; lien entre un prénom et une zone ou un poste libre.
- **Associé** : on peut l’avoir refusé à l’histoire 13. Écrit : `ceoP8Say2` (M. Bennis). La confiance garde les trois niveaux de l’histoire 13.
- **« Siège »** : à l’histoire 13, le fonds demande « un siège » (une place au vote). Ici, c’est le bureau. Garder les deux ?
- **Choix P2, P3, P5, P7, P8** et formules de P4 : proposés par le rédacteur.
- **Prêt de famille** : les textes d’aide des histoires précédentes sont supposés repris par le moteur.

## Compte

**304 textes, 1537 mots.** Plus de 62 caractères : 0. Longueur maximale : 62.
