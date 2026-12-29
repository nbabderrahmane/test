# Noss-Noss : textes de l’histoire 13 « L’associé »

**État : proposition, à relire par le propriétaire.** Sources : `histoires.md` (cahiers 12 et 13), `textes-h12.md`, `textes-lot-4b.md`, `validation-proprietaire.md`.

Conventions de l’histoire 12 : « écran » = interface ; « car. » = caractères, variables non remplacées. `…Opt` = titre d’un choix, `…Cost` et `…Plan` = ses sous-lignes. `…Fund`, `…Uncle`, `…Frn` = la même réplique selon l’associé signé (un seul s’affiche) : le fonds, Ammi Brahim, les franchisés (Anas parle pour eux). Le fonds et M. Bennis vouvoient. « responsable » = le salarié qui tient un café. Aucun texte n’accorde le joueur au féminin ou au masculin.

## Variables

| variable | sens |
|---|---|
| `{besoin}` | DH : à lever pour ouvrir cinq cafés |
| `{gain}` | DH : gain de l’entreprise par an |
| `{multiple}` | nombre d’années de gain payées (5 au cahier ; pas un montant) |
| `{valeur}` | DH : valeur de l’entreprise = {gain} × {multiple} |
| `{unepart}` | DH : valeur d’une part = {valeur} ÷ 100 |
| `{mes}` | tes parts sur 100 |
| `{sa}` | parts de l’associé sur 100 |
| `{k}` | parts offertes à Khalti Fatima |
| `{n}` | nombre : parts, cafés ou semaines, selon la ligne |
| `{leve}` | DH : argent levé = parts vendues × {unepart} |
| `{avant}` | valeur au départ : DH, ou parts avant (selon la ligne) |
| `{apres}` | DH, ou parts après (selon la ligne) |
| `{ouverture}` | DH : coût pour ouvrir un café |
| `{porte}` | DH : sarout (pas de porte), compris dans {ouverture} |
| `{offre}` | DH : offre de Moon Coffee pour tout |
| `{a}` | bas d’une fourchette (DH ou étoiles) |
| `{b}` | haut d’une fourchette |
| `{x}` | DH : autre montant |
| `{reste}` | DH : argent levé restant |

## 1. Annonces, deux semaines avant

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `assAnn2` | Yassine | La semaine prochaine, M. Bennis aura des nouvelles. | fin de la semaine A−2 | 51 |
| `assAnn2Why` | Yassine | Ta marque grandit. Elle intéresse du monde. | à la suite | 43 |
| `assAnn1Bennis` | M. Bennis | Le fonds revient la semaine prochaine. Préparez vos comptes. | fin de la semaine A−1 | 60 |
| `assAnn1Yas` | Yassine | La semaine prochaine, on calcule avant de dire oui. | à la suite | 51 |
| `assAnn1Word` | Yassine | On parlera de parts et d’associé. Je t’expliquerai. | à la suite | 51 |

## 2. Ouverture et but

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `assOpenTitle` | écran | L’associé | titre | 9 |
| `assOpenFund` | le fonds | Votre marque nous plaît. Parlons de vos cinq cafés. | premier message | 51 |
| `assOpenProblem` | écran | Ouvrir cinq cafés coûte trop cher pour toi. | problème | 43 |
| `assOpenWordAsso` | Yassine | Associé : il met de l’argent, il possède une partie avec toi. | à la suite | 61 |
| `assOpenWordPart` | Yassine | Part : l’entreprise coupée en 100 morceaux égaux, un par part. | à la suite | 62 |
| `assOpenOwn` | Yassine | Cafés en propre : des cafés à toi, pas à un franchisé. | à la suite | 54 |
| `assOpenTrade` | Yassine | Tu gardes moins, mais d’un gâteau plus gros. | à la suite | 44 |
| `assOpenSay` | Yassine | Et tu ne décides plus sans lui. | à la suite | 31 |
| `assOpenWordRaise` | Yassine | Lever de l’argent : faire entrer l’argent d’un associé. | à la suite | 55 |
| `assOpenGoal` | écran | But : lever {besoin} DH et ouvrir 5 cafés à toi. | but chiffré | 48 |
| `assOpenGoalKeep` | écran | Garder au moins 51 parts sur 100. | but, suite | 33 |
| `assOpenGoalWorth` | écran | À la fin, ta part vaut plus qu’au début. | but, suite | 40 |
| `assOpenWeeks` | écran | Tu as 10 semaines. | sous le but | 18 |
| `assOpenBtn` | écran | Faire le calcul | bouton | 15 |

## 3. Le calcul de Yassine : valeur et 100 parts

