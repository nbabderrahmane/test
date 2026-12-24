# Noss-Noss — fiche de conception, version 2 (24 décembre 2026)

Nom confirmé par le propriétaire. Simulation de gestion de café dans le vrai Casablanca. On reprend un genre (gestion à progression, vue isométrique à blocs), pas un jeu : nom, règles, chiffres, personnages et habillage sont à nous.

**Statut : Lot 1 bis codé, 62 tests ; relecture en cours ; jamais essayé sur un vrai téléphone ni avec des débutants.** Code dans `games/noss-noss/`. La suite n'est pas codée.
La version 1 (service joué au doigt) est abandonnée : le café tourne seul, le joueur gère.
Les chiffres des parties non construites sont des valeurs de départ. Le dirham est une monnaie de jeu.

## La règle en cinq lignes
1. Un ami te prête une machine à café, ta tante te prête 1 500 DH : tu ouvres à Maârif, depuis le coffre d'une voiture ou avec une carriole.
2. Tu choisis ta place parmi deux emplacements au départ ; la gamme et les autres quartiers s'ouvrent ensuite.
3. Le café vend tout seul : tu regardes le stock descendre et la caisse monter, ou tu finis la journée d'un tap.
4. Entre deux journées, tu décides : stock, prix, personnel, machines, publicité, loyer, prêts, investisseurs.
5. De la rue au local : là tu choisis ton modèle (du simple coin café à la grande maison qui sert tous les repas). Il n'y a pas de victoire : le jeu mesure ta part de marché, et c'est toi qui fixes ton ambition.

## Le détail est dans sept annexes

| Annexe | Contenu |
|---|---|
| `noss-noss/histoire.md` | méthode, héros, 8 personnages, ouverture écran par écran, 7 actes, 13 moments forts, fins, ton |
| `noss-noss/systemes.md` | formule de vente, gamme, stock, personnel, matériel, marketing, finance, concurrence, commune, étapes, équilibrage |
| `noss-noss/scenarios.md` | 109 événements écrits ligne par ligne, 8 scénarios longs, règles du tirage |
| `noss-noss/carte-et-interface.md` | rendu isométrique mesuré sur prototype, écrans, navigation, budget de poids, tests |
| `noss-noss/strategie.md` | les cinq modèles avec leurs plus et leurs moins, la part de marché, l'ambition choisie par le joueur |
| `noss-noss/validation-proprietaire.md` | les réponses du propriétaire, Casablancais ; elles priment sur les autres annexes |
| `noss-noss/casablanca.md` | le Grand Casablanca réel : quartiers, repères, transports, saisons mois par mois |

---

## 1. L'histoire

- **Le rêve** : partir d'une machine prêtée et devenir le café dont tout le quartier parle.
- **Trois piliers** : « Chez nous » · « Tu décides, le café tourne » · « On tombe, on repart ».
- **Le joueur crée son personnage** : prénom et genre au départ ; nom du café après la première journée. Pas d'âge. Ces informations restent sur le téléphone.
- **Ouverture** : deux écrans d'histoire (« C'est mon tour », puis la machine que Yassine prête et le prêt de Khalti Fatima), prénom et genre, coffre ou carriole, puis l'un de deux emplacements de Maârif. On ne choisit ni gamme ni quartier. On joue.
- **Huit personnages**, chacun porte un système : Yassine (conseils), Khalti Fatima (prêt familial), Si Brahim (grossiste), le patron du café d'en face (concurrence), Imane (première employée), le banquier, l'investisseuse, Mouad l'épicier (qui prévient des tournées). La commune n'a pas de visage : seulement des avis neutres.
- **Sept actes**, calés sur les étapes : l'histoire avance quand le jeu débloque quelque chose.
- **Pas de fin de partie** : faillite, revente, empire, ou « petit et heureux ». Aucune fin n'efface plus d'une étape.

## 2. Une journée

- **Quatre créneaux** (matin, midi, après-midi, soir), 32 secondes regardées, ou « Finir » d'un tap : le résultat est le même.
- **À l'écran** : de petits clients marchent vers le café, la caisse monte, les barres de stock descendent, une rupture se voit tout de suite.
- **Une grande décision par journée** : la place, la gamme, un achat de matériel ou une publicité. La commande, les prix, l'entretien et le remboursement sont libres.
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
| **Commune** | dans la rue seulement : une tournée, un avertissement, une semaine à l'écart ; la saisie ne tombe que si on abuse (section 3 bis) |

## 3 bis. La commune, telle qu'elle est sur le terrain

Règle donnée par le propriétaire, qui remplace celle de l'annexe « systèmes ».

- **De temps en temps, une tournée** vise les commerces sans autorisation dans un secteur. Mouad l'épicier la sent venir un jour avant : « Ils tournent dans le coin cette semaine. »
- **Premier passage : un avertissement, poli.** « On vous demande de libérer la place quelques jours. » La journée se termine normalement, rien n'est pris.
- **Le bon réflexe : disparaître de ce secteur le temps de la tournée**, environ 5 journées. La voiture part vendre ailleurs ; la carriole change de rue, réduit ses heures, ou ferme et en profite pour s'occuper du stock et du matériel.
- **Revenir trop tôt, c'est abuser** : deuxième avertissement, plus ferme. Au troisième, le matériel est saisi.
- **Les avertissements s'effacent** quand on respecte une tournée jusqu'au bout. Qui joue le jeu n'est jamais saisi.
- **Les agents sont bienveillants** : ils préviennent, ils laissent finir la journée, ils ne sont jamais ridicules ni menaçants. La tension vient du choix du joueur (perdre une semaine de recette ici, ou risquer), pas d'un adversaire.
- **Après une saisie** : rester dans la rue (la famille reprête une machine de base) ou louer un local. Louer met fin au sujet.
- **Pas de pot-de-vin, pas de fuite, pas d'autorisation payante.**

