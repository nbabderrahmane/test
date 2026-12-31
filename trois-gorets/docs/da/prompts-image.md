# Les Trois Gorets — prompts pour générateur d'images

Usage : visuels de communication et de référence (affiche, fiche de présentation, planche d'ambiance). **Aucune de ces images n'entre dans le jeu** : le jeu est dessiné en canvas, sans image externe (AGENTS.md, règle 1).

Règles de rédaction : style décrit par techniques, aucun nom d'artiste, d'œuvre, de marque ou de groupe. Les personnages sont des **humains adultes**, pas des cochons. Texte dans l'image : le moins possible (les générateurs l'écrivent mal) ; le titre est reposé à la main ensuite.

## Bloc de style commun (à coller en tête de chaque prompt)

```
Three-colour screen print poster on cream paper, slightly misregistered ink layers, coarse halftone dot shading, thick uneven black ink outline, flat saturated colours only, strict limited palette: black #111111, cream #FFF6E0, hot pink #FF2E88, yellow #FFE600, cyan #00D4FF, small accents of red #E8112D. Pulp paperback cover composition crossed with a photocopied punk fanzine: torn paper edges, strips of yellow masking tape, photocopy grain, hand-cut collage shapes, tilted bold condensed lettering blocks left blank. No gradients, no soft shadows, no 3D, no photorealism.
```

## Prompt négatif commun

```
photorealistic, 3D render, CGI, soft gradient, airbrush, glow, lens flare, blur, depth of field, drop shadow, pastel colours, muted colours, watercolour, anime, manga, chibi, pig, pig snout, animal ears, anthropomorphic animal, furry, child, teenager, nudity, lingerie, gore, blood, weapon pointed at viewer, real person likeness, celebrity, band logo, brand logo, existing character, existing franchise, watermark, signature, caption, garbled text, extra fingers, extra limbs, deformed hands, low resolution, jpeg artefacts
```

## 1. Affiche / couverture du jeu — 9:16

```
[STYLE BLOCK] Vertical 9:16 pulp cover. Low-angle view up a grimy basement stairwell drawn in black and grey halftone. In the foreground three adult punk rock musicians, friends, striding toward the viewer with cocky grins: on the left a tall lanky male singer with a tall hot pink mohawk, sleeveless torn shirt, microphone cable wrapped around his fist; in the centre a compact athletic woman drummer with two black hair buns, yellow tank top, a drumstick in each hand, mid-swing; on the right a broad-shouldered calm bassist with black wraparound sunglasses and a cyan jacket, bass guitar slung on his back. Behind them, filling the top third, the huge looming silhouette of a monster in a business suit raising a giant rubber stamp like a hammer, red tie, face hidden in shadow. Yellow lightning bolt shapes and a jagged yellow impact burst behind the trio. Cyan halftone sky, hot pink diagonal band across the lower third. Large empty banner area at the top for a title, small empty sticker shape bottom right. Energetic, cheeky, messy, slightly sexy attitude, fully clothed.
--ar 9:16
```

## 2. Portrait de groupe des trois — 4:5

```
[STYLE BLOCK] Group portrait, 4:5, shot like a band promo photo pasted on a rehearsal room wall with yellow tape at the corners. Three adult punk rock friends leaning on each other in front of a wall of torn gig flyers rendered as blank halftone rectangles. Left: tall thin male singer, tall hot pink mohawk, smug seductive half smile, one eyebrow raised, pink as his only colour. Centre: short muscular woman drummer, two black hair buns, yellow tank top, crossed drumsticks resting on her shoulders, daring stare, yellow as her only colour. Right: massive quiet bassist, former bouncer build, black wraparound sunglasses, arms folded, cyan jacket, cyan as his only colour. Each figure reads as a distinct silhouette: tall spike, compact with two sticks, wide rectangle. Skin left as bare cream paper. Black checkerboard strip along the bottom edge. Humorous, confident, scruffy.
--ar 4:5
```

## 3. Le boss : L'Huissier — 3:4

```
[STYLE BLOCK] Full-body monster portrait, 3:4, three-quarter view, low angle. A towering bailiff creature in a rigid black business suit two sizes too tight, grey halftone skin, far too many small square teeth in a polite administrative smile, tiny round glasses, slicked hair, narrow red tie flying sideways. His right arm ends in an enormous wooden-handled rubber stamp, inked red on the underside, raised to slam down. His left hand pinches a long eviction notice that unrolls to the floor as a blank paper ribbon. Sheets of blank paper swirl around him. Background: boiler room pipes in black and grey halftone, red diagonal warning band, one jagged cream impact burst behind his head. Red and black dominate, no pink, no yellow on the creature. Menacing but comic, bureaucratic, absurd.
--ar 3:4
```

## 4. Le coach hologramme : Coach Rillette — 1:1

```
[STYLE BLOCK] Square bust portrait displayed on an old two-way radio screen. A washed-up 1980s glam metal band manager, adult man around sixty, enormous teased black permed mane, hot pink bandana, mirrored aviator sunglasses, horseshoe moustache, open satin jacket with huge shoulder pads, pointing at the viewer with a ringed finger and a salesman grin. He is a flickering hologram: the figure is printed in cream line art over a dark green screen, crossed by evenly spaced horizontal scan lines, with one horizontal slice of the image shifted sideways as a glitch. Dark green #0B2A14 background, mid green #1F7A3A halftone dots, hot pink only on the bandana. Thick cream frame around the screen, small level-meter bars at the side, a small lightning bolt icon in one corner. Monochrome green terminal look combined with thick black ink outlines. Funny, sleazy, warm.
--ar 1:1
```

## Contrôle avant d'accepter une image

1. Trois humains adultes, habillés, aucun groin ni oreille d'animal.
2. Chaque goret tient dans **sa** couleur (rose, jaune, cyan) ; le vert acide `#7CFF00` n'apparaît nulle part (réservé au Syndic).
3. Contour noir épais et trame visibles à la taille d'une vignette de 120 px de large.
4. Aucun texte lisible généré, aucun logo, aucune ressemblance avec une personne, un groupe ou un personnage existants. En cas de doute : on jette.
5. Les silhouettes se distinguent en noir pur (test : seuil à 50 %).