Trois écrans : la valeur, les parts, ce que ça vaut.

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `assCalcTitle` | écran | Ça vaut combien ? | titre, écran 1 | 17 |
| `assCalcWord` | Yassine | La valeur de l’entreprise : le prix qu’on paierait pour tout. | écran 1 | 61 |
| `assCalcGain` | écran | Gain par an : {gain} DH | ligne 1 | 23 |
| `assCalcGainWhy` | Yassine | Le gain : ce qui reste après toutes les dépenses. | sous la ligne 1 | 49 |
| `assCalcMult` | écran | Années payées : {multiple} | ligne 2 | 26 |
| `assCalcMultWhy` | Yassine | Ici, on paie {multiple} années de gain. | sous la ligne 2 | 39 |
| `assCalcValue` | écran | Valeur : {gain} × {multiple} = {valeur} DH | résultat | 42 |
| `assCalcNotCash` | Yassine | Ce n’est pas de l’argent en caisse. C’est un prix. | sous le résultat | 50 |
| `assCalcNext` | écran | Voir les parts | bouton, écran 1 | 14 |
| `assPartTitle` | écran | Tes 100 parts | titre, écran 2 | 13 |
| `assPartOne` | écran | 1 part vaut {unepart} DH | sous le titre | 24 |
| `assPartBefore` | écran | Avant : 100 parts sur 100 à toi | barre avant, avec un symbole | 31 |
| `assPartBeforeWorth` | écran | Tes parts valent {avant} DH | sous la barre avant | 27 |
| `assPartAfter` | écran | Après : {mes} parts à toi, {sa} à ton associé | barre après, deux symboles | 45 |
| `assPartAfterWorth` | écran | Tes parts valent {apres} DH | sous la barre après | 27 |
| `assPartRaise` | écran | Argent levé : {sa} × {unepart} = {leve} DH | à la suite | 42 |
| `assPartWhere` | Yassine | Cet argent va dans l’entreprise, pas dans ta poche. | à la suite | 51 |
| `assPartGrow` | Yassine | Si les cafés marchent, chaque part vaudra plus. | à la suite | 47 |
| `assPartRisk` | Yassine | Sinon, elle vaudra moins. Rien n’est promis. | à la suite | 44 |
| `assPartRule` | Yassine | 51 parts sur 100 : au vote, c’est toi qui décides. | conclusion | 50 |
| `assCalcBtn` | écran | Voir les associés | bouton, écran 2 | 17 |

## 4. Fiches des trois associés

Un associé à la fois. Chaque droit affiché ici est repris dans la lettre. « Ammi Brahim » : commerçant de la famille élargie.

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `assCardTitle` | écran | Qui fait entrer ? | titre | 17 |
| `assCardTip` | Yassine | Regarde ce qu’il veut, pas seulement son argent. | au-dessus des fiches | 48 |
| `assCardMoney` | écran | Argent apporté : {leve} DH | chaque fiche | 26 |
| `assCardParts` | écran | Il prend {sa} parts sur 100 | fiche fonds et Ammi Brahim | 27 |
| `assCardPartsFrn` | écran | Ils prennent {sa} parts sur 100 | fiche franchisés | 31 |
| `assCardFundName` | écran | Le fonds | fiche 1, nom | 8 |
| `assCardFundWhere` | écran | Bureaux à Casa Finance City | fiche 1 | 27 |
| `assCardFundMoney` | écran | Beaucoup d’argent | fiche 1 | 17 |
| `assCardFundSeat` | écran | Veut un siège | fiche 1 | 13 |
| `assCardFundHaste` | écran | Pressé de revendre ses parts | fiche 1 | 28 |
| `assCardFundSay` | le fonds | Nous apportons beaucoup. Nous voulons avancer vite. | fiche 1, message | 51 |
| `assCardFundWord` | Yassine | Un fonds : il place l’argent d’autres gens dans des entreprises. | fiche 1, aide | 64 |
| `assCardSeatWord` | Yassine | Siège : une chaise à la table des grandes décisions. | fiche 1, aide | 52 |
| `assCardUncleName` | écran | Ammi Brahim | fiche 2, nom | 11 |
| `assCardUncleWho` | écran | Commerçant de la famille | fiche 2 | 24 |
| `assCardUncleMoney` | écran | Peu d’argent | fiche 2 | 12 |
| `assCardUncleCalm` | écran | Très patient | fiche 2 | 12 |
| `assCardUncleNosy` | écran | Se mêle de tout | fiche 2 | 15 |
| `assCardUncleSay` | Ammi Brahim | Je ne suis pas pressé. Mais je passerai voir. | fiche 2, message | 45 |
| `assCardFrnName` | écran | Tes franchisés réunis | fiche 3, nom | 21 |
| `assCardFrnMoney` | écran | Argent moyen | fiche 3 | 12 |
| `assCardFrnGrain` | écran | Veulent des grains moins chers | fiche 3 | 30 |
| `assCardFrnKnow` | écran | Connaissent le métier | fiche 3 | 21 |
| `assCardFrnSay` | Anas | On met ensemble. Mais aide-nous sur le prix des grains. | fiche 3, message | 55 |
| `assCardPickOpt` | écran | Voir sa lettre | bouton, fonds et Ammi Brahim | 14 |
| `assCardPickFrnOpt` | écran | Voir leur lettre | bouton, franchisés | 16 |
| `assCardNextOpt` | écran | Voir un autre | bouton | 13 |

