# Noss-Noss : textes du lot 2, séance 2a « la clé et le loyer »

**État : proposition, à relire par le propriétaire.** 200 textes. Rien n’est codé.
Sources : `lot-2.md` (A à D, les sept premières journées), `histoire.md`, `parcours.md` section 3, table `TXT` du jeu.

**Prénom nouveau, à confirmer : Si Abdellah**, le bailleur. Aucun autre.

« écran » désigne un texte d’interface, « client » un client sans nom. `{x}`, `{y}`, `{a}`, `{b}`, `{c}` : valeurs calculées par le jeu. « car. » : nombre de caractères, variables non remplacées.
Accords selon le genre : clés finissant par `H` (héros) et `F` (héroïne). « Tu es prêt / prête pour un local » existe déjà (`ui.ready`).
Textes à la place d’un nom (`shopSoumaya*`, `shopPelvoux*`, `shopTowers*`) : une fiche par local.

## À faire valider par un Casablancais

- **Lieux** : rue Soumaya (Derb Ghallef), rue Pelvoux (Maârif), CFC, « Pied des tours » (nom d’emplacement à nous).
- **Détails inventés des fiches** : rideau de fer, vitrine, boutiques et bureaux autour, autres cafés tout près, voisins qui comptent leurs pièces (vérifier que ce n’est pas reçu comme un cliché sur Derb Ghallef), tours vides le week-end.
- **Mots et titres** : « Si » (Si Abdellah), « Khalti ». « patronne » et « Voisine » : naturels dans la bouche de Mouad ?
- **Usage** : caution d’un mois, préavis d’une semaine, « rideau de fer ».

## Écarts avec le cahier, à trancher

- **Jour 1** : le cahier fait dire à Yassine « 250 aujourd’hui », puis le bailleur offre la journée. L’annonce dit donc « chaque soir ».
- **Essai sans perte** : le cahier n’en prévoit un que pour les tables. L’enseigne, le frigo et la grande machine n’ont qu’une annonce, alors que `parcours.md` en demande un.
- **Montants** : la marge par client vaut 5,50 ou 6,50 DH, alors que les textes demandent des DH entiers. Ces deux valeurs s’affichent avec la virgule.
- **CFC** : le calcul prend quatre lignes au lieu de trois.
- **Mouad** : « Voisin » ne vaut que si le local est près de chez lui, d’où `shopPaidPartyFar`. De même pour ses tables prêtées à CFC.
- **Frigo** : le jus d’orange arrive en 2b, le texte ne l’annonce pas.

