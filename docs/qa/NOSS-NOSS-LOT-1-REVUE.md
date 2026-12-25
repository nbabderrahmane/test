# Noss-Noss lot 1 — revue Opus (24 décembre 2026)

Verdict : **livrable après corrections**. Avant livraison : n° 1 à 9 et 12. Passe rapide ensuite : n° 10, 11, 13, 14, 15.
Vérifié par le relecteur : `node tests/noss-noss.spec.js` 10/10 ; parties au toucher voiture et carriole en 320×568 et 430×932 ; moteur saboté pour éprouver les tests ; sauvegardes abîmées champ par champ. `npm test` complet non confirmé par lui.
Fichier visé sauf mention : `games/noss-noss/index.html`. Les numéros de ligne sont ceux du commit 912869a.

| # | Défaut | Cas concret | Correction demandée |
|---|---|---|---|
| 1 | Une sauvegarde incomplète bloque le jeu pour toujours (l.692-712) : `parseSave` ne contrôle qu'une partie des champs | sauvegarde valide sans `game.stars` : écran vide sans bouton à chaque rechargement ; idem `run.by`, `game.seen` | compléter la partie lue avec les valeurs de `newGame`, valider aussi `run` et `report`, entourer le premier `render()` d'un repli vers une partie neuve ; tester en supprimant chaque champ un par un |
| 2 | Le test 7 ne prouve pas la règle de la commune (`tests/noss-noss.spec.js` l.238-252) | règle cassée de quatre façons (avertissements jamais effacés ; saisie au 2e ; saisie au 1er ; tournée de 2 journées) : la suite reste à 10/10 | scénario pas à pas : annonce la veille et durée de 5 ; 1er avertissement et journée finie avec ses 4 créneaux ; départ puis `warn === 0` en fin de tournée ; retour : 2e avertissement sans saisie ; 3e : saisie |
| 3 | L'ouverture contredit la décision 2 de `validation-proprietaire.md` (l.1166, l.1181) | 5 écrans d'histoire, quatre questions sur l'écran du personnage, 12 taps avant la première vente | 2 écrans d'histoire, puis prénom et genre seulement ; âge et nom du café au bilan du jour 1 ; première vente en moins de 30 s, à tester |
| 4 | Les jetons de décision paraissent toujours vides (l.91) | `.tok i.f` utilise `var(--accent)`, jamais défini | `var(--money)`, et un test qui vérifie que plein et vide diffèrent |
| 5 | Pendant une tournée, le matin cache les messages importants (l.1283) | commande annulée faute de stock et tournée dans un autre quartier : seule la tournée s'affiche ; échéance payée et dépannage familial masqués de même | empiler les messages ; pour une tournée ailleurs, une petite mention qui laisse l'objectif visible |
| 6 | « Achat groupé », événement positif, fait perdre de l'argent en gamme éco (l.255) | coût fixe de 90 DH pour 100 doses : +50 % en éco, −70 % en premium | calculer le coût depuis `lotPrice` (2 lots × 0,8) ; tester les trois gammes |
| 7 | Des choix d'événement n'en sont pas (l.256, l.266) | H11 : « Fermer à midi » toujours pire que « Rester ouvert » ; M7 : deux options gratuites au même libellé | donner une contrepartie à l'option faible, afficher les chiffres |
| 8 | La gamme premium est un piège pour la carriole (l.231-238) | gain net sur 15 journées, premium contre classique : rue dense 352 contre 5 279, marché 176 contre 4 838 ; gamme non modifiable ; Derb Ghallef n'a pas de bureaux | permettre de changer de gamme (prévu dans `systemes.md` §2) et rééquilibrer ; tests 4 et 5 sur les trois gammes |
| 9 | Des prix du cahier ont été modifiés sans le dire (l.232, 236, 238) | station 9 → 8, usine et marché 7 → 8 ; en éco, une école donne une tasse à 6 DH, sous la fourchette de 7 à 10 DH du propriétaire | revenir à la table ou justifier ; borner le café noir à 7 DH minimum en prix de départ |
| 10 | Le test 8 est juste mais étroit (spec l.254) | une gamme, un horizon ; à 5 journées la carriole gagne 19 % de plus ; à l'école la voiture gagne 29 % de moins | mesurer à 5, 10 et 20 journées, sur les trois gammes |
| 11 | Étape 1 au plancher, bornes de l'étape 2 larges (l.645-646) | voiture classique : 4 journées sur les 20 graines ; un robot sans amélioration ni prix passe en 4 à 5 | viser une médiane de 5 à l'étape 1, resserrer l'étape 2 (3 à 7), ajouter un joueur négligent qui doit échouer |
| 12 | Texte illisible sur « Louer un local » (l.27) | `button small` brun foncé sur bouton bleu | `button.main small{color:#fff}` |
| 13 | L'usure ne se gère pas (l.223, 502, 1357) | elle monte de 7 par journée, s'affiche en %, sans effet avant la panne ni entretien possible | une action « Entretenir », ou masquer le pourcentage et prévenir au-delà de 60 |
| 14 | Aucune décision ne s'annule (règle 9) | monter un prix puis le remettre consomme un jeton ; « Rester chez toi » saute la journée sans confirmation | rendre le jeton si les prix reviennent à ceux du matin ; confirmer « Rester chez toi » hors tournée |
| 15 | Finitions à 320 px et un libellé | « 10 DH » sur deux lignes dans Prix, objectif coupé, « 0 partis » coupé ; « Verdure et route du sud » (Ville Verte) n'a pas été donné par le propriétaire | corriger ; « Résidences, verdure et faculté » |

