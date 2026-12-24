# Noss-Noss — direction artistique (24 décembre 2026)

Écrit par le directeur artistique. S'applique au lot 1 et aux suivants. `validation-proprietaire.md` reste prioritaire.
Repères : **[P]** donné par le propriétaire · **[S]** sourcé (résumé de recherche, page non ouverte, liste en fin de fichier) · **[M]** mesuré ou vu sur mes essais · **[À confirmer]** supposition, le propriétaire tranche. Le reste est un choix de direction.

Planche de référence : `/tmp/claude-0/s/410066686235/scratchpad/da/planche.png` (dossier temporaire, à copier dans le dépôt si on la garde). Le code des dessins est à côté, dans `da.js` (18 Ko non minifiés, réutilisable).

## 1. La promesse

**« La ville est claire et calme ; ton café est la seule tache bleue. »**

L'œil va au café sans qu'on lui dise. Quand le café grandit, le bleu gagne la rue : la progression se voit avant de se lire.

**Trois ambiances**
1. **Onze heures, trottoir au soleil.** Murs à la chaux, crème et sable, ombres courtes et mauves, stores baissés.
2. **Le verre de noss-noss.** Deux bandes nettes, café en bas, lait en haut. C'est le logo, le gobelet du client et l'icône du jeu.
3. **Dix-neuf heures.** La rue passe au mauve, les fenêtres s'allument une à une, le café fait une flaque de lumière.

## 2. Couleurs

### Les trois couleurs qui parlent

| Couleur | Hex | Réservée à | Jamais utilisée pour | Doublée par |
|---|---|---|---|---|
| Bleu « toi » | `#1F5FA6` | carriole, voiture, tablier, épingle choisie, bouton principal | un immeuble, un client, un concurrent | rayures bleu et crème, verre à deux tons |
| Jaune « argent » | `#FFB81C` | caisse, pièces, « +8 DH », jetons ; en clair `#FFD56B`, fenêtres et lampes | un bouton, un mur | le mot DH, la forme de pièce |
| Rouge « petit taxi » | `#D6372B` | le petit taxi | nos stands, les stores | galerie sur le toit |

**Pourquoi le bleu.** Rouge et vert sont les couleurs des deux grands clubs de la ville : un café rouge ou vert choisirait un camp. Le jaune se perd sur le sable et sert déjà à Pile Poil. Le bleu est la seule teinte franche absente du décor.

### La ville

| Nom | Hex | Usage |
|---|---|---|
| Chaux | `#FBF6EA` | mur principal, au moins 60 % des façades du Maârif et de Californie |
| Crème / Sable | `#F1E3C6` / `#E2CFA8` | second mur / toits-terrasses, corniches |
| Trottoir | `#E6DCC8` et `#DDD1BA` | damier très discret |
| Ciment / Brique / Terre cuite | `#C9C2B6` / `#C98B6B` / `#C96F4A` | murs bruts / mur mitoyen nu / garde-corps de Ville Verte |
| Chaussée / marquage | `#77736F` / `#F4EFE2` | |
| Feuillage / clair / lisière / pelouse | `#5C8A4A` / `#7BA35C` / `#4C7350` / `#A9BE7C` | |
| Bougainvillier | `#C2417F` | Californie seulement |
| Vitre / volet | `#4A5560` / `#7C8A78` | |
| Café / lait | `#4A2C1A` / `#EBCFA3` | verre, bocaux |
| Encre / papier | `#1B1612` / `#FFF7EA` | contours et texte / fond d'écran |

Stores des voisins : `#2F7A55`, `#B5564A`, `#8A5A36`, `#7A6A9A`, `#C48A2A`, toujours rayés de blanc cassé. Jamais de bleu.

### Contrastes calculés (WCAG)

| Texte sur fond | Rapport |
|---|---|
| Blanc sur bleu `#1F5FA6` | 6,47 |
| Bleu sur papier | 6,08 |
| Encre sur jaune | 10,36 |
| Encre sur papier | 16,87 |
| Encre secondaire `#5A4E44` sur papier / sur blanc | 7,57 / 8,05 |
| Erreur `#B3261E` sur blanc | 6,54 |
| **Bleu sur chaussée** | **1,38** |
| **Rouge taxi sur chaussée** | **1,01** |

