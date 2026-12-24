# Noss-Noss — systèmes de gestion (24 décembre 2026)

Remplace la partie « service joué au doigt » de la fiche `../noss-noss.md`. Le joueur ne prépare plus rien : il décide, puis la journée tourne seule.
**Statut : document de conception. Les étapes 1 et 2 sont codées (lot 1 bis) ; pour elles, le code prime et la section « Lot 1 bis », à la fin, donne ses valeurs. Le reste n'est pas construit.** Chaque hypothèse est marquée **[H]**. Le dirham est une monnaie de jeu.

**Trois règles qui tiennent tout le reste**
1. **Une grande décision par journée** (place, gamme, matériel ou publicité). La commande, les prix, l'entretien et le remboursement sont libres.
2. **Un système neuf par étape, un automatisme à acheter par étape.** L'automatisme enlève une tâche : la complexité ne s'empile pas.
3. **Journée** = unité de jeu (4 créneaux, environ 1 minute décisions comprises). **Semaine de jeu** = 5 journées (échéances). **Jour** = jour réel, jamais utilisé par l'économie.

---

## 1. La vente automatique

Quatre créneaux par journée : Matin, Midi, Après-midi, Soir. Pour chaque créneau :

```
demande  = arrondi( P × Aff × A × Part × fPrix × fQ × M ) + habitués
capacité = min( débit machines × débit gamme , débit personnel )
ventes   = min( demande , capacité , stock disponible )
perdues  = demande − ventes   (cause notée : « file » ou « rupture »)
recette  = ventes × panier
```

| Terme | Définition | Valeurs |
|---|---|---|
| **P** passage | personnes devant le point de vente, par zone et créneau | table §12 |
| **Aff** clientèle | affinité zone × gamme | table §2 |
| **A** attractivité | part du passage qui s'arrête : site + marketing | coffre 0,10 · carriole 0,12 · local 0,25 · coffee shop 0,40 ; plafond 0,55 |
| **Part** | F / (F + somme des F concurrents de la zone), F = 2 + étoiles | départ : 2 étoiles, F = 4 |
| **fPrix** | max(0 ; 1 − e × (prix − prix accepté) / prix accepté), plafonné à 1,5 ; prix borné à 2 × le prix accepté | e selon la gamme |
| **fQ** | 1 + 0,2 × (Q − Q attendue), borné de 0,4 à 1,3 ; Q = machine + barista + grains | |
| **M** | météo ou événement, annoncé la veille | 0,7 à 1,4 |
| **Habitués** | clients acquis, insensibles à Part et à M | gain : % des servis (§2), plafond 30 % de la capacité, −10 % par journée d'absence ou de rupture |
| **Panier** | rue : prix de la boisson. Local : + 4 DH de viennoiserie pour 30 % des clients, + 10 % par niveau de mobilier | |

**Ce que le joueur voit** : son stand en blocs, des clients-cubes qui arrivent en file au rythme du passage (le rush du matin se voit), la caisse qui monte à chaque vente, quatre barres de stock qui descendent, une horloge à quatre créneaux, la jauge de la commune. Un client perdu repart en gris avec son motif (« trop de monde », « plus de lait »).
**Pourquoi on regarde** : des nombres qui montent, et deux suspenses courts : le stock tiendra-t-il jusqu'au soir, la jauge atteindra-t-elle 100.
**Durée** : 4 × 8 s = 32 s ; vitesse ×2 = 16 s ; **« Finir la journée »** donne le bilan tout de suite. Le résultat est calculé à l'ouverture : regarder ou finir donne le même chiffre. Seule intervention possible en cours : « réassort express » à l'épicier (+20 %), proposé par un bandeau non bloquant ; un réglage « express automatique oui/non » vaut pour les journées finies d'un tap.
**Bilan** en trois lignes : recette et marge · ventes perdues et leur cause · étoiles.

## 2. La gamme

| | Bon marché | Normal | Premium |
|---|---|---|---|
| Coût matière par boisson | 1,6 | 2,5 | 4,5 |
| Prix accepté | réf. zone × 0,75 | × 1 | × 1,6 |
| Élasticité e | 2,0 | 1,5 | 1,0 |
| Q attendue (exigence matériel) | 1 | 2 | 4 |
| Débit | × 1,2 | × 1 | × 0,8 |
| Fidélité (habitués gagnés) | 1 % des servis | 2 % | 3 % |

