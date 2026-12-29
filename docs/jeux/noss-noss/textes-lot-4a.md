# Noss-Noss : textes du lot 4, séance 4a « Le crédit de la banque »

**État : proposition, à relire par le propriétaire.** Sources : `lot-3.md` (séance 4a), `textes-lot-3d.md`, `histoire.md`, `validation-proprietaire.md`.

Conventions de 3d : « écran » = interface ; `{nom}` = Imane, Hamza ou Si Driss (aucun accord dans ces phrases) ; « car. » = caractères, variables non remplacées. Suffixes `Soumaya`, `Pelvoux`, `Calif` = le local. `Wait` = offre « Attendre » (pas de crédit). `…Opt` = titre d’un choix (trois mots au plus), `…Cost` et `…Plan` = ses sous-lignes. M. Bennis vouvoie.
Variables : `{a}`, `{b}` = bas et haut d’une fourchette ; `{e}` = échéance par semaine ; `{n}` = nombre d’échéances ; `{m}` = somme prêtée ; `{t}` = total à rendre ; `{c}` = coût (`{t}` − `{m}`, ou le surcoût de la rallonge en B7 et dans les verdicts) ; `{s}` = seuil (deux semaines de charges) ; `{x}`, `{y}` = autres montants.

## 1. Annonces, deux semaines avant

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `bnkAnn2` | Yassine | Ton café est plein. La semaine prochaine, on parle de la salle d’à côté. | fin de la semaine A−2 | 72 |
| `bnkAnn1` | Yassine | La semaine prochaine, je te présente M. Bennis. Il travaille à la banque. | fin de la semaine A−1 | 73 |
| `bnkAnnWhy` | Yassine | Il peut te prêter de l’argent. La banque, ça se paie. | à la suite | 53 |
| `bnkFullSoumaya` | client | Plus une chaise ! Je repasserai. | annonce, Rue Soumaya | 32 |
| `bnkFullPelvoux` | client | La queue est trop longue ce matin, je file au bureau. | annonce, Rue Pelvoux | 53 |
| `bnkFullCalif` | client | Pas une table libre ? Dommage, j’avais du temps. | annonce, Californie | 48 |
| `bnkFullNom` | {nom} | Chef, on a encore refusé du monde ce matin. | annonce, avec employé | 43 |
| `bnkFullAlone` | Mouad | Des gens sont repartis. Tu ne peux pas tout faire sans place. | annonce, sans employé | 61 |

## 2. Écran d’ouverture

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `bnkOpenTitle` | écran | La salle d’à côté | titre | 17 |
| `bnkOpenProblem` | écran | Ton café est plein. Tu refuses du monde. | problème | 40 |
| `bnkOpenGoal` | écran | But : ouvrir la salle et payer 8 échéances de suite. | but chiffré | 52 |
| `bnkOpenFloor` | écran | Garde toujours {s} DH en caisse. | but, suite | 32 |
| `bnkOpenPrice` | écran | La salle coûte 40 000 DH. | sous le but | 25 |
| `bnkOpenBennis` | M. Bennis | Bonjour. Bennis, de la banque. Regardons vos chiffres ensemble. | scène | 63 |
| `bnkOpenBennis2` | M. Bennis | Une échéance, c’est la somme à rendre chaque semaine, à date fixe. | scène, suite | 66 |
| `bnkOpenNotGain` | Yassine | Attention : l’argent prêté n’est pas gagné. Il faudra le rendre. | à la suite | 64 |
| `bnkOpenHard` | Yassine | Bonne ou mauvaise semaine, l’échéance part quand même. | à la suite | 54 |
| `bnkOpenFloorWhy` | Yassine | {s} DH, c’est deux semaines de charges. C’est ton filet. | sous le seuil | 56 |
| `bnkOpenBtn` | écran | Faire le calcul | bouton | 15 |