## 5. La lettre d’intention, à blanc

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `assLetBanner` | écran | Lettre à blanc | bandeau | 14 |
| `assLetWord` | Yassine | Lettre d’intention : l’offre écrite, avant de signer. | avant | 53 |
| `assLetFree` | Yassine | Rien n’est signé. Tu peux refuser sans frais. | à la suite | 45 |
| `assLetTitle` | écran | La lettre | titre | 9 |
| `assLetValue` | écran | Valeur de l’entreprise : {valeur} DH | ligne 1 | 36 |
| `assLetParts` | écran | Parts : {mes} à toi, {sa} à l’associé | ligne 2 | 37 |
| `assLetMoney` | écran | Argent levé : {leve} DH | ligne 3 | 23 |
| `assLetRights` | écran | Ses droits | sous-titre | 10 |
| `assLetAccounts` | écran | Voir les comptes chaque mois | droit, les trois | 28 |
| `assLetAdvice` | écran | Donner son avis chaque semaine | droit, les trois | 30 |
| `assLetVote` | écran | Voter les grandes décisions, part par part | droit, les trois | 42 |
| `assLetVoteWhat` | Yassine | Grandes décisions : la qualité, une vente, un désaccord. | sous ce droit | 56 |
| `assLetSeat` | écran | Un siège à la table des décisions | droit du fonds | 33 |
| `assLetResell` | écran | Il pourra chercher à revendre ses parts | droit du fonds | 39 |
| `assLetNosy` | écran | Passer dans tes cafés quand il veut | droit d’Ammi Brahim | 35 |
| `assLetGrain` | écran | Demander des grains moins chers | droit des franchisés | 31 |
| `assLetOnly` | Yassine | Ce qui n’est pas écrit ici n’est pas un droit. | sous les droits | 46 |
| `assLetCafes` | écran | Prévu : cet argent ouvre {n} cafés | prévision | 34 |
| `assLetRange` | écran | Ta part à la fin : entre {a} et {b} DH | prévision, fourchette | 38 |
| `assLetShort` | Yassine | L’argent ne suffit pas pour 5 cafés tout de suite. | si levée sous {besoin} | 50 |
| `assLetShortMore` | Yassine | La suite viendra des gains de tes cafés, ou pas. | à la suite | 48 |
| `assLetSignOpt` | écran | Signer | bouton 1 | 6 |
| `assLetBackOpt` | écran | Voir un autre | bouton 2 | 13 |
| `assLetNoOpt` | écran | Refuser | bouton 3 | 7 |
| `assLetSignedFund` | le fonds | C’est signé. Nous attendons vos comptes. | après « Signer », fonds | 40 |
| `assLetSignedUncle` | Ammi Brahim | C’est signé. On travaille en famille, proprement. | après « Signer », Ammi Brahim | 49 |
| `assLetSignedFrn` | Anas | C’est signé. Ton nom, c’est aussi notre affaire. | après « Signer », franchisés | 48 |
| `assLetGot` | écran | Reçu en caisse : {leve} DH | après « Signer » | 26 |
| `assLetNo` | Yassine | Tu as refusé. Aucun frais. Tu peux attendre. | après « Refuser » | 44 |

## 6. Les deux décisions par tour

Décision 1 : où va l’argent. Décision 2 : répondre à l’avis de l’associé. La ligne de confiance est toujours visible avant de choisir.

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `assUseTitle` | écran | Ton argent | décision 1, titre | 10 |
| `assUseLeft` | écran | Argent levé restant : {x} DH | sous le titre | 28 |
| `assUseFirst` | Yassine | Chaque semaine, choisis où va cet argent. | première fois | 41 |
| `assUseCafeOpt` | écran | Nouveau café | choix 1 | 12 |
| `assUseCafeCost` | écran | {ouverture} DH pour l’ouvrir | coût | 28 |
| `assUseCafeDetail` | écran | Dont sarout (pas de porte) : {porte} DH | coût, détail | 39 |
| `assUseCafePlan` | écran | Prévu : reste entre {a} et {b} DH par semaine | prévu | 45 |
| `assUseHubOpt` | écran | La centrale | choix 2 | 11 |
| `assUseHubCost` | écran | {x} DH pour l’agrandir | coût | 22 |
| `assUseHubPlan` | écran | Prévu : grains moins chers pour tes cafés | prévu | 41 |
| `assUseKeepOpt` | écran | La réserve | choix 3 | 10 |
| `assUseKeepCost` | écran | Aucune dépense cette semaine | coût | 28 |
| `assUseKeepPlan` | écran | Prévu : de quoi tenir une semaine dure | prévu | 38 |
| `assUseKeepWord` | Yassine | La réserve : l’argent gardé pour les coups durs. | sous le choix 3 | 48 |
| `assUseSpent` | écran | Dépensé : {x} DH. Il reste {reste} DH. | après le choix | 38 |
| `assTellTitle` | écran | Son avis | décision 2, titre | 8 |
| `assTellFirst` | Yassine | Réponds à ton associé. La confiance peut bouger. | première fois | 48 |
| `assSayCafeFund` | le fonds | Ouvrez un café. Notre argent ne doit pas dormir. | avis, fonds | 48 |
| `assSayCafeUncle` | Ammi Brahim | J’ai vu un bon local. Ouvre, avant qu’il parte. | avis, Ammi Brahim | 47 |
| `assSayCafeFrn` | Anas | Un café de plus, et le nom se voit mieux. | avis, franchisés | 41 |
| `assSayHubFund` | le fonds | Investissez dans la centrale. La marge y gagnera. | avis, fonds | 49 |
| `assSayHubUncle` | Ammi Brahim | Achète en gros. Un commerçant sait ça. | avis, Ammi Brahim | 38 |
| `assSayHubFrn` | Anas | Mets dans la centrale. Nos grains coûteront moins. | avis, franchisés | 50 |
| `assSayKeepFund` | le fonds | Gardez une réserve ce mois-ci. Restez prudents. | avis, fonds | 47 |
| `assSayKeepUncle` | Ammi Brahim | Garde des sous. On ne sait jamais. | avis, Ammi Brahim | 34 |
| `assSayKeepFrn` | Anas | Garde de la réserve. Les semaines dures, ça arrive. | avis, franchisés | 51 |
| `assFollowOpt` | écran | Suivre son avis | choix 1 | 15 |
| `assFollowPlan` | écran | Ton choix devient le sien. Confiance : monte | effet | 44 |
| `assExplainOpt` | écran | Expliquer ton choix | choix 2 | 19 |
| `assExplainPlan` | écran | Une heure ensemble. Confiance : tient | effet | 37 |
| `assOverOpt` | écran | Passer outre | choix 3 | 12 |
| `assOverPlan` | écran | Tu gardes ton choix. Confiance : baisse | effet | 39 |
| `assOverWord` | Yassine | Passer outre : faire à ton idée, sans son accord. | sous le choix 3 | 49 |
| `assSameSay` | écran | Vous êtes d’accord cette semaine. | si ton choix = son avis | 33 |

