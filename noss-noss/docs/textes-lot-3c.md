# Noss-Noss : textes du lot 3, séance 3c « La chaîne en face »

**État : proposition, à relire par le propriétaire.** Sources : `lot-3.md` (séance 3c), `textes-lot-3b.md`, `histoire.md`, `validation-proprietaire.md`. « Moon Coffee » est un nom inventé.

Conventions de 3b : « écran » = interface, « client » = client sans nom ; `H` / `F` = héros / héroïne ; `{nom}` = Imane, Hamza ou Si Driss (aucun accord dans ces phrases) ; « car. » = caractères, variables non remplacées. Suffixes `Soumaya`, `Pelvoux`, `Calif` = le local. `…Opt` = titre d'un choix (trois mots au plus), `…Cost` et `…Plan` = ses deux sous-lignes.
Variables : `{a}`, `{b}` = bas et haut d'une fourchette ; `{n}` = nombre de clients ou de tasses ; `{x}`, `{y}` = montants en DH.

## 1. Les trois annonces

Affiche sur le rideau d'en face, visible dans la rue.

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `chnAnn3` | Mouad | Tu as vu en face ? Une affiche : « Moon Coffee, bientôt ». C’est dans trois semaines. | 3 semaines avant, après le bilan | 85 |
| `chnAnn2` | Yassine | Moon Coffee ouvre en face dans deux semaines. Regarde bien tes habitués. | 2 semaines avant | 72 |
| `chnAnn1` | Mouad | Ils montent les tables en face. Moon Coffee ouvre la semaine prochaine. | 1 semaine avant | 71 |
| `chnPromo` | Mouad | Leur affiche dit : 30 % moins cher pendant quatre semaines. | avec la dernière annonce | 59 |
| `chnPoster` | écran | Moon Coffee · bientôt | affiche sur le rideau d’en face | 21 |
| `chnPosterOpen` | écran | Moon Coffee · −30 % | enseigne pendant la promotion | 19 |

## 2. Ouverture du chapitre

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `chnOpenTitle` | écran | La chaîne en face | ouverture, titre | 17 |
| `chnOpenProblem` | écran | Moon Coffee ouvre en face dans trois semaines. | ouverture, problème (affichée à la 1re annonce) | 46 |
| `chnOpenProblemNow` | écran | Moon Coffee ouvre en face, 30 % moins cher. | ouverture, problème, le jour venu | 43 |
| `chnOpenGoal` | écran | But : garder {n} clients sur 100 pendant 4 semaines, puis dépasser {a}. | but chiffré ({n} = 80 % d’avant, {a} = avant) | 71 |
| `chnOpenBase` | Yassine | Avant, tu avais {a} clients sur 100 passants. Il faut en garder au moins {n}. | sous le but | 77 |
| `chnOpenIdea` | Yassine | Il a plus d’argent que toi. Ne le suis pas sur tout. Choisis ton terrain. | à la suite | 73 |
| `chnOpenBtn` | écran | Faire le calcul | ouverture, bouton | 15 |

## 3. Le calcul de Yassine

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `chnCalcTitle` | écran | Baisser de 2 DH ? | titre | 17 |
| `chnCalcSold` | Yassine | Tu vends environ {n} noss-noss par semaine. | ligne 1 | 43 |
| `chnCalcCost` | Yassine | 2 DH de moins sur chacun : {x} DH de moins à la fin de la semaine. | ligne 2 | 66 |
| `chnCalcNone` | Yassine | Si personne de plus ne vient, ces {x} DH sont perdus. | ligne 3 | 53 |
| `chnCalcGain` | Yassine | Si la baisse attire du monde, ce sera entre {a} et {b} clients de plus. | ligne 4 | 71 |
| `chnCalcGainMoney` | Yassine | Ces clients de plus te rapportent entre {x} et {y} DH. | ligne 5 | 54 |
| `chnCalcNeed` | Yassine | Pour rattraper la baisse, il te faut {n} noss-noss de plus. | ligne 6 | 59 |
| `chnCalcEnd` | Yassine | Un prix bas peut aider. Il faut juste qu’il amène assez de monde. | conclusion | 65 |
| `chnCalcBtn` | écran | Voir en face | bouton | 12 |