Les deux dernières lignes imposent la règle du contour (§3) : sans trait d'encre, un taxi disparaît sur la route pour un œil daltonien.

## 3. Les blocs

- **Projection** : losange 2 pour 1 (36 × 18). **Un étage = 8 unités** pour une case de 36, au lieu de 6 : les immeubles deviennent des immeubles.
- **Lumière** : elle vient de la gauche. Trois tons par volume, sans dégradé.
  - Dessus : la couleur.
  - Face gauche, éclairée : rouge × 0,93, vert × 0,90, bleu × 0,86.
  - Face droite, à l'ombre : × 0,70, × 0,69, × 0,76. L'ombre tire vers le mauve : c'est ce qui évite l'effet « sable partout ».
- **Trait** : contour d'encre **seulement sur ce qui vit** (notre stand 1,6 px, taxi, clients 1 px). **Aucun trait sur les immeubles.** C'est la règle qui fait ressortir le café.
- **Ombre portée** : un seul polygone au sol, `rgba(43,42,75,.17)`, vers la droite, longueur 0,22 case par étage. Pas de flou.
- **Mitoyenneté** : une rue de Casablanca est un front continu. Les immeubles remplissent toute la case et se touchent. Pas de maison isolée, sauf villas et résidences.
- **Fenêtres** : 2 par case et par étage. Aucune au rez-de-chaussée des rues commerçantes : une boutique et son store les remplacent.
- **Toits** : toujours plats, bord clair et fond sable en retrait. Dessus, un ou deux objets : édicule, parabole, linge, citerne.
- **Variété sans données** : le hachage de case existant choisit 0 ou 1 étage de plus, un mur sur 4, balcon ou volet, dernier étage en retrait ou non, l'objet du toit, la couleur du store. On ne tire jamais une couleur hors de la liste du quartier.

## 4. Quatre quartiers, reconnus sans lire le nom

| | Maârif | Derb Ghallef | Californie | Ville Verte |
|---|---|---|---|---|
| **Hauteur** | 4 à 5 étages devant, 5 à 6 derrière. Le plan d'aménagement parle de R+5 au centre [S] | 2 à 3 devant, 3 à 4 derrière | villas de 2 niveaux en volumes décalés | résidences de 4 niveaux, dernier en retrait |
| **Murs** | chaux 3 sur 4, crème | crème, ciment brut, brique nue mitoyenne | blanc | chaux, garde-corps terre cuite |
| **Signature** | balcons filants, une boutique à chaque pied d'immeuble | **toits rapiécés de la joutia** : étals bas, tôles grises, rouille et vert pâle | **bougainvilliers sur mur bas**, portails sombres | **lisière de forêt au fond**, pelouses, haies |
| **Toits** | édicules, quelques paraboles | paraboles et linge partout, un fil électrique qui traverse | nus | nus, propres |
| **Végétation** | arbres taillés en cube au bord du trottoir | presque aucune | palmiers en rangée | arbres jeunes, pelouse, forêt |
| **Rue** | scooter, lampadaire, petit taxi | scooter, étals, petit taxi | large et vide, jardinières, petit taxi | large, jardinières, **voiture blanche, pas de petit taxi** |
| **Lumière** | blanche, contrastée | chaude, ombres serrées | très claire | verte et douce |

Hors plan d'aménagement et petits taxis, ce tableau est **[À confirmer]** : je n'ai trouvé aucune description précise de ces rues. Le petit taxi est rouge et limité à la ville [S] ; je l'ai donc retiré de Ville Verte, qui dépend de Bouskoura **[À confirmer]**.

**Les lieux donnés par le propriétaire [P]**

| Lieu | Ce qu'on ajoute au décor du quartier |
|---|---|
| Rue Pelvoux | rien : c'est le décor type du Maârif |
| Près du marché aux fleurs | 3 étals bas, seaux gris, touffes rose, jaune et blanc |
| Près de la joutia | toits rapiécés sur la moitié droite de la scène |
| Rue Soumaya | front continu de boutiques, sans joutia |
| Quartier de la Colline | rangée de palmiers derrière les villas |
| Près de l'université internationale | long bâtiment clair à hautes baies ; aucun logo |
| Vers la sortie d'autoroute | glissière, portique vert sans texte, talus |