| Aff | Derb | École | Marché | Bureaux | Boulevard |
|---|---|---|---|---|---|
| Bon marché | 1,0 | 1,3 | 1,2 | 0,5 | 0,6 |
| Normal | 1,0 | 0,8 | 1,0 | 1,0 | 1,0 |
| Premium | 0,3 | 0,2 | 0,3 | 0,9 | 1,1 |

Aucune gamme ne domine : le bon marché gagne par le volume là où la capacité suit (école, marché), le premium par la marge là où la clientèle existe et seulement avec une machine de qualité 4 (avec la machine donnée, Q = 2 : fQ = 0,6). Changer de gamme est la grande décision du jour et coûte la moitié des habitués.

## 3. Stock et approvisionnement

| Article | Lot (épicier) | Coût par boisson (normal) | Particularité | Étape |
|---|---|---|---|---|
| Café | paquet 50 doses, 60 DH | 1,2 | | 1 |
| Lait | brique 10 doses, 8 DH | 0,8 | périme après 2 journées (3 avec glacière ou frigo) | 1 |
| Gobelets | lot de 100, 40 DH | 0,4 | | 1 |
| Sucre | boîte 200, 20 DH | 0,1 | | 1 |
| Viennoiseries | à l'unité, 2 DH | — | périment le soir ; panier + 4 DH | 3 |
| Café vert | sac | — | torréfaction propre | 6 |

Une boisson consomme une unité de chacun des quatre premiers. Stockage : coffre 120 boissons, carriole 200, local 600, coffee shop 2 000.

| | Épicier du coin | Grossiste | Importateur |
|---|---|---|---|
| Prix | × 1 | × 0,85 | × 0,75, grains Q + 0,5 |
| Délai | immédiat | le lendemain | 2 journées |
| Minimum | aucun (100 unités par article et par journée) | 300 DH | 2 000 DH |
| Fiabilité | 100 % | 90 % (rupture tirée à la graine, annoncée le matin) | 95 % |
| Crédit | carnet, 200 DH au plus | paiement à 5 journées si étoiles ≥ 3 | 10 journées sous contrat |
| Étape | 1 | 2 | 5 |

- **Achat en gros** : −5 % par doublement du minimum, jusqu'à −15 %, limité par le stockage et la péremption.
- **Contrat** (étape 5) : volume fixe par semaine à −20 %, payé même s'il n'est pas consommé.
- **Torréfaction propre** (étape 6) : 60 000 DH, café −40 %, Q + 1, fournit les franchisés.
- **Automatismes** : étape 1, bouton « Refaire le plein » (ventes de la veille + 10 %) · étape 2, le petit frère fait les courses (60 DH par journée) · étape 3, commande automatique au seuil · étape 4, le gérant choisit aussi le fournisseur · étape 5, le contrat supprime la commande.

## 4. Personnel (étape 3)

- **Embauche** : 3 candidats tirés à la graine, fixes pour la semaine ; nouvelle annonce 100 DH. Trois caractéristiques de 1 à 3 points :

| | 1 | 2 | 3 |
|---|---|---|---|
| **Rapidité** (débit par créneau) | 16 | 22 | 28 |
| **Soin** (qualité si barista) | 0 | + 0,5 | + 1 |
| **Sérieux** (absence par journée) | 8 % | 4 % | 1 % |

- **Salaire** : 60 + 10 × points, par journée (90 à 150), payé à l'échéance. Le joueur sert lui-même (débit 30) jusqu'à l'étape 3 incluse.
- **Moral** 0 à 100, départ 70 : −5 par journée avec plus de 20 % de ventes perdues en file, −30 si salaire impayé, +10 pour une prime de 100 DH. Sous 30 : démission avec préavis visible de 2 journées.
- **Formation** : 300 DH, une journée sans lui, +1 point, +10 de moral.
- **Absence** : annoncée avant l'ouverture ; ouvrir en sous-capacité ou payer un extra (80 DH).
- **Licenciement** : 5 journées de salaire.
- **Gérant** (étape 4) : 250 DH par journée. Il commande, planifie, entretient. Il paie 5 % plus cher qu'un joueur attentif : c'est le prix du confort.

## 5. Matériel

