# Noss-Noss — fiche de conception, version 2 (24 décembre 2026)

Nom de travail. Simulation de gestion de café dans le vrai Casablanca. On reprend un genre (gestion à progression, vue isométrique à blocs), pas un jeu : nom, règles, chiffres, personnages et habillage sont à nous.

**Statut : à valider par le propriétaire du produit. Rien n'est codé.**
La version 1 (service joué au doigt) est abandonnée : le café tourne seul, le joueur gère.
Les chiffres sont des valeurs de départ. Seule l'étape 1 a été vérifiée à la main ; rien n'a été simulé. Le dirham est une monnaie de jeu.

## La règle en cinq lignes
1. Un ami te donne une machine à café, ta famille te prête de quoi démarrer : tu ouvres dans ton quartier, depuis le coffre de la voiture de ton père ou avec une carriole.
2. Tu choisis ta gamme (bon marché, normale, premium) et ton emplacement sur la carte du quartier.
3. Le café vend tout seul : tu regardes le stock descendre et la caisse monter, ou tu finis la journée d'un tap.
4. Entre deux journées, tu décides : stock, prix, personnel, machines, publicité, loyer, prêts, investisseurs.
5. De la rue au local : là tu choisis ton modèle (pur café, pâtisserie, snack, petit-déj et goûter, tout-en-un). Il n'y a pas de victoire : le jeu mesure ta part de marché, et c'est toi qui fixes ton ambition.

## Le détail est dans six annexes

| Annexe | Contenu |
|---|---|
| `noss-noss/histoire.md` | méthode, héros, 8 personnages, ouverture écran par écran, 7 actes, 13 moments forts, fins, ton |
| `noss-noss/systemes.md` | formule de vente, gamme, stock, personnel, matériel, marketing, finance, concurrence, commune, étapes, équilibrage |
| `noss-noss/scenarios.md` | 109 événements écrits ligne par ligne, 8 scénarios longs, règles du tirage |
| `noss-noss/carte-et-interface.md` | rendu isométrique mesuré sur prototype, écrans, navigation, budget de poids, tests |
| `noss-noss/strategie.md` | les cinq modèles avec leurs plus et leurs moins, la part de marché, l'ambition choisie par le joueur |
| `noss-noss/casablanca.md` | le Grand Casablanca réel : quartiers, repères, transports, saisons mois par mois |

---

## 1. L'histoire

- **Le rêve** : partir d'une machine prêtée et devenir le café dont tout le quartier parle.
- **Trois piliers** : « Chez nous » · « Tu décides, le café tourne » · « On tombe, on repart ».
- **Le joueur crée son personnage** : genre, âge, prénom, quartier de départ. Tout reste sur le téléphone ; rien n'est envoyé.
- **Ouverture en 40 secondes** : des réussites défilent sur le téléphone, « C'est mon tour » → le message de Yassine (« j'ai une machine qui ne tourne pas, j'ai pensé à toi ») → le prêt de Khalti Fatima → coffre ou carriole → gamme → emplacement. On joue.
- **Huit personnages**, chacun porte un système : Yassine (conseils), Khalti Fatima (prêt familial), Si Brahim (grossiste), le patron du café d'en face (concurrence), Imane (première employée), le banquier, l'investisseuse, Mouad l'épicier (qui prévient des tournées). La commune n'a pas de visage : seulement des avis neutres.
- **Sept actes**, calés sur les étapes : l'histoire avance quand le jeu débloque quelque chose.
- **Pas de fin de partie** : faillite, revente, empire, ou « petit et heureux ». Aucune fin n'efface plus d'une étape.

## 2. Une journée

- **Quatre créneaux** (matin, midi, après-midi, soir), 32 secondes regardées, ou « Finir » d'un tap : le résultat est le même.
- **À l'écran** : de petits clients marchent vers le café, la caisse monte, les barres de stock descendent, une rupture se voit tout de suite.
- **Trois décisions par journée, jamais plus.** C'est ce qui garde le jeu jouable en deux minutes.
- **Clients d'un créneau** = passage de l'emplacement × goût du lieu pour ta gamme × attractivité × ta part face aux concurrents × effet du prix × effet de la qualité × saison et météo, plus les habitués. Les ventes sont bornées par le stock et par la capacité (machine, personnel).

## 3. Ce qu'on gère

Un système neuf par étape, et à chaque étape un automatisme qu'on peut acheter pour que la charge ne s'accumule pas.