**Pas dans le décor** : mosquée, drapeau, portrait, bâtiment officiel, marque réelle, zellige. Enseignes : une bande de couleur, sans texte.

## 5. La carriole et la voiture

Dessin complet dans `da.js`, fonctions `cart` et `car`. Reconnues à 40 px sur la planche **[M]**.

**La carriole tient en quatre signes**
1. Un **grand store rayé** bleu et crème, 6 bandes, plus large que le plateau et haut perché : on voit dessous.
2. **Deux grandes roues** rondes de profil, moyeu clair. Un polygone de 14 points suffit ; des roues carrées la transforment en table.
3. Une **caisse à deux tons**, bleu en bas, crème en haut : le verre de noss-noss, encore.
4. Des **brancards** qui dépassent à gauche.
Sur le plateau : la machine en gris clair, puis des verres alignés.

**La voiture tient en trois signes**
1. Un **profil de voiture** : capot, cabine, deux vitres, deux roues, un filet crème. Longueur 1,75 case. C'est la voiture du père : berline simple, sans marque.
2. Le **hayon levé** dépasse à droite, en biais. C'est le seul biais de la scène, donc on le voit.
3. L'**intérieur jaune clair** `#FFD56B` et une tablette sortie, avec la machine et les verres.
L'arrière est tourné vers la droite, là où attend la file. Il ne doit jamais être caché par la voiture.

**Améliorations achetées** : elles se voient toutes. Enseigne : pancarte bleu et crème au-dessus du stand. Thermos : cylindre crème à côté de la machine. Parasol : second store rayé au-dessus de la file. Machine semi-pro : deux fois plus large.

## 6. Les gens

- **Construction** : 3 blocs (jambes, buste, tête), 8 × 20 unités pour une case de 36, soit environ 40 px de haut dans la scène. Deux tons par bloc, contour d'encre 1 px, deux points pour les yeux.
- **Une silhouette = un seul signe** : casquette et moustache (chauffeur) · sac à dos (étudiante) · longue djellaba claire (voisin) · casque jaune et bande blanche (ouvrier) · foulard et badge (employée). Ni le foulard ni la djellaba ne servent de gag ou de signal de richesse.
- **Peaux** : `#E9BE94`, `#C98F62`, `#A8714A`, `#7C4F34`, tirées au hasard dans tous les métiers et tous les quartiers.
- **Toi** : haut bleu, tablier crème. Personne d'autre ne porte de bleu.
- **La commune** : pas de personnage à l'écran, un avis écrit sur papier crème.
- **Humeur** : une bulle à symbole. File trop longue « … », rupture « ! », content : un verre. Le client déçu garde ses couleurs et repart ; le gris donne l'air d'un fantôme.

## 7. La journée qui tourne : 32 secondes sans rien faire

Principe : **chaque vente fait bouger trois choses au même moment**, dans la scène, dans la caisse et dans un bocal. On regarde une petite horloge, pas un tableau.

**La scène est un plateau composé, pas un morceau de la carte.** Une rue en diagonale : fond d'immeubles en haut à droite, notre place au centre, trottoir, chaussée, premier plan toujours bas. Rien ne passe devant le stand. Il occupe un tiers de la largeur.

**Ce qui bouge**

| Quoi | Comment | Durée |
|---|---|---|
| Client | arrive par la gauche ou la droite du trottoir, prend la file, avance d'un cran, repart avec un verre | marche 900 ms, un cran 200 ms |
| Pièce « +8 DH » | étiquette jaune au-dessus du stand, monte de 14 px puis disparaît ; 2 au plus | 700 ms |
| Pile de pièces | une rondelle tombe tous les 12 DH ; **quatre piles, une par créneau** : le soir, elles dessinent la journée | 180 ms |
| Bocaux | le niveau descend d'un cran à chaque vente | 200 ms |
| Petit taxi | traverse la rue ; dans 1 passage sur 4, il s'arrête et le chauffeur descend | 2,5 s, toutes les 6 à 9 s |
| Vapeur | 3 carrés blancs au-dessus de la machine | boucle de 1,2 s |
| Lumière | change à chaque créneau, d'un coup, avec le nom du moment en bulle | toutes les 8 s |

**Un rythme en quatre temps** : matin en rafale, midi régulier, après-midi creux où l'on voit la rue vivre, soir allumé. Le moteur donne déjà les quantités ; l'affichage n'invente aucun client.

