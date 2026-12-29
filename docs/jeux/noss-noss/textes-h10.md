# Noss-Noss : textes de l’histoire 10 « Une marque »

**État : proposition, à relire par le propriétaire.** Sources : `histoires.md` (cahier de l’histoire 10), `textes-lot-4a.md`, `textes-lot-4b.md`, `histoire.md`, `validation-proprietaire.md`.

Conventions de 4b : « écran » = interface ; `{nom}` = Imane, Hamza ou Si Driss (aucun accord) ; `responsable` (colonne « qui parle ») = `{nom}` ou la recrue ; « car. » = caractères, variables non remplacées. `…Opt` = titre d’un choix, `…Cost` = son coût, `…Plan` = sa prévision. M. Bennis vouvoie. Le prêt de famille est sans frais ni intérêt.

## Variables

Montants en dirhams (centimes avec virgule, ex. « 0,50 ») :
- `{seuil}` = écart à ne pas atteindre (0,50) ; `{cout}` = coût d’une tasse, d’un verre ou d’un msemen ; `{prix}` = prix de vente ; `{marge}` = `{prix}` − `{cout}` ; `{total}` = `{marge}` × `{tasses}`
- `{ecart}` = écart de coût par tasse ; `{ecartSem}` = `{ecart}` × `{tasses}` ; `{ecartAn}` = écart sur un an ; `{hausse}` = hausse du prix d’une tasse
- `{prixGrain}` = prix d’un kilo de grains ; `{mystere}` = prix du client mystère ; `{enseigne}` = coût de l’enseigne choisie ; `{x}` = autre montant ; `{a}`, `{b}` = bas et haut d’une fourchette (dirhams, sauf clients et tasses)

Autres :
- `{tasses}` = tasses vendues dans la semaine ; `{q}` = quantité d’une ligne de fiche ; `{min}`, `{max}` = bornes de la dose en grammes
- `{note}` = note sur 5, avec une décimale ; `{n}` = semaines réussies (0 à 8) ; `{cafe}` = 1 ou 2 ; `{cafeNom}` = nom du café choisi par le joueur ; `{moment}` = « Le matin » ou « Le soir » (dans `brdUnCtrlSelfSay` : « le matin », « le soir »)

## 1. Annonces, deux semaines avant

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `brdAnn2` | Yassine | La semaine prochaine, je te parle d’un nouveau but. | fin de la semaine A−2 | 51 |
| `brdAnn2Goal` | Yassine | Même tasse, même coût, dans tes deux cafés. Pendant huit semaines. | à la suite | 66 |
| `brdAnn2Stars` | Yassine | Et quatre étoiles chacun. Les étoiles, c’est l’avis des clients. | à la suite | 64 |
| `brdAnn1` | Yassine | La semaine prochaine, on écrit une fiche recette. | fin de la semaine A−1 | 49 |
| `brdAnn1Sheet` | Yassine | Une fiche recette : ce qu’on met dans la tasse, et son coût. | à la suite | 60 |
| `brdAnn1Mouad` | Mouad | La semaine prochaine, passe me voir. On m’a parlé de ton café. | à la suite | 62 |

## 2. Ouverture et but

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `brdOpenTitle` | écran | Une marque | titre | 10 |
| `brdOpenMouad` | Mouad | Un client est passé. Au café 2, pas le même goût. | premier message | 49 |
| `brdOpenMouad2` | Mouad | Je te le dis tôt. Il aimait bien ton café. | à la suite | 42 |
| `brdOpenProblem` | écran | Même nom, deux goûts différents. | problème | 32 |
| `brdOpenWord` | Yassine | Une marque, c’est une promesse tenue partout. | à la suite | 45 |
| `brdOpenGoal` | écran | But : la même tasse dans tes deux cafés. | but | 40 |
| `brdOpenGoalGap` | écran | 8 semaines avec moins de {seuil} DH d’écart. | but, ligne 1 | 44 |
| `brdOpenGoalStars` | écran | Et les deux cafés à 4 étoiles. | but, ligne 2, avec ★ | 30 |
| `brdOpenGap` | Yassine | L’écart : la différence de coût entre deux tasses. | sous le but | 50 |
| `brdOpenNew` | Yassine | Une seule chose change : la fiche recette. | à la suite | 42 |
| `brdOpenAll` | Yassine | Une fiche par produit. Elle sert dans tous tes cafés. | à la suite | 53 |
| `brdOpenBtn` | écran | Faire le calcul | bouton | 15 |