## 7. Jauge de confiance

Des mots et un symbole, jamais la couleur seule. Aucun chiffre.

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `assTrustTitle` | écran | La confiance | titre de la jauge | 12 |
| `assTrustWord` | Yassine | La confiance : ce que ton associé attend encore de toi. | premier affichage | 55 |
| `assTrustHigh` | écran | Solide | niveau haut, avec une coche | 6 |
| `assTrustMid` | écran | Fragile | niveau moyen, avec un triangle | 7 |
| `assTrustLow` | écran | Abîmée | niveau bas, avec une croix | 6 |
| `assTrustUp` | écran | La confiance monte | après réponse, flèche haut | 18 |
| `assTrustSame` | écran | La confiance tient | après réponse, trait | 18 |
| `assTrustDown` | écran | La confiance baisse | après réponse, flèche bas | 19 |
| `assTrustHighFx` | écran | Solide : un désaccord se règle en parlant. | aide de la jauge | 42 |
| `assTrustLowFx` | écran | Abîmée : chaque désaccord part au vote. | aide de la jauge | 39 |
| `assTrustReplyFund` | le fonds | Nous prenons note. Expliquez-vous la prochaine fois. | après « Passer outre », fonds | 52 |
| `assTrustReplyUncle` | Ammi Brahim | Bon. Tu fais comme tu veux, alors. | après « Passer outre », Ammi Brahim | 34 |
| `assTrustReplyFrn` | Anas | On aurait aimé être écoutés. | après « Passer outre », franchisés | 28 |
| `assTrustOkFund` | le fonds | C’est clair. Merci pour l’explication. | après « Expliquer », fonds | 38 |
| `assTrustOkUncle` | Ammi Brahim | Ah, je comprends mieux. Ça se tient. | après « Expliquer », Ammi Brahim | 36 |
| `assTrustOkFrn` | Anas | D’accord. Au moins, on sait pourquoi. | après « Expliquer », franchisés | 37 |

## 8. Semaines A1 à A10

