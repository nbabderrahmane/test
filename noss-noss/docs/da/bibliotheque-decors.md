# Noss-Noss : bibliothèque des décors (31 décembre 2026)

Direction B « Le peintre d'enseignes », simplifiée. Planche : `bibliotheque-decors.html` (autonome, sans réseau) et sa capture `bibliotheque-decors.png`. Le code des modules est dans la planche, entre `LIB START` et `LIB END` : il se copie tel quel.

Repères : **[S]** lu à la source · **[M]** mesuré ou vu · **[V]** à valider par le propriétaire (connaissance générale, pas de source ouverte).

## 1. Diagnostic : le propriétaire a raison [M]

Lu dans `ART` (`town`, `special`, `sky`, `backdrop`, `frameScene`), et vu en peignant 15 scènes côte à côte.

1. `town()` a quatre branches : Maârif, Derb Ghallef, Californie, et « tout le reste ».
2. **Le CFC tombe dans « tout le reste » : il a exactement le décor de Ville Verte**, arbres et résidences, sans une seule tour.
3. Trois quartiers sur quatre utilisent la même fonction `facade` (mêmes fenêtres, même corniche). Seule la couleur du mur change.
4. **Ne varient jamais** : le ciel, le trottoir (bande ocre), la bordure (crème), la chaussée (gris-violet, tirets), soit la moitié basse de l'image. Aucun mobilier urbain.
5. Le voile du ciel, posé à 26 % sur toute la rue, rapproche encore les couleurs.
6. Les murs font au plus 128 à 150 de haut et le stand en cache le centre : on ne voit du quartier que des bouts de mur à droite.
7. Le décor d'emplacement (`special`) se pose au milieu, jusqu'à 220 de large, identique dans tous les quartiers : il recouvre le peu qui distingue.
8. Véhicules : petit taxi et scooter partout ; seule Ville Verte change la couleur de la voiture.
9. Le choix du premier emplacement est peint avec `district: 'maarif'` en dur (`paintArt`) : normal tant que le départ se fait au Maârif, faux sinon.
10. Le kiosque Casa-Port (deuxième café) n'a aucun décor : il n'existe qu'en texte.

**Conclusion** : la partie visible en jeu est surtout à droite et en haut. C'est là que doit être la différence, et le sol doit changer avec.

## 2. Règles de composition

- **La zone libre.** Repère de 320 × 180, ligne de trottoir à y = 136. La carriole occupe x 53 à 159, la file x 200 à 300 sous y = 60. **La signature se place entre x 180 et 310, au-dessus de y = 60.** Rien d'important ailleurs.
- **Un seul détail signature par quartier.** Les autres modules restent calmes.
- **Trois choses changent ensemble** : la silhouette, le sol (trottoir, bordure, chaussée), la couleur dominante. Une seule ne suffit pas.
- Cinq immeubles au plus, 3 à 5 couleurs par module, aplats seuls. Pas de flou, d'ombre portée ni de dégradé dans les modules.
- Couleurs du stand interdites au décor en grande surface : jaune `#F8B725`, vermillon `#CB3420`, turquoise `#0C7370`.
- Pas de marque, de texte, de mosquée, de drapeau, de zellige, d'arc outrepassé. Les arcs sont en plein cintre.
- Aucun quartier populaire montré sale ou triste : dense, coloré, vivant.

## 3. Ce que disent les sources