| Système | En bref |
|---|---|
| **Gamme** | bon marché, normale, premium : coût, prix accepté, clientèle et matériel exigé diffèrent ; aucune n'est la meilleure partout |
| **Stock** | café, lait (qui tourne), gobelets, sucre ; délai de livraison, quantité minimale, 2 ou 3 fournisseurs plus ou moins chers et fiables, crédit fournisseur |
| **Personnel** | 3 candidats, 3 traits lisibles ; salaire, moral, formation, absence, démission, puis un gérant |
| **Matériel** | débit, qualité, usure, panne, entretien, réparation ou remplacement |
| **Marketing** | flyers, enseigne, carte de fidélité, réseaux sociaux, influenceur du quartier ; la réputation monte lentement et chute vite |
| **Charges** | loyer, salaires, électricité, taxe de terrasse, à échéances fixes |
| **Finance** | prêt familial, daret, prêt bancaire (refusé si les chiffres sont mauvais), business angel puis investisseur institutionnel (argent contre une part, objectifs imposés, perte de contrôle possible) |
| **Concurrence** | café du quartier, franchise locale, chaîne internationale : prix, promos, ouverture en face, débauchage |
| **Commune** | dans la rue seulement : une jauge par emplacement, tournée annoncée la veille, autorisation payante comme voie légale, 3 renvois puis saisie, choix rue ou local |

**Automatismes** : réassort automatique → un proche qui aide → commande au seuil → gérant → directeur.

## 4. Le modèle, la part de marché, l'ambition

- **Cinq modèles**, choisis à la signature du premier bail, présentés en cartes avec trois plus, trois moins et quatre jauges : pur café · café-pâtisserie · café-snack · petit-déj et goûter · tout-en-un.
- **Aucun n'est le meilleur partout** : le quartier décide. La carte montre quels modèles vont à chaque emplacement.
- **On peut changer**, jamais gratuitement. Avec plusieurs cafés : un modèle unique (moins cher à gérer) ou un modèle par quartier (mieux adapté).
- **Pas de fin, pas de « gagné »** : le jeu affiche ta part de marché par quartier et dans la ville, et ton rang (« 2e café de Bourgogne »). Elle bouge tous les jours, on peut perdre du terrain. Les concurrents sont simulés, et le jeu le dit.
- **L'ambition est choisie par le joueur** et modifiable : le café du quartier · numéro un de mon quartier · la référence de Casa · la chaîne · vivre bien. Elle change ce que le jeu met en avant, pas les règles. Aucune n'est présentée comme supérieure.

## 4 bis. Les étapes

Les étapes sont des possibilités qui s'ouvrent, pas des portes à franchir : on peut rester un seul café pendant des semaines.

Rue (coffre ou carriole) → rue avec la commune → petit local → coffee shop → extension → franchise → autres villes.
Étape 1 vérifiée à la main : coffre, gamme normale à 8 DH, environ 53 clients et 270 DH nets par journée ; prêt remboursé en 5 journées.
Durée totale estimée : environ 47 journées, soit une heure de jeu pour les étapes écrites. Les étapes 5 et suivantes ne sont que des cibles.

## 5. Les imprévus

109 événements en 11 familles : approvisionnement, matériel, personnel, clients, concurrence, lieu et commune, finance, calendrier, famille, opportunités, expansion. 37 bonnes nouvelles, 40 mauvaises, 32 dilemmes.

**Règles d'équité**
- Une mauvaise nouvelle est soit annoncée, soit évitable par une préparation (stock de sécurité, entretien, assurance), soit accompagnée d'un choix.
- Jamais deux mauvaises nouvelles de suite ; un plafond de malheur par semaine de jeu.
- Jamais de panne le premier jour : les événements dépendent de l'état du joueur.
- Quand un choix comporte une chance, elle est affichée sur le bouton.

**Huit scénarios longs**, dont : la chaîne internationale s'installe · l'investisseur prend le contrôle · la crise du prix du café · l'employée qui devient associée · la saisie et le retour.

## 6. La carte

- **Deux niveaux** : une vue d'ensemble du Grand Casablanca où l'on choisit son quartier, puis le quartier en vue isométrique à blocs (grille de 8×8).
- **Six emplacements marqués par quartier**, plutôt que 64 cases libres : une case de losange est trop petite pour un pouce. Une liste sans carte existe en repli.
- **En touchant un emplacement** : passage, clientèle, concurrents proches, loyer, risque de la commune, en pictogrammes et jauges.
- **Trois couches activables** : affluence, concurrence, risque.
- **Technique mesurée sur prototype** : rendu en canvas, environ 8,5 Ko pour la carte ; un quartier pèse environ 90 octets. Mesure faite sur ordinateur ralenti, pas sur un vrai téléphone.
- **Identité** : immeubles blancs, arcades, carreaux de ciment, petit taxi rouge, palmiers, enseignes peintes. Pas de mosquée ni de bâtiment officiel en décor.

**Fidélité** : la ville est juste dans ses positions, ses voisinages et ses repères ; l'intérieur d'un quartier est stylisé, ce n'est pas un plan rue par rue.

## 6 bis. Le vrai Casablanca et les saisons

