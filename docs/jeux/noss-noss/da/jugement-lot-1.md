# Noss-Noss, lot 1 : jugement du directeur artistique (24 décembre 2026)

Vu en jouant au doigt en 320 × 568 et 430 × 932, en carriole et en voiture : toute l'ouverture, les quatre cartes, les quatre créneaux, un événement, le bilan, les feuilles. La pluie a été forcée par une sauvegarde modifiée. Pas vu sur un vrai téléphone.

## 1. Verdict

C'est bien B par la composition, les couleurs et l'enseigne, et c'est assez simple : on voit la carriole d'abord, la réserve du propriétaire est levée.
Mais un joueur ne croit pas encore qu'un illustrateur l'a fait : le trait est égal partout, la peinture est presque lisse, les lettres se collent et le bas d'écran reste une application bien rangée. Il manque la main, pas du contenu.

**À garder tel quel** : le soir et ses fenêtres allumées, la carriole, les façades calmes, la barre de stock sur fond unique, un seul bouton rouge.

## 2. Dix consignes, par effet sur l'œil

Unités : celles du code (scène de 300 de large), sauf mention « px ». `direction-B.js` contient déjà les fonctions citées.

**1. Rendre la peinture visible (toutes les images).** C'est la perte principale depuis la référence.
- `peint` : pas de 5 à 11 aujourd'hui, 2,1 dans la référence. Mettre 2,6 sur les façades et les objets, 4 sur le ciel et la route.
- Peindre aussi ce qui est encore en aplat par `form` et `fill` : auvent, caisse, voiture, vêtements, contraste `k` à 0,09.
- `contour` : épaisseur constante aujourd'hui. Reprendre le `trait` en polygone de la référence, largeur variant de ±12 %.
- Remettre `patine` : un point pour 70 unités carrées, opacité 0,05 à 0,14, peinte une fois dans le décor en cache.
- Garde-fou : si un décor dépasse 600 ms avec le processeur ralenti six fois, remonter le pas à 3,4.

**2. Décoller et incliner les lettres (titres, argent, bouton rouge).** « Finir », « installe », « Ghallef » se lisent comme un bloc : un fût fait 2,9 de large et l'intervalle fait 2,9.
- `path` : intervalle 2,9 → 3,7 ; graisse 0,23 → 0,21 ; inclinaison 0,10 (perdue).
- Ombre : aujourd'hui une copie décalée, qui fait double image. La remplir en bloc, par copies tous les 0,4 px jusqu'à 0,13 × la taille.
- Reflet `#FFE08A`, trait de 0,045 × la taille, sur la seule enseigne jaune « Noss-Noss ».
- Vérifier « Refaire le plein · 124 DH » en 320 : réduire la taille si le mot déborde.

**3. Repeindre le ciel de chaque heure (journée).** La teinte multipliée sur le bleu donne un ciel kaki le matin et vert olive l'après-midi.
- Ciel : matin `#F6D9C0`, midi `#BFE3DC`, après-midi `#F5C886`, soir `#3B4478`, pluie `#9FB0BC`. La teinte ne s'applique plus qu'aux façades et au sol.
- Peindre le ciel en trois bandes au bord irrégulier, de la plus foncée en haut (−14 %) à la plus claire à l'horizon (+25 %).
- Astre : rayon 12 → 20, à 0,92 de la largeur pour ne plus être mordu par l'immeuble. Le soir, une lune crème `#F8EFD8`, pas un soleil rosâtre.

**4. Remettre en scène la file (journée).** Des clients se superposent et forment un corps à deux têtes ; ceux qui partent marchent à reculons.
- Trois clients au plus au lieu de quatre, écart de 36 au moins.
- Un client servi se retourne vers la droite et passe 5 plus bas que la file, donc devant elle.
- Carriole : échelle 1,05 → 1,2 quand la scène dépasse 250 de haut ; file à 103 du centre.
- Voiture : le vendeur passe **derrière** une tablette prolongée de 62 à 78, avec un panneau rouge de 26 de haut qui lui cache les jambes. Il ne peut plus être pris pour un client.

