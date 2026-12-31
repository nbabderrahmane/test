# Les Trois Gorets — cadrage commun (à lire par tous les agents)

Jeu de plateforme « cinématique » à l'ancienne (salles fixes, cases, rebords, pièges, duel final), habillage pop art / rock / punk, humour, LitRPG. **Jeu original** : on reprend un genre, jamais un jeu, un livre, un personnage, un nom ou une réplique existants. Aucune référence nominative à une œuvre existante (ni « Prince of Persia », ni « Dungeon Crawler Carl », ni « Metal Gear ») dans le jeu ou ses textes.

Public : adultes (humour 16+). Ton : edgy, sexy, bordélique (sous-entendus, mauvaise foi, autodérision). Jamais explicite, jamais de nudité, pas d'insulte visant un groupe.

## Prémisse (ancres fixées, le reste est libre)
- **Les Trois Gorets** : trio punk-rock fauché, trois potes HUMAINS, surnoms hérités du conte.
  - **Paille** : chanteur, grande gigue séductrice, lâche et charmeur. Crête rose.
  - **Bûche** : batteuse, cogne d'abord, lit la notice après. Baguettes, débardeur jaune.
  - **Brique** : bassiste, ex-videur, calme, pragmatique. Carrure, lunettes noires, cyan.
- **Le Loup** : Maître Leloup, promoteur immobilier. Pour les expulser de leur squat-local de répète, il a fait classer l'immeuble en **donjon en copropriété**.
- **Le Syndic** : le « système » LitRPG. Voix administrative passive-agressive qui note tout et facture : niveaux, succès, pénalités, charges. Encadrés vert acide.
- **Coach Rillette** : ex-manager de hair-metal des années 80, mort-ou-presque, appelle par radio (hologramme), conseils douteux, tutoie tout le monde.
- **Niveau 1 : « Le Sous-Sol »**. Boss final : **L'Huissier**, en costard, tampon géant.
- Le joueur dirige Bûche ; les deux autres commentent et deviennent des **compétences** pendant le combat de boss.

## Le niveau 1 tel qu'il est
- **10 salles**, dont le cabaret clandestin « Le Gruyère Palace » et « La Ruelle du Sous-Sol Levant ».
- **Ennemis** : zombie, rats de cabaret, limaces à écraser.
- **6 locataires** facultatifs, dessinés façon manga, dialogue façon roman visuel, un service chacun. Glamour par l'attitude et la repartie, jamais par ce qu'on montre.
- **Fouillis** de décor avec une remarque par salle.
- **Boss** en 3 phases, 3 compétences.

## Mécanique (fixée)
- Salles fixes de **6 colonnes × 3 étages**, sans défilement ; on sort par la droite, en bas.
- Déplacement **case par case** (logique sur grille, animation interpolée) : marcher, courir, sauter, grimper, se laisser descendre, s'accroupir et glisser sous un tuyau.
- Éléments : tessons, dalle fissurée, vapeur et levier, plaque → grille, bière (+1 PV), clé et coffre, porte à **rébus** (4 choix).
- Combat : avancer, reculer, sauter, frapper, parer + une compétence à recharge par goret.
- Commandes tactiles : ◀ ▶ à gauche ; ▲ ▼ et ✊ à droite. Clavier en plus.

## Direction artistique (ancres)
Couverture de roman pulp + affiche de concert punk sérigraphiée : aplats saturés, **contour noir épais**, collage, scotch, fanzine photocopié. Rendu en images illustrées (`gfx3/`).
Palette : noir `#111111`, crème `#FFF6E0`, rose fluo `#FF2E88`, jaune `#FFE600`, cyan `#00D4FF`, vert acide `#7CFF00` (réservé au Syndic / LitRPG), rouge `#E8112D` (danger).

## Contraintes techniques (voir AGENTS.md à la racine)
- Un seul fichier de code, `trois-gorets/index.html` : vanilla, canvas 2D, zéro requête externe, téléphones d'entrée de gamme.
- Poids : code < 250 Ko hors polices embarquées, `index.html` < 400 Ko.
- Images et musiques dans `media/` (fichiers locaux). Le jeu reste jouable si elles manquent.
- Écran portrait 320–430 px de large. Scène logique **360 × 420** (case 60 × 140).
- Texte en français, court. Code et commentaires en anglais.
- Couleur jamais seule : tout état porte aussi un symbole ou un mot.

## Dossiers
- Scénario : `trois-gorets/docs/scenario/`
- Graphismes : `trois-gorets/docs/gfx3/` (`gfx/` et `gfx2/` sont obsolètes)
- Sources des images : `trois-gorets/art/`
- Direction artistique initiale : `trois-gorets/docs/da/`
