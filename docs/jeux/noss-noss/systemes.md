# Noss-Noss — les systèmes codés (état au commit cb9f3c4)

Valeurs lues dans `games/noss-noss/index.html`. Le code prime. Ce qui n'est pas dans le code est en section 19, « Abandonné ».
Listes « a / b / c » par local : Soumaya (Derb Ghallef) / Pelvoux (Maârif) / Californie.

## 1. La vente (rue) — `CFG`
- 4 créneaux par journée, 15 pas par créneau ; 32 s regardées, ou « Finir ».
- Demande d'un créneau : passage × goût × attirance × part face au concurrent × effet du prix × effet de la qualité × hasard (0,92 à 1,08), plus les habitués.
- Attirance : voiture 0,053, carriole 0,12 ; enseigne +0,015, parasol +0,008 ; ±18 % par étoile au-dessus ou au-dessous de 2.
- Part : (2 + étoiles) / (2 + étoiles + concurrent) ; concurrent : café 3, franchise 5.
- Prix : 1 − élasticité × écart au prix accepté, borné de 0 à 1,5 ; prix maximal 2 × le prix accepté.
- Qualité : 1 + 0,2 × (qualité machine − qualité attendue), borné de 0,4 à 1,3.
- Commande en pleine journée : × 1,2, livrée au créneau suivant.

## 2. Produits et gammes

| Produit | Part des ventes | Coefficient de prix |
|---|---|---|
| Café noir | 0,50 | 1 |
| Noss-noss | 0,28 | 1,05 |
| Thé | 0,14 | 0,9 |
| 4e produit selon la gamme (louiza, crème, cappu) | 0,08 | 0,9 / 1,2 / 1,4 |
| Sandwich (après la bouilloire) | 0,12 | 1 |

- Café noir : jamais sous 7 DH de prix accepté.

| Gamme | Prix | Élasticité | Qualité attendue | Débit | Habitués |
|---|---|---|---|---|---|
| Petit prix | × 0,9 | 2 | 1 | × 1,2 | 1 % |
| Classique | × 1 | 1,5 | 2 | × 1 | 2 % |
| Premium | × 1,4 | 1 | 4 | × 0,86 | 3 % |

- Les gammes s'ouvrent avec la machine semi-pro.

## 3. Stock
- Lots : café 50 doses à 30 / 60 / 150 DH selon la gamme ; lait 10 à 8 ; gobelets 100 à 40 ; sucre 200 à 20 ; pain 5 à 35.
- Premier stock : 100 cafés, 40 laits, 100 gobelets, 200 sucres.
- Lait : 2 journées (+1 avec le thermos) ; aucune perte avant le jour 3.
- Capacité : voiture 120, carriole 200, local 400 ; le double pour le sucre.
- Trois tailles de commande autour de la prévision (pas de 20 tasses, minimum 40, marge × 1,2).
- **Fournisseurs** : Mouad (tout de suite) ; Si Brahim (× 0,8, livré le lendemain).

## 4. Matériel (rue)

| Objet | Prix | Effet |
|---|---|---|
| Machine prêtée | 0 | 20 tasses par créneau, qualité 2, usure 7 par jour |
| Machine semi-pro | 900 | 32 par créneau, qualité 3, usure 3 |
| Thermos | 150 | débit × 1,2 |
| Enseigne | 200 | attirance |
| Parasol | 250 | attirance ; +10 % un jour de pluie |

- Entretien : 50 DH, le premier offert. Alerte au-dessus de 60 % d'usure ; usure expliquée à 40 %.

## 5. Publicité, étoiles, habitués
- Une publicité à la fois ; la première est offerte.

| Publicité | Coût | Durée | Effet |
|---|---|---|---|
| Prospectus | 60 | 3 j | +30 % de passants s'arrêtent |
| Dégustation | 90 | 3 j | +0,35 étoile par jour |
| Fidélité | 80 | 5 j | habitués gagnés × 3 (rue) |

- **Étoiles** : départ 2, maximum 3,5. +0,1 si moins de 10 % de clients perdus ; −0,3 si 15 % en rupture ; −0,2 si 25 % dans la file. La première perte est pardonnée.
- **Habitués** : plafond 30 % de la capacité de la machine (30 au local) ; −10 % par jour là où l'on n'est pas.

## 6. Quartiers et emplacements

| Quartier | Passage | Prix payé | Particularité |
|---|---|---|---|
| Maârif | × 1,09 | × 1 | — |
| Derb Ghallef | × 1,4 | × 0,9 | usine réduite (0,68) |
| Californie | × 0,66 | × 1,33 | goût premium 1,3 |
| Ville Verte | × 0,96 | × 1,01 | université et usine 1,45 |
| CFC | × 0,8 | × 1,55 | règle stricte, soir presque vide |