## 3. Le calcul de Yassine

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `bnkCalcTitle` | écran | La salle paie-t-elle ? | titre | 22 |
| `bnkCalcGain` | Yassine | La salle peut rapporter entre {a} et {b} DH par semaine. | ligne 1 | 56 |
| `bnkCalcGainSoumaya` | Yassine | Rue Soumaya, les gens comptent. Une place en plus rapporte peu à peu. | sous la ligne 1, Rue Soumaya | 69 |
| `bnkCalcGainPelvoux` | Yassine | Rue Pelvoux, tout se joue le matin. Il faut servir vite. | sous la ligne 1, Rue Pelvoux | 56 |
| `bnkCalcGainCalif` | Yassine | En Californie, les gens restent assis. La place compte. | sous la ligne 1, Californie | 55 |
| `bnkCalcDue` | Yassine | En face, l’échéance : {e} DH chaque semaine, sans exception. | ligne 2 | 60 |
| `bnkCalcOk` | Yassine | Même une petite semaine couvre l’échéance. Ça peut tenir. | si {a} au-dessus de {e} | 57 |
| `bnkCalcMaybe` | Yassine | Certaines semaines, la salle ne paiera pas tout. La caisse complétera. | si {e} entre {a} et {b} | 70 |
| `bnkCalcNo` | Yassine | La salle rapporte moins que l’échéance. Là, on n’emprunte pas. | si {b} sous {e} | 62 |
| `bnkCalcRule` | Yassine | On emprunte seulement pour ce qui rapporte plus que l’échéance. | conclusion | 63 |
| `bnkCalcBtn` | écran | Voir les offres | bouton | 15 |

## 4. Les trois offres

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `bnkOffTitle` | écran | Trois chemins | titre | 13 |
| `bnkOffSay` | M. Bennis | Voici deux crédits. Vous pouvez aussi attendre, c’est votre droit. | au-dessus des offres | 66 |
| `bnkOffSmallOpt` | écran | Petites échéances | offre 1, titre | 17 |
| `bnkOffSmallSub` | écran | {e} DH par semaine, {n} semaines | offre 1, sous-ligne | 32 |
| `bnkOffSmallCost` | écran | Tu rends {t} DH pour {m} | offre 1, coût | 24 |
| `bnkOffBigOpt` | écran | Grosses échéances | offre 2, titre | 17 |
| `bnkOffBigSub` | écran | {e} DH par semaine, {n} semaines | offre 2, sous-ligne | 32 |
| `bnkOffBigCost` | écran | Tu rends {t} DH pour {m} | offre 2, coût | 24 |
| `bnkOffWaitOpt` | écran | Attendre | offre 3, titre | 8 |
| `bnkOffWaitSub` | écran | 12 semaines de plus à refuser du monde | offre 3, sous-ligne | 38 |
| `bnkOffWaitCost` | écran | Aucun coût. Tu mets de côté. | offre 3, coût | 28 |
| `bnkOffExtra` | écran | La banque garde {c} DH pour le prêt | détail d’un crédit | 35 |
| `bnkOffCompare` | Yassine | Petites échéances : tu respires, mais tu paies plus au total. | première fois, 1 | 61 |
| `bnkOffCompare2` | Yassine | Grosses échéances : tu paies moins au total, mais chaque semaine serre. | première fois, 2 | 71 |
| `bnkOffBtn` | écran | Essayer à blanc | bouton | 15 |

## 5. Essai à blanc et renoncement

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `bnkDryBanner` | écran | Essai à blanc | bandeau | 13 |
| `bnkDryExplain` | Yassine | Regarde la première échéance. Rien n’est signé, rien ne sort. | avant le graphique | 61 |
| `bnkDryChart` | écran | Caisse prévue, 8 semaines | titre du graphique | 25 |
| `bnkDryLegend` | écran | Barre hachurée : sous {s} DH | légende, motif | 28 |
| `bnkDryRange` | écran | Prévu : entre {a} et {b} DH | barre touchée | 27 |
| `bnkDryGood` | Yassine | Aucune barre hachurée. Le plan a l’air solide, sans promesse. | aucune semaine sous le seuil | 61 |
| `bnkDryWarn` | Yassine | {x} semaines peuvent passer sous le seuil. Réfléchis avant de signer. | semaines sous le seuil, pluriel | 69 |
| `bnkDryWarnOne` | Yassine | Une semaine peut passer sous le seuil. Réfléchis avant de signer. | une semaine sous le seuil | 65 |
| `bnkDryFree` | M. Bennis | Vous pouvez renoncer maintenant. Cela ne coûte rien. | avant la signature | 52 |
| `bnkDrySignOpt` | écran | Signer | bouton 1 | 6 |
| `bnkDryBackOpt` | écran | Changer d’offre | bouton 2 | 15 |
| `bnkDryQuitOpt` | écran | Renoncer | bouton 3 | 8 |
| `bnkDryQuit` | M. Bennis | Très bien. Aucun frais. Ma porte reste ouverte. | après « Renoncer » | 47 |
| `bnkSigned` | M. Bennis | C’est signé. Vous rendrez {t} DH pour {m} DH reçus. | après « Signer » | 51 |
| `bnkSignedDue` | M. Bennis | Première échéance : {e} DH, à la fin de la première semaine. | à la suite | 60 |
| `bnkWaitChosen` | Yassine | On attend, alors. Chaque dirham mis de côté est à toi. | après « Attendre » | 54 |

