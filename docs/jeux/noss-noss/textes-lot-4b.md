# Noss-Noss : textes du lot 4, séance 4b « Un deuxième café »

**État : proposition, à relire par le propriétaire.** Sources : `lot-3.md` (séance 4b), `textes-lot-4a.md`, `textes-lot-3d.md`, `histoire.md`, `validation-proprietaire.md`.

Conventions de 4a : « écran » = interface ; `{nom}` = Imane, Hamza ou Si Driss ; `responsable` (colonne « qui parle ») = `{nom}` ou la recrue, sans accord ; « car. » = caractères, variables non remplacées. Suffixes `Soumaya`, `Pelvoux`, `Calif`, `Kiosk` = le lieu. `…Opt` = titre d’un choix, `…Cost` et `…Plan` = ses sous-lignes. M. Bennis vouvoie. « Café 1 » = le local actuel, « café 2 » = le nouveau.
Variables : `{a}`, `{b}` = bas et haut d’une fourchette ; `{porte}`, `{materiel}`, `{avance}`, `{ouverture}` (leur somme), `{caisse}`, `{reste}` (caisse − ouverture), `{manque}` ; `{echeance}` ; `{loyer}`, `{paie}`, `{plafond}`, `{prix}` = montants en dirhams entiers ; `{reste1}`, `{reste2}`, `{total}` = résultat d’une colonne ou des deux (négatif affiché avec « − ») ; `{x}`, `{y}` = autres montants ; `{n1}`, `{n2}` = semaines de suite (0 à 4) ; `{cafe}`, `{fort}`, `{faible}` = 1 ou 2 ; `{maniere}` = Prudent, Vendeur ou Économe.

## 1. Annonces, deux semaines avant

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `twoAnn2` | Yassine | La semaine prochaine, Hajj Larbi a une nouvelle pour toi. | fin de la semaine A−2 | 57 |
| `twoAnn2Why` | Yassine | Un café qui perd se cache derrière un café qui gagne. | à la suite | 53 |
| `twoAnn1Larbi` | Hajj Larbi | Un local se libère. J’ai pensé à toi. | fin de la semaine A−1 | 37 |
| `twoAnn1Yas` | Yassine | La semaine prochaine, on calcule avant de dire oui. | à la suite | 51 |
| `twoAnnAccounts` | Yassine | Deux cafés, ce sera deux comptes. Je te montrerai. | à la suite | 50 |

## 2. Ouverture et but

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `twoOpenTitle` | écran | Un deuxième café | titre | 16 |
| `twoOpenLarbi` | Hajj Larbi | Le local est libre. Un voisin qui grandit, ça me plaît. | premier message | 55 |
| `twoOpenProblem` | écran | Tu ne peux pas être aux deux comptoirs. | problème | 39 |
| `twoOpenGoal` | écran | But : deux cafés qui gagnent chacun leur vie. | but | 45 |
| `twoOpenGoalHow` | écran | Dans chacun, il reste de l’argent 4 semaines de suite. | but, suite | 54 |
| `twoOpenWeeks` | écran | Tu as 10 semaines. | sous le but | 18 |
| `twoOpenNew` | Yassine | Une seule chose change : un compte pour chaque café. | à la suite | 52 |
| `twoOpenColumns` | Yassine | Deux colonnes, une par café, puis le total. | à la suite | 43 |
| `twoOpenManager` | Yassine | Là où tu n’es pas, quelqu’un décide à ta place. | à la suite | 47 |
| `twoOpenWord` | Yassine | Un responsable, c’est la personne qui tient un café sans toi. | à la suite | 56 |
| `twoOpenBtn` | écran | Faire le calcul | bouton | 15 |

