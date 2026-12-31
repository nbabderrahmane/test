# Les Trois Gorets — bible de direction artistique

Cadre : `../BRIEF.md` et `/AGENTS.md`. Valeurs prêtes à coller : `tokens.json`. Motifs et code : `motifs.md`. Preuve à l'écran : `apercu.html` / `apercu.png`. Unités : pixels logiques, espace de 320 de large.

## 1. Cinq principes

1. **Trois passes de sérigraphie.** Tout objet = noir + crème + **une** couleur. Pas de dégradé, pas de flou, pas de transparence (sauf scotch). Une ombre est une trame ou un aplat décalé.
2. **Si c'est saturé, ça se joue.** Le décor n'utilise que noir, crème et gris. Rose, jaune, cyan, rouge sont réservés aux personnages, aux objets utilisables et au danger. Le joueur lit la salle en une seconde.
3. **Le vert acide appartient au Syndic.** Aucun autre élément n'est vert acide, jamais. Dès qu'il apparaît, c'est le système qui parle.
4. **Tout est de travers, rien n'est illisible.** Titres, bulles, scotch et autocollants penchent (−8° à +8°). La grille de jeu, les textes courants et les commandes restent droits.
5. **Jamais la couleur seule.** Chaque couleur de rôle a son symbole dessiné (§ 3) ; chaque état a un mot ou un chiffre.

## 2. Palette

| Jeton | Hex | Rôle | Symbole associé |
|---|---|---|---|
| `noir` | `#111111` | contours, fonds d'interface, texte | bloc plein |
| `creme` | `#FFF6E0` | fond des salles (papier), peau, texte sur noir | page |
| `rose` | `#FF2E88` | Paille ; plaques de pression, titres, autocollants | crête à 3 pointes |
| `jaune` | `#FFE600` | Bûche ; boutons, clés, butin, bière | baguettes en croix ✕ |
| `cyan` | `#00D4FF` | Brique ; leviers, parade | brique (2 rangs) |
| `vert` | `#7CFF00` | Syndic / LitRPG **uniquement** | § |
| `rouge` | `#E8112D` | danger : pics, dégâts reçus, L'Huissier, Leloup | losange « ! » |
| `gris` | `#8A8578` | *service* : trames de décor, texte secondaire sur noir | trame |
| `radio` | `#0B2A14` | *service* : fond de l'écran radio | onde |
| `radioMid` | `#1F7A3A` | *service* : lignes et trame de la radio, jamais du texte | onde |

Les trois teintes de service sont un ajout au BRIEF (voir § 12).

### Paires de texte autorisées (ratio WCAG 2.x calculé)

| Texte sur fond | Ratio | | Texte sur fond | Ratio |
|---|---|---|---|---|
| crème sur noir | 17,54 | | noir sur crème | 17,54 |
| jaune sur noir | 14,90 | | noir sur jaune | 14,90 |
| vert sur noir | 14,53 | | noir sur vert | 14,53 |
| cyan sur noir | 10,67 | | noir sur cyan | 10,67 |
| rose sur noir | 5,39 | | noir sur rose | 5,39 |
| gris sur noir | 5,13 | | crème sur radio | 14,39 |
| jaune sur radio | 12,22 | | cyan sur radio | 8,75 |

**Sous 4,5:1 : gros lettrage seul** (affiche ≥ 18 px, graisse 900, toujours avec contour noir) : crème sur rouge 4,29 · rouge sur noir 4,09 · rose sur radio 4,43 · rose sur crème 3,25.
**Interdit en texte** : jaune, cyan ou vert sur crème (1,2 à 1,6) · gris sur crème (3,42, décor seulement) · rouge sur rose (1,32) · tout texte en `radioMid`.
Conséquence pratique : **le rouge n'écrit jamais de petit texte**. Un nom de personnage s'écrit toujours en noir sur une plaque de sa couleur.

## 3. Contour, aplats, trames

