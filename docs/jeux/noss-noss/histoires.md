# Noss-Noss — découpage en histoires et en équipes

Décision du propriétaire (30 décembre) : découper en histoires indépendantes et multiplier les équipes d'agents pour aller plus vite.

## Pourquoi ça bloquait
Un seul fichier `index.html` et une seule suite de tests de 35 minutes : un seul codeur à la fois.

## Ce qui change
1. **Sources par histoire** : `games/noss-noss/src/` (un fichier de moteur commun, un fichier par histoire, les textes par histoire). Un petit script `tools/noss-noss/build.js` assemble le fichier unique `games/noss-noss/index.html`, qui reste le seul fichier livré (règle 1 d'AGENTS.md respectée pour le jeu livré).
2. **Tests par histoire** : `tests/noss-noss/<histoire>.spec.js`, lancés en parallèle. Une équipe ne lance que sa suite ; la session principale lance tout.
3. **Une équipe par histoire**, chacune dans sa copie de travail (worktree) : rédacteur (Sonnet) → codeur (Sonnet) → relecteur (Opus). Une équipe ne touche qu'au fichier de son histoire, à ses textes et à ses tests. Tout changement du moteur commun passe par la session principale.
4. **Contrat entre histoires** : chaque histoire reçoit l'état du café à son ouverture (caisse, local, employé, crédit, cafés) et rend le même état à sa fin. Une vieille sauvegarde de fin d'histoire N ouvre l'histoire N+1 : c'est le test d'entrée de chaque équipe.

## Les histoires

| N° | Histoire | Leçon (une seule nouveauté) | État |
|---|---|---|---|
| 1 | La rue | la caisse, vendre plus cher qu'on achète | livré |
| 2 | Le chariot, la commune | le risque, la saisie | livré |
| 3 | Le local | les charges fixes, le seuil | livré |
| 4 | Le Ramadan | la saison, la réserve | livré |
| 5 | Travailler à deux | le salaire, ce qu'un employé rapporte | livré |
| 6 | La chaîne en face | la concurrence, tenir une réponse | livré |
| 7 | Ta part à toi | se payer sans vider le café | livré |
| 8 | Le crédit de la banque | l'échéance fixe, emprunter pour ce qui rapporte | en correction |
| 9 | Un deuxième café | le compte par café, le responsable | en codage |
| 10 | Une marque | la fiche recette : le même produit, le même coût partout | cahier écrit |
| 11 | La centrale | l'argent qui dort dans le stock (acheter en gros) | cahier écrit |
| 12 | La franchise | gagner sans exploiter : la redevance, le contrôle | cahier écrit |
| 13 | L'associé | vendre une part : ce que vaut l'entreprise | cahier écrit |
| 14 | Le patron | diriger par trois chiffres, déléguer par objectifs | cahier écrit |
| 15 | La Bourse de Casablanca | entrer en Bourse : le prix, les actionnaires | cahier écrit |

L'international reste la V2.

## Ordre des travaux
- **Maintenant, en parallèle** : équipe A termine 8 et 9 ; rédacteurs sur 10, 11, 12 ; mise à jour des docs ; cahiers 13 à 15.
- **Dès que A rend** : découpage des sources et des tests (une tâche, sans changement de comportement, prouvée par la suite complète verte et un fichier livré identique au comportement près).
- **Ensuite** : trois équipes de code en même temps (10, 11, 12), puis 13, 14, 15.

---

## Histoire 10 — « Une marque » (cahier)

**Notion** : une marque, c'est une promesse tenue partout. Le même noss-noss, au même coût, dans les deux cafés. **Une seule nouveauté** : la fiche recette (grammes, coût d'une tasse, marge d'une tasse), une par produit, appliquée à tous les cafés.

**Ouverture** : un client dit à Mouad que le café 2 « n'a pas le même goût ». But chiffré : *pendant huit semaines, l'écart de coût d'une tasse entre tes cafés reste sous 0,50 DH et la note des deux cafés monte à 4 étoiles*. Annoncé deux semaines avant par Yassine.

**Calcul de Yassine** : coût d'une tasse au café 1 contre café 2 (grains, lait, sucre, gobelet), l'écart en dirhams par tasse, puis par semaine. « Dix centimes par tasse, c'est un loyer par an. »

**Trois chemins** : fiche stricte (même dose partout : coût sûr, goût égal, moins de liberté au responsable), fiche souple (une fourchette de dose : le responsable s'adapte, l'écart revient), fiche par quartier (deux recettes assumées : marge meilleure, marque floue). Chacun le meilleur selon la paire de cafés.

**Essai sans perte** : une semaine « à blanc » où la fiche est affichée au comptoir sans obligation ; on voit l'écart et la fourchette, rien ne change en caisse.

**Décisions par tour** : (1) le produit travaillé cette semaine (noss-noss, thé, jus, msemen) : sa dose, son prix, visibles sur la fiche ; (2) qui contrôle (toi sur place, le responsable, un client mystère payé).

**Semaines M1 à M8** : M2 le fournisseur de grains change de sac (annoncé) ; M3 le responsable veut « sa » recette ; M4 nom et enseigne : trois enseignes à choisir, coût affiché, effet sur les nouveaux clients ; M5 un journal de quartier vient goûter (annoncé en M4) ; M6 hausse du lait, répercuter ou non, partout ou dans un seul café ; M7 un imitateur copie l'enseigne (trois réponses) ; M8 bilan.

**Fin** : la fiche des quatre produits, coût et marge par tasse, écart entre cafés. Phrase : « Une marque, c'est un chiffre qu'on tient. » Puis « Bientôt : acheter en gros ».

**Cibles du robot** : passif : écart > 0,50 DH dans les trois paires ; attentif : but atteint ; chaque chemin et chaque contrôle le meilleur dans un cas et le pire dans un autre ; ≥ 10 min en lecture rapide.

**Tests exigés** : coût d'une tasse affiché = recalcul (dose × prix d'achat) ; marge par tasse × tasses = ligne du compte ; semaine à blanc sans effet en caisse ; fiche stricte : écart nul ; événements annoncés la semaine d'avant, non repliés ; enseigne au coût affiché ; fin ; 320 px ; vieille sauvegarde de fin d'histoire 9 ; un ou deux cafés (si le café 2 a été vendu : l'histoire se joue entre matin et soir du même café, dit en clair).

**Précisions histoire 10 (après les textes)** :
- But : six semaines sur huit avec l'écart sous 0,50 DH (pas forcément de suite) ; 4 étoiles dans chaque café à la fin, en moyenne des deux dernières semaines.
- L'écart se mesure sur le produit travaillé cette semaine ; le bilan montre les quatre.
- Contrôle : toi = gratuit mais tu n'es que dans un café ; le responsable = gratuit, mais il suit sa manière ; le client mystère = payé, coût écrit.
- Le nom du café est repris tel quel ; on ne choisit que l'enseigne (dessin et couleur, toujours avec un symbole).
- Un seul café sans employé : l'écart vient du matin (tu doses juste) contre le soir (tu es fatiguée, tu doses large). Dit par Yassine à l'ouverture.
- « Dix centimes par tasse, c'est un loyer par an » : remplacé par le chiffre calculé avec les volumes du joueur (`brdCalcYear`).
- Réponses de M2, M3, M7 et les trois enseignes proposées par le rédacteur : acceptées.

**Questions au propriétaire** : 15. Quatre produits phares d'un café de quartier : noss-noss, thé à la menthe, jus d'orange, msemen : les bons ? 16. Un « journal de quartier » ou plutôt une page Instagram de Casa ?

## Histoire 11 — « La centrale » (cahier)

**Notion** : acheter en gros coûte moins cher par kilo, mais l'argent dort dans le stock, et ce qui périme est perdu. **Une seule nouveauté** : l'argent immobilisé (ligne « Dans le stock ») à côté de la caisse.

**Ouverture** : le grossiste de Derb Omar propose un prix au sac. But chiffré : *baisser le coût d'une tasse de 0,40 DH pendant huit semaines sans jamais avoir plus de trois semaines de ventes dans le stock, ni jeter plus de 200 DH par semaine*.

**Calcul de Yassine** : prix au détail contre prix au sac ; ce qu'on gagne par tasse ; ce que le sac immobilise ; « un sac pas vendu, c'est de l'argent qui dort ».

**Trois chemins** : petites commandes chaque semaine (cher, rien ne dort), gros achat du mois (peu cher, beaucoup dort, risque de perte), achat groupé avec Mouad et un voisin (prix moyen, dépend des autres : annoncé).

**Essai sans perte** : une commande « à blanc » : on voit la caisse, le stock et la date limite du lait sur quatre semaines avant de payer.

**Décisions par tour** : (1) quoi et combien commander (grains, lait, sucre, gobelets : chacun sa durée de garde, écrite) ; (2) où le ranger (réserve du café 1, petit dépôt loué, chez le fournisseur contre un prix moins bon).

**Semaines G1 à G8** : G2 le lait tourne si la commande est trop grosse (annoncé par la date) ; G3 hausse du grain annoncée : stocker avant ? ; G4 Mouad est en retard pour sa part de l'achat groupé ; G5 semaine de pluie, ventes basses, le stock gonfle ; G6 le fournisseur offre trente jours pour payer (payer plus tard : expliqué en une phrase) ; G7 vol ou casse au dépôt, annoncé par un cadenas faible en G6 ; G8 bilan.

**Fin** : coût d'une tasse avant / après, argent qui dormait en moyenne, pertes jetées. Phrase : « Le bon prix, c'est celui du sac que tu vends. » Puis « Bientôt : d'autres ouvrent sous ton nom ».

**Cibles du robot** : passif (toujours petites commandes) : but manqué partout ; « toujours gros » : pertes > 200 DH dans ≥ 2 cas ; attentif : but atteint ; ≥ 10 min en lecture rapide.

**Tests exigés** : caisse + stock + pertes = recalcul, au dirham ; coût d'une tasse = prix payé réel ; péremption à la date écrite ; commande à blanc sans sortie ; paiement à trente jours retiré à la bonne semaine, sans frais ; événements annoncés ; fin ; 320 px ; vieille sauvegarde de fin d'histoire 10.

**Précisions histoire 11 (après les textes)** :
- Paiement à trente jours : offert en G4, payé en G8, avant le bilan ; sans frais.
- Plafond « trois semaines de ventes dans le stock » : mesuré sur les ventes prévues de la semaine qui vient. Le « gros du mois » le dépasse d'office la première semaine : c'est son défaut, dit sur sa fiche ; il ne tient le but qu'avec le dépôt partagé ou le stock gardé chez le grossiste.
- Baisse de 0,40 DH : en moyenne sur les huit semaines. Le chemin se change chaque semaine, sans frais.
- Durées de garde : lait 1 semaine, grains 6 semaines, sucre et gobelets sans limite. Contenances : sac de grains 10 kg, carton de lait 12 litres.
- « Cadenas faible » : seulement si le stock est au dépôt loué ; sinon G7 est une casse à la livraison, annoncée par un carton abîmé en G6.
- « Annuler » après l'essai à blanc : on reste en petites commandes, l'offre revient chaque semaine.
- Choix des événements proposés par le rédacteur : acceptés.

**Décision du propriétaire (lait, 30 décembre)** : au début, on va acheter soi-même, donc on ouvre plus tard et on rate le début de la matinée ; sinon on prévoit des livraisons. Dans l'histoire 11, c'est un levier de plus pour chaque produit frais : « Aller chercher » (rien à prévoir, tu ouvres plus tard : les clients du matin perdus sont chiffrés) ou « Livraison prévue » (tu ouvres à l'heure, mais la quantité se commande d'avance : trop = perdu, pas assez = rupture). L'histoire 11 s'ouvre sur ce constat de Yassine : « Tu perds une heure de vente chaque matin à faire les courses. » À reprendre plus tard dans les histoires 1 à 3 si le temps le permet (les courses du matin retardent l'ouverture).

**Questions au propriétaire** : 17. Derb Omar pour le gros : le bon endroit ? 18. Payer le fournisseur à trente jours, ça se fait pour un petit café ?

## Histoire 12 — « La franchise » (cahier)

**Notion** : on peut gagner sur un café qu'on ne tient pas : l'autre met l'argent et le travail, toi la marque et la recette, contre une redevance. Mais sa mauvaise tasse abîme ton nom. **Une seule nouveauté** : la redevance (une part des ventes du franchisé, en dirhams par semaine) et la ligne « Revenus de la marque ».

**Ouverture** : un cousin de Mohammedia veut ouvrir « un Noss-Noss ». But chiffré : *trois franchisés ouverts en douze semaines, redevance totale ≥ {x} DH par semaine, aucun sous 3,5 étoiles*.

**Calcul de Yassine** : ouvrir soi-même (tout l'argent, tout le gain, tout le risque) contre franchiser (peu d'argent, petite part, peu de risque) : deux colonnes en dirhams.

**Trois contrats** : droit d'entrée élevé et petite redevance, petit droit d'entrée et redevance plus forte, redevance fixe par semaine (simple, mais injuste les mauvaises semaines : dit). Chacun le meilleur selon le candidat.

**Candidats** (un à la fois, fiche lisible) : le cousin sérieux sans argent, le commerçant riche et pressé, l'ancienne employée formée. Villes : Mohammedia, Bouskoura, Dar Bouazza.

**Essai sans perte** : un mois « pilote » chez le premier candidat, à blanc pour toi : on voit ses ventes, ta redevance prévue en fourchette, sa note.

**Décisions par tour** : (1) à qui donner ton temps (former un franchisé, contrôler, chercher le suivant) ; (2) que faire d'un franchisé faible (aider, avertir, reprendre l'enseigne).

**Semaines F1 à F12** : F2 un franchisé change la recette pour gagner plus ; F4 un autre paie sa redevance en retard (trois réponses, coût écrit) ; F5 la centrale leur vend-elle les grains ? (marge pour toi, colère s'ils trouvent moins cher) ; F7 un client se plaint à Mohammedia : ta note à Casa baisse (annoncé) ; F9 un franchisé veut ouvrir un second point ; F11 un fonds s'intéresse à la marque (prépare l'histoire 13) ; F12 bilan.

**Fin** : revenus de tes cafés / revenus de la marque. Phrase : « Ton nom travaille même quand tu dors. Surveille-le. » Puis « Bientôt : un associé ».

**Cibles du robot** : passif (signe avec tout le monde, ne contrôle rien) : une note sous 3,5 dans tous les cas ; attentif : but atteint ; chaque contrat le meilleur avec un candidat ; ≥ 12 min en lecture rapide.

**Tests exigés** : redevance = règle du contrat × ventes du franchisé, au dirham ; « Revenus de la marque » dans le compte ; mois pilote sans effet en caisse ; la note d'un franchisé pèse sur la tienne comme écrit ; retard de redevance sans pénalité cachée ; reprise d'enseigne au coût affiché ; fin ; 320 px ; vieille sauvegarde de fin d'histoire 11.

**Précisions histoire 12 (après les textes)** :
- Candidats et villes : Anas, le cousin sérieux sans argent, à Mohammedia ; Si Kamal, le commerçant riche et pressé, à Bouskoura ; Nadia, l'ancienne employée formée, à Dar Bouazza. Ordre d'arrivée fixe : Anas, Si Kamal, Nadia.
- Un contrat par franchisé, choisi à sa signature. Le contrat à redevance fixe n'a pas de droit d'entrée.
- Mois pilote : avant les douze semaines, une fois, chez Anas seulement.
- Le second point de F9 ne compte pas dans les trois franchisés.
- « Aucun sous 3,5 étoiles » : jugé à la fin, sur la moyenne des quatre dernières semaines.
- Grains de la centrale (F5) : si tu vends plus cher que le marché, la colère arrive en F6, annoncée en F5 par Yassine ; effet écrit : un franchisé achète ailleurs, ta marge sur lui tombe à zéro.
- Fautif en F2, F4, F9 : le candidat le moins suivi (le moins de temps reçu) ; à égalité, la graine. C'est donc lisible et évitable.
- Semaines de liaison et réponses proposées par le rédacteur : acceptées. « Prêter son nom » remplacé par « Donner son enseigne ».

**Décision du propriétaire (villes, 30 décembre)** : Bouskoura, Mohammedia et Dar Bouazza sont le grand Casablanca, pas des extensions. Les extensions sont les autres villes : Rabat, Marrakech, Tanger, Agadir, Fès, puis Oujda, Settat, Laâyoune et Dakhla, chacune avec sa banlieue et ses petites villes voisines.
Conséquences :
- Histoires 9 et 13 (cafés tenus en propre) : les nouveaux emplacements sont dans le grand Casablanca (dont Bouskoura, Mohammedia, Dar Bouazza).
- Histoire 12 (franchise) : Anas à Rabat, Si Kamal à Marrakech, Nadia à Tanger. Le second point de F9 est dans la banlieue de la ville du franchisé (Salé ; Tamansourt ; Gzenaya).
- Histoires 14 et 15 : la carte du Maroc s'ouvre ville par ville : Agadir, Fès, puis Oujda, Settat, Laâyoune, Dakhla.
- Après la Bourse, mode « Le Maroc » (rejouable, c'est le chemin vers les 10 h) : ouvrir chaque ville, sa banlieue et ses petites villes voisines, chacune avec sa clientèle, sa saison et ses prix. À écrire après la fin jouable.

**Décision du propriétaire (zones des villes, 30 décembre)** : une ville se joue par zones.
- Rabat : Rabat, Salé, Témara, Dar Essalam, Harhoura, Sala El Jadida, et Bouznika.
- Agadir : Agadir et **Taghazout** (important : surf, touristes, saison propre), puis Inezgane.
- Marrakech : Guéliz, Médina, Hivernage, Targa, Tamansourt.
- Les autres villes (Tanger, Fès, Oujda, Settat, Laâyoune, Dakhla) : le propriétaire ne les connaît pas assez ; zones à rechercher puis à lui soumettre (propositions dans `textes-villes.md`).
Dans le mode « Le Maroc », chaque zone est un emplacement avec sa clientèle et sa saison ; la ville est « ouverte » quand trois zones gagnent leur vie.

**Questions au propriétaire** : 19. Mohammedia, Bouskoura, Dar Bouazza : les bonnes villes pour un premier franchisé ? 20. « Franchisé », « redevance », « droit d'entrée » : mots compris, ou à expliquer davantage ?

## Histoire 13 — « L'associé » (cahier)

**Notion** : faire entrer un associé, c'est vendre une part de l'entreprise contre de l'argent pour grandir. Tu gardes moins, mais d'un gâteau plus gros ; et tu ne décides plus seule. **Une seule nouveauté** : la valeur de l'entreprise et le partage en 100 parts.

**Ouverture** : le fonds vu en F11 revient. But chiffré : *lever {besoin} DH pour ouvrir cinq cafés en propre, en gardant au moins 51 parts sur 100, et que ta part vaille plus à la fin qu'au début*.

**Calcul de Yassine** : ce que l'entreprise gagne par an, multiplié par un nombre simple (« on paie cinq années de gain ») = sa valeur. Tes 100 parts avant ; tes parts après ; ce qu'elles valent. Tout en dirhams, jamais en pourcentage seul (« 30 parts sur 100 »).

**Trois associés** : le fonds de Casa Finance City (beaucoup d'argent, veut 40 parts et un siège, pressé de revendre), un commerçant de la famille élargie (peu d'argent, 15 parts, patient, se mêle de tout), les franchisés réunis (argent moyen, 25 parts, veulent des grains moins chers). Chacun le meilleur selon l'état de la marque.

**Essai sans perte** : une « lettre d'intention » : on voit les parts, la valeur, les droits de l'associé, sans signer ; on peut refuser sans frais.

**Décisions par tour** : (1) où va l'argent levé cette semaine (nouveau café, centrale, réserve) ; (2) ce que tu réponds à l'associé (suivre son avis, expliquer ton choix, passer outre : la confiance bouge, et c'est écrit).

**Semaines A1 à A10** : A2 l'associé demande les comptes chaque mois ; A3 premier café ouvert avec son argent ; A4 il veut baisser la qualité pour gagner plus ; A5 un désaccord se règle au vote : on compte les parts ; A6 une mauvaise semaine, il s'inquiète (annoncé) ; A7 il propose de remettre de l'argent contre dix parts de plus ; A8 Khalti Fatima demande ce que vaut sa confiance du début : on lui offre des parts ou non ; A9 un concurrent propose de tout racheter ; A10 bilan.

**Fin** : tes parts avant / après, leur valeur avant / après. Phrase : « Mieux vaut la moitié d'un grand café que tout d'un petit. À condition de rester aux commandes. » Puis « Bientôt : diriger sans tout faire ».

**Cibles du robot** : passif (accepte tout) : passe sous 51 parts dans tous les cas ; « refuse tout » : cinq cafés jamais ouverts ; attentif : but atteint ; chaque associé le meilleur dans un cas ; ≥ 12 min en lecture rapide.

**Tests exigés** : parts toujours = 100 au total ; valeur affichée = gain annuel × multiple, recalculé ; argent levé = parts vendues × valeur d'une part ; lettre d'intention sans effet ; vote = compte des parts ; aucun droit de l'associé non écrit avant la signature ; fin ; 320 px ; vieille sauvegarde de fin d'histoire 12.

**Précisions histoire 13 (après les textes)** :
- Un seul associé signé. Les parts de A7 et celles offertes à Khalti Fatima sortent des tiennes.
- Cible du robot passif corrigée : « accepte tout » perd le contrôle avec le fonds (40 + 10 en A7 + parts de Khalti) ; avec le commerçant ou les franchisés, il garde 51 parts mais n'ouvre pas les cinq cafés (argent insuffisant, dit avant de signer) ou laisse la confiance tomber à « Abîmée ». Dans les trois cas le but est manqué.
- 15 parts ne lèvent pas `{besoin}` : l'avertissement est affiché, il faut compléter (crédit ou réserve), chiffré.
- Valeur après la levée = valeur d'avant + argent levé. « Ta part vaut plus qu'au début » : tes parts × valeur d'une part, comparé aux 100 parts d'avant.
- A9 (rachat par Moon Coffee) : la vente demande plus de 50 parts ; si l'associé et d'autres les ont sans toi, c'est annoncé dès que tu passes sous 51, pas en A9.
- Vote à égalité : rien ne change.
- « Que Dieu te garde » remplacé par la formule neutre proposée ; « Ammi Brahim » gardé, à valider par le propriétaire.

**Questions au propriétaire** : 21. « Casa Finance City » cité tel quel, ou un nom inventé ? 22. Offrir des parts à Khalti Fatima : juste, ou gênant ?

## Histoire 14 — « Le patron » (cahier)

**Notion** : à dix cafés, tu ne peux plus tout voir. Tu diriges avec trois chiffres et des gens à qui tu donnes un objectif, pas des ordres. **Une seule nouveauté** : le tableau de bord (trois chiffres par semaine : ventes par café, marge, note) et l'objectif donné à un directeur.

**Ouverture** : Yassine : « Tu passes tes journées à éteindre des feux. » But chiffré : *pendant dix semaines, les trois chiffres du groupe restent dans le vert huit semaines, et tu prends deux semaines sans toucher à rien sans qu'ils baissent*.

**Calcul de Yassine** : ton temps : dix cafés × une heure par jour = plus de jours que la semaine n'en a. Ce que coûte un directeur contre ce que coûte un feu non vu.

**Trois organisations** : par quartier (un directeur par zone), par métier (achats, cafés, argent), ou tout au siège (toi et Yassine, pas cher, fragile). Chacune la meilleure selon la taille et la part des franchisés.

**Essai sans perte** : une semaine « d'observation » : le tableau de bord s'affiche, tu ne décides rien, on voit ce qui serait passé inaperçu.

**Décisions par tour** : (1) l'objectif de chaque directeur (un seul chiffre à la fois : ventes, marge ou note ; ce qu'on ne mesure pas se dégrade, annoncé) ; (2) le chiffre que tu creuses toi-même cette semaine (un clic ouvre le détail d'un café).

**Semaines P1 à P10** : P2 un directeur tient son chiffre en abîmant un autre (marge en hausse, note en baisse) ; P3 une alerte arrive trop tard : choisir un seuil d'alerte ; P4 prime sur objectif : trois formules, coût écrit ; P5 deux directeurs se renvoient un problème ; P6 première semaine sans toi (annoncée) ; P7 un bon directeur est chassé par Moon Coffee ; P8 l'associé veut un quatrième chiffre ; P9 seconde semaine sans toi ; P10 bilan.

**Fin** : le tableau de bord des dix semaines, les semaines dans le vert, les deux semaines sans toi. Phrase : « Un patron ne fait pas. Il fait faire, et il vérifie. » Puis « Bientôt : la Bourse ».

**Cibles du robot** : passif (aucun objectif) : chiffres dans le rouge ≥ 4 semaines ; « tout sur les ventes » : marge et note chutent ; attentif : but atteint ; chaque organisation la meilleure dans un cas ; ≥ 12 min en lecture rapide.

**Tests exigés** : chaque chiffre du tableau = somme recalculée des cafés ; un objectif change le résultat du directeur comme écrit ; ce qui n'est pas mesuré baisse du montant annoncé ; semaine d'observation sans effet ; prime versée = formule affichée ; semaines sans toi : aucune décision possible et résultat dépendant des objectifs ; fin ; 320 px (tableau lisible) ; vieille sauvegarde de fin d'histoire 13.

**Précisions histoire 14 (après les textes)** :
- Directeurs : Meryem (précise), Reda (fonceur), Samira (proche des équipes). « Tout au siège » : pas de directeur, Yassine suit les chiffres et tu donnes l'objectif à chaque responsable de café ; P7 vise alors ton meilleur responsable.
- Seuils : vert = dans la fourchette prévue ou au-dessus ; orange = jusqu'à un dixième en dessous ; rouge = plus bas. Toujours écrit en dirhams ou en étoiles.
- « Sans qu'ils baissent » : les trois chiffres restent verts pendant P6 et P9. Ces deux semaines comptent dans les huit.
- Les dix cafés sont ceux tenus en propre ; les franchisés apparaissent sur une ligne à part (« Revenus de la marque »).
- « Siège » : ici le bureau du groupe. À l'histoire 13, on dit « une voix au vote » à la place.
- Options et primes proposées par le rédacteur : acceptées.

**Questions au propriétaire** : 23. « Directeur de zone » : le mot juste dans une petite chaîne marocaine ? 24. Prime sur objectif : pratique courante ou choquante ?

## Histoire 15 — « La Bourse de Casablanca » (cahier)

**Notion** : entrer en Bourse, c'est vendre des parts à tout le monde. L'argent arrive, et désormais chacun regarde tes chiffres tous les trois mois. **Une seule nouveauté** : le prix d'une action (la valeur de l'entreprise divisée en beaucoup de petites parts) et ce qui le fait bouger : ce que tu avais annoncé contre ce que tu as fait.

**Ouverture** : l'associé veut revendre ses parts. But chiffré : *entrer à la Bourse de Casablanca, lever {x} DH, garder le contrôle (plus de parts que n'importe qui), et tenir trois annonces de résultats sur quatre*.

**Calcul de Yassine** : valeur de l'entreprise ÷ nombre d'actions = prix d'une action. Combien en vendre, à quel prix, ce qu'il te reste. « Vends cher, et tu devras le mériter chaque trimestre. »

**Trois prix d'entrée** : prudent (peu d'argent, hausse probable, actionnaires contents), juste, ambitieux (beaucoup d'argent, la moindre déception fait chuter). Chacun le meilleur selon la régularité de tes semaines passées (affichée).

**Essai sans perte** : une « tournée des investisseurs » à blanc : tu annonces un chiffre pour le trimestre, on voit la fourchette du prix selon que tu le tiens ou non, rien n'est vendu.

**Décisions par tour** (un tour = un mois) : (1) ce que tu annonces pour le trimestre (prudent, juste, ambitieux) ; (2) où va l'argent levé (nouveaux cafés, centrale, réserve, racheter des franchisés).

**Mois B1 à B12** : B1 le dossier : Yassine prépare les comptes, trois choses à dire ou à taire (tout dire coûte du prix, taire coûte plus tard : annoncé) ; B2 la tournée ; B3 premier jour de cotation ; B4 premier trimestre publié ; B5 une rumeur : répondre ou non ; B6 les employés reçoivent des actions ou non ; B7 deuxième trimestre, Ramadan dedans ; B8 Moon Coffee lance une offre sur tes actions ; B9 Khalti Fatima, actionnaire du premier jour ; B10 troisième trimestre ; B11 racheter Moon Coffee à Casa, ou non ; B12 bilan et fin.

**Fin du jeu** : de 1 500 DH prêtés par Khalti Fatima à la valeur de l'entreprise en Bourse ; ce qu'elle a reçu ; ta part ; tes cafés sur le plan de Casablanca. Phrase : « Tu as commencé avec une bouilloire. Compte toujours. » Puis « La suite : hors du Maroc » (V2).

**Cibles du robot** : passif (annonce toujours ambitieux) : deux annonces manquées et prix sous le prix d'entrée ; « toujours prudent » : argent insuffisant pour le but ; attentif : but atteint ; chaque prix d'entrée le meilleur dans un cas ; ≥ 15 min en lecture rapide.

**Tests exigés** : prix × nombre d'actions = valeur, recalculé ; argent levé = actions vendues × prix ; le prix bouge selon l'écart annoncé / réalisé, comme écrit avant ; tournée à blanc sans effet ; contrôle = compte des parts ; offre de Moon Coffee : issue selon tes parts, annoncée ; écran de fin complet ; 320 px ; vieille sauvegarde de fin d'histoire 14.

**Précisions histoire 15 (après les textes)** :
- Phrase de fin : « Tu as commencé avec 1 500 DH prêtés. Compte toujours. » (la bouilloire n'est que le repli du début). `ipoFinYas` masqué si la machine de Yassine a été vendue.
- B1 : on ne tait rien, c'est interdit et c'est dit (`ipoB1Law`). Le choix devient : pour chacun des trois sujets, le dire en une ligne, l'expliquer avec un plan, ou le régler avant d'entrer (coûte du temps ou de l'argent, écrit).
- Publications : B3 (premier jour et premiers chiffres), B6, B9, B12. Les événements du cahier se décalent d'autant ; une annonce est figée pour le trimestre.
- Contrôle : plus de 50 parts sur 100 = intouchable. En dessous, l'offre de Moon Coffee réussit si le prix de l'action est sous le prix d'entrée ; annoncé dès que l'une des deux conditions approche.
- Repli sans associé (histoire 13 refusée) : accepté tel qu'écrit.

**Questions au propriétaire** : 25. « Bourse de Casablanca » cité tel quel : d'accord ? 26. La fin : racheter Moon Coffee, bonne chute, ou trop ?

## Mode « Le Maroc » (après la Bourse) — cahier

**But du mode** : la durée longue (vers les 10 h), rejouable, sans nouvelle leçon : on applique ce qu'on a appris, ville après ville. Aucune mécanique nouvelle ; chaque ville change les chiffres et pose un seul problème local.

**La carte** : Casablanca au centre, puis neuf villes. Ordre libre, mais chaque ville affiche avant d'y aller : distance, argent à prévoir, clientèle, saison, difficulté (1 à 3 tasses).

**Une ville = des zones** (voir les décisions du propriétaire : Rabat 7 zones, Marrakech 5, Agadir 3 dont Taghazout ; les six autres dans `villes-zones.md`, à valider). Une ville est « ouverte » quand trois zones gagnent leur vie quatre semaines de suite.

**Une zone = une partie courte de 6 à 8 semaines** (8 à 10 min) : choisir le format (kiosque, café, café-terrasse, franchise), le responsable, la fiche recette (celle de la marque ou adaptée), le prix. Deux décisions par semaine, toujours les mêmes : où va ton temps, quoi ajuster. Fourchette puis constat, comme partout.

**Le problème local de chaque ville** (un seul, annoncé à l'arrivée) :
- Rabat : clients de bureau, tout se joue de 7 h à 9 h et à midi ; vide le week-end. Harhoura : l'inverse.
- Marrakech : touristes à Guéliz, Médina et Hivernage (prix hauts, saison forte, été mort) ; habitants à Targa et Tamansourt (prix bas, régulier).
- Agadir / Taghazout : saison de surf, clientèle étrangère, demande de petit-déjeuner ; hors saison, il faut tenir.
- Les six autres : à écrire d'après `villes-zones.md` validé.

**Ce qui relie les villes** : la centrale livre plus loin (coût de livraison écrit), le tableau de bord de l'histoire 14 suit toutes les villes, le prix de l'action de l'histoire 15 réagit chaque trimestre.

**Objectifs à rejouer** : trois médailles par ville (ouverte ; ouverte sans crédit ; toutes les zones à 4 étoiles). Partage sans spoiler : « J'ai ouvert Marrakech en 21 semaines ».

**Durée visée** : 9 villes × 3 zones au moins × 8 à 10 min ≈ 3 h 30 à 4 h 30 pour tout ouvrir ; les médailles et les zones restantes (≈ 40 au total) mènent vers 8 à 10 h.

**Tests exigés** : toute zone gagnable (robot attentif, graine fixée) ; aucune zone gagnée par le robot passif ; chiffres de chaque zone = constantes de sa fiche ; sauvegarde reprise au milieu d'une zone ; 320 px ; poids du jeu sous le plafond.