## 3. Le calcul de Yassine

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `twoCalcTitle` | écran | Ouvrir, ça coûte ? | titre | 18 |
| `twoCalcKey` | Yassine | Le sarout (pas-de-porte) : {porte} DH, pour avoir le local. | ligne 1 | 50 |
| `twoCalcGear` | Yassine | Le matériel : {materiel} DH. | ligne 2 | 28 |
| `twoCalcAhead` | Yassine | Quatre semaines de charges d’avance : {avance} DH. | ligne 3 | 50 |
| `twoCalcAheadWhy` | Yassine | Les charges : loyer, électricité, salaires. Ils tombent même sans clients. | sous la ligne 3 | 74 |
| `twoCalcTotal` | Yassine | En tout, il faut {ouverture} DH. | total | 32 |
| `twoCalcCash` | Yassine | En caisse, tu as {caisse} DH. | sous le total | 29 |
| `twoCalcLeft` | Yassine | Après l’ouverture, il te reste {reste} DH. | si la caisse suffit | 42 |
| `twoCalcShort` | Yassine | Il manque {manque} DH. On attend, rien ne presse. | si la caisse ne suffit pas | 49 |
| `twoCalcDueKeep` | Yassine | {echeance} DH restent de côté pour la banque. | crédit en cours | 45 |
| `twoCalcDueRule` | Yassine | On n’ouvre pas avec l’argent des échéances. | crédit en cours | 43 |
| `twoCalcDueColumn` | Yassine | L’échéance reste dans la colonne du café 1. | crédit en cours | 43 |
| `twoCalcDueDone` | Yassine | Le crédit est soldé : il est entièrement remboursé. | crédit soldé | 51 |
| `twoCalcNoLoan` | Yassine | Pas d’échéance à la banque. Seules tes charges comptent. | sans crédit | 56 |
| `twoCalcRule` | Yassine | Garde de quoi tenir si le début est lent. | conclusion | 41 |
| `twoCalcBtn` | écran | Voir les lieux | bouton, caisse suffisante | 14 |
| `twoCalcWaitBtn` | écran | Mettre de côté | bouton, caisse insuffisante | 14 |

## 4. Trois emplacements

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `twoSpotTitle` | écran | Où ouvrir ? | titre | 11 |
| `twoSpotSame` | écran | Mêmes clients | étiquette, avec un symbole | 13 |
| `twoSpotOther` | écran | Autres clients | étiquette, avec un autre symbole | 14 |
| `twoSpotSameHelp` | Yassine | Mêmes clients : les deux cafés se les partagent. | première fois | 48 |
| `twoSpotOtherHelp` | Yassine | Autres clients : les deux cafés se complètent. | première fois | 46 |
| `twoSpotSoumayaOpt` | écran | Rue Soumaya | choix, titre | 11 |
| `twoSpotSoumayaSub` | écran | Derb Ghallef. On compte chaque dirham. | choix, sous-ligne | 38 |
| `twoSpotPelvouxOpt` | écran | Rue Pelvoux | choix, titre | 11 |
| `twoSpotPelvouxSub` | écran | Maârif. Matins pressés, après-midi bavards. | choix, sous-ligne | 43 |
| `twoSpotCalifOpt` | écran | Californie | choix, titre | 10 |
| `twoSpotCalifSub` | écran | Gros loyer. Les clients restent assis. | choix, sous-ligne | 38 |
| `twoSpotKioskOpt` | écran | Kiosque Casa-Port | choix, titre | 17 |
| `twoSpotKioskSub` | écran | À la gare. Foule le matin, vide le soir. | choix, sous-ligne | 40 |
| `twoSpotKioskWord` | Yassine | Un kiosque, c’est un petit comptoir, sans salle. | sous le kiosque | 48 |
| `twoSpotRent` | écran | Loyer : {loyer} DH par semaine | chaque choix, coût | 30 |
| `twoSpotOpenCost` | écran | Ouverture : {ouverture} DH | chaque choix, coût | 26 |
| `twoSpotPlan` | écran | Prévu : ventes {a} à {b} DH | chaque choix, prévu | 27 |
| `twoSpotEffect1` | écran | Café 1 : ventes {a} à {b} DH | chaque choix, effet sur le premier | 28 |
| `twoSpotBtn` | écran | Essayer à blanc | bouton | 15 |

## 5. La semaine à blanc

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `twoDryBanner` | écran | Semaine porte ouverte | bandeau | 21 |
| `twoDryExplain` | Yassine | On essaie une semaine. Aucun dirham ne sort de la caisse. | avant | 57 |
| `twoDryNotSigned` | Yassine | Rien n’est signé. Tu peux renoncer sans frais. | à la suite | 46 |
| `twoDryRange1` | écran | Café 1 : reste entre {a} et {b} DH | colonne 1, prévu | 34 |
| `twoDryRange2` | écran | Café 2 : reste entre {a} et {b} DH | colonne 2, prévu | 34 |
| `twoDryResult` | écran | À blanc : café 1 {reste1} DH, café 2 {reste2} DH | constat | 48 |
| `twoDryGood` | Yassine | Les deux colonnes gagnent à blanc. Ce n’est pas une promesse. | les deux positives | 61 |
| `twoDryWeak` | Yassine | Une colonne perd à blanc. Regarde-la bien avant de signer. | une négative | 58 |
| `twoDryBad` | Yassine | Les deux colonnes perdent. Essaie un autre lieu, ou attends. | les deux négatives | 60 |
| `twoDrySignOpt` | écran | Signer | bouton 1 | 6 |
| `twoDryBackOpt` | écran | Changer de lieu | bouton 2 | 15 |
| `twoDryQuitOpt` | écran | Renoncer | bouton 3 | 8 |
| `twoDryQuit` | Hajj Larbi | Pas de souci. Aucun frais. On reste voisins. | après « Renoncer » | 44 |
| `twoDrySigned` | Hajj Larbi | C’est à toi. Que ça marche bien ! | après « Signer » | 33 |
| `twoDryPaid` | écran | Ouverture payée : {ouverture} DH. | après « Signer » | 33 |
| `twoDryAnnHalf` | Yassine | La première semaine, la moitié des habitués viendra seulement. | avant D1 | 62 |