## 3. Le calcul de Yassine

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `brdCalcTitle` | écran | Une tasse coûte ? | titre | 17 |
| `brdCalcIntro` | Yassine | Un noss-noss, deux cafés. Comptons chaque tasse. | avant les colonnes | 48 |
| `brdCalcCost` | Yassine | Le coût d’une tasse : ce que tu paies pour la préparer. | à la suite | 55 |
| `brdCalcColOne` | écran | Café 1 | colonne 1 | 6 |
| `brdCalcColTwo` | écran | Café 2 | colonne 2 | 6 |
| `brdCalcBeans` | écran | Grains : {x} DH | chaque colonne | 15 |
| `brdCalcMilk` | écran | Lait : {x} DH | chaque colonne | 13 |
| `brdCalcSugar` | écran | Sucre : {x} DH | chaque colonne | 14 |
| `brdCalcCup` | écran | Gobelet : {x} DH | chaque colonne | 16 |
| `brdCalcTotal` | écran | Une tasse : {cout} DH | bas de chaque colonne | 21 |
| `brdCalcGap` | Yassine | L’écart : {ecart} DH par tasse. | sous les colonnes | 31 |
| `brdCalcWeek` | Yassine | Sur {tasses} tasses, ça fait {ecartSem} DH par semaine. | à la suite | 55 |
| `brdCalcRent` | Yassine | Dix centimes par tasse, c’est un loyer par an. | conclusion, si le calcul le confirme | 46 |
| `brdCalcYear` | Yassine | Sur un an, cet écart pèse {ecartAn} DH. | conclusion, sinon | 39 |
| `brdCalcSmall` | Yassine | Petit sur une tasse, gros à la fin. | à la suite | 35 |
| `brdCalcNoGap` | Yassine | Pas d’écart aujourd’hui. La fiche sert à le garder. | si les coûts sont égaux | 51 |
| `brdCalcBtn` | écran | Voir les fiches | bouton | 15 |

## 4. La fiche recette

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `brdSheetTitle` | écran | La fiche recette | titre | 16 |
| `brdSheetHelp` | Yassine | La fiche dit la même chose à tout le monde. | première fois | 43 |
| `brdSheetDose` | Yassine | La dose : la quantité mise dans une tasse. | à la suite | 42 |
| `brdProdNoss` | écran | Noss-noss | onglet 1, avec symbole | 9 |
| `brdProdTea` | écran | Thé à la menthe | onglet 2, avec symbole | 15 |
| `brdProdJuice` | écran | Jus d’orange | onglet 3, avec symbole | 12 |
| `brdProdMsemen` | écran | Msemen | onglet 4, avec symbole | 6 |
| `brdRowBeans` | écran | Café : {q} g | fiche noss-noss | 12 |
| `brdRowMilk` | écran | Lait : {q} cl | fiche noss-noss | 13 |
| `brdRowSugar` | écran | Sucre : {q} g | fiches noss-noss, thé, jus | 13 |
| `brdRowTea` | écran | Thé : {q} g | fiche thé | 11 |
| `brdRowMint` | écran | Menthe : {q} g | fiche thé | 14 |
| `brdRowOrange` | écran | Oranges : {q} | fiche jus | 13 |
| `brdRowFlour` | écran | Farine et semoule : {q} g | fiche msemen | 25 |
| `brdRowFat` | écran | Huile et beurre : {q} g | fiche msemen | 23 |
| `brdRowCup` | écran | Gobelet : 1 | fiches des boissons | 11 |
| `brdRowPaper` | écran | Papier : 1 | fiche msemen | 10 |
| `brdRowAmount` | écran | {x} DH | à droite de chaque ligne | 6 |
| `brdCostCup` | écran | Coût d’une tasse : {cout} DH | noss-noss | 28 |
| `brdCostGlass` | écran | Coût d’un verre : {cout} DH | thé, jus | 27 |
| `brdCostPiece` | écran | Coût d’un msemen : {cout} DH | msemen | 28 |
| `brdSheetPrice` | écran | Prix de vente : {prix} DH | sous le coût | 25 |
| `brdSheetMargin` | écran | Marge : {marge} DH | sous le prix | 18 |
| `brdSheetMarginHelp` | Yassine | La marge : le prix, moins le coût. | première fois | 34 |
| `brdSheetMarginCups` | écran | {marge} DH × {tasses} = {total} DH | ligne du compte | 34 |
| `brdSheetWhere` | écran | Valable dans les deux cafés | pied de fiche | 27 |
| `brdSheetBtn` | écran | Choisir la fiche | bouton | 16 |