Chaque événement est annoncé à la fin de la semaine d’avant.

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `assA1Scene` | écran | Première semaine à deux. | début de A1 | 24 |
| `assA1Say` | Khalti Fatima | Un associé ! Lis bien avant chaque signature. | début de A1 | 45 |
| `assA1Ann` | Yassine | La semaine prochaine, il demandera les comptes. | fin de A1 | 47 |
| `assA2SayFund` | le fonds | Envoyez-nous les comptes chaque mois, s’il vous plaît. | début de A2, fonds | 54 |
| `assA2SayUncle` | Ammi Brahim | Montre-moi le cahier, chaque mois. | début de A2, Ammi Brahim | 34 |
| `assA2SayFrn` | Anas | On voudrait voir les comptes chaque mois. | début de A2, franchisés | 41 |
| `assA2Right` | Yassine | C’est son droit. Il est écrit dans la lettre. | à la suite | 45 |
| `assA2Title` | écran | Les comptes | décision, titre | 11 |
| `assA2FullOpt` | écran | Tout montrer | choix 1 | 12 |
| `assA2FullCost` | écran | {x} DH pour préparer les comptes | coût | 32 |
| `assA2FullPlan` | écran | Prévu : la confiance monte | prévu | 26 |
| `assA2ShortOpt` | écran | Juste le résumé | choix 2 | 15 |
| `assA2ShortCost` | écran | Aucun coût | coût | 10 |
| `assA2ShortPlan` | écran | Prévu : la confiance baisse un peu | prévu | 34 |
| `assA2Ann` | Yassine | La semaine prochaine, un café peut ouvrir avec son argent. | fin de A2 | 58 |
| `assA3Scene` | écran | Premier café ouvert avec l’argent levé. | début de A3, si ouvert | 39 |
| `assA3Mgr` | responsable | Je tiens le café. Venez voir quand vous voulez. | à la suite | 47 |
| `assA3MgrWord` | Yassine | Un responsable tient un café à ta place, contre un salaire. | à la suite | 59 |
| `assA3None` | écran | Pas encore de nouveau café. L’argent attend. | début de A3, sinon | 44 |
| `assA3Plan` | écran | Prévu : ce café laisse entre {a} et {b} DH | prévision | 42 |
| `assA3Ann` | Mouad | La semaine prochaine, il aura une idée sur la qualité. | fin de A3 | 54 |
| `assA4SayFund` | le fonds | Prenez des grains moins chers. La marge montera. | début de A4, fonds | 48 |
| `assA4SayUncle` | Ammi Brahim | Un peu moins de café par tasse, qui le verra ? | début de A4, Ammi Brahim | 46 |
| `assA4SayFrn` | Anas | Des grains moins chers, même moins bons, ça nous aide. | début de A4, franchisés | 54 |
| `assA4Warn` | Yassine | Les clients sentent la différence. Ta note suit. | à la suite | 48 |
| `assA4Title` | écran | La qualité | décision, titre | 10 |
| `assA4YesOpt` | écran | Baisser la qualité | choix 1 | 18 |
| `assA4YesCost` | écran | Tu gagnes {x} DH par semaine | coût | 28 |
| `assA4YesPlan` | écran | Prévu : note entre {a} et {b} étoiles | prévu | 37 |
| `assA4MixOpt` | écran | Chercher moins cher | choix 2 | 19 |
| `assA4MixCost` | écran | {x} DH pour goûter et comparer | coût | 30 |
| `assA4MixPlan` | écran | Prévu : même goût, petite économie | prévu | 34 |
| `assA4NoOpt` | écran | Garder la recette | choix 3 | 17 |
| `assA4NoCost` | écran | Aucun coût. La confiance baisse. | coût | 32 |
| `assA4NoPlan` | écran | Prévu : ta note tient | prévu | 21 |
| `assA4Ann` | Yassine | La semaine prochaine, un désaccord ira au vote. | fin de A4 | 47 |
| `assA5Ann` | Yassine | La semaine prochaine sera faible. Il va s’inquiéter. | fin de A5 | 52 |
| `assA6Scene` | écran | Semaine faible dans tous tes cafés. | début de A6 | 35 |
| `assA6SayFund` | le fonds | Ces chiffres nous inquiètent. Que comptez-vous faire ? | début de A6, fonds | 54 |
| `assA6SayUncle` | Ammi Brahim | La caisse est légère. Je ne dors plus bien. | début de A6, Ammi Brahim | 43 |
| `assA6SayFrn` | Anas | Chez nous aussi, c’est calme. On s’inquiète. | début de A6, franchisés | 44 |
| `assA6Title` | écran | Une semaine faible | décision, titre | 18 |
| `assA6TellOpt` | écran | Montrer ton plan | choix 1 | 16 |
| `assA6TellCost` | écran | Une heure avec les chiffres | coût | 27 |
| `assA6TellPlan` | écran | Prévu : la confiance tient | prévu | 26 |
| `assA6CutOpt` | écran | Réduire les dépenses | choix 2 | 20 |
| `assA6CutCost` | écran | Moins d’achats, service plus lent | coût | 33 |
| `assA6CutPlan` | écran | Prévu : reste entre {a} et {b} DH | prévu | 33 |
| `assA6WaitOpt` | écran | Attendre | choix 3 | 8 |
| `assA6WaitCost` | écran | Aucun coût | coût | 10 |
| `assA6WaitPlan` | écran | Prévu : la confiance baisse | prévu | 27 |
| `assA6Ann` | Mouad | La semaine prochaine, il aura une offre pour toi. | fin de A6 | 49 |
| `assA7SayFund` | le fonds | Nous pouvons ajouter {leve} DH, contre 10 parts de plus. | début de A7, fonds | 56 |
| `assA7SayUncle` | Ammi Brahim | J’ajoute {leve} DH, et tu me donnes 10 parts. | début de A7, Ammi Brahim | 45 |
| `assA7SayFrn` | Anas | On peut ajouter {leve} DH, contre 10 parts. | début de A7, franchisés | 43 |
| `assA7Math` | écran | Tes parts : {avant} puis {apres} sur 100 | avant de choisir | 40 |
| `assA7Low` | Yassine | Sous 51 parts, tu ne décides plus au vote. | si {apres} sous 51 | 42 |
| `assA7Title` | écran | Encore de l’argent | décision, titre | 18 |
| `assA7YesOpt` | écran | Accepter | choix 1 | 8 |
| `assA7YesCost` | écran | 10 parts contre {leve} DH | coût | 25 |
| `assA7YesPlan` | écran | Prévu : ta part vaut entre {a} et {b} DH | prévu | 40 |
| `assA7NoOpt` | écran | Refuser | choix 2 | 7 |
| `assA7NoCost` | écran | Aucun frais. Tes parts ne bougent pas. | coût | 38 |
| `assA7NoPlan` | écran | Prévu : ta part vaut entre {a} et {b} DH | prévu | 40 |
| `assA7Ann` | Yassine | La semaine prochaine, Khalti Fatima passe te voir. | fin de A7 | 50 |
| `assA8Say` | Khalti Fatima | Mes premiers 1 500 DH, ils ont bien travaillé, non ? | début de A8 | 52 |
| `assA8Ask` | Khalti Fatima | Je ne demande rien. Je suis curieuse, c’est tout. | à la suite | 49 |
| `assA8Paid` | Yassine | Son prêt n’avait ni frais ni intérêt. Des parts : un cadeau. | à la suite | 60 |
| `assA8Title` | écran | Pour Khalti | décision, titre | 11 |
| `assA8GiveOpt` | écran | Offrir des parts | choix 1 | 16 |
| `assA8GiveCost` | écran | {k} de tes parts, soit {x} DH | coût | 29 |
| `assA8GivePlan` | écran | Tes parts : {avant} puis {apres} sur 100 | effet | 40 |
| `assA8NoOpt` | écran | Pas de parts | choix 2 | 12 |
| `assA8NoCost` | écran | Tes parts ne bougent pas | coût | 24 |
| `assA8Thanks` | Khalti Fatima | Des parts, à moi ? Que Dieu te garde. | après « Offrir » | 37 |
| `assA8Fine` | Khalti Fatima | Garde tout. Ton café chaud me suffit. | après « Pas de parts » | 37 |
| `assA8Ann` | Yassine | La semaine prochaine, Moon Coffee viendra avec une offre. | fin de A8 | 57 |
| `assA9Say` | Moon Coffee | Nous rachetons tout : {offre} DH. Réponse cette semaine. | début de A9 | 56 |
| `assA9Math` | écran | Pour tes {mes} parts : {x} DH | à la suite | 29 |
| `assA9SayFund` | le fonds | Cette offre nous intéresse. Nous voulons vendre. | avis, fonds | 48 |
| `assA9SayUncle` | Ammi Brahim | Vendre ? Je préfère garder l’affaire. | avis, Ammi Brahim | 37 |
| `assA9SayFrn` | Anas | Si tu vends, nos cafés changent de nom. | avis, franchisés | 39 |
| `assA9Title` | écran | Tout vendre ? | décision, titre | 13 |
| `assA9SellOpt` | écran | Vendre | choix 1 | 6 |
| `assA9SellCost` | écran | Tu reçois {x} DH et cèdes tes cafés | coût | 35 |
| `assA9KeepOpt` | écran | Garder | choix 2 | 6 |
| `assA9KeepCost` | écran | Aucun frais. La partie continue. | coût | 32 |
| `assA9VoteNote` | écran | Une vente se décide au vote. | sous les choix | 28 |
| `assA9SellAsk` | écran | Vendre toute l’entreprise ? | confirmation | 27 |
| `assA9SellYes` | écran | Oui, vendre | confirmation, bouton 1 | 11 |
| `assA9SellNo` | écran | Annuler | confirmation, bouton 2 | 7 |
| `assA9Ann` | Yassine | La semaine prochaine, c’est le bilan. | fin de A9 | 37 |
| `assA10Scene` | Yassine | Dix semaines. Comptons tes parts et leur valeur. | début de A10 | 48 |