## 4. La ligne clients

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `chnLineTitle` | écran | Sur 100 passants | bilan de semaine, titre de la ligne | 16 |
| `chnLineYou` | écran | Tes clients : {n} | ligne, côté joueur | 17 |
| `chnLineMoon` | écran | Ses clients : {n} | ligne, côté Moon Coffee | 17 |
| `chnLineRest` | écran | Les autres passent : {n} | ligne, reste | 24 |
| `chnLineUp` | écran | {n} clients de plus que la semaine d’avant. | sous la ligne, hausse | 43 |
| `chnLineDown` | écran | {n} clients de moins que la semaine d’avant. | sous la ligne, baisse | 44 |
| `chnLineSame` | écran | Autant de clients que la semaine d’avant. | sous la ligne, stable | 41 |
| `chnLineGoalOk` | écran | Au-dessus de {n} : tu tiens le but. | semaine de promotion, réussie | 35 |
| `chnLineGoalMiss` | écran | Sous {n} : semaine ratée pour le but. | semaine de promotion, ratée | 37 |
| `chnLineAfterOk` | écran | Plus de {n} : tu dépasses ton niveau d’avant. | C5 à C8, au-dessus | 45 |
| `chnLineAfterMiss` | écran | Pas encore au-dessus de {n}, ton niveau d’avant. | C5 à C8, en dessous | 48 |

## 5. La première semaine, sans perte

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `chnTryBanner` | écran | 1re semaine : rien à perdre | bandeau de C1 | 27 |
| `chnTryFatima` | Khalti Fatima | La première semaine, si tu perds, je couvre la différence. Une fois. Tu ne me dois rien. | annonce, avant C1 | 88 |
| `chnTryGo` | Yassine | Essaie une réponse. Tu verras ce qu’elle donne, sans risque. | avant le choix | 60 |
| `chnTryPaid` | Khalti Fatima | J’ai mis les {x} DH qui manquaient. C’est cadeau, pas un prêt. | bilan de C1, s’il manque de l’argent | 62 |
| `chnTryNoNeed` | Khalti Fatima | Tu n’as rien perdu. Tu vois, tu te débrouilles. | bilan de C1, rien à couvrir | 47 |
| `chnTryEnd` | Yassine | À partir de la semaine prochaine, c’est ta caisse. Choisis pour de bon. | fin de C1 | 71 |