**Les bocaux remplacent les barres** : pot de café, bouteille de lait, gobelet, pain de sucre. On lit la forme, puis le chiffre. Sous 20 % : cadre pointillé rouge, « ! » et le bocal tremble une fois. À zéro : bocal vide barré.

**Fin de journée** : la lumière baisse, les quatre piles glissent et forment le total. 600 ms, puis le bilan.

**Courbes** : arrivée `cubic-bezier(.2,.8,.3,1)`, départ `ease-in`. Jamais de rebond en boucle.
**`prefers-reduced-motion`** : pas de client en marche, de taxi ni de vapeur. File fixe de 0 à 3 personnes, piles et bocaux mis à jour quatre fois, lumière par créneau conservée.

## 8. Lumières et saisons

Une seule technique : le décor est dessiné une fois par créneau, puis un rectangle plein est posé dessus en mode `multiply`. Le stand, les clients et les pièces sont dessinés **après** : ils gardent leurs couleurs.

| Moment | Teinte | En plus |
|---|---|---|
| Matin | `#FFEBCF` | |
| Midi | aucune | |
| Après-midi | `#FFE3AE` | |
| Soir | `#9490BC` | un tiers des fenêtres et toutes les boutiques en `#FFD56B` ; deux ellipses pleines sous le stand, `rgba(255,213,107,.30)` et `.35` |
| Pluie | `#C3CCD6` | 44 traits blancs obliques, 3 flaques en losange ; un client sur deux avec un parapluie |
| Été | `#FFF6DA` | ombres à 0,12, stores tous baissés |
| Vent chaud (chergui) | `#F2C98A` | un seul voile, rue plus vide |

**Coût mesuré [M]** : un décor complet en 20 à 33 ms, processeur ralenti 6 fois, sur ordinateur. Quatre fois par journée. Un client : 0,08 ms ; 12 clients tiennent dans 1 ms par image. À refaire sur un vrai téléphone. Les saisons sont hors lot 1 : seuls les quatre moments de la journée y entrent.

## 9. Interface : charte « Soleil » et écarts demandés

**On garde** : papier, encre, cartes blanches à contour 2 px, ombre dure, entête noire, police système, icône toujours avec un mot, 44 px minimum.

| Écart demandé | Pourquoi |
|---|---|
| Accent `#1F5FA6`, texte blanc, à la place du bouton jaune | un accent par jeu est la règle ; le jaune est celui de Pile Poil et veut dire « argent » ici |
| La caisse en pastille **jaune pleine** dans l'entête | c'est le chiffre le plus regardé du jeu |
| Pas de contour sur le décor isométrique | la charte met un trait partout ; ici il noierait le café |
| Des personnages, que la charte évite | un café sans clients n'existe pas ; le propriétaire les valide |
| Ombres portées teintées au sol | aplats sans flou, coût nul |
| Légendes de 12 px sous les piles et dans la caisse | étiquettes d'un ou deux mots ; toujours doublées du chiffre |

**Rouge, or et vert** ne se touchent jamais : le taxi reste sur la chaussée, les stores rouge brique et verts ne sont pas voisins, l'or reste dans la caisse.

**Typographie** : pile système. Total du jour 25/900, titres 19/800, boutons 17 à 19/800, texte 16, secondaire 14. Chiffres toujours en `tabular-nums`. Unité « DH » après le nombre.

**Icônes** : trait 2,4, viewBox 24, avec le mot. Les 4 produits gardent la même silhouette partout, dans la scène, le stock et la boutique.

## 10. Les écrans clés, en 320 × 568

1. **La journée tourne** (`ecran-type-320x568.png`) : entête 48 · scène 254, avec l'heure posée dessus dans une bande de 30 · caisse et quatre piles 92 · quatre bocaux 78 · « ×3 » et « Finir la journée » sur **une seule ligne** de 54.
2. **Le matin** : la même scène, sans client. Dessous : l'objectif avec sa jauge, les bocaux, les 3 jetons, les 4 actions, puis « Ouvrir la journée » en bleu. « Rester chez toi » et « Rembourser » plus petits.
3. **Choisir sa place** : carte du quartier sur fond papier, cadrée au plus près. Mêmes murs, toits et signature que la scène. Épingles : blanche avec chiffre ; choisie, bleue et plus grande ; interdite, sable en pointillé avec le pictogramme de l'autre véhicule.
4. **Choisir son quartier** : quatre cartes, chacune avec sa vignette de rue. On choisit une ambiance, pas un nom.
5. **Voiture ou carriole** : deux grands dessins, 130 px de haut au moins, posés sur un trottoir avec un client.
6. **Bilan** : les quatre piles en grand, le net, une phrase de Yassine.

