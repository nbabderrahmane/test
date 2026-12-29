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
| 13 | L'associé | vendre une part : ce que vaut l'entreprise | à écrire |
| 14 | Le patron | diriger par trois chiffres, déléguer par objectifs | à écrire |
| 15 | La Bourse de Casablanca | entrer en Bourse : le prix, les actionnaires | à écrire |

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

**Questions au propriétaire** : 19. Mohammedia, Bouskoura, Dar Bouazza : les bonnes villes pour un premier franchisé ? 20. « Franchisé », « redevance », « droit d'entrée » : mots compris, ou à expliquer davantage ?
