# Noss-Noss : textes de l’histoire 15 « La Bourse de Casablanca »

**État : proposition, à relire par le propriétaire.** Sources : `histoires.md` (cahiers des histoires 13 à 15), `textes-h12.md`, `textes-lot-4b.md`, `validation-proprietaire.md`.

Conventions : « écran » = interface ; « car. » = caractères, variables non remplacées. `…Opt` = titre d’un choix, `…Cost` = son coût, `…Plan` = sa prévision, `…Btn` = bouton. M. Bennis vouvoie. « l’associé » = celui choisi à l’histoire 13 (aucun nom ni accord dépendant de lui). Un tour = un mois ; les annonces « la semaine prochaine » ne servent qu’avant le premier tour. Couleurs jamais seules : coche, croix, flèche, triangle.

## Variables

| variable | sens |
|---|---|
| `{objectif}` | DH à lever (but) |
| `{valeur}`, `{multiple}` | DH : valeur de l’entreprise ; nombre d’années de gain (histoire 13) |
| `{actions}`, `{mes}`, `{vendues}`, `{reste}`, `{autre}`, `{fat}` | nombres d’actions : total, tiennes, vendues, restantes, plus gros actionnaire après toi, Khalti Fatima |
| `{n}`, `{total}`, `{t}` | nombre (parts sur 100, semaines, mois, cafés, annonces tenues, actions) ; numéro du trimestre |
| `{prix}`, `{prix1}`–`{prix3}`, `{avant}`, `{apres}`, `{offre}`, `{seuil}` | DH par action (dans `ipoFatimaWorth` : DH pour toutes ses actions) |
| `{leve}`, `{leve1}`–`{leve3}`, `{solde}` | DH levés ; DH levés encore à placer |
| `{annonce}`, `{realise}`, `{g1}`–`{g3}` | DH de gain : annoncé, réalisé, les trois annonces |
| `{h1}`–`{h3}`, `{b1}`–`{b3}` | DH par action : hausse si tenu, baisse si manqué |
| `{a}`, `{b}`, `{c}`, `{d}` | bas et haut d’une fourchette (DH ; actions dans `ipoBidPlan`) |
| `{cout}`, `{x}`, `{y}` | autres montants en DH (actions dans `ipoB6YesCost`) |
| `{lien}` | lien de partage (texte) |

## 1. Annonces, avant l’histoire

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `ipoAnn2` | Yassine | La semaine prochaine, ton associé veut te parler. | fin de la semaine A−2 | 49 |
| `ipoAnn2Why` | Yassine | Il pense à vendre ses parts. | à la suite | 28 |
| `ipoAnn1Assoc` | l’associé | J’ai un projet. Je voudrais revendre mes parts. | fin de la semaine A−1 | 47 |
| `ipoAnn1Yas` | Yassine | La semaine prochaine, je te parle de la Bourse. | à la suite | 47 |

## 2. Ouverture et but

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `ipoOpenTitle` | écran | La Bourse | titre | 9 |
| `ipoOpenSub` | écran | La Bourse de Casablanca | sous le titre | 23 |
| `ipoOpenAssoc` | l’associé | J’ai aimé cette aventure. Maintenant, je revends. | premier message | 49 |
| `ipoOpenNoAssoc` | Yassine | Pour grandir encore, il faut beaucoup d’argent. | premier message, sans associé | 47 |
| `ipoOpenWord` | Yassine | Entrer en Bourse : vendre des parts à tout le monde. | à la suite | 52 |
| `ipoOpenShare` | Yassine | Une action : une toute petite part de ton entreprise. | à la suite | 53 |
| `ipoOpenHolder` | Yassine | Un actionnaire : quelqu’un qui possède des actions. | à la suite | 51 |
| `ipoOpenWatch` | Yassine | Ensuite, tout le monde regarde tes chiffres. | à la suite | 44 |
| `ipoOpenQuarter` | Yassine | Un trimestre, c’est trois mois. Tu publies à chaque fois. | à la suite | 57 |
| `ipoOpenGame` | écran | C’est un jeu, pas un conseil d’argent. | bas d’écran | 38 |
| `ipoOpenGoal` | écran | But : lever {objectif} DH à la Bourse. | but chiffré | 38 |
| `ipoOpenGoalCtl` | écran | Garder plus d’actions que n’importe qui. | but, suite | 40 |
| `ipoOpenGoalRes` | écran | Tenir 3 annonces de résultats sur 4. | but, suite | 36 |
| `ipoOpenTurn` | Yassine | Maintenant, un tour dure un mois. | première fois | 33 |
| `ipoOpenBtn` | écran | Faire le calcul | bouton | 15 |