## 5. Trois chemins

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `brdWayTitle` | écran | Trois chemins | titre | 13 |
| `brdWaySay` | Yassine | Trois façons de tenir ta fiche. À toi de voir. | au-dessus | 46 |
| `brdStrictOpt` | écran | Fiche stricte | choix 1, titre | 13 |
| `brdStrictDo` | écran | La même dose dans les deux cafés | choix 1, effet | 32 |
| `brdStrictCost` | écran | Le responsable a moins de liberté | choix 1, coût | 33 |
| `brdSoftOpt` | écran | Fiche souple | choix 2, titre | 12 |
| `brdSoftDo` | écran | Dose entre {min} et {max} g de café | choix 2, effet | 35 |
| `brdSoftCost` | écran | L’écart peut revenir | choix 2, coût | 20 |
| `brdAreaOpt` | écran | Une par quartier | choix 3, titre | 16 |
| `brdAreaDo` | écran | Deux recettes, une pour chaque café | choix 3, effet | 35 |
| `brdAreaCost` | écran | Marge à gagner, marque moins claire | choix 3, coût | 35 |
| `brdWayPlanGap` | écran | Prévu : écart de {a} à {b} DH | chaque choix | 29 |
| `brdWayPlanMargin` | écran | Prévu : marge entre {a} et {b} DH | chaque choix | 33 |
| `brdWayDepends` | Yassine | Aucune n’est la meilleure partout. Regarde tes deux cafés. | sous les choix | 58 |
| `brdWaySame` | Yassine | Mêmes clients : ils passent d’un café à l’autre. | paire « mêmes clients » | 48 |
| `brdWayOther` | Yassine | Clients différents : chaque café a ses habitudes. | paire « autres clients » | 49 |
| `brdWayBtn` | écran | Essayer à blanc | bouton | 15 |

## 6. La semaine à blanc

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `brdDryBanner` | écran | Semaine à blanc | bandeau | 15 |
| `brdDryExplain` | Yassine | La fiche est au comptoir. Personne n’est obligé de la suivre. | avant | 61 |
| `brdDryFree` | Yassine | On regarde seulement. La caisse ne change pas. | à la suite | 46 |
| `brdDryPlan` | écran | Prévu : écart entre {a} et {b} DH | prévision | 33 |
| `brdDryResult` | écran | Constaté : {ecart} DH d’écart | constat | 29 |
| `brdDryGood` | Yassine | L’écart reste sous {seuil} DH. C’est bon signe. | sous le seuil | 47 |
| `brdDryBad` | Yassine | L’écart dépasse {seuil} DH. Essaie une autre fiche. | au seuil ou au-dessus | 51 |
| `brdDryGoOpt` | écran | Appliquer la fiche | bouton 1 | 18 |
| `brdDryBackOpt` | écran | Changer de fiche | bouton 2 | 16 |
| `brdDryGo` | responsable | La fiche est au mur. Je m’y mets. | après « Appliquer » | 33 |

## 7. Décision 1 : le produit de la semaine

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `brdPickTitle` | écran | Ton produit | titre | 11 |
| `brdPickFirst` | Yassine | Chaque semaine, travaille un produit : sa dose et son prix. | première fois | 59 |
| `brdPickHint` | écran | Choisis un produit à travailler. | sous le titre | 32 |
| `brdDoseTitle` | écran | La dose | réglage 1 | 7 |
| `brdDoseLess` | écran | Moins | bouton − | 5 |
| `brdDoseMore` | écran | Plus | bouton + | 4 |
| `brdDoseRange` | écran | De {min} à {max} g | fiche souple | 18 |
| `brdDoseCafeOne` | écran | Recette du café 1 | fiche par quartier | 17 |
| `brdDoseCafeTwo` | écran | Recette du café 2 | fiche par quartier | 17 |
| `brdPriceTitle` | écran | Le prix | réglage 2 | 7 |
| `brdPriceLess` | écran | Baisser | bouton − | 7 |
| `brdPriceMore` | écran | Monter | bouton + | 6 |
| `brdPickPlanCost` | écran | Prévu : coût de {a} à {b} DH | sous les réglages | 28 |
| `brdPickPlanMargin` | écran | Prévu : marge de {a} à {b} DH | sous les réglages | 29 |
| `brdPickPlanSales` | écran | Prévu : {a} à {b} tasses vendues | sous les réglages | 32 |
| `brdPickOk` | écran | Valider la fiche | bouton | 16 |
| `brdPickDone` | écran | Fiche mise à jour. | après validation | 18 |

## 8. Décision 2 : qui contrôle

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `brdCtrlTitle` | écran | Qui contrôle ? | titre | 14 |
| `brdCtrlFirst` | Yassine | Contrôler : vérifier que la fiche est bien suivie. | première fois | 50 |
| `brdCtrlSelfOneOpt` | écran | Moi au café 1 | choix 1a | 13 |
| `brdCtrlSelfTwoOpt` | écran | Moi au café 2 | choix 1b | 13 |
| `brdCtrlSelfCost` | écran | L’autre café reste sans toi | choix 1, coût | 27 |
| `brdCtrlMgrOpt` | écran | Le responsable | choix 2 | 14 |
| `brdCtrlMgrCost` | écran | Gratuit, mais il juge son propre travail | choix 2, coût | 40 |
| `brdCtrlSpyOpt` | écran | Client mystère | choix 3 | 14 |
| `brdCtrlSpyCost` | écran | {mystere} DH cette semaine | choix 3, coût | 26 |
| `brdCtrlSpyWord` | Yassine | Un client mystère : tu le paies pour goûter en secret. | sous le choix 3 | 54 |
| `brdCtrlPlan` | écran | Prévu : écart de {a} à {b} DH | chaque choix | 29 |
| `brdCtrlSelfSay` | écran | Tu as vérifié les tasses au café {cafe}. | après choix 1 | 40 |
| `brdCtrlMgrSay` | responsable | Je vérifie les tasses, puis je raconte. | après choix 2 | 39 |
| `brdCtrlSpySay` | client | Au café {cafe}, ma tasse coûtait {cout} DH à préparer. | rapport du client mystère | 54 |