**Les deux départs n'ont pas les mêmes places**
- **La voiture** : bords de route, stations-service, sorties de la ville. Clientèle de passage, peu d'habitués, facile à déplacer pendant une tournée.
- **La carriole** : rues denses, abords des bureaux et des usines. Beaucoup d'habitués, mais une tournée coûte cher.

**Automatismes** : réassort automatique → un proche qui aide → commande au seuil → gérant → directeur.

## 4. Le modèle, la part de marché, l'ambition

- **Cinq modèles** (non construits), à choisir à l'ouverture du local : Le coin café · Café-boulangerie · Café-sandwicherie · La table du quartier · La grande maison. Dans le jeu, aucun bail n'est signé : le lot finit sur « Tu es prêt pour un local » et cite leurs noms.
- **Aucun n'est le meilleur partout** : le quartier décide. La carte montre quels modèles vont à chaque emplacement.
- **On peut changer**, jamais gratuitement. Avec plusieurs cafés : un modèle unique (moins cher à gérer) ou un modèle par quartier (mieux adapté).
- **Pas de fin, pas de « gagné »** : le jeu affiche ta part de marché par quartier et dans la ville, et ton rang (« 2e café de Bourgogne »). Elle bouge tous les jours, on peut perdre du terrain. Les concurrents sont simulés, et le jeu le dit.
- **L'ambition est choisie par le joueur** et modifiable : le café du quartier · numéro un de mon quartier · la référence de Casa · la chaîne · vivre bien. Elle change ce que le jeu met en avant, pas les règles. Aucune n'est présentée comme supérieure.

## 4 bis. Les étapes

Les étapes sont des possibilités qui s'ouvrent, pas des portes à franchir : on peut rester un seul café pendant des semaines.

Rue (coffre ou carriole) → rue avec la commune → petit local → coffee shop → extension → franchise → autres villes.
Dans le jeu, l'étape 1 (prêt rendu et 1 000 DH en caisse) se franchit en 4 à 8 journées, et l'étape 2 (8 500 DH pour la caution) en 6 à 13 journées, mesurées par un robot.
La durée du parcours complet est estimée dans `noss-noss/parcours.md`. Les étapes au-delà de la rue ne sont pas construites.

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
- **Ajoutés à la demande du propriétaire** : Oasis, Beauséjour, Derb Ghallef, El Hank, La Gironde, Ville Verte, Florida, 2 Mars, Polo. Médina et Sidi Moumen sont jouables comme les autres. Environ 45 quartiers.
- **Premier lot** : Maârif, Derb Ghallef, Californie, Ville Verte.
- **Dix quartiers de départ proposés** : Hay Mohammadi, Derb Sultan, Sidi Bernoussi, Sbata, Hay Hassani, Maârif, Sidi Maârouf, Gauthier, Aïn Diab, Bouskoura. Aucun n'est présenté comme « mauvais ».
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

## 8. Le poids

Le propriétaire autorise 1 Mo et plus pour ce jeu. Le lot 1 bis pèse 202 604 octets (198 Kio) avec 4 quartiers ; un test le limite à 200 Kio. Le jeu complet pèsera nettement plus. On garde un fichier unique, sans réseau, et un contrôle du poids dans les tests.

## 9. Lots

| Lot | Contenu | Répond à |
|---|---|---|
| 1. La rue | ouverture, personnage, quelques quartiers, étapes 1 et 2, stock, prix, commune, saisie, 11 événements tirés au sort et 2 messages de tournée, sauvegarde, robot de test | regarder le café tourner et décider, est-ce prenant ? |
| 2. Le local | étapes 3 et 4, personnel, matériel, marketing, banque, concurrents, saisons, série, score, partage, défi par lien | est-ce qu'on revient, est-ce que ça circule ? |
| 3. La ville | tous les quartiers, extension, investisseurs, scénarios longs | est-ce que ça dure ? |
| 4. La chaîne | franchise, autres villes, sons, équilibrage final | |

**Tests** : un robot à stratégie simple atteint chaque étape pour 20 graines fixées ; aucun état n'est une impasse ; chaque modèle est rentable dans au moins un type de quartier et aucun ne domine partout ; chaque ambition peut atteindre sa « bonne semaine ».

## 10. Décisions du propriétaire (24 décembre 2026)
1. **Poids** : ce jeu peut peser 1 Mo, voire plus. Dérogation à la règle 2, notée dans AGENTS.md.
2. **Commune** : pas d'avis juridique préalable ; c'est la réalité du terrain, on la montre telle quelle, sans moquerie ni corruption.
3. **Monnaie** : le dirham.
4. **Langue** : français pour le moment.
5. **Relecteur casablancais** : le propriétaire lui-même. Les agents s'appuient sur les sources publiques (dont les données du HCP par commune) et lui posent des questions pour le reste.

Restent ouverts : l'adresse du lien de partage fournie par la super-app, et le choix « six emplacements par quartier ».

## Sources
Benchmark : `docs/BENCHMARK-VIRAL.md`. Contenu local et sources : annexes `casablanca.md` et version 1 de cette fiche dans l'historique git. Les pages web n'ont pas pu être ouvertes (réseau restreint) : les faits viennent de résumés de recherche et sont à revérifier.