## 1. Visite et choix du local

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `shopVisitIntro` | Si Abdellah | Le loyer tombe tous les mois. Que tu vendes ou pas. | annonce, avant la première visite | 51 |
| `shopVisitFree` | Si Abdellah | Visite autant que tu veux. Regarder ne coûte rien. | premier essai sans perte : liste des trois locaux | 50 |
| `shopVisitTitle` | écran | Trois locaux à visiter | titre de la feuille | 22 |
| `shopVisitText` | écran | Ta caisse ne bouge pas tant que tu n’as pas signé. | sous le titre ; remplace readyText | 50 |
| `shopBtnVisit` | écran | Visiter les locaux | bouton de l’écran « Tu es prêt / prête pour un local » | 18 |
| `shopBtnSee` | écran | Voir ce local | bouton sur chaque local | 13 |
| `shopBtnCompare` | écran | Comparer les trois | bouton sous la liste | 18 |
| `shopBtnBack` | écran | Revoir les visites | bouton sur une fiche | 18 |
| `shopBtnLater` | écran | Attendre encore | bouton « pas encore » | 15 |
| `shopLaterNote` | Yassine | Rien ne presse. Les locaux t’attendent, et la rue aussi. | cas neutre : le joueur attend | 56 |
| `shopCompareTitle` | écran | Les trois côte à côte | titre du tableau | 21 |
| `shopRowSurface` | écran | Taille | ligne du tableau | 6 |
| `shopRowRent` | écran | Loyer par mois | ligne du tableau | 14 |
| `shopRowDeposit` | écran | Caution | ligne du tableau | 7 |
| `shopRowLeft` | écran | Il te reste | ligne du tableau | 11 |
| `shopRowPower` | écran | Électricité, eau | ligne du tableau (par mois) | 16 |
| `shopRowPerDay` | écran | Coût par jour | ligne du tableau | 13 |
| `shopRowMargin` | écran | Gagné par client | ligne du tableau | 16 |
| `shopRowNeed` | écran | Clients pour payer | ligne du tableau | 18 |
| `shopRowFirst` | écran | Clients au début | ligne du tableau | 16 |
| `shopRowLater` | écran | Dans deux mois | ligne du tableau (sans rien équiper) | 14 |
| `shopValueM2` | écran | {x} m² | valeur de shopRowSurface | 6 |
| `shopValueDh` | écran | {x} DH | valeurs en argent | 6 |
| `shopValueClients` | écran | {x} clients | valeurs en clients | 11 |
| `shopMonthExplain` | écran | Ici, un mois dure quatre semaines. | sous le tableau, première fois | 34 |
| `shopCostExplain` | Yassine | Un local, ça se paie même si personne ne vient. | première fois qu’un coût par jour apparaît | 47 |
| `shopDepositExplain` | Si Abdellah | La caution reste à toi. Je la garde, au cas où. | tap sur « Caution » | 47 |
| `shopRegularsSome` | écran | {x} habitués de la rue te suivent. | fiche, même quartier (compter cinq au plus) | 34 |
| `shopRegularsOne` | écran | Un habitué de la rue te suit. | fiche, même quartier, un seul | 29 |
| `shopRegularsNone` | écran | Tes habitués de la rue ne suivent pas ici. | fiche, autre quartier ou aucun habitué | 42 |
| `shopCardSmall` | écran | Petit risque. Il te reste de quoi t’équiper. | résumé rue Soumaya | 44 |
| `shopCardMiddle` | écran | L’équilibre entre le risque et le gain. | résumé rue Pelvoux | 39 |
| `shopCardBig` | écran | Gros gain possible. Presque plus rien en caisse. | résumé Pied des tours | 48 |

## 2. Les trois fiches de visite

Chaque fiche : un titre et quatre lignes.

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `shopSoumayaTitle` | écran | Rue Soumaya, Derb Ghallef | titre de fiche | 25 |
| `shopSoumaya1` | écran | Une petite salle et un rideau de fer. | fiche, ligne 1 | 37 |
| `shopSoumaya2` | écran | Des voisins passent toute la journée. | fiche, ligne 2 | 37 |
| `shopSoumaya3` | écran | Ils comptent leurs pièces : garde des prix doux. | fiche, ligne 3 | 48 |
| `shopSoumaya4` | écran | Le loyer est le plus léger des trois. | fiche, ligne 4 | 37 |
| `shopPelvouxTitle` | écran | Rue Pelvoux, Maârif | titre de fiche | 19 |
| `shopPelvoux1` | écran | La plus grande salle, avec une large vitrine. | fiche, ligne 1 | 45 |
| `shopPelvoux2` | écran | Boutiques et bureaux autour : ça passe du matin au soir. | fiche, ligne 2 | 56 |
| `shopPelvoux3` | écran | D’autres cafés sont tout près. | fiche, ligne 3 | 30 |
| `shopPelvoux4` | écran | Un loyer moyen, à payer sans traîner les pieds. | fiche, ligne 4 | 47 |
| `shopTowersTitle` | écran | Pied des tours, CFC | titre de fiche | 19 |
| `shopTowers1` | écran | Des murs neufs, au pied des bureaux. | fiche, ligne 1 | 36 |
| `shopTowers2` | écran | Chaque client te laisse plus qu’ailleurs. | fiche, ligne 2 | 41 |
| `shopTowers3` | écran | Fermé samedi et dimanche : les tours sont vides. | fiche, ligne 3 | 48 |
| `shopTowers4` | écran | Le loyer est le plus lourd des trois. | fiche, ligne 4 | 37 |
| `shopSoumayaSay` | Si Abdellah | Ici on se connaît. Un bon café, et on revient. | visite rue Soumaya | 46 |
| `shopPelvouxSay` | Si Abdellah | Belle rue. Il faudra donner envie de s’arrêter chez toi. | visite rue Pelvoux | 56 |
| `shopTowersSay` | Si Abdellah | Le week-end, les tours sont vides. Le loyer, lui, ne prend pas de week-end. | visite Pied des tours | 75 |
| `shopTowersWhy` | écran | Cinq jours ouverts doivent payer les sept. | sous « Clients pour payer », CFC seulement | 42 |