## 6. Décision 1 : où tu es

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `twoHereTitle` | écran | Où es-tu ? | titre | 10 |
| `twoHereFirst` | Yassine | Où tu es, tes réglages s’appliquent. Ailleurs, le responsable décide. | première fois | 64 |
| `twoHereWord` | Yassine | Les réglages : tes choix de prix, de carte et de stock. | à la suite | 55 |
| `twoHereOneOpt` | écran | Au café 1 | choix 1 | 9 |
| `twoHereOneCost` | écran | Café 2 sans toi | coût | 15 |
| `twoHereTwoOpt` | écran | Au café 2 | choix 2 | 9 |
| `twoHereTwoCost` | écran | Café 1 sans toi | coût | 15 |
| `twoHereHalfOpt` | écran | Moitié-moitié | choix 3 | 13 |
| `twoHereHalfCost` | écran | Les deux te voient, mais tu fatigues | coût | 36 |
| `twoHerePlan` | écran | Prévu : total {a} à {b} DH | prévu, chaque choix | 26 |
| `twoHereTired` | Yassine | Courir entre les deux fatigue. Le service ralentit. | fatigue appliquée | 51 |
| `twoHereTiredBadge` | écran | Fatigue : service ralenti | bandeau, avec un symbole | 25 |
| `twoHereSoon` | Yassine | Encore une semaine à courir, et tu serviras moins vite. | avant la fatigue | 55 |
| `twoHereSame` | Khalti Fatima | Et l’autre café ? Va le voir un peu. | 3 semaines au même café | 36 |

## 7. Décision 2 : le responsable

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `twoMgrTitle` | écran | Le responsable | titre | 9 |
| `twoMgrFirst` | Yassine | Choisis qui tient le café où tu n’es pas. | première fois | 41 |
| `twoMgrNomOpt` | écran | {nom} | choix 1, avec employé | 5 |
| `twoMgrNomSub` | écran | Connaît la maison, moins cher | sous-ligne | 29 |
| `twoMgrProOpt` | écran | Une recrue | choix 2 | 10 |
| `twoMgrProSub` | écran | A déjà tenu un café, plus cher, sûr | sous-ligne | 35 |
| `twoMgrNoneOpt` | écran | Personne | choix 3 | 8 |
| `twoMgrNoneSub` | écran | Le café ferme l’après-midi | sous-ligne | 26 |
| `twoMgrCost` | écran | Paie : {paie} DH par semaine | choix 1 et 2, coût | 28 |
| `twoMgrNoneCost` | écran | Aucune paie | choix 3, coût | 11 |
| `twoMgrPlan` | écran | Prévu : ce café, reste {a} à {b} DH | prévu, chaque choix | 35 |
| `twoMgrNomYes` | {nom} | Je connais la maison, chef. Je m’en occupe. | après le choix 1 | 43 |
| `twoMgrProYes` | responsable | Bonjour. Dites-moi les règles de la maison, je les suivrai. | après le choix 2 | 59 |
| `twoMgrNoneSay` | Yassine | L’après-midi, ce café sera fermé. Ses charges tombent quand même. | après le choix 3 | 65 |
| `twoMgrNoTrain` | Yassine | Sans employé formé : une recrue, ou personne. | sans employé, à la place du choix 1 | 45 |
| `twoMgrReplace` | Yassine | {nom} va tenir le café {cafe}. L’autre perd son aide. | après choix 1, si l’autre café perd son aide | 53 |

## 8. Fiches des trois manières

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `twoWayLabel` | écran | Sa manière | titre de la fiche | 10 |
| `twoWayHelp` | Yassine | Sa manière dit comment le responsable décide sans toi. | première fiche | 49 |
| `twoWayCarefulName` | écran | Prudent | manière 1 | 7 |
| `twoWayCarefulDo` | écran | Commande peu, garde la caisse. | fiche 1, ce qu’il fait | 30 |
| `twoWayCarefulRisk` | écran | Risque : il manque parfois du stock. | fiche 1, défaut | 36 |
| `twoWaySellName` | écran | Vendeur | manière 2 | 7 |
| `twoWaySellDo` | écran | Propose des offres, attire du monde. | fiche 2, ce qu’il fait | 36 |
| `twoWaySellRisk` | écran | Risque : des restes et moins de marge. | fiche 2, défaut | 38 |
| `twoWayThriftName` | écran | Économe | manière 3 | 7 |
| `twoWayThriftDo` | écran | Coupe les dépenses qu’il peut. | fiche 3, ce qu’il fait | 30 |
| `twoWayThriftRisk` | écran | Risque : les clients attendent plus. | fiche 3, défaut | 36 |
| `twoWayMargin` | Yassine | La marge : ce qui reste d’une vente, coût enlevé. | sous la fiche 2 | 49 |
| `twoWayApplied` | écran | Sans toi, ce café a suivi : {maniere}. | bilan, café sans toi | 38 |