| Type | Véhicule | Passants matin / midi / après-midi / soir | Prix réf. | Concurrent | Tournées |
|---|---|---|---|---|---|
| Bord de route | voiture | 300 / 200 / 240 / 260 | 8 | — | rares |
| Station-service | voiture | 340 / 260 / 260 / 300 | 9 | — | rares |
| Sortie de ville | voiture | 420 / 180 / 200 / 380 | 9 | — | parfois |
| Rue dense | carriole | 280 / 200 / 240 / 300 | 8 | café | parfois |
| Bureaux | carriole | 420 / 320 / 200 / 80 | 10 | franchise | souvent |
| Usine | carriole | 460 / 260 / 120 / 240 | 7 | — | parfois |
| École | les deux | 300 / 220 / 280 / 60 | 7 | — | parfois |
| Marché | carriole | 260 / 340 / 240 / 140 | 7 | café | souvent |

- Voiture : gratuite, essence 20 DH par jour. Carriole : 200 DH, habitués × 2, changer de place coûte le matin (sauf la première fois).

## 7. Hajj Larbi (concurrent de la rue)
- Un coup tous les 3 à 5 jours, 2 journées ; le premier ne coûte rien.

| Son coup | Clients pris | M'aligner (−1 DH) | Qualité (40 DH/j, +0,1 étoile) | Fidéliser (30 DH/j) |
|---|---|---|---|---|
| Prix | 35 % | × 0,1 | × 0,8 | × 0,7 |
| Machine neuve | 30 % | × 0,8 | × 0,1 | × 0,8 |
| Offre | 35 % | × 0,8 | × 0,8 | × 0,1 |

- « × » : part de la perte qui reste.

## 8. La commune
- Tournée : 5 journées ; au moins 4 jours calmes, forcée après 14 ; chance 0,07 / 0,12 / 0,18 (rares, parfois, souvent).
- Saisie au 3e avertissement : stock, matériel et usure perdus ; caisse, dettes et habitués gardés.
- CFC : chance 1/3 par journée d'être chassé.

## 9. Événements de la rue
- 11 événements tirés au sort (C3, A6, M7, C6, L5, H6, A1, M1, H9, C4, H11), plus la tournée annoncée et l'avertissement.
- Après la leçon de l'enseigne. Jamais deux mauvais de suite. A1, H9, H11 : la première fois, annoncés la veille et sans coût.

## 10. L'argent des proches et la bouilloire
- **Sans frais, sans intérêt, sans date.** Demandes à partir du jour 5.

| Prêts en attente | Prête | Part du manque | Plafond |
|---|---|---|---|
| 0 | le premier libre : Khalti Fatima, Rachid, Mouad | tout | 1 500 |
| 1 | | la moitié | 750 |
| 2 | | le tiers | 200 |
| 3 | personne (Nabil refuse) | — | — |

- Jours 1 à 4 : un dépannage en stock, offert une fois.
- Dernière issue : vendre la machine à Yassine (600 DH ; semi-pro 450), bouilloire 100 DH, carte thé 7 DH et sandwich 12 DH. Machine à racheter : 1 100 DH. À zéro, Mouad avance 20 thés.

## 11. Étapes et déblocages
- Étape 1 : prêt rendu et 1 000 DH en caisse. Étape 2 : 7 400 DH et tout débloqué. Étape 3 : le local.

| Jour (au plus tard) | 2 | 4 | 5 | 7 | 8 | 9 | 10 | 11 | 12 | 13 |
|---|---|---|---|---|---|---|---|---|---|---|
| Ouvre | commande | thermos | remboursement | compte des clients | prix | enseigne | place | Hajj Larbi | Si Brahim | semi-pro |

- Petits buts à l'étape 2 : un à la fois, remplacé après 3 journées.

## 12. Le local — `SHOPS`, `SHOP`

| | Soumaya | Pelvoux | Californie |
|---|---|---|---|
| Loyer par mois (caution : un mois) | 4 200 | 5 600 | 7 100 |
| Électricité, eau | 1 120 | 1 400 | 2 140 |
| Surface | 30 m² | 40 m² | 35 m² |
| Élasticité | 2,4 | 1,4 | 0,8 |

- Mois de 28 jours ; la tirelire prend chaque soir un jour de charges ; caisse gardée : 100 DH.
- Manque : alerte au jour 21 ; une semaine de délai ; la caution paie ; sans caution, retour à la rue.
- Débit : 32 tasses par créneau ; grande machine 60 (8 000 DH).
- Tables 900 DH (prêtées du jour 4 au jour 7, clients × 1,2) ; enseigne 1 500 ; frigo 1 500 (+2 DH/j ; jus 12, eau 5).

## 13. La semaine (histoire 3) — `WK`, `RECIPES`
- 7 jours au local, puis un tour = une semaine, jusqu'à la semaine 14.
- But : 4 semaines de loyer payées de suite (3 après une aide).
- Msemen : coût 2, prix 6. Meskouta : 2,5 et 8. Apprendre : essai 40 DH (chance 0,4, sûr au 3e) ou Lalla Zineb 400 DH.
- Un choix par semaine : match 300, panneau 750, frigo 1 500, vitrine 800, bidons 200, isolation 1 800, extra 350, groupe de 90 tasses, table de 50.