## 3. La scène « Tu signes » et la signature

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `shopSignScene1` | Si Abdellah | Les clés sont là. Le loyer, lui, revient chaque mois. | scène, réplique 1 | 53 |
| `shopSignScene2` | Yassine | Les premières semaines, tu gagneras moins que dans la rue. Après, la rue ne pourra plus te suivre. | scène, réplique 2 | 98 |
| `shopSignScene3` | Khalti Fatima | Signe ou attends. Moi, je suis déjà fière de toi. | scène, réplique 3 | 49 |
| `shopSignScene4` | Si Abdellah | Alors, tu signes ? | scène, réplique 4 | 18 |
| `shopBtnSign` | écran | Je signe | bouton de la scène | 8 |
| `shopBtnNotYet` | écran | Attendre encore | second bouton de la scène | 15 |
| `shopSignTitle` | écran | Signer ce local ? | titre de la feuille de signature | 17 |
| `shopSignPay` | écran | Tu donnes la caution : {x} DH. | feuille de signature | 30 |
| `shopSignGarage` | écran | Ta carriole ou ta voiture reste au garage. | feuille de signature | 42 |
| `shopSignDone` | Si Abdellah | C’est signé. Jusqu’à l’ouverture, tu peux encore changer d’avis. | après signature ; essai sans perte | 64 |
| `shopBtnOpen` | écran | Ouvrir mon café | bouton après signature | 15 |
| `shopBtnCancelSign` | écran | Annuler la signature | bouton, avant la première ouverture | 20 |
| `shopCancelAsk` | écran | Rendre les clés avant d’ouvrir ? | feuille de confirmation | 32 |
| `shopBtnKeep` | écran | Garder le local | bouton de confirmation | 15 |
| `shopCancelDone` | Si Abdellah | Pas de souci. Voici ta caution, en entier. | cas neutre : annulation | 42 |
| `shopWelcomeH` | Mouad | Bienvenue dans ta rue, patron. C’est toi qui as les clés maintenant. | premier matin, héros | 68 |
| `shopWelcomeF` | Mouad | Bienvenue dans ta rue, patronne. C’est toi qui as les clés maintenant. | premier matin, héroïne | 70 |