## 9. Semaines D1 à D4

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `twoD1Scene` | écran | Ouverture : la moitié des habitués seulement. | bandeau de D1 | 45 |
| `twoD1Say` | Khalti Fatima | Une deuxième porte ! Je viendrai boire un thé. | début de D1 | 46 |
| `twoD1Grow` | Yassine | Ce début est calme, c’est prévu. Ils arrivent peu à peu. | bilan de D1 | 56 |
| `twoD2Scene` | Mouad | Voisin de deux quartiers, maintenant ? Tu vas user tes chaussures. | début de D2, héros | 66 |
| `twoD2SceneF` | Mouad | Voisine de deux quartiers, maintenant ? Tu vas user tes chaussures. | début de D2, héroïne | 67 |
| `twoD2Ann` | responsable | La semaine prochaine, il me faudra une règle écrite. | fin de D2, avec responsable | 52 |
| `twoD2AnnNone` | Yassine | La semaine prochaine, on écrit une règle pour la maison. | fin de D2, personne | 56 |
| `twoD3Say` | responsable | Quand vous n’êtes pas là, je fais comment ? | début de D3, avec responsable | 43 |
| `twoD3SayNone` | Yassine | Une règle écrite, ça évite de décider deux fois. | début de D3, personne | 48 |
| `twoRuleTitle` | écran | La règle écrite | décision, titre | 15 |
| `twoRuleHint` | écran | Choisis une règle. Effet la semaine prochaine. | sous le titre | 46 |
| `twoRulePriceOpt` | écran | Prix affichés | choix 1 | 13 |
| `twoRulePriceCost` | écran | Personne ne change les prix | coût | 27 |
| `twoRulePricePlan` | écran | Prévu : ventes {a} à {b} DH | prévu | 27 |
| `twoRuleTabOpt` | écran | Crédit limité | choix 2 | 13 |
| `twoRuleTabCost` | écran | Un client doit {plafond} DH au plus | coût | 35 |
| `twoRuleTabPlan` | écran | Prévu : encaissé {a} à {b} DH | prévu | 29 |
| `twoRuleTabWord` | Yassine | Le crédit client : il boit aujourd’hui et paie plus tard. | sous le choix 2 | 57 |
| `twoRuleBreakOpt` | écran | Casse notée | choix 3 | 11 |
| `twoRuleBreakCost` | écran | Un moment chaque soir pour noter | coût | 32 |
| `twoRuleBreakPlan` | écran | Prévu : casse {a} à {b} DH | prévu | 26 |
| `twoRuleSet` | écran | Règle écrite. Effet la semaine prochaine. | après le choix | 41 |
| `twoD3Ann` | Yassine | La semaine prochaine, on regarde les deux colonnes de près. | fin de D3 | 59 |
| `twoRulePriceDone` | écran | Prix tenus : ventes {x} DH. | bilan de D4 | 27 |
| `twoRuleTabDone` | écran | Crédit limité : {x} DH encore à encaisser. | bilan de D4 | 42 |
| `twoRuleBreakDone` | écran | Casse notée : {x} DH cette semaine. | bilan de D4 | 35 |
| `twoD4Look` | Yassine | Café 1 : {reste1} DH. Café 2 : {reste2} DH. | début de D4 | 43 |
| `twoD4Pays` | Yassine | Le café {fort} paie pour le café {faible} : {x} DH. | une colonne négative | 51 |
| `twoD4Hidden` | Yassine | Le total reste positif, mais une colonne perd. | total positif, une négative | 46 |
| `twoD4Both` | Yassine | Les deux gagnent. Regarde quand même chacun à part. | les deux positives | 51 |
| `twoD4None` | Yassine | Les deux perdent. Il faut changer un choix. | les deux négatives | 43 |