## 9. Le vote

A5, puis chaque désaccord quand la confiance est abîmée, et la vente de A9.

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `assVoteTitle` | écran | Le vote | titre | 7 |
| `assVoteWord` | Yassine | Au vote, chaque part compte pour une voix. | première fois | 42 |
| `assVoteAskFund` | le fonds | Nous voulons ouvrir plus vite. Votons. | A5, fonds | 38 |
| `assVoteAskUncle` | Ammi Brahim | Je veux changer le fournisseur de lait. On vote. | A5, Ammi Brahim | 48 |
| `assVoteAskFrn` | Anas | On veut des grains moins chers. On vote. | A5, franchisés | 40 |
| `assVoteYesOpt` | écran | Voter pour | bouton 1 | 10 |
| `assVoteNoOpt` | écran | Voter contre | bouton 2 | 12 |
| `assVoteMine` | écran | Toi : {mes} parts | décompte, symbole rond | 17 |
| `assVoteHis` | écran | Associé : {sa} parts | décompte, symbole carré | 20 |
| `assVoteKhalti` | écran | Khalti Fatima : {k} parts, avec toi | décompte, si parts offertes | 35 |
| `assVoteWin` | écran | Ton choix passe : {n} parts sur 100 | résultat gagné | 35 |
| `assVoteLose` | écran | Son choix passe : {n} parts sur 100 | résultat perdu | 35 |
| `assVoteTie` | écran | 50 contre 50 : rien ne change. | égalité | 30 |
| `assVoteWinSay` | Yassine | Tu restes aux commandes. Explique-lui quand même. | après gain | 49 |
| `assVoteLoseSay` | Yassine | Les parts décident. Cette fois, il a la main. | après défaite | 45 |