## 4. Le loyer, soir après soir (charges fixes)

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `shopJarIntro` | Yassine | Avant de compter tes gains, paie ta porte. Chaque soir, mets {x} DH de côté. | annonce, matin du jour 1 | 76 |
| `shopJarFirst` | Si Abdellah | La première journée, je la paie pour toi. Demain, c’est toi. | premier soir : essai sans perte | 60 |
| `shopJarTitle` | écran | La tirelire du loyer | titre ; tap sur la tirelire | 20 |
| `shopJarText` | écran | Pour le loyer et l’électricité, payés en fin de mois. | sous le titre | 53 |
| `shopJarIn` | écran | Mis de côté : {x} DH | ligne du bilan du soir | 20 |
| `shopJarTotal` | écran | Dans la tirelire : {x} DH | tirelire | 25 |
| `shopJarDue` | écran | À payer en fin de mois : {x} DH | tirelire | 31 |
| `shopJarHole` | écran | Il manque {x} DH | tirelire, soir trop court | 16 |
| `shopRowCashed` | écran | Encaissé | bilan du soir | 8 |
| `shopRowSpent` | écran | Dépensé | bilan du soir | 7 |
| `shopRowSaved` | écran | Mis de côté | bilan du soir | 11 |
| `shopEveGood` | Yassine | Porte payée ce soir. Le reste est à toi. | bilan, bon cas | 40 |
| `shopEveBad` | Yassine | Il manque un peu ce soir. Tu peux rattraper avant la fin du mois. | bilan, mauvais cas | 65 |
| `shopEveExact` | Yassine | Juste pour la porte. Demain, on vise un peu plus. | bilan, cas neutre | 49 |
| `shopEveClosed` | écran | Fermé aujourd’hui. La tirelire prend quand même {x} DH. | journée fermée, week-end à CFC | 55 |
| `shopBtnFill` | écran | Combler le manque | bouton de la tirelire | 17 |
| `shopFillDone` | écran | La tirelire est à jour. | après comblement | 23 |

## 5. Le premier loyer, et le loyer en retard

Pour demander de l’aide, réutiliser le bouton existant « Demander à un proche » (`ui.ask`).

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `shopRentDay` | écran | C’est le jour du loyer. | titre, jour 28 | 23 |
| `shopRentFirstPaid` | Si Abdellah | Premier loyer reçu. Merci, et bonne continuation. | premier loyer payé, bon cas | 49 |
| `shopRentPaid` | Si Abdellah | Loyer reçu. Merci. | loyers suivants | 18 |
| `shopRentWarn` | Si Abdellah | Il manque {x} DH dans ta tirelire. Il te reste une semaine. | jour 21, si le manque existe | 59 |
| `shopRentLate` | Si Abdellah | Il manque {x} DH. Je t’attends une semaine, sans frais. | jour 28, premier retard | 55 |
| `shopRentLateNext` | écran | Sinon, ta caution paiera ce mois. | sous la réplique précédente | 33 |
| `shopRentCaught` | Si Abdellah | C’est réglé. Merci d’avoir tenu parole. | retard rattrapé | 39 |
| `shopRentDeposit` | Si Abdellah | Ta caution paie ce mois. Il n’y en a plus de côté. | une semaine après, toujours impossible | 50 |
| `shopRentDepositNext` | Si Abdellah | Si le mois prochain coince aussi, il faudra me rendre les clés. | à la suite ; première annonce du retour | 63 |
| `shopRentLastWarn` | Si Abdellah | Il manque encore {x} DH. Sans ça, on arrête à la fin du mois. | mois suivant, jour 21 ; seconde annonce | 61 |
| `shopRentEnd` | Si Abdellah | On s’arrête là pour ce local. La porte se rouvrira un jour. | retour à la rue | 59 |
| `shopBackKeep` | écran | Tu gardes ta machine, ta caisse et tes habitués fidèles. | écran de retour à la rue | 56 |
| `shopBackSell` | écran | Le matériel du local se revend à moitié prix : {x} DH. | écran de retour à la rue | 54 |
| `shopBackYassine` | Yassine | La rue te connaît. On remonte la pente, et on reviendra. | retour à la rue | 56 |
| `shopBtnStreet` | écran | Repartir dans la rue | bouton | 20 |
| `shopBtnGiveKeys` | écran | Rendre les clés | bouton dans le menu du local | 15 |
| `shopGiveKeysAsk` | Si Abdellah | Tu veux partir ? Préviens-moi une semaine avant. | départ choisi | 48 |
| `shopGiveKeysBack` | écran | Caution rendue si tu ne dois rien. | sous la réplique | 34 |
| `shopBtnGiveWeek` | écran | Partir dans une semaine | bouton de confirmation | 23 |

