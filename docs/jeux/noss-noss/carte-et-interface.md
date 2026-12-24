# Noss-Noss — carte isométrique, interface et architecture

Version « gestion pure » : la vente est automatique, le service joué au doigt de la fiche précédente est abandonné.
Statut : proposition, rien n'est codé. Les chiffres marqués **[mesuré]** sortent d'un prototype jetable (dossier de travail `scratchpad/iso/`, hors dépôt) ; les autres sont des estimations.

**Conditions de mesure** : Chrome sans écran sur une machine de bureau, 320×568, densité 2, processeur ralenti 4 et 6 fois par l'outil de développement. Ce n'est pas un téléphone d'entrée de gamme : à refaire sur un vrai appareil au lot 1.

## 1. Technique de rendu

**Recommandation : canvas 2D, blocs dessinés par code (3 faces remplies), interface en DOM.** La carte est une image ; tout ce qui se lit et se touche (jauges, boutons, liste) reste en DOM.

| Critère | Canvas 2D | SVG `<symbol>` + `<use>` | DOM/CSS transformé |
|---|---|---|---|
| Poids du code | 3,5 Ko **[mesuré]** | même géométrie + 1,3 Ko de sérialisation **[mesuré]** | non prototypé ; 3 éléments par boîte, fenêtres hors de portée |
| Coût à l'affichage | 906 polygones, 4,9 ms à vitesse ÷6 **[mesuré]** | 35 symboles, 867 chemins, 75 Ko de balisage généré, 15,7 ms à ÷6 **[mesuré]** | plusieurs milliers de nœuds (estimé) |
| Animation | image fixe mise en cache + 12 clients : ≤ 0,3 ms par image à ÷6 **[mesuré]** | 12 attributs par image, pas de saccade mesurée | une couche par élément animé |
| Netteté | nette si le canvas est dimensionné à la densité (plafonnée à 2) | parfaite à tout zoom | bords crénelés sur les faces inclinées |
| Test Playwright | pas de nœud à cibler : il faut un crochet de coordonnées | nœuds ciblables | nœuds ciblables |
| Toucher une case | calcul inverse, 4 lignes | zone de l'élément, faussée par les immeubles qui dépassent | idem |

Mesures détaillées (médiane ; 95e centile entre parenthèses) :

| Ralentissement | Redessin complet 8×8 | Image animée (fond en cache + 12 clients + sélection) | Construction SVG |
|---|---|---|---|
| ×1 | 0,8 ms (1,8) | < 0,1 ms | 2,4 ms (4,5) |
| ×4 | 3,5 ms (4,5) | ≤ 0,2 ms | 10,7 ms (16,0) |
| ×6 | 4,9 ms (6,7) | ≤ 0,3 ms | 15,7 ms (21,6) |