## 6. La ligne de compte

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `bnkAccDue` | écran | − Échéance banque | compte, chaque semaine | 17 |
| `bnkAccSave` | écran | − Mis de côté | compte, offre Attendre | 13 |
| `bnkAccHelp` | écran | La somme rendue à la banque cette semaine. | premier affichage | 42 |
| `bnkAccPaid` | écran | Échéances payées : {x} sur 8 | chaque bilan | 28 |
| `bnkAccLeft` | écran | Reste à rendre : {x} DH | chaque bilan | 23 |
| `bnkAccSaved` | écran | De côté : {x} DH sur 40 000 | bilan, Attendre | 27 |

## 7. Décision 1 : ton avance

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `bnkCashTitle` | écran | Ton argent | titre | 10 |
| `bnkCashFirst` | Yassine | Payer en avance allège la suite. Garder protège. Dépenser attire du monde. | première fois | 74 |
| `bnkAheadOpt` | écran | Payer en avance | choix 1 | 15 |
| `bnkAheadCost` | écran | La caisse donne {x} DH de plus | coût | 30 |
| `bnkAheadPlan` | écran | Prévu : reste à rendre {y} DH | prévu | 29 |
| `bnkKeepOpt` | écran | Garder | choix 2 | 6 |
| `bnkKeepCost` | écran | Aucun dirham en plus | coût | 20 |
| `bnkKeepPlan` | écran | Prévu : caisse {a} à {b} DH | prévu | 27 |
| `bnkSpendOpt` | écran | Dépenser | choix 3 | 8 |
| `bnkSpendCost` | écran | {x} DH pour animer le café | coût | 26 |
| `bnkSpendPlan` | écran | Prévu : ventes {a} à {b} DH | prévu | 27 |
| `bnkSaveMoreOpt` | écran | Mettre plus | choix 1, Attendre | 11 |
| `bnkSaveMoreCost` | écran | {x} DH de côté en plus | coût, Attendre | 22 |
| `bnkSaveMorePlan` | écran | Prévu : de côté {y} DH | prévu, Attendre | 22 |
| `bnkCashNoAhead` | écran | La caisse ne peut pas avancer {x} DH. | choix grisé | 37 |