## 10. D5 : la rupture de stock

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `twoD4Ann` | Yassine | La semaine prochaine, le café {cafe} risque de manquer de stock. | fin de D4 | 64 |
| `twoD4AnnWord` | Yassine | Une rupture : il ne reste plus rien à vendre. | à la suite | 45 |
| `twoD5Say` | responsable | Il ne reste presque rien pour la semaine. | début de D5, avec responsable | 41 |
| `twoD5SayNone` | Mouad | Ta réserve est presque vide dans ce café. | début de D5, personne | 41 |
| `twoStockTitle` | écran | Rupture de stock | décision, titre | 16 |
| `twoStockLendOpt` | écran | Prendre à côté | choix 1 | 14 |
| `twoStockLendCost` | écran | L’autre café prête {x} DH de stock | coût | 34 |
| `twoStockLendPlan` | écran | Prévu : total {a} à {b} DH | prévu | 26 |
| `twoStockBuyOpt` | écran | Acheter cher | choix 2 | 12 |
| `twoStockBuyCost` | écran | {x} DH, soit {y} DH de plus | coût | 27 |
| `twoStockBuyPlan` | écran | Prévu : total {a} à {b} DH | prévu | 26 |
| `twoStockNoneOpt` | écran | Tenir sans | choix 3 | 10 |
| `twoStockNoneCost` | écran | Rien à payer, des ventes perdues | coût | 32 |
| `twoStockNonePlan` | écran | Prévu : total {a} à {b} DH | prévu | 26 |
| `twoStockLendNote` | écran | Prêté par le café {cafe} : {x} DH de stock | les deux comptes | 42 |
| `twoStockNoLend` | écran | L’autre café n’a pas assez de stock. | choix 1 grisé | 36 |
| `twoStockNoCash` | écran | La caisse ne peut pas payer {x} DH. | choix 2 grisé | 35 |

## 11. D6 : le responsable a décidé

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `twoD5AnnCareful` | responsable | La semaine prochaine, je commanderai moins. Mieux vaut être prudent. | fin de D5, prudent | 68 |
| `twoD5AnnSell` | responsable | La semaine prochaine, j’ai une idée d’offre. Ça va attirer. | fin de D5, vendeur | 59 |
| `twoD5AnnThrift` | responsable | La semaine prochaine, je vais réduire une dépense. | fin de D5, économe | 50 |
| `twoD5AnnNone` | Yassine | Personne ne décide là-bas. Passe voir la semaine prochaine. | fin de D5, personne | 59 |
| `twoD6Careful` | responsable | J’ai réduit la commande de {x} DH. | début de D6, prudent | 34 |
| `twoD6Sell` | responsable | J’ai lancé le deuxième verre moins cher. | début de D6, vendeur | 40 |
| `twoD6Thrift` | responsable | J’ai coupé une lampe et la télé : {x} DH gagnés. | début de D6, économe | 48 |
| `twoD6None` | Mouad | L’après-midi, des gens ont trouvé le rideau baissé. | début de D6, personne | 51 |
| `twoD6Title` | écran | Sa décision | décision, titre | 11 |
| `twoD6KeepOpt` | écran | Garder | choix 1 | 6 |
| `twoD6KeepCost` | écran | La décision reste | coût | 17 |
| `twoD6UndoOpt` | écran | Défaire | choix 2 | 7 |
| `twoD6UndoCost` | écran | Gratuit cette première fois | coût | 27 |
| `twoD6Plan` | écran | Prévu : ce café, {a} à {b} DH | prévu, chaque choix | 29 |
| `twoD6Free` | Yassine | La première fois, défaire ne coûte rien. | avant le choix | 40 |
| `twoD6KeepSay` | responsable | Merci de me faire confiance. | après « Garder » | 28 |
| `twoD6UndoSay` | responsable | Compris. Je remets comme avant. | après « Défaire » | 31 |

