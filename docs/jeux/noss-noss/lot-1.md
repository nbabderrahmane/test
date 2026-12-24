# Noss-Noss — lot 1 « La rue » : cahier de construction (24 décembre 2026)

Écrit par la session principale pour l'agent qui code. Périmètre de l'agent : `games/noss-noss/index.html`, `tests/noss-noss.spec.js`, `tools/noss-noss/` et rien d'autre.

**Question à laquelle ce lot répond** : regarder le café tourner et décider, est-ce prenant ?

## Ordre de priorité des documents
1. `validation-proprietaire.md` (le propriétaire est casablancais ; il a toujours raison sur le terrain).
2. Ce fichier.
3. `../noss-noss.md` (fiche), surtout la section 3 bis sur la commune.
4. Annexes `systemes.md`, `histoire.md`, `scenarios.md`, `carte-et-interface.md`, `casablanca.md`, `strategie.md`.
Quand deux documents se contredisent, le plus haut dans cette liste gagne. La règle de commune de `systemes.md` §10 (jauge, autorisation payante) est **remplacée** par la section 3 bis de la fiche.

## Règles du dépôt
`AGENTS.md` s'applique en entier, sauf la limite de poids (dérogation : 1 Mo ; viser moins de 120 Ko pour ce lot ; cible non tenue après l'habillage, voir les mises à jour). Un seul fichier, vanilla, aucun réseau, portrait 320 à 430 px sans défilement de page, cibles ≥ 44 px, événements pointer, couleur jamais seule, texte français court, code et commentaires en anglais. Conventions (reprises de `semailles`, jeu archivé depuis, commit 35a1e96) : sauvegarde durable (`rev`, `MJ_CONFIG.storage`, `postMessage save`), `window.__game`, forme des `postMessage`. Clé `mj:noss-noss:v1`. Charte visuelle : `docs/design/DESIGN-SYSTEM.md`, direction « Soleil ».

## Ce que contient le lot

**1. Ouverture** (`histoire.md` §5, variante combinée), moins de 45 secondes, passable d'un tap à chaque écran :
des réussites sur le téléphone → « C'est mon tour » → message de Yassine (la machine) → prêt de Khalti Fatima → création du personnage → coffre ou carriole → gamme → quartier → emplacement.

**2. Personnage** : genre (homme, femme), âge (curseur 18 à 60, défaut 24), prénom (champ texte, 12 caractères au plus, défaut Amine ou Salma), nom du café proposé d'après le prénom (« Chez Amine »), modifiable. Ces données ne quittent jamais le téléphone : elles ne figurent dans aucun `postMessage` sauf le `save` chiffré tel que le font les autres jeux.

**3. Quatre quartiers** : Maârif, Derb Ghallef, Californie, Ville Verte. Une vue d'ensemble simple (quatre cartes à choisir ; la grande carte de la ville viendra au lot 3), puis le quartier en vue isométrique à blocs, grille 8×8, rendu canvas, avec **six emplacements marqués** par quartier, sélectionnables aussi par une rangée de pastilles 1 à 6 et lisibles sans la carte.
Les données de quartier sont dans UNE table en tête du script, facile à corriger : le propriétaire va fournir les vrais lieux. En attendant, emplacements provisoires par type.

**4. Types d'emplacement** (remplacent la table « Zones » de `systemes.md` §12 ; mêmes ordres de grandeur) :

| Type | Pour | Passage matin / midi / après-midi / soir | Prix de référence | Concurrent | Exposition aux tournées |
|---|---|---|---|---|---|
| Bord de route | voiture | 300 / 200 / 240 / 260 | 8 | aucun | faible |
| Station-service | voiture | 340 / 260 / 260 / 300 | 9 | aucun | faible |
| Sortie de ville | voiture | 420 / 180 / 200 / 380 | 9 | aucun | moyenne |
| Rue dense | carriole | 280 / 200 / 240 / 300 | 8 | café du quartier | moyenne |
| Bureaux | carriole | 420 / 320 / 200 / 80 | 10 | franchise | forte |
| Usine | carriole | 460 / 260 / 120 / 240 | 7 | aucun | moyenne |
| École, faculté | les deux | 300 / 220 / 280 / 60 | 7 | aucun | moyenne |
| Marché | carriole | 260 / 340 / 240 / 140 | 7 | café du quartier | forte |

Chaque quartier mêle des emplacements pour voiture et pour carriole. Un emplacement qui ne convient pas au véhicule du joueur est visible mais grisé, avec son pictogramme.

**5. La journée** : 4 créneaux, 32 secondes regardées ou « Finir » d'un tap, résultat strictement identique. Formule de vente de `systemes.md` §1. À l'écran : la scène isométrique de l'emplacement, de petits clients qui marchent vers le café, la caisse qui monte, les barres de stock qui descendent, l'horloge. Moteur à pas fixe, sans horloge réelle ; l'affichage ne fait que lire l'état. Pause automatique quand la page passe en arrière-plan. Sous `prefers-reduced-motion` : compteurs seuls.

**6. Produits** : café noir (produit de base, le plus vendu), noss-noss, thé à la menthe, et un quatrième selon la gamme. Prix populaire entre 7 et 10 DH. Le noss-noss peut être au même prix que le noir.

**7. Décisions, trois au plus par journée** (jetons) : acheter du stock (café, lait, gobelets, sucre ; lots, délai, lait qui tourne ; un fournisseur dans ce lot), fixer les prix (pente continue), changer d'emplacement, acheter une amélioration (enseigne, thermos, parasol, machine semi-pro), rembourser la famille.