## 8. Décision 2 : les nouvelles places

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `bnkSeatTitle` | écran | Les nouvelles places | titre | 20 |
| `bnkSeatFirst` | Yassine | Salle, terrasse ou comptoir : regarde ton quartier et le temps annoncé. | première fois | 71 |
| `bnkRoomOpt` | écran | En salle | choix 1 | 8 |
| `bnkRoomCost` | écran | Clients assis, service plus long | coût | 32 |
| `bnkTerrOpt` | écran | En terrasse | choix 2 | 11 |
| `bnkTerrCost` | écran | Vide s’il pleut, pleine au soleil | coût | 33 |
| `bnkTakeOpt` | écran | À emporter | choix 3 | 10 |
| `bnkTakeCost` | écran | Service rapide, petites commandes | coût | 33 |
| `bnkSeatPlan` | écran | Prévu : ventes {a} à {b} DH | prévu, chaque choix | 27 |
| `bnkSeatHintSoumaya` | Mouad | Ici, beaucoup prennent leur café en passant. | indice, Rue Soumaya | 44 |
| `bnkSeatHintPelvoux` | Mouad | Le matin, ça court au bureau. L’après-midi, ça s’assoit. | indice, Rue Pelvoux | 56 |
| `bnkSeatHintCalif` | Mouad | Par ici, on aime bien s’installer et prendre son temps. | indice, Californie | 55 |
| `bnkSkySun` | Mouad | La semaine prochaine, beau temps. | annonce de saison | 33 |
| `bnkSkyRain` | Mouad | La semaine prochaine, pluie. La terrasse sera calme. | annonce de saison | 52 |
| `bnkSkyCold` | Mouad | La semaine prochaine, il fait frais. On cherchera l’intérieur. | annonce de saison | 62 |
| `bnkSeatNom` | {nom} | Dites-moi où me placer, chef. Je suis. | avec employé | 38 |
| `bnkSeatAlone` | Yassine | Tu es sans aide : plus de tables, plus de pas pour toi. | sans employé | 55 |