**5. Peindre le bas d'écran (partout).** Coins ronds, crème uni et icônes au trait viennent d'une bibliothèque d'application.
- Une tuile de coups de pinceau de 256 px, fabriquée une fois par canvas, opacité 6 %, en fond du bandeau, du turquoise et des panneaux crème.
- Coins : 8 et 6 px → 2 px. Filet intérieur vermillon de 1,5 px, à 4 px du bord, sur la barre de stock et la fiche d'emplacement seulement.
- Icônes de stock et des quatre actions : silhouettes pleines bleu nuit avec une touche crème, au lieu du trait de 2 px.
- Bouton choisi (« ×3 », numéro, gamme) : filet crème intérieur de 2 px, sinon c'est un trou noir.

**6. Donner des visages (Yassine, choix du personnage, clients).**
- Yassine est petit, loin de sa machine, et ses sourcils le rendent menaçant. Échelle fixe 0,74 → `min(1,3 ; (H − 20) / 205)`, centre à 0,62 de la largeur, devant la machine, la main posée dessus comme dans la référence.
- Sourcils : points (8, −19), (16, −22), (25, −17), épaisseur 3,6.
- Portraits : supprimer le bras, qui fait un boudin contre le cou, et élargir les épaules.
- Tous : pommette vermillon de rayon 1,5 à 45 %, ombre sur l'arrière du visage.

**7. Faire lire les rues (carte d'emplacement).**
- Rues crème sur sol crème : les passer en `#66647A`, comme la chaussée de la journée.
- Hauteurs : bureaux 4-5 → 3, Maârif 3-4 → 2-3.
- Prolonger le sol et les rues de quatre cases au-delà du losange, sans bâtiment : le quartier ne flotte plus sur l'orange, surtout en 430.
- Épingles de l'autre véhicule : numéro seul, centré, bord pointillé. Le pictogramme écrasé dessous est illisible.
- Californie : les palmes flottent au-dessus du tronc. Monter le tronc de 1 à 2,2.

**8. Remplir le bilan avec la fin de journée.** Placer sous le bandeau la scène du soir du lieu joué : la carriole seule, sans client ni véhicule. Elle prend la place du vide (environ 160 px en 320, 360 px en 430) ; titre, somme et comptes suivent, serrés. La masquer s'il reste moins de 90 px.

**9. Recadrer l'ouverture en 430.** Les images grandissent, pas leur sujet.
- Accueil : enseigne et carriole à l'échelle 1,25, sans dépasser les bords ; écart entre elles de 60 au plus.
- Véhicules : largeur logique 250 → 205 pour la carriole, 235 pour la voiture ; sol à 22 % de la hauteur.
- Gamme : image à 40 % de la hauteur au plus, contour du verre à 2,4 px.
- Personnage : portraits extensibles jusqu'à 340 px, au lieu de 150 px entre deux vides.
- Quartiers : hauteur maximale 110 → 170 px, vignette 104 → 132 px, un seul signe centré par quartier : tour à gradins, bâches, palmier et bougainvillier, arbres ronds.

**10. Corriger ce qui trahit la machine.**
- Pluie : gouttes alignées en rangées, immobiles, sous un soleil. Positions tirées au hasard, longueur 9 à 16 px, chute de 500 px/s (fixe si mouvement réduit), pas d'astre.
- Bureaux, station, sortie : un voile rectangulaire à bord net se voit sur les façades. Le supprimer, baisser plutôt la façade du milieu.
- Carriole : les roues mangent le premier N et le dernier s de « Noss-Noss ». Taille 9,4 → 7,6.
- « Usure de la machine : 7 / % » : espace insécable.

**Ordre conseillé** : 1, 2, 3 et 4 d'abord, puis nouvelles captures. Ces quatre-là décident si l'on croit au peintre.

## 3. Les deux choix à juger

**Argent en crème à ombre rouge : oui, on garde.** La règle des quatre couleurs prime, et le contraste est meilleur (13,1 contre 8,4 pour le jaune sur bleu nuit). Le jaune y gagne un rôle : il appartient au stand et à l'enseigne, donc il désigne le héros. Condition : la consigne 2, car aujourd'hui les chiffres se touchent.

**Barre du soleil supprimée : oui, on ne la remet pas.** L'heure en haut et le créneau souligné suffisent. Le ciel doit prendre le relais : consigne 3, et l'astre change de hauteur, sans élément en plus. Bas le matin (0,30 de la hauteur du ciel), haut à midi (0,12), moyen l'après-midi (0,22), lune le soir (0,14).