## 6. Les trois réponses

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `chnAnswerTitle` | écran | Ta réponse | titre du choix | 10 |
| `chnAnswerNote` | Yassine | Garde la même réponse. Si tu changes, tu perds la moitié de ce que tu as construit. | sous le titre | 83 |
| `chnPriceOpt` | écran | Baisser le prix | choix 1 | 15 |
| `chnPriceCost` | écran | Noss-noss à {x} DH : marge en moins | choix 1, coût | 35 |
| `chnPricePlan` | écran | Prévu : {a} à {b} clients sur 100 | choix 1, prévu | 33 |
| `chnQualityOpt` | écran | Meilleure qualité | choix 2 | 17 |
| `chnQualityCost` | écran | Grain, recette : {x} DH par semaine | choix 2, coût | 35 |
| `chnQualityPlan` | écran | Prévu : {a} à {b}, monte doucement | choix 2, prévu | 34 |
| `chnLoyalOpt` | écran | Carte à tampons | choix 3 | 15 |
| `chnLoyalCost` | écran | Le 10e offert : environ {x} DH | choix 3, coût | 30 |
| `chnLoyalPlan` | écran | Prévu : {a} à {b}, les habitués | choix 3, prévu | 31 |
| `chnAnswerKeepOpt` | écran | Garder ma réponse | à partir du 2e tour | 17 |
| `chnAnswerKeepCost` | écran | Rien ne se perd | sous « Garder » | 15 |
| `chnAnswerKeepPlan` | écran | Prévu : {a} à {b} clients sur 100 | sous « Garder » | 33 |
| `chnChangeTitle` | écran | Changer de réponse ? | confirmation | 20 |
| `chnChangeWarn` | Yassine | Si tu changes, tu perds la moitié de l’acquis. Ça peut valoir le coup, mais compte bien. | confirmation | 88 |
| `chnChangeYesBtn` | écran | Changer quand même | confirmation, oui | 18 |
| `chnChangeNoBtn` | écran | Garder | confirmation, non | 6 |
| `chnPriceSay` | Yassine | Le prix bas retient les passants. Chaque tasse te laisse moins. | première fois, Prix | 63 |
| `chnQualitySay` | Yassine | La qualité coûte toutes les semaines. Elle monte lentement, mais elle reste. | première fois, Qualité | 76 |
| `chnLoyalSay` | Yassine | La carte coûte peu. Elle tient tes habitués, pas les passants. | première fois, Fidélité | 62 |
| `chnStampCard` | écran | {n} tampons sur 10 | carte à tampons, bilan | 18 |
| `chnStampFree` | écran | Cafés offerts cette semaine : {n} | bilan, Fidélité | 33 |
| `chnNameGreet` | écran | Tu salues tes habitués par leur prénom. | première semaine de Fidélité | 39 |
| `chnPlaceSoumaya` | Yassine | Rue Soumaya, beaucoup comptent chaque dirham. Le prix pèse lourd ici. | indice, Rue Soumaya | 69 |
| `chnPlacePelvoux` | Yassine | Rue Pelvoux, les gens goûtent et comparent. La qualité se remarque. | indice, Rue Pelvoux | 67 |
| `chnPlaceCalif` | Yassine | Sur le boulevard, les bureaux reviennent chaque jour. Pense aux habitués. | indice, Californie | 73 |

## 7. Où mettre l'effort

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `chnEffortTitle` | écran | Ton effort | décision 2, titre | 10 |
| `chnEffortNote` | Yassine | En face, c’est plein à midi et calme tôt le matin. | sous le titre, première fois | 50 |
| `chnMorningOpt` | écran | Le matin | choix | 8 |
| `chnMorningCost` | écran | Ouvrir prêt très tôt : {x} DH | coût | 29 |
| `chnMorningPlan` | écran | Prévu : {a} à {b} clients de plus | prévu | 33 |
| `chnNoonOpt` | écran | Le midi | choix | 7 |
| `chnNoonCost` | écran | Service rapide à midi : {x} DH | coût | 30 |
| `chnNoonPlan` | écran | Prévu : {a} à {b}, dur en face | prévu | 30 |
| `chnEveningOpt` | écran | Le soir | choix | 7 |
| `chnEveningCost` | écran | Rester ouvert : {x} DH | coût | 22 |
| `chnEveningPlan` | écran | Prévu : {a} à {b} clients de plus | prévu | 33 |

## 8. Les événements, semaine par semaine