## 14. Le mois de Ramadan (histoire 4) — `RAM`
- Préparation, une soirée d'essai payée, 4 semaines, lendemain de l'Aïd. Rien de jour.
- Horaires : minuit, 2 h, aube. Aube : service × 0,85 après 2 semaines.
- Réserve : 0, 1, 2 ou 4 semaines de charges.
- Carte : harira (coût 3, prix 7), chebakia (1,5 et 6). Quantité 5 / 11 / 15 (`qty`).
- Théière : coût 6, prix 20. Gâteaux de l'Aïd : 4 et 10, 50 ou 120, les restes perdus.
- Rouvrir matin ou soir : 40 DH. Une semaine creuse annoncée laisse 85 % des charges.

## 15. Travailler à deux (histoire 5) — `EMP`

| | Imane | Hamza | Si Driss |
|---|---|---|---|
| Salaire par semaine | 800 | 650 | 1 000 |
| Clients servis en plus | +27 % | +65 % | +24 % |
| Particularité | +4 % la 1re semaine, apprend +9 %/semaine (4) | retards | habitués, en salle |

- 10 semaines ; but : 4 semaines de suite ; première semaine d'un candidat à moitié prix.
- Choix : place, heures, caisse (S2), idée (S3), maladie (S4, clé 200 DH/jour), offre de Hajj Larbi (S5).
- Moral de départ 4 ; à 2 ou moins, 7 % de clients perdus. Augmentation de base : 100.

## 16. La chaîne en face (histoire 6) — `CHN`
- Moon Coffee ; 8 semaines, promotion 4 ; but : garder 80 % des clients.
- Réponses : prix (−2 DH sur le noss-noss), qualité (340 / 260 / 300 DH par semaine), fidélité (carte), avec un réglage à 3 crans.
- Effort : matin 120, midi 100, soir 110 DH.
- S3 : répondre à l'offre faite à l'employé (prime 300). Hausse du grain de 15 % (absorber, +1 DH, autre fournisseur). S7 : il copie. S8 : l'ardoise.

## 17. Ta part à toi (histoire 7) — `PRT`
- 8 semaines ; but : 6 semaines payées.
- Trois parts : 40 / 65 / 90 % du reste moyen, arrondies à 100, planchers 500 / 1 000 / 1 500 ; le but est celle du milieu.
- Le café doit garder 20 % du reste moyen la semaine même.
- Temps : comptoir (+4 %), former (−5 %), repos. Sans repos : −15 % après 3 semaines pleines.
- Augmentation demandée : 100 DH. Prêt de Khalti Fatima : rendre ou garder, sans frais.

## 18. Le crédit de la banque (histoire 8) — `BNK`
- Salle : 40 000 DH. 10 semaines, but affiché : 8 échéances de suite.

| Offre | Échéance par semaine | Nombre | Total rendu | Coût |
|---|---|---|---|---|
| Petit crédit | 1 200 | 40 | 48 000 | 8 000 |
| Gros crédit | 5 800 | 8 | 46 400 | 6 400 |
| Attendre | — | — | — | 0 ; 2 500 mis de côté par semaine (+1 000 au choix), salle au plus tôt en semaine 7 |

- À la signature, la caisse au-delà du fonds gardé est mise de côté, puis rendue à la fin.
- Alerte : moins de 2 semaines de charges. Semaine 5 : machine (réparer 900, remplacer 3 200, attendre). Semaine 7 : rallonge (× 1,6 en durée, 5 % du reste).
- Échéance manquée : Khalti Fatima selon l'échelle ; le reste à la fin, avec 5 % en plus.
- **Décidé après la revue, pas dans le code** : aucun frais de retard ; but « toutes les échéances à l'heure » ; la salle coûte apport + prêt.

## 19. Abandonné (absent du code)
Anciennes propositions de ce fichier. Certaines peuvent revenir dans les histoires 9 à 15.
- Service joué au doigt ; « une grande décision par journée » comme règle générale au local.
- Daret ; prêt bancaire à 12 % sur 4 échéances ; business angel ; institutionnel ; valorisation.
- Grossiste à 300 DH, importateur, contrat, torréfaction, crédit fournisseur.
- Candidats tirés à la graine (rapidité, soin, sérieux) ; formation payante ; licenciement.
- Machines pro 4 000 / 12 000 / 30 000 ; mobilier et décor à niveaux.
- Réseaux sociaux ; influenceur.
- Autorisation de rue, jauge de la commune, amende.
- Étapes 4 à 8 (coffee shop, extension, franchise, autres villes, groupe).
- Guerre des prix automatique, débauchage par la franchise (seule reste l'offre de Hajj Larbi à l'employé).
- Faillite avec dépôt de bilan.

## 20. À venir
Deuxième café, marque, centrale, franchise, associé, patron, Bourse : `histoires.md`. Aucune constante à ce jour dans le code.
