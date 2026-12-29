# Noss-Noss : textes du lot 3, séance 3d « Ta part à toi »

**État : proposition, à relire par le propriétaire.** Sources : `lot-3.md` (séance 3d), `textes-lot-3b.md`, `histoire.md`, `validation-proprietaire.md`.

Conventions de 3b : « écran » = interface ; `H` / `F` = héros / héroïne ; `{nom}` = Imane, Hamza ou Si Driss (aucun accord dans ces phrases) ; « car. » = caractères, variables non remplacées. Suffixes `Soumaya`, `Pelvoux`, `Calif` = le local. `…Opt` = titre d'un choix (trois mots au plus), `…Cost` et `…Plan` = ses deux sous-lignes.
Variables : `{a}`, `{b}` = bas et haut d'une fourchette ; `{p}` = la part choisie ; `{r}` = reste moyen ; `{s}` = seuil de caisse (quatre semaines de charges) ; `{x}`, `{y}` = autres valeurs.

## 1. Ouverture du chapitre

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `prtOpenFatima` | Khalti Fatima | Et toi, tu vis de quoi ? | premier message | 24 |
| `prtOpenTitle` | écran | Ta part à toi | ouverture, titre | 13 |
| `prtOpenProblem` | écran | Ton café gagne de l’argent. Toi, tu ne touches rien. | ouverture, problème | 52 |
| `prtOpenGoal` | écran | But : te verser 1 000 DH par semaine, pendant 6 semaines. | but chiffré | 57 |
| `prtOpenFloor` | écran | Et garder au moins {s} DH en caisse. | but chiffré, suite | 36 |
| `prtOpenFloorWhy` | Yassine | {s} DH, c’est quatre semaines de charges. C’est le matelas du café. | sous le but | 67 |
| `prtOpenLesson` | Yassine | Un café qui ne paie pas son patron ne gagne pas vraiment d’argent. | sous le but, héros | 66 |
| `prtOpenLessonF` | Yassine | Un café qui ne paie pas sa patronne ne gagne pas vraiment d’argent. | sous le but, héroïne | 67 |
| `prtOpenNew` | Yassine | Une seule chose change : une ligne « Ta part » dans ton compte. | à la suite | 63 |
| `prtOpenBtn` | écran | Faire le calcul | bouton | 15 |

## 2. Le calcul de Yassine

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `prtCalcTitle` | écran | Combien te verser ? | titre | 19 |
| `prtCalcLeft` | Yassine | Sur tes 8 dernières semaines, il restait {r} DH par semaine en moyenne. | ligne 1 | 71 |
| `prtCalcMinus` | Yassine | {r} DH moins ta part, {p} DH : le café garde {x} DH pour grandir. | ligne 2, si positif | 65 |
| `prtCalcShort` | Yassine | Avec {p} DH, tu prends plus que ce qui reste. La caisse baisse de {x} DH. | ligne 2, si négatif | 73 |
| `prtCalcRange` | Yassine | Les semaines ne se ressemblent pas. Il restera entre {a} et {b} DH. | ligne 3 | 67 |
| `prtCalcRule` | Yassine | L’argent de la caisse est au café. Ta part, c’est le tien. | conclusion | 58 |
| `prtCalcBtn` | écran | Choisir ma part | bouton | 15 |

## 3. La semaine à blanc

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `prtDryBanner` | écran | Semaine à blanc | bandeau de P1 | 15 |
| `prtDryExplain` | Yassine | Cette semaine, on regarde la ligne. Aucun dirham ne sort de la caisse. | avant le choix | 70 |
| `prtDryLine` | écran | À blanc : {p} DH, rien de retiré | sous la ligne « Ta part » | 32 |
| `prtDryDone` | Yassine | Tu as vu l’effet. La semaine prochaine, l’argent part pour de vrai. | bilan de P1 | 67 |

