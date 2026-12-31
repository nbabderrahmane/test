# Noss-Noss — lot 1 « La rue » : cahier de construction (24 décembre 2026)

**Statut : Lot 1 bis codé, 62 tests ; relecture en cours ; jamais essayé sur un vrai téléphone ni avec des débutants.** Ce cahier décrit le jeu après le lot 1 bis. Défauts relevés en revue du lot 1 : `noss-noss/docs/qa/NOSS-NOSS-LOT-1-REVUE.md`.

Écrit par la session principale pour l'agent qui code. Périmètre de l'agent : `noss-noss/index.html`, `noss-noss/tests/noss-noss.spec.js`, `noss-noss/tools/` et rien d'autre.

**Question à laquelle ce lot répond** : regarder le café tourner et décider, est-ce prenant ?

## Ordre de priorité des documents
1. `validation-proprietaire.md` (le propriétaire est casablancais ; il a toujours raison sur le terrain).
2. Ce fichier.
3. `../noss-noss.md` (fiche), surtout la section 3 bis sur la commune.
4. Annexes `systemes.md`, `histoire.md`, `scenarios.md`, `carte-et-interface.md`, `casablanca.md`, `strategie.md`.
Quand deux documents se contredisent, le plus haut dans cette liste gagne. La règle de commune de `systemes.md` §10 (jauge, autorisation payante) est **remplacée** par la section 3 bis de la fiche.

## Règles du dépôt
`AGENTS.md` s'applique en entier, sauf la limite de poids (dérogation : 1 Mo ; le jeu pèse 202 604 octets et un test le limite à 200 Kio). Un seul fichier, vanilla, aucun réseau, portrait 320 à 430 px sans défilement de page, cibles ≥ 44 px, événements pointer, couleur jamais seule, texte français court, code et commentaires en anglais. Conventions (reprises de `semailles`, jeu archivé depuis, commit 35a1e96) : sauvegarde durable (`rev`, `MJ_CONFIG.storage`, `postMessage save`), `window.__game`, forme des `postMessage`. Clé `mj:noss-noss:v1`. Charte visuelle : `docs/design/DESIGN-SYSTEM.md`, direction « Soleil ».

## Ce que contient le lot

**1. Ouverture**, passable d'un tap ; un test vérifie que la première vente arrive en moins de 30 secondes :
deux écrans d'histoire (« C'est mon tour » ; puis Yassine qui prête la machine et Khalti Fatima qui prête 1 500 DH) → prénom et genre → coffre ou carriole → l'un de deux emplacements de Maârif.

**2. Personnage** : genre et prénom (12 caractères au plus, défaut Amine ou Salma). Pas d'âge. Le nom du café (« Chez Amine » par défaut, modifiable) est demandé après la première journée. La sauvegarde est en JSON clair. Ce qui sort du téléphone (`save`) ne contient ni prénom, ni genre, ni nom du café.

**3. Quatre quartiers** : Maârif, Derb Ghallef, Californie, Ville Verte. On commence à Maârif. Les trois autres s'ouvrent avec le changement de place, au jour 10 au plus tard. Chaque quartier est une vue isométrique à blocs (grille 8×8, canvas) avec **six emplacements marqués**, choisis aussi par des pastilles 1 à 6. Au départ : la voiture choisit entre le bord de route et la station-service, la carriole entre les bureaux et le marché aux fleurs.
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

**7. Décisions, une grande par journée** : changer de place, changer de gamme, acheter un matériel (enseigne, thermos, parasol, machine semi-pro) ou lancer une publicité. La commande, les prix, l'entretien de la machine et le remboursement sont libres. Deux fournisseurs : Mouad (livre tout de suite) et Si Brahim (moins cher, livre le lendemain).

**8. Argent** : prêt de 1 500 DH, qui paie la carriole (200 DH) s'il y a lieu et le premier stock (212 DH). Dirham. La caisse ne passe jamais sous zéro ; ce qui ne peut pas être payé s'ajoute à la dette envers la famille. Sans stock ni argent, la famille dépanne en stock.