## 10. Bilans de semaine

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `assSumTitle` | écran | Ta semaine | titre | 10 |
| `assSumCafes` | écran | Cafés à toi : {n} sur 5 | suivi du but | 23 |
| `assSumRaised` | écran | Levé : {leve} sur {besoin} DH | suivi du but | 29 |
| `assSumParts` | écran | Tes parts : {mes} sur 100 (au moins 51) | suivi du but | 39 |
| `assSumGain` | écran | Gain par an : {gain} DH | suivi | 23 |
| `assSumValue` | écran | Valeur : {gain} × {multiple} = {valeur} DH | suivi | 42 |
| `assSumMine` | écran | Ta part vaut {x} DH (début : {avant}) | suivi du but | 37 |
| `assSumRange` | écran | Prévu : {a} à {b} DH. Constaté : {x} DH. | chaque bilan | 40 |
| `assSumGainWhy` | Yassine | Le gain par an est calculé sur tes dernières semaines. | premier bilan | 54 |
| `assSumGood` | Yassine | Les cafés gagnent, ta part prend de la valeur. | verdict, bon | 46 |
| `assSumMid` | Yassine | Ça tient, mais surveille la confiance. | verdict, confiance fragile | 38 |
| `assSumBad` | Yassine | La valeur baisse. Regarde d’abord tes cafés faibles. | verdict, mauvais | 52 |
| `assSumParts51` | Yassine | Tu es sous 51 parts. Au vote, il décide. | sous 51 parts | 40 |

## 11. Écran de fin

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `assEndTitle` | écran | Tes parts | titre | 9 |
| `assEndWeeks` | écran | Après dix semaines | sous le titre | 18 |
| `assEndColBefore` | écran | Début | colonne 1 | 5 |
| `assEndColAfter` | écran | Fin | colonne 2 | 3 |
| `assEndParts` | écran | {n} parts sur 100 | sous chaque colonne | 17 |
| `assEndWorth` | écran | Valeur : {x} DH | sous chaque colonne | 15 |
| `assEndCafes` | écran | Cafés à toi : {n} | sous les colonnes | 17 |
| `assEndLesson` | Yassine | Mieux vaut la moitié d’un grand café que tout d’un petit. | phrase de fin | 57 |
| `assEndLessonIf` | Yassine | À condition de rester aux commandes. | à la suite | 36 |
| `assEndGood` | Yassine | But atteint : cinq cafés, et tu restes aux commandes. | but atteint | 53 |
| `assEndParts51` | Yassine | La maison a grandi, mais tu n’as plus la majorité. | sous 51 parts | 50 |
| `assEndFew` | Yassine | Tu décides, mais il manque des cafés. | moins de 5 cafés | 37 |
| `assEndWorthLow` | Yassine | Ta part vaut moins qu’au début. Regarde les cafés faibles. | valeur en baisse | 58 |
| `assEndNone` | Yassine | Tu as tout gardé. Les cinq cafés attendront. | aucun associé | 44 |
| `assEndSold` | Yassine | Tu as vendu. L’argent est là, l’affaire n’est plus à toi. | vente en A9 | 57 |
| `assEndFatima` | Khalti Fatima | Cinq cafés ! Viens, le couscous t’attend. | fin, but atteint | 41 |
| `assEndFatimaNot` | Khalti Fatima | Passe à la maison. On en parlera tranquillement. | fin, but manqué | 48 |
| `assEndLarbi` | Hajj Larbi | Un bon associé, on le choisit comme un bon voisin. | fin, but atteint | 50 |
| `assEndBtn` | écran | Voir la suite | bouton | 13 |
| `assNextTitle` | écran | La suite arrive | dernier écran | 15 |
| `assNextText` | écran | Bientôt : diriger sans tout faire | sous le titre | 33 |
| `assNextBtn` | écran | Continuer à jouer | bouton | 17 |

## 12. Erreurs et cas limites