## 4. La ligne « Ta part » et les deux tirelires

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `prtAccPart` | écran | − Ta part | compte, avant « Reste au café » | 9 |
| `prtAccPartHelp` | écran | L’argent que tu te verses. Il sort du café et va chez toi. | premier affichage | 58 |
| `prtAccLeft` | écran | Reste au café | dernière ligne | 13 |
| `prtAccShort` | écran | La caisse baisse de {x} DH | dernière ligne, si négatif | 26 |
| `prtJarShop` | écran | Le café | tirelire 1 | 7 |
| `prtJarYou` | écran | Toi | tirelire 2 | 3 |
| `prtJarAdd` | écran | +{p} DH chez toi | après le bilan | 16 |
| `prtJarFirst` | Khalti Fatima | Ça, c’est à toi. Tu l’as gagné. | premier versement | 31 |
| `prtJarCount` | écran | Semaines payées : {x} sur 6 | chaque bilan | 27 |
| `prtFloorOk` | écran | Caisse au-dessus de {s} DH. | bilan, seuil respecté | 27 |
| `prtFloorUnder` | écran | Caisse sous {s} DH : la semaine ne compte pas. | bilan, seuil passé | 46 |
| `prtFloorWarn` | Yassine | Avec {p} DH, la caisse peut passer sous {s} DH. Tu peux prendre moins. | avant de valider, risque | 70 |
| `prtFloorTip` | Yassine | Baisser ta part une semaine, ce n’est pas un échec. Le café souffle. | après un passage sous le seuil | 68 |
| `prtFloorEmpty` | écran | La caisse ne peut pas verser {p} DH. Choisis moins. | choix grisé | 51 |

## 5. Décision 1 : ta part

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `prtPartTitle` | écran | Ta part | décision 1, titre | 7 |
| `prtPartLowOpt` | écran | 500 DH | choix 1 | 6 |
| `prtPartLowCost` | écran | La caisse donne 500 DH | coût | 22 |
| `prtPartLowPlan` | écran | Prévu : café {a} à {b} DH | prévu | 25 |
| `prtPartMidOpt` | écran | 1 000 DH | choix 2 | 8 |
| `prtPartMidCost` | écran | La caisse donne 1 000 DH | coût | 24 |
| `prtPartMidPlan` | écran | Prévu : café {a} à {b} DH | prévu | 25 |
| `prtPartHighOpt` | écran | 1 500 DH | choix 3 | 8 |
| `prtPartHighCost` | écran | La caisse donne 1 500 DH | coût | 24 |
| `prtPartHighPlan` | écran | Prévu : café {a} à {b} DH | prévu | 25 |
| `prtPartGoalNote` | écran | Le but compte à partir de 1 000 DH. | sous les trois choix | 35 |

## 6. Décision 2 : ton temps

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `prtTimeTitle` | écran | Ton temps | décision 2, titre | 9 |
| `prtCounterOpt` | écran | Au comptoir | choix 1 | 11 |
| `prtCounterCost` | écran | Pas de repos cette semaine | coût | 26 |
| `prtCounterPlan` | écran | Prévu : ventes {a} à {b} DH | prévu | 27 |
| `prtTrainOpt` | écran | Former {nom} | choix 2, avec employé | 12 |
| `prtTrainCost` | écran | Moins de ventes cette semaine | coût | 29 |
| `prtTrainPlan` | écran | Prévu : ventes {a} à {b} DH | prévu | 27 |
| `prtTrainLater` | écran | Ensuite, {nom} va plus vite | sous « Former » | 27 |
| `prtRestOpt` | écran | Déléguer | choix 3, avec employé | 8 |
| `prtRestCost` | écran | Une demi-journée : ventes en moins | coût | 34 |
| `prtRestPlan` | écran | Prévu : {a} à {b} DH, et repos | prévu | 30 |
| `prtRestAloneOpt` | écran | Fermer un après-midi | choix 3, sans employé | 20 |
| `prtRestAloneCost` | écran | Une demi-journée sans ventes | coût | 28 |
| `prtRestAlonePlan` | écran | Prévu : {a} à {b} DH, et repos | prévu | 30 |
| `prtTrainNone` | Yassine | Tu travailles sans aide : personne à former. Il reste le comptoir et le repos. | sans employé, à la place de « Former » | 78 |
| `prtFirstTime` | Yassine | Au comptoir, tu vends plus. Former paie plus tard. Te reposer évite la fatigue. | première fois | 79 |
| `prtFirstTimeAlone` | Yassine | Au comptoir, tu vends plus. Fermer un après-midi te permet de tenir. | première fois, sans employé | 68 |
| `prtImaneTrain` | Imane | Montre-moi encore la commande des grains, chef. Je note. | Imane, formation | 56 |
| `prtHamzaTrain` | Hamza | La caisse de fin de journée, montre-moi, chef. Je veux savoir. | Hamza, formation | 62 |
| `prtDrissTrain` | Si Driss | La machine, je veux bien apprendre, chef. Doucement. | Si Driss, formation | 52 |
| `prtImaneRest` | Imane | Va te reposer, chef. S’il y a un souci, je t’appelle. | Imane, demi-journée | 53 |
| `prtHamzaRest` | Hamza | File, chef. Je garde la boutique. | Hamza, demi-journée | 33 |
| `prtDrissRest` | Si Driss | Allez vous reposer, chef. Je m’occupe de la salle et du reste. | Si Driss, demi-journée | 62 |
| `prtRestHome` | Khalti Fatima | Te voilà ! Assieds-toi. Le thé est prêt. | repos pris | 40 |