## 3. Calcul de Yassine : le prix d’une action

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `ipoCalcTitle` | écran | Le prix d’une action | titre | 20 |
| `ipoCalcValue` | écran | Ton entreprise vaut {valeur} DH | ligne 1 | 31 |
| `ipoCalcValueWhy` | Yassine | Son gain par an, multiplié par {multiple}. | sous la ligne 1 | 42 |
| `ipoCalcCount` | écran | Découpée en {actions} actions | ligne 2 | 29 |
| `ipoCalcPrice` | écran | {valeur} ÷ {actions} = {prix} DH | ligne 3 | 32 |
| `ipoCalcPriceWord` | Yassine | C’est le prix d’une action. | sous la ligne 3 | 27 |
| `ipoCalcMine` | écran | Tu en as {mes}, soit {n} parts sur 100 | ligne 4 | 38 |
| `ipoCalcSell` | écran | Tu en vends {vendues} | ligne 5 | 21 |
| `ipoCalcRaise` | écran | {vendues} × {prix} DH = {leve} DH | ligne 6 | 33 |
| `ipoCalcKeep` | écran | Il te reste {reste} actions | ligne 7 | 27 |
| `ipoCalcNext` | écran | Le plus gros après toi : {autre} actions | ligne 8, avec un symbole | 40 |
| `ipoCalcCtl` | Yassine | Tant que tu as le plus, tu décides. | sous les lignes 7 et 8 | 35 |
| `ipoCalcMoney` | Yassine | L’argent des actions va à l’entreprise, pour grandir. | à la suite | 53 |
| `ipoCalcRule` | Yassine | Vends cher, et tu devras le mériter chaque trimestre. | conclusion | 53 |
| `ipoCalcBtn` | écran | Voir les trois prix | bouton | 19 |

## 4. Les trois prix d’entrée

Aucun prix n’est présenté comme le bon : cela dépend de la régularité affichée.

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `ipoPriceTitle` | écran | Ton prix d’entrée | titre | 17 |
| `ipoPriceSteady` | écran | Tes bonnes semaines : {n} sur {total} | au-dessus des choix | 37 |
| `ipoPriceSay` | Yassine | Regarde ta régularité avant de choisir. | à la suite | 39 |
| `ipoPriceLowOpt` | écran | Prix prudent | choix 1, titre | 12 |
| `ipoPriceLowSub` | écran | {prix1} DH l’action. Tu lèves {leve1} DH. | choix 1, ligne 1 | 41 |
| `ipoPriceLowHelp` | Yassine | Moins d’argent. Une hausse est plus probable. | choix 1, aide | 45 |
| `ipoPriceMidOpt` | écran | Prix juste | choix 2, titre | 10 |
| `ipoPriceMidSub` | écran | {prix2} DH l’action. Tu lèves {leve2} DH. | choix 2, ligne 1 | 41 |
| `ipoPriceMidHelp` | Yassine | Le prix de ton calcul. Ni cadeau, ni pari. | choix 2, aide | 42 |
| `ipoPriceHighOpt` | écran | Prix ambitieux | choix 3, titre | 14 |
| `ipoPriceHighSub` | écran | {prix3} DH l’action. Tu lèves {leve3} DH. | choix 3, ligne 1 | 41 |
| `ipoPriceHighHelp` | Yassine | Beaucoup d’argent. La moindre déception fait chuter. | choix 3, aide | 52 |
| `ipoPricePlan` | écran | Prévu dans 3 mois : entre {a} et {b} DH | chaque choix, prix d’une action | 39 |
| `ipoPriceBtn` | écran | Essayer à blanc | bouton | 15 |

## 5. Tournée des investisseurs, à blanc

