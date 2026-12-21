# Qui va où (les-familles) — contenu

**À valider par un humain avant publication.**

50 grilles de 12 mots (les 20 premières n'ont pas changé ; les niveaux 21 à 50 sont **nouveaux et à valider par un humain avant publication**) à ranger en 4 familles de 3 (3 erreurs permises, la 4e termine la partie ; les erreurs des parties perdues et des défis s'additionnent jusqu'à la première victoire du niveau). Source : `tools/les-familles/data.js` ; preuve d'unicité : `node tools/les-familles/verify.js` (relancé par `node tests/les-familles.spec.js`).

## Ce qui est contrôlé par script, et ce qui ne l'est pas

- Contrôlé : avec la table « famille → tous les mots du lot qui lui appartiennent » (`CATS` dans `data.js`, un mot qui va dans deux familles est listé dans les deux), chaque grille n'a qu'une seule répartition complète en 4 triples de mots partageant au moins une famille de la table. Deux grilles partagent au plus un mot ; aucune famille n'est reprise telle quelle ; tout mot de la table sert dans une grille ; mots de 9 lettres au plus, sans espace ni trait d'union.
- Non contrôlé : l'exhaustivité de la table. Elle est écrite à la main et relue famille par famille. Les relectures ont déjà trouvé des oublis (tabouret/banc, piment/gingembre, soleil/orage, puis maillot, qui est aussi du matériel de sport : le niveau 18 avait deux solutions, le mot est retiré). Dernière relecture : arbitre, gardien (métiers), tailleur (habit), fromager (métier), aubergine et acajou (couleurs), batterie (ustensile), sifflet (instrument), tir (sport) ajoutés aux familles concernées. Seul un humain peut dire s'il reste une lecture oubliée ou une famille discutable. Mots à relire en priorité : plantain (fruit / féculent, niveau 17), bureau (meuble / pièce, 9), sifflet (on souffle dedans / au football, 13), mètre (unité / outil de bricolage, 14), basket (chaussure / sport, 15), gardien (métiers / football, 19), batterie (percussions / véhicule, 18), piment (assaisonner / légume, 10).
- Aucune marque, aucun nom de personne, rien de politique ni de religieux. Aucune compréhension régionale vérifiée : acajou, fromager, muscade, poireau, handball sont à confirmer pour l'Afrique francophone.
- Difficulté : niveaux 1-5 sans piège ; 6-15 un mot qui pourrait aller dans une autre famille ; 16-19 deux pièges ; 20 trois pièges. Aux niveaux 18, 19 et 20, les pièges s'enchaînent (un mot forcé en impose un autre).
- Niveaux 21-50 : même principe, par blocs de cinq. Le nombre de pièges par bloc ne baisse jamais (contrôlé par le script) : 0, 5, 5, 11, 12 pour les niveaux 1-25, puis 14, 15, 17, 18, 20 pour les niveaux 26-50 ; jusqu'à 4 pièges par grille. Les familles deviennent plus techniques (pièces d'un vélo ou d'un véhicule, football, cultures à vendre, tissus, métaux, planètes, mois, formes, nombres). Les pièges se recoupent : un même mot tient deux familles de la grille (mercure : métal / planète ; saumon : poisson / couleur ; cacao : culture / boisson).
- À confirmer en priorité pour l'Afrique francophone (21-50) : bissap, silure, tilapia, capitaine (poisson), fromager, karité, bongo, marelle, ludo, pétanque, lutte ; les couleurs ordinaires mais ambiguës bordeaux, aubergine, ocre, acajou, saumon, crème ; les mots rares ou savants satin, foie, estomac, uranus, lilas, trombone, zinc, niébé, acier. Aucun nom de marque, de personne, rien de politique ni de religieux.
- Table de mots : 404 mots, tous dans une grille (le script refuse un mot de la table qui n'est dans aucune grille). Les grilles 21-50 peuvent partager jusqu'à 4 mots avec une autre grille (les 20 premières : 1 au plus), mais jamais une famille entière (contrôlé).

## Niveau 1

- Croix ✚ — **Fruits** : mangue, banane, papaye
- Cœur ♥ — **Couleurs** : rouge, bleu, vert
- Étoile ✦ — **Le corps** : main, pied, tête
- Triangle ▲ — **À la ferme** : vache, chèvre, âne
- Pièges : aucun

## Niveau 2

- Croix ✚ — **Transports** : taxi, bus, train
- Cœur ♥ — **Légumes** : carotte, oignon, chou
- Étoile ✦ — **Dans le cartable** : cahier, stylo, gomme
- Triangle ▲ — **Meubles** : lit, chaise, armoire
- Pièges : aucun

## Niveau 3

- Croix ✚ — **Boissons** : eau, lait, jus
- Cœur ♥ — **Sports** : foot, judo, boxe
- Étoile ✦ — **Instruments de musique** : kora, flûte, guitare
- Triangle ▲ — **Le temps qu'il fait** : pluie, vent, orage
- Pièges : aucun

## Niveau 4

- Croix ✚ — **Métiers** : médecin, boulanger, chauffeur
- Cœur ♥ — **Animaux sauvages** : lion, girafe, zèbre
- Étoile ✦ — **Habits** : pagne, robe, chemise
- Triangle ▲ — **Parties d'une maison** : toit, mur, porte
- Pièges : aucun

## Niveau 5

- Croix ✚ — **La famille** : père, oncle, cousin
- Cœur ♥ — **Arbres** : baobab, palmier, manguier
- Étoile ✦ — **Ustensiles de cuisine** : marmite, cuillère, assiette
- Triangle ▲ — **Insectes** : fourmi, abeille, moustique
- Pièges : aucun

## Niveau 6

- Croix ✚ — **Fruits** : ananas, goyave, orange
- Cœur ♥ — **Couleurs** : jaune, noir, blanc
- Étoile ✦ — **Sports** : natation, course, lutte
- Triangle ▲ — **Poissons** : thon, sardine, carpe
- Pièges : orange (Fruits / Couleurs)

## Niveau 7

- Croix ✚ — **L'argent** : billet, monnaie, pièce
- Cœur ♥ — **Pièces de la maison** : salon, chambre, cuisine
- Étoile ✦ — **Percussions** : djembé, tambour, balafon
- Triangle ▲ — **Matières à l'école** : maths, dessin, histoire
- Pièges : pièce (Pièces de la maison / L'argent)

## Niveau 8

- Croix ✚ — **Oiseaux** : aigle, perroquet, coq
- Cœur ♥ — **À la ferme** : cochon, cheval, mouton
- Étoile ✦ — **Boissons** : thé, café, soda
- Triangle ▲ — **Saveurs** : sucré, salé, amer
- Pièges : coq (À la ferme / Oiseaux)

## Niveau 9

- Croix ✚ — **Meubles** : fauteuil, étagère, commode
- Cœur ♥ — **Pièces de la maison** : grenier, couloir, bureau
- Étoile ✦ — **Transports** : moto, pirogue, avion
- Triangle ▲ — **Métiers** : tailleur, maçon, pêcheur
- Pièges : bureau (Meubles / Pièces de la maison)

## Niveau 10

- Croix ✚ — **Pour assaisonner** : sel, poivre, muscade
- Cœur ♥ — **Légumes** : gombo, aubergine, piment
- Étoile ✦ — **Céréales** : riz, mil, blé
- Triangle ▲ — **Façons de cuire** : frire, griller, bouillir
- Pièges : piment (Légumes / Pour assaisonner)

## Niveau 11

- Croix ✚ — **Fleurs** : hibiscus, jasmin, rose
- Cœur ♥ — **Couleurs** : gris, violet, beige
- Étoile ✦ — **Moments de la journée** : matin, midi, soir
- Triangle ▲ — **Animaux sauvages** : éléphant, crocodile, gazelle
- Pièges : rose (Couleurs / Fleurs)

## Niveau 12

- Croix ✚ — **Astres** : lune, étoile, soleil
- Cœur ♥ — **Le temps qu'il fait** : brume, grêle, nuage
- Étoile ✦ — **Reliefs** : vallée, falaise, colline
- Triangle ▲ — **Étendues d'eau** : fleuve, lac, mare
- Pièges : soleil (Le temps qu'il fait / Astres)

## Niveau 13

- Croix ✚ — **On souffle dedans** : trompette, saxophone, sifflet
- Cœur ♥ — **Au football** : penalty, tir, corner
- Étoile ✦ — **Arbres** : cocotier, acajou, fromager
- Triangle ▲ — **Insectes** : termite, criquet, mouche
- Pièges : sifflet (Instruments de musique / On souffle dedans / Au football)

## Niveau 14

- Croix ✚ — **Unités de mesure** : kilo, litre, mètre
- Cœur ♥ — **Outils de bricolage** : marteau, scie, tournevis
- Étoile ✦ — **Outils du champ** : houe, râteau, faucille
- Triangle ▲ — **Au marché** : étal, panier, balance
- Pièges : mètre (Unités de mesure / Outils de bricolage)

## Niveau 15

- Croix ✚ — **Chaussures** : sandale, botte, basket
- Cœur ♥ — **Sports** : volley, karaté, handball
- Étoile ✦ — **Légumes** : poireau, navet, courgette
- Triangle ▲ — **La famille** : tante, frère, sœur
- Pièges : basket (Sports / Chaussures)

## Niveau 16

- Croix ✚ — **Dans le cartable** : crayon, règle, feuille
- Cœur ♥ — **Parties d'une plante** : racine, tige, graine
- Étoile ✦ — **Oiseaux** : hibou, vautour, poule
- Triangle ▲ — **À la ferme** : lapin, brebis, veau
- Pièges : feuille (Dans le cartable / Parties d'une plante) ; poule (À la ferme / Oiseaux)

## Niveau 17

- Croix ✚ — **Fruits** : citron, pastèque, plantain
- Cœur ♥ — **Couleurs** : turquoise, doré, orange
- Étoile ✦ — **Féculents** : manioc, igname, patate
- Triangle ▲ — **Animaux sauvages** : singe, léopard, buffle
- Pièges : plantain (Fruits / Féculents) ; orange (Fruits / Couleurs)

## Niveau 18

- Croix ✚ — **Percussions** : cymbale, maracas, batterie
- Cœur ♥ — **Pièces d'un véhicule** : moteur, frein, klaxon
- Étoile ✦ — **Matériel de sport** : raquette, haltère, ballon
- Triangle ▲ — **Au football** : but, arbitre, corner
- Pièges : batterie (Instruments de musique / Percussions / Ustensiles de cuisine / Pièces d'un véhicule) ; ballon (Au football / Matériel de sport)

## Niveau 19

- Croix ✚ — **Matériel de sport** : corde, tapis, ballon
- Cœur ♥ — **Au football** : dribble, carton, gardien
- Étoile ✦ — **Métiers** : forgeron, potier, menuisier
- Triangle ▲ — **Jours de la semaine** : lundi, mardi, samedi
- Pièges : ballon (Au football / Matériel de sport) ; gardien (Métiers / Au football)

## Niveau 20

- Croix ✚ — **Fruits** : raisin, datte, orange
- Cœur ♥ — **Couleurs** : pourpre, bordeaux, crème
- Étoile ✦ — **Fleurs** : orchidée, lys, rose
- Triangle ▲ — **Métiers** : coiffeur, infirmier, avocat
- Pièges : orange (Fruits / Couleurs) ; rose (Couleurs / Fleurs) ; avocat (Fruits / Métiers)

## Niveau 21

- Croix ✚ — **Les mois** : mars, juin, novembre
- Cœur ♥ — **Les planètes** : neptune, jupiter, terre
- Étoile ✦ — **Métaux** : mercure, plomb, fer
- Triangle ▲ — **Parties d'une maison** : plafond, fenêtre, porte
- Pièges : mars (Les mois / Les planètes) ; mercure (Les planètes / Métaux)

## Niveau 22

- Croix ✚ — **Insectes** : papillon, mouche, abeille
- Cœur ♥ — **Les jeux** : marelle, ludo, billes
- Étoile ✦ — **Les nages** : brasse, crawl, dos
- Triangle ▲ — **Sports** : pétanque, course, rugby
- Pièges : papillon (Insectes / Les nages) ; pétanque (Les jeux / Sports)

## Niveau 23

- Croix ✚ — **Légumes** : radis, carotte, courgette
- Cœur ♥ — **Couleurs** : aubergine, argent, acajou
- Étoile ✦ — **Poissons** : saumon, sardine, requin
- Triangle ▲ — **Pour assaisonner** : curry, basilic, thym
- Pièges : aubergine (Légumes / Couleurs) ; saumon (Couleurs / Poissons)

## Niveau 24

- Croix ✚ — **Reliefs** : vallée, désert, montagne
- Cœur ♥ — **Ustensiles de cuisine** : plateau, couteau, mortier
- Étoile ✦ — **Percussions** : triangle, batterie, bongo
- Triangle ▲ — **Les formes** : cercle, losange, rectangle
- Pièges : plateau (Reliefs / Ustensiles de cuisine) ; triangle (Percussions / Les formes) ; batterie (Ustensiles de cuisine / Percussions)

## Niveau 25

- Croix ✚ — **Pour pêcher** : filet, pirogue, hameçon
- Cœur ♥ — **Transports** : tracteur, camion, taxi
- Étoile ✦ — **Au football** : penalty, carton, buteur
- Triangle ▲ — **Chaussures** : crampon, babouche, botte
- Pièges : filet (Pour pêcher / Au football) ; pirogue (Pour pêcher / Transports) ; crampon (Au football / Chaussures)

## Niveau 26

- Croix ✚ — **Boissons** : tisane, sirop, lait
- Cœur ♥ — **Cultures à vendre** : cacao, café, arachide
- Étoile ✦ — **Aux échecs** : tour, pion, fou
- Triangle ▲ — **Les éléments** : feu, air, terre
- Pièges : cacao (Boissons / Cultures à vendre) ; café (Boissons / Cultures à vendre)

## Niveau 27

- Croix ✚ — **Arbres** : palmier, bananier, oranger
- Cœur ♥ — **Métiers** : maître, fromager, avocat
- Étoile ✦ — **Fruits** : pomme, ananas, tomate
- Triangle ▲ — **Dans la classe** : craie, pupitre, bureau
- Pièges : maître (Métiers / Dans la classe) ; fromager (Arbres / Métiers) ; avocat (Métiers / Fruits)

## Niveau 28

- Croix ✚ — **Pièces d'un véhicule** : bougie, volant, moteur
- Cœur ♥ — **Jours de la semaine** : lundi, jeudi, dimanche
- Étoile ✦ — **Pour s'éclairer** : lampe, lanterne, ampoule
- Triangle ▲ — **Sur un vélo** : pneu, roue, guidon
- Pièges : bougie (Pièces d'un véhicule / Pour s'éclairer) ; pneu (Pièces d'un véhicule / Sur un vélo) ; roue (Pièces d'un véhicule / Sur un vélo)

## Niveau 29

- Croix ✚ — **À la ferme** : dinde, canard, âne
- Cœur ♥ — **Métiers** : tailleur, cuisinier, facteur
- Étoile ✦ — **Habits** : jupe, boubou, short
- Triangle ▲ — **Oiseaux** : cigogne, hibou, aigle
- Pièges : dinde (À la ferme / Oiseaux) ; canard (À la ferme / Oiseaux) ; tailleur (Métiers / Habits)

## Niveau 30

- Croix ✚ — **Pour se laver** : brosse, savon, shampoing
- Cœur ♥ — **Dans la mer** : éponge, requin, baleine
- Étoile ✦ — **Poissons** : capitaine, sardine, tilapia
- Triangle ▲ — **Couleurs** : saumon, marron, ocre
- Pièges : éponge (Pour se laver / Dans la mer) ; requin (Dans la mer / Poissons) ; saumon (Poissons / Couleurs)

## Niveau 31

- Croix ✚ — **Tissus** : satin, soie, velours
- Cœur ♥ — **Cultures à vendre** : coton, cacao, arachide
- Étoile ✦ — **Boissons** : lait, bissap, limonade
- Triangle ▲ — **Produits laitiers** : yaourt, beurre, crème
- Pièges : coton (Tissus / Cultures à vendre) ; cacao (Cultures à vendre / Boissons) ; lait (Boissons / Produits laitiers)

## Niveau 32

- Croix ✚ — **À la ferme** : bélier, agneau, vache
- Cœur ♥ — **Aux cartes** : trèfle, carreau, pique
- Étoile ✦ — **Dans le corps** : cœur, foie, estomac
- Triangle ▲ — **Oiseaux** : coq, pintade, moineau
- Pièges : cœur (Aux cartes / Dans le corps) ; coq (À la ferme / Oiseaux) ; pintade (À la ferme / Oiseaux)

## Niveau 33

- Croix ✚ — **Pour s'éclairer** : ampoule, torche, lampe
- Cœur ♥ — **Pièces d'un véhicule** : batterie, phare, bougie
- Étoile ✦ — **Reptiles** : caméléon, serpent, python
- Triangle ▲ — **Ustensiles de cuisine** : bol, pilon, tasse
- Pièges : batterie (Pièces d'un véhicule / Ustensiles de cuisine) ; phare (Pour s'éclairer / Pièces d'un véhicule) ; bougie (Pour s'éclairer / Pièces d'un véhicule)

## Niveau 34

- Croix ✚ — **Légumes** : piment, tomate, oignon
- Cœur ♥ — **Pour assaisonner** : thym, basilic, cumin
- Étoile ✦ — **Fruits** : avocat, poire, plantain
- Triangle ▲ — **Pour construire** : brique, sable, bois
- Pièges : piment (Légumes / Pour assaisonner) ; tomate (Légumes / Fruits) ; oignon (Légumes / Pour assaisonner)

## Niveau 35

- Croix ✚ — **Les jeux** : ludo, cartes, toupie
- Cœur ♥ — **Sports** : pétanque, tennis, rugby
- Étoile ✦ — **Au football** : crampon, carton, tribune
- Triangle ▲ — **Chaussures** : basket, babouche, sabot
- Pièges : pétanque (Les jeux / Sports) ; crampon (Au football / Chaussures) ; basket (Sports / Chaussures)

## Niveau 36

- Croix ✚ — **Les mois** : février, août, mai
- Cœur ♥ — **Les planètes** : mars, uranus, vénus
- Étoile ✦ — **Les éléments** : terre, eau, air
- Triangle ▲ — **Métaux** : mercure, plomb, argent
- Pièges : mars (Les mois / Les planètes) ; terre (Les planètes / Les éléments) ; mercure (Les planètes / Métaux)

## Niveau 37

- Croix ✚ — **Dans la classe** : élève, craie, bureau
- Cœur ♥ — **Sur un vélo** : selle, sonnette, guidon
- Étoile ✦ — **Métiers** : maître, chauffeur, cuisinier
- Triangle ▲ — **Pièces d'un véhicule** : pneu, pédale, volant
- Pièges : maître (Dans la classe / Métiers) ; pneu (Sur un vélo / Pièces d'un véhicule) ; pédale (Sur un vélo / Pièces d'un véhicule)

## Niveau 38

- Croix ✚ — **Poissons** : dorade, silure, maquereau
- Cœur ♥ — **Couleurs** : crème, saumon, violet
- Étoile ✦ — **Produits laitiers** : yaourt, fromage, beurre
- Triangle ▲ — **Fleurs** : lilas, violette, tournesol
- Pièges : crème (Couleurs / Produits laitiers) ; saumon (Poissons / Couleurs) ; lilas (Couleurs / Fleurs)

## Niveau 39

- Croix ✚ — **On souffle dedans** : sifflet, flûte, trombone
- Cœur ♥ — **Au football** : arbitre, gardien, tribune
- Étoile ✦ — **Habits** : tailleur, veste, pagne
- Triangle ▲ — **Métiers** : vendeur, avocat, plombier
- Pièges : sifflet (On souffle dedans / Au football) ; arbitre (Au football / Métiers) ; gardien (Au football / Métiers) ; tailleur (Habits / Métiers)

## Niveau 40

- Croix ✚ — **Percussions** : triangle, batterie, djembé
- Cœur ♥ — **Les formes** : rectangle, ovale, cercle
- Étoile ✦ — **Pièces d'un véhicule** : phare, volant, bougie
- Triangle ▲ — **Sur un vélo** : pédale, pneu, chaîne
- Pièges : triangle (Percussions / Les formes) ; batterie (Percussions / Pièces d'un véhicule) ; pédale (Pièces d'un véhicule / Sur un vélo) ; pneu (Pièces d'un véhicule / Sur un vélo)

## Niveau 41

- Croix ✚ — **Produits laitiers** : lait, beurre, fromage
- Cœur ♥ — **Couleurs** : acajou, crème, marron
- Étoile ✦ — **Légumes** : aubergine, concombre, chou
- Triangle ▲ — **Arbres** : oranger, palmier, teck
- Pièges : acajou (Couleurs / Arbres) ; crème (Produits laitiers / Couleurs) ; aubergine (Couleurs / Légumes)

## Niveau 42

- Croix ✚ — **Pour assaisonner** : oignon, ail, laurier
- Cœur ♥ — **Reliefs** : plateau, désert, colline
- Étoile ✦ — **Ustensiles de cuisine** : mortier, cuillère, calebasse
- Triangle ▲ — **Légumes** : épinard, radis, salade
- Pièges : oignon (Pour assaisonner / Légumes) ; ail (Pour assaisonner / Légumes) ; plateau (Reliefs / Ustensiles de cuisine)

## Niveau 43

- Croix ✚ — **Pièces de la maison** : bureau, véranda, cave
- Cœur ♥ — **Dans la classe** : maître, tableau, pupitre
- Étoile ✦ — **Métiers** : gardien, arbitre, facteur
- Triangle ▲ — **Au football** : crampon, sifflet, filet
- Pièges : bureau (Pièces de la maison / Dans la classe) ; maître (Dans la classe / Métiers) ; gardien (Métiers / Au football) ; arbitre (Métiers / Au football)

## Niveau 44

- Croix ✚ — **Fleurs** : rose, lilas, violette
- Cœur ♥ — **Couleurs** : acajou, noir, bleu
- Étoile ✦ — **Métaux** : argent, plomb, zinc
- Triangle ▲ — **Les planètes** : mercure, neptune, saturne
- Pièges : rose (Fleurs / Couleurs) ; lilas (Fleurs / Couleurs) ; argent (Couleurs / Métaux) ; mercure (Métaux / Les planètes)

## Niveau 45

- Croix ✚ — **Reliefs** : plateau, montagne, colline
- Cœur ♥ — **Ustensiles de cuisine** : calebasse, pilon, poêle
- Étoile ✦ — **Pièces d'un véhicule** : roue, pneu, batterie
- Triangle ▲ — **Sur un vélo** : chaîne, guidon, selle
- Pièges : plateau (Reliefs / Ustensiles de cuisine) ; roue (Pièces d'un véhicule / Sur un vélo) ; pneu (Pièces d'un véhicule / Sur un vélo) ; batterie (Ustensiles de cuisine / Pièces d'un véhicule)

## Niveau 46

- Croix ✚ — **Au football** : gardien, filet, arbitre
- Cœur ♥ — **Métiers** : fromager, tailleur, facteur
- Étoile ✦ — **Arbres** : bambou, baobab, oranger
- Triangle ▲ — **Pour pêcher** : appât, canne, hameçon
- Pièges : gardien (Au football / Métiers) ; filet (Au football / Pour pêcher) ; arbitre (Au football / Métiers) ; fromager (Métiers / Arbres)

## Niveau 47

- Croix ✚ — **Légumes** : tomate, oignon, ail
- Cœur ♥ — **Pour assaisonner** : thym, curry, poivre
- Étoile ✦ — **Fruits** : citron, mangue, corossol
- Triangle ▲ — **Métiers** : avocat, chauffeur, fromager
- Pièges : tomate (Légumes / Fruits) ; oignon (Légumes / Pour assaisonner) ; ail (Légumes / Pour assaisonner) ; avocat (Fruits / Métiers)

## Niveau 48

- Croix ✚ — **Fleurs** : lilas, rose, tulipe
- Cœur ♥ — **Couleurs** : aubergine, argent, jaune
- Étoile ✦ — **Légumes** : patate, niébé, épinard
- Triangle ▲ — **Métaux** : acier, plomb, fer
- Pièges : lilas (Fleurs / Couleurs) ; rose (Fleurs / Couleurs) ; aubergine (Couleurs / Légumes) ; argent (Couleurs / Métaux)

## Niveau 49

- Croix ✚ — **Sur un vélo** : guidon, sonnette, chaîne
- Cœur ♥ — **Pour assaisonner** : ail, piment, cannelle
- Étoile ✦ — **Légumes** : betterave, concombre, chou
- Triangle ▲ — **Pièces d'un véhicule** : pneu, frein, phare
- Pièges : ail (Pour assaisonner / Légumes) ; piment (Pour assaisonner / Légumes) ; pneu (Sur un vélo / Pièces d'un véhicule) ; frein (Sur un vélo / Pièces d'un véhicule)

## Niveau 50

- Croix ✚ — **Sports** : tennis, rugby, natation
- Cœur ♥ — **Au football** : gardien, arbitre, tir
- Étoile ✦ — **Habits** : robe, short, veste
- Triangle ▲ — **Métiers** : tailleur, pilote, couturier
- Pièges : gardien (Au football / Métiers) ; arbitre (Au football / Métiers) ; tir (Sports / Au football) ; tailleur (Habits / Métiers)