## 7. La fatigue

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `prtTiredSoon` | Yassine | Deux semaines pleines. Encore une, et tu serviras moins vite. Pense à souffler. | après 2 semaines sans repos | 79 |
| `prtTiredNow` | Yassine | Trois semaines sans pause : tu sers 10 % moins vite. | fatigue appliquée | 52 |
| `prtTiredBadge` | écran | Fatigue : service −10 % | bandeau, avec un symbole | 23 |
| `prtRested` | écran | Repos pris. Tu repars en forme. | après repos | 31 |

## 8. P2 : l'augmentation

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `prtAnnImane` | Imane | Chef, la semaine prochaine, je voudrais te parler de mon salaire. | annonce en P1, Imane | 65 |
| `prtAnnHamza` | Hamza | Chef, la semaine prochaine, on parle un peu de ma paie ? | annonce en P1, Hamza | 56 |
| `prtAnnDriss` | Si Driss | Chef, la semaine prochaine, j’aimerais parler de mon salaire. | annonce en P1, Si Driss | 61 |
| `prtAnnAloneP2` | Yassine | Semaine prochaine : rien de spécial. Profite pour trouver ton rythme. | annonce en P1, sans employé | 69 |
| `prtAskImane` | Imane | J’ai appris beaucoup. Je voudrais {x} DH de plus par semaine. | scène, Imane | 61 |
| `prtAskHamza` | Hamza | La file, je la fais avancer. {x} DH de plus par semaine, ça te va ? | scène, Hamza | 67 |
| `prtAskDriss` | Si Driss | Vos habitués sont contents. Je demande {x} DH de plus par semaine. | scène, Si Driss | 66 |
| `prtRaiseTitle` | écran | L’augmentation | décision, titre | 14 |
| `prtYesOpt` | écran | Accepter | choix 1 | 8 |
| `prtYesCost` | écran | {x} DH de plus par semaine | coût | 26 |
| `prtYesPlan` | écran | Prévu : {nom} reste, moral +1 | prévu | 29 |
| `prtNoOpt` | écran | Refuser | choix 2 | 7 |
| `prtNoCost` | écran | Rien à payer en plus | coût | 20 |
| `prtNoPlan` | écran | Prévu : le moral baisse | prévu | 23 |
| `prtLinkOpt` | écran | Après formation | choix 3 | 15 |
| `prtLinkCost` | écran | {x} DH de plus, une fois formé | coût | 30 |
| `prtLinkCostF` | écran | {x} DH de plus, une fois formée | coût, employée (Imane) | 31 |
| `prtLinkPlan` | écran | Prévu : deux semaines pour apprendre | prévu | 36 |
| `prtYesSay` | Yassine | {nom} reste avec le sourire. Ta ligne salaire monte de {x} DH. | après « Accepter » | 62 |
| `prtImaneYes` | Imane | Merci chef. Ça compte beaucoup pour moi. | accepté, Imane | 40 |
| `prtImaneNo` | Imane | D’accord chef. Je préfère te le dire : je suis déçue. | refusé, Imane | 53 |
| `prtImaneLink` | Imane | D’accord. J’apprends, et après on en reparle. C’est clair. | lié, Imane | 58 |
| `prtHamzaYes` | Hamza | Merci chef ! Je te suis. | accepté, Hamza | 24 |
| `prtHamzaNo` | Hamza | OK chef. Je ne vais pas mentir, ça me déçoit un peu. | refusé, Hamza | 52 |
| `prtHamzaLink` | Hamza | Ça marche. Montre-moi, et je gagne ma paie en plus. | lié, Hamza | 51 |
| `prtDrissYes` | Si Driss | Je vous remercie, chef. C’est correct. | accepté, Si Driss | 38 |
| `prtDrissNo` | Si Driss | Comme vous voulez, chef. J’espérais mieux. | refusé, Si Driss | 42 |
| `prtDrissLink` | Si Driss | Apprendre encore, à mon âge ? Pourquoi pas. D’accord. | lié, Si Driss | 53 |
| `prtLinkDone` | écran | {nom} a fini d’apprendre : +{x} DH. | après deux semaines de formation | 35 |
| `prtLinkWait` | Yassine | Tu as promis : deux semaines de formation, puis l’augmentation. | rappel si la formation n’est pas faite | 63 |