Aussi utilisée au mois B2.

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `ipoTourBanner` | écran | Tournée à blanc | bandeau | 15 |
| `ipoTourWord` | Yassine | Un investisseur met son argent et espère en gagner. | avant | 51 |
| `ipoTourExplain` | Yassine | Tu présentes ton café. Rien n’est vendu. | à la suite | 40 |
| `ipoTourAsk` | écran | Quel gain annoncer pour le trimestre ? | question | 38 |
| `ipoTourKept` | écran | Tenu : prix entre {a} et {b} DH | résultat, avec une coche | 31 |
| `ipoTourMissed` | écran | Manqué : prix entre {c} et {d} DH | résultat, avec une croix | 33 |
| `ipoTourFear` | Yassine | Une grosse promesse peut tomber de haut. | annonce ambitieuse | 40 |
| `ipoTourSafe` | Yassine | Petite promesse, petit intérêt des investisseurs. | annonce prudente | 49 |
| `ipoTourNothing` | Yassine | Aucune action vendue. Ta caisse n’a pas bougé. | fin de la tournée | 46 |
| `ipoTourAgainBtn` | écran | Changer l’annonce | bouton 1 | 17 |
| `ipoTourPriceBtn` | écran | Changer de prix | bouton 2 | 15 |
| `ipoTourGoBtn` | écran | Entrer en Bourse | bouton 3 | 16 |
| `ipoGoAsk` | écran | Vendre {vendues} actions à {prix} DH ? | confirmation | 38 |
| `ipoGoFinal` | Yassine | Après ça, pas de retour en arrière. | confirmation, à la suite | 35 |
| `ipoGoYesBtn` | écran | Confirmer | confirmation, bouton 1 | 9 |
| `ipoGoNoBtn` | écran | Annuler | confirmation, bouton 2 | 7 |

## 6. Deux décisions par tour (un mois)

Décision 1 : l’annonce (choisie au début du trimestre, puis rappelée). Décision 2 : l’argent levé.

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `ipoTellTitle` | écran | Ton annonce | décision 1, titre | 11 |
| `ipoTellWord` | Yassine | Annoncer : dire d’avance le gain du trimestre. | première fois | 46 |
| `ipoTellRule` | Yassine | Tenu, le prix monte. Manqué, il baisse. | première fois, à la suite | 39 |
| `ipoTellLowOpt` | écran | Prudente | choix 1 | 8 |
| `ipoTellLowPlan` | écran | {g1} DH. Tenu : +{h1}. Manqué : −{b1}. | choix 1, DH par action | 38 |
| `ipoTellMidOpt` | écran | Juste | choix 2 | 5 |
| `ipoTellMidPlan` | écran | {g2} DH. Tenu : +{h2}. Manqué : −{b2}. | choix 2, DH par action | 38 |
| `ipoTellHighOpt` | écran | Ambitieuse | choix 3 | 10 |
| `ipoTellHighPlan` | écran | {g3} DH. Tenu : +{h3}. Manqué : −{b3}. | choix 3, DH par action | 38 |
| `ipoTellForecast` | écran | Ton gain prévu : entre {a} et {b} DH | sous les choix | 36 |
| `ipoTellLocked` | écran | Annoncé : {annonce} DH. Plus de changement. | mois 2 et 3 du trimestre | 43 |
| `ipoTellTrack` | écran | Gagné à ce jour : {realise} DH | à la suite | 30 |
| `ipoMoneyTitle` | écran | L’argent levé | décision 2, titre | 13 |
| `ipoMoneyLeft` | écran | Il reste {solde} DH | sous le titre | 19 |
| `ipoMoneyShopOpt` | écran | Nouveau café | choix 1 | 12 |
| `ipoMoneyShopCost` | écran | {cout} DH. Il rapporte dans {n} mois. | coût | 37 |
| `ipoMoneyHubOpt` | écran | La centrale | choix 2 | 11 |
| `ipoMoneyHubCost` | écran | {cout} DH. Grains moins chers ensuite. | coût | 38 |
| `ipoMoneySaveOpt` | écran | La réserve | choix 3 | 10 |
| `ipoMoneySaveCost` | écran | 0 DH sorti. De quoi tenir un coup dur. | coût | 38 |
| `ipoMoneyBackOpt` | écran | Racheter un franchisé | choix 4 | 21 |
| `ipoMoneyBackCost` | écran | {cout} DH. Son café redevient le tien. | coût | 38 |
| `ipoMoneyPlan` | écran | Prévu : entre {a} et {b} DH par mois | chaque choix | 36 |
| `ipoMonthBtn` | écran | Passer le mois | bouton | 14 |
| `ipoSumTitle` | écran | Ton mois | bilan mensuel, titre | 8 |
| `ipoSumGain` | écran | Gain : {x} DH | bilan mensuel | 13 |
| `ipoSumRange` | écran | Prévu : {a} à {b} DH. Constaté : {x} DH. | bilan mensuel | 40 |
| `ipoSumPrice` | écran | Le prix passe de {avant} à {apres} DH | bilan, avec une flèche | 37 |
| `ipoSumFlat` | écran | Prix inchangé : {prix} DH | bilan, avec un trait | 25 |

