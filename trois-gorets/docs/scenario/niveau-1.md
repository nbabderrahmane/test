# Niveau 1 — « Le Sous-Sol »

Héroïne jouée : **Bûche**. Paille et Brique commentent (`barks`), puis deviennent des compétences au boss.
Neuf salles (sept numérotées, la 4 bis et la 5 bis) de 8 colonnes × 4 étages, de gauche à droite. Durée visée : 3 minutes, boss compris.
Tous les textes cités sont dans `contenu.json` ; les identifiants entre parenthèses y renvoient.

## Règles du niveau (décisions de scénario)
- **PV** : 5 au départ. Tessons, vapeur, chute de 2 étages : −1 PV. Chute de 3 étages ou PV à 0 : décès.
- **Décès** : jamais punitif. Reprise à l'entrée de la salle, PV pleins, un message `death` tiré dans l'ordre d01→d10.
- **Charges** : compteur en euros, affiché dans le bandeau. Il monte du champ `fee` de chaque notification du Syndic.
  Il ne bloque jamais rien. C'est le score inversé et le texte de partage.
- **Niveaux** : montées scriptées, pas de calcul d'XP. Niveau 2 à l'ouverture du coffre (salle 5) ou, à défaut,
  à la porte de l'arène ; niveau 3 à la mort du boss. Chaque montée : PV max +1 et PV remis au maximum.
- **Rébus** : une mauvaise réponse grise ce choix, coûte 10 € de charges, jamais de PV. On réessaie tout de suite.
  Le bouton « Indice » affiche `hint` et les `label` sous les dessins. Pas de limite d'essais.
- **Aucun hasard** dans ce niveau : rébus fixes, boss à cycle fixe, critique au 4e coup. Seule exception, facultative :
  le quitte ou double de la croupière, tiré du générateur à graine.

## Déclencheurs (`trigger`)
`roomN:enter` à l'entrée ; `roomN:<élément>` quand l'élément devient visible à 2 cases (une seule fois) ;
`first:<geste>` au premier geste ; nom d'élément seul (`beer`, `spikes`, `fall`…) à chaque occurrence ;
`idle:20` / `idle:40` en secondes d'inactivité ; `death`, `boss:*`, `end`.
Un appel radio met le jeu en pause et se passe avec « Passer ». Chaque appel ne sonne qu'une fois par partie.