## 9. Les semaines

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `prtP2Ann` | Yassine | La semaine prochaine, calme. Ta part, ton temps, rien d’autre. | annonce, fin de P2 | 62 |
| `prtP3Scene` | Mouad | Voisin, tu as l’air d’avoir trouvé ton rythme. | début de P3 | 46 |
| `prtP4AnnSoumaya` | Mouad | La semaine prochaine, c’est la rentrée. Les gens dépensent pour les enfants. | annonce, fin de P3, Rue Soumaya | 76 |
| `prtP4AnnPelvoux` | Mouad | La semaine prochaine, c’est la rentrée. Matins pressés et moins de pauses. | annonce, fin de P3, Rue Pelvoux | 74 |
| `prtP4AnnCalif` | Mouad | La semaine prochaine, c’est la rentrée. Les bureaux sortent moins cette semaine. | annonce, fin de P3, Californie | 80 |
| `prtP4Calc` | Yassine | Semaine creuse : entre {a} et {b} clients. Choisis ta part en conséquence. | sous l’annonce | 74 |
| `prtP4Scene` | client | Avec les cartables à payer, je fais attention cette semaine. | début de P4 | 60 |
| `prtP5Ann` | Khalti Fatima | La semaine prochaine, passe me voir. On parlera de mon prêt. | annonce, fin de P5 | 60 |
| `prtP5AnnNone` | Khalti Fatima | La semaine prochaine, passe me voir. J’ai fait des crêpes. | annonce, prêt déjà rendu | 58 |
| `prtP5Scene` | Yassine | La rentrée est passée. Les clients reviennent. | début de P5 | 46 |
| `prtP7Ann` | Yassine | Plus que deux semaines. Après, on fait le bilan ensemble. | annonce, fin de P6 | 57 |
| `prtP7Scene` | Mouad | On me demande où tu trouves tes grains. Je ne dis rien ! | début de P7 | 56 |
| `prtP8Ann` | Yassine | La semaine prochaine, c’est la dernière avant le bilan. | annonce, fin de P7 | 55 |
| `prtP8Scene` | Khalti Fatima | Je suis passée devant. Tu avais l’air tranquille. | début de P8 | 49 |

## 10. P6 : le prêt de Khalti Fatima

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `prtLoanTitle` | écran | Le prêt de Khalti | décision, titre | 17 |
| `prtLoanSay` | Khalti Fatima | Il reste {x} DH. Tu peux me les rendre maintenant, ou garder le même rythme. | scène, 1 | 76 |
| `prtLoanFree` | Khalti Fatima | Aucun frais, aucun intérêt. Entre nous, ça ne se fait pas. | scène, 2 | 58 |
| `prtLoanPayOpt` | écran | Rendre maintenant | choix 1 | 17 |
| `prtLoanPayCost` | écran | {x} DH sortent de la caisse | coût | 27 |
| `prtLoanPayPlan` | écran | Prévu : prêt fini, caisse {y} DH | prévu | 32 |
| `prtLoanKeepOpt` | écran | Garder le rythme | choix 2 | 16 |
| `prtLoanKeepCost` | écran | Aucun frais en plus | coût | 19 |
| `prtLoanKeepPlan` | écran | Prévu : caisse {y} DH | prévu | 21 |
| `prtLoanPaid` | Khalti Fatima | J’ai tout reçu. Passe manger, on n’en parle plus. | après « Rendre » | 49 |
| `prtLoanKept` | Khalti Fatima | Très bien. Tu me rends quand tu peux. | après « Garder » | 37 |
| `prtLoanDone` | Khalti Fatima | Tu m’as tout rendu depuis longtemps. Aujourd’hui, c’est juste le thé. | P6, prêt déjà rendu | 69 |