## 9. Semaine M1 : la fiche au comptoir

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `brdM1Scene` | écran | Première semaine avec la fiche. | bandeau | 31 |
| `brdM1Say` | Khalti Fatima | Une recette écrite ? Ta mère faisait tout à l’œil ! | début | 51 |
| `brdM1Client` | client | Tiens, la même tasse que l’autre jour. | si écart sous le seuil | 38 |
| `brdM1Ann` | Mouad | La semaine prochaine, ton fournisseur change de sac de café. | fin de M1 | 60 |
| `brdM1AnnWord` | Yassine | Le fournisseur : celui qui te vend tes grains. | à la suite | 46 |

## 10. Semaine M2 : le nouveau sac

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `brdM2Scene` | écran | Nouveau sac de café. | bandeau | 20 |
| `brdM2Say` | Yassine | Les grains coûtent autrement : {prixGrain} DH le kilo. | début | 54 |
| `brdM2Title` | écran | Le nouveau sac | décision, titre | 14 |
| `brdM2AdjustOpt` | écran | Ajuster la dose | choix 1 | 15 |
| `brdM2AdjustCost` | écran | Le goût peut changer un peu | coût | 27 |
| `brdM2KeepOpt` | écran | Garder la dose | choix 2 | 14 |
| `brdM2KeepCost` | écran | Le coût de la tasse change | coût | 26 |
| `brdM2Plan` | écran | Prévu : coût de {a} à {b} DH | chaque choix | 28 |
| `brdM2Done` | écran | Coût d’une tasse : {cout} DH. | bilan de M2 | 29 |
| `brdM2Ann` | responsable | La semaine prochaine, j’aurai une idée de recette. | fin de M2 | 50 |
| `brdM2AnnNone` | Mouad | La semaine prochaine, quelqu’un voudra toucher à ta recette. | fin de M2, sans responsable | 60 |

## 11. Semaine M3 : « sa » recette

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `brdM3Say` | responsable | J’ai ma recette. Les clients d’ici l’aimeraient. | début | 48 |
| `brdM3SayNone` | client | Un peu plus de café, ce serait meilleur, non ? | début, sans responsable | 46 |
| `brdM3Title` | écran | Sa recette | décision, titre | 10 |
| `brdM3NoOpt` | écran | Garder la fiche | choix 1 | 15 |
| `brdM3NoCost` | écran | Le responsable sera déçu | coût | 24 |
| `brdM3TryOpt` | écran | La goûter ensemble | choix 2 | 18 |
| `brdM3TryCost` | écran | Une matinée et {x} DH de produits | coût | 33 |
| `brdM3YesOpt` | écran | Accepter la sienne | choix 3 | 18 |
| `brdM3YesCost` | écran | L’écart entre tes cafés grandit | coût | 31 |
| `brdM3Plan` | écran | Prévu : écart de {a} à {b} DH | chaque choix | 29 |
| `brdM3NoSay` | responsable | D’accord. La fiche, c’est la fiche. | après choix 1 | 35 |
| `brdM3TrySay` | responsable | Merci d’avoir goûté. On voit mieux tous les deux. | après choix 2 | 49 |
| `brdM3YesSay` | responsable | Merci de me faire confiance. | après choix 3 | 28 |
| `brdM3Ann` | Yassine | La semaine prochaine, on choisit ton enseigne. | fin de M3 | 46 |
| `brdM3AnnWord` | Yassine | L’enseigne : le panneau avec ton nom, sur la façade. | à la suite | 52 |

## 12. Semaine M4 : le nom et l'enseigne

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `brdM4Title` | écran | Ton enseigne | titre | 12 |
| `brdM4Say` | Yassine | Une seule enseigne, le même nom, sur chaque café. | début | 49 |
| `brdM4Name` | écran | Nom : {cafeNom} | au-dessus des choix | 15 |
| `brdM4PaintOpt` | écran | Peinte à la main | choix 1 | 16 |
| `brdM4PaintSub` | écran | Chaude et simple, comme au quartier | sous-ligne | 35 |
| `brdM4PlainOpt` | écran | Panneau simple | choix 2 | 14 |
| `brdM4PlainSub` | écran | Lisible, sans chichi | sous-ligne | 20 |
| `brdM4LightOpt` | écran | Lettres lumineuses | choix 3 | 18 |
| `brdM4LightSub` | écran | Se voit le soir, de loin | sous-ligne | 24 |
| `brdM4Cost` | écran | Coût : {enseigne} DH | chaque choix | 20 |
| `brdM4Plan` | écran | Prévu : {a} à {b} clients nouveaux | chaque choix | 34 |
| `brdM4Done` | écran | Enseigne posée : {enseigne} DH. | après le choix | 31 |
| `brdM4Larbi` | Hajj Larbi | Belle enseigne. On la voit depuis mon comptoir. | après le choix | 47 |
| `brdM4Ann` | Mouad | La semaine prochaine, le journal du quartier vient goûter. | fin de M4 | 58 |
| `brdM4AnnAdvice` | Yassine | Il peut passer dans un café ou l’autre. | à la suite | 39 |