## Ce que la revue confirme
- **Commune** : conforme à la section 3 bis. Respecter les tournées coûte 4 % de gain en voiture et 7 % en carriole sur 60 journées ; les ignorer environ 30 %. Ton bienveillant, sans personnage d'agent.
- **Économie** : pas de stratégie unique. Se faire saisir exprès n'est pas un raccourci.
- **Regarder et Finir** : identiques par construction.
- **Données personnelles** : ni prénom, ni âge, ni genre, ni nom du café ne sortent, y compris dans `save`. Conséquence : sur un autre téléphone, le café redevient « Chez Amine ».
- **Lieux** : les sept lieux du propriétaire sont présents, aucun autre nom inventé.
- **Test 6** (aucune impasse) : à élargir, 13 parties seulement et peu d'états pauvres.
- Sauvegarde `v: 2` remplacée par une partie neuve sans prévenir : acceptable pour ce lot, migration à prévoir.

## Corrections (24 décembre 2026)
Les quinze défauts sont corrigés par le codeur. Suite relancée par la session principale : `npm test` 16/16, une suite sur une. Poids : 120 612 octets. Les nouveaux tests, rejoués sur la version d'avant, donnaient 5/16.

Réserves restantes :
- **Premium** : n'est plus un piège (au moins la moitié du gain classique sur chaque place de carriole, test 17), mais reste nettement sous le classique en rue. Pour y arriver, l'attrait du premium a été relevé (rue dense et marché 0,3 → 0,6 ; usine et école 0,2 → 0,5), ce qui s'écarte de `systemes.md` §2.
- **Passage voiture** : 0,068 → 0,053.
- **Joueur négligent** (n° 11) : seul celui qui n'achète jamais de stock échoue. Un joueur qui ne rachète qu'après une rupture passe l'étape 1 en 4 à 6 journées, comme un joueur attentif. Choix assumé : les premiers niveaux restent très faciles ; la difficulté viendra des étapes suivantes.
- Le dessin est isolé entre `/* ART START */` et `/* ART END */` ; les styles CSS et les petits dessins SVG sont hors de ce bloc.
- Cette passe de corrections n'a pas été relue par Opus. Rien n'a été testé sur un vrai téléphone.

# Seconde revue Opus (24 décembre 2026, commit b99c791)

Verdict : **livrable après corrections**. Avant livraison : n° 1 à 5. Ensuite : n° 6 à 12. `npm test` 17/17 chez le relecteur. Rien vu sur un vrai téléphone.
Confirmé : le rhabillage n'a pas touché au moteur (bloc identique octet pour octet) ni affaibli un test ; cibles de 44 px, pas de défilement, texte de 12 px au moins, contrastes suffisants (crème sur nuit 13,1 ; sur turquoise 4,95 ; sur vermillon 4,52) ; couleur jamais seule ; reprise et commune sans régression ; passage voiture à 0,053 honnête.

