# gfx3 : bibliothèque graphique illustrée (autonome, sans v1)

`<script src="gfx.js">` puis `GFX.ready.then(...)`. Images : `window.TG_MEDIA?.[fichier] || 'media/'+fichier`.
Régénérer : `python3 art/tools/build.py` (Pillow, numpy, scipy). Captures : servir le dossier puis `node art/tools/shoot.js`.

## Géométrie
`GFX.geom` : 360x420, 6 colonnes x 3 étages, case 60x140, dessus de dalle à `y = étage*140 + 124` (`FLOOR`).

## API
- `GFX.ready` (promesse), `GFX.progress` (0 à 1), `GFX.manifest` (sprites et nombre d'images).
- `GFX.sprite(ctx, nom, image, x, ySol, gauche)` : nom = `perso.pose`.
- `GFX.tile(ctx, nom, col, étage, variante)` ; tuyaux : appeler `GFX.tile(ctx,'pipe',col,étage,0)` sans scale.
- `GFX.deco(ctx, id, x, yBase, échelle)` : ancre bas-centre ; `laundry` et `lantern` ancre haut-centre. `GFX.decoIds`.
- `GFX.portrait`, `GFX.backdrop`, `GFX.fx` (bam, crac, aie, splotch, dust, spark, damage, scan).

## Noms
- Héros et boss : buche, paille, brique, huissier. Ennemis : rat, zombie, ratm, ratf, limace.
- Locataires (`idle` : 0 neutre, 1 parle ; regard à droite) : kunoichi, oni, bunny, mecano, host, biker.
- Fonds : cave, cave2, poubelles, chaufferie, arene, cabaret, ruelle.
- Fouillis : pizza cans mattress amp laundry trolley cone ramen neonheart lavalamp gacha vending lantern
  luckycat ashtray disco vinyls spray duck cactus.

## Portraits et bustes
`GFX.portrait` : buche paille brique coach syndic huissier leloup (alias loup) kunoichi oni bunny mecano host biker.
`media/busts/<id>.webp` (environ 600 px, transparent) : tous les précédents sauf syndic ; coach garde sa lueur.

## Fichiers
`planche.html` (tout), `salle.png`, `arene.png`, `cabaret.png`, `ui.png`, `dialogue.png`, `ui.md` (CSS), `scenes.js`.