## 13. Semaine M5 : le journal de quartier

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `brdM5Scene` | écran | Le journal du quartier passe goûter. | bandeau | 36 |
| `brdM5Say` | journaliste | Bonjour. Un noss-noss, s’il te plaît. Je prends mon temps. | début | 58 |
| `brdM5Good` | journaliste | Même goût aux deux adresses. Je l’écrirai. | écart sous le seuil | 42 |
| `brdM5Mid` | journaliste | Bon ici, différent là-bas. Je l’écrirai aussi. | écart au seuil ou au-dessus | 46 |
| `brdM5ResGood` | écran | Article paru : note en hausse, {note} ★ | bilan, bon | 39 |
| `brdM5ResMid` | écran | Article paru : avis partagés, {note} ★ | bilan, moyen | 38 |
| `brdM5Ann` | Mouad | La semaine prochaine, le lait augmente. Je te préviens. | fin de M5 | 55 |
| `brdM5AnnCost` | Yassine | Ta tasse coûtera entre {a} et {b} DH. | à la suite | 37 |

## 14. Semaine M6 : le lait augmente

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `brdM6Scene` | écran | Le lait a augmenté. | bandeau | 19 |
| `brdM6Title` | écran | Le prix du lait | décision, titre | 15 |
| `brdM6Say` | Yassine | Faire payer la hausse ou la prendre sur ta marge ? | début | 50 |
| `brdM6AllOpt` | écran | Monter partout | choix 1 | 14 |
| `brdM6AllCost` | écran | +{hausse} DH la tasse, des clients râlent | coût | 41 |
| `brdM6OneOpt` | écran | Monter dans un café | choix 2 | 19 |
| `brdM6OneCost` | écran | Deux prix pour le même nom | coût | 26 |
| `brdM6WhichOne` | écran | Au café 1 | choix 2, sous-choix | 9 |
| `brdM6WhichTwo` | écran | Au café 2 | choix 2, sous-choix | 9 |
| `brdM6NoneOpt` | écran | Ne rien monter | choix 3 | 14 |
| `brdM6NoneCost` | écran | Marge en baisse sur chaque tasse | coût | 32 |
| `brdM6Plan` | écran | Prévu : marge de {a} à {b} DH | chaque choix | 29 |
| `brdM6Client` | client | Ça a monté, mais c’est toujours aussi bon. | hausse, qualité tenue | 42 |
| `brdM6ClientTwo` | client | Pourquoi c’est plus cher qu’à ton autre café ? | après choix 2 | 46 |
| `brdM6Ann` | Mouad | La semaine prochaine, attention. Un voisin prépare une enseigne. | fin de M6 | 64 |
| `brdM6AnnWord` | Yassine | Peut-être une copie de la tienne. On verra ensemble. | à la suite | 52 |

## 15. Semaine M7 : l'imitateur

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `brdM7Scene` | écran | Un café voisin a copié ton enseigne. | bandeau | 36 |
| `brdM7Say` | Mouad | Même couleurs, presque le même nom. Des gens se trompent. | début | 57 |
| `brdM7Title` | écran | L’imitateur | décision, titre | 11 |
| `brdM7TalkOpt` | écran | Aller lui parler | choix 1 | 16 |
| `brdM7TalkCost` | écran | Une matinée, sans garantie | coût | 26 |
| `brdM7SignOpt` | écran | Changer l’enseigne | choix 2 | 18 |
| `brdM7SignCost` | écran | {enseigne} DH, des habitués à prévenir | coût | 38 |
| `brdM7CupOpt` | écran | Miser sur la tasse | choix 3 | 18 |
| `brdM7CupCost` | écran | {x} DH pour faire goûter | coût | 24 |
| `brdM7Plan` | écran | Prévu : ventes de {a} à {b} DH | chaque choix | 30 |
| `brdM7TalkYes` | voisin | Tu as raison. Je change de panneau. | choix 1, réussi | 35 |
| `brdM7TalkNo` | voisin | La rue est à tout le monde. Je garde le mien. | choix 1, raté | 45 |
| `brdM7SignSay` | Khalti Fatima | Nouveau panneau, même café. Je l’ai trouvé tout de suite. | après choix 2 | 57 |
| `brdM7CupSay` | client | On copie un panneau, pas ta tasse. | après choix 3 | 34 |
| `brdM7Ann` | Yassine | La semaine prochaine, c’est le bilan de ta marque. | fin de M7 | 50 |

