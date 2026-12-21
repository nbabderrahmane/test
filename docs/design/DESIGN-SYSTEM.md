# Design system des mini-jeux — deux directions

Statut : proposition du designer, à valider par le propriétaire du produit. Aucun jeu n'a été modifié.
Maquettes : `maquettes.html` (page autonome, 63 Ko) et les captures `direction-A.png` / `direction-B.png`, dans le dossier de travail du designer (`…/scratchpad/design/`). À copier dans `docs/design/` si on les garde.

Légende : **[S]** = sourcé (URL), **[J]** = jugement du designer, **[C]** = calcul du designer (contrastes WCAG 2.x, formule de luminance relative).

---

## 1. Constat sur l'existant

Capturé à 360×640 : Pile Poil, Mot Tapi, Petit Mil (fonds `#131A2E`, panneaux `#1D2742`, boutons jaunes plats) et Zoo en Morceaux (crème et orange).

- Les trois jeux « adultes » sont identiques au pixel près, sauf la couleur d'un bouton. On joue à un seul jeu avec trois noms. **[J]**
- Texte secondaire `#A9B4D0` sur `#131A2E` : lisible en intérieur, fragile en plein soleil sur un écran peu lumineux. **[J]**
- Aucun contour, aucune matière : tout est panneau sur panneau. Le résultat fait « démo technique ». **[J]**
- Le jeu enfant a déjà une identité (crème, rond, orange) : on la garde et on la renforce.

## 2. Recherche

Douze requêtes web. Les résultats sur l'Afrique francophone sont maigres : **aucun classement fiable des jeux casual les plus téléchargés en Côte d'Ivoire, au Sénégal, au Mali, au Cameroun, au Maroc ou en Tunisie n'a été trouvé** (seulement Afrique du Sud, Nigeria, Ghana). On ne prétend donc pas savoir « quel look gagne » : on déduit des contraintes.

### 2.1 Marché et terrain

