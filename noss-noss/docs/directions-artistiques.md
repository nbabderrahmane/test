# Noss-Noss : trois directions artistiques

À regarder d'abord : `da/comparatif.png` (l'écran actuel, puis A, B, C). Ensuite les planches `da/direction-A.png`, `B`, `C`.
Tout est dessiné par du code, lettres comprises : aucune image, aucune police. Sources : `da/direction-A.js`, `B`, `C`.

**Recommandation : B, « Le peintre d'enseignes ».**

## Ce que la première planche a raté

- **Un tableau de bord avec un décor.** Cartes blanches arrondies, filet noir, chiffres en police système : la moitié basse était une application de gestion. Aucun objet du café n'y servait d'interface.
- **Une ville copiée-collée.** Un seul immeuble beige répété trente fois. Le regard allait aux façades, pas à la carriole.
- **Pas de lumière, pas de matière, pas de main.** Des aplats exacts, un trait partout égal, des clients en cubes.
- **Le lieu était dit, pas montré.** Sans le texte, rien ne disait Casablanca.
- **Mon erreur de méthode.** J'ai écrit des règles de cohérence et de contraste, puis pris leur respect pour une direction. Et j'ai proposé une seule piste, donc aucun choix.

## A. La maquette au couchant

**Parti pris.** Le Maârif est une maquette en volume, éclairée par le soleil de 19 h, avec de vraies ombres portées. L'interface est l'arrière du comptoir : caisse en laiton, piles de pièces, bocaux, rideau de fer qu'on baisse pour finir la journée.

- **Ce qu'elle gagne.** L'effet le plus fort au premier regard. La vue en relief est conservée. Le stock se lit dans les bocaux.
- **Ce qu'elle coûte.** La lumière est calculée : 25 à 26 s par décor avec un processeur ralenti six fois, donc impossible en direct sur un petit téléphone. Il faut calculer les décors à l'avance et les ranger dans le fichier : 70 à 130 Ko par écran 960 × 1704, un tiers de plus une fois encodé. Six à huit décors tiennent dans 1 Mo, pas toutes les heures de tous les quartiers. Code : 72 Ko. Intégration : la plus lourde (clients, météo et améliorations à recaler sur un décor figé).
- **Ses risques.** L'image embarquée demande une dérogation à la règle « dessin par CSS, SVG ou canvas ». Chaque nouveau lieu oblige à refaire un calcul. Les figurines en volume sont un style déjà très vu.
- **Contrastes.** Crème sur bleu 7,1 (5,2 sous le reflet) ; encre sur ocre 8,4 ; encre sur crème 14,4.

## B. Le peintre d'enseignes

**Parti pris.** Toute la ville est peinte à la main, comme les devantures de mahlaba : lettres au pinceau avec ombre franche, filets, main qui pointe, couleurs à l'huile un peu usées. On regarde la rue de face, comme un client qui attend son café.

- **Ce qu'elle gagne.** Le lieu est dans le style lui-même, pas seulement dans le décor. Les personnages sont grands, on voit qui attend. La carriole est au centre. Boutons, compteurs et titre parlent la même langue, réutilisable pour l'icône et le partage.
- **Ce qu'elle coûte.** 50 Ko de code. Écran dessiné en 0,2 à 0,3 s, 1,5 à 1,8 s avec un processeur ralenti six fois : une fois à l'ouverture, puis on ne redessine que ce qui bouge. Intégration moyenne : la carte reste en relief, mais la scène de la journée est à refaire de face.
- **Ses risques.** On perd le relief pendant la journée. Les couleurs sont vives : il faut tenir la palette, sinon l'écran crie. Le pinceau se lit moins bien en petit : jamais sous 10 px, et la lettre simple pour les textes longs.
- **Contrastes.** Crème sur vermillon 4,5 ; crème sur turquoise 5,0 ; nuit sur jaune 8,4 ; nuit sur crème 13,1.

## C. Le carnet de crédit

**Parti pris.** La partie s'écrit au stylo bleu et rouge dans le carnet de l'épicier, avec du café dilué pour seule couleur. Les heures sont dans la marge, les clients se comptent en bâtons, les totaux sont soulignés deux fois.

- **Ce qu'elle gagne.** Le ton le plus intime, idéal pour l'histoire de Yassine et le bilan du soir. Les comptes deviennent le décor. La plus originale des trois.
- **Ce qu'elle coûte.** La moins chère : 45 Ko, 0,15 à 0,2 s par écran, 1,0 à 1,3 s ralenti six fois. La vue en relief actuelle est gardée, on change le trait.
- **Ses risques.** Page pâle, peu d'appétit pour le café. Les clients se détachent mal des hachures. Peu de différence entre midi, soir et Ramadan. Moins « jeu » en vignette.
- **Contrastes.** Bleu sur papier 9,5 ; rouge sur papier 5,4 ; blanc sur bleu 10,3.

## Pourquoi B

1. **C'est la seule où le style vient de Casablanca.** A et C pourraient raconter une autre ville en changeant les immeubles.
2. **C'est la plus lisible à 320 px** : une carriole, une file, un gros chiffre, un gros bouton.
3. **Elle tourne en direct** sur un petit téléphone, sans dérogation. A est plus spectaculaire, mais fige la ville.
4. **Elle peut prendre le meilleur de C** : la page de carnet pour le bilan du soir et l'histoire.

Prendre A si l'effet « maquette » compte plus que la variété des lieux et des heures. Ne pas mélanger A et B.

## Limites de ces planches

- A est montrée à 19 h, B et C à 11 h : la lumière avantage A.
- Les temps sont mesurés sur un ordinateur au processeur ralenti, pas sur un vrai téléphone.
- Ce sont des images fixes : l'animation, la nuit, la pluie et le Ramadan restent à dessiner.
- Les plus petits textes (7 à 9 px : « clients/jour », légendes de C) sont à grossir à l'intégration.
- B : le palmier et les visages de profil sont encore simples. C : la carriole cache une partie de son nom. A : les dos d'immeubles du fond sont nus.

## Si B est retenue

1. Réécrire `direction-artistique.md` avec sa palette, son pinceau et ses lettres.
2. Refaire l'écran de journée, puis le tester sur un vrai téléphone d'entrée de gamme au soleil.
3. Décliner ensuite la carte, l'histoire, le bilan, la nuit et le Ramadan.