## 7. Mois B1 à B12

Chaque mois finit par l’annonce du suivant. B8 : section 9 ; B9 : section 10.

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `ipoB1Title` | écran | Le dossier | B1, titre | 10 |
| `ipoB1Say` | Yassine | Le dossier : tes comptes, ouverts à tous. | B1 | 41 |
| `ipoB1Ask` | Yassine | Trois choses à dire, ou à taire. | à la suite | 32 |
| `ipoB1Warn` | Yassine | Dire coûte du prix. Taire coûte plus tard. | à la suite | 42 |
| `ipoB1Law` | Yassine | En vrai, cacher est interdit. Ça se paie cher. | à la suite | 46 |
| `ipoB1Loan` | écran | Le crédit pas encore soldé | chose 1 | 26 |
| `ipoB1Weak` | écran | Un café qui perd de l’argent | chose 2 | 28 |
| `ipoB1Machine` | écran | Des machines à changer bientôt | chose 3 | 30 |
| `ipoB1TellOpt` | écran | Le dire | bouton 1 | 7 |
| `ipoB1HideOpt` | écran | Le taire | bouton 2 | 8 |
| `ipoB1TellCost` | écran | Prix d’une action : −{x} DH, maintenant | coût | 39 |
| `ipoB1HideCost` | écran | Plus tard : −{y} DH par action | coût | 30 |
| `ipoB1Next` | Yassine | Le mois prochain, tu rencontres les investisseurs. | fin de B1 | 50 |
| `ipoB2Title` | écran | La tournée | B2, titre | 10 |
| `ipoB2Say` | M. Bennis | Ils vont vous interroger. Répondez simplement. | B2, puis section 5 | 46 |
| `ipoB2Next` | Yassine | Le mois prochain, c’est le premier jour de cotation. | fin de B2 | 52 |
| `ipoB3Title` | écran | Premier jour | B3, titre | 12 |
| `ipoB3Word` | Yassine | Cotation : le prix de ton action, affiché chaque jour. | B3 | 54 |
| `ipoB3Why` | Yassine | Il monte si beaucoup veulent acheter. Sinon, il baisse. | à la suite | 55 |
| `ipoB3Open` | écran | Cotée à la Bourse de Casablanca | bandeau | 31 |
| `ipoB3First` | écran | Premier prix : {prix} DH | B3 | 24 |
| `ipoB3Cash` | écran | Argent levé : {vendues} × {prix} = {leve} DH | B3 | 44 |
| `ipoB3Mouad` | Mouad | Ton café à la Bourse ! Je te vendais du lait. | B3 | 45 |
| `ipoB3Larbi` | Hajj Larbi | Maintenant, tu as des milliers de patrons. Courage. | B3 | 51 |
| `ipoB3Next` | Yassine | Le mois prochain, tu publies ton premier trimestre. | fin de B3 | 51 |
| `ipoB4Title` | écran | Premier trimestre | B4, titre | 17 |
| `ipoB4Say` | Yassine | Annoncé contre réalisé. Voilà ce qu’ils regardent. | B4, puis section 8 | 50 |
| `ipoB4Next` | Mouad | Ça parle de toi au marché. Le mois prochain, gare. | fin de B4 | 50 |
| `ipoB5Title` | écran | La rumeur | B5, titre | 9 |
| `ipoB5Word` | Yassine | Rumeur : une histoire qui circule, sans preuve. | B5 | 47 |
| `ipoB5Say` | Mouad | Il paraît qu’un de tes cafés va fermer. | à la suite | 39 |
| `ipoB5YesOpt` | écran | Répondre | choix 1 | 8 |
| `ipoB5YesCost` | écran | {x} DH et les vrais chiffres affichés | coût | 37 |
| `ipoB5YesPlan` | écran | Prévu : prix entre {a} et {b} DH | prévu | 32 |
| `ipoB5NoOpt` | écran | Ne rien dire | choix 2 | 12 |
| `ipoB5NoCost` | écran | 0 DH | coût | 4 |
| `ipoB5NoPlan` | écran | Prévu : prix entre {c} et {d} DH | prévu | 32 |
| `ipoB5YesEnd` | Yassine | Des chiffres clairs, et le bruit retombe. | après « Répondre », constat favorable | 41 |
| `ipoB5NoEnd` | Yassine | Le bruit a couru tout seul. Regarde le prix. | après « Ne rien dire » | 44 |
| `ipoB5Next` | Yassine | Le mois prochain, on parle de ton équipe. | fin de B5 | 41 |
| `ipoB6Title` | écran | Ton équipe | B6, titre | 10 |
| `ipoB6Say` | Yassine | Tu peux donner des actions à tes employés. | B6 | 42 |
| `ipoB6Why` | Yassine | Ils gagnent quand l’entreprise gagne. | à la suite | 37 |
| `ipoB6YesOpt` | écran | Donner des actions | choix 1 | 18 |
| `ipoB6YesCost` | écran | {x} actions des tiennes | coût | 23 |
| `ipoB6YesPlan` | écran | Prévu : moins de départs dans l’équipe | prévu | 38 |
| `ipoB6NoOpt` | écran | Pas cette fois | choix 2 | 14 |
| `ipoB6NoCost` | écran | Tu gardes toutes tes actions | coût | 28 |
| `ipoB6YesEnd` | écran | Il te reste {reste} actions. | après choix 1 | 28 |
| `ipoB6Next` | Yassine | Le mois prochain, c’est Ramadan. Les journées changent. | fin de B6 | 55 |
| `ipoB7Title` | écran | Ramadan | B7, titre | 7 |
| `ipoB7Say` | Yassine | Fermé le jour, plein après le ftour. | B7 | 36 |
| `ipoB7Tip` | Yassine | Compte le Ramadan dans ton annonce. | à la suite, et rappel au début du trimestre | 35 |
| `ipoB7Next` | Yassine | Le mois prochain, Moon Coffee regarde tes actions. | fin de B7 | 50 |
| `ipoB10Title` | écran | Troisième trimestre | B10, titre | 19 |
| `ipoB10Say` | Yassine | Encore une annonce à tenir ou à manquer. | B10, puis section 8 | 40 |
| `ipoB10Next` | Mouad | Moon Coffee a des soucis à Casa. À suivre. | fin de B10 | 42 |
| `ipoB11Title` | écran | Moon Coffee | B11, titre | 11 |
| `ipoB11Say` | Yassine | Moon Coffee met ses cafés de Casa en vente. | B11 | 43 |
| `ipoB11YesOpt` | écran | Racheter | choix 1 | 8 |
| `ipoB11YesCost` | écran | {x} DH, pris sur la réserve et la caisse | coût | 40 |
| `ipoB11YesPlan` | écran | Prévu : entre {a} et {b} DH par mois | prévu | 36 |
| `ipoB11NoOpt` | écran | Laisser passer | choix 2 | 14 |
| `ipoB11NoCost` | écran | 0 DH. Tu soignes tes cafés. | coût | 27 |
| `ipoB11YesEnd` | Hajj Larbi | Celui d’en face est à toi. Traite bien ses gens. | après « Racheter » | 48 |
| `ipoB11NoEnd` | Hajj Larbi | Savoir dire non, c’est aussi diriger. | après « Laisser passer » | 37 |
| `ipoB11Next` | Yassine | Le mois prochain, le dernier trimestre et le bilan. | fin de B11 | 51 |
| `ipoB12Title` | écran | Le bilan | B12, titre | 8 |
| `ipoB12Say` | Yassine | Douze mois sous les yeux de tous. Regardons. | B12 | 44 |

