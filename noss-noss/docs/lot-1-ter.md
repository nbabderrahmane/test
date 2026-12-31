# Noss-Noss — cahier du lot 1 ter

**État : cahier écrit, rien n'est codé.** À lancer seulement quand les corrections de la revue du lot 1 bis sont vertes.
Source des règles : `parcours.md`, sections 2 bis et 3. Ce cahier dit ce qu'on construit et comment on le vérifie ; il ne redit pas les règles.

## But du lot
Finir les étapes 1 et 2 avant tout essai avec des débutants. Question du test : **calcule-t-on une marge sans aide, et sait-on à qui on doit de l'argent ?**

## Ce qu'on construit, dans cet ordre

### A. Le crédit des proches (remplace `rescue`)
1. **L'échelle** : le premier prêteur libre répond ; il donne ce qui manque, plafonné à 1 500, 750 ou 200 DH selon le nombre de personnes pas encore remboursées (0, 1, 2) ; à 3, refus. Un seul prêt en cours par personne.
2. **Les prêteurs**, dans l'ordre : Khalti Fatima, Rachid (cousin), Mouad (épicier). Nabil refuse. Noms à confirmer par le propriétaire.
3. **Le bouton « Demander à un proche »** : visible à partir du jour 5, seulement s'il manque de l'argent pour la commande ou l'achat en cours. La feuille montre qui répond, combien, et pourquoi, avant de valider. On peut renoncer.
4. **L'annonce** au jour 5 par Yassine, au premier remboursement. Jours 1 à 4 : un dépannage offert, une fois, sans dette.
5. **L'écran « Mes dettes »** (dans la feuille « Rembourser ») : une ligne par personne, « payé » ou « encore X DH », et « le prochain te donnerait Y DH au plus ». On choisit qui on rembourse et combien.
6. **La confiance remonte** d'un cran le lendemain d'un remboursement complet d'une personne.
7. **Rien ne coûte, rien ne presse** : aucun intérêt, aucune date, aucune relance, aucun événement qui réclame.

### B. L'issue Yassine et la bouilloire
1. **Condition** : trois personnes attendent et la caisse ne paie pas la plus petite commande.
2. **Choix proposés**, jamais imposés : revendre la semi-pro à moitié prix si on l'a ; appeler Yassine (vente de sa machine : +600 DH, 600 dus à Yassine sans date) ; arrêter (confirmation, bilan du chemin, nouvelle partie).
3. **La bouilloire** (100 DH) : carte de deux produits, thé à 7 DH (coût 0,60) et sandwich à 12 DH (coût 7). Place, véhicule et habitués gardés. Le bilan montre la marge par produit.
4. **Remonter** : machine d'occasion à 600 DH ; le café revient aussitôt, les sandwichs peuvent rester à la carte.
5. **Filet** : à 0 DH, Mouad avance de quoi faire 20 thés, repris sur la recette du soir. Ce n'est pas un prêt de l'échelle.
6. **Ton** : ni honte ni écran rouge. Yassine : « J'ai commencé plus bas que ça. Mets l'eau à chauffer. »

### C. La marge par produit, complète
1. Feuille « Prix » (jour 8) : pour chaque produit vendu, trois nombres alignés — coûte, vendu, gagné — et une ligne « gagné aujourd'hui avec ce produit ».
2. Bilan du soir : une ligne par produit vendu, puis **la marge du jour** = somme des lignes. Elle doit tomber juste avec « Encaissé − coût de ce qui a été vendu ».
3. Avant le jour 8, rien de tout cela n'apparaît : on reste en caisse (dépensé, encaissé).

### D. Le carnet de Yassine
Une feuille, ouverte depuis le menu : chaque règle déjà annoncée, en une phrase, dans l'ordre où elle est arrivée. Rien de ce qui n'a pas encore été annoncé.

## Ce qu'on ne construit pas
Le local, l'employé, les recettes, les horaires, la banque : lot 2. Le retour à la rue depuis le local : lot 2.