## 9. Semaines B1 à B10

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `bnkB1Scene` | Yassine | Première semaine de crédit. On garde la tête froide. | début de B1 | 52 |
| `bnkB1SceneWait` | Yassine | Première semaine sans crédit. On met de côté, tranquillement. | début de B1, Attendre | 61 |
| `bnkB1Ann` | Mouad | La semaine prochaine, les travaux. La moitié de la salle sera fermée. | fin de B1 | 69 |
| `bnkB1AnnWait` | Mouad | La semaine prochaine, travaux dans la rue. La moitié de la salle sera fermée. | fin de B1, Attendre | 77 |
| `bnkB2Scene` | écran | Travaux : la salle est à moitié fermée. | bandeau de B2 | 39 |
| `bnkB2Nom` | {nom} | On se serre un peu, chef. Je m’occupe des clients debout. | B2, avec employé | 57 |
| `bnkB2Alone` | client | Ça tape à côté ! Je prends mon café debout. | B2, sans employé | 43 |
| `bnkB2Ann` | Yassine | La semaine prochaine, les travaux finissent. | fin de B2 | 44 |
| `bnkB3Scene` | Khalti Fatima | La salle est belle. Ta mère voudrait la voir, je parie. | début de B3, salle ouverte | 55 |
| `bnkB3SceneWait` | Khalti Fatima | Je suis passée. Toujours autant de monde à ta porte. | début de B3, Attendre | 52 |
| `bnkB3Ann` | Yassine | La semaine prochaine, grosse semaine. Prévois du stock. | fin de B3 | 55 |
| `bnkB4Scene` | écran | Grosse semaine : beaucoup de monde. | bandeau de B4 | 35 |
| `bnkB4Noise` | écran | La machine fait un drôle de bruit : clac, clac. | fin de B4, avec un symbole | 47 |
| `bnkB4Ann` | Yassine | Tu entends ce bruit ? La semaine prochaine, la machine peut lâcher. | fin de B4 | 67 |
| `bnkB4NomNoise` | {nom} | Chef, la machine tousse. Il faudra regarder ça. | fin de B4, avec employé | 47 |
| `bnkB5Scene` | Yassine | La machine a lâché. Trois solutions, à toi de voir. | début de B5 | 51 |
| `bnkFixTitle` | écran | La machine | décision, titre | 10 |
| `bnkFixOpt` | écran | Réparer | choix 1 | 7 |
| `bnkFixCost` | écran | La caisse donne {x} DH | coût | 22 |
| `bnkFixPlan` | écran | Prévu : elle repart, sans garantie | prévu | 34 |
| `bnkNewOpt` | écran | Remplacer | choix 2 | 9 |
| `bnkNewCost` | écran | La caisse donne {y} DH | coût | 22 |
| `bnkNewPlan` | écran | Prévu : machine neuve, service normal | prévu | 37 |
| `bnkLaterOpt` | écran | Attendre | choix 3 | 8 |
| `bnkLaterCost` | écran | Rien à payer cette semaine | coût | 26 |
| `bnkLaterPlan` | écran | Prévu : ventes {a} à {b} DH | prévu | 27 |
| `bnkB5Ann` | Mouad | La semaine prochaine, rien de spécial. Souffle un peu. | fin de B5 | 54 |
| `bnkB6Scene` | Khalti Fatima | Tu manges au moins ? Passe à la maison ce soir. | début de B6 | 47 |
| `bnkB6Ann` | Yassine | La semaine prochaine, M. Bennis passe. Il a une proposition. | fin de B6, avec crédit | 60 |
| `bnkB6AnnWait` | Yassine | La semaine prochaine, M. Bennis repasse prendre un café. | fin de B6, sans crédit | 56 |
| `bnkB7Say` | M. Bennis | Je peux rallonger : {e} DH par semaine au lieu de {y}. | B7, avec crédit | 54 |
| `bnkB7Cost` | M. Bennis | Mais au total, vous rendrez {t} DH au lieu de {x} DH. | B7, suite | 53 |
| `bnkB7Yassine` | Yassine | Tu respires chaque semaine. Et tu paies {c} DH de plus. | B7, sous l’offre | 55 |
| `bnkExtTitle` | écran | La rallonge | décision, titre | 11 |
| `bnkExtYesOpt` | écran | Rallonger | choix 1 | 9 |
| `bnkExtYesCost` | écran | Tu rends {c} DH de plus | coût | 23 |
| `bnkExtYesPlan` | écran | Prévu : {e} DH par semaine | prévu | 26 |
| `bnkExtNoOpt` | écran | Ne rien changer | choix 2 | 15 |
| `bnkExtNoCost` | écran | Aucun coût en plus | coût | 18 |
| `bnkExtNoPlan` | écran | Prévu : {y} DH par semaine | prévu | 26 |
| `bnkExtYesSay` | M. Bennis | C’est noté. Le nouveau total est de {t} DH. | après « Rallonger » | 43 |
| `bnkExtNoSay` | M. Bennis | Entendu. On garde le même calendrier. | après « Ne rien changer » | 37 |
| `bnkB7Wait` | M. Bennis | Vous attendez encore ? C’est prudent. Je reste disponible. | B7, sans crédit | 58 |
| `bnkB7Ann` | Yassine | La semaine prochaine, rien de neuf. Tiens ton rythme. | fin de B7 | 53 |
| `bnkB8Scene` | client | La nouvelle salle, on s’y sent bien. | début de B8, salle ouverte | 36 |
| `bnkB8SceneWait` | client | Toujours plein chez toi ! Bon signe. | début de B8, Attendre | 36 |
| `bnkB8AnnSoumaya` | Mouad | La semaine prochaine, c’est creux. Fin de mois, les gens comptent. | fin de B8, Rue Soumaya | 66 |
| `bnkB8AnnPelvoux` | Mouad | La semaine prochaine, c’est creux. Des bureaux seront en congé. | fin de B8, Rue Pelvoux | 63 |
| `bnkB8AnnCalif` | Mouad | La semaine prochaine, c’est creux. Beaucoup de familles partent. | fin de B8, Californie | 64 |
| `bnkB8Calc` | Yassine | Entre {a} et {b} clients. L’échéance, elle, ne baisse pas. | sous l’annonce, avec crédit | 58 |
| `bnkB9Scene` | écran | Semaine creuse. | bandeau de B9 | 15 |
| `bnkB9Nom` | {nom} | C’est calme, chef. J’en profite pour tout nettoyer. | B9, avec employé | 51 |
| `bnkB9Alone` | Yassine | C’est calme. Profites-en pour regarder tes chiffres. | B9, sans employé | 52 |
| `bnkB9Ann` | Yassine | La semaine prochaine, on fait le bilan du crédit. | fin de B9 | 49 |
| `bnkB9AnnWait` | Yassine | La semaine prochaine, on compte ce que tu as mis de côté. | fin de B9, Attendre | 57 |
| `bnkB10Scene` | M. Bennis | Faisons le point. Voici vos huit semaines. | début de B10, avec crédit | 42 |
| `bnkB10SceneWait` | Yassine | Voici tes semaines. Regardons ta cagnotte. | début de B10, Attendre | 42 |