## 8. Publication des trimestres

B4, B7, B10 et B12. `{t}` = 1 à 4.

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `ipoPubTitle` | écran | Tes résultats | titre | 13 |
| `ipoPubWhich` | écran | Trimestre {t} sur 4 | sous le titre | 19 |
| `ipoPubTold` | écran | Annoncé : {annonce} DH | ligne 1 | 22 |
| `ipoPubDone` | écran | Réalisé : {realise} DH | ligne 2 | 22 |
| `ipoPubPrice` | écran | Le prix passe de {avant} à {apres} DH | ligne 3 | 37 |
| `ipoPubKept` | écran | Annonce tenue | verdict, avec une coche | 13 |
| `ipoPubMissed` | écran | Annonce manquée | verdict, avec une croix | 15 |
| `ipoPubKeptSay` | Yassine | Tu l’as dit, tu l’as fait. | annonce tenue | 26 |
| `ipoPubBeat` | Yassine | Mieux que prévu. La prochaine fois, ils attendront plus. | nettement dépassée | 56 |
| `ipoPubMissSay` | Yassine | Il manque {x} DH. Ils l’ont vu. | annonce manquée | 31 |
| `ipoPubRamadan` | Yassine | Le Ramadan est dedans. L’avais-tu compté ? | trimestre 2 | 42 |
| `ipoPubHidden` | Yassine | Ce qui était caché est sorti. Prix : −{y} DH. | après une chose tue | 45 |
| `ipoPubCount` | écran | Annonces tenues : {n} sur 4 | suivi du but | 27 |
| `ipoPubBtn` | écran | Continuer | bouton | 9 |