Les prêts de famille sont toujours sans frais ni intérêt. Reprise d’une sauvegarde de fin d’histoire 12 incluse.

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `assErrChoice` | écran | Fais tes deux choix pour continuer. | choix manquant | 35 |
| `assErrCash` | écran | Il manque {x} DH pour ce choix. | choix grisé | 31 |
| `assErrMax` | écran | Tes cinq cafés sont ouverts. | « Nouveau café » grisé | 28 |
| `assErrNoFrn` | écran | Il faut des franchisés pour cette offre. | fiche 3 grisée | 40 |
| `assErrNoAsso` | écran | Aucun associé signé cette semaine. | après les trois refus | 34 |
| `assErrBack` | Mouad | La semaine prochaine, les offres peuvent revenir. | à la suite | 49 |
| `assErrAlone` | écran | Sans associé, tu avances avec ta caisse. | semaines sans associé | 40 |
| `assErrRisk` | Yassine | La semaine prochaine, il peut manquer {x} DH. | une semaine avant | 45 |
| `assErrHelp` | Khalti Fatima | Je te prête {x} DH. Sans frais, sans intérêt. | aide de famille | 45 |
| `assErrHelpBack` | Khalti Fatima | Tu me rends quand tu peux. | à la suite | 26 |
| `assErrHelpOwed` | Khalti Fatima | Tu me dois encore. Cette fois, je donne {x} DH. | aide réduite | 47 |
| `assErrHelpNo` | Khalti Fatima | Je ne peux pas plus. Regardons quoi arrêter. | plus d’aide | 44 |
| `assErrLoanAcc` | écran | Prêt de Khalti : {x} DH, sans frais | compte | 35 |
| `assErrLeft` | écran | Il te reste {n} semaines pour le but. | 3 semaines avant la fin | 37 |
| `assErrPartsAsk` | écran | Tu passeras à {apres} parts. Sûr ? | confirmation sous 51 | 34 |
| `assErrPartsYes` | écran | Oui, continuer | confirmation, bouton 1 | 14 |
| `assErrPartsNo` | écran | Annuler | confirmation, bouton 2 | 7 |
| `assErrLastWeek` | écran | Refaire la semaine | bouton annuler | 18 |
| `assErrRestart` | écran | Recommencer l’histoire | menu | 22 |
| `assErrSave` | écran | Partie non enregistrée sur ce téléphone. | stockage indisponible | 40 |
| `assBackTitle` | écran | Avant de reprendre | titre, vieille sauvegarde | 18 |
| `assBackCafe` | Yassine | Tes cafés tournent et ton nom est connu. | résumé 1 | 40 |
| `assBackKeep` | écran | Ta caisse, tes cafés et tes franchisés sont là. | résumé 2 | 47 |
| `assBackNews` | M. Bennis | Le fonds souhaite vous revoir. Quand voulez-vous ? | résumé 3 | 50 |
| `assBackBtn` | écran | Voir la suite | bouton | 13 |

## Doutes (à faire relire par un Casablancais)

- « Ammi Brahim » : appellation naturelle pour un parent éloigné commerçant ? Prénom sans personne connue ?
- « Associé », « parts », « valeur de l’entreprise », « siège », « fonds », « lettre d’intention » : compris avec une phrase ?
- « Siège » peut s’entendre « siège de la société » : « une place » serait-il plus clair ?
- « Casa Finance City » cité tel quel (question 21) : un fonds fictif installé là, est-ce gênant ?
- Khalti Fatima et les parts (question 22) : offrir, ou refuser, sans gêne des deux côtés ?
- « Que Dieu te garde » (`assA8Thanks`) : formule courante, mais religieuse ; sinon « Tu me touches beaucoup. »
- « Le couscous t’attend » (`assEndFatima`) : naturel, sans cliché ?
- « Passer outre » : trop soutenu à l’oral ? Sinon « Faire à ton idée ».
- « Sarout (pas de porte) », « des sous », « le cahier » (les comptes), « Bon local » : oral de Casa ?
- « Vous êtes d’accord », « On met ensemble » (`assCardFrnSay`) : tournures naturelles ?
- « Un bon associé, on le choisit comme un bon voisin » : ce n’est pas un proverbe cité, à confirmer.

## À trancher (le cahier ne le dit pas)

- **Cible du robot passif** : avec 15 ou 25 parts, même plus 10 en A7 et les parts de Khalti, on reste au-dessus de 51. « Passe sous 51 dans tous les cas » n’est possible qu’avec le fonds (40 + 10 + Khalti). À corriger dans le cahier ou les montants.
- **`{besoin}` et « peu d’argent »** : 15 parts ne lèvent sans doute pas `{besoin}`. Peut-on atteindre le but avec chaque associé ? Écrit : avertissement `assLetShort`.
- **Un seul associé**, ou plusieurs successivement ? Écrit : un seul.
- **D’où viennent les 10 parts de A7 et celles de Khalti** : écrit, de tes parts.
- **Valeur après l’entrée d’argent** : gardée à `{gain}` × `{multiple}`, sans ajouter la caisse.
- **« Ta part vaut plus qu’au début »** : début = 100 parts avant signature. Il faut donc que la valeur monte beaucoup.
- **Égalité 50 / 50** au vote : écrit « rien ne change ».
- **Sujet du vote en A5** : inventé, un par associé.
- **Moon Coffee** comme concurrent de A9 ; la vente est soumise au vote, donc un associé majoritaire pourrait l’imposer.
- **Choix de A2, A4, A6** : proposés par le rédacteur. Échelle de la confiance : trois niveaux.
- **Aucun franchisé** à la fin de l’histoire 12 : la fiche 3 est grisée.

## Compte

**314 textes, 1930 mots.** Plus de 70 caractères : 0. Boutons : 22 au plus. Titres d’écran : 20 au plus.