- **Contour noir partout**, bouts et angles ronds (`lineJoin: round`) : personnage 3 px, boss 4 px, objet 2 px, bloc de décor 3 px, interface 3 px (2 px pour les cadres fins), onomatopée 4 px. Seuls l'éclair et l'étoile d'impact sont pointus (`miter`).
- **Aplats** : une couleur par forme. Le volume vient d'une seconde forme noire (ombre propre) couvrant au plus un tiers, jamais d'un ton intermédiaire.
- **Ombre portée** = même forme en noir, décalée de +3 px en x et y (4 px boutons, 6 px titre). Jamais de flou.
- **Trames** (voir `motifs.md`) : points pas 6 / rayon 1,5 pour une ombre légère ; pas 5 / rayon 2,2 pour une ombre lourde ; hachures pas 8 / trait 2 sous les rebords. Trame grise sur crème dans le décor, trame noire sur couleur pour un objet. Une seule trame par forme.
- **Décalage d'impression** : autorisé sur l'écran titre et l'écran de boss seulement (aplat de couleur décalé de 2 px par rapport au contour). Jamais en jeu : la boîte de collision doit coller au dessin.
- **Papier** : bords déchirés, scotch jaune, grain = trame grise. Pas de texture en image.

## 4. Lettrage (polices système uniquement)

- **Affiche** (titres, boutons, plaques, onomatopées, dégâts) : `Impact, "Haettenschweiler", "Avenir Next Condensed", "Arial Narrow", "Roboto Condensed", sans-serif-condensed, "Helvetica Neue", Arial, sans-serif`, graisse 900, capitales.
- **Machine** (Syndic, radio, chiffres du bandeau) : `ui-monospace, "SF Mono", Menlo, Consolas, "Roboto Mono", "Droid Sans Mono", "Courier New", monospace`, 13 px, interligne 16.
- Corps : 11 (étiquette, minimum absolu) · 13 (texte) · 16 (bandeau) · 20–22 (bouton, titre de salle) · 28 (onomatopée) · 32 (nom du boss) · 44 (titre).

Rendu « affiche » en canvas, dans cet ordre (fonction `posterText` de `motifs.md`) :
1. inclinaison `ctx.transform(1,0,-0.18,1,0,0)` (≈ −10°) puis rotation −8° à +8° ;
2. ombre : le mot en aplat, décalé de `corps/9` (2 px mini) ;
3. contour : `strokeText`, `lineWidth = corps/7` (3 px mini), `lineJoin: round` ;
4. remplissage : `fillText`.

En CSS (écrans hors canvas) : `transform: rotate(-6deg) skewX(-10deg)` et contour par huit `text-shadow` à flou nul (`-3px 0`, `3px 0`, `0 -3px`, `0 3px`, `±2px ±2px`) suivis de l'ombre (`6px 6px`). Ne pas utiliser `-webkit-text-stroke` (il mange la lettre).
La police réelle varie d'un téléphone à l'autre : **toujours mesurer** (`measureText`) et réduire le corps si le mot dépasse ; pour simuler l'étroit, `ctx.scale(0.85, 1)`. Aucune mise en page ne dépend d'une largeur de glyphe.

## 5. Composition de l'écran (portrait, 320 × 560)

```
y=0    ┌──────────────────────────────┐
       │ BANDEAU 40 : ♥♥♥  NIV.1  3/7 │  noir, texte crème/jaune
y=40   ├──────────────────────────────┤
       │                              │
       │   ZONE DE JEU 320 × 320      │  fond crème, 8 × 4 cases de 40 × 80
       │                              │
y=360  ├~~~~~~~ bord déchiré ~~~~~~~~~┤
       │ DIALOGUE 88 (56 si compact)  │  noir, 3 lignes machine
y=448  ├──────────────────────────────┤
       │ ◀ ▶              ▲   ✊     │  COMMANDES 112
       │                  ▼           │
y=560  └──────────────────────────────┘
```