- **36 quartiers** sur une vue d'ensemble de 9 × 7 cases, océan au nord-ouest : de Sidi Rahal, Dar Bouazza et Tamaris à Zenata et Aïn Harrouda, du centre (Sidi Belyout, Gauthier, Maârif, Bourgogne, Habous, Derb Sultan) à Bouskoura, Médiouna et Tit Mellil.
- **Repères réels** utilisés comme géographie, jamais comme enseignes : tramway et busway, gares, facultés, zones de bureaux et zones industrielles, corniche et plages, forêt de Bouskoura.
- **Dix quartiers de départ proposés** : Hay Mohammadi, Derb Sultan, Sidi Bernoussi, Sbata, Hay Hassani, Maârif, Sidi Maârouf, Gauthier, Aïn Diab, Bouskoura. Aucun n'est présenté comme « mauvais ».
- **Non proposés par défaut** : la Médina (démolitions en cours) et Sidi Moumen.
- **Les saisons suivent le calendrier réel** : climat mois par mois, boissons chaudes ou glacées, plages l'été, rentrée, examens, retour des MRE, mariages, saison de foot. Ramadan, Aïd, Achoura et Mawlid aux dates prévues pour 2027 à 2029, à un jour près. Chaque mois modifie la demande par type de quartier (plage, bureaux, université, résidentiel, industriel).
- Ramadan 2027 est prévu vers le 8 février : un test terrain à cette date tomberait en plein mois de jeûne, à prévoir dans le calendrier du projet.

**Fiabilité** : loyers, niveau de contrôle, distances et plusieurs rattachements de quartiers sont des jugements ; les sources se contredisent sur certaines communes de Nouaceur. Treize points sont listés pour validation par un Casablancais.

## 7. Faire revenir, faire partager

Repris de la version 1, adapté à un jeu sans service au doigt :
- **Événement du jour** identique pour tous (graine = date), lié à la saison réelle.
- **Série de jours d'ouverture**, vendredi en jour de grâce, record conservé.
- **Score du jour sur 100** (caisse, service sans rupture, réputation) et **bilan de semaine** à poster.
- **Titres à seuils publiés** ; aucun « tu es dans les x % » sans serveur.
- **Partage à quatre moments** : première journée, saisie, signature du bail, bilan de semaine.
- **Le défi par lien** change de nature : « Même quartier, même saison, mêmes imprévus pendant 5 journées. Quelle part de marché tu prends ? » L'ami joue un scénario court avec la même graine, avec le modèle qu'il veut : deux stratégies différentes, c'est ce qui fait discuter. À prototyper tôt : c'est ce qui rend un jeu de gestion partageable.

## 8. Le poids : le point dur

Estimation : **143 Ko sur 150**, soit 5 % de marge, avant d'ajouter une trentaine de quartiers et les saisons. Le catalogue d'événements dépasse déjà son budget (environ 19 Ko pour 15 prévus).
La carte n'y est pour presque rien ; ce sont le moteur, l'interface et les événements.

Trois sorties, à choisir par le propriétaire :
1. **Relever la limite à 250 Ko pour ce jeu** (recommandé : c'est un jeu d'une autre taille que les onze autres).
2. Garder 150 Ko et livrer 60 événements, 10 quartiers, étapes 1 à 4.
3. Garder 150 Ko mesurés après compression du fichier livré, ce qui change la règle 1.

## 9. Lots

| Lot | Contenu | Répond à |
|---|---|---|
| 1. La rue | ouverture, personnage, quelques quartiers, étapes 1 et 2, stock, prix, commune, saisie, 15 événements, sauvegarde, robot de test | regarder le café tourner et décider, est-ce prenant ? |
| 2. Le local | étapes 3 et 4, personnel, matériel, marketing, banque, concurrents, saisons, série, score, partage, défi par lien | est-ce qu'on revient, est-ce que ça circule ? |
| 3. La ville | tous les quartiers, extension, investisseurs, scénarios longs | est-ce que ça dure ? |
| 4. La chaîne | franchise, autres villes, sons, équilibrage final | |

**Tests** : un robot à stratégie simple atteint chaque étape pour 20 graines fixées ; aucun état n'est une impasse ; chaque modèle est rentable dans au moins un type de quartier et aucun ne domine partout ; chaque ambition peut atteindre sa « bonne semaine ».

## 10. Décisions attendues du propriétaire
1. **Le poids** : 250 Ko pour ce jeu, ou 150 Ko avec un contenu réduit ?
2. **La commune** : le joueur prospère d'abord en vendant sans autorisation, dans l'application d'un opérateur régulé. Le jeu offre une autorisation payante comme voie légale, mais son existence et son prix réels sont à vérifier. Avis juridique avant de coder cette partie.
3. **Le dirham** : à prix réalistes, il côtoie le mobile money de la super-app, et le jeu contient maintenant prêt bancaire et investisseurs. Garder le dirham, ou inventer une unité ?
4. **La darija** : la règle 7 impose le français. Dérogation pour des touches dans les messages ?
5. **Le relecteur casablancais** : qui valide les quartiers, les prix, les mots, les noms de personnages et d'enseignes inventées ?
6. **Le lien de partage** : la super-app fournira-t-elle une adresse qui s'ouvre sans l'application ?
7. **Six emplacements par quartier** au lieu de cases libres : d'accord ?

## Sources
Benchmark : `docs/BENCHMARK-VIRAL.md`. Contenu local et sources : annexes `casablanca.md` et version 1 de cette fiche dans l'historique git. Les pages web n'ont pas pu être ouvertes (réseau restreint) : les faits viennent de résumés de recherche et sont à revérifier.
