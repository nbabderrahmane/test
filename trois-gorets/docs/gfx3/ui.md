# UI illustrée : copier-coller (images `media/ui/*.webp`, taille = 2 x l'usage)

Charger `fonts.css` (Bangers, Permanent Marker, Special Elite en data URI, généré par `art/tools/build.py`).
Adapter le préfixe `media/ui/` au chemin de la page.

```css
.frame  { box-sizing:border-box; border-style:solid; border-color:transparent; }
.plaque { border-width:22px 26px; border-image:url(media/ui/plaque.webp) 70 80 fill stretch; color:#FFE600; }       /* barre haute */
.paper  { border-width:42px 40px; border-image:url(media/ui/panel-paper.webp) 112 108 fill stretch; color:#111; }   /* panneau */
.strip  { border-width:18px 24px; border-image:url(media/ui/strip-paper.webp) 46 56 fill stretch; color:#111; }     /* réplique */
.form   { border-width:30px 26px; border-image:url(media/ui/form-syndic.webp) 84 72 90 fill stretch; color:#7CFF00; } /* Syndic */
.label  { border-width:16px 22px; border-image:url(media/ui/label-pink.webp) 56 66 fill stretch; color:#FFF6E0; }   /* étiquette */
.ticket { border-width:14px 22px 14px 68px; border-image:url(media/ui/ticket.webp) 40 50 40 150 fill stretch; color:#111; }
.belt   { width:230px; height:52px; background:url(media/ui/belt.webp) center/contain no-repeat; }
.bubble { width:240px; height:237px; background:url(media/ui/bubble.webp) center/contain no-repeat; color:#111; }
.shout  { width:200px; height:197px; background:url(media/ui/shout.webp) center/contain no-repeat; color:#111; }
h1,.t   { font-family:Bangers,Impact,sans-serif; letter-spacing:1px; }
body    { font-family:'Special Elite',monospace; }
/* touch controls: cible >= 44 px, the art is the button */
.ctl    { border:0; padding:0; background:transparent center/contain no-repeat; touch-action:manipulation; }
.ctl:active { transform:scale(.92); }
#left { width:76px; height:77px; background-image:url(media/ui/btn-left.webp); }
#right{ width:76px; height:78px; background-image:url(media/ui/btn-right.webp); }
#up   { width:58px; height:60px; background-image:url(media/ui/btn-up.webp); }
#down { width:52px; height:54px; background-image:url(media/ui/btn-down.webp); }
#fist { width:90px; height:92px; background-image:url(media/ui/btn-fist.webp); }
```

- Autres images : `badge-yellow|pink|cyan` (boutons ronds à texte, 108 px, ajouter symbole ✓ / ✗), `heart`, `heart-empty`,
  `cap`, `pick`, `pin`, `skull`, `bolt`, `lock`, `coin`, `star` (icônes 28 à 40 px), `radio` (200 px).
- Écran de la radio (holo du coach) : canvas en absolu à left 12.6 %, top 47.2 %, width 48.6 %, height 36.6 %.
- Bustes dialogue : `media/busts/<id>.webp` (kunoichi, oni, bunny, mecano, host, biker), voir `dialogue.html`.
- Maquettes testées : `ui.html` (plaque, paper, strip, form, label, contrôles, radio) et `dialogue.html`.
  ticket, belt, bubble, shout : découpes vérifiées, marges à ajuster à l'usage.