## 9. L’offre de Moon Coffee (B8)

L’issue est annoncée avant le choix.

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `ipoBidTitle` | écran | L’offre | titre | 7 |
| `ipoBidSay` | écran | Moon Coffee veut acheter des actions de ton café. | B8 | 49 |
| `ipoBidWord` | Yassine | Une offre : un prix proposé à tous les actionnaires. | à la suite | 52 |
| `ipoBidPrice` | écran | Il propose {offre} DH. Prix du jour : {prix} DH. | à la suite | 48 |
| `ipoBidYou` | écran | Toi : {mes} actions, {n} parts sur 100 | comptage, avec un symbole | 38 |
| `ipoBidSafe` | Yassine | Tu as plus de la moitié. Il ne peut pas passer. | si plus de 50 parts sur 100 | 47 |
| `ipoBidRisk` | Yassine | Si les autres vendent, il peut te dépasser. | si 50 parts ou moins | 43 |
| `ipoBidHold` | écran | Prix sous {seuil} DH : beaucoup vendront. | règle affichée, si risque | 41 |
| `ipoBidTalkOpt` | écran | Écrire à tous | choix 1 | 13 |
| `ipoBidTalkCost` | écran | {x} DH. Tu montres tes vrais chiffres. | coût | 38 |
| `ipoBidBuyOpt` | écran | Racheter des actions | choix 2 | 20 |
| `ipoBidBuyCost` | écran | {x} DH pour {n} actions | coût | 23 |
| `ipoBidWaitOpt` | écran | Ne rien faire | choix 3 | 13 |
| `ipoBidWaitCost` | écran | 0 DH | coût | 4 |
| `ipoBidPlan` | écran | Prévu : toi {a} actions, lui {b} au plus | chaque choix | 40 |
| `ipoBidWon` | écran | Tu gardes le contrôle. | issue favorable, avec une coche | 22 |
| `ipoBidLost` | écran | Moon Coffee a plus d’actions que toi. | issue défavorable, avec un triangle | 37 |
| `ipoBidLostSay` | Yassine | Tes cafés tournent. Mais tu ne décides plus. | à la suite | 44 |
| `ipoBidLostKeep` | écran | Tu restes dans l’histoire. On continue. | à la suite | 39 |
| `ipoB8Next` | Yassine | Le mois prochain, Khalti Fatima passe te voir. | fin de B8 | 46 |

## 10. Khalti Fatima, actionnaire (B9)

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `ipoB9Title` | écran | Khalti Fatima | B9, titre | 13 |
| `ipoFatimaHad` | Khalti Fatima | Mes parts sont devenues des actions. Explique-moi. | si parts offertes à l’histoire 13 | 50 |
| `ipoFatimaNew` | Khalti Fatima | Au premier jour, j’ai acheté quelques actions. | sinon | 46 |
| `ipoFatimaWord` | Yassine | Elle est actionnaire : un petit bout est à elle. | à la suite | 48 |
| `ipoFatimaHas` | écran | Khalti Fatima : {fat} actions | fiche | 29 |
| `ipoFatimaWorth` | écran | Elles valaient {avant} DH, maintenant {apres} DH | fiche | 48 |
| `ipoFatimaUp` | Khalti Fatima | Je ne regarde pas le prix. Je regarde le café. | prix égal ou en hausse | 46 |
| `ipoFatimaDown` | Khalti Fatima | Ça baisse ? Travaille bien, le reste viendra. | prix en baisse | 45 |
| `ipoFatimaAsk` | Khalti Fatima | Tu dors assez, au moins ? | à la suite | 25 |
| `ipoFatimaYesOpt` | écran | Lui montrer | choix 1 | 11 |
| `ipoFatimaNoOpt` | écran | Plus tard | choix 2 | 9 |
| `ipoFatimaShow` | Khalti Fatima | Des chiffres, c’est bien. Sers-moi un noss-noss. | après « Lui montrer » | 48 |
| `ipoFatimaLater` | Khalti Fatima | D’accord. La porte est ouverte, comme toujours. | après « Plus tard » | 47 |
| `ipoB9Next` | Yassine | Le mois prochain, ton troisième trimestre. | fin de B9 | 42 |