**9. La commune** : la section 3 bis de la fiche. Tournées tirées à la graine, annoncées la veille par Mouad, de 5 journées sur un quartier. Aucune tournée avant que le changement de place soit ouvert. Avertissement poli, journée terminée normalement. Rester ou revenir pendant la tournée : deuxième avertissement, puis saisie au troisième. Respecter une tournée jusqu'au bout efface les avertissements. Pas de pot-de-vin ni d'autorisation payante.

**10. Étapes 1 et 2** : 1 « Les débuts » (rembourser le prêt et garder 1 000 DH), 2 « La rue » (réunir la caution d'un local, 8 500 DH). Une saisie fait repartir dans la rue, sans local. Le lot finit sur l'écran « Tu es prêt pour un local », qui cite les cinq modèles à venir. Aucun bail n'est signé et rien n'est payé. On peut ensuite continuer à jouer, avec un but de la semaine au choix.

**11. Événements** : 11 tirés au sort et 2 messages de tournée (annonce et avertissement). Aucun tirage avant l'ouverture de l'enseigne, au jour 9.

**12. Bilan de journée** : ce qu'on avait, encaissé, dépensé, ce qu'il reste, la plus grosse cause de clients perdus, un conseil. Les nombres de clients apparaissent au jour 7.

**13. Sauvegarde et reprise** : à chaque décision et à chaque créneau ; on reprend exactement où on s'est arrêté, y compris au milieu d'une journée. « Recommencer » efface la partie après confirmation.

## Hors lot
Le local et les étapes 3 et plus, le choix du modèle, la part de marché, le personnel, la banque, les investisseurs, les saisons, la série, le score du jour, le partage, le défi par lien, les sons, les autres quartiers. Le lot 1 bis a ajouté un seul concurrent actif, Hajj Larbi (`systemes.md`, « Lot 1 bis »). Ne rien amorcer de tout cela, sauf le champ `v` de la sauvegarde et une table de textes séparée du code.

## Crochets de test (`window.__game`)
`state()` (état complet, plus `screen`, `legal` = actions possibles, `run` = journée en cours) · `levels` (table des étapes : `name`, `goal`, `min`, `max`) · `loadLevel(n)` (état type de début d'étape n, graine fixe) · `seed(n)` · `act(action)` · `tick(n)` (avance le moteur de n pas, sans temps réel) · `still` et `pin` (pour les tests). Aucun robot ni solution dans le jeu : le robot vit dans `noss-noss/tools/`.

## Événements `postMessage`
`ready` · `save {data}` · `day_done {day, stage}` · `stage_up {stage}` · `seizure` · `lot_end`. Rien d'autre, aucune donnée du personnage.

## Tests (`noss-noss/tests/noss-noss.spec.js`, Playwright, viewport téléphone, tactile)
62 tests, en huit familles :
- **Écrans** : ouverture et écrans en 320×568 et 430×932, cibles de 44 px, montants en dirhams entiers, temps de dessin.
- **Moteur** : « Regarder » et « Finir » identiques, bilan dont les comptes tombent juste, aucune impasse sur 5 000 états.
- **Équilibre** : étapes 1 et 2 gagnées dans les bornes de `levels` sur 20 graines, local atteint entre les jours 13 et 17, voiture et carriole proches, chaque gamme, publicité et fournisseur utile quelque part.
- **Apprentissage** : une nouveauté à la fois, rien ne coûte avant d'être annoncé, effet prévu proche de l'effet constaté.
- **Commune et événements** : la règle pas à pas, les règles d'équité, Hajj Larbi annoncé la veille.
- **Sauvegarde** : reprise en milieu de journée, sauvegarde abîmée ou ancienne, jeu sans stockage.
- **Hôte et poids** : aucune requête réseau, fichier sous 200 Kio, seuls les `postMessage` listés, rien sur le personnage.
- **Prêt de famille** : ni frais, ni date, ni relance.

`npm test` doit rester vert pour tous les jeux.

## Ce que l'agent rend
Le jeu, les tests, le robot, et un compte rendu honnête : ce qui passe, ce qui ne passe pas avec la sortie du test, les constantes qu'il a dû changer pour équilibrer (avec l'ancienne et la nouvelle valeur), ce qu'il a laissé de côté.