## 6. Le seuil de rentabilité : les clients qui paient la porte

Les lignes de calcul portent plusieurs nombres : c’est voulu, ce sont des opérations et non des phrases.

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `shopNeedLine` | écran | Le loyer est payé à partir de {x} clients | mot affiché, au-dessus de la barre | 41 |
| `shopBarCount` | écran | {x} clients sur {y} | étiquette de la barre | 19 |
| `shopBarShort` | écran | Il en manque {x} pour payer la journée. | sous la barre, avant le seuil | 39 |
| `shopBarShortOne` | écran | Plus qu’un client pour payer la journée. | sous la barre, il en manque un | 40 |
| `shopBarPaid` | écran | Loyer payé. | sous la barre, seuil passé | 11 |
| `shopBarForYou` | écran | {x} DH pour toi | à côté, seuil passé | 15 |
| `shopBarClosed` | écran | Fermé : pas de clients aujourd’hui. | samedi et dimanche à CFC | 35 |
| `shopAskIntro` | Yassine | À ton avis, combien de clients pour payer la porte ? | matin du jour 2 ; essai sans perte | 52 |
| `shopAskFree` | Yassine | Réponds au hasard si tu veux. Se tromper ne coûte rien. | sous la question | 55 |
| `shopAskAnswer` | écran | {x} clients | les trois réponses | 11 |
| `shopAskRight` | Yassine | Bien vu. Regarde, voici le calcul. | bonne réponse | 34 |
| `shopAskLow` | Yassine | Il en faut plus que ça. Regarde le calcul. | réponse trop basse | 42 |
| `shopAskHigh` | Yassine | Moins que ça, heureusement. Regarde le calcul. | réponse trop haute | 46 |
| `shopCalcTitle` | écran | Le calcul de ta porte | titre | 21 |
| `shopCalc1` | écran | Loyer et électricité : {x} DH par jour. | ligne 1 | 39 |
| `shopCalc2` | écran | Un client te laisse {x} DH, café payé. | ligne 2 | 38 |
| `shopCalc3` | écran | {a} ÷ {b} = {c}. Il en faut {x}. | ligne 3, rues Soumaya et Pelvoux | 32 |
| `shopCalcCfc3` | écran | Par semaine, ça fait {x} clients. | ligne 3 à CFC | 33 |
| `shopCalcCfc4` | écran | Sur cinq jours ouverts, il en faut {x} par jour. | ligne 4 à CFC | 48 |
| `shopBtnGotIt` | écran | J’ai compris | bouton | 12 |
| `shopBefore` | écran | Avant : {x} clients | avant de valider un prix ou un achat | 19 |
| `shopAfter` | écran | Après : {x} clients | avant de valider un prix ou un achat | 19 |
| `shopNeedDown` | Yassine | Ta porte se paie avec moins de monde. | cas favorable | 37 |
| `shopNeedUp` | Yassine | Il faudra plus de monde pour payer ta porte. | cas défavorable | 44 |
| `shopNeedSame` | écran | Ta porte ne bouge pas. | seuil inchangé | 22 |
| `shopLoseClients` | écran | Tu perdras environ {x} clients. | à côté du seuil, prix plus haut | 31 |
| `shopPaidPartyH` | Mouad | Voisin, ta porte est payée ! | premier jour au-dessus, même quartier | 28 |
| `shopPaidPartyF` | Mouad | Voisine, ta porte est payée ! | premier jour au-dessus, héroïne | 29 |
| `shopPaidPartyFar` | Mouad | Je passais par là. Ta porte est payée, bravo. | même moment, local hors de Maârif | 45 |
| `shopBookRent` | Yassine | Le loyer et l’électricité tombent chaque mois. Mets-en un peu de côté chaque soir. | carnet, jour 1 | 82 |
| `shopBookNeed` | Yassine | Les clients qu’il te faut pour payer la porte : on appelle ça le seuil de rentabilité. | carnet, jour 2 ; seul endroit avec ce mot | 86 |