## Légende des plans (indicatifs, étage 4 en haut)
`=` sol · `.` vide · `B` départ (les salles 2 à 7 s'ouvrent à gauche, étage 1) · `>` sortie · `^` tessons · `~` dalle fissurée · `o` plaque · `#` grille
`T` tuyau bas · `b` bière · `Z` zombie · `S` limace · `M` / `F` rats de cabaret · `N` locataire · `k` clé · `R` porte à rébus · `L` levier · `v` jet de vapeur · `C` coffre

---

## Salle 1 — La cave à vin (vide)
```
4  B = . . . . . .
3  . . = = . . . .
2  . . . . = = . .
1  = = = = = = = >
```
- **On apprend** : marcher (◀ ▶), se laisser descendre d'un rebord (▼). Aucun danger.
- **Obstacle** : un escalier de trois rebords. Impossible de se faire mal.
- **Gag** : les casiers à bouteilles sont vides, sauf un mot : « Merci. — Paille ».
- **Radio** : `r01` (marcher) à l'entrée, `r02` (descendre) au premier bord.
- **Syndic** : `s01` bienvenue (40 €), `s02` fiche de Bûche, `s03` « Premier pas ».

## Salle 2 — Les casiers des locataires
```
4  . . . . . . . .
3  . . . . . b N .
2  . = = . = = . .
1  = = = = = = = >
```
- **On apprend** : sauter un trou d'une case (▲ en marchant), grimper sur un rebord (▲ dessous).
- **Obstacle** : on grimpe à l'étage 2, où attend un trou d'une case. Tomber dedans ne coûte rien :
  on atterrit un étage plus bas et on regrimpe. La bière, un rebord plus haut, est facultative.
- **Gag** : PV déjà pleins, donc le Syndic répond `s08` « Bière en trop ». Première vanne gratuite du jeu.
- **Radio** : `r03` (saut), `r04` (grimper, bière).
- **Syndic** : `s04` « Saut », `s05` « Grimpette », `s08`.

## Salle 3 — Le local poubelles
```
4  . . . . . . . .
3  . . . . . . . .
2  . = o . . . . .
1  = = = ^ = T = #>
```
- **On apprend** : les tessons (premier danger), la plaque qui ouvre la grille, s'accroupir (▼) sous le tuyau.
- **Obstacle** : la grille ferme la sortie. La plaque est un étage plus haut, à gauche ; une fois pressée, la grille reste ouverte.
  Puis un saut par-dessus les tessons et un passage accroupi.
- **Gag** : les tessons sont les bouteilles du groupe. Paille s'excuse, Brique reconnaît le millésime.
- **Radio** : `r05` (plaque), `r06` (tessons), `r07` (s'accroupir).
- **Syndic** : `s09` plaque (6 €), `s10` tessons (5 €), `s06` « Profil bas ».

## Salle 4 — Le local à vélos (sans vélo)
```
4  . . . . . . . .
3  . . . . . . . .
2  . = ~ ~ = k N .
1  = = = S = = = R>
```
- **On apprend** : la dalle qui s'effondre, ramasser avec ✊, la porte à rébus.
- **Obstacle** : deux dalles fissurées à l'étage 2 mènent à la clé. Elles tombent après le passage :
  on redescend alors par la droite. Tomber avec elles ne coûte rien (un seul étage) et n'empêche rien :
  la clé reste accessible en grimpant par la droite.
- **Limace n° 1 (tutoriel de l'écrasement)** : une limace de charme rampe à l'étage 1, juste sous les dalles
  fissurées, entre les colonnes 3 et 4. Elle barre le bas : au contact latéral, −1 PV (`s36`). En passant par le haut,
  la dalle lui tombe dessus : « SPLOTCH », `s33` puis `s35`. On peut aussi lui sauter dessus. Appel `r22` à sa vue.
- **Rébus 1 (fixe)** : `balai` — 🎾 balle + 🥛 lait. C'est le plus évident de la banque.
- **Gag** : `s12` « Une dalle a cédé sous votre charisme. Réfection : 30 € ». Bûche veut cogner la porte (`r10`).
- **Radio** : `r08` (dalle), `r09` (clé, ✊), `r10` (rébus).
- **Syndic** : `s12`, `s13` clé (12 €), `s15` / `s16` selon la réponse.

## Salle 4 bis — La Ruelle du Sous-Sol Levant (marché de nuit, ouvert le jour)
```
4  . . . . . . . .
3  . . . . . . . .
2  . . . = N = . .
1  = = = = = = = >
```
Libellés : `ui.alleyName`, `ui.alleySub`. Déclencheurs préfixés `alley:`. Salle de passage, **sans aucun danger** :
une respiration entre la première porte à rébus et la chaufferie.
- **On apprend** : parler à un locataire (✊ à côté de lui, bouton `ui.talk`). Appel `r23` au premier locataire croisé.
- **Décor** : un couloir de cave déguisé en ruelle. Lanternes rouges sur les tuyaux, étals en cagettes, câbles partout.
  Objets de `fouillis` conseillés ici : `lantern`, `gacha`, `vending`, `luckycat`, `ramen`, `neonheart`.
- **Locataire** : Mademoiselle Banco (`bunny`) tient une table de jeu sur l'estrade de l'étage 2, hors du chemin.
- **Gag** : le distributeur de capsules ne donne que des limaces. Le chat porte-bonheur salue ; personne ne répond.
- On traverse à plat, de gauche à droite. Rien n'oblige à monter sur l'estrade.

## Salle 5 — La chaufferie
```
4  . . . . . . . .
3  . . . . . . . .
2  . L N . . = C .
1  = = = v = Z = R>
```
- **On apprend** : le levier (✊), le saut de deux cases avec élan, le coffre.
- **Obstacle** : un jet de vapeur barre le bas. Le levier, un étage plus haut à gauche, le coupe pour de bon.
  Le coffre est au-delà d'un trou de deux cases à l'étage 2. Rater le saut fait tomber d'un étage, sans dégât.
- **Le coffre est facultatif** mais visible depuis le bas. Il faut la clé de la salle 4, impossible à manquer :
  elle est sur le chemin de la porte à rébus.
- **Zombie racoleuse** : elle patrouille l'étage 1 entre les colonnes 5 et 7, après la vapeur. Contact : −1 PV (`s41`).
  Deux coups de ✊ la démontent (`s42`) ; elle se remonte si on quitte la salle. On peut l'éviter par l'étage 2
  et redescendre derrière elle, côté coffre. Appel `r19` à sa vue. Elle interpelle Bûche (`bestiaire.zombie.taunts`).
- **Porte du cabaret (rébus fixe)** : `rateau` — 🐀 rat + 💧 eau. Un néon rose clignote au-dessus : « GRUY RE P LACE ».
- **Butin** : Baguettes cloutées, +1 dégât au boss (`s19`). Puis `s20` « NIVEAU 2 ! ».
- **Gag** : `r11`, le sous-entendu de Paille coupé net par Brique. `r13`, le Coach veut 15 % de deux baguettes.
- **Radio** : `r11` (levier), `r12` (saut long), `r13` (coffre).
- **Syndic** : `s17` levier, `s18` vapeur (8 €), `s14` si coffre sans clé, `s19`, `s20`.

## Salle 5 bis — Le Gruyère Palace (cabaret non déclaré)
```
4  . . . . . . . .
3  . . . . . . . .
2  N = . . . . . .
1  = = = M = F = >
```
Libellés : `ui.cabaretName`, `ui.cabaretSub`. Déclencheurs préfixés `cabaret:` ; la numérotation des autres salles
ne change pas (`room6:*` reste le couloir des compteurs).
- **On apprend** : lire un coup télégraphié, reculer, punir. C'est la répétition générale du duel contre l'Huissier.
- **Obstacle** : deux rats de cabaret, immobiles sur une scène en palettes, barrent le sol plat.
  D'abord **Rongeur Fatal** (`rat-m`, colonne 4), puis **Miss Mimolette** (`rat-f`, colonne 6).
  Cycle fixe : deux temps de danse → télégraphe d'un temps avec « ! » (queue levée pour lui, jambe levée pour elle)
  → coup sur la case devant (−1 PV) → pose d'un temps, bras en l'air : c'est la fenêtre pour cogner.
  Deux coups de ✊ = K.-O. (`s39`, puis `s40` au second). Aucun moyen de contourner : il faut les battre.
- **Pourboire obligatoire** : marcher sur leur case sans les avoir battus repousse Bûche d'une case et coûte 20 €
  (`s37`), sans perte de PV. On ne peut donc pas rester coincé, seulement s'endetter.
- **Gags** : taxe de séjour à l'entrée (`s38`, 9 €). Public : trois chaises vides et un compteur d'eau.
  Boule à facettes faite d'un couvercle de poubelle. Rester 20 s sans bouger : `s43` « Fidèle cliente » (15 €).
  Paille veut « juste parler » à la danseuse ; Brique le coupe ; le Coach avoue avoir encore la marque (`r21`).
- **Radio** : `r20` à la vue du danseur, `r21` à la vue de la danseuse.
- **Syndic** : `s38`, `s37`, `s39`, `s40`, `s43`.
- **Ton** : c'est un numéro de cabaret raté, pas un numéro osé. Costumes à paillettes, nœud papillon, boa ;
  rien n'est dévoilé. On rit du Syndic qui facture le frôlement, pas des artistes.

## Salle 6 — Le couloir des compteurs
```
4  . . . . . . . .
3  . . . . . . . .
2  . = ~ N b . . .
1  = = ^ = ^ S = R>
```
- **On apprend** : rien de neuf. On enchaîne dalle, tessons et saut, sans aide.
- **Obstacle** : par le haut, la dalle tombe sur les tessons si on traîne ; par le bas, deux sauts de tessons.
  La bière est sur le trajet du haut : dernier soin avant l'arène.
- **Limace n° 2** : elle rampe à l'étage 1 entre les colonnes 6 et 7, devant la porte. Sans aide cette fois :
  on lui saute dessus en descendant de l'étage 2 (SPLOTCH offert) ou par-dessus le dernier tesson.
- **Rébus 3 (fixe)** : `tampon` — ⏳ temps + 🌉 pont. Il annonce l'arme du boss.
- **Gag** : `r14`, appel sans consigne (« Tu sais pourquoi je suis hologramme ? »). Les compteurs tournent tous
  très vite ; une étiquette indique « Vous ».
- **Radio** : `r14` à l'entrée, `r15` devant la porte (commandes du duel).
- **Syndic** : `s23` point de reprise une fois la porte ouverte.

## Salle 7 — Le bureau provisoire (arène)
```
4  . . . . . . . .
3  . . . . . . . .
2  . . . . . . . .
1  = = = = = = = =
```
Sol plat, un bureau pliant, une plante en plastique. Deux limaces de charme traversent lentement le fond de l'arène
en phases 2 et 3 : décor vivant, elles n'engluent pas. Quand le tampon s'abat sur l'une d'elles : SPLOTCH et `s44`
(une seule fois). Trois écrasements dans la partie, tous auteurs confondus sauf l'Huissier : `s34`. Bûche entre à gauche, l'Huissier attend à droite.
`s24`, `s25`, puis `r16` (les trois compétences).

---

## Les locataires (fiches dans `contenu.json` → `locataires`)
Six adultes, la trentaine, dessinés façon manga. Ils sont glamour par l'attitude et la repartie, jamais par ce qu'on montre.
Ce sont eux qui mènent : Paille drague et se prend un râteau à chaque fois, Brique reste de marbre, Bûche va droit au but.

| Locataire | Salle | Où (hors chemin obligatoire) | Service | Prix |
|---|---|---|---|---|
| Capitaine Gomina (`biker`) | 2 | étage 3, à côté de la bière | `shield` : encaisse le premier coup reçu au boss | 0 € |
| Monsieur Velours (`host`) | 4 | étage 2, au fond après la clé | `hint` : donne la réponse de la prochaine porte à rébus | 15 € |
| Mademoiselle Banco (`bunny`) | 4 bis | estrade de l'étage 2 | `gamble` : quitte ou double sur les charges | 0 € |
| Clé-de-Douze (`mecano`) | 5 | étage 2, à droite du levier | `dmg` : +1 dégât, cumulable avec le coffre | 25 € |
| Dame Braise (`oni`) | 5 bis | bar de l'étage 2, à gauche | `beer` : +1 PV | 7 € |
| Miso Kagé (`kunoichi`) | 6 | étage 2, accrochée au plafond près de la bière | `heal` : +2 PV | 0 € |

**Règles communes**
- Un locataire ne bloque jamais : on passe à travers, et aucun n'est sur le chemin obligatoire. Tous sont facultatifs.
- ✊ à côté de lui ouvre le dialogue plein écran, grand portrait : une réplique de `greet` (dans l'ordre, en boucle),
  les quatre répliques de `talk` la première fois seulement, puis `offer` avec les boutons `ui.yes` / `ui.no`.
- Oui : `accept`, effet, encadré du Syndic (`s45` à `s52`), prix ajouté aux charges. Non : `decline`, on peut revenir.
- Chaque service ne sert qu'une fois par partie ; ensuite le locataire répond `done`.
- Les charges ne bloquent rien : on peut toujours accepter, on s'endette seulement.
- `hint` : `{answer}` est remplacé par la réponse de la prochaine porte non ouverte ; le bon choix est ensuite surligné.
- `gamble` : seul tirage du niveau, tiré du générateur à graine de la partie. Gagné : charges remises à 0 (`s48`).
  Perdu : charges doublées (`s49`). Le test de gain du niveau n'en dépend pas : il peut refuser ou fixer la graine.
- `shield` : au premier coup qui toucherait Bûche dans l'arène, Gomina surgit, prend le tampon, repart en boitant.
- Le Coach a managé Gomina, « enfin, sa banane » (`r24`, à sa vue).

## Le fouillis (`contenu.json` → `fouillis`)
Vingt objets de décor, sans effet de jeu, à semer partout : le squat a débordé dans la cave. Quand Bûche passe devant
un objet pour la première fois, le goret indiqué par `who` lâche le `quip` en bulle courte, sans arrêter le jeu.
Trois ou quatre objets par salle au plus ; jamais deux bulles à la fois ; une bulle ne recouvre ni piège ni télégraphe.

## Bestiaire du niveau (fiches dans `contenu.json` → `bestiaire`)
| Ennemi | PV | Danger | Comment s'en défaire | XP |
|---|---|---|---|---|
| Zombie racoleuse | 2 | contact : −1 PV | deux coups de ✊ | +5 |
| Rongeur Fatal / Miss Mimolette | 2 | coup annoncé : −1 PV ; frôlement : 20 € | deux coups de ✊ après le coup | +5 chacun |
| Limace de charme | 1 | contact latéral : −1 PV | sauter dessus ou faire tomber une dalle | +5 |

Les Baguettes cloutées (2 dégâts) abattent zombie et rats en un coup : c'est la récompense du coffre.
Chaque ennemi lance une réplique de `taunts` à l'approche (dans l'ordre, en boucle) et une de `death` à sa défaite.
Son `loot` s'affiche en encadré du Syndic au premier vaincu de chaque espèce, sans effet de jeu.
L'XP est d'habillage : les montées de niveau restent scriptées.

## Le combat : L'Huissier

**Maître Constat, commissaire de justice de palier.** Niveau 5, **20 PV**. Duel latéral sur une rangée de 8 cases.

### Stats de départ de Bûche
| | |
|---|---|
| Niveau | 2 (ou 1 sans le coffre : la porte de l'arène donne alors le niveau 2) |
| PV | 6 / 6 |
| Dégâts | 1 par coup, **2 avec les Baguettes cloutées** |
| Critique | chaque 4e coup porté : dégâts doublés (`s28`). Elle est batteuse : elle compte en quatre temps. |
| Parade | ▼ maintenu : annule un coup de tampon venu de face |

### Commandes du duel
◀ ▶ avancer / reculer · ✊ frapper la case devant · ▼ parer (et se baisser) · ▲ sauter sur place.
Trois boutons ronds, un par goret, avec le portrait, un anneau de recharge et le mot « Prêt ».

### Phase 1 — « Signification » (20 → 13 PV)
- **Cycle** : il avance d'une case → lève le tampon, « ! » au-dessus de la tête (1 temps) → frappe la case devant
  (−1 PV) → le tampon reste coincé au sol (1 temps) → il l'arrache et recommence.
- **Réponse** : parer ou reculer d'une case, puis cogner pendant qu'il tire sur son tampon.
- **Humour** : chaque coup paré laisse au sol la marque « CERTIFIÉ CONFORME ». Il annonce ses coups en jargon.

### Phase 2 — « Recommandés » (12 → 6 PV)
- **Cycle** : il recule à trois cases, lèche une enveloppe (télégraphe, 1 temps) et la lance.
  Lettre **haute** (se baisser, ▼) puis lettre **basse** (sauter, ▲), toujours dans cet ordre.
  Après deux lettres, il revient au contact pour un cycle de tampon.
- **Réponse** : esquiver les deux lettres, puis punir le tampon coincé comme en phase 1.
- **Humour** : une lettre esquivée est « réputée reçue quand même » (`s29`). Il a de plus en plus mal à la langue.

### Phase 3 — « Expulsion » (5 → 0 PV)
- **Cycle** : cravate nouée en bandeau, « !! » (1 temps), **deux** coups de tampon d'affilée, puis il s'essouffle
  pendant 2 temps en regardant sa montre.
- **Réponse** : parer deux fois (ou reculer de deux cases), puis frapper deux fois.
- **Humour** : il est en retard pour son rendez-vous de 14 h. `r17` : le Coach se souvient de 87, Bûche le coupe.

Un « temps » dure environ 0,6 s. Les cycles sont fixes : aucun tirage au sort.

### Les trois compétences (toutes prêtes au début du combat)
| Goret | Nom | Effet | Recharge |
|---|---|---|---|
| Bûche | **Solo de 12 minutes** | 4 dégâts, à n'importe quelle distance | 12 s |
| Paille | **Sérénade gênante** | +2 PV (« par pure gêne ») | 15 s |
| Brique | **Pas sur la liste** | boss étourdi 3 s, il cherche son nom sur la liste | 18 s |

Lecture stratégique voulue : étourdir en phase 3, placer le solo sur un boss étourdi, garder la sérénade pour la fin.

### Habillage LitRPG pendant le combat
- Barre de PV du boss avec nom, niveau et phase. Chiffres de dégâts qui sautent au-dessus des têtes.
- Une ligne de journal par action, tirée de `boss.combatLog` selon le champ `on`, en alternant les gabarits.
  `{who}` = « Bûche » ou « L'Huissier » ; `{dmg}` = dégâts, PV rendus ou secondes d'étourdissement.
- Changement de phase : provocation (`taunt`) + encadré du Syndic (`s29`, `s30`).

### Fin
- **Victoire** : `boss.victory` (5 cases), `s31` « NIVEAU 3 ! », écran de butin, puis `s32` l'appel de charges.
- **Défaite** : `boss.defeat` (3 cases), bouton « Rappel ! », reprise à l'entrée de l'arène, PV pleins,
  compétences rechargées. Les charges restent : mourir coûte, mais ne retire rien.

### Butin (les quatre objets sont donnés, du plus commun au légendaire)
| Rareté | Objet | Description |
|---|---|---|
| Commun | Agrafeuse de fonction | Vide, comme le frigo. Fait « clac » de façon très satisfaisante. |
| Peu commun | Carnet de PV vierges | Pour verbaliser vos amis. Ou écrire des paroles. Même niveau. |
| Rare | Cravate de l'Huissier | +1 Sérieux. Se porte en bandeau dès la troisième bière. |
| Légendaire | Tampon « PAYÉ » | Sans effet sur les factures. Très efficace sur les fronts. |

La rareté s'affiche en toutes lettres à côté de la couleur (règle « couleur jamais seule »).

## Les six rébus en réserve
`delit`, `poteau`, `rate`, `vainqueur`, `louange`, `potdevin` : pour les niveaux suivants.
Portes du niveau 1, dans l'ordre : `balai` (salle 4), `rateau` (cabaret), `tampon` (arène).
Un même dessin se lit toujours de la même façon dans toute la banque (🍯 = pot, 🍷 = vin).