Joints : Wikipédia fr et en, OpenStreetMap (relevé des étages et des sols dans un carré d'environ 500 m par quartier). `casatransport.ma` est refusé par le réseau, `casablancacity.ma` n'a pas été dépouillé. **Aucune photo n'a été vue** : couleurs de façade, stores, bordures et arbres sont donc [V] presque partout.

| Quartier | Sûr [S] | À valider [V] |
|---|---|---|
| Maârif | Twin Center : 2 tours de 115 m, 28 étages, 1998. OSM : 137 bâtiments sur environ 195 renseignés sont à 6 niveaux | balcons filants, couleur des stores, bordure rouge et blanche |
| Derb Ghallef | joutia : environ 1 500 locaux construits sans dalle, électronique, paraboles, meubles, habits | toits de tôle et bâches rapiécées, sol en terre battue |
| Californie | quartier aisé ; OSM : bâti bas, piscines, clôtures | bougainvilliers, murs blancs, tuiles |
| Ville Verte | forêt de Bouskoura, plantée au XXe siècle : eucalyptus, palmiers, pins | essence visible depuis le quartier, garde-corps terre cuite |
| CFC | tours de bureaux sur l'ancien aéroport d'Anfa ; tour CFC à façade d'aluminium ; OSM : tram, un bâtiment à 21 niveaux | gazon entre les rails, teinte des verres |
| Casa-Port | nouvelle halle voyageurs de 3 000 m² ; OSM : tram, sol pavé, hôtels de 17 à 25 niveaux autour | auvent plat, verrière, horloge, grues visibles |
| Médina | remparts et portes ; tour de l'Horloge de 1910 en forme de minaret, démolie en 1948 puis reconstruite ; OSM : sol en pavés | rempart ocre, maisons blanches, toit vert de la tour |
| Habous | nouvelle médina, Laprade, Cadet et Brion, à partir de 1917 ; édifices à chaux blanche et tuiles vertes ; artisans, libraires | arcades de pierre claire en continu |
| Derb Sultan | un des plus anciens quartiers ; OSM : Kissariat El Haffari, tram | tissus pendus aux façades, maisons R+2 ocre |
| Aïn Diab | plage de 2 km, corniche, océan au nord | balustrade blanche, parasols |
| Bourgogne | entre l'océan et le boulevard d'Anfa, voisin d'El Hank ; phare de 51 m, 1920 ; OSM : 5 niveaux (58 bâtiments), puis 7 (25) | phare visible au bout d'une rue, volets verts |
| Anfa | colline, grandes villas, « parcs arborés » ; villas modernistes et « paquebot » ; OSM : golf, alignements d'arbres | cyprès |
| Palmiers | rien de trouvé en propre ; OSM : maisons basses et quelques immeubles près des hôpitaux | tout, dont les palmiers eux-mêmes |
| CIL | logements bâtis sous le Protectorat, quartier cossu ; OSM : 5 à 6 niveaux majoritaires, et une quarantaine de maisons | ficus taillés au carré, petites villas à tuiles |
| Sidi Maârouf | Casanearshore, sièges, busway ; OSM : bureaux et barrières d'accès | façades à lames de couleur |
| Centre-ville | Art déco et style paquebot, immeuble Liberté (17 étages, 1951), tram | arcades en pied d'immeuble |

**Attention CIL** : OSM dit surtout des immeubles de 5 à 6 niveaux ; la recette montre des petites villas pour ne pas ressembler au Maârif. Si le propriétaire dit non, garder les ficus et remplacer `villa` par `filant` à 90 de haut.

## 4. Les modules

Unité : 1/320 de la largeur de la scène. Hauteur au-dessus du pied de mur. Un client mesure 76.

### Immeubles (12)

| Module | Croquis | L × H | Palette | Variantes |
|---|---|---|---|---|
| `filant` | mur, 3 fenêtres par étage, dalle de balcon sur toute la largeur | 40-116 × 56-116 | chaux `#F4EAD6`, rosé `#EBCDBB`, sable `#E8D4AC`, vitre `#3F6F78` | hauteur, 4 murs |
| `gradins` | Art déco : deux gradins, travée centrale à balcons ronds, 4 arcs en pied | 92-98 × 104-130 | blanc `#FBF7EC`, vitre, nuit `#2A3352` | avec ou sans mât |
| `bow` | mur coloré, bow-window clair sur la moitié, volets à côté | 60-76 × 92-116 | `#E8CFA4`, `#DDB08C`, volet `#6E8A6A` | bow à gauche ou à droite |
| `derb` | maison étroite, 2 petites fenêtres, bord de terrasse | 56-92 × 102-118 | `#D9A078`, `#E6C08C`, `#CC8F6E`, `#E3B79A` | édicule, parabole |
| `arcade` | pierre claire, 3 arcs doubles, bande de tuiles rondes | 112 × 84-92 | `#EBD3A0`, `#E3C68E`, tuile `#2F7F5E`, ombre `#4A3528` | 2 hauteurs, 2 pierres |
| `blanche` | cube presque aveugle, 1 ou 2 petites ouvertures | 44-54 × 62-90 | `#FBF7EC`, `#EFE4CD`, ouverture `#5C7F86` | porte ou non |
| `villa` | deux volumes décalés, toit débordant, 3 baies | 92-118 × 64-86 | `#FBF6EA`, `#F3E3C4`, tuile `#C4744E` ou `#A9573C` | 2 toits |
| `paquebot` | trois bandes blanches à bout rond, décalées, un hublot | 92 × 50 | `#FCF8EE`, vitre, nuit | |
| `residence` | mur clair, garde-corps coupés en deux, attique en retrait | 112 × 78 | `#FBF6EA`, terre cuite `#C4744E` | |
| `tour` | verre deux tons, filets horizontaux, socle sombre | 50-62 × 104-160 | `#7FAEBB`, `#5E93A8`, `#6FA3B3`, `#4F8298` | droite ou biseautée |
| `plateau` | bureaux longs, bandes de vitres, lames verticales | 150-170 × 84-104 | `#F5F2EA`, lames `#D98B3A` `#7FA56B` `#C9604A` | 2 hauteurs |
| `halle` | verrière à montants fins, auvent plat débordant, horloge | 178 × 96 | verre `#8FBDC2`, blanc `#F8F1E1` | |

### Rez-de-chaussée et devantures (6)

`store` (rayé, vitrine sombre, H 42) · `rideau` (fer baissé, H 38) · `tissus` (7 à 11 bandes pendues, H 93, six couleurs) · `toles` (trois rangs de tôles et bâches sur étals, H 96) · `mur` (bas, H 39) · `portail` (plein, H 32).

### Mobilier urbain et toits (13)

`lampe` (H 69) · `lanterne` (H 64) · `kiosque` (41 × 47) · `abri` de tram (62 × 40) · `banc` (34 × 20) · `corbeille` (14 × 18) · `bornes` (4 potelets) · `balustre` · `caroussa` (charrette d'oranges, 60 × 26) · `parasol` (H 49) · `barriere` (guérite) · `parabole` · `linge`.
**Un seul meuble par scène**, deux au plus. Ceux qui ne figurent dans aucune recette (kiosque, abri, banc, corbeille, charrette, linge) sont prêts pour les emplacements ou un événement ; ne pas les embarquer s'ils ne servent pas (1,5 Ko environ).

### Trottoirs (6) et chaussées (7)

| Trottoir | Usage | Chaussée | Usage |
|---|---|---|---|
| `carreaux` | Maârif, Derb Sultan, Bourgogne, Palmiers | `tirets` | rue ordinaire |
| `damier` | Habous, Centre-ville | `usee` : pièces d'enrobé | Derb Ghallef, Derb Sultan |
| `dalles` | CFC, Casa-Port, Californie, CIL, Aïn Diab | `rails` : plateforme du tram | CFC (gazon), Centre-ville (pavé) |
| `paves` | Médina | `pave` | Médina, Habous |
| `terre` | Derb Ghallef | `terreplein` vert | Ville Verte, Palmiers |
| `gazon` | Ville Verte, Anfa, Sidi Maârouf | `corniche` : double bande | Aïn Diab, Sidi Maârouf |
| | | nue | Californie, Anfa |

Bordures : `r` rouge et blanche, `c` crème, `b` grise, `0` aucune.

### Végétation (6), lointain (8), véhicules (7)

- `cube` ficus carré · `rond` jeune arbre · `palmier` (H 100 à 106) · `cypres` · `bougain` `#C2417F` · `haie`.
- `jumelles` · `phare` (avec la mer) · `mer` `#3B8CA3` · `foret` `#36553F` · `colline` · `grues` · `horloge` · `rempart`.
- **Ciel** : inchangé, celui du jeu. Le quartier ne touche pas au ciel ; l'heure le fait.
- Petit taxi et scooter existent dans le jeu. À ajouter : tramway, grand taxi, triporteur, navette ; charrette à bras à l'arrêt. **Un seul véhicule à la fois.**

## 5. Quartier → recette

Les cinq premiers sont dans le code (`DISTRICTS`), Casa-Port est le kiosque du deuxième café. Les dix autres sont prêts pour la suite.

| Quartier (`id`) | Modules, de gauche à droite | Dominante | Sol | **Signature** | Passage |
|---|---|---|---|---|---|
| Maârif `maarif` | 4 `filant` (3 hauts, 1 bas à droite), 5 `store` | crème et rosé | carreaux, `r`, tirets | **deux tours jumelles** | petit taxi, scooter |
| Derb Ghallef `ghallef` | `toles` partout, 3 paraboles, aucun immeuble | rouille et gris-vert | terre, sans bordure, usée | **toits de tôle rapiécés** | triporteur, petit taxi |
| Californie `californie` | 2 `villa`, `mur`, `portail` | blanc | dalles, `c`, nue | **bougainvillier géant** | petit taxi |
| Ville Verte `villeverte` | 1 `residence`, `haie`, 1 arbre | vert | gazon, `c`, terre-plein | **lisière de forêt** | voiture blanche |
| CFC `cfc` | 5 `tour`, 2 arbres | bleu-vert | dalles, `b`, rails | **tours qui sortent du cadre** | tramway |
| Casa-Port `casaport` | `grues`, `halle`, potelets, lampadaire | verre pâle | dalles, `b`, tirets | **halle vitrée** | petit taxi |
| Médina `medina` | 6 `blanche` derrière le `rempart` | ocre | pavés, pavée | **tour de l'Horloge** | aucun, charrette à l'arrêt |
| Habous `habous` | 3 `arcade`, 1 lanterne | pierre dorée | damier, `c`, pavée | **arcades sous tuiles vertes** | petit taxi |
| Derb Sultan `derbsultan` | 5 `derb`, 3 `tissus`, 2 `rideau` | terre et ocre rose | carreaux, `r`, usée | **tissus pendus** | scooter, triporteur |
| Aïn Diab `aindiab` | aucun immeuble, balustrade, 3 parasols, 1 palmier | bleu | dalles, `c`, corniche | **l'océan** | petit taxi |
| Bourgogne `bourgogne` | 4 `bow`, une rue ouverte, 2 `store`, 2 `rideau` | sable et brique | carreaux, `c`, tirets | **phare d'El Hank** | petit taxi, scooter |
| Anfa `anfa` | `colline`, 5 cyprès, haie | vert et blanc | gazon, `c`, nue | **villa paquebot** | voiture blanche |
| Palmiers `palmiers` | 4 `filant` bas, `mur` | crème | carreaux, `c`, terre-plein | **6 grands palmiers** | petit taxi |
| CIL `cil` | 4 `villa` identiques, `mur` | jaune paille | dalles, `r`, tirets | **ficus au carré** | petit taxi |
| Sidi Maârouf `sidimaarouf` | 2 `plateau`, guérite | blanc et vitre | gazon, `b`, corniche | **lames de couleur** | navette |
| Centre-ville `centre` | 2 `gradins`, 3 `filant`, 3 `store` | blanc | damier, `b`, rails | **tour en gradins** | tramway, petit taxi |

**Quartiers sans recette** : ne pas réutiliser une recette telle quelle, on recréerait le défaut. Lui donner d'abord une signature propre, validée par le propriétaire. Base conseillée : `derb` pour Hay Mohammadi, Sbata, Ben M'sick, Sidi Othmane, Moulay Rachid ; `filant` pour Gauthier, Racine, 2 Mars, Oulfa, Hay Hassani ; `gradins` pour Mers Sultan ; `halle` pour Belvédère (Casa-Voyageurs).

### Essais [M]

- Les 16 rues ont été comparées à l'œil, côte à côte, avec et sans carriole. Corrigé en route : trottoir de corniche illisible, villa qui flottait, trop de tissus et de tôles.
- Réduites à 200 px de large et **en gris**, les 16 restent distinctes : la forme suffit, sans la couleur.
- Essai sur une **copie** du jeu, avec sa vraie peinture : quatre formats et lumières (320 × 176 midi et soir, 260 × 380 après-midi, 27 emplacements). Le jeu lui-même n'a pas été touché. Pas vu sur un vrai téléphone.
- Point faible : le soir, Aïn Diab et Anfa n'ont presque pas de lumières. On les reconnaît, mais l'image est éteinte.

## 6. Cahier pour le codeur

### Données

`DECOR.q[id]` contient tout ; rien d'autre à passer que `district`.

| Champ | Contenu |
|---|---|
| `far` | `[module du lointain, x ou hauteur]` |
| `b` | immeubles : `[module, x, largeur, hauteur, mur, variante]` |
| `s` | rez-de-chaussée : `[module, x, largeur, couleur]` |
| `p` | petits éléments : `[famille F, A ou B, module, x, taille]` |
| `over` | lointain dessiné après les immeubles (rempart) |
| `py` | hauteur de pose des petits éléments (paraboles de la joutia) |
| `sol` | `[fond, joint, motif, bordure]` |
| `route` | `[fond, motif]` |

Les x et largeurs sont en 320e et suivent la largeur ; les hauteurs et les petits éléments ne bougent pas. Les tables complètes sont dans la planche ; en voici le sol et la route.

| `id` | `sol` | `route` |
|---|---|---|
| maarif | `#DFC9A2 #C9AE82 carreaux r` | `#66647A tirets` |
| ghallef | `#CDB189 #B4966C terre 0` | `#7A7272 usee` |
| californie | `#EBDDC3 #DCCBAC dalles c` | `#77748A` nue |
| villeverte | `#E9DFC8 #8FAA5A gazon c` | `#77748A terreplein` |
| cfc | `#D8D6CF #BDBBB4 dalles b` | `#8F9A78 rails` |
| casaport | `#DAD3C6 #C2B9A8 dalles b` | `#66647A tirets` |
| medina | `#C9B08A #AF946B paves 0` | `#A8957C pave` |
| habous | `#D9BE94 #B98F63 damier c` | `#9A8878 pave` |
| derbsultan | `#CDB794 #B39A74 carreaux r` | `#6D6872 usee` |
| aindiab | `#EFE5D0 #D6C6A6 dalles c` | `#66647A corniche` |
| bourgogne | `#D5CBB8 #BDB19A carreaux c` | `#66647A tirets` |
| anfa | `#E7DCC4 #7F9A45 gazon c` | `#77748A` nue |
| palmiers | `#DFC9A2 #C9AE82 carreaux c` | `#66647A terreplein` |
| cil | `#D9CDB4 #C4B596 dalles r` | `#77748A tirets` |
| sidimaarouf | `#D3D1CB #8FAA5A gazon b` | `#5F5F6E corniche` |
| centre | `#D8CFBE #A99D88 damier b` | `#85808A rails` |

### Branchement, dans `ART`

```js
// adapters. Do not name them R, P, O, L in the game: R is already the random stream.
var litD = [];
function dR(x, y, w, h, c) { if (w <= 0 || h <= 0) return; if (w * h > 1400) peint(RC(x, y, w, h), c, 1.2); else { C.fillStyle = c; C.fillRect(x, y, w, h); } }
function pairs(p) { var a = []; for (var i = 0; i < p.length; i += 2) a.push([p[i], p[i + 1]]); return a; }
function dP(p, c) { fill(pairs(p), c, .2); }
function dO(x, y, a, c, b) { disc(x, y, a, c, b); }
function dL(p, w, c) { trait(pairs(p), w, c); }
var DECOR = (/* library */)(dR, dP, dO, dL, sh, litD);
```

1. Dans `backdrop`, remplacer l'appel `town(...)` par `litD.length = 0; DECOR.town(o.district, W / grow, foot);`, et lire `litD` pour les lumières du soir.
2. Remplacer les trois `peint` / `fill` du sol et la boucle des tirets par `DECOR.sol(W, gy, d.sol); DECOR.route(W, gy, H, d.route);` avec `d = DECOR.q[o.district]`. La glissière du type `exit`, juste après, utilise `x` : garder sa déclaration.
3. Voile du ciel : opacité `.26` → `.12`.
4. `special` : centre à 0,50 W, échelle 0,62 en largeur et 0,72 en hauteur, pour s'arrêter avant x = 215 et laisser la signature visible. Au CFC, type `office` : ne rien ajouter, les tours suffisent.
5. Supprimer l'ancienne `town`. Garder `facade` et `shop` seulement si l'ouverture ou la vitrine s'en servent.
6. `frameScene` : choisir le véhicule dans une liste par quartier (colonne « Passage »).
7. Deuxième café au kiosque : `DECOR.town('casaport', …)`. Un quartier inconnu doit échouer dans un test, pas retomber sur un décor par défaut : c'est l'origine du défaut du CFC.
8. Carte du quartier (`mapCell`) : reprendre les couleurs de mur de la recette, pour que carte et rue disent la même chose.

**Test à ajouter** : pour chaque paire de quartiers, peindre à 320 × 176 sans stand et exiger un écart moyen de pixels supérieur à un seuil, et refuser deux recettes identiques.

### Poids et vitesse [M]

| | Octets |
|---|---|
| Bibliothèque complète, 16 recettes, commentée | 22 400 |
| La même, commentaires et espaces retirés (estimation) | 16 300 |
| Compressée (gzip) | 7 500 |
| Dont les 6 recettes utiles aujourd'hui / les 10 autres | 2 000 / 4 000 |
| Adaptateurs et branchement | 900 |
| À retirer : ancienne `town` | − 2 500 environ |

Budget de 25 Ko tenu : 23,3 Ko au plus, avant retrait de `town`. Restent hors compte tramway, triporteur et navette, environ 1,5 Ko, ce qui reste sous 25 Ko.
Un décor, processeur ralenti six fois sur ordinateur : 37 à 54 ms, contre 41 à 60 ms aujourd'hui. Il est peint une fois puis gardé.

## 7. À faire valider par le propriétaire

1. **Twin Center** : les deux tours au fond du Maârif, sans nom : d'accord ? Oui / non.
2. **Joutia** : mer de tôles et de bâches rapiécées : juste ? Oui / non, plutôt …
3. **Derb Sultan** : tissus et vêtements pendus aux façades : juste ? Oui / non, plutôt …
4. **CIL** : ficus taillés au carré et petites villas, ou immeubles de 5 étages ?
5. **Palmiers** : y a-t-il vraiment des palmiers alignés ? Oui / non, qu'est-ce qu'on y reconnaît ?
6. **Sidi Maârouf** : quelle façade fait dire « c'est là » ?
7. **Casa-Port** : grande verrière et auvent plat ? Voit-on les grues depuis l'esplanade ?
8. **Bourgogne** : voit-on le phare d'El Hank au bout d'une rue ? Volets verts ?
9. **Californie** : bougainvilliers, ou autre chose ?
10. **Bordures rouge et blanc** : gardées à Maârif, Derb Sultan et CIL seulement. Où sont-elles vraiment ?
11. **Grand taxi** : blanc aujourd'hui ?

## Sources lues

Wikipédia fr : Maârif, Derb Ghallef, Twin Center, Phare d'El Hank, Casablanca Finance City, Bouskoura, Habous, Aïn Diab, Bourgogne, Derb Sultan, CIL, Sidi Maârouf, Gare de Casa-Port, Mers Sultan, Tramway, Casablanca. Wikipédia en : Architecture of Casablanca, Casablanca, Hubous, Anfa. OpenStreetMap : interface publique `api/0.6/map`, relevé du 31 décembre 2026, données © contributeurs OpenStreetMap ; un petit carré par quartier, pas un recensement.