## 7. Les premiers équipements

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `shopGearTitle` | écran | Équiper ton café | titre de la feuille | 16 |
| `shopGearRule` | Yassine | Un achat à la fois. Regarde d’abord ce qui te manque. | annonce de la feuille | 53 |
| `shopGearPrice` | écran | Prix : {x} DH | ligne de chaque équipement | 13 |
| `shopGearPlaced` | écran | Placé dans ton café | titre de ligne à part (caution et achats) | 19 |
| `shopGearShort` | écran | Il te manque {x} DH. | caisse trop basse | 20 |
| `shopBtnBuy` | écran | Acheter maintenant | bouton | 18 |
| `shopBtnNoBuy` | écran | Garder mon argent | second bouton | 17 |
| `shopCounterName` | écran | Comptoir et quatre tabourets | compris avec le local | 28 |
| `shopCounterText` | écran | Compris avec le local. Tu peux vendre tout de suite. | jour 1 | 52 |
| `shopTablesNeed` | client | On peut s’asseoir quelque part, chez toi ? | le problème, veille du jour 4 | 42 |
| `shopTablesLend` | Mouad | J’ai des tables qui dorment. Je te les prête trois jours, gratuit. | jour 4 : annonce et essai sans perte | 66 |
| `shopTablesName` | écran | Tables et chaises d’occasion | nom | 28 |
| `shopTablesEffect` | écran | Plus de clients s’arrêtent et s’assoient. | effet, avec shopBefore et shopAfter | 41 |
| `shopTablesAsk` | Mouad | Les trois jours sont passés. Tu les prends ou je les reprends ? | fin du prêt | 63 |
| `shopBtnTablesKeep` | écran | Garder les tables | bouton | 17 |
| `shopBtnTablesBack` | écran | Rendre les tables | bouton | 17 |
| `shopTablesGood` | écran | Tables : {x} clients de plus aujourd’hui. | bilan, bon cas | 41 |
| `shopTablesBad` | écran | Les tables sont restées vides aujourd’hui. | bilan, mauvais cas | 42 |
| `shopTablesNeutral` | Mouad | Je les reprends, sans souci. Tu sais où me trouver. | cas neutre : on rend | 51 |
| `shopSignNeed` | client | Je ne savais pas que c’était ouvert, ici. | le problème, semaine 2 | 41 |
| `shopSignName` | écran | Enseigne lumineuse | nom | 18 |
| `shopSignEffect` | écran | On te voit mieux, surtout le soir. | effet | 34 |
| `shopSignGood` | écran | Enseigne : {x} clients de plus aujourd’hui. | bilan, bon cas | 43 |
| `shopSignBad` | écran | L’enseigne n’a amené personne de plus. | bilan, mauvais cas | 38 |
| `shopSignNeutral` | Yassine | Elle brille. Laisse-lui quelques soirs pour se faire connaître. | bilan, cas neutre | 63 |
| `shopFridgeNeed` | Mouad | Ton lait ne tient pas. Au frais, tu en jetterais moins. | le problème, semaine 2 | 55 |
| `shopFridgeName` | écran | Frigo vitrine | nom | 13 |
| `shopFridgeEffect` | écran | Ton lait se garde quatre jours. | effet ; ne pas promettre le jus en 2a | 31 |
| `shopFridgeCost` | écran | Électricité : {x} DH de plus par jour. | à côté de l’effet | 38 |
| `shopFridgeGood` | écran | Frigo : du lait sauvé ce soir. | bilan, bon cas | 30 |
| `shopFridgeBad` | écran | Le frigo tourne presque vide. Il coûte quand même. | bilan, mauvais cas | 50 |
| `shopFridgeNeutral` | écran | Ton lait est au frais. | bilan, cas neutre | 22 |
| `shopMachineNeed` | Yassine | Tu as vu la file ? Des gens repartent. Ma petite machine n’en peut plus. | le problème, dès que la file fait partir | 72 |
| `shopMachineName` | écran | Grande machine d’occasion | nom | 25 |
| `shopMachineEffect` | écran | Tu sers bien plus de monde en même temps. | effet | 41 |
| `shopMachineNoQueue` | Yassine | Personne n’attend encore. Cette machine peut patienter. | avant achat, sans file | 55 |
| `shopMachineGood` | écran | Grande machine : {x} clients de plus servis. | bilan, bon cas | 44 |
| `shopMachineBad` | écran | La grande machine n’a servi à rien : personne n’attendait. | bilan, mauvais cas | 58 |
| `shopMachineNeutral` | écran | La file avance. Pas de client en plus aujourd’hui. | bilan, cas neutre | 50 |