**8. Argent** : prêt de 1 500 DH (premier stock, environ 500, plus 1 000). Dirham. La caisse ne passe jamais sous zéro ; sans stock ni argent, la famille dépanne de quoi tenir un créneau.

**9. La commune** : exactement la section 3 bis de la fiche. Tournées tirées à la graine, annoncées la veille par Mouad, d'une durée de 5 journées sur un quartier. Avertissement poli, journée terminée normalement. Rester ou revenir pendant la tournée : deuxième avertissement, puis saisie au troisième. Respecter une tournée jusqu'au bout efface les avertissements. Aucun personnage d'agent ridicule ou menaçant ; aucun pot-de-vin ; pas d'autorisation payante. Pas de tournée pendant les 3 premières journées.

**10. Étapes 1 et 2** (`systemes.md` §11 et §12) : 1 « Débuts » (rembourser le prêt et garder 1 000 DH), 2 « La rue » (réunir la caution d'un local, ou être saisi). Le lot se termine sur la signature du bail, avec un écran « La suite arrive » qui montre les cinq modèles à venir (`strategie.md`) sans les rendre jouables. Après cet écran on peut continuer à jouer dans la rue sans limite.

**11. Quinze événements** : la liste « Lot 1 » de `scenarios.md` §8, avec leurs règles d'équité (§2). Les deux événements de commune de cette liste sont réécrits selon la section 3 bis.

**12. Bilan de journée** : recette, dépenses, net, clients servis, clients perdus (rupture ou capacité), étoiles, une phrase de Yassine qui dit la chose la plus utile à faire demain.

**13. Sauvegarde et reprise** : à chaque décision et à chaque créneau ; on reprend exactement où on s'est arrêté, y compris au milieu d'une journée. « Recommencer » efface la partie après confirmation.

## Hors lot
Le local et les étapes 3 et plus, le choix du modèle, la part de marché, le personnel, la banque, les investisseurs, les concurrents actifs, les saisons, la série, le score du jour, le partage, le défi par lien, les sons, les autres quartiers. Ne rien amorcer de tout cela, sauf le champ `v` de la sauvegarde et une table de textes séparée du code.

## Crochets de test (`window.__game`)
`state()` (état complet, plus `screen`, `legal` = actions possibles, `run` = journée en cours) · `levels` (table des étapes : nom, condition, journées attendues min et max) · `loadLevel(n)` (état type de début d'étape n, graine fixe) · `seed(n)` · `act(action)` · `tick(n)` (avance le moteur de n pas, sans temps réel). Aucun robot ni solution dans le jeu : le robot vit dans `tools/noss-noss/`.

## Événements `postMessage`
`ready` · `save {data}` · `day_done {day, stage}` · `stage_up {stage}` · `seizure` · `lot_end`. Rien d'autre, aucune donnée du personnage.

## Tests exigés (`tests/noss-noss.spec.js`, Playwright, viewport téléphone, tactile)
1. Ouverture complète au toucher jusqu'à la première journée, en 320×568 et 430×932, sans défilement de page ni débordement.
2. Toutes les cibles tactiles font au moins 44 px.
3. « Regarder » et « Finir » donnent le même résultat pour une même graine.
4. **Étape 1 franchissable** : un robot à stratégie simple (réassort au seuil, prix de référence, meilleur emplacement autorisé) la franchit pour 20 graines, en 4 à 8 journées, avec la voiture et avec la carriole.
5. **Étape 2 franchissable** : le même robot réunit la caution pour 20 graines, dans les bornes de `levels`, en respectant les tournées.
6. **Aucune impasse** : sur 5 000 états atteints par actions aléatoires, `legal` n'est jamais vide et la caisse n'est jamais négative ; cas « saisie avec zéro dirham » testé à part.
7. **La commune est juste** : un robot qui respecte chaque tournée n'est jamais saisi (20 graines, 60 journées) ; un robot qui les ignore l'est toujours.
8. **Équilibre des deux départs** : écart de gain net entre voiture et carriole inférieur à 20 % en médiane sur 20 graines.
9. Sauvegarde : recharger la page au milieu d'une journée reprend au même pas ; sauvegarde illisible = partie neuve sans erreur ; le jeu marche sans `localStorage`.
10. Aucune requête réseau ; poids du fichier inférieur à 150 Ko pour ce lot ; seuls les `postMessage` listés sortent, sans prénom, âge ni genre.
11. Les 15 événements respectent leurs règles d'équité (pas deux négatifs de suite, pas de panne le premier jour).

`npm test` doit rester vert pour tous les jeux.

## Ce que l'agent rend
Le jeu, les tests, le robot, et un compte rendu honnête : ce qui passe, ce qui ne passe pas avec la sortie du test, les constantes qu'il a dû changer pour équilibrer (avec l'ancienne et la nouvelle valeur), ce qu'il a laissé de côté.

## Mises à jour après revue (24 décembre 2026)
En cas de désaccord avec le texte ci-dessus, ces points priment.
- **Ouverture** : deux écrans d'histoire, puis prénom et genre sur un seul écran ; l'âge et le nom du café se règlent au premier bilan. Première vente en moins de 30 secondes, mesurée par un test.
- **Tournée de la commune** : 5 journées (le « environ une semaine » du propriétaire).
- **Crochets** : en plus de ceux listés, `still` et `pin` existent pour les tests ; les niveaux portent `goal`, `min`, `max`.
- **Personnage** : le point 2 du lot est remplacé : seuls prénom et genre sont demandés à l'ouverture.
- **Poids** : 148 Ko après l'habillage de la direction B ; le test 10 limite à 150 Ko.
- **Défauts à corriger** : `docs/qa/NOSS-NOSS-LOT-1-REVUE.md`.