C1 : la première semaine (section 5).

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `chnC1Ann` | Yassine | La semaine prochaine, c’est leur ouverture. Elle sera chargée en face. | annonce, avant C1 | 70 |
| `chnC1Scene1` | Mouad | Il y a la queue en face. Les gens viennent voir. | début de C1 | 48 |
| `chnC1Scene2` | client | Je vais goûter en face, juste pour voir. Sans rancune ? | scène, C1 | 55 |
C2 : un habitué part essayer, et revient ou non.

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `chnC2Ann` | Mouad | Un de tes habitués parle beaucoup d’en face. Je te le dis. | annonce, fin de C1 | 58 |
| `chnC2Go` | client | Demain je prends mon café en face. Juste pour essayer. | scène, C2 | 54 |
| `chnC2BackPrice` | client | En face c’est pas cher, chez toi non plus. Je reste ici. | revient, Prix | 56 |
| `chnC2BackQuality` | client | J’ai goûté. Ton café est meilleur. Sers-moi comme d’habitude. | revient, Qualité | 61 |
| `chnC2BackLoyal` | client | Il me manque deux tampons. Et là-bas, personne ne sait mon prénom. | revient, Fidélité | 66 |
| `chnC2StaySoumaya` | client | Pardon, pour mon budget, en face c’est plus facile ce mois-ci. | ne revient pas, Rue Soumaya | 62 |
| `chnC2StayPelvoux` | client | Je passerai parfois. En ce moment, je m’installe en face. | ne revient pas, Rue Pelvoux | 57 |
| `chnC2StayCalif` | client | C’est sur mon chemin du bureau. Je verrai après. | ne revient pas, Californie | 48 |
| `chnC2Lost` | Yassine | Un habitué parti, ça peut revenir. Regarde ce que ta réponse lui donne. | après un départ | 71 |
C3 : Moon Coffee cherche à débaucher. Avec `{nom}` si quelqu'un travaille avec toi.

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `chnC3Ann` | Mouad | Moon Coffee cherche du monde. Ils regardent chez les voisins. | annonce, fin de C2 | 61 |
| `chnC3Scene` | Yassine | Moon Coffee a proposé une place à {nom}. | C3, avec employé | 40 |
| `chnC3ImaneStay` | Imane | Ils m’ont demandé, chef. J’ai dit non. Je suis bien ici. | Imane, moral 3 à 5 | 56 |
| `chnC3HamzaStay` | Hamza | En face ? Non chef, je reste. On a la file à tenir. | Hamza, moral 3 à 5 | 51 |
| `chnC3DrissStay` | Si Driss | On m’a proposé en face, chef. J’ai mes habitués ici. Je reste. | Si Driss, moral 3 à 5 | 62 |
| `chnC3ImaneDoubt` | Imane | Je préfère te le dire, chef : je suis fatiguée. J’hésite. | Imane, moral 2 ou moins | 57 |
| `chnC3HamzaDoubt` | Hamza | Franchement chef, les semaines sont lourdes. J’hésite. | Hamza, moral 2 ou moins | 54 |
| `chnC3DrissDoubt` | Si Driss | Je vous dois la vérité, chef. Je suis fatigué. J’hésite. | Si Driss, moral 2 ou moins | 56 |
| `chnC3Hint` | Yassine | Une semaine sans heure en plus, et {nom} peut rester. | sous « J’hésite » | 53 |
| `chnC3ImaneLeave` | Imane | Je vais essayer en face, chef. J’ai appris ici. Bonne continuation. | départ, Imane | 67 |
| `chnC3HamzaLeave` | Hamza | Je passe en face, chef. Merci pour tout. Bonne continuation. | départ, Hamza | 60 |
| `chnC3DrissLeave` | Si Driss | Je vais en face, chef. Merci pour ces semaines. Bonne continuation. | départ, Si Driss | 67 |
| `chnC3Left` | Yassine | Tu travailles sans aide maintenant. La file peut revenir : garde un œil dessus. | après un départ | 79 |
| `chnC3AloneH` | Mouad | Ils cherchaient quelqu’un à débaucher. Chez toi, tu es seul : rien à craindre. | sans employé, héros | 78 |
| `chnC3AloneF` | Mouad | Ils cherchaient quelqu’un à débaucher. Chez toi, tu es seule : rien à craindre. | sans employé, héroïne | 79 |
C4 : la fin de la promotion est annoncée.

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `chnC4Ann` | Mouad | Sur leur vitrine : la promotion finit dans une semaine. | annonce, fin de C3 | 55 |
| `chnC4Scene` | Yassine | Dernière semaine à moins 30 %. Ensuite, ils reviennent à leurs prix normaux. | début de C4 | 76 |
| `chnC4End` | Mouad | L’affiche est partie. En face, le prix est normal maintenant. | fin de C4 | 61 |
| `chnC4Bridge` | Yassine | Maintenant, le but change : dépasser ton nombre de clients d’avant. | à la suite | 67 |
C5 : la hausse du grain est annoncée pour C6.

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `chnC5Ann` | Si Brahim | La semaine prochaine, le grain monte de 15 %. Je te préviens avant. | annonce pendant C5 | 67 |
| `chnC5Calc` | Yassine | Sur une semaine, cette hausse te coûte environ {x} DH. | sous l’annonce | 54 |
| `chnC5Scene` | client | Le calme est revenu dans la rue. On revient tranquillement. | début de C5 | 59 |
| `chnC6Title` | écran | Le grain augmente | décision de C6, titre | 17 |
| `chnRaiseOpt` | écran | Monter le prix | hausse, choix 1 | 14 |
| `chnRaiseCost` | écran | Noss-noss : {x} DH de plus | coût | 26 |
| `chnRaisePlan` | écran | Prévu : {a} à {b} clients sur 100 | prévu | 33 |
| `chnAbsorbOpt` | écran | Payer la hausse | hausse, choix 2 | 15 |
| `chnAbsorbCost` | écran | {x} DH de moins pour toi par semaine | coût | 36 |
| `chnAbsorbPlan` | écran | Prévu : {a} à {b} clients sur 100 | prévu | 33 |
| `chnSupplierOpt` | écran | Changer de fournisseur | hausse, choix 3 | 22 |
| `chnSupplierCost` | écran | Grain moins cher, qualité en baisse | coût | 35 |
| `chnSupplierPlan` | écran | Prévu : {a} à {b} clients sur 100 | prévu | 33 |
| `chnC6Brahim` | Si Brahim | Compris. Si tu veux revenir à mon grain, dis-le-moi. | après « Changer » | 52 |
| `chnC7Ann` | Yassine | La semaine prochaine, les bureaux et les écoles tournent normalement. | annonce, fin de C6 | 69 |
| `chnC7Scene` | Mouad | En face, ça va. Chez toi aussi. Il y a de la place pour deux. | début de C7 | 61 |
| `chnC8Ann` | Yassine | Dernière semaine avant le bilan. Tiens ta réponse jusqu’au bout. | annonce, fin de C7 | 64 |
| `chnC8Scene` | Hajj Larbi | Moi aussi je les ai vus arriver. Celui qui connaît ses clients reste debout. | début de C8 | 76 |