## 16. Semaine M8 : le bilan

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `brdM8Scene` | Yassine | Huit semaines. Posons la fiche et les comptes. | début | 46 |
| `brdM8Say` | Khalti Fatima | Aujourd’hui, je goûte dans les deux. Ne triche pas ! | début | 52 |

## 17. Bilans de semaine

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `brdSumTitle` | écran | Ta semaine | titre | 10 |
| `brdSumColOne` | écran | Café 1 | colonne 1 | 6 |
| `brdSumColTwo` | écran | Café 2 | colonne 2 | 6 |
| `brdSumCost` | écran | Coût d’une tasse : {cout} DH | chaque colonne | 28 |
| `brdSumMargin` | écran | Marge : {marge} DH × {tasses} | chaque colonne | 29 |
| `brdSumMarginTot` | écran | = {total} DH | ligne du compte | 12 |
| `brdSumSpy` | écran | − Client mystère : {mystere} DH | compte | 31 |
| `brdSumSign` | écran | − Enseigne : {enseigne} DH | compte, semaine de la pose | 26 |
| `brdSumGapOk` | écran | ✓ Écart : {ecart} DH | sous le seuil | 20 |
| `brdSumGapBad` | écran | ! Écart : {ecart} DH | au seuil ou au-dessus | 20 |
| `brdSumStars` | écran | Note : {note} ★ | chaque colonne | 15 |
| `brdSumRange` | écran | Prévu : écart de {a} à {b} DH | au-dessus du constat | 29 |
| `brdSumSeen` | écran | Constaté : {ecart} DH | sous la prévision | 21 |
| `brdSumStreak` | écran | Semaines réussies : {n} sur 8 | suivi du but | 29 |
| `brdSumGood` | Yassine | Même tasse des deux côtés. Tiens ce chiffre. | verdict, bon | 44 |
| `brdSumStarsLow` | Yassine | L’écart est tenu. Il manque encore des étoiles. | verdict, moyen | 47 |
| `brdSumBad` | Yassine | Trop d’écart. Regarde quelle ligne change. | verdict, mauvais | 42 |
| `brdSumWhyBeans` | Yassine | Au café {cafe}, la dose de café a bougé. | cause : grains | 40 |
| `brdSumWhyMilk` | Yassine | Au café {cafe}, on verse plus de lait. | cause : lait | 38 |
| `brdSumLost` | Yassine | Une semaine sans le but. La suivante reste à jouer. | écart dépassé, but perdu ou non | 51 |
| `brdSumBtn` | écran | Semaine suivante | bouton | 16 |

## 18. Écran de fin

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `brdEndTitle` | écran | Ta marque | titre | 9 |
| `brdEndHead` | écran | Coût, marge et écart | sous le titre | 20 |
| `brdEndColCost` | écran | Coût | en-tête de tableau | 4 |
| `brdEndColMargin` | écran | Marge | en-tête de tableau | 5 |
| `brdEndColGap` | écran | Écart | en-tête de tableau | 5 |
| `brdEndCell` | écran | {x} DH | chaque case | 6 |
| `brdEndLesson` | Yassine | Une marque, c’est un chiffre qu’on tient. | phrase de fin | 41 |
| `brdEndWin` | Yassine | But atteint : même tasse, et quatre étoiles partout. | but atteint | 52 |
| `brdEndGapMiss` | Yassine | Les étoiles sont là. L’écart a dépassé {seuil} DH. | écart manqué | 50 |
| `brdEndStarsMiss` | Yassine | L’écart est tenu. Il manque des étoiles. | note manquée | 40 |
| `brdEndBothMiss` | Yassine | Pas encore. Tu sais maintenant quelle ligne regarder. | les deux manqués | 53 |
| `brdEndFatima` | Khalti Fatima | J’ai goûté les deux. Je n’ai pas vu la différence ! | but atteint | 51 |
| `brdEndFatimaNot` | Khalti Fatima | Passe ce soir. On refera la recette ensemble. | but manqué | 45 |
| `brdEndLarbi` | Hajj Larbi | Un nom qu’on reconnaît, ça se mérite. Bravo. | but atteint | 44 |
| `brdEndBtn` | écran | Voir la suite | bouton | 13 |
| `brdNextTitle` | écran | La suite arrive | dernier écran | 15 |
| `brdNextText` | écran | Bientôt : acheter en gros | sous le titre | 25 |
| `brdNextBtn` | écran | Continuer à jouer | bouton | 17 |