## 10. Échéance ratée : annonce, puis aide

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `bnkRiskWarn` | Yassine | La caisse sera juste pour l’échéance. Garde au moins {e} DH. | avant de valider, risque | 60 |
| `bnkRiskChoice` | écran | Risque : échéance non payée | sous le choix risqué | 27 |
| `bnkMissAnn` | M. Bennis | Il manque {x} DH pour l’échéance. Elle est due à la fin de la semaine. | annonce | 70 |
| `bnkMissNoSeize` | M. Bennis | Rien ne sera saisi aujourd’hui. Trouvez la somme cette semaine. | à la suite | 63 |
| `bnkMissYassine` | Yassine | Ne reste pas seul avec ça. Va voir Khalti Fatima. | à la suite, héros | 49 |
| `bnkMissYassineF` | Yassine | Ne reste pas seule avec ça. Va voir Khalti Fatima. | à la suite, héroïne | 50 |
| `bnkMissBtn` | écran | Voir Khalti | bouton | 11 |
| `bnkMissHelp` | Khalti Fatima | Assieds-toi. Je te prête les {x} DH qui manquent. | aide | 49 |
| `bnkMissFree` | Khalti Fatima | Sans frais, sans intérêt. Tu me rends quand tu peux. | aide, suite | 52 |
| `bnkMissOwed` | Khalti Fatima | Tu me dois encore un peu. Je t’aide quand même, on reste ensemble. | si le premier prêt n’est pas rendu | 66 |
| `bnkMissPaid` | écran | Échéance payée avec l’aide de Khalti. | après l’aide | 37 |
| `bnkMissAcc` | écran | Prêt de Khalti : {x} DH, sans frais | compte | 35 |
| `bnkMissBennis` | M. Bennis | C’est reçu. La prochaine échéance ne change pas. | après paiement | 48 |
| `bnkMissLesson` | Yassine | On a tenu. Garde un peu plus d’avance les prochaines semaines. | bilan suivant | 62 |

## 11. Bilans et verdicts

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `bnkSumTitle` | écran | Ta semaine | bilan, titre | 10 |
| `bnkSumRange` | écran | Prévu : caisse {a} à {b} DH. Constaté : {x} DH. | chaque bilan | 47 |
| `bnkFloorOk` | écran | Caisse au-dessus de {s} DH. | seuil respecté, avec un symbole | 27 |
| `bnkFloorUnder` | écran | Caisse sous {s} DH. | seuil passé, avec un symbole | 19 |
| `bnkDueOk` | écran | Échéance payée. | avec un symbole | 15 |
| `bnkDueGood` | Yassine | Échéance payée, et ton filet est toujours là. | semaine, bon | 45 |
| `bnkDueMid` | Yassine | Échéance payée, mais la caisse est passée sous le filet. | semaine, moyen | 56 |
| `bnkDueBad` | Yassine | L’échéance n’a pas pu partir seule de ta caisse. | semaine, mauvais | 48 |
| `bnkAheadGood` | Yassine | L’avance réduit ce qui reste, et la caisse tient. | avance, bon | 49 |
| `bnkAheadMid` | Yassine | Tu dois moins, mais ta caisse est devenue juste. | avance, moyen | 48 |
| `bnkAheadBad` | Yassine | Trop donné d’avance : il a manqué de l’argent après. | avance, mauvais | 52 |
| `bnkKeepGood` | Yassine | Tu as gardé ton filet. Il a servi à rester tranquille. | garder, bon | 54 |
| `bnkKeepMid` | Yassine | La caisse tient, mais le café n’a pas bougé. | garder, moyen | 44 |
| `bnkKeepBad` | Yassine | Même en gardant, la caisse a baissé. L’échéance pèse. | garder, mauvais | 53 |
| `bnkSpendGood` | Yassine | La dépense a ramené du monde. Elle a valu le coup. | dépenser, bon | 50 |
| `bnkSpendMid` | Yassine | Un peu plus de monde, à peine de quoi couvrir la dépense. | dépenser, moyen | 57 |
| `bnkSpendBad` | Yassine | La dépense est sortie, les clients ne sont pas venus. | dépenser, mauvais | 53 |
| `bnkSeatGood` | Yassine | Bonne place au bon moment. Les tables se sont remplies. | places, bon | 55 |
| `bnkSeatMid` | Yassine | Les places ont servi un peu. Une autre idée ferait mieux. | places, moyen | 57 |
| `bnkSeatBad` | Yassine | Des places vides : ce n’était pas la semaine pour ce choix. | places, mauvais | 59 |
| `bnkFixGood` | Yassine | La machine tourne et la caisse a tenu. | machine, bon | 38 |
| `bnkFixMid` | Yassine | La machine tourne à peu près. Il y a eu du temps perdu. | machine, moyen | 55 |
| `bnkFixBad` | Yassine | Sans machine au point, des clients sont repartis. | machine, mauvais | 49 |
| `bnkExtGood` | Yassine | La rallonge t’a évité un trou. Elle a un prix : {c} DH. | rallonge prise, utile | 55 |
| `bnkExtBad` | Yassine | Ta caisse tenait déjà. La rallonge ajoute {c} DH au coût. | rallonge prise, inutile | 57 |
| `bnkExtKept` | Yassine | Tu as gardé le calendrier, et aucun dirham de coût en plus. | rallonge refusée, bon | 59 |
| `bnkExtTight` | Yassine | Le calendrier reste le même. Les échéances serrent fort. | rallonge refusée, mauvais | 56 |

