# Librairie graphique `gfx.js` (global `GFX`)

Dessins originaux, 100 % canvas 2D, sans image ni réseau. Coller le fichier tel quel dans `index.html`.

## API
Le contexte doit déjà être mis à l'échelle en coordonnées logiques (salle 320×320, case 40×80).
- `GFX.init(dpr)` : résolution plafonnée à 2. Rend Bûche, le rat, les tuiles, les effets et le fond `cave` ; le reste en tâches de 16 ms ou au premier usage. `GFX.initMs` donne la durée.
- `GFX.warmAll()` : rend tout le reste d'un coup (écran de chargement, avant le boss).
- `GFX.sprite(ctx, 'qui.anim', frame, x, y, flip)` : (x, y) = pieds. `qui` seul = `idle` (`walk` pour le rat). Les personnages regardent à droite ; `flip` = gauche. `frame` boucle si `loop`, sinon reste sur la dernière image.
- `GFX.tile(ctx, nom, col, row, variant)` : sol à `y = row*80 + 68`.
- `GFX.portrait(ctx, who, x, y, taille, talking)` : la bouche s'anime seule, redessiner en boucle.
- `GFX.backdrop(ctx, theme)` : `cave`, `poubelles`, `chaufferie`, `arene`.
- `GFX.fx(ctx, nom, x, y, t, opt)` : `t` en secondes depuis le début ; renvoie `false` une fois fini.
- `GFX.manifest[qui][anim]` = `{frames, fps, loop}`.

## Sprites (animation:images)
- `buche` : idle:2 walk:4 run:4 jump:3 hang:1 climb:3 crouch:1 fall:2 hit:1 strike:3 parry:1 dead:1
- `paille`, `brique` : idle:2 cheer:2 skill:2
- `huissier` : idle:2 walk:4 windup:2 slam:2 stunned:2 hit:1 dead:1
- `rat` : walk:2 dead:1

Jump : 0 appel, 1 en l'air (le moteur fait l'arc), 2 réception.
Hang et climb : (x, y) reste le point des pieds, mains vers `y - 65` (hang) ; le moteur déplace y pendant climb.
Strike : l'impact est l'image 2, portée ≈ 36 px. Slam : impact à l'image 1, portée ≈ 55 px.

## Tuiles (nom : variantes)
Avec dalle : `floor` 0-2 ; `ledge` 0 bord droit, 1 bord gauche ; `spikes` 0 rentrés, 1 sortis ; `loose` 0 intacte, 1 fissurée, 2 tombée ; `plate` 0 haute, 1 enfoncée ; `pillar` 0 ; `wall` 0-2 (case pleine).

Sans dalle (poser `floor` dessous) : `gate` 0 fermée à 3 ouverte ; `lever` 0 (O), 1 (I) ; `door-rebus` 0 fermée, 1 ouverte ; `exit` 0 ; `torch` ou `neon` 0 allumé, 1 éteint ; `chest` 0 fermé, 1 ouvert ; `potion` 0 ; `key` 0 ; `poster` 0-2 ; `pipe` 0 horizontal, 1 vertical ; `bin` 0.

## Portraits
`buche` `paille` `brique` `coach` `syndic` `huissier` `leloup`

## Effets
`bam` `crac` `aie` (0,6 s) ; `dust` (0,35 s) ; `spark` (0,3 s) ; `damage` (0,9 s, `opt` = dégâts ; négatif = soin ; texte accepté) ; `scan` (continu, `opt` = côté du carré centré en x, y).

## Mesures (Chromium headless, processeur bridé)
- `init(2)` : 29 ms sans bridage, ≈ 135 ms à ×4, ≈ 180 ms à ×6 (au-dessus des 150 ms visées). Pas mesuré sur un vrai téléphone.
- Poids : 45 512 octets (45 Ko = 46 080), non minifié, indenté par tabulations.

`planche.html` affiche tout ; `planche.png` et `salle.png` en sont les captures.