## 9. Bilans et verdicts

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `chnSumTitle` | écran | Ta semaine | bilan, titre | 10 |
| `chnSumRange` | écran | Prévu : entre {a} et {b} clients. Constaté : {n}. | chaque bilan | 49 |
| `chnSumCover` | écran | Khalti Fatima a couvert : {x} DH | bilan de C1 | 32 |
| `chnPriceGood` | Yassine | Le prix bas a gardé du monde, et il te reste assez. | Prix, bon | 51 |
| `chnPriceMid` | Yassine | Les clients sont là, mais chaque tasse te laisse peu. | Prix, moyen | 53 |
| `chnPriceBad` | Yassine | Tu gagnes moins par tasse, et peu de monde en plus. Ce prix ne paie pas ici. | Prix, mauvais | 76 |
| `chnQualityGood` | Yassine | Les gens ont senti la différence. Ils reviennent pour ton café. | Qualité, bon | 63 |
| `chnQualityMid` | Yassine | La qualité monte doucement. Laisse-lui encore du temps. | Qualité, moyen | 55 |
| `chnQualityBad` | Yassine | La qualité coûte, et ici peu de clients paient pour ça. | Qualité, mauvais | 55 |
| `chnLoyalGood` | Yassine | Tes habitués reviennent remplir leur carte. C’est solide. | Fidélité, bon | 57 |
| `chnLoyalMid` | Yassine | Les habitués restent. Les passants, eux, vont voir en face. | Fidélité, moyen | 59 |
| `chnLoyalBad` | Yassine | Trop peu d’habitués ici pour que la carte suffise. | Fidélité, mauvais | 50 |
| `chnChangedVerdict` | Yassine | Tu as changé de réponse. La moitié de l’acquis est partie. Tiens celle-ci. | après un changement | 74 |
| `chnEffortGood` | Yassine | Tu as mis l’effort au bon moment. Ça se voit sur les barres. | effort, bon | 60 |
| `chnEffortMid` | Yassine | Cet horaire a aidé un peu. Un autre aurait peut-être mieux marché. | effort, moyen | 66 |
| `chnEffortBad` | Yassine | À cette heure, l’effort a coûté plus qu’il n’a rapporté. | effort, mauvais | 56 |
| `chnNoonBad` | Yassine | À midi, en face est très fort. Essaie plutôt un autre moment. | midi, mauvais | 61 |
| `chnRaiseGood` | Yassine | Le prix a monté, et tes clients sont restés. | Monter, bon | 44 |
| `chnRaiseMid` | Yassine | Quelques clients sont partis, mais la marge tient. | Monter, moyen | 50 |
| `chnRaiseBad` | Yassine | Trop de clients sont partis. La hausse coûte plus qu’elle ne rapporte. | Monter, mauvais | 70 |
| `chnAbsorbGood` | Yassine | Tu as payé la hausse et gardé ton monde. Il te reste assez. | Payer, bon | 59 |
| `chnAbsorbMid` | Yassine | Les clients n’ont rien senti. Toi, oui : il te reste moins. | Payer, moyen | 59 |
| `chnAbsorbBad` | Yassine | En payant la hausse, il te reste trop peu cette semaine. | Payer, mauvais | 56 |
| `chnSupplierGood` | Yassine | Le nouveau grain coûte moins, et les clients sont restés. | Fournisseur, bon | 57 |
| `chnSupplierMid` | Yassine | Tu as économisé, mais certains trouvent le goût moins bon. | Fournisseur, moyen | 58 |
| `chnSupplierBad` | client | Le café a changé, non ? Je l’aimais mieux avant. | Fournisseur, mauvais | 48 |