## 12. D7 à D10

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `twoD6Ann` | Yassine | La semaine prochaine, rien de neuf. Tiens ton rythme. | fin de D6 | 53 |
| `twoD7Scene` | client | J’ai pris un café à votre autre adresse ! | début de D7 | 41 |
| `twoD7Ann` | Mouad | La semaine prochaine, ce sera calme du côté du café {cafe}. | fin de D7 | 59 |
| `twoD7Calc` | Yassine | Là-bas, entre {a} et {b} clients. L’autre ne change pas. | sous l’annonce | 56 |
| `twoD8Scene` | écran | Semaine creuse au café {cafe}. | bandeau de D8 | 30 |
| `twoD8Say` | Yassine | Une semaine creuse, ça arrive. Regarde sa colonne. | début de D8 | 50 |
| `twoD8Ann` | Mouad | La semaine prochaine, je passe te parler d’un de tes cafés. | fin de D8 | 59 |
| `twoOfferSay` | Mouad | Ton café {faible}, je peux le reprendre. {prix} DH. | début de D9 | 51 |
| `twoOfferFree` | Mouad | C’est toi qui vois. Si c’est non, on reste amis. | à la suite | 48 |
| `twoOfferCalc` | Yassine | Sur ses quatre dernières semaines : {x} DH au total. | sous l’offre, gain | 52 |
| `twoOfferCalcLoss` | Yassine | Sur ses quatre dernières semaines, il a perdu {x} DH. | sous l’offre, perte | 53 |
| `twoOfferGoal` | Yassine | Avec un seul café, le but des deux sera manqué. | avant le choix | 47 |
| `twoOfferTitle` | écran | L’offre de Mouad | titre | 16 |
| `twoSellOpt` | écran | Vendre | choix 1 | 6 |
| `twoSellCost` | écran | Tu reçois {prix} DH | coût | 19 |
| `twoSellPlan` | écran | Prévu : un café, {a} à {b} DH | prévu | 29 |
| `twoKeepOpt` | écran | Garder | choix 2 | 6 |
| `twoKeepCost` | écran | Ses charges continuent | coût | 22 |
| `twoKeepPlan` | écran | Prévu : total {a} à {b} DH | prévu | 26 |
| `twoCloseOpt` | écran | Fermer | choix 3 | 6 |
| `twoCloseCost` | écran | Rien reçu, ses charges s’arrêtent | coût | 33 |
| `twoClosePlan` | écran | Prévu : un café, {a} à {b} DH | prévu | 29 |
| `twoSellSay` | Mouad | Marché conclu. {prix} DH, les voilà. | après « Vendre » | 36 |
| `twoKeepSay` | Mouad | Très bien. Je te souhaite de le faire tourner. | après « Garder » | 46 |
| `twoCloseSay` | Khalti Fatima | Fermer une porte, ce n’est pas tout perdre. | après « Fermer » | 43 |
| `twoCloseNom` | {nom} | Je reviens avec vous à l’autre café, chef ? | si le responsable était {nom} | 43 |
| `twoD9Ann` | Yassine | La semaine prochaine, c’est le bilan. | fin de D9 | 37 |
| `twoD10Scene` | Yassine | Dix semaines. Posons les deux colonnes. | début de D10 | 39 |

## 13. Bilans de semaine, deux colonnes

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `twoSumTitle` | écran | Ta semaine | titre | 10 |
| `twoColOne` | écran | Café 1 | colonne 1 | 6 |
| `twoColTwo` | écran | Café 2 | colonne 2 | 6 |
| `twoColTotal` | écran | Total | total | 5 |
| `twoColHere` | écran | Tu y étais | sous la colonne, avec un symbole | 10 |
| `twoColAway` | écran | Sans toi | sous la colonne, avec un symbole | 8 |
| `twoColHalf` | écran | Moitié avec toi | sous les deux colonnes | 15 |
| `twoColClosed` | écran | Fermé | colonne d’un café fermé | 5 |
| `twoColSold` | écran | Vendu | colonne d’un café vendu | 5 |
| `twoAccManager` | écran | − Responsable | nouvelle ligne | 8 |
| `twoAccDue` | écran | − Échéance banque | colonne 1, crédit en cours | 17 |
| `twoAccDueDone` | écran | Crédit soldé | colonne 1, dernière échéance payée | 12 |
| `twoAccTotalHelp` | Yassine | Café 1 plus café 2 : c’est ta caisse. | premier bilan | 37 |
| `twoAccLoss` | écran | Il manque {x} DH | bas d’une colonne négative, avec un symbole | 16 |
| `twoAccGain` | écran | Reste {x} DH | bas d’une colonne positive, avec un symbole | 12 |
| `twoAccCover` | écran | Le café {fort} couvre {x} DH. | sous les colonnes | 29 |
| `twoAccRange` | écran | Prévu : {a} à {b} DH. Constaté : {x} DH. | chaque colonne et total | 40 |
| `twoAccStreak1` | écran | Café 1 : {n1} semaines sur 4 | suivi du but | 28 |
| `twoAccStreak2` | écran | Café 2 : {n2} semaines sur 4 | suivi du but | 28 |
| `twoAccStreakLost` | Yassine | Une semaine perdue : le compte repart de zéro. | série cassée | 46 |
| `twoAccStreakWin` | Yassine | Quatre semaines de suite, des deux côtés. But atteint ! | but atteint avant D10 | 55 |
| `twoSumGood` | Yassine | Les deux cafés ont payé leurs charges. | verdict, bon | 38 |
| `twoSumMid` | Yassine | Un café gagne, l’autre perd. Regarde pourquoi. | verdict, moyen | 46 |
| `twoSumBad` | Yassine | Les deux ont perdu. Un autre choix peut aider. | verdict, mauvais | 46 |

