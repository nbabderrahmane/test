# Les Trois Gorets — cadrage commun (à lire par tous les agents)

Jeu de plateforme « cinématique » à l'ancienne (genre des jeux de plateforme MS-DOS de 1989-1990 : salles fixes, cases, rebords, pièges, duel final), habillage pop art / rock / punk, humour, LitRPG. **Jeu original** : on reprend un genre, jamais un jeu, un livre, un personnage, un nom ou une réplique existants. Aucune référence nominative à une œuvre existante (ni « Prince of Persia », ni « Dungeon Crawler Carl », ni « Metal Gear ») dans le jeu ou ses textes.

Public : adultes (humour 16+). Ton : edgy, sexy, bordélique — sous-entendus, mauvaise foi, autodérision. Jamais explicite, jamais de nudité, pas d'insulte visant un groupe.

## Prémisse (ancres fixées, le reste est libre)
- **Les Trois Gorets** : trio punk-rock fauché, trois potes HUMAINS, surnoms hérités du conte.
  - **Paille** — chanteur, grande gigue séductrice, lâche et charmeur. Crête rose.
  - **Bûche** — batteuse, cogne d'abord, lit la notice après. Baguettes, débardeur jaune.
  - **Brique** — bassiste, ex-videur, calme, pragmatique. Carrure, lunettes noires, cyan.
- **Le Loup** : Maître Leloup, promoteur immobilier. Pour les expulser de leur squat-local de répète, il a fait classer l'immeuble en **donjon en copropriété**.
- **Le Syndic** : le « système » LitRPG. Voix administrative passive-agressive qui note tout : niveaux, stats, compétences, succès, pénalités, charges. Affiché en encadrés vert acide.
- **Coach** : hologramme qui appelle par « fréquence » (écran radio à deux portraits, façon talkie d'espionnage) : **Coach Rillette**, ex-manager de hair-metal des années 80, mort-ou-presque, conseils douteux, tutoie tout le monde.
- **Niveau 1 : « Le Sous-Sol »** (cave, local poubelles, chaufferie). Boss final : **L'Huissier**, monstre en costard, tampon géant, PV d'expulsion.
- Le joueur dirige **un** goret à la fois (Bûche au niveau 1) ; les deux autres commentent et deviennent des **compétences** pendant le combat de boss.

## Mécanique (fixée)
- Salles fixes de **8 colonnes × 4 étages**, on change de salle en sortant par un bord. Pas de défilement.
- Déplacement **case par case** (logique sur grille, animation interpolée) : marcher, courir, sauter un trou (1 ou 2 cases), grimper sur le rebord du dessus, se laisser descendre, s'accroupir.
- Éléments : pics, dalle qui s'effondre, plaque de pression → grille, levier, potion (bière tiède = +1 PV), clé, porte à **rébus** (dessins + choix de réponse parmi 4), coffre de butin.
- Combat de boss = duel latéral simple (avancer, reculer, frapper, parer) + 3 compétences à recharge (une par goret) + habillage LitRPG complet (PV, niveau, dégâts chiffrés, notifications du Syndic, butin).
- Commandes tactiles : ◀ ▶ à gauche ; ▲ ▼ et ✊ (action) à droite. Clavier en plus.

## Direction artistique (ancres)
Couverture de roman pulp + affiche de concert punk sérigraphiée : aplats saturés, **contour noir épais**, trames de points (Ben-Day), lettrage penché, bulles « BAM », collage/scotch/fanzine photocopié.
Palette : noir `#111111`, crème `#FFF6E0`, rose fluo `#FF2E88`, jaune `#FFE600`, cyan `#00D4FF`, vert acide `#7CFF00` (réservé au Syndic / LitRPG), rouge `#E8112D` (danger).

## Contraintes techniques (voir AGENTS.md à la racine)
- Jeu final : `trois-gorets/index.html` (un seul fichier de code, < 250 Ko), vanilla, zéro requête externe (seuls les fichiers locaux facultatifs de `media/`), canvas 2D, pas de flou ni d'ombre portée, téléphones d'entrée de gamme.
- Écran portrait 320–430 px de large. Zone de jeu logique **320 × 320** (case = **40 × 80**, personnage ≈ 28 × 56), bandeau haut 40 px (PV, niveau), zone basse (dialogue/radio + commandes).
- Budgets : graphismes ≤ 45 Ko, textes ≤ 20 Ko, moteur ≤ 75 Ko.
- Texte du jeu en français, court. Code et commentaires en anglais.
- Couleur jamais seule : tout état porte aussi un symbole ou un mot.

## Livrables (chacun dans son seul dossier)
- DA → `trois-gorets/docs/da/`
- Scénario → `trois-gorets/docs/scenario/`
- Graphisme → `trois-gorets/docs/gfx/`