| # | Défaut | Cas concret | Correction |
|---|---|---|---|
| 1 | Faille : le café au prix éco dans toutes les gammes (`changeGamme` l.645-660, l.625) | premium : passer en « Petit prix », acheter 3 paquets, revenir en premium : 150 doses pour 90 DH au lieu de 450, jeton de gamme et habitués rendus. +21 à 23 % de gain en premium sur 15 journées | **Décision de la session principale** : au changement de gamme, le café en stock est réévalué au prix de la nouvelle gamme : on paie l'écart en montant, rien n'est rendu en descendant ; si la caisse ne suffit pas, le changement est refusé avec le montant affiché. Plus de jeton ni d'habitués rendus dès qu'un achat de café a eu lieu depuis le changement. Test : aller, achat, retour ne fait rien gagner |
| 2 | La réussite de l'étape 1 n'est jamais annoncée (l.633, l.1809) | on la gagne en remboursant le matin : 40 parties sur 40 sans message | garder `stageUp` dans l'état, l'afficher aussitôt ; tester ce parcours |
| 3 | Le test 16 ne prouve pas la réparation des sauvegardes (spec l.557) | il exige seulement un bouton visible ; `mend` supprimé, le test reste vert | hors de `v`, `vehicle`, `gamme`, `district`, `spot` : exiger que l'écran, le jour et la caisse soient conservés |
| 4 | Le test 7 laisse passer deux règles de la commune (spec l.276) | journée avertie coupée après l'avertissement ; avertissements effacés même si le joueur est revenu pendant la tournée | vérifier `run.t === 60` et les quatre valeurs de `report.by` positives ; ajouter retour pendant la tournée puis départ, exiger `warn === 2` |
| 5 | Un double tap sur « Finir la journée » saute le bilan | trois taps à 90 ms : bilan, matin, journée suivante ouverte sans décision | ignorer les taps environ 400 ms après un changement d'écran |
| 6 | Un jeton se perd en annulant un changement de gamme (l.645-652) | Premium, café +0,5, retour Classique : 2 jetons au lieu de 3 | rendre aussi le jeton de prix ; ajouter au test 13 |
| 7 | Le premium n'est la meilleure gamme nulle part | voiture à l'école : 41 % du classique ; bureaux avec machine semi-pro : 12 589 contre 12 954 | étendre le test 17 à la voiture ; **exiger que chaque gamme soit la meilleure sur au moins un type de place** (premium : bureaux et quartier aisé ; éco : usine, marché, école), comme le veut `systemes.md` §2 |
| 8 | La pluie est figée et muette (l.1236-1240) | gouttes immobiles, alignées en bandes en 430 ; aucun texte ne dit qu'il pleut | gouttes animées et mieux réparties, « Pluie » à côté du jour, pas de soleil ; image fixe en animations réduites |
| 9 | À 320 px les messages du matin écrasent la scène (l.1560) | trois messages : scène de 111 px au lieu de 215 | deux messages au plus, les autres derrière « + 2 messages » ; masquer la plaque sous 120 px |
| 10 | Débordements à 320 px | « Rembourser » coupé à trois boutons (l.1576) ; « 7 % » sur deux lignes (l.1647) ; « Californie » touche les bords (l.1508) | marges, espace insécable ; `checkScreen` compare aussi le texte à son bouton |
| 11 | Le test 18 ne vérifie pas que le dessin existe | des toiles vides passeraient | vérifier que chaque toile contient plusieurs couleurs ; seuil à 600 ms |
| 12 | Restes de l'ancien habillage | `placeName` jamais appelée ; `TXT.title`, `city`, `shop`, `phoneDown`, `today` inutilisés ; `WHO` hors du bloc ART | supprimer, déplacer |

## Troisième revue Opus (24 décembre 2026, commit 72eff41)

**Verdict : livrable après corrections.** `npm test` 21/21, 147 878 octets, test 18 entre 228 et 487 ms pour 600. Aucun test affaibli. Contrôles Haiku passés (tests, poids, réseau, messages), écarts de documentation corrigés.

**Les douze défauts de la seconde revue** : onze corrigés, chacun avec un test rouge sur l'ancien code ; le n° 5 (double appui) ne l'est qu'en partie, voir n° 1 ci-dessous. L'annulation de gamme le même matin n'est pas exploitable (20 000 suites aléatoires, aucun gain).