## 11. Bilan de l’histoire

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `ipoEndTitle` | écran | Ton année cotée | titre | 15 |
| `ipoEndRaised` | écran | Argent levé : {leve} DH sur {objectif} | but 1 | 38 |
| `ipoEndCtl` | écran | Tes actions : {mes}. Le suivant : {autre}. | but 2 | 42 |
| `ipoEndRes` | écran | Annonces tenues : {n} sur 4 | but 3 | 27 |
| `ipoEndPrice` | écran | Prix d’entrée {avant} DH, aujourd’hui {apres} DH | résumé | 48 |
| `ipoEndOk` | écran | Atteint | à côté d’un but, avec une coche | 7 |
| `ipoEndKo` | écran | Manqué | à côté d’un but, avec une croix | 6 |
| `ipoEndGood` | Yassine | À la Bourse, aux commandes, et parole tenue. | trois buts atteints | 44 |
| `ipoEndShort` | Yassine | Tu es à la Bourse, mais il manque de l’argent. | levée sous le but | 46 |
| `ipoEndNoCtl` | Yassine | L’argent est là. Le contrôle, non. | contrôle perdu | 34 |
| `ipoEndBroken` | Yassine | Trop promis. La confiance se regagne lentement. | moins de 3 tenues | 47 |
| `ipoEndBtn` | écran | Voir ton chemin | bouton | 15 |

## 12. Écran de fin du jeu

Dans cet ordre, un bloc après l’autre.

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `ipoFinTitle` | écran | Ton chemin | titre | 10 |
| `ipoFinStart` | écran | Au début : 1 500 DH prêtés par Khalti Fatima | bloc 1 | 44 |
| `ipoFinStreet` | écran | Un coin de rue. Quelques tasses. | bloc 2 | 32 |
| `ipoFinShop` | écran | Un local, une équipe, un nom. | bloc 3 | 29 |
| `ipoFinNow` | écran | Aujourd’hui : {valeur} DH à la Bourse | bloc 4 | 37 |
| `ipoFinCafes` | écran | Tes cafés à Casablanca : {n} | plan de la ville, avec des tasses | 28 |
| `ipoFinMine` | écran | Ta part : {n} parts sur 100, soit {x} DH | bloc 5 | 40 |
| `ipoFinFatimaLoan` | écran | Khalti Fatima : prêt rendu, sans frais | bloc 6 | 38 |
| `ipoFinFatimaShare` | écran | Ses actions valent {x} DH | bloc 6, suite | 25 |
| `ipoFinFatima` | Khalti Fatima | Tu m’as rendu l’argent. La fierté, je la garde. | bloc 7 | 47 |
| `ipoFinYas` | Yassine | La machine, garde-la. Tu l’as bien fait tourner. | bloc 8 | 48 |
| `ipoFinMouad` | Mouad | Demain, le lait arrive à la même heure. | bloc 9 | 39 |
| `ipoFinLast` | écran | Tu as commencé avec une bouilloire. Compte toujours. | dernière phrase | 52 |
| `ipoFinSoon` | écran | La suite : hors du Maroc | sous la dernière phrase | 24 |
| `ipoFinShareBtn` | écran | Partager | bouton 1 | 8 |
| `ipoFinStayBtn` | écran | Voir mes cafés | bouton 2 | 14 |

## 13. Partage, sans spoiler

Ni montant, ni offre de Moon Coffee, ni rachat.

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `ipoShareMsg` | écran | J’ai fini Noss-Noss : d’un coin de rue à la Bourse. À toi. {lien} | message | 65 |
| `ipoShareCopied` | écran | Texte copié. | repli presse-papiers | 12 |

## 14. Erreurs et cas limites

Les prêts de famille restent sans frais ni intérêt.