## 14. Écran de fin

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `twoEndTitle` | écran | Tes deux cafés | titre | 14 |
| `twoEndWeeks` | écran | Sur dix semaines | sous le titre | 16 |
| `twoEndColWin` | écran | Celui qui gagne | étiquette, avec un symbole | 15 |
| `twoEndColCost` | écran | Celui qui coûte | étiquette, avec un autre symbole | 15 |
| `twoEndAmount` | écran | {x} DH | sous chaque colonne | 6 |
| `twoEndTotal` | écran | Total : {total} DH | sous les colonnes | 18 |
| `twoEndLesson` | Yassine | Deux cafés, c’est d’abord deux comptes. | phrase de fin | 39 |
| `twoEndGood` | Yassine | But atteint : chacun de tes cafés gagne sa vie. | but atteint | 47 |
| `twoEndBothWin` | Yassine | Aucun ne coûte. Il manquait des semaines de suite. | deux positifs, but manqué | 50 |
| `twoEndMid` | Yassine | Le total tient, mais un café vit sur l’autre. | une colonne négative | 45 |
| `twoEndBad` | Yassine | Les deux ont coûté. Tu sais maintenant où regarder. | deux négatives | 51 |
| `twoEndSold` | Yassine | Un café vendu : {prix} DH reçus. Le compte est clair. | vendu | 53 |
| `twoEndClosed` | Yassine | Un café fermé : ses charges ne tombent plus. | fermé | 44 |
| `twoEndGiveUp` | Yassine | Tu as renoncé sans frais. Un seul café, bien tenu. | renoncement | 50 |
| `twoEndFatima` | Khalti Fatima | Deux portes ! Ne m’oublie pas entre les deux. | fin, but atteint | 45 |
| `twoEndFatimaNot` | Khalti Fatima | Passe manger ce soir. On en parlera tranquillement. | fin, but manqué | 51 |
| `twoEndLarbi` | Hajj Larbi | Tu tiens bien ta rue. Et même deux. | fin, but atteint | 35 |
| `twoEndBtn` | écran | Voir la suite | bouton | 13 |
| `twoNextTitle` | écran | La suite arrive | dernier écran | 15 |
| `twoNextText` | écran | Bientôt : une marque | sous le titre | 20 |
| `twoNextBtn` | écran | Continuer à jouer | bouton | 17 |

## 15. Erreurs et cas limites

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `twoErrBoth` | écran | Fais tes deux choix pour continuer. | bouton de fin de semaine, choix manquant | 35 |
| `twoErrCash` | écran | La caisse ne peut pas payer {x} DH. | tout choix grisé | 35 |
| `twoErrWage` | Yassine | La caisse sera juste pour la paie de {paie} DH. | annonce, une semaine avant | 47 |
| `twoErrWageGone` | responsable | Sans paie assurée, je préfère m’arrêter. Bonne continuation. | semaine suivante, caisse insuffisante | 60 |
| `twoErrRisk` | Yassine | Il manquera peut-être {x} DH pour les charges. | annonce, avant de valider | 46 |
| `twoErrDue` | M. Bennis | Il manque {x} DH pour l’échéance de cette semaine. | crédit en cours | 50 |
| `twoErrDueSafe` | M. Bennis | Rien ne sera saisi aujourd’hui. Vous avez la semaine. | à la suite | 53 |
| `twoErrHelp` | Khalti Fatima | Je te prête {x} DH. Sans frais, sans intérêt. | aide de famille | 45 |
| `twoErrHelpBack` | Khalti Fatima | Tu me rends quand tu peux. | à la suite | 26 |
| `twoErrHelpOwed` | Khalti Fatima | Tu me dois encore. Cette fois, je donne {x} DH. | plafond de confiance atteint en partie | 47 |
| `twoErrHelpNo` | Khalti Fatima | Je ne peux pas plus. Parlons de fermer un café. | plus d’aide de famille | 47 |
| `twoErrLoanAcc` | écran | Prêt de Khalti : {x} DH, sans frais | compte | 35 |
| `twoErrNomLeave` | {nom} | Chef, je cherche ailleurs. Je reste encore une semaine. | moral bas, responsable {nom} | 55 |
| `twoErrNomGone` | écran | {nom} est parti du café {cafe}. Choisis un responsable. | semaine suivante, employé homme | 50 |
| `twoErrNomGoneF` | écran | {nom} est partie du café {cafe}. Choisis un responsable. | semaine suivante, employée | 51 |
| `twoErrSave` | écran | Partie non enregistrée sur ce téléphone. | stockage indisponible | 40 |