- Le canvas est mis à l'échelle d'un bloc (`largeur / 320`, de 1 à 1,34), centré ; au-delà de 430 px, marges noires. Si la hauteur manque, le dialogue passe à 56 px (2 lignes) : hauteur mini 528.
- **Bandeau** : à gauche les PV en pions pleins/vides 14 px **et** le chiffre « 3/3 » ; au centre « NIV. 1 » ; à droite la salle « 3/7 ». En combat, le bandeau cède sa moitié droite à la barre du boss.
- **Zone de jeu** : fond crème, murs en trame grise, blocs porteurs noirs à liseré crème, arêtes des rebords soulignées d'un trait crème de 2 px sur le dessus (on voit où s'accrocher). Rien de saturé qui ne soit jouable.
- **Dialogue** : fond noir, bord supérieur en papier déchiré, plaque de nom (noir sur couleur + symbole) à cheval sur le bord, texte crème, 3 lignes de 37 caractères.
- **Commandes** : boutons jaunes, pictogramme noir, contour 3 px, ombre 4 px, rayon 6. ◀ ▶ 56 × 56 à gauche (marge 12, écart 8) ; à droite ▲ et ▼ 56 × 48 empilés, puis ✊ 72 × 104. Appui : le bouton descend de 4 px sur son ombre (60 ms). Zones sûres ajoutées sous les commandes.

## 6. Écran radio du coach

Pendant un appel, le jeu se fige sous un voile de points noirs et **la radio remplace toute la zone basse (320 × 200)** : les commandes ne servent pas, toucher n'importe où = suite.

- Fond `radio`, lignes de balayage `radioMid` (1 px tous les 4 px, opacité 45 %, tuile pré-rendue).
- **Deux portraits 92 × 104**, cadre crème 3 px, à 8 px des bords : l'appelant à gauche, le goret à droite. Fond du portrait : `radioMid` + trame de points `radio`. Sous chacun, plaque 18 px : symbole + nom en noir sur la couleur du personnage.
- **Centre (104 px)** : « CANAL COPRO » 11 px, la fréquence « 66.6 » en machine 30 px crème, un vumètre de 10 colonnes de pavés crème qui bouge avec la voix, et « ◀ PARLE » / « PARLE ▶ » pour dire **qui** parle (jamais la seule surbrillance).
- **Bandeau de texte** 304 × 58 : noir, cadre crème 2 px, machine 13 px crème, 3 lignes de 37 caractères, frappe caractère par caractère (24 ms), triangle jaune clignotant (480 ms) en bas à droite.
- L'hologramme du coach : traits de balayage plus espacés (1 px tous les 10 px) par-dessus le portrait, et **une** tranche horizontale de 5 px décalée de 5 px, qui change de hauteur à chaque réplique. Pas de scintillement continu (fatigue, coût).
- Couleurs admises : `radio`, `radioMid`, crème, noir, plus la couleur de chaque interlocuteur. Jamais de vert acide : la radio n'est pas le Syndic.

## 7. Encadrés du Syndic (LitRPG)

- Fond noir, **cadre vert acide 2 px**, deux coins opposés coupés à 8 px (haut gauche, bas droit), aucune inclinaison : le Syndic est le seul élément parfaitement droit du jeu.
- Texte machine 13 px vert sur noir. Ton d'avis de copropriété. 32 caractères par ligne, 3 lignes maximum.
- **Avis** (important : niveau, boss, butin) : bandeau d'en-tête vert, texte noir gras « § SYNDIC · AVIS N° 0042 », corps, puis ligne de chiffres séparée par un pointillé (`+12 XP`, `CHARGES +3 €`, `NIV. 1 ▸ 2`). Un montant qui change est en vidéo inverse (noir sur vert). Centré sur la zone de jeu, jeu figé, toucher = fermer.
- **Notification** (succès, pénalité, compétence prête) : une ligne commençant par « § », en haut de la zone de jeu (x 16, y 48, largeur 288), sans figer le jeu, 2,4 s, file d'attente (une à la fois).
- Animation : apparition en 2 pas (160 ms), texte tapé à 18 ms par caractère, disparition 120 ms. Aucun fondu.
- Dégâts chiffrés en combat : hors encadré, en lettrage affiche 20 px, qui monte de 16 px en 480 ms. Infligés : « −12 » jaune contour noir. Reçus : « −1 PV » crème sur étoile rouge.