## 19. Erreurs, cas limites et reprise

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `brdErrChoice` | écran | Fais tes deux choix pour continuer. | fin de semaine, choix manquant | 35 |
| `brdErrCash` | écran | La caisse ne peut pas payer {x} DH. | choix grisé | 35 |
| `brdErrDoseMin` | écran | Dose minimum atteinte. | bouton − au minimum | 22 |
| `brdErrDoseMax` | écran | Dose maximum atteinte. | bouton + au maximum | 22 |
| `brdErrLoss` | Yassine | À ce prix, chaque tasse te coûte {x} DH. | prix sous le coût, avant validation | 40 |
| `brdErrZero` | Yassine | À ce prix, tu ne gagnes rien sur la tasse. | prix égal au coût | 42 |
| `brdErrNoSale` | écran | Aucune vente de ce produit cette semaine. | ligne à zéro | 41 |
| `brdErrNoProd` | écran | Ce produit n’est pas encore à ta carte. | onglet grisé | 39 |
| `brdErrNoMgr` | écran | Pas de responsable : choisis un autre contrôle. | choix 2 grisé | 47 |
| `brdErrClosed` | écran | Ce café est fermé cet après-midi. | colonne sans ventes | 33 |
| `brdErrMgrGone` | écran | Le responsable du café {cafe} est parti. Choisis quelqu’un. | départ | 59 |
| `brdErrHelp` | Khalti Fatima | Je te prête {x} DH. Sans frais, sans intérêt. | caisse à sec | 45 |
| `brdErrDue` | M. Bennis | Il vous manque {x} DH pour l’échéance. | crédit en cours | 38 |
| `brdErrDueSafe` | M. Bennis | Rien n’est saisi aujourd’hui. Vous avez la semaine. | à la suite | 51 |
| `brdErrSave` | écran | Partie non enregistrée sur ce téléphone. | stockage indisponible | 40 |
| `brdBackTitle` | écran | Avant de reprendre | sauvegarde de fin d’histoire 9 | 18 |
| `brdBackCafes` | Yassine | Tes deux cafés tournent. Ta caisse est là. | résumé 1 | 42 |
| `brdBackNews` | Mouad | Passe me voir. Un client a parlé de ton café. | résumé 2 | 45 |
| `brdBackBtn` | écran | Voir la suite | bouton | 13 |

## 20. Variante « un seul café » (matin / soir)

Si le café 2 a été vendu, fermé ou jamais ouvert. Les clés `brdUn…` remplacent les clés à deux cafés ; les autres clés ne changent pas. `{moment}` = « Le matin » ou « Le soir » en début de phrase.

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `brdUnExplain` | Yassine | Un seul café, deux moments : le matin et le soir. | avant tout, dit en clair | 49 |
| `brdUnAnn2Goal` | Yassine | Même tasse, même coût, matin et soir. Pendant huit semaines. | remplace brdAnn2Goal | 60 |
| `brdUnAnn2Stars` | Yassine | Et quatre étoiles pour ton café. C’est l’avis des clients. | remplace brdAnn2Stars | 58 |
| `brdUnOpenMouad` | Mouad | Un client m’a dit : le soir, ça n’a pas le même goût. | remplace brdOpenMouad | 53 |
| `brdUnOpenProblem` | écran | Un nom, deux goûts : matin et soir. | remplace brdOpenProblem | 35 |
| `brdUnOpenGoal` | écran | But : la même tasse matin et soir. | remplace brdOpenGoal | 34 |
| `brdUnOpenStars` | écran | Et ton café à 4 étoiles. | remplace brdOpenGoalStars, avec ★ | 24 |
| `brdUnOpenAll` | Yassine | Une fiche par produit. Elle sert toute la journée. | remplace brdOpenAll | 50 |
| `brdUnCalcIntro` | Yassine | Un noss-noss, matin et soir. Comptons chaque tasse. | remplace brdCalcIntro | 51 |
| `brdUnColOne` | écran | Matin | colonne 1, avec symbole | 5 |
| `brdUnColTwo` | écran | Soir | colonne 2, avec symbole | 4 |
| `brdUnSheetWhere` | écran | Valable matin et soir | remplace brdSheetWhere | 21 |
| `brdUnStrictDo` | écran | La même dose toute la journée | remplace brdStrictDo | 29 |
| `brdUnStrictCost` | écran | Moins de liberté pour servir | remplace brdStrictCost | 28 |
| `brdUnAreaOpt` | écran | Une par moment | remplace brdAreaOpt | 14 |
| `brdUnAreaDo` | écran | Une recette le matin, une le soir | remplace brdAreaDo | 33 |
| `brdUnWayDepends` | Yassine | Aucune n’est toujours la meilleure. Regarde tes deux moments. | remplace brdWayDepends | 61 |
| `brdUnDoseOne` | écran | Recette du matin | fiche par moment | 16 |
| `brdUnDoseTwo` | écran | Recette du soir | fiche par moment | 15 |
| `brdUnCtrlSelfOneOpt` | écran | Moi le matin | choix 1a | 12 |
| `brdUnCtrlSelfTwoOpt` | écran | Moi le soir | choix 1b | 11 |
| `brdUnCtrlSelfCost` | écran | L’autre moment reste sans toi | choix 1, coût | 29 |
| `brdUnCtrlMgrOpt` | écran | {nom} | choix 2, avec employé | 5 |
| `brdUnCtrlNoStaff` | écran | Sans aide : toi ou le client mystère. | sans employé | 37 |
| `brdUnCtrlSelfSay` | écran | Tu as vérifié les tasses {moment}. | après choix 1 | 34 |
| `brdUnCtrlSpySay` | client | {moment}, ma tasse coûtait {cout} DH à préparer. | rapport mystère | 48 |
| `brdUnM3Say` | {nom} | J’ai ma recette pour le soir. On la goûte ? | remplace brdM3Say | 43 |
| `brdUnM3YesCost` | écran | L’écart entre matin et soir grandit | remplace brdM3YesCost | 35 |
| `brdUnM4Say` | Yassine | Une enseigne, ton nom, du matin au soir. | remplace brdM4Say | 40 |
| `brdUnM4Advice` | Yassine | Il peut passer le matin ou le soir. | remplace brdM4AnnAdvice | 35 |
| `brdUnM5Good` | journaliste | Même goût matin et soir. Je l’écrirai. | remplace brdM5Good | 38 |
| `brdUnM5Mid` | journaliste | Bon le matin, différent le soir. Je l’écrirai aussi. | remplace brdM5Mid | 52 |
| `brdUnM6OneOpt` | écran | Monter le soir | remplace brdM6OneOpt | 14 |
| `brdUnM6OneCost` | écran | Deux prix dans la même journée | remplace brdM6OneCost | 30 |
| `brdUnM6Client` | client | Pourquoi c’est plus cher le soir ? | remplace brdM6ClientTwo | 34 |
| `brdUnM8Say` | Khalti Fatima | Je viens le matin, puis le soir. Ne triche pas ! | remplace brdM8Say | 48 |
| `brdUnSumGood` | Yassine | Même tasse matin et soir. Tiens ce chiffre. | remplace brdSumGood | 43 |
| `brdUnSumWhyBeans` | Yassine | {moment}, la dose de café a bougé. | remplace brdSumWhyBeans | 34 |
| `brdUnSumWhyMilk` | Yassine | {moment}, on verse plus de lait. | remplace brdSumWhyMilk | 32 |
| `brdUnEndWin` | Yassine | But atteint : même tasse matin et soir, quatre étoiles. | remplace brdEndWin | 55 |
| `brdUnEndFatima` | Khalti Fatima | Matin ou soir, pas de différence. Bravo ! | remplace brdEndFatima | 41 |
| `brdUnBack` | Yassine | Ton café tourne. Ta caisse est là. | remplace brdBackCafes | 34 |