## 10. Écran de fin

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `chnEndTitle` | écran | Avant, pendant, après | titre | 21 |
| `chnEndColBefore` | écran | Avant | colonne 1 | 5 |
| `chnEndColDuring` | écran | Pendant | colonne 2 | 7 |
| `chnEndColAfter` | écran | Après | colonne 3 | 5 |
| `chnEndRowClients` | écran | Clients sur 100 | ligne 1 | 15 |
| `chnEndRowSales` | écran | Ventes | ligne 2 | 6 |
| `chnEndRowLeft` | écran | Ce qui te reste | ligne 3 | 15 |
| `chnEndNote` | écran | Une semaine en moyenne. | sous le tableau | 23 |
| `chnEndLesson` | écran | Tu n’as pas son argent. Tu as tes habitués. | phrase de fin | 43 |
| `chnEndGood` | Yassine | But atteint. Tu as gardé ton monde, et tu en as même gagné. | fin, bon | 59 |
| `chnEndMid` | Yassine | Tu as bien tenu pendant la promotion. Il manque un peu pour dépasser avant. | fin, moyen | 75 |
| `chnEndBad` | Yassine | Ils ont pris du monde. Ton café est là, et tu sais quoi essayer. | fin, mauvais | 64 |
| `chnEndWhyChange` | Yassine | Ce qui a manqué : tenir. Tu as changé de réponse en route. | fin, pas atteint, changements | 58 |
| `chnEndWhyFit` | Yassine | Ce qui a manqué : la bonne réponse pour ta rue. | fin, pas atteint, réponse peu adaptée | 47 |
| `chnEndWhyHour` | Yassine | Ce qui a manqué : le bon moment de la journée. | fin, pas atteint, effort mal placé | 46 |
| `chnEndBtn` | écran | Voir la suite | bouton | 13 |
| `chnNextTitle` | écran | La suite arrive | dernier écran | 15 |
| `chnNextText` | écran | Bientôt : ta part à toi | sous le titre | 23 |
| `chnNextBtn` | écran | Continuer à jouer | bouton | 17 |

## 11. Messages d'habitués