## 8. Onomatopées

- Une étoile d'impact (`burst`) jaune ou crème + un mot en affiche 28 px, contour 4 px, penché de −8° à +8°. Mot rose (coup du joueur), rouge (coup reçu), cyan (parade).
- Lexique : **BAM** (coup), **PAF** (coup léger), **CRAC** (dalle qui cède), **CLONK** (levier, grille), **TCHAK** (parade), **SCHLAK** (pics), **TAMPON !** (attaque de L'Huissier), **GLOU** (bière), **CLIC** (clé), **OUPS** (chute).
- Vie : arrivée en 3 pas (0 → 120 % → 100 %, 120 ms), tenue 400 ms, sortie sèche 80 ms. Une seule à l'écran. Centrée sur l'impact, jamais sur le personnage joué.
- Pré-rendre chaque mot dans une vignette 96 × 72 au chargement.

## 9. Écran titre

Une affiche de concert scotchée au mur, 320 × 560.
- Fond cyan tramé de points noirs ; bande rose en diagonale sur le tiers bas ; cadre noir 6 px ; scotch jaune aux deux coins hauts.
- Titre sur deux lignes, penché −6° : « LES TROIS » 22 px crème, « GORETS » 44 px jaune, contour noir, ombre **rose** décalée de 6 px.
- Sous le titre, les trois silhouettes de dos ou de face en aplats (rose, jaune, cyan), posées sur la diagonale ; un éclair jaune.
- Autocollant rose penché +5° : « NIVEAU 1 · LE SOUS-SOL ». Bouton « JOUER » jaune 160 × 56 centré en bas ; « CONTINUER » au-dessus s'il y a une sauvegarde.
- Un seul mouvement : l'éclair clignote (2 images, 480 ms). Tout le reste est fixe.

## 10. Écran de boss

- **Annonce (1,6 s)** : l'écran se coupe en diagonale. À gauche Bûche sur fond jaune tramé, à droite L'Huissier sur fond rouge tramé noir, un éclair crème entre les deux, bandeau damier en haut et en bas. Nom en affiche 32 px : « L'HUISSIER ». Puis un avis du Syndic : nom, niveau, PV, une ligne de mauvaise foi.
- **Combat** : même zone de jeu, sol unique. Le bandeau montre à gauche les PV du joueur, à droite la barre du boss : 10 segments rouges contour noir, vidés de droite à gauche, avec « PV 60/60 » en machine au-dessus. Sous 30 %, la barre est hachurée noir (pas seulement plus rouge).
- **Compétences** : la zone de dialogue devient trois boutons ronds de 56 px (écart 16) : symbole du goret en noir sur sa couleur, nom dessous en 11 px. En recharge : disque gris hachuré et **chiffre des secondes** ; prêt : couleur pleine + petit éclair.
- **Coups** : arrêt sur image 60 ms, flash d'une image (la cible passe en crème pleine, 80 ms), secousse de 2 px pendant 160 ms, onomatopée, chiffre.
- **Victoire** : l'Huissier se fige en trame grise, tampon « RÉGLÉ » rouge penché, puis avis de butin du Syndic.

## 11. Fiches des personnages

Règles communes : gabarit 28 × 56 (boss 64 × 112), **noir + crème + une couleur**, peau en crème, yeux = deux traits noirs, pas de détail sous 2 px. Test : la silhouette remplie en noir doit suffire à nommer le personnage.

| Personnage | Silhouette (28 × 56) | Couleurs | Signe distinctif | Symbole |
|---|---|---|---|---|
| **Paille** (chant) | La plus haute et la plus fine : corps de 12 px de large, déhanché, crête qui monte jusqu'au bord haut. Forme en « I » penché. | noir, crème, **rose** | crête rose en 3 pointes ; micro au bout d'un câble | crête à 3 pointes |
| **Bûche** (batterie, jouée au niveau 1) | Compacte : 48 px de haut, épaules carrées, jambes écartées. Deux baguettes qui dépassent en « V ». Forme en « X ». | noir, crème, **jaune** | deux chignons noirs ; débardeur jaune ; baguettes | deux baguettes en croix ✕ |
| **Brique** (basse) | La plus large : rectangle plein de 28 px, tête rentrée dans les épaules, manche de basse en diagonale dans le dos. Forme en « ▮ ». | noir, crème, **cyan** | barre de lunettes noires d'un seul trait ; blouson cyan | brique (2 rangs) |
| **Coach Rillette** (radio seulement) | Buste : crinière permanentée plus large que les épaules, forme de champignon. N'apparaît jamais dans la zone de jeu. | noir, crème, **rose** (bandana) sur écran vert nuit | lunettes aviateur, moustache en fer à cheval, tranche décalée d'hologramme | éclair |
| **L'Huissier** (boss, 64 × 112) | Trapèze renversé : épaules de 64 px, taille étroite, petite tête. Bras droit = tampon géant plus gros que la tête, lisible même de dos. | noir, **gris** (peau), **rouge** (cravate, encre) | tampon géant ; rouleau de PV qui traîne au sol ; sourire à dents carrées | cachet rond (double cercle) |
| **Maître Leloup** (affiches, fin de niveau) | Triangle pointe en bas : costume clair à épaulettes aiguës, deux mèches dressées en oreilles, mallette. | noir, **crème** (costume), **rouge** (pochette, œil) | sourire en dents de scie ; mèches en pointes ; jamais un vrai loup | croc (triangle pointe en bas) |

- Les trois gorets sont des humains adultes. Leur côté « goret » ne tient qu'à leurs surnoms et au logo du groupe (jamais de groin).
- Sexy = attitude et pose (déhanché, clin d'œil, débardeur), jamais de nudité ni de cadrage insistant.
- Animation à 12 images/s (80 ms), poses franches : repos 2 images, marche 4, course 4, saut 3, accroche 2, frappe 3, touché 1. Déplacement d'une case : 160 ms (marche), 100 ms (course).
- Le personnage joué porte un petit triangle jaune au-dessus de la tête pendant 1 s à l'entrée d'une salle.

### Objets (rappel « couleur + forme »)

| Objet | Couleur | Forme qui suffit seule |
|---|---|---|
| Pics | rouge | dents de scie + SCHLAK |
| Dalle fragile | crème fissurée | trait de fissure noir en zigzag |
| Plaque de pression | rose | dalle basse à flèche ▼ |
| Levier | cyan | manche à boule, 2 positions |
| Bière tiède | jaune | chope + « +1 » |
| Clé / porte | jaune | clé ; serrure noire sur la porte |
| Porte à rébus | crème scotchée | « ? » affiche + cadre de 4 réponses |
| Coffre | jaune | caisse de matériel à coins noirs |

## 12. Écarts par rapport au BRIEF

1. **Trois teintes de service ajoutées** à la palette : `gris #8A8578`, `radio #0B2A14`, `radioMid #1F7A3A`. Raison : garder le vert acide au seul Syndic tout en donnant à la radio sa « trame verte », et disposer d'un ton de décor non saturé.
2. **Fond des salles en crème** (papier), pas en noir : le contour noir des personnages y tient, et l'écran reste lisible en plein jour.
3. **La radio occupe toute la zone basse** (dialogue + commandes) pendant l'appel, au lieu de la seule zone de dialogue.
4. **Le rouge ne porte pas de petit texte** (4,09 à 4,29:1) : gros lettrage contourné uniquement.
5. L'Huissier a la peau grise et Leloup un costume crème : précisions libres, non fixées par le BRIEF.