En 430 × 932, la scène grandit et le **zoom suit** : le stand garde son tiers de largeur. On ajoute des immeubles en haut, jamais du sol vide en bas.

## 11. Quinze consignes pour le lot 1, par effet pour l'effort

| # | Consigne | Où dans le code actuel | Effort |
|---|---|---|---|
| 1 | Supprimer le trait des immeubles ; garder un contour d'encre de 1 à 1,6 px pour stand, taxi, clients | `poly`, `box` | très faible |
| 2 | Remplacer la palette `COL` par celle du §2 : plus de façade ocre, rose, menthe ou bleue | `COL`, `drawCell` | très faible |
| 3 | Ombre mauve : trois coefficients par face au lieu d'un | `shade` | très faible |
| 4 | Bleu réservé : carriole bleue et crème, retirer `#2F6FA8` de `SHIRT`, bureaux en chaux à grandes vitres | `drawStand`, `SHIRT` | très faible |
| 5 | Bouton principal bleu à texte blanc, caisse en pastille jaune | CSS | très faible |
| 6 | Reprendre `cart` et `car` : roues rondes, store haut, hayon à droite, intérieur jaune | `drawStand` | faible |
| 7 | Reprendre `man` et ses cinq silhouettes avec contour | `paint` | faible |
| 8 | Teinte `multiply` par créneau, stand dessiné après ; fenêtres jaunes le soir | `makeScene`, `paint` | faible |
| 9 | Scène composée : une rue en diagonale par quartier, au lieu du recadrage de la carte | `makeScene` | moyen |
| 10 | Une signature par quartier (§4) et des immeubles mitoyens | `drawCell` | moyen |
| 11 | Quatre piles de pièces à la place du bloc « recette » | écran `run` | faible |
| 12 | Bocaux à la place des barres de stock | `.stock` | faible |
| 13 | « ×3 » et « Finir » sur une ligne ; les 54 px gagnés vont à la scène | écran `run` | très faible |
| 14 | File d'attente visible, clients sur le trottoir seulement | `DIRS`, `paint` | moyen |
| 15 | Petit taxi qui passe, vapeur | `paint` | faible |

**Ordre conseillé** : 1 à 5 d'un coup, puis 6 à 8, puis 9 et 10 ensemble. 11 à 15 ensuite.
La consigne 9 remplace aussi l'astuce qui rase les blocs devant le stand. Elle n'est qu'un décor : aucune règle du moteur ne change.

## 12. Interdits

- Copier l'interface, les personnages ou les bâtiments d'un jeu existant.
- Dégradé, flou, `filter`, `shadowBlur`, image, police externe, emoji.
- Bleu ailleurs que chez le joueur ; façade de couleur vive ; vide de couleur unie autour du stand.
- Étoile à huit branches, croissant, drapeau, mosquée, motif de zellige, portrait.
- Lampe merveilleuse, chameau, porte de médina, arc outrepassé : la carte postale.
- Quartier populaire montré sale ou triste. Derb Ghallef est dense, réparé, vivant.
- Un agent de la commune dessiné, menaçant ou ridicule.

## 13. Questions pour le propriétaire

1. **Le bleu pour ton café** : d'accord, pour ne pas prendre le rouge ni le vert des deux clubs ? Oui / non, plutôt …
2. **Les toits de la joutia** : une mer de tôles et de bâches rapiécées, basse, c'est bien ce qu'on voit ? Oui / non, plutôt …
3. **La voiture du père** : quel genre ? Vieille berline / petite citadine / utilitaire à portes arrière.
4. **À Ville Verte**, voit-on des petits taxis rouges ? Oui / non, plutôt des grands taxis (de quelle couleur ?).
5. **Californie** : murs blancs, bougainvilliers et palmiers, juste ou carte postale ? Juste / à corriger : …