| clé | qui parle | texte | où | car. |
|---|---|---|---|---|
| `ipoErrChoice` | écran | Fais tes deux choix pour continuer. | choix manquant | 35 |
| `ipoErrCash` | écran | Pas assez d’argent : il manque {x} DH. | choix grisé | 38 |
| `ipoErrRaised` | écran | Tout l’argent levé est placé. | solde à zéro | 29 |
| `ipoErrCtl` | écran | Trop d’actions : tu perdrais le contrôle. | vente ou don grisé | 41 |
| `ipoErrNoFran` | écran | Aucun franchisé à racheter. | choix 4 grisé | 27 |
| `ipoErrGoalLow` | Yassine | À ce prix, tu n’atteins pas {objectif} DH. | avant de confirmer l’entrée | 42 |
| `ipoErrUnder` | Yassine | Le prix est sous ton prix d’entrée. | une fois par baisse | 35 |
| `ipoErrMissWarn` | Yassine | Encore une annonce manquée, et le but est perdu. | après la 1re manquée | 48 |
| `ipoErrRisk` | Yassine | Le mois prochain, il peut manquer {x} DH. | un mois avant | 41 |
| `ipoErrHelp` | Khalti Fatima | Je te prête {x} DH. Sans frais, sans intérêt. | aide de famille | 45 |
| `ipoErrHelpBack` | Khalti Fatima | Tu me rends quand tu peux. | à la suite | 26 |
| `ipoErrHelpOwed` | Khalti Fatima | Tu me dois encore. Cette fois, je donne {x} DH. | aide réduite | 47 |
| `ipoErrHelpNo` | Khalti Fatima | Je ne peux pas plus. Regardons quoi arrêter. | plus d’aide | 44 |
| `ipoErrRestartBtn` | écran | Refaire l’année | bouton, buts manqués | 15 |
| `ipoErrRestartAsk` | écran | Recommencer à l’entrée en Bourse ? | confirmation | 34 |
| `ipoErrYesBtn` | écran | Recommencer | confirmation, bouton 1 | 11 |
| `ipoErrNoBtn` | écran | Annuler | confirmation, bouton 2 | 7 |
| `ipoErrSave` | écran | Partie non enregistrée sur ce téléphone. | stockage indisponible | 40 |
| `ipoBackTitle` | écran | Avant de reprendre | titre, sauvegarde de fin d’histoire 14 | 18 |
| `ipoBackCafe` | Yassine | Tes cafés tournent avec leurs directeurs. | résumé 1 | 41 |
| `ipoBackKeep` | écran | Ta caisse, tes parts et ton équipe sont là. | résumé 2 | 43 |
| `ipoBackNews` | l’associé | Je voudrais revendre mes parts. On en parle ? | résumé 3 | 45 |
| `ipoBackBtn` | écran | Voir la suite | bouton | 13 |

## Doutes (à faire relire par un Casablancais)

- « Bourse de Casablanca » cité comme lieu (question 25) ; « cotée », « cotation » : compris à l’oral ?
- « Action », « actionnaire », « rumeur », « offre », « investisseur » : la phrase d’explication suffit-elle ?
- « Ftour », « centrale », « franchisé » : repris des histoires précédentes, à confirmer.
- « Ça parle de toi au marché » et « gare » (`ipoB4Next`) : oral naturel ?
- « Des milliers de patrons » (Hajj Larbi) : image juste, sans ironie ?
- « Sers-moi un noss-noss » : naturel dans la bouche de Khalti Fatima ?

## À trancher (le cahier ne le dit pas)

- **Bouilloire** : la phrase de fin est celle du cahier, mais le jeu démarre avec une machine prêtée par Yassine ; la bouilloire n’est que le repli après sa vente. `ipoFinYas` suppose la machine : à masquer si elle a été vendue et non rachetée.
- **Taire** : interdit dans la vie réelle. `ipoB1Law` le dit ; sinon, ne proposer que « dire maintenant ou plus tard ».
- **Les trois choses du dossier** : proposées (crédit, café qui perd, machines). Masquer celles qui n’existent pas.
- **Annonces** : 4 publications (B4, B7, B10, B12), mais B3 à B12 ne font pas quatre trimestres pleins. Écrit : une annonce figée par trimestre.
- **Contrôle** : « plus que n’importe qui » ; les textes de l’offre ajoutent « plus de la moitié = intouchable ». Seuil, cours et choix de B8 à fixer.
- **Associé** : et s’il n’y en a pas à la fin de l’histoire 13 (refus) ? `ipoOpenNoAssoc` prévu.
- **Rachat de Moon Coffee** (question 26) ; possible seulement si le contrôle est gardé ?
- **Chiffres du jeu** : prix d’entrée, effet de chaque annonce, seuil « nettement dépassée », actions aux employés, coût de la rumeur.

## Compte

**263 textes, 1499 mots.** Plus de 70 caractères : 0. Boutons et titres de choix : 22 au plus. Titres d’écran : 20 au plus.