| Constat | Source |
|---|---|
| Marché du jeu africain : 1,8 Md$ en 2024, près de 350 M de joueurs, surtout sur mobile (étude Newzoo commandée par Carry1st). Transsion (Tecno, Infinix, itel) détient environ la moitié du marché des smartphones, avec des modèles à moins de 100 $. | [Semafor](https://www.semafor.com/article/02/05/2025/african-gaming-revenues-hit-18b-in-new-record) |
| Les joueurs craignent la consommation de données ; les appareils d'entrée de gamme imposent des jeux légers qui se chargent vite. | [PocketGamer.biz, « Playbook for success »](https://www.pocketgamer.biz/playbook-for-success-navigating-growth-and-overcoming-challenges-in-africas-gaming-market) |
| Enquête GeoPoll / Pan Africa Gaming Group 2025 : le coût des données est le premier frein (42 %) ; 91 % des joueurs jouent d'abord sur mobile. Maliyo : 95 % des joueurs sur mobile. | [GamesBeat](https://gamesbeat.com/the-state-of-gaming-in-africa-geopoll-pan-africa-gaming-group/) |
| Google, cadre « Building for Billions » : suivre le poids de l'APK, la batterie et les plantages sur appareils bas de gamme simulés ; consommation de données et de batterie faible. | [Google Research](https://research.google.com/pubs/archive/45940.pdf) |
| La visibilité en plein soleil dépend de la luminosité max et des traitements anti-reflet ; le rapport de contraste seul ne la prédit pas. GSMArena teste Tecno, Infinix et itel, mais les scores n'ont pas pu être lus. | [GSMArena](https://www.gsmarena.com/gsmarena_labs_announces_sunlit_legibility_display_test-news-4105.php) |
| Max it : lancé le 23 novembre 2023 (Cameroun, Sénégal, Mali, Burkina Faso, Botswana), Orange Money comme base de paiement, ouvert à tous les opérateurs, plusieurs langues. | [Orange](https://www.orange.com/en/press-release/orange-introduces-its-super-app-max-it-to-simplify-everyday-life-for-people-in-africa-and-the-middle-east-233801) |
| Charte Orange : noir, blanc, orange. « Digital orange 1 » `#FF7900`, second orange `#F16E00`. | [Boosted](https://boosted.orange.com/docs/4.4/about/brand), [brand.orange.com](https://brand.orange.com/en/brand-basics/orange-brand-basics) |
| `#FF7900` : texte blanc dessus 2,63:1 (échec) ; texte noir `#1B1612` 6,83:1 (réussite). | **[C]** |

### 2.2 Lisibilité, icônes, littératie

| Constat | Source |
|---|---|
| Les icônes qu'on croit évidentes déroutent souvent ; il faut les tester localement. | [CGAP](https://cgap.org/node/2855) |
| Utilisateurs peu lecteurs : les photos sont plus faciles à lire que les icônes abstraites. | [eScholarship (PDF)](https://escholarship.org/content/qt05b9b7zw/qt05b9b7zw.pdf?t=smh1f5) |
| Wave et Max it : aucune source publique sur leurs choix d'icônes ou de couleurs n'a été trouvée. | (non vérifié) |

### 2.3 Studios africains et codes culturels

| Constat | Source |
|---|---|
| Kiro'o Games (Yaoundé) : personnages, costumes et architectures inspirés de plusieurs traditions africaines, pour « unifier et transmettre la culture africaine » ; art dessiné à la main salué par la presse. | [GamesRadar](https://gamesradar.com/how-aurions-african-heritage-brings-something-new-to-fantasy-rpgs) |
| Usiku Games (Nairobi) : héros africains dans des décors africains, art et sons faits par des talents locaux ; un jeu de mode choisit délibérément la tenue modeste. | [WEF](https://weforum.org/agenda/2019/12/africa-video-game), [Standard Media](https://www.standardmedia.co.ke/business/amp/sci-tech/article/2001389540/kenyas-fashion-game-to-build-african-girls-self-esteem) |
| Wax : issu du batik indonésien via l'industrie néerlandaise (Vlisco, arrivé en Afrique de l'Ouest vers 1852) ; l'étiquette « African print » est contestée. Le motif est devenu un symbole africain fort, mais son origine est disputée. | [Wikipedia](https://en.wikipedia.org/wiki/African_wax_prints), [WIPO](https://www.wipo.int/en/web/ip-advantage/w/stories/the-fabled-cloth-and-its-ip-future), [Slate](https://slate.com/culture/2012/03/the-curious-history-of-tribal-prints.html) |
| Bogolan (Bamanan, Mali) : motifs qui codent des idées médicales, historiques, morales ; certains tissus ont un rôle rituel ou de protection. Kente (Asante, Ghana) : tissage en bandes, sens des motifs variable. Les savoir-faire sont revendiqués par de nombreux groupes. | [Smithsonian Folklife](https://folklife.si.edu/malian-bogolan/smithsonian), [Smithsonian, motifs](https://folklife.si.edu/malian-bogolan/patterns/smithsonian) |
| Zellige (Fès, Marrakech, Tétouan) : art de l'atelier, tesselles taillées une à une ; la géométrie naît d'une étoile à huit branches ; le réduire à un simple motif l'appauvrit. | [Le360](https://fr.le360.ma/culture/les-etoiles-de-terre-le-zellige-un-patrimoine-partage-reste-vivant-au-maroc_7XLV5WUEZZDVZLDDV43MI6YVRY/) |
| Couleurs panafricaines : deux jeux (or-rouge-vert d'après l'Éthiopie ; rouge-noir-vert de Garvey). Rouge-or-vert figure sur les drapeaux d'au moins 23 pays (dont Mali et Sénégal, ce dernier avec une étoile verte). | [Wikipedia](https://en.wikipedia.org/wiki/Pan-African_colours), [UMass Du Bois](https://websites.umass.edu/wbdubois/2022/09/13/the-colors-of-pan-african-solidarity) |

### 2.4 Ce qui découle du terrain (jugement)

1. **[J]** Plein soleil et écrans moyens : fond clair, texte quasi noir, contours francs. Le clair gagne sur la lisibilité extérieure ; le sombre gagne sur le confort la nuit et sur la batterie des seuls écrans OLED, ce qui n'est pas la majorité de l'entrée de gamme (non vérifié).
2. **[J]** Couleur jamais seule : déjà dans AGENTS.md règle 8. Le design en fait un style (symbole + contour sur chaque bille).
3. **[J]** Peu de texte, icône **toujours accompagnée d'un mot** (Annuler, Rejouer) ; pas d'icône abstraite seule, sauf retour et son.
4. **[J]** Pas de police externe, pas de dégradé lourd, pas de flou : ce que le poids et les téléphones imposent déjà.
5. **[J]** La « culture » passe par l'ambiance (chaleur, couleurs terre et épices, géométrie simple, ton chaleureux) et par le contenu des jeux (mots, aliments, animaux, jeux de société) plutôt que par un motif de tissu plaqué.

### 2.5 Pièges

- Wax, bogolan, kente, zellige : savoir-faire vivants, parfois sacrés ou rituels, avec des propriétaires culturels. **On n'en reproduit aucun motif identifiable.** Seule une géométrie générique (losange, damier) est utilisée.
- Pas d'étoile à huit branches, croissant, croix, symbole religieux ou drapeau. Ils sont partout dans la région et sensibles.
- Pas de combinaison rouge + or + vert côte à côte dans un même écran (lecture « drapeau »). Elles existent chacune comme accent de jeux différents, jamais ensemble.
- Pas de savane, de baobab, de silhouettes de village, de masques : le cliché de carte postale.
- Pas de peau, de personnages ou de tenues dans les jeux actuels : si on en ajoute, les faire dessiner ou valider par des illustrateurs de la région.
- Couleur et deuil, blanc, noir, rouge : les connotations varient d'un pays à l'autre ; **non vérifié**, donc aucune couleur ne porte un sens seule.
- Pas de « Bienvenue en Afrique », pas de vocabulaire exotisant. Un Marocain et un Camerounais doivent s'y reconnaître : français neutre, sans argot local.

---

## 3. Contraintes communes aux deux directions

- Police : pile système, aucune ressource externe.
  `--font: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;`
  (Android : Roboto ; iOS : SF ; Windows : Segoe.) Pas d'emoji dans l'interface (rendu variable, parfois absent sur Android Go) : icônes SVG.
- Échelle (px) : texte courant 16, secondaire 14 (jamais moins), légende 12 en capitales espacées seulement pour étiquettes courtes, titre d'écran 18/800, titre de jeu 40/900, résultat 34/900, bouton 17–19/800. `font-variant-numeric: tabular-nums` sur les compteurs.
- Cibles tactiles : 44 px minimum, bouton principal 60 px, secondaire 52 px.
- Icônes : SVG inline, viewBox 24, `stroke:currentColor`, `stroke-width:2.4`, `stroke-linecap/linejoin:round`, une taille de trait. Jeu : retour, étoile, annuler, recommencer, flamme, lecture, cadenas, partage, son, suivant, grille.
- Élévation : aucune ombre floue. A = ombre dure décalée (`0 3px 0`), B = dégradé tonal + liseré intérieur (`inset 0 -4px 0`). Coût de rendu nul.
- Animations : `transform` et `opacity` seulement, 150–500 ms, uniquement dans `@media (prefers-reduced-motion:no-preference)`. À l'appui : `translateY(2px)`.
- Motif de fond : SVG en `data:` URI, moins de 400 octets, opacité 4 à 7 %, jamais sous du texte long (les cartes sont pleines).
- Ton : tutoiement chaleureux, phrases de 8 mots maximum, verbes d'action (« Continue », « Rejoue »), félicitations sobres (« Pile poil ! »), jamais de blâme. Chiffres latins, pas d'argot, pas d'humour qui dépend d'un pays.

---

## 4. Direction A — « Soleil » (recommandée)

Clair, papier chaud, trait d'encre noir, ombre dure. L'esprit : une affiche de marché peinte à la main, sobre et franche. Écho direct à la charte noir / blanc / orange de Max it : barre d'entête **noire**, cartes **blanches**, accent chaud, **sans** reprendre le logo ni le dégradé de la marque.

### 4.1 Tokens (à coller)

```css
:root{
  /* surfaces */
  --bg:#FFF7EA;          /* papier */
  --sf:#FFFFFF;          /* cartes */
  --sand:#F3E3C8;        /* pistes, pastilles */
  --hd:#141010;          /* barre d'entête, noir chaud */
  /* encre */
  --ink:#1B1612;         /* texte, contours : 16,87:1 sur --bg */
  --ink2:#5A4E44;        /* texte secondaire : 7,57:1 sur --bg */
  --line:#1B1612;
  /* états */
  --ok:#1E7A46;          /* texte blanc 5,35:1 */
  --err:#B3261E;         /* texte blanc 6,54:1 */
  /* accent du jeu : à redéfinir dans chaque jeu (§4.5) */
  --accent:#FFB81C;      /* fond de bouton */
  --on-accent:#1B1612;   /* texte sur accent */
  --accent-text:#7A5C00; /* accent utilisé comme TEXTE sur --bg (≥ 4,5:1) */
  /* formes */
  --r:14px; --rb:14px; --bw:2px;
  --lift:0 3px 0 var(--line);
  --font:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;
  --pat:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='28'%3E%3Cpath d='M14 2l12 12-12 12L2 14z' fill='none' stroke='%231B1612' stroke-opacity='.07' stroke-width='2'/%3E%3C/svg%3E");
}
```

Billes (communes aux deux directions ; chaque couleur porte un symbole) : rouge `#D6372B` + anneau blanc (4,73:1), bleu `#2F6FE0` + triangle blanc (4,70:1), jaune `#FFC53D` + étoile encre (11,37:1), vert `#1F8A4C` + carré blanc (4,38:1). Contour de bille : encre 2,5 px en A.

### 4.2 Composants

- **Entête** : 56 px, fond `--hd`, texte blanc 18/800 centré, filet de 4 px de la couleur d'accent du jeu en bas, bouton retour rond 44 px contour blanc 2 px, compteur en pilule contour blanc. Le sur-titre (« MONDE 1 · LE TIROIR ») en accent clair 11/800.
- **Carte** : `--sf`, contour 2 px `--ink`, rayon 14, ombre dure `0 3px 0`.
- **Bouton principal** : fond `--accent`, texte `--on-accent` 19/800, hauteur 60, mêmes contour et ombre. À l'appui : descend de 2 px. **Secondaire** : blanc, texte encre, contour 2 px.
- **Tube** : rectangle arrondi (rayon 22), fond blanc, contour encre 3 px. Billes : contour encre.
- **Barre de progression** : piste `--sand` contour encre 2 px, remplissage `--accent`, toujours doublée du chiffre (« 0 / 15 étoiles »).
- **Titre d'accueil** : 40/900, surligné d'une bande `--accent` aux 38 % inférieurs.
- **Victoire** : confettis géométriques (cercle, carré, losange) arrivant par `opacity` + `translateY` ; 3 grandes étoiles pleines (accent, contour encre) qui apparaissent l'une après l'autre (`scale` + `opacity`, 140 ms de décalage) ; titre 34/900 ; phrase de résultat ; deux pastilles (série, progression du monde) ; bouton « Niveau suivant » ; « Partager » et « Rejouer ». Sans animation si `prefers-reduced-motion:reduce` : tout est posé d'emblée.
- **Sombre** : option de la même famille (`prefers-color-scheme`) en reprenant les tokens B ci-dessous. Non livré par défaut.

### 4.3 Forces et faiblesses

+ Meilleure lisibilité en plein soleil et sur écrans ternes **[J]** ; contours qui tiennent même à faible luminosité.
+ Se voit tout de suite « chez soi » dans une app noir-blanc-orange sans copier la marque.
+ Chaque jeu s'identifie à sa couleur dès l'entête.
− Plus de papier blanc : sur un écran LCD en pleine nuit, plus éblouissant.
− Les contours épais demandent une discipline de rendu (pas de bordure simple de 1 px).

---

## 5. Direction B — « Braise »

Noir chaud, surfaces tonales, formes en pilule, accents lumineux. L'esprit : une app de super-app moderne, calme, qui laisse parler la couleur du jeu. Plus proche d'une « interface native » de Max it si l'hôte est sombre (non vérifié).

### 5.1 Tokens (à coller)

```css
:root{
  --bg:#0F0E0D;          /* braise-noir */
  --sf:#1E1B18;          /* surface */
  --track:#38332D;       /* pistes */
  --hd:transparent;      /* entête sans barre */
  --ink:#F5F0E6;         /* texte : 16,98:1 sur --bg */
  --ink2:#B9B0A2;        /* secondaire : 8,99:1 sur --bg, 7,99:1 sur --sf */
  --line:#8C8174;        /* contours de boutons secondaires : 5,06:1 sur --bg */
  --ok:#7FD08A; --err:#FF8E86;
  --accent:#FFC53D; --on-accent:#0F0E0D;  /* 12,22:1 */
  --accent-text:#FFC53D;                  /* accent comme texte : 11,0:1 sur --sf */
  --r:22px; --rb:999px; --bw:0px;
  --lift:inset 0 -4px 0 rgba(0,0,0,.22);
  --font:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;
  --pat:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='36' height='36'%3E%3Crect x='3' y='3' width='11' height='11' rx='3' fill='%23fff' fill-opacity='.045'/%3E%3Crect x='21' y='21' width='11' height='11' rx='3' fill='%23fff' fill-opacity='.045'/%3E%3C/svg%3E");
}
```

Billes : mêmes valeurs qu'en A, contour de bille `--bg` 2 px, tube : fond `--sf`, contour `--line` 2,5 px.

### 5.2 Composants

- **Entête** : sans barre, fond transparent, titre 18/800, boutons ronds 44 px `--sf` sans contour.
- **Carte** : `--sf`, rayon 22, aucun contour, liseré intérieur bas.
- **Bouton principal** : pilule pleine `--accent`, texte noir 19/800, liseré intérieur. **Secondaire** : pilule transparente, contour 2 px `--line` (5,06:1), texte `--ink`. Le contour est indispensable : sans lui, un secondaire sur noir se confond.
- **Victoire** : carte `--sf`, trois étoiles pleines accent, titre clair 34/900, mêmes animations.
- **Motif** : damier de petites tuiles arrondies à 4,5 % de blanc.

### 5.3 Forces et faiblesses

+ Sobre, moderne ; économe sur écran OLED (une partie seulement du parc d'entrée de gamme, **non vérifié**).
+ Les couleurs de bille ressortent fortement sur le fond sombre.
− Plein soleil : moins de marge ; les textes secondaires fins et le gris des contours sont les premiers à se perdre **[J]**.
− Ressemble davantage à un thème « jeu » générique et se distingue moins de l'existant.

---

## 6. Recommandation

**Direction A — Soleil**, avec le jeu enfant en thème clair partagé (§7).

1. Le terrain est lumineux : plein soleil, écrans d'entrée de gamme sans traitement anti-reflet garanti. Le clair à contours francs est le choix qui prend le moins de risque de lisibilité (jugement ; vérification de terrain recommandée, voir §10).
2. L'entête noire + cartes blanches + accent chaud rappelle l'hôte sans le copier. La direction B ne diffère pas assez de l'actuel sombre pour répondre au « je n'aime pas ».
3. L'accent par jeu y est plus visible (filet d'entête, surlignage du titre, bouton).
4. Les deux directions partagent les mêmes noms de tokens : passer à un thème sombre plus tard, c'est redéfinir `:root` (§5.1) sous `prefers-color-scheme: dark`, sans toucher au HTML.

---

## 7. Déclinaison « enfant » (dessin-modèle, puzzle-animaux)

Identique dans les deux directions : toujours clair, plus rond, plus doux.

```css
.kid{
  --bg:#FFF4DC; --sf:#FFFFFF;
  --ink:#2E2147;       /* 13,49:1 sur --bg */
  --ink2:#6B5B86;      /* 5,55:1 sur --bg */
  --accent:#FF9A3C; --on-accent:#2E2147;   /* 6,98:1 */
  --accent-text:#B5451B;
  --r:22px; --rb:26px; --bw:3px;
  --lift:0 4px 0 #2E2147;
}
```
- Rayons 22–30 px, contour 3 px violet très sombre `#2E2147` (direction A) ou aucun contour avec liseré tonal (direction B).
- Bouton « Jouer » 68 px, 24/800, grand icône lecture pleine.
- Tuiles d'animaux en pastels (`#FFD3E0`, `#BFE3FF`, `#D8F2C4`, `#FFE49A`, `#E3D4FF`, `#FFD3B5`) avec texte encre `#2E2147` (> 10:1) ; verrou et étoiles toujours visibles.
- Pas de fond sombre, pas de panneaux sur panneaux, texte minimal : un mot par bouton, l'image fait le travail (les images se lisent mieux que les icônes pour les petits et les lecteurs débutants **[S]**, sources §2.2).
- Motif : pois et petits triangles à 16–18 % d'opacité (SVG de moins de 300 octets).
- Accents : puzzle-animaux `#FF9A3C`, dessin-modèle `#6FB6FF` (texte encre 6,89:1).

---

## 8. Accent par jeu

Chaque jeu redéfinit seulement `--accent`, `--on-accent` et `--accent-text`. Tous les contrastes sont calculés [C] ; en A, le texte de bouton est blanc (≥ 5:1) sauf Pile Poil (encre) ; en B, le texte est noir `#0F0E0D` (≥ 7:1).

| Jeu | Nom | A : fond (texte) | A : accent-texte sur `#FFF7EA` | B : accent |
|---|---|---|---|---|
| tri-couleurs | Pile Poil | `#FFB81C` (encre, 10,36) | `#7A5C00` (5,88) | `#FFC53D` |
| mot-secret | Mot Tapi | `#C73E1D` (blanc, 5,08) | `#C73E1D` (4,77) | `#FF7A59` |
| semailles | Petit Mil | `#2A7D3F` (blanc, 5,12) | `#2A7D3F` (4,81) | `#7FD08A` |
| cap-sur | Cap sur | `#0B6FA4` (blanc, 5,49) | `#0B6FA4` (5,16) | `#6CC4F0` |
| chanson-emojis | Chanson emojis | `#C2255C` (blanc, 5,66) | `#C2255C` (5,32) | `#F58FB3` |
| cinq-sur-cinq | Cinq sur cinq | `#5B3FA6` (blanc, 7,76) | `#5B3FA6` (7,30) | `#B9A6F5` |
| compte-rond | Compte rond | `#0B7A7C` (blanc, 5,14) | `#0B7A7C` (4,83) | `#5FD3C9` |
| course-des-pions | Course des pions | `#B5451B` (blanc, 5,48) | `#B5451B` (5,15) | `#FF8A1F` |
| les-familles | Les familles | `#7A5C00` (blanc, 6,25) | `#7A5C00` (5,88) | `#D9D45A` |
| dessin-modele | (enfant) | `#6FB6FF` (`#2E2147`, 6,89) | `#B5451B` | idem |
| puzzle-animaux | (enfant) | `#FF9A3C` (`#2E2147`, 6,98) | `#B5451B` | idem |

Règles d'application :
- Les accents d'adultes évitent l'orange Max it `#FF7900` : l'hôte garde son orange. Si un accent doit en être proche (course-des-pions), il reste plus brun et plus sombre (`#B5451B`).
- Rouge-or-vert apparaissent dans trois jeux différents (Mot Tapi / Course, Pile Poil, Petit Mil). On ne les affiche jamais ensemble sur un même écran en bandes verticales ; les confettis de victoire utilisent le jeu de quatre couleurs de billes, pas ce trio.
- La cohérence vient de tout le reste : même entête, mêmes cartes, mêmes boutons, mêmes icônes, même ton. Le jeu se reconnaît par sa couleur et son logo (4 formes).

## 9. À ne pas faire

1. Ne pas utiliser de police externe, d'emoji dans l'interface, d'image raster, de dégradé complexe, de flou, de `box-shadow` avec rayon de flou, de `filter`.
2. Ne pas faire porter un sens à une couleur seule (états, statuts, billes) : toujours symbole + texte.
3. Ne pas reproduire de motif de wax, de bogolan, de kente ou de zellige, ni d'étoile à huit branches, croissant, croix, drapeau, masque.
4. Ne pas mettre du texte blanc sur l'orange `#FF7900` (2,63:1) ni du texte coloré sur accent clair sans calcul.
5. Ne pas copier le logo, le dégradé, ni le vocabulaire visuel propre de Max it.
6. Ne pas animer autre chose que `transform` et `opacity`, ni sans garde `prefers-reduced-motion`.
7. Ne pas afficher d'icône abstraite seule hors retour et son ; toujours un mot.
8. Ne pas exagérer le folklore : pas de savane, de baobab, d'« ambiance safari », pas de « tribal ».
9. Ne pas toucher aux crochets d'intégration (`postMessage`, `window.__game`) ni à `localStorage` : le design ne change que CSS et markup.
10. Ne pas imposer le thème sombre par défaut avant d'avoir un test en extérieur.

## 10. Ce qui n'a pas pu être vérifié

- Classement des jeux casual les plus téléchargés dans les pays francophones d'Afrique et au Maghreb.
- Charte et interface réelles de Max it (le noir/blanc/orange vient de la charte Orange générale ; le détail de l'app n'a pas été vu), et les choix visuels de Wave, MTN MoMo, M-Pesa.
- Kayfo Games et Maliyo : aucune source sur leur direction artistique.
- Luminosité réelle des écrans Tecno / Infinix / itel en plein soleil (affirmations de blogs de pièces détachées non retenues).
- Connotations locales des couleurs (deuil, etc.) : aucune source solide trouvée, donc aucune couleur ne porte de sens seule.
- Aucun test avec des utilisateurs de la région : recommandé avant de généraliser (cinq personnes, en extérieur, sur un téléphone de 100 $, voir le skill recherche UX rapide).