## 12. Écran de fin

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `bnkEndTitle` | écran | Le bilan du crédit | titre | 18 |
| `bnkEndColCost` | écran | Le crédit a coûté | colonne 1 | 17 |
| `bnkEndColRoom` | écran | La salle a rapporté | colonne 2 | 19 |
| `bnkEndCost` | écran | {c} DH en plus du prêt | sous colonne 1 | 22 |
| `bnkEndTotal` | écran | Tu rends {t} DH pour {m} | sous colonne 1 | 24 |
| `bnkEndPaidSoFar` | écran | Déjà payé : {x} DH | sous colonne 1 | 18 |
| `bnkEndRoom` | écran | {y} DH de ventes en plus | sous colonne 2 | 24 |
| `bnkEndLesson` | Yassine | La banque ne regarde pas tes bonnes semaines. Elle regarde tes mauvaises. | phrase de fin | 73 |
| `bnkEndGood` | Yassine | But atteint : la salle est là, et les huit échéances sont passées. | fin, bon | 66 |
| `bnkEndMid` | Yassine | La salle est là, mais certaines semaines ont été trop justes. | fin, moyen | 61 |
| `bnkEndBad` | Yassine | Le crédit a pesé lourd. Khalti Fatima a aidé, et tu es toujours là. | fin, échéance ratée | 67 |
| `bnkEndWaitTitle` | écran | Tu as attendu | titre, sans crédit | 13 |
| `bnkEndWaitSaved` | écran | De côté : {x} DH | fin, Attendre | 16 |
| `bnkEndWaitCost` | écran | Coût du crédit : 0 DH | fin, Attendre | 21 |
| `bnkEndWait` | Yassine | Aucun coût. La salle viendra plus tard, et des gens attendent dehors. | fin, Attendre | 69 |
| `bnkEndBennis` | M. Bennis | Merci pour votre sérieux. Au plaisir. | fin, échéances toutes payées | 37 |
| `bnkEndFatima` | Khalti Fatima | Une salle de plus ! Garde-moi une chaise. | fin, salle ouverte | 41 |
| `bnkEndFatimaNot` | Khalti Fatima | Ça viendra. Une chose après l’autre. | fin, sans salle | 36 |
| `bnkEndBtn` | écran | Voir la suite | bouton | 13 |
| `bnkNextTitle` | écran | La suite arrive | dernier écran | 15 |
| `bnkNextText` | écran | Bientôt : un deuxième café | sous le titre | 26 |
| `bnkNextBtn` | écran | Continuer à jouer | bouton | 17 |

## 13. Messages d’habitués