## Tests exigés (écrits et vus rouges avant le code)
Les dix tests du tableau « Un test par règle » de `parcours.md`, plus :
- **Marge juste** : sur 5 000 journées au hasard, la somme des lignes par produit égale la marge du jour, au dirham.
- **Rien avant l'annonce** : aucun écran avant le jour 8 ne montre « marge » ni « gagné par tasse » ; aucun bouton « Demander à un proche » avant le jour 5.
- **Raison vraie** : chaque réponse réduite nomme une personne réellement non remboursée.
- **Carnet** : il ne contient que des règles déjà annoncées dans la partie en cours.
- **Bouilloire lisible** : à 320×568, la journée et le bilan à la bouilloire tiennent sans défilement.
- **Anciennes sauvegardes** : une dette du lot 1 bis devient une dette envers Khalti Fatima, sans perte ni gain.
- **Aucun « undefined »** sur tous les nouveaux écrans (test général du lot 1 bis étendu).

## Contraintes
Règles d'`AGENTS.md`. Poids : test à 300 Kio, dérogation du propriétaire à 1 Mo. Événements vers l'hôte : aucun nouveau. Aléa à graine. Français simple.

## Questions au propriétaire (non bloquantes, valeurs par défaut prises)
1. Prénoms des prêteurs : Rachid (cousin), Nabil (ami qui refuse) — à ton goût ?
2. Prix : machine revendue 600 DH, bouilloire 100 DH, thé 7 DH, sandwich 12 DH — crédibles dans la rue ?
3. Le sandwich de rue : lequel (thon, kefta, œuf-fromage) ?

## E. Cinquième quartier : CFC (demande du propriétaire, 25 décembre)
**Idée : le quartier où l'on gagne le plus, et dont on se fait chasser le plus vite.** Leçon : un gros gain avec un gros risque, écrit avant de choisir.

1. **Le quartier** : CFC (Casa Finance City, Casa-Anfa). Tours de bureaux, cadres, peu d'habitants. Prix les plus hauts des cinq quartiers, fort passage le matin et à midi, presque rien le soir. Premium fort, petit prix faible. Ouvert avec les autres quartiers (jour 10).
2. **Places** (noms à confirmer par le propriétaire) : « Pied des tours » (bureaux), « Anfa Park » (parc), « Arrêt du tram » (passage).
3. **La commune y est sans avertissement** : au premier contrôle, on est chassé tout de suite. La journée s'arrête au moment du contrôle (on garde ce qui est déjà encaissé), et on repart le lendemain de son ancienne place. Pas de saisie, pas d'avertissement compté : ici on ne prévient pas, on fait partir.
4. **Contrôles fréquents** : environ une journée sur trois (ailleurs « rare » à « souvent » avec trois avertissements). Tirage à graine.
5. **C'est écrit avant** : sur la carte, la ligne Commune dit « très sévère : elle te fait partir tout de suite, sans avertir », avec cinq points pleins. Mouad l'annonce le jour où les quartiers s'ouvrent : « À CFC ça paie bien. Mais la commune ne discute pas. »
6. **Le bilan le dit** : « La commune t'a fait partir à midi. Tu as perdu l'après-midi et le soir : environ X DH. »
7. **Équilibre** : sur 10 jours, CFC rapporte en moyenne à peu près autant que la meilleure place d'ailleurs, mais avec des journées très hautes et des journées coupées. Aucune impasse : être chassé ne coûte jamais plus que la journée.

Tests : le contrôle à CFC chasse dès la première fois et ne saisit jamais ; la journée coupée garde l'encaissé ; la carte et Mouad l'annoncent avant tout déplacement possible ; sur 20 graines × 10 jours, la moyenne de CFC est entre 0,9 et 1,25 fois la meilleure place d'un autre quartier, et son écart d'un jour à l'autre est le plus grand ; cinq quartiers tiennent sur la carte à 320 px ; anciennes sauvegardes lisibles.