## 8. Les sept premières journées

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `shopDayTitle` | écran | Jour {x} au café | titre du bilan | 16 |
| `shopDay1Morning` | Yassine | Ouvre, sers, et regarde qui entre. Le quartier ne te connaît pas encore. | jour 1, matin, avant shopJarIntro | 72 |
| `shopDay1Good` | Yassine | Ta première journée au café. Elle compte. | jour 1, soir, bon cas | 41 |
| `shopDay1Bad` | Yassine | Peu de monde, c’est normal au début. Ils vont apprendre le chemin. | jour 1, soir, mauvais cas | 66 |
| `shopDay2Morning` | Yassine | Aujourd’hui, une barre te montre où tu en es. | jour 2, après la question | 45 |
| `shopDay3Good` | écran | La barre est pleine. | jour 3, bon cas (rien de neuf) | 20 |
| `shopDay3Bad` | écran | La barre n’est pas encore pleine. | jour 3, mauvais cas | 33 |
| `shopDay4Morning` | Mouad | Tes clients restent debout. J’ai une idée pour toi. | jour 4, avant shopTablesLend | 51 |
| `shopDay5Morning` | Yassine | À toi de choisir : le prix, la publicité ou un équipement. | jour 5 | 58 |
| `shopBtnDayPrice` | écran | Changer le prix | jour 5 | 15 |
| `shopBtnDayAd` | écran | Faire une publicité | jour 5 | 19 |
| `shopBtnDayGear` | écran | Voir les équipements | jour 5 | 20 |
| `shopBtnDaySkip` | écran | Garder comme ça | jour 5, ne rien changer | 15 |
| `shopDay5Good` | écran | Ton choix se voit : la porte est plus facile à payer. | jour 5, bon cas | 53 |
| `shopDay5Bad` | Yassine | Pas le résultat attendu. Tu peux encore changer demain. | jour 5, mauvais cas | 55 |
| `shopDay5Neutral` | écran | Pas de grand changement aujourd’hui. | jour 5, cas neutre | 36 |
| `shopDay6Morning` | Yassine | Demain soir, on compte la semaine entière. | jour 6, annonce | 42 |
| `shopDay6Remind` | Yassine | Une première semaine un peu juste, c’est courant. Je te l’avais dit. | jour 6, à la suite | 68 |
| `shopWeekTitle` | écran | Ta première semaine | titre, jour 7 | 19 |
| `shopWeekBars` | écran | Une barre par jour. Pleine, la porte est payée. | légende des sept barres | 47 |
| `shopWeekCount` | écran | Jours payés : {x} | sous les barres | 17 |
| `shopWeekGood` | Yassine | Belle semaine. Ton café paie sa porte. | jour 7, bon cas | 38 |
| `shopWeekBad` | Yassine | Semaine un peu courte. Regarde les derniers jours : c’est là que ça se joue. | jour 7, mauvais cas | 76 |
| `shopWeekNeutral` | Yassine | Ni gagné ni perdu, ou presque. Tu tiens debout. | jour 7, cas neutre | 47 |
| `shopBtnNextDay` | écran | Passer à demain | bouton de chaque bilan | 15 |