Une par semaine au plus, au hasard à graine, sans répétition, et seulement si la condition est vraie.

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `bnkTalkSou1` | client | La nouvelle salle ? Je viens voir avec mon voisin. | Rue Soumaya, salle ouverte | 50 |
| `bnkTalkSou2` | client | Au moins ici, je trouve une chaise maintenant. | Rue Soumaya, choix En salle | 46 |
| `bnkTalkPel1` | client | À emporter, c’est parfait. J’arrive à l’heure. | Rue Pelvoux, choix À emporter | 46 |
| `bnkTalkPel2` | client | Je garde la table du fond pour mes dossiers. | Rue Pelvoux, salle ouverte | 44 |
| `bnkTalkCal1` | client | La terrasse, quel plaisir ! On reste un peu. | Californie, terrasse, beau temps | 44 |
| `bnkTalkCal2` | client | Il y a de la place, je ramène la famille. | Californie, salle ouverte | 41 |
| `bnkTalkWorks` | client | Il y a du bruit, mais le café reste bon. | B2, travaux | 40 |
| `bnkTalkMachine` | client | La machine est revenue ! Mon noss-noss, s’il te plaît. | après réparation ou remplacement | 54 |
| `bnkTalkRain` | client | Il pleut, je reste un moment à l’intérieur. | pluie, choix En salle | 43 |
| `bnkTalkNom` | {nom} | La salle a de l’allure, chef. Les clients le disent. | salle ouverte, avec employé | 52 |
| `bnkTalkAlone` | Mouad | Une salle en plus, et tu fais tout. Pense à souffler. | salle ouverte, sans employé | 53 |

## Doutes (à faire relire par un Casablancais)

- « Échéance » : compris par une débutante, ou dire « la traite » ?
- « Tu rends 46 000 DH pour 40 000 » : tournure claire à l’oral ?
- « À blanc », « renoncer », « filet », « cagnotte » : mots compris ?
- « M. Bennis » (question 12 du cahier) et son vouvoiement : registre juste, ni froid ni familier ?
- « Ta mère voudrait la voir » (`bnkB3Scene`) : l’histoire permet-elle de parler de la mère ?
- « Ne reste pas seul avec ça » : assez doux, sans pression ?
- `bnkB8Ann…` : fin de mois, congés de bureaux, familles en voyage : creux crédibles dans ces trois rues ?
- « Par ici, on aime bien s’installer » et les indices par rue : justes, sans cliché ?
- « La machine tousse », « clac, clac » : oral naturel ?
- « Chef » adressé à une héroïne (question ouverte depuis 3b).
- « Noss-noss » dans `bnkTalkMachine` : nom du jeu et boisson, à garder.

## À trancher (le cahier ne le dit pas)

- **Semaine ou mois** : la notion dit « chaque mois », le calcul et les tests « chaque semaine ». Textes écrits à la semaine.
- **Crédit réel** : 40 000 DH de banque pour un petit café, ou microcrédit / daret (question 11) ? Les textes disent « banque ».
- **Somme prêtée** : `{m}` par offre. Vaut-elle 40 000 dans les deux, ou le « petit » crédit prête-t-il moins ? Offres nommées par l’échéance.
- **Offre « Attendre »** : 12 semaines dépassent B1 à B10. La salle ne s’ouvre pas dans le chapitre ; travaux, B7 et fin ont une variante `Wait`.
- **Durée** : le but compte 8 échéances, mais `{n}` peut être plus grand. La fin montre « Déjà payé » et le total.
- **Payer en avance** : écrit comme une baisse du reste à rendre, sans frais et sans rabais sur le coût.
- **Dépenser** : écrit « animer le café » ; l’objet de la dépense n’est pas fixé.
- **Retard à la banque** : aucune pénalité écrite. S’il y en a une, `bnkMissAnn` doit la dire en dirhams.
- **Aide de Khalti** : montant entier prêté même si le premier prêt n’est pas rendu, alors que la règle de confiance du propriétaire prévoit des plafonds. Et après un second raté ?
- **Saison** : trois annonces (soleil, pluie, frais) à relier au calendrier.

## Compte

**230 textes, 1706 mots.** Plus de 80 caractères (à vérifier à 320 px) : 0 textes.