Cadence observée : 16,7 ms par image dans tous les cas (le plafond de 60 images/s de l'écran simulé). Le SVG marche aussi ; le canvas gagne sur le poids en mémoire, le redessin et la simplicité du toucher. Son défaut (rien à cibler dans un test) se règle par un crochet, voir §10.

Poids **[mesuré]** : moteur de rendu 3 480 octets (3 626 minifié avec la variante SVG incluse) ; données 1 663 octets pour 15 couleurs, 18 types de blocs et une carte.

**Leçon du prototype** : à 10 px par étage et 5 étages, les immeubles cachent les rues et les cases derrière eux. Donc : 6 px par étage, 3 étages au plus (4 pour la tour de la chaîne), et un mode « à plat » (hauteurs × 0,4) dès qu'on choisit une zone.

## 2. Grammaire des blocs

Un type = une chaîne d'opérations de 8 caractères au plus :
`B` boîte (emprise en huitièmes de case, hauteur en demi-étages, couleur) · `F` boîte-façade, qui varie selon la case · `W` fenêtres (une rangée par étage) · `A` arcades au rez-de-chaussée · `S` bandeau d'enseigne peinte · `D` marquage au sol · `T` palmier · `G` pastille à pictogramme.
Exemple, le café de quartier : `B008800t;F117704?;W03;S0?;S1?;Gc` (33 octets).

| # | Type | Dessin | Pastille |
|---|---|---|---|
| 1 | Trottoir | dalle claire, damier de carreaux générique | — |
| 2 | Route | dalle grise, ligne blanche | — |
| 3 | Route avec petit taxi | boîte rouge + vitre | — |
| 4 | Terrain libre | dalle sable | — |
| 5 | Immeuble d'habitation | façade blanche ou ocre, arcades, toit-terrasse | maison |
| 6 | Bureaux | façade vitrée bleue, édicule blanc | mallette |
| 7 | École | bâtiment bas en L, cour | cartable |
| 8 | Fac | long bâtiment blanc à arcades | toque |
| 9 | Marché | halle basse, auvents rouge et jaune | panier |
| 10 | Épicerie de quartier | rez-de-chaussée à enseigne | — |
| 11 | Café concurrent | immeuble + enseigne peinte | tasse |
| 12 | Franchise | façade blanche, bandeau vert | tasse double |
| 13 | Chaîne internationale | tour sombre, bandeau jaune | tasse + globe |
| 14 | Station de tram | quai, abri, rail | tram |
| 15 | Parking | dalle, deux voitures | P |
| 16 | Parc | pelouse, palmier | — |
| 17 | Corniche | eau, garde-corps | — |
| 18 | Notre carriole / coffre de voiture | petite boîte ocre, auvent rouge | étoile |
| 19 | Notre local | façade menthe, enseigne, arcade | étoile |

**Mosquée : omise.** La fiche précédente (§13) écarte la mosquée comme décor commercial et la charte interdit tout symbole religieux. L'effet du vendredi passe par le calendrier et un événement texte, sans bloc.
**Zellige** : la charte interdit tout motif identifiable ; on s'en tient à un damier de carreaux générique, sans étoile à huit branches.

**Variété sans poids** : un hachage de (colonne, ligne, graine du quartier) choisit 0, 1 ou 2 étages en plus, une façade parmi 5, une couleur d'enseigne parmi 5, l'angle du palmier. Deux cases du même type ne se ressemblent pas, pour zéro octet de données.

**Budget** : 19 types × 45 octets ≈ 0,9 Ko ; palette 0,3 Ko ; 9 pictogrammes de pastille ≈ 0,8 Ko.

## 3. La carte du quartier

- **Grille 8×8.** À 320 px : losanges de 36×18 px, carte de 288 px de large et environ 200 px de haut. À 430 px : losanges de 50×25. En dessous de 8×8 on ne lit plus un quartier ; à 10×10 les losanges tombent à 28 px.
- **Encodage** : nom + 64 caractères (un par case, rangée par rangée) + 6 caractères pour les emplacements + 2 pour le loyer et la sévérité de base. Environ 90 octets par quartier.
- **Combien** : les 10 quartiers de la fiche tiennent en 0,9 Ko. Le poids n'est pas la limite ; c'est le temps d'écriture et de réglage.
- **Recommandation : cartes écrites à la main**, variété par hachage. Un quartier doit se reconnaître (le boulevard et les bureaux du Maârif, la corniche d'Aïn Diab, les arcades des Habous) ; une carte tirée à la graine ne ressemble à rien. Un test vérifie chaque carte : 6 emplacements sur trottoir ou terrain libre, aucun masqué par un bloc placé devant, au moins un à risque faible, épingles espacées d'au moins 48 px.
- Les chiffres d'un emplacement sont **calculés depuis les blocs voisins** (rayon de 2 cases) : ce que le joueur voit est ce qui compte.

## 4. Le choix de la zone

**Problème** : un losange de 36×18 px est très en dessous des 44 px. Le toucher est exact (64 cases sur 64 au centre ; 256 sur 256 avec 8 px d'écart horizontal ou 5 px vertical **[mesuré]**), mais un pouce n'est pas un test.

**Solution : 6 emplacements marqués par quartier**, pas 64 cases libres.
- Chaque emplacement porte une épingle numérotée ; zone de toucher de 44 px ; un tap ailleurs sélectionne l'épingle la plus proche à moins de 30 px.
- Sous la carte, une rangée de 6 pastilles « 1 … 6 » de 44 px : même sélection, sans viser.
- Toucher un bloc quelconque affiche son nom en une ligne (« École · sortie à 12 h et 17 h »).
- Pas de zoom ni de glissement : ils entrent en conflit avec le défilement de la webview hôte.

**La fiche d'un emplacement** (feuille du bas) :
- titre court : « Angle du boulevard » ;
- clientèle : 3 pictogrammes au plus, du plus fort au plus faible (cartable, mallette, maison) ;
- 3 jauges à 5 crans, chacune avec pictogramme et mot : **Passage** (pas), **Concurrence** (tasse), **Commune** (sifflet) ;
- deux chiffres : loyer par jour (« 0 DH, rue ») et clients estimés (« ≈ 60 / jour ») ;
- bouton de 60 px : « M'installer ici ».

**Couches**, une à la fois, carte à plat : **Affluence** (1 à 3 points par case), **Concurrence** (anneau pointillé de 2 cases autour de chaque café, tasse au centre), **Commune** (hachures de plus en plus serrées et 1 à 3 « ! »). Motif et chiffre toujours, jamais la couleur seule.

**Sans la carte** : bouton « Liste » ; les 6 emplacements en lignes de 56 px avec les mêmes jauges, triables. La liste est la source lue par les lecteurs d'écran ; le canvas est décoratif pour eux.

## 5. L'écran « la journée tourne »

Le moteur calcule la journée entière d'un coup (60 pas de 15 minutes) et produit un journal ; l'écran **rejoue** ce journal. Regarder ou finir d'un tap donne le même résultat.

- **Scène** : recadrage de 5×5 cases autour du café, losanges de 56×28 px. Fond dessiné une fois et gardé en mémoire.
- **Animé dans le canvas** : 12 clients-blocs au plus (deux rectangles) qui marchent du bord vers le café puis repartent ; 3 « +12 DH » au plus qui montent ; le petit taxi qui passe.
- **Animé en DOM** : compteur de caisse (4 écritures par seconde au plus), 4 barres de stock (`transform: scaleX`), horloge de 7 h à 22 h en barre avec soleil.
- **Commandes** : « ×1 » (40 s), « ×3 » (13 s), « Finir la journée » (immédiat). Pause automatique en arrière-plan. Une rupture ou une panne arrête la lecture et propose l'action.
- **Coût** : ≤ 0,3 ms de script par image à vitesse ÷6 **[mesuré]** ; on dessine une image sur deux (30 par seconde). Canvas de 640×460 points au plus.
- **Sans animation** (`prefers-reduced-motion`) : scène fixe, aucun client ; quatre étapes posées (Matin, Midi, Après-midi, Soir), chiffres mis à jour à chaque étape ; « Finir » devient le bouton principal.

## 6. Architecture des écrans

**Toujours visible** — bandeau de 48 px : caisse (pièce + DH), jour (« J12 · lun. »), réputation (étoile + note sur 5), étape.
**Barre d'onglets** en bas, 56 px + zone sûre, icône et mot :

| Onglet | Contient |
|---|---|
| Quartier | carte, couches, concurrents (toucher un café), marketing |
| Café | gamme et prix, stock et fournisseurs, personnel, matériel |
| **Journée** (au centre, plus gros) | ouvrir, regarder, finir |
| Argent | comptes, loyer, prêts, investisseurs |
| Messages | histoire, SMS, événements passés |

**Feuilles** par-dessus (une seule à la fois) : événement à choix, bilan du jour, bilan de semaine, partage, changement d'étape, saisie.
Thème : direction « Soleil » de la charte. Accent proposé `#2F6FA8` (texte blanc : 5,3:1, calculé), loin de l'orange de l'hôte.

Quatre écrans en 320×568 :

```
 CHOIX DE ZONE                      LA JOURNÉE TOURNE
+--------------------------------+ +--------------------------------+
| ¤ 1 500 DH   J1 · lun.  ★ 3,0  | | ¤ 1 742 DH   J4 · jeu.  ★ 3,2  |  48
+--------------------------------+ +--------------------------------+
| [Affluence][Concurr.][Commune] | | 7h ====☼=========------- 22h   |  44
|                                | |                                |
|        carte 8×8 à plat        | |     scène 5×5, clients qui     |
|      épingles (1) … (6)        | |     marchent, « +12 DH »       | 230
|                                | |                                |
| (1) (2) (3) (4) (5) (6) [Liste]| | Café     ▮▮▮▮▮▯▯▯  62 %        |  44
+--------------------------------+ | Lait     ▮▮▯▯▯▯▯▯  ! bas       |
| 3 · Angle du boulevard         | | Gobelets ▮▮▮▮▮▮▯▯               | 100
| [cartable][mallette]           | | Clients servis : 41            |
| Passage     ▮▮▮▮▯              | |                                |
| Concurrence ▮▮▯▯▯              | | [ ×1 ] [ ×3 ]                  |  44
| Commune     ▮▮▮▯▯  !           | | [     Finir la journée      ]  |  60
| 0 DH/j (rue)    ≈ 60 clients/j | +--------------------------------+
| [      M'installer ici       ] | | Quart. Café (JOUR) Argent Msg  |  56
+--------------------------------+ +--------------------------------+
| Quart. Café (JOUR) Argent Msg  |
+--------------------------------+

 BILAN DU JOUR (feuille)            CAFÉ (résumés d'une ligne)
+--------------------------------+ +--------------------------------+
| Jeudi, jour 4                  | | ¤ 1 912 DH   J5 · ven.  ★ 3,3  |
| Ventes          + 486 DH       | +--------------------------------+
| Achats          − 210 DH       | | À FAIRE                        |
| Charges         −  60 DH       | | Lait : 1 jour. [ Commander ]   |
| ------------------------------ | +--------------------------------+
| Bénéfice        + 216 DH   ▲   | | Gamme et prix  noss-noss 7 DH >|
| 41 clients · 6 repartis ( ! )  | | Stock      3 j · lait bas  (!) >|
| Pourquoi : plus de lait à 17 h | | Personnel  toi seul           >|
| ★ 3,2 → 3,3                    | | Matériel   1 machine · usée   >|
|                                | | (cadenas) Marketing : étape 3  |
| [   Commander du lait        ] | |                                |
| [   Jour suivant             ] | +--------------------------------+
+--------------------------------+ | Quart. Café (JOUR) Argent Msg  |
                                   +--------------------------------+
```

Événements vers la page hôte : `ready` · `save` · `day_done {stage}` · `week_done` · `stage_up {stage}` · `seizure` · `share {kind}`. Rien d'autre.

## 7. Beaucoup de systèmes, un joueur pas noyé

1. **Déblocage progressif.** Jour 1 : Quartier, Journée, Café (prix et stock seulement), Messages. Argent apparaît au premier remboursement à la famille. Personnel et Matériel au local. Marketing au coffee shop. Investisseurs à l'extension. Un onglet fermé montre un cadenas et sa condition.
2. **Une seule « chose à faire »**, en haut de chaque écran, avec le bouton qui la règle. Priorité : blocage (rupture, loyer dû, panne) → événement → occasion → « Ouvre la journée ».
3. **Pastilles** sur les onglets : un « ! » ou un chiffre, jamais un simple point de couleur.
4. **Résumé d'une ligne** par système ; le détail est à un tap, jamais à deux.
5. **Le bilan explique** : une phrase « Pourquoi », et le bouton de la décision qui en découle.
6. **Réglages par défaut raisonnables** et, plus tard, automatismes à débloquer (commande automatique, gérant) : la corvée disparaît quand elle n'apprend plus rien.

## 8. Budget d'octets

| Poste | Ko |
|---|---|
| Squelette HTML et CSS (thème, onglets, cartes, feuilles, jauges) | 14 |
| 30 icônes SVG | 6,5 |
| Rendu isométrique, toucher, couches, épingles (base mesurée : 3,5) | 6 |
| Palette, 19 types, 10 quartiers (base mesurée : 1,7) | 2,5 |
| Scène de la journée, lecture du journal | 4 |
| Moteur pur (demande, prix, stock, personnel, matériel, marketing, finance, concurrence, commune, étapes) | 30 |
| Tables d'équilibrage (produits, fournisseurs, machines, prêts, 7 étapes) | 6 |
| Interpréteur d'événements (conditions, effets) | 4 |
| 100 événements × 210 octets | 21 |
| Histoire, SMS, messages (45) | 6 |
| Textes d'interface | 6 |
| Interface en JS (13 écrans et panneaux, navigation, « à faire ») | 24 |
| Sauvegarde durable, hôte, partage, graine, `window.__game` | 7 |
| Commentaires | 6 |
| **Total** | **143** |

**Marge : 7 Ko, soit 5 %.** Franchement : ça tient sur le papier et pas en pratique. Mes estimations ont une erreur d'au moins 20 %, et le dépôt donne l'échelle : Petit Mil, un seul plateau, pèse 68 Ko ; Zoo en Morceaux 125 Ko. La carte n'est pas le problème (8,5 Ko avec ses données) : ce sont le moteur, l'interface et les 100 événements.

Trois issues, par ordre de préférence :
- **A. Mesurer le fichier livré, pas la source.** Une étape de construction retire commentaires et indentation, voire minifie. Repères : commentaires et indentation font 11 % de Petit Mil **[mesuré]** ; la minification retire 24 % de mon moteur de rendu **[mesuré]**. Les 143 Ko deviendraient environ 115. Cela change la règle 1 (aujourd'hui aucun outil entre la source et le jeu) : décision du propriétaire.
- **B. Garder la règle telle quelle et livrer moins** : 60 événements, étapes 6 et 7 en version courte. Environ 125 Ko.
- **C. Relever la limite à 200 Ko pour ce jeu.**
Plusieurs fichiers : non, cela ajoute une requête réseau et casse le hors-ligne.

**Ce qui saute si on dépasse**, dans l'ordre : événements de 100 à 70 (−6 Ko) ; étapes 6 et 7 sans nouvelle carte (−5) ; investisseur institutionnel fondu dans l'investisseur privé (−2) ; clients animés (−2). Ne sautent jamais : la liste sans carte, la sauvegarde, les crochets de test.
Un test fait échouer le lot si le fichier dépasse son plafond.

## 9. Lots livrables

| Lot | Contenu | Cumul visé |
|---|---|---|
| **1. La rue** (premier lot jouable) | SMS d'ouverture, machine offerte, prêt familial ; choix de la gamme ; **un** quartier, 6 emplacements, 3 couches, liste ; journée automatique (regarder ou finir) ; bilan du jour ; prix ; stock à 4 articles, un fournisseur ; commune, trois renvois, saisie, choix rue ou local ; 15 événements ; sauvegarde ; robot de test. Étapes 1 et 2. | 55 Ko |
| 2. Le local | loyer, matériel et pannes, personnel, plusieurs fournisseurs et ruptures, prêt bancaire, concurrents actifs, bilan de semaine, partage, 35 événements, 3 quartiers | 85 Ko |
| 3. Le coffee shop | marketing, extension, investisseur privé, franchise et chaîne concurrentes, 30 événements, 10 quartiers | 115 Ko |
| 4. Franchise et villes | étapes 6 et 7, investisseur institutionnel, 20 événements, équilibrage, sons | 143 Ko |

Le lot 1 répond à la question qui décide de tout : regarder la journée et décider, sans arcade, est-ce que ça amuse ?

## 10. Tests

**Moteur pur, sans DOM**, extrait du fichier du jeu par l'outil de test, comme pour Petit Mil. Graine et horloge injectées ; aucune lecture de l'heure réelle dans le moteur.

- **Chaque étape est franchissable** : 3 robots à politique fixe (prudent, moyen, dépensier) × 20 graines. Chacun franchit chaque étape dans une fourchette de journées ; le test rougit si c'est trop long ou trop court.
- **Aucune impasse** : par construction, à zéro dirham la famille reprête un kit de rue. Le test le prouve : sur 2 000 états tirés de parties au hasard, il existe toujours une action, et un robot « de secours » retrouve un bénéfice positif en un nombre borné de journées.
- **Événements** : chacun des 100 est déclenché de force ; chaque choix laisse un état valide. Tout événement jamais rencontré par les robots est signalé.
- **Déterminisme** : même graine, mêmes décisions, même bilan ; « regarder » et « finir » donnent le même résultat.
- **Règle 10** : `levels` est la table des 7 étapes ; `loadLevel(n)` charge l'état type du début de l'étape n.
- **Carte** : `window.__game.map.cellXY(c, l)` et `pinXY(i)` rendent des coordonnées d'écran. Le test tape au centre de chaque épingle, puis à 15 px, et lit `state().selected` ; il vérifie l'écart de 48 px entre épingles à 320 et à 430 px, l'égalité entre carte et liste, un canvas non vide (part de pixels peints), l'absence de défilement, aux densités 1 et 2.

## 11. Risques et questions

| # | Risque | Parade |
|---|---|---|
| 1 | Le poids (§8) | décision A, B ou C avant le lot 2 ; plafond par lot |
| 2 | Sans arcade, la journée ennuie | lot 1 d'abord ; 40 s au plus ; « Finir » toujours là |
| 3 | Carte illisible à 320 px | 3 étages au plus, mode à plat, 6 emplacements, liste |
| 4 | Dix systèmes à équilibrer | robots dès le lot 1 ; un système nouveau par lot |
| 5 | Performance réelle inconnue | mesure sur un vrai téléphone au lot 1 |
| 6 | Ressembler à un jeu du genre | palette, bâtiments, icônes et interface à nous ; revue visuelle par lot |
| 7 | Commune et saisie (hérité de la fiche, décision 2) | avis juridique et relecture locale, toujours en attente |

**Questions au propriétaire**
1. **Poids** : A (mesurer le fichier livré après nettoyage), B (60 événements) ou C (200 Ko pour ce jeu) ?
2. **Six emplacements marqués par quartier** au lieu de 64 cases libres : d'accord ? C'est le prix d'un toucher fiable à 320 px.
3. **Quel quartier pour le lot 1**, et la mosquée absente de la carte te convient-elle ?