## Doutes (à faire relire par un Casablancais)

- **Msemen** : « farine et semoule », « huile et beurre » : bonne composition ? « Un msemen » au singulier : naturel ?
- **Noss-noss et thé** : servis en verre ou en gobelet ? Le cahier dit « gobelet ». La menthe se compte-t-elle en grammes ou en bottes ?
- **Jus d’orange** : sucre ajouté, habituel ou non ?
- « Ta mère faisait tout à l’œil » : naturel ? Suppose que la mère cuisine, à garder ou non.
- « Sans chichi », « des clients râlent », « à blanc », « dit en secret » : compris à l’oral ?
- « Le journal du quartier » : crédible, ou une page Instagram de Casa (question 16) ?
- « La rue est à tout le monde » (voisin imitateur) : ton juste, sans agressivité ?
- « Client mystère » : expression comprise ?
- Fournisseur qui « change de sac » : se dit-il ainsi ?
- Hajj Larbi qui félicite un voisin : cohérent avec son rôle de concurrent ?
- « Semoule », « enseigne lumineuse » : réalistes pour un café de quartier ?

## À trancher (le cahier ne le dit pas)

- **But** : les 8 semaines M1 à M8 toutes sous le seuil, ou une série ? Les 4 étoiles à la fin, ou chaque semaine ? `brdSumLost` évite de trancher.
- **Écart** : sur le noss-noss seul, sur le produit travaillé, ou sur les quatre produits ?
- **« Dix centimes par tasse, c’est un loyer par an »** : à vérifier avec les volumes et le loyer du jeu (hebdomadaire). Sinon, afficher `brdCalcYear`.
- **M2** : « change de sac » = autre grain, autre prix ou autre poids ? Les deux choix sont proposés par moi.
- **M3** : trois réponses proposées par moi. **M7** : les trois réponses aussi.
- **M4** : le nom est-il rechoisi ici, ou repris du premier bilan (écrit : repris) ? Caisse insuffisante pour les trois enseignes : prévoir la moins chère toujours payable.
- **Contrôle « toi sur place »** : faut-il choisir le café (écrit : oui) ?
- **Contrôle par le responsable** : gratuit (écrit) ou payé ?
- **Produits** : le joueur a-t-il forcément les quatre à sa carte (msemen surtout) ? `brdErrNoProd` couvre le cas.
- **Fiche souple et par quartier** : l’écart nul reste exigé seulement pour la fiche stricte ; le but peut-il être atteint avec les deux autres ?
- **Un seul café** : sans employé, qui prépare le soir ? D’où vient alors l’écart ?
- **Semaine à blanc** : précède M1 (écrit) ; comptée ou non dans les huit semaines (écrit : non) ?