## 14. Critique de l'état actuel

`games/noss-noss/index.html`, version du 24 décembre à 14 h 03, en cours de codage. Captures en 320 × 568 et 430 × 932 dans `…/scratchpad/da/etat/` (matin, journée, carte, véhicule). Le jeu n'a pas été modifié.

**Ce qui tient déjà** : structure des écrans claire, chiffres gros, rien ne déborde, moteur isométrique propre avec décor en mémoire. On corrige le style, pas les fondations.

| Écran | Ce que je vois | À faire |
|---|---|---|
| **Journée** | Le stand fait environ un sixième de la largeur. Il est coincé entre des immeubles et un marché rouge et jaune qui crie plus fort que lui. | consignes 1, 2, 9 ; stand à un tiers de la largeur |
| **Journée** | Le bas de la scène est un damier de sable vide : un quart de l'image en 320, près de la moitié en 430, avec un coin de ciel bleu en bas à droite. La route s'arrête net dans le sable. | scène composée ; zoom qui suit la largeur |
| **Journée** | La voiture ne se lit pas : hayon à gauche, derrière la cabine, roues carrées, un client devant. On dirait un lit bleu. | consigne 6 |
| **Journée** | Les clients sont deux rectangles, sans contour, et l'un d'eux porte le bleu du stand. L'un traverse la façade d'un immeuble. | consignes 7 et 14 |
| **Journée** | Une vente ne se sent pas : deux « +8 » verts flottent sur les toits, loin du stand ; les barres de stock bougent d'un pixel. | consignes 11, 12 ; étiquette jaune juste au-dessus du stand |
| **Journée** | Trois boutons de même poids occupent un cinquième de l'écran. | consigne 13 |
| **Carte** | La carte flotte dans un grand bleu ciel : environ la moitié du cadre est vide. | fond papier `#FFF7EA`, hauteur calée sur la carte |
| **Carte** | Derb Ghallef a des usines à cheminées, des maisons isolées et des façades menthe. Rien ne dit Derb Ghallef, et le Maârif emploie les mêmes blocs. | consigne 10 ; cheminées remplacées par des ateliers bas **[À confirmer]** |
| **Carte** | L'épingle 6 cache un immeuble ; 5 et 6 ne disent pas pourquoi elles sont grisées avant qu'on les touche. | pictogramme voiture ou carriole dans l'épingle |
| **Véhicule** | Les dessins font 60 px dans des cartes de 150, et le tiers bas de l'écran est vide. | dessins de 130 px au moins, avec un client |
| **Matin** | Même scène que la journée : rien n'annonce le lever. Le bouton jaune se confond avec les jetons jaunes. | teinte du matin, stores des voisins fermés, bouton bleu |

**Verdict** : lisible et honnête, mais c'est « une ville isométrique », pas encore Casablanca. Les consignes 1 à 5 changent déjà l'image en modifiant surtout des valeurs ; 9 et 10 donnent la ville.

## 15. Limites

- La carte du quartier (§10, écran 3), les étals de fleurs, l'université, l'autoroute, le parapluie, l'été et le chergui sont prescrits mais **pas essayés en image**. Le reste est sur la planche.
- Les animations sont écrites, pas prototypées : durées à régler à l'œil.
- Rien n'a été vu sur un vrai téléphone, ni en plein soleil.

## Sources
Résumés de recherche, pages non ouvertes : [nouveau plan d'aménagement du Maârif, Médias24](https://medias24.com/2025/09/14/urbanisme-voici-ce-quil-faut-savoir-sur-le-nouveau-plan-damenagement-du-maarif/) · [taxis du Maroc, Wikipédia](https://en.wikipedia.org/wiki/Taxis_of_Morocco) · [les taxis rouges de Casablanca, Le360](https://fr.le360.ma/societe/les-taxis-rouges-de-casablanca-quelle-aventure_SIOO2N7ETRFNFON3XAY4AHI5N4/) (galerie de toit) · [une Ville verte pour Bouskoura, Le Matin](https://lematin.ma/journal/2012/Province-de-Nouaceur_Une-Ville-verte-pour-Bouskoura-/174387.html) (lisière de la forêt).
Les couleurs des clubs, les bougainvilliers, les paraboles et le linge viennent de la connaissance générale de l'auteur.