Une par semaine au plus, au hasard à graine, sans répétition, et seulement si la condition est vraie.

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `chnTalkSou1` | client | Deux dirhams, ça compte à la fin du mois. | Rue Soumaya, Prix | 41 |
| `chnTalkSou2` | client | En face, je regarde le prix, et je reviens ici. | Rue Soumaya, clients au-dessus du but | 47 |
| `chnTalkSou3` | client | Ta carte, je la garde avec mon argent. | Rue Soumaya, Fidélité | 38 |
| `chnTalkPel1` | client | Ton café sent bon depuis le trottoir. | Rue Pelvoux, Qualité | 37 |
| `chnTalkPel2` | client | La recette de la maison, on ne la trouve pas en face. | Rue Pelvoux, Qualité, recette à la carte | 53 |
| `chnTalkPel3` | client | En face c’est joli. Ici, c’est bon. | Rue Pelvoux, clients au-dessus du but | 35 |
| `chnTalkCal1` | client | Au bureau, on a tous ta carte à tampons. | Californie, Fidélité | 40 |
| `chnTalkCal2` | client | Tu te souviens de mon prénom. Ça fait plaisir le matin. | Californie, Fidélité | 55 |
| `chnTalkCal3` | client | Tôt le matin, il n’y a que toi d’ouvert et prêt. | Californie, effort du matin | 48 |
| `chnTalk1` | client | Comme d’habitude, s’il te plaît. | habitués présents | 32 |
| `chnTalk2` | client | J’ai essayé en face. La queue était longue. | C1 à C4 | 43 |
| `chnTalk3` | client | À midi, je n’ai pas le temps d’attendre. Sers-moi vite. | effort de midi | 55 |
| `chnTalk4` | client | Le soir, c’est agréable chez toi. | effort du soir | 33 |
| `chnTalkImane` | Imane | Chef, des clients comparent avec en face. Je leur souris et je sers. | Imane présente | 68 |
| `chnTalkNom` | Yassine | {nom} connaît déjà tes habitués. Ça, en face, ils ne l’ont pas. | avec employé | 63 |
| `chnTalkAloneH` | Khalti Fatima | Tu tiens ton café tout seul. Pense à manger. | sans employé, héros | 44 |
| `chnTalkAloneF` | Khalti Fatima | Tu tiens ton café toute seule. Pense à manger. | sans employé, héroïne | 46 |

## 12. Reprise d'une sauvegarde de 3b

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `chnBackTitle` | écran | Avant de reprendre | titre | 18 |
| `chnBackOne` | Yassine | Ton café tourne. En face, un grand local vient de se louer. | résumé 1 | 59 |
| `chnBackKeep` | écran | Ta caisse et ta carte sont là. | résumé 2 | 30 |
| `chnBackBtn` | écran | Voir la suite | bouton | 13 |

## Doutes (à faire relire par un Casablancais)

- « Sans rancune ? » et « Comme d'habitude » : oral naturel en français de Casa ?
- « C'est cadeau, pas un prêt » : juste dans la bouche d'une tante ?
- « Il y a la queue en face » : « la queue » ou « du monde » ?
- « Carte à tampons » et « le 10e offert » : compris dans un café de quartier ?
- « Débaucher » : trop français ? Autre choix : « prendre ton employé ».
- « Chef » adressé à une héroïne (question déjà ouverte en 3b).
- « Celui qui connaît ses clients reste debout » (Hajj Larbi) : registre juste ?
- Lieux et habitudes : bureaux près du boulevard de Californie, « avec mon argent » (rue Soumaya), « depuis le trottoir » (rue Pelvoux).
- « Moon Coffee » : vérifier qu'aucune enseigne réelle ne porte ce nom.

## À trancher (le cahier ne le dit pas)

- **Sans employé, C3** : lu comme « pas de débauchage, une ligne de Mouad ».
- **Imane ou autre** : le cahier cite Imane ; Hamza et Si Driss sont aussi prévus.
- **Débauchage** : moral 3 à 5 = reste ; 2 ou moins = hésite une semaine, puis reste ou part.
- **C7 et C8** : le cahier ne donne pas d'événement ; semaines calmes proposées.
- **Ouverture** : `chnOpenProblem` ou `chnOpenProblemNow` selon le moment où l'écran s'affiche.

## Compte

**192 textes, 1617 mots.** Plus de 80 caractères (à vérifier à 320 px) : 5 textes.