## 11. Bilans et verdicts

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `prtSumTitle` | écran | Ta semaine | bilan, titre | 10 |
| `prtSumRange` | écran | Prévu : café {a} à {b} DH. Constaté : {x} DH. | chaque bilan | 45 |
| `prtPartGood` | Yassine | Tu es payé, et le café garde de quoi grandir. | part, bon, héros | 45 |
| `prtPartGoodF` | Yassine | Tu es payée, et le café garde de quoi grandir. | part, bon, héroïne | 46 |
| `prtPartMid` | Yassine | Tu es payé, mais le café garde très peu cette semaine. | part, moyen, héros | 54 |
| `prtPartMidF` | Yassine | Tu es payée, mais le café garde très peu cette semaine. | part, moyen, héroïne | 55 |
| `prtPartBad` | Yassine | La part était trop grande : la caisse est descendue trop bas. | part, mauvais | 61 |
| `prtPartSmall` | Yassine | Le café grossit, mais toi tu touches peu. Regarde si tu peux prendre plus. | part à 500 DH, caisse haute | 74 |
| `prtCounterGood` | Yassine | Au comptoir, les ventes ont monté. | comptoir, bon | 34 |
| `prtCounterMid` | Yassine | Au comptoir, un peu plus de ventes. La fatigue monte aussi. | comptoir, moyen | 59 |
| `prtCounterBad` | Yassine | Au comptoir, mais fatigue : le service a ralenti. | comptoir, mauvais | 49 |
| `prtTrainGood` | Yassine | {nom} apprend vite. Les ventes perdues reviennent déjà. | formation, bon | 55 |
| `prtTrainMid` | Yassine | Moins de ventes cette semaine. La formation paiera plus tard. | formation, moyen | 61 |
| `prtTrainBad` | Yassine | Former pendant une semaine chargée a coûté cher. | formation, mauvais | 48 |
| `prtRestGood` | Yassine | Le repos a fait du bien, et le café a tenu. | repos, bon | 43 |
| `prtRestMid` | Yassine | Tu as soufflé. Quelques ventes en moins, c’est le prix. | repos, moyen | 55 |
| `prtRestBad` | Yassine | La demi-journée tombait sur un moment chargé. Les ventes ont baissé. | repos, mauvais | 68 |

## 12. Écran de fin

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `prtEndTitle` | écran | Deux tirelires | titre | 14 |
| `prtEndColShop` | écran | Le café | tirelire 1 | 7 |
| `prtEndColYou` | écran | Toi | tirelire 2 | 3 |
| `prtEndShop` | écran | En caisse : {x} DH | sous « Le café » | 18 |
| `prtEndYou` | écran | Versé en tout : {x} DH | sous « Toi » | 22 |
| `prtEndLesson` | écran | Maintenant, ton café te paie. | phrase de fin | 29 |
| `prtEndGood` | Yassine | But atteint : six semaines payées, et le matelas est toujours là. | fin, bon | 65 |
| `prtEndMid` | Yassine | Tu t’es payé plusieurs semaines. Il en manque encore pour le but. | fin, moyen, héros | 65 |
| `prtEndMidF` | Yassine | Tu t’es payée plusieurs semaines. Il en manque encore pour le but. | fin, moyen, héroïne | 66 |
| `prtEndBad` | Yassine | La caisse a trop baissé. Une part plus petite l’aurait protégée. | fin, mauvais, part trop haute | 64 |
| `prtEndLow` | Yassine | La caisse va bien. Mais ta part est restée petite pour le but. | fin, pas atteint, part trop basse | 62 |
| `prtEndFatima` | Khalti Fatima | Voilà. Maintenant je sais de quoi tu vis. | fin, but atteint | 41 |
| `prtEndFatimaNot` | Khalti Fatima | Ça vient. Pense à toi aussi. | fin, but pas atteint | 28 |
| `prtEndBtn` | écran | Voir la suite | bouton | 13 |
| `prtNextTitle` | écran | La suite arrive | dernier écran | 15 |
| `prtNextText` | écran | Bientôt : un deuxième café | sous le titre | 26 |
| `prtNextBtn` | écran | Continuer à jouer | bouton | 17 |