| Machine | Prix | Débit par créneau | Qualité | Usure par journée | Étape |
|---|---|---|---|---|---|
| Prêtée par Yassine | 0 | 20 | 2 | 7 points | 1 |
| Semi-pro | 900 | 32 | 3 | 3 points | 2 |
| Pro 2 groupes | 4 000 | 60 | 4 | 1,5 | 3 |
| Pro 3 groupes | 12 000 | 100 | 4 | 1,5 | 4 |
| Haut de gamme | 30 000 | 110 | 5 | 1 | 5 |

- **Usure** de 0 à 100 %, qui monte à chaque journée ouverte (tableau). Un ami l'explique à 40 % ; alerte au-dessus de 60 %. La panne est un événement, possible seulement au-dessus de 70 %.
- **Entretien** : 50 DH (le premier est offert), remet l'usure à 0.
- **Panne** : réparer (180 DH à l'étape 2 ; usure 20 %, service réduit de moitié une journée) ou bricoler (usure 60 %, service réduit de 30 % deux journées).
- **Mobilier** (3 niveaux : 1 500, 5 000, 15 000) : A + 0,02 et panier + 10 % par niveau.
- **Décor** (1 000, 4 000, 12 000) : relève le plafond d'étoiles de 0,5 par niveau. Plafonds : rue 3,5 · local 4 · coffee shop 4,5.

## 6. Marketing et réputation

| Action | Coût | Effet | Durée | Étape |
|---|---|---|---|---|
| Promo d'ouverture | prix −20 % | A + 0,04 | 2 journées, une fois par point de vente | 1 |
| Enseigne | 200 (rue), 1 500 (local) | A + 0,02 | permanent, une par site | 1 |
| Flyers | 80 | A + 0,02 | 3 journées | 2 |
| Carte de fidélité | 400, puis 1 boisson offerte sur 10 aux habitués | gain d'habitués × 1,5, habitués insensibles aux promos d'en face | permanent | 3 |
| Réseaux sociaux | 150 par publication | A + 0,01 cumulable jusqu'à 0,05, moitié si étoiles < 3 | −0,005 par journée | 4 |
| Influenceur local | 2 000 | A + 0,08 puis + 0,02 ; étoiles −0,3 si étoiles < 3,5 | 3 puis 5 journées | 5 |

**Rendement décroissant** : parmi les actions temporaires en cours, la deuxième compte pour moitié, la troisième pour un quart ; la même action relancée dans les 5 journées vaut × 0,6.
**Étoiles** (0 à 5, pas de 0,1) : + 0,1 par journée avec moins de 10 % de ventes perdues et fQ ≥ 1 · − 0,3 par journée avec 15 % de ventes perdues en rupture · − 0,2 pour 25 % perdues en file · − 0,2 par panne ou renvoi. Trois journées parfaites pour regagner une rupture.

## 7. Coûts fixes et échéances

| Par semaine de jeu | Rue | Petit local | Coffee shop | Extension |
|---|---|---|---|---|
| Loyer | — | 1 000 | 3 500 | 3 500 par café |
| Électricité, eau | essence 20 par journée (coffre) | 150 | 500 | 500 par café |
| Salaires | — | par employé | + gérant | idem |
| Taxe de terrasse | — | — | — | 400 par 2 semaines |
| Autorisation de rue | 250 à 500 | — | — | — |

Échéance unique en fin de semaine, avec un compte à rebours permanent (« Dans 2 journées : 1 750 DH »). Ordre de paiement : salaires, loyer, fournisseur, banque.
**Si la caisse ne suffit pas** : la daret avance si elle est ouverte ; sinon retard. Salaire impayé : moral −30. Loyer : un retard toléré (+10 %), deuxième retard de suite = retour à la rue avec son matériel. Banque : deux impayés = saisie de la machine en garantie. La caisse ne passe jamais sous zéro.

## 8. Finance

| Source | Étape | Montant | Coût | Condition | En cas de défaut |
|---|---|---|---|---|---|
| **Prêt familial** | 1 | 1 500 | 0 % | — | ni frais, ni échéance, ni relance : « Tu me rends quand tu peux » |
| **Daret** (non construite, absente du lot) | 2 | pot = 10 × la mise ; mise 100, 300, 1 000 par journée selon l'étape, 10 tours | 0 % | tour tiré à la graine et affiché ; tour avancé une fois si étoiles ≥ 3 | exclu 20 journées, −0,5 étoile |
| **Prêt bancaire** | 4 | jusqu'à 10 × le bénéfice net moyen des 5 dernières journées | 12 % au total, 4 échéances hebdomadaires | refus affiché en liste : bénéfice ≤ 0, étoiles < 2,5, impayé récent, prêt en cours | saisie de la machine en garantie, banque fermée 20 journées |
| **Business angel** | 5 | V ÷ 4 contre 20 % | 20 % du bénéfice à chaque échéance | une seule levée par étape | objectif « recette + 30 % en 10 journées » : raté = + 5 % pour lui ; réussi = fournisseurs − 5 % |
| **Institutionnel** | 6 | 0,43 × V contre 30 % | 30 % du bénéfice | 3,5 étoiles | objectifs « N ouvertures en 15 journées » et « marge ≥ 15 % » : + 5 % au premier raté, + 10 % au second |

- **Valorisation** : V = 40 × bénéfice net moyen par journée (5 dernières) + 0,5 × valeur du matériel − dettes. La caisse n'y entre pas. Exemple en fin d'étape 4 : 40 × 2 500 + 12 500 = 112 500 ; l'angel apporte 28 000, soit presque le deuxième café (35 000), que le joueur seul mettrait 14 journées à réunir.
- **Perte de contrôle** : sous 50 % du capital, le conseil prend la grande décision (prix, fermeture d'un café déficitaire). Sous 34 %, le joueur est remplacé : il touche sa part de V et rouvre un café avec ce capital. Rachat de parts à 1,3 × leur valeur.
- **Faillite** : plus de stock, plus de caisse, plus de crédit. Dépôt de bilan : retour au format précédent avec la machine de base et un dépannage familial de 500 DH ; étoiles divisées par deux, banque fermée 20 journées. La famille fournit toujours de quoi servir 20 boissons, remboursées sur la recette : aucun état n'est bloqué.

## 9. Concurrence

| | Café du quartier | Franchise locale | Chaîne internationale |
|---|---|---|---|
| Force F | 3 | 5 | 7 |
| Prix | réf. −10 % | réf. +10 % | réf. +60 %, clientèle premium seulement |
| Zones | Derb, Marché | Bureaux, Boulevard | Boulevard, puis Bureaux (étape 5) |
| Comportement | baisse de 10 % pendant une semaine si ta part dépasse 60 % | promo une semaine sur trois (F × 1,3) ; ouvre en face si tu es rentable 10 journées (travaux visibles 3 journées avant) ; débauche ton meilleur employé si son moral < 50 | jamais de guerre des prix ; F + 2 la semaine d'ouverture ; débauche le gérant sous-payé |

- **Guerre des prix** : 3 journées sous 80 % du prix accepté face à un concurrent, et il s'aligne : prix de référence de la zone −15 % pendant 10 journées, pour tout le monde.
- **Ripostes** : prix, promo, carte de fidélité, qualité, prime ou hausse de salaire, changement de zone.
- **Part de marché** : un camembert par zone sur la carte, avant de choisir.
- Les concurrents suivent un cycle hebdomadaire à graine : pas d'intelligence à coder.

## 10. La commune dans la rue (remplacée)

**Section remplacée** par la section 3 bis de la fiche : la jauge, l'amende et l'autorisation payante n'existent pas. Dans le jeu, la tournée dure 5 journées : avertissement 1, avertissement 2, puis saisie au 3e. On perd le stock et le matériel, on garde la caisse, la dette et les habitués, et on repart dans la rue.

## 11. Les étapes

| # | Étape | Ce qui se débloque | Objectif | Journées | Automatisme à acheter |
|---|---|---|---|---|---|
| 1 | Les débuts | commande, thermos, remboursement, compte des clients, prix (table « Lot 1 bis ») | prêt remboursé et 1 000 DH en caisse | 4 à 8 | — |
| 2 | La rue | enseigne, publicité, changement de place et commune, Hajj Larbi, Si Brahim, semi-pro et gammes | caution de 8 500 DH | 6 à 13 | — |
| 3 | Petit local | loyer et échéances, 1 employé, viennoiseries, fidélité, café du quartier actif | 8 000 DH et 3 étoiles | 6 à 7 | commande automatique au seuil |
| 4 | Coffee shop | 3 employés, formation, mobilier, décor, réseaux sociaux, banque, franchise en face | 15 000 DH et 3,5 étoiles | 6 | gérant |
| 5 | Extension | terrasse, 2e café, angel, importateur, contrat, influenceur, chaîne | 2 cafés rentables, V ≥ 300 000 | 7 | un gérant par café |
| 6 | Franchise | franchisés (redevance 8 % de leur recette), torréfaction, institutionnel | 6 points de vente, V ≥ 800 000 | 8 | directeur de réseau (applique une politique de prix et de stock) |
| 7 | Autres villes | une carte et une règle par ville | 3 villes, V ≥ 2,5 M | 8 | directeur par ville |
| 8 | Le groupe (optionnel) | rachat d'un concurrent, revente et nouveau départ avec bonus | ouvert | — | — |

Total visé : environ 47 journées, soit une heure de jeu. **[H]** La durée de vie vient ensuite du nouveau départ (autre gamme, autre quartier, autre ville) et des aléas : à confirmer au test.

## 12. Équilibrage de départ

**Zones** (P par créneau)

| Zone | Matin | Midi | Après-midi | Soir | Prix de réf. | Concurrents (F) | Risque par créneau |
|---|---|---|---|---|---|---|---|
| Derb | 280 | 160 | 200 | 300 | 8 | café du quartier (3) | 3 |
| École | 300 | 220 | 280 | 60 | 6 | aucun | 5 |
| Marché | 260 | 340 | 240 | 140 | 7 | café du quartier (3) | 6 |
| Bureaux | 420 | 320 | 200 | 80 | 11 | franchise (5) | 8 |
| Boulevard | 320 | 320 | 360 | 400 | 13 | franchise et chaîne (12) | 11 |

**Départ** : prêt de 1 500 DH, moins le premier stock (212 DH) et la carriole s'il y a lieu ; machine prêtée, 2 étoiles. Coffre : gratuit, essence 20 DH par journée, partir ne coûte pas la matinée. Carriole : 200 DH, attire plus de passants, habitués doublés ; partir coûte le créneau du matin, sauf la première fois.

**Cibles par étape**

| Étape | Recette par journée | Net par journée | Rapport de recette |
|---|---|---|---|
| 1 | 420 | 270 | — |
| 2 | 850 | 500 | × 2 |
| 3 | 2 100 | 1 200 | × 2,5 |
| 4 | 6 000 | 2 500 | × 2,9 |
| 5 | 18 000 | 7 000 | × 3 |
| 6 | 60 000 | 22 000 | × 3,3 |
| 7 | 200 000 | 70 000 | × 3,3 |

**Écart signalé** : la consigne demande × 3 à × 4 partout. Mes calculs donnent × 2 entre les étapes 1 et 2 (même stand, même trottoir) et × 2,5 à l'entrée du local. Forcer × 3 dans la rue demanderait 150 clients par journée sur une carriole : peu crédible. Je propose de garder × 3 à partir de l'étape 4.

**Vérification de l'étape 1** (calcul fait avant le code ; coffre, Derb, normal à 8 DH, aucun aléa)
- Part = 4 / (4 + 3) = 0,571. Aff = 1, fPrix = 1, fQ = 1, M = 1.
- Demande : 280 × 0,10 × 0,571 = 16 · 160 → 9 · 200 → 11 · 300 → 17. Total 53, tous sous la capacité de 20.
- Par journée : recette 53 × 8 = 424 ; matière 53 × 2,5 = 132,5 ; essence 20 ; **net 271,5**.
- Achats réels par lots, sur 5 journées (265 boissons) : café 6 paquets 360 + lait 27 briques 216 + gobelets 3 lots 120 + sucre 2 boîtes 40 = 736.
- Caisse après 5 journées : 1 500 + 2 120 − 736 − 100 = 2 784. Prêt remboursé : **1 284 ≥ 1 000. Franchi en 5 journées.**
- Après 4 journées : 1 500 + 1 696 − 636 − 80 = 2 480, soit 980 après remboursement : il manque 20 DH. Un joueur qui achète au plus juste peut passer en 4.
- Avec l'enseigne achetée à la journée 2 (A = 0,12, 64 clients, net 332) : 271,5 + 4 × 332 − 200 = 1 400 de profit en 5 journées, franchi aussi ; l'enseigne est rentabilisée en 3,3 journées.
- Durée : 5 journées, environ 5 à 6 minutes.

**Contrôles rapides** : étape 2, carriole aux Bureaux avec semi-pro, enseigne, flyers et autorisation : 75 clients, recette 825, net 517 ; 3 000 de caution plus 900 de machine en 6 à 7 journées. Étape 3, local aux Bureaux : environ 158 clients, panier 13,4, net 1 250 après 350 de fixes ; 8 000 en 6,5 journées. **[H]** Au-delà, non vérifié.

## 13. Une session de 2 minutes

**Étape 1** (2 journées) : reprise sur l'écran du matin → « Refaire le plein » → prix + 1 ou − 1 → acheter l'enseigne → Ouvrir → regarder 32 s → bilan → « Rembourser 300 » → journée suivante, finie d'un tap.
**Étape 3** (2 journées) : bandeau « Échéance dans 2 journées : 1 750 DH » → le stock est déjà commandé → carte du matin : « Hamza est absent », extra ou sous-capacité → lancer la carte de fidélité → Ouvrir → bilan → lendemain : entretien de la machine, Ouvrir, échéance payée.
**Étape 6** (3 journées) : vue du réseau, 6 tuiles avec feu vert, orange ou rouge → une alerte (café rouge : changer de gérant, baisser le prix ou fermer) → un investissement (ouvrir un franchisé) → jauge de l'objectif investisseur → Ouvrir : tout le réseau tourne en 10 s → bilan consolidé.

## 14. Stratégies dégénérées cherchées, et leur fermeture

| Stratégie | Fermeture |
|---|---|
| Rembourser le prêt dès la première minute | l'objectif exige aussi 1 000 DH en caisse |
| Prix délirant sans concurrent (École) | fPrix tombe à zéro, prix borné à 2 × le prix accepté |
| Casser les prix | guerre des prix, capacité qui sature, file qui coûte des étoiles |
| Fermer le créneau de tournée | recette du créneau perdue, jauge seulement figée |
| Tourner entre zones pour vider les jauges | −4 par journée seulement, compteur de renvois global, habitués perdus |
| Chercher la saisie pour arriver au local | amende, matériel perdu, étoiles ; louer avant est récompensé |
| Recharger la partie pour un meilleur tirage | un flux de hasard par sujet et par journée : même journée, même tirage |
| Empiler les pubs | une seule à la fois, et c'est la grande décision du jour |
| Licencier et réembaucher pour retirer des candidats | candidats fixes par semaine, annonce payante, indemnité |
| Stocker en gros sans limite | stockage, péremption, minimums |
| Lever des fonds puis gonfler V | la caisse n'entre pas dans V, une levée par étape |
| Emprunter puis faire faillite | les dettes familiales et la daret survivent, banque fermée, étoiles divisées |
| Finir les journées sans rien décider | ruptures, étoiles en chute ; un automatisme coûte toujours un peu plus qu'un joueur attentif |
| Rester dans la rue pour toujours | autorisé, mais plafond de débit et de 3,5 étoiles, pas de Boulevard |

## 15. Coupes et lots

**À couper en premier, dans l'ordre** : 1. l'étape 8 · 2. la torréfaction propre · 3. l'investisseur institutionnel (garder l'angel) · 4. le débauchage · 5. mobilier et décor fusionnés en une piste · 6. la formation · 7. le troisième fournisseur · 8. le sucre comme article séparé.
**À ne pas couper** : la grande décision du jour, la gamme, la carte des zones, la commune, les échéances.

| Lot | Contenu | Question tranchée |
|---|---|---|
| 1 | étapes 1 et 2 : vente automatique, gammes, quatre quartiers, stock, deux fournisseurs, commune, prêt, robot | regarder sa journée tourner est-il plaisant ? |
| 2 | étapes 3 et 4 : local, échéances, personnel, machines, fidélité, deux concurrents, banque, gérant | la profondeur tient-elle avec une grande décision par jour ? |
| 3 | étapes 5 et 6 : multi-cafés, angel, contrat, chaîne, franchise | le jeu à plusieurs cafés reste-t-il lisible ? |
| 4 | étape 7 et suite : villes, institutionnel, torréfaction | est-ce que ça dure ? |

## Lot 1 bis : les valeurs du code (étapes 1 et 2)
Ces valeurs priment sur les chiffres ci-dessus.

**Déblocages**, un à la fois, au jour indiqué au plus tard (plus tôt si l'étape 2 est atteinte avant le jour 6).

| Jour | 2 | 4 | 5 | 7 | 8 | 9 | 10 | 11 | 12 | 13 |
|---|---|---|---|---|---|---|---|---|---|---|
| Ouvre | commande | thermos | remboursement | compte des clients | prix | enseigne, parasol, publicité, événements | place, quartiers, commune | Hajj Larbi | Si Brahim | semi-pro et gammes |

**Matériel** : enseigne 200 DH, thermos 150, parasol 250, semi-pro 900.

**Publicité** : une seule à la fois ; c'est la grande décision du jour ; la première est offerte.

| Publicité | Coût | Durée | Effet |
|---|---|---|---|
| Prospectus | 60 DH | 3 jours | 30 % de passants en plus s'arrêtent |
| Dégustation | 90 DH | 3 jours | +0,35 étoile par jour |
| Carte de fidélité | 80 DH | 5 jours | 3 fois plus d'habitués gagnés |

**Hajj Larbi** (concurrent simulé) : il bouge tous les 3 à 5 jours, l'annonce la veille, et cela dure 2 journées. La première fois, on ne perd personne et la riposte est offerte.

| Son coup | Clients pris sans riposte | M'aligner (mes cafés −1 DH) | Soigner la qualité (40 DH par jour, +0,1 étoile) | Fidéliser (30 DH par jour) |
|---|---|---|---|---|
| Baisse de prix | 35 % | 3,5 % | 28 % | 24,5 % |
| Machine neuve | 30 % | 24 % | 3 % | 24 % |
| Deuxième café offert | 35 % | 28 % | 28 % | 3,5 % |

Les trois colonnes de droite donnent les clients encore perdus après la riposte.

**Si Brahim** : tout coûte 20 % de moins que chez Mouad, livré le lendemain. La première commande arrive tout de suite. Une commande passée en pleine journée (chez Mouad) coûte 20 % de plus.

**Gammes** (Petit prix, Classique, Premium) : prix accepté × 0,9 / 1 / 1,4 ; élasticité 2 / 1,5 / 1 ; qualité attendue 1 / 2 / 4 ; débit × 1,2 / 1 / 0,86.

**Quartiers**

| Quartier | Passage | Prix accepté | Goût (Petit prix / Classique / Premium) |
|---|---|---|---|
| Maârif | × 1 | × 1 | 1 / 1 / 1 |
| Derb Ghallef | × 1,4 | × 1 | 1 / 1 / 1 |
| Californie | × 0,9 | × 1,35 | 0,85 / 1 / 1,3 |
| Ville Verte | × 0,8 | × 1,2 | 0,85 / 1 / 1,3 |

**Types d'emplacement**

| Type | Passage matin / midi / après-midi / soir | Prix de réf. | Concurrent | Tournées | Goût (Petit prix / Classique / Premium) |
|---|---|---|---|---|---|
| Bord de route | 300 / 200 / 240 / 260 | 8 | aucun | rares | 0,9 / 1 / 0,74 |
| Station-service | 340 / 260 / 260 / 300 | 9 | aucun | rares | 0,8 / 1 / 0,9 |
| Sortie de ville | 420 / 180 / 200 / 380 | 9 | aucun | parfois | 0,9 / 1 / 0,8 |
| Rue dense | 280 / 200 / 240 / 300 | 8 | café voisin | parfois | 0,5 / 1 / 0,6 |
| Bureaux | 420 / 320 / 200 / 80 | 10 | franchise | souvent | 0,5 / 1 / 1,2 |
| Usine | 460 / 260 / 120 / 240 | 7 | aucun | parfois | 1,3 / 0,9 / 0,5 |
| École | 300 / 220 / 280 / 60 | 7 | aucun | parfois | 1,3 / 0,9 / 0,8 |
| Marché | 260 / 340 / 240 / 140 | 7 | café voisin | souvent | 1,2 / 1 / 0,6 |

**Petits buts de l'étape 2** : un à la fois, remplacé s'il n'est pas atteint en 3 journées. Encaisser un montant en un jour · un jour sans manquer de stock · servir un nombre de clients · avoir 3 habitués de plus · vendre le café 1 DH plus cher en gardant 85 % des clients · essayer une publicité · gagner un montant en un jour · commander chez Si Brahim.

**Changement de gamme** : le café en stock est réévalué depuis la gamme du matin.