| # | Gravité | Défaut | Décision |
|---|---|---|---|
| 1 | Avant livraison | Un double appui sur « Fermer » d'une feuille (Stock, Prix, Matériel, Menu) ou sur un choix d'événement ouvre la journée, ce qui ne s'annule pas. | Verrou aussi à la fermeture d'une feuille ; test 21 étendu. |
| 2 | Avant livraison | Essayer plusieurs gammes le même matin fait payer plusieurs fois (jusqu'à 660 DH au lieu de 180). | Tant que rien n'est acheté, le coût se calcule depuis la gamme du matin ; test : tout chemin vers Premium coûte pareil. |
| 3 | Mineur | Trois appuis rapides sur « C'est mon tour » sautent l'écran de Yassine. | Verrou. |
| 4 | Mineur | Des clients sont servis loin du comptoir. | Seul le premier de la file part. |
| 5 | Mineur | À 320 px, étape 2, la scène du matin tombe à 116 px. | Un seul message visible dans ce cas ; test 14 étendu. |
| 6 | Mineur | Une image sans clients au changement de créneau. | Restaurer la file avant de peindre. |
| 7 | Équilibre | En carriole, Classique n'est la meilleure gamme nulle part. | Classique devient la meilleure en rue dense ; test 17 à 20 graines. |

**Écarts d'équilibre à reporter dans `systemes.md`** : débit Premium 0,8 → 0,86 ; attrait Premium bureaux 0,9 → 1,2, école 0,5 → 0,75 ; coefficient des quartiers aisés 0,85 / 1 / 1,3.

**Non vérifié** : vrai téléphone, webview de la super-app, densité 3, stockage fourni par l'hôte.

**Corrections de la troisième revue** : les sept défauts sont corrigés ; tests 14, 17, 19 et 21 étendus et vus rouges avant correction. `npm test` 21/21, 148 629 octets. Équilibre : attrait du petit prix en rue dense 1,1 → 0,8 (Classique y devient la meilleure, d'environ 4 % à Maârif avec la machine offerte).

**Vérification finale Opus (commit abcbdcc)** : les sept corrections tiennent (rejouées une par une, 60 000 suites aléatoires sur les gammes sans gain). Un défaut restant, corrigé ensuite : double appui à l'ouverture d'une feuille (« Rembourser », « Matériel », « Rester chez toi »), verrou étendu et test 21 étendu aux deux largeurs. Boutons de gamme : « coûte X DH » / « rend X DH ». `npm test` 21/21, 148 664 octets. Cette dernière correction (six lignes) est celle proposée par le relecteur ; elle n'a pas été relue une seconde fois.

**Lot 1 : revues et contrôles passés.** Reste hors lot : essai sur un vrai téléphone et dans la webview de la super-app.

---

# Lot 1 bis : revue Opus et contrôles Haiku (24 décembre)

Périmètre : 8049e41..9818252 (trois groupes). Suite : 62/62. Poids : 202 604 octets.
Verdict : **livrable après correction des défauts 1 à 9.** La caisse est juste (17 012 journées au hasard) ; ce sont les phrases d'effet constaté qui mentent.
`J` = games/noss-noss/index.html (lignes au commit 9818252).

## Défauts
1. **Bloquant.** À 320×568, « Continuer » sort de l'écran au bilan quand `#loss` empile perte, effet, publicité et part (J:2685-2723, `fitReport` ne replie que `#say`). Cas : déménager pendant des prospectus ; acheter la semi-pro pendant une publicité. Deux lignes au plus dans `#loss`, le reste derrière « message » ; cas à ajouter au test 48.
2. **Bloquant.** Carte de fidélité : gains inventés (J:848, 851, 889). `ad.regs` ignore le plafond d'habitués et les 10 % perdus en rupture. Carriole, Bureaux du Maârif, 20 habitués (plafond 24), 5 jours : annoncé 29 clients, 290 DH, 26 habitués ; vrai : 0 client de plus, 4 habitués. Dégustation : `stars0` figé, la hausse normale lui est créditée (annoncé +1,5 étoile et 15 clients ; vrai 12). Correction : compteur « sans publicité » qui évolue chaque soir.
3. **Bloquant.** « Nouvelle place : N cafés de plus » peut dire l'inverse (J:769-778, 1124, 2674). (a) matinée perdue exclue ; (b) `bet.was` ne garde pas les prix (Station Maârif → Station Californie avec prix ajustés : prévu +12, constaté +27, vrai −8) ; (c) « Personne n'attendait » avec 103 arrêts et 84 servis. Le test 45 ne voit rien.
4. « Il a meilleure réputation (★) » affiché quand la cause est la promo de Hajj Larbi (J:316, 749). Deux causes séparées, `rival` et `hajj`.
5. « Sur 10 clients du coin, N viennent chez toi » ne sort pas de la demande (J:517, poids fixe 3). Bord de route sans concurrent : affiché 6, moteur 10. Calculer depuis le flux : arrêtés ÷ (arrêtés + partis chez un concurrent).
6. Changer de gamme casse les montants entiers et peut rapporter de l'argent (J:1176, 1186, 1196-1199) : `Math.round` dans `gammeCost`, « caisse entière » au test 23.
7. Grosse commande et Si Brahim (J:638-645, 2409) : commande vérifiée avant la livraison du matin ; l'écran promet `40 × ton prix`, le moteur paie `40 × min(ton prix, prix du coin)`.
8. Le prix du quartier n'est plus affiché nulle part (`priceWords` mort, J:218). Après un déménagement on vend trop bas sans indice. « Jamais essayé : sans doute plus » (J:2267) contredit la prévision dessous dans 15 cas sur 364.
9. Règle d'apprentissage incomplète : (a) Rupture de café (A1), Vendredi midi (H11), Pluie (H9) imposent une perte sans annonce ni premier essai, et peuvent tomber le matin où l'enseigne arrive (J:685) ; (b) riposte à Hajj Larbi sans effet prévu ni constaté (J:2415) ; (c) dégustation et fidélité sans effet prévu ; dégustation vendue 90 DH pour rien à 3,5 étoiles.
10. « 120 passent → 120 s'arrêtent » (J:739-750) : « passent » est construit à partir des arrêts. Le définir sans enseigne ni publicité, et ajouter la cause « ne t'ont pas remarqué ».
11. Le robot utilise une information cachée (tools/noss-noss/robot.js l.39 et 58 : `refPrice` exact, table des ripostes). Sans elle : local au jour 16-17 ; joueur simple : 21-22, 27 au pire.
12. Mineur. « Reviendront » par paquets de 4 (J:506).
13. Mineur. « sans perdre de clients » validé avec 15 % de moins (J:980) ; Si Brahim « demain » pour la première commande livrée tout de suite (J:2448) ; « 1 cafés » (J:2674).
14. Mineur. Textes et écrans morts : `U.age, years, where, settle, otherDistrict, buy, freePlay, milkGone`, `TXT.slots`, écrans `gamme` et `district` (J:2213-2223), `ART.glasses`, `ART.districtCard`.

Trouvés hors revue :
15. **Bloquant.** L'écran de saisie affiche « undefined » quatre fois (J:2235-2236 : `U.seized, seizedText, stay, stayNote` absents de `TXT.ui` depuis 8ab7080). Le test 13 ne lit pas le contenu.
16. Le dépannage s'ajoute à la dette (J:597), sans limite ; le lait dépanné n'y est pas (J:599). `parcours.md` : offert une fois, sans dette.
17. Jour 9 : `sign` ouvre ensemble la publicité, l'enseigne, le parasol et les événements (J:404, 1033, 1067, 685).

## Tests
- 58 (1,05 → 1,03) : affaibli. Mesurer les arrêts, revenir à 1,05.
- 17 (`dense.aff.eco` 0,8 → 0,5) : réglage fait pour le test. Revenir à 0,8 et exiger Classique meilleur dans une rue dense sur trois.
- 5 (≤ 13) : acceptable.
- 45 et 61 : titres plus larges que ce qu'ils prouvent.

## Équilibre
- Publicité offerte, machine pleine : c'est la leçon ; le dire (« ta machine est au maximum »).
- Si Brahim : afficher l'économie sur la commande (168 contre 212 DH pour 60 cafés), pas par tasse.
- Derb Ghallef : `pay` 0,9. Californie domine (643 DH/j contre 470) : `pay` 1,35 → vers 1,2.
- Hajj Larbi suit le joueur partout : le lier à son quartier.

## Contrôles Haiku (9818252)
Passés : tests, poids, aucun réseau, stockage, aléa à graine, postMessage, crochets, français. Échoué : docs périmées, corrigées au commit 38e9720.

## Non vérifié
Vrai téléphone, webview, vraies sauvegardes du lot 1, débutants.

## Corrections (24 décembre, soir)
Les 17 défauts sont déclarés corrigés par le codeur, tests 64 à 83. Vérifié par la session principale : `npm test` 82/82, 214 442 octets (test à 300 Kio).
Constantes : caution 8 500 → 7 400 ; `dense.aff.eco` 0,8 ; Derb Ghallef prix 0,9 ; Californie passage 0,8 et prix 1,15 ; Ville Verte 0,78 et 1,15 ; Maârif passage 1,09.
Local : robot au jour 15 (15 à 17), joueur simple au jour 20 (21 au pire).
**Ces corrections n'ont pas été relues par Opus.** Doutes ouverts : « passent » affiche environ 1 000 pour 50 à 80 arrêts ; Premium en carriole atteint le local dès le jour 10 à 12 ; « 10 sur 10 » possible un jour de riposte sans concurrent ; l'effet prévu est une moyenne de cinq tirages.

## Seconde relecture Opus (commit a04702d, 25 décembre)
Verdict : **livrable après correction de A et B.** 15 défauts sur 17 corrigés, le 9 en partie, le 5 non. Bilan juste sur 16 972 journées ; une décision par jour incontournable sur 400 parties ; aucune impasse.

Restants (`J` = games/noss-noss/index.html au commit a04702d) :
- **A, grave.** « Sur 10 clients du coin » affiche 10 à côté d'une chaîne quand le moteur donne 5,2 (J:972, J:790-792). Correction : `10 × part × (1 − rivalLoss)` avec `part = me / (me + compFans)` (J:503) ; pas de ligne quand la première riposte est offerte ; plafond à 9 tant que Hajj Larbi prend quelqu'un.
- **B, grave.** Dégustation et fidélité annoncent environ 2,5 fois trop (J:1026-1042) : 6,7 et 12,5 cafés par jour annoncés pour 2,7 et 4,4 réels. Correction : rejouer les N jours avec et sans publicité et afficher la moyenne par jour.
- **C, moyen.** Californie et Ville Verte sont le même quartier à 2 % près (J:431, J:433).
- **D, mineur.** Hajj Larbi disparaît pour toujours quand on quitte son quartier (J:532, J:707) : le faire réapparaître après environ 6 jours.
- **E, mineur.** Scène du matin à 130 px au lieu de 140 à 320×568 (graine 1, carriole, Usine, jour 13) : ligne `#away` (J:2489) derrière « message ».
- **F, mineur.** Clients comptés deux fois quand tous les prix sont refusés (J:879).

Tests qui ne prouvent pas leur titre : 72 (ne vérifie pas les chiffres prévus), 73 (cherche seulement le mot « Prévu »), 67 (recopie la formule), 59 (ne voit pas C), 82 (seuil 1,25 pour 1,244 mesuré), 75 (« avant le jour 22 » faux sur 60 graines : 25 au pire).
À garder : la moyenne de cinq tirages pour l'effet prévu ; le but « habitués » retiré pendant une ronde. « Passent » : garder, arrondi à la cinquantaine. Premium en carriole : rien à corriger (le « 10 à 12 » était une durée d'étape, pas un jour).

---

# Lot 1 ter : relecture Opus (commit 7bde39f, 25 décembre)
Verdict : **livrable après corrections ; points 1 à 4 avant livraison.** Lignes = games/noss-noss/index.html au commit 7bde39f.

1. **Bloquant.** Emprunter puis « Commander » donne souvent une journée sans vente (l.667 `orderLots`) : le prêt partiel (moitié) laisse la commande s'arrêter avant le sucre. Les trois tailles affichent alors le même prix. Correction : acheter d'abord un lot de chaque article indispensable, puis compléter ; afficher le vrai prix et le nombre de cafés couvert.
2. **Bloquant.** Yassine prête sans limite (jusqu'à 7 500 DH) et le bilan devient faux après rachat puis nouvel appel le même matin (l.1374-1380, l.1307). Correction : dette seulement la première fois ; ensuite c'est sa propre machine (+600 sans dette) ; cumuler `lentBy` ; pas de rachat et revente le même jour.
3. La riposte à Hajj Larbi et certains choix d'événement sont gratuits si la caisse est vide (l.844, l.661). Règle retenue : **un choix payant se paie au moment du choix ; sans l'argent, bouton grisé avec « Il te faut X DH »** ; le 2e jour de riposte est prélevé le matin, sinon elle s'arrête. Essence : inchangée.
4. Refus et issue Yassine avec une raison fausse le jour d'un remboursement (l.619, 628, 1307) : compter les dettes réelles ; « Tu as rendu aujourd'hui, on le saura demain. »
5. Yassine propose de vendre la machine alors que le stock suffit pour la journée (l.1307).
6. La bouilloire ne dure qu'un jour (médiane 1 sur 120 chutes ; cahier : environ 4). Décision : pas de rachat le jour de la vente, machine d'occasion à 900 DH, à simuler.
7. La marge affichée peut différer de 1 DH (l.650, l.1041) : un seul arrondi, puis répartir ; lait perdu montré à part.
8. Feuille Stock à la bouilloire : « gagné 18,3 DH par tasse » (l.2671).
9. Feuille Prix à la bouilloire : gammes de café affichées et inactives (l.2747) ; feuille Pub parle de « cafés ».
10. Mineur. Semi-pro gardée après l'appel à Yassine.
11. Mineur. Bouton « Fermer » de la feuille Prix petit et à gauche (l.2755).
12. Mineur. « gagné -0,5 DH » ; libellé « Yassine veut te parler » ; « Cette partie sera terminée » puis « Fermer ».
13. Mineur. Grosse commande de cafés acceptée avant la chute, livrée à la bouilloire.

Tests : 91 ne lit pas l'écran ; 92 tolère 1 DH ; 95 et 96 partent d'états construits. Plus aucun test sur un coût impayable.
Juste : bilan (hors défaut 2) sur 35 400 journées ; somme des lignes = marge du jour ; échelle, plafonds, confiance ; aucune impasse sur 120 vraies chutes ; écrans à 320 et 390.
Non vérifié : rechargement en plein emprunt ou à la bouilloire ; saisie pendant la bouilloire.

## Corrections du 25 décembre (commit 4b1ff82)
Vérifié par la session principale : `npm test` 103/103, 236 504 octets.
- Seconde relecture du lot 1 bis : A à F corrigés (tests 67, 73, 59, 104, 56, 101), tests 72 et 73 refaits contre une partie jumelle, « passent » arrondi (102), bouilloire sans le mot « café » (103).
- Lot 1 ter : bloquants 1 et 2 corrigés (tests 99 et 100). Règle ajoutée par le codeur : **demi-lots** de café, gobelets et sucre quand la caisse est trop courte.
- Test 75 : borne passée de « < 22 » à « ≤ 25 » sur 60 graines au lieu de 20 (seuil assoupli, échantillon triplé, conforme à la mesure d'Opus).
- Marges faibles à surveiller : test 82 (1,197 pour 1,20), test 75 (25 pour 25).
- **Restent ouverts au lot 1 ter : défauts 3 à 8 et 10 à 13** (choix payant gratuit à caisse vide, raison fausse le jour d'un remboursement, Yassine proposé avec du stock, bouilloire trop courte, marge à 1 DH près, textes). Ces corrections n'ont pas été relues.

## Quartier CFC (25 décembre)
Codé sur demande du propriétaire, tests 105 à 109. Vérifié par la session principale : `npm test` 108/108, 241 162 octets. **Non relu par Opus.**
Tests modifiés sans changer de seuil : 4 et 79 (liste des quartiers), 82 (CFC exclu de la comparaison, son équilibre est au test 108).
Doutes : Anfa Park s'affiche comme « Bord de route » ; l'effet annoncé du déménagement ne déduit pas les journées coupées (le risque est écrit à côté) ; « environ X DH perdus » est une recette, pas une marge ; noms des places à confirmer.

## Lot 1 ter : défauts 3 à 13 fermés (25 décembre, après-midi)
Vérifié par la session principale : `npm test` 117/117, 245 210 octets. **Non relu par Opus.**
- Choix payant payé au moment du choix, sinon bouton grisé « Il te faut X DH » (tests 110, 110b). Le 110 n'a pas été vu rouge pour la bonne raison.
- Marge au dirham, lait perdu à part (test 92 sans tolérance).
- Machine d'occasion : 600 → **1 100 DH** (à 900, la bouilloire ne durait que 2 jours ; à 1 100, médiane 3, de 2 à 5). Tests 95 et 96 sur 120 vraies chutes (`tools/noss-noss/falls.js`).
- Tests modifiés : 94, 97, 100 (préparation adaptée au nouveau prix et à la revente de la semi-pro).
- Non vérifié : rechargement en plein emprunt ou à la bouilloire.

## Mesure du temps (`node tools/noss-noss/duree.js`)
Jusqu'à « prêt pour un local », 20 graines : robot 15 jours, **environ 10 minutes** ; joueur simple 20 jours, **environ 12 minutes** ; 2 à 3 jours creux. Barème : 32 s par journée regardée (une sur deux), 4 s sinon, 6 s par feuille, 10 s par bilan. Un humain qui lit sera plus lent : non mesuré.

---

# Relecture Opus du commit 1e8982c (corrections et CFC, 25 décembre)
Verdict : **livrable après correction des points 1 à 4. Aucun bloquant.** Bilan juste au dirham sur 76 700 journées (CFC, emprunts, demi-lots, chutes, bouilloire). Lignes = games/noss-noss/index.html au commit 1e8982c.

1. **À corriger.** L'effet prévu d'un départ vers CFC ne compte pas la journée coupée (`predict` l.966-974, texte l.2650) : voiture nue annoncé +3, réel −8,1. Multiplier par `dayShare` (l.1235), avant et après ; même oubli pour prospectus et matériel à CFC (`adPreview` l.1251). Phrase : « Environ N cafés de moins par jour, en comptant les journées coupées (une sur trois). » Et « ≈ 66 clients si la journée est entière ».
2. **À corriger.** Commande passée pendant la journée payée et jamais livrée si la commune chasse dans le même créneau (`chase` l.925-937) : livrer `r.coming` avant `endDay`.
3. **À corriger.** Le troisième prêt peut encore donner une journée sans vente (`askAnswer` l.632-638, `shortLots` l.690) : prêt d'au moins un demi-lot de chaque indispensable (60 / 105 / 45 DH selon la gamme) dans la limite de 200 ; griser « Commander » à 0 café ; test 99 étendu aux trois prêteurs et trois gammes.
4. **À corriger.** À 320×568 la feuille Place de CFC déborde en carriole ou avec des habitués (l.105, 2620-2653) ; test 107 à étendre.
5. Mineur. Le retour à CFC après avoir été chassé coûte la décision du jour (et la matinée en carriole) sans le dire.
6. Mineur. Test 108 : `g.moved=false` flatte CFC en carriole (tests l.2960).
7. Mineur. « Arrêt du tram » inutile (0,38 à 0,70 fois la meilleure place d'ailleurs).
8. Mineur. Premium équipé en voiture à Anfa Park : rapport 1,29.
9. Mineur. Racheter la machine à 1 100 DH pile laisse 0 DH : écrire « Il te restera X DH pour le café. »
10. Mineur. « Commander · 0 DH » grisé sans « Il te faut X DH » (l.2889).
11. Mineur. Bilan avec lait perdu : « Tes cafés t'ont coûté » inclut le lait perdu (l.3177).

Lot 1 ter : défauts 2 à 13 corrigés (le 1 en partie, voir point 3 ; le 6 à médiane 3 jours pour 4 visés). Le test 110 prouve son titre.
CFC : ni dominant ni inutile (rapport 0,87 à 1,14 selon l'équipement), le plus risqué ; aucun abus trouvé.
**`duree.js` sous-estime** : la lecture du matin et l'ouverture ne comptent pas. Estimation du relecteur pour une première partie : **15 à 25 minutes** jusqu'au local, non mesurée sur un humain. « Jour creux » trop indulgent (un événement déjà vu compte comme nouveauté). Pour caler : cinq vrais joueurs, durée par écran.