## 13. Messages d'habitués

Une par semaine au plus, au hasard à graine, sans répétition, et seulement si la condition est vraie.

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `prtTalkSou1` | client | Ça marche bien pour toi. Ça fait plaisir à voir. | Rue Soumaya, part versée | 48 |
| `prtTalkSou2` | client | Tu n’étais pas là hier après-midi. Tout va bien ? | Rue Soumaya, demi-journée | 49 |
| `prtTalkPel1` | client | Ton équipe sert bien, même quand tu n’es pas là. | Rue Pelvoux, demi-journée avec employé | 48 |
| `prtTalkPel2` | client | Toujours au comptoir ! Tu dors, des fois ? | Rue Pelvoux, 2 semaines pleines | 42 |
| `prtTalkCal1` | client | Fermé l’après-midi ? Je repasserai demain. | Californie, fermeture sans employé | 42 |
| `prtTalkCal2` | client | Le service est rapide ces jours-ci. | Californie, après une formation | 35 |
| `prtTalk1` | client | Comme d’habitude, avec un verre d’eau. | habitués présents | 38 |
| `prtTalk2` | client | Tu as bonne mine aujourd’hui. | après un repos | 29 |
| `prtTalk3` | client | Tu as l’air fatigué. Prends un café toi aussi. | fatigue, héros | 46 |
| `prtTalk3F` | client | Tu as l’air fatiguée. Prends un café toi aussi. | fatigue, héroïne | 47 |
| `prtTalkImane` | Imane | Chef, pendant ton absence, j’ai tout noté. | après une demi-journée, Imane | 42 |
| `prtTalkAlone` | Mouad | Tu fermes un après-midi ? Je dirai à tes clients de repasser. | sans employé, fermeture | 61 |

## 14. Reprise d'une sauvegarde de 3c

| clé | qui parle | texte | quand | car. |
|---|---|---|---|---|
| `prtBackTitle` | écran | Avant de reprendre | titre | 18 |
| `prtBackOne` | Yassine | En face, les prix sont normaux. Ton café a gardé sa place. | résumé 1 | 58 |
| `prtBackKeep` | écran | Ta caisse et ta carte sont là. | résumé 2 | 30 |
| `prtBackBtn` | écran | Voir la suite | bouton | 13 |

## Doutes (à faire relire par un Casablancais)

- « Tu vis de quoi ? » : direct juste, ou trop brusque d'une tante ?
- « Te verser », « ta part », « à blanc », « matelas » : compris par une débutante ?
- « File, chef. Je garde la boutique » : oral naturel ?
- « J'ai fait des crêpes » : préférer « msemen » ou « baghrir » ?
- « Les cartables à payer » et la rentrée : semaine vraiment creuse dans ces trois rues ?
- « Demander une augmentation » : les tournures de Hamza et de Si Driss sont-elles justes ?
- « Apprendre encore, à mon âge ? » : respectueux pour Si Driss ?
- « Khalti » seul dans `prtLoanTitle` : acceptable sans « Fatima » ?
- « Voisin » (Mouad) : le cahier du lot 2 le réserve au Maârif ; à remplacer ailleurs.
- « Chef » adressé à une héroïne (question déjà ouverte en 3b).

## À trancher (le cahier ne le dit pas)

- **Sans employé** : « Déléguer » devient « Fermer un après-midi » ; P2 n'a pas de scène.
- **Prêt déjà rendu** : P6 n'a pas de décision.
- **Refus d'augmentation** : écrit comme une baisse du moral, sans départ immédiat.
- **« Lier à la formation »** : écrit comme deux semaines de formation, puis la hausse.
- **Fatigue avec une semaine à blanc** : P1 compte-t-elle dans les trois semaines pleines ?
- **Seuil de l'ouverture** : « 1 000 DH » et « 6 semaines » viennent du cahier ; la question 10 au propriétaire reste ouverte.

## Compte

**180 textes, 1377 mots.** Plus de 80 caractères (à vérifier à 320 px) : 0 textes.