## 16. Variantes : employé, crédit

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `twoVarNomOpen` | {nom} | Deux cafés, chef ? Je suis là si vous voulez. | ouverture, avec employé | 45 |
| `twoVarAloneOpen` | Mouad | Deux cafés et deux bras ? Il te faudra du monde. | ouverture, sans employé | 48 |
| `twoVarNomHere` | {nom} | Allez-y tranquille, chef. Je connais nos habitués. | tu es ailleurs, {nom} responsable | 50 |
| `twoVarAloneHere` | Yassine | Sans aide, là où tu n’es pas : recrue ou fermeture. | première semaine, sans employé | 51 |
| `twoVarNomStay` | {nom} | Ici, ça roule, chef. L’autre café, comment ça va ? | {nom} reste au café 1 | 50 |
| `twoVarDueOpen` | Yassine | Le crédit court encore : {echeance} DH par semaine, café 1. | ouverture, crédit en cours | 59 |
| `twoVarDueLeft` | écran | Reste à rendre : {x} DH | bilan, crédit en cours | 23 |
| `twoVarDueLast` | M. Bennis | Dernière échéance reçue. Votre crédit est soldé. | dernière échéance | 48 |
| `twoVarDoneOpen` | Yassine | Crédit soldé. Chaque colonne ne porte que ses charges. | ouverture, crédit soldé | 54 |

## 17. Reprise d’une sauvegarde de fin de 4a

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `twoBackTitle` | écran | Avant de reprendre | titre | 18 |
| `twoBackOne` | Yassine | La salle est ouverte et ton premier café tourne. | salle ouverte | 48 |
| `twoBackWait` | Yassine | Tu as mis de côté, et ton café tourne. | offre Attendre | 38 |
| `twoBackKeep` | écran | Ta caisse et ta carte sont là. | résumé 2 | 30 |
| `twoBackNews` | Hajj Larbi | Un local se libère. J’ai pensé à toi. | résumé 3 | 37 |
| `twoBackBtn` | écran | Voir la suite | bouton | 13 |

## Doutes (à faire relire par un Casablancais)

- « Pas-de-porte » : mot courant à Casa, ou dit-on « le sarout » (la clé) ?
- « Responsable » (question 14 du cahier) ou « responsable » ?
- « Kiosque » à la gare de Casa-Port (question 13) : crédible, et autorisé à cet endroit ?
- « Derb Ghallef. On compte chaque dirham. » et « Maârif. Matins pressés, après-midi bavards. » : justes, sans cliché ?
- « Le rideau baissé », « Marché conclu », « Ici, ça roule », « soldé » : oral naturel et compris ?
- « Voisin de deux quartiers » : Mouad peut-il encore dire « voisin » ? « User tes chaussures » : se dit ?
- « Crédit limité » : on dit peut-être plutôt « le carnet » pour le crédit aux clients.
- « Deuxième verre moins cher », « une lampe et la télé » : décisions crédibles d’un responsable ?
- Hajj Larbi bienveillant envers un voisin qui grandit : cohérent avec son rôle de concurrent ?
- « Chef » adressé à une héroïne (question ouverte depuis 3b).

## À trancher (le cahier ne le dit pas)

- **Manières** : qui a laquelle ? L’employé, la recrue, chacun selon son prénom, ou tirée au sort ?
- **Paie du responsable** : la ligne « − Responsable » s’ajoute-t-elle à « − Salaire » ? `{nom}` responsable quitte-t-il le café 1 ?
- **Règle écrite** : une règle parmi trois (écrit ainsi) ou un réglage pour chacune ?
- **« Ta part »** : sous le total, ou dans la colonne du café 1 ? Le texte réutilise `prtAccPart` sans le placer.
- **Total = caisse** : pas-de-porte, matériel et avance ne sont dans aucune colonne hebdomadaire. À montrer à part.
- **But** : positif « quatre semaines de suite » n’importe quand, ou les semaines 7 à 10 ? Écrit : n’importe quand.
- **Vente ou fermeture** en D9 : le but devient impossible (`twoOfferGoal`). Le café 1 peut-il être le plus faible, avec un crédit en cours ?
- **Offre de Mouad** : un épicier a-t-il de quoi reprendre un café ? Si les deux gagnent, l’offre a-t-elle lieu ?
- **Renoncer** après la semaine à blanc : le chapitre finit-il, ou peut-on revenir (écrit : `twoEndGiveUp`) ?
- **Caisse insuffisante** : « Mettre de côté » suppose des semaines d’attente non décrites au cahier.
- **Défaire** en D6 : seule décision du responsable du chapitre, ou d’autres plus tard, avec un coût ?
- **Échecs** (paie, plafond de la famille, départ du responsable) : textes écrits par prudence, règles à confirmer.

## Compte

**280 textes, 1778 mots.** Plus de 75 caractères : 0. Boutons et titres de choix : 22 au plus. Titres d’écran : 20 au plus.
