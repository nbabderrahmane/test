# Noss-Noss, lot 2 : revues

## Lot 2a, relecture Opus (commit 6a0094b, 25 décembre)
Verdict : **livrable après corrections 1 à 7 ; 8 et 9 sont des décisions de conception.** Lignes = games/noss-noss/index.html au commit 6a0094b. Scripts : scratchpad/revue-2a/.

1. **Bloquant.** Au retour à la rue, le bilan ne tombe pas juste (3565-3581) : caution, tirelire et revente vont dans `acc.sold`, sans ligne au bilan de la rue. 166 retours faux sur 168. Correction : ligne « Repris ou rendu » dans `reportHtml`, test qui additionne les lignes affichées.
2. **Bloquant.** Partir avant le jour 28 rend toute la tirelire, journée offerte comprise (`shopLeave`, 861) ; signer, fermer, rendre en boucle rapporte 190 DH par tour. Correction : le bailleur garde la tirelire ; on rend la caution moins le dû.
3. **Bloquant.** La caution entière disparaît pour un petit retard (885). Correction : `deposit -= late.amt`, afficher le reste.
4. **Bloquant.** Signer puis annuler efface la tournée de la commune, le but de semaine, et remet la décision du jour à zéro (839-860). Correction : garder et rendre `round`, `ev`, `week`, `soon`, `mini`, `decided`, `bet`, `gammeWas`.
5. Phrase fausse au bilan : « Il manque un peu ce soir » alors que la tirelire est pleine (3287) : 86 soirs sur 120. La lier à `r.hole > 0`.
6. Faux message de file dès le jour 1 (845, 3259) : `queuedOn: -1`.
7. La machine ne peut plus être entretenue au local (3190) : entretien dans « Équiper ».
8. « Après, la rue ne pourra plus te suivre » est faux pour Soumaya et Pelvoux sur 16 semaines.
9. Les trois locaux ne sont pas de vrais choix : Californie gagne partout, son risque ne se voit jamais (0 retard sur 20 parties) ; Pelvoux n'est jamais la meilleure.
10. Choix inutiles : frigo (perte d'environ 2 000 DH), carte de fidélité sans effet au local (`habitAt` renvoie 0), prospectus toujours bons en boucle, grande machine non remboursée au jour 56.
11. Hajj Larbi prend des clients 4 jours sur 7 la première semaine.
12. La barre du loyer est absente pendant la journée ; le matin elle montre le chiffre d'hier sans le dire (3266).
13. Mineur. « X DH pour toi » est une moyenne (3247) : utiliser `sales − used − fees − charge`.
14. Mineur. « Ni gagné ni perdu » à −430 DH (3280) ; mot de Mouad de 118 caractères ; signature possible avec 4 200 DH ; « 5,5 » au lieu de « 5,50 ».
15. Tests 118 à 130 : 12 casses volontaires sur 18 passent sans être vues (écran jamais lu, effets des équipements, combler le trou, retard rattrapé, départ avant le jour 28).

Équilibre mesuré (20 graines, 7 400 DH, médianes) : seuil franchi vers le jour 5 ; semaine 1 à −300 / −430 / −339 DH ; personne ne rate le premier loyer ; gain semaine 8 équipé 3 167 / 3 739 / 4 949 contre 5 656 dans la rue.
Juste : bilan au local (2 860 journées), seuil avant → après, aucun blocage, rechargements, écrans à 320 et 390, vieilles sauvegardes.

### Décisions de conception (session principale)
- **8. Le local doit dépasser la rue.** Cible : local équipé (tables et enseigne) ≥ 1,2 fois la rue à la semaine 8 pour les trois, sans équipement égal à la rue vers la semaine 10. La rue garde son plafond.
- **9. Trois vrais choix.** Soumaya : loyer léger, démarre vite, plafond le plus bas (le sûr). Pelvoux : le quartier de départ, la moitié des habitués suit (jusqu'à 10), équilibre. Californie : seuil vers 44, démarrage lent (18 clients, montée plus longue), plafond le plus haut ; 10 à 30 % des joueurs simples y prennent un retard au premier loyer. Test : chacun est le meilleur dans une situation (peu d'argent, beaucoup d'habitués, beaucoup d'argent).
- **10.** Frigo : ouvre les boissons fraîches (ventes de l'après-midi), remboursé en 30 à 45 jours. Fidélité : les habitués comptent au local. Prospectus : chaque répétition rapporte 30 % de moins, et l'écran le dit. Grande machine : proposée seulement quand la file fait partir du monde, remboursée en moins de 8 semaines dans ce cas.
- **11.** Hajj Larbi ne bouge pas avant le jour 8 au local.
- **12.** Barre visible pendant la journée ; le matin : « Hier : 23 clients sur 39 ».

## Lot 2a, corrections (25 décembre, 161 tests)
Défauts 1 à 15 traités (tests 140 à 161). Équilibre mesuré (20 graines, médianes, DH par semaine, semaines 1 / 4 / 8 / 12, équipé) : Soumaya −29 / 5 789 / 8 711 / 9 539 ; Pelvoux −228 / 5 118 / 8 533 / 9 788 ; Californie −579 / 2 692 / 8 380 / 10 323 ; rue au robot 5 415 / 5 580 / 5 855 / 5 375. Seuils 35 / 39 / 44. Californie : loyer 7 100, 330 DH par jour, 6 retards sur 20 au premier loyer dont 4 rattrapés. Frigo remboursé en 35 à 43 jours.
Ajouts du codeur hors commande, à relire : dépannage de 100 cafés une fois par bail quand stock et caisse sont vides ; comptoir plus grand et bouche-à-oreille à partir du jour 14 ; montée ralentie à Californie sans tables ni enseigne (non dit à l'écran) ; habitués au local même sans carte.
Doutes ouverts : sans la grande machine, Pelvoux bat Soumaya à 7 400 DH ; écarts minces entre locaux ; retard à Californie sensible à 10 DH de loyer ; test 129 assoupli (bornes de `STAGES` 10 à 22 jours) ; tests 151 à 156 écrits après le réglage.

## Lot 2a, deuxième relecture Opus (commit 4dfd339)
Verdict : **livrable après correction des points 1 à 5.** Les quatre anciens bloquants sont corrigés (1 904 journées lues à l'écran, 0 écart). Lignes = index.html au commit 4dfd339. Scripts : scratchpad/revue-2a-2/.

1. **Bloquant.** Impasse de six semaines sans vente (`shopSave` 912, `shopRent` 920, `shopFill` 913) : la tirelire et « Combler le manque » prennent toute la caisse, plus de quoi acheter du stock, proches déjà sollicités. Californie à 7 400 DH juste : 40 à 53 % des parties. Correction essayée : 100 DH de fonds de caisse laissés aux trois prélèvements (soir, retard, « Combler »), dit à l'écran. Test : jamais deux journées ouvertes de suite sans vente, 100 graines, trois locaux, avec et sans « Combler ».
2. Règle cachée à Californie (`lag`, 855 et 870) : la dire à la visite.
3. Les trois locaux ne sont pas de vrais choix ; le tableau « Dans deux mois » contredit la fiche de Soumaya. Réglage proposé et essayé : `SHOP.rate` 60 → 50, `SHOP.machine` 85 → 70, Soumaya `tau/extra/spread` 22/60/5, Pelvoux `extra/spread` 65/20, Californie 70/24 (garder `lag`), fonds de caisse 100. Robot, tables + enseigne, semaines 4 / 8 / 12 : Soumaya 5 642 / 6 257 / 6 298 ; Pelvoux 4 885 / 7 191 / 7 272 ; Californie 4 142 / 8 000 / 8 063. Contre la rue : 1,07 / 1,23 / 1,37.
4. Dépannage en journée jamais dit (`rescue` 794) : le retirer une fois le point 1 fait.
5. Ventes du frigo invisibles au bilan et dans la feuille Prix.
6. Test 149 ne prouve pas « pour toi ».
7. Tests 151 et 152 : photos du réglage ; exiger même joueur des deux côtés, gain cumulé, 5 % d'écart ; « équipé » = tables et enseigne.
8. Mineur. Gain du frigo doublé et « Dans deux mois » à 999 passent sans être vus.
9. Mineur. Comptoir et bouche-à-oreille du jour 14 : une phrase de Yassine.
10. Mineur. Masquer « 39 → 39 » quand le seuil ne bouge pas.

Constat de fond : semaines 2 à 8, 30 à 32 jours sur 49 sans décision utile ; frigo, carte, prospectus, machine toujours bons ; le prix par défaut est le meilleur. À régler par la séance 2b (tour à la semaine, recettes).

### Décisions (session principale)
- Réglage d'Opus adopté tel quel ; Soumaya à 1,07 fois la rue accepté (« le sûr »).
- Fonds de caisse 100 DH, dépannage retiré.
- Le vide des semaines 2 à 8 : le tour passe à la semaine dès le jour 8 au local (lot 2b), et le prix devient un vrai levier (le prix par défaut ne doit plus être le meilleur partout : un cran au-dessus à Californie, un cran au-dessous à Soumaya).

## Lot 2a corrigé et lot 2b codé (25 décembre, 173 tests)
Partie I : fonds de caisse 100 DH (test 162), réglage d'Opus appliqué, élasticité par local (Soumaya 2,4, Pelvoux 1,4, Californie 0,8), boissons fraîches au bilan, tests 149, 164, 165.
Partie II : tour à la semaine dès le jour 8, compte en cinq lignes (test 168, 2 000 semaines lues à l'écran), recettes msemen 2 / 6 DH et meskouta 2,50 / 8 DH, choix des semaines 2 à 14, aide de Khalti Fatima, fin à la semaine 14.
**Non relu par Opus.** Tests 166 à 173 écrits après le code, non vus rouges. Tests 151 et 152 affaiblis (marge de 5 % exigée pour Californie seulement ; retard autorisé 2 à 14 sur 20).
Constats du codeur : lot trop facile (un joueur passif paie sa porte dès la semaine 5 et finit avec 61 000 à 76 000 DH) ; durée mesurée 39 minutes au total contre 65 visées ; Soumaya meilleur de 1 % seulement, Pelvoux de 4 % ; environ 28 clés de texte non branchées ; « Partager la photo » partage un texte ; poids 351 597 octets.
