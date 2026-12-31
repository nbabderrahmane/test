# Noss-Noss — événements et scénarios

Document de conception du catalogue d'événements. Rien n'est codé. Il complète `noss-noss/docs/noss-noss.md` : on en garde le contenu local (sections 13 et 16), les mises en garde, le calendrier et la distinction **journée** (unité de jeu) / **jour** (jour réel). Le « service joué au doigt » est abandonné : la vente est automatique, donc la jauge de la commune monte avec les ventes de la zone et non plus avec les taps.

Tous les chiffres sont des valeurs de départ, non simulées : le robot de test les réglera.

Étapes : 1 Débuts (derb, pas de commune) · 2 La rue · 3 Petit local · 4 Coffee shop · 5 Extension · 6 Franchise · 7 Autres villes.

---

## 1. Le vocabulaire d'effets

### 1.1 Variables (liste fermée : un événement ne touche à rien d'autre)

| Code | Ce que c'est | Unité | Bornes |
|---|---|---|---|
| `ca` | caisse | % de **R** (recette de référence d'une journée à l'étape en cours) | jamais sous 0 |
| `dt` | dette (famille, daret, banque) | % de R | 0 à 1 000 |
| `ch` | charges fixes par journée (loyer, salaires, abonnements, redevance) | % de R | 0 à 60 |
| `mg` | marge par boisson | % | −40 à +20 |
| `st.x` | stock de l'article x (`caf` café, `lai` lait, `gob` gobelets, `suc` sucre, `pat` pâtisseries) | % du besoin d'une journée | 0 à 500 |
| `cx.x` | coût d'achat de l'article x | % | −30 à +100 |
| `dl` | délai du fournisseur | journées | 0 à 5 |
| `ql` | qualité servie | points | 0 à 100 |
| `cl` | clients du jour | % | −100 à +100 |
| `cap` | capacité de vente (débit de la machine et de l'équipe) | % | −50 à +100 |
| `hab` | habitués | personnes | 0 à 60 |
| `rep` | réputation | points | 0 à 100 |
| `pc` | part de marché des concurrents dans la zone | points | 0 à 60 |
| `mo` | moral de l'équipe | points | 0 à 100 |
| `en` | énergie du héros | points | 0 à 100 |
| `eq` | nombre d'employés | personnes | 0 à 12 par café |
| `us` | usure de la machine | points | 0 à 100 (panne possible au-dessus de 70) |
| `rc` | risque commune de la zone | points | 0 à 100 (renvoi à 100) |
| `rv` | renvois reçus | nombre | 0 à 3 (saisie à 3) |
| `fam` | confiance de la famille | points | 0 à 100 |
| `sc` | confiance des financeurs (banque, investisseurs) | points | 0 à 100 |
| `ctl` | part du capital détenue par d'autres que le héros | % | 0 à 100 |
| `pv` | points de vente | nombre | 1 à 30 |

R vaut environ : 300 DH (étape 1), 450 (2), 1 500 (3), 5 000 (4), 15 000 (5), 50 000 (6), 150 000 (7). Exprimer l'argent en % de R permet au même événement de servir à toutes les étapes.

**Drapeaux** (préparations, vrai ou faux) : `assur` assurance · `compta` comptes tenus · `caisse` caisse à tickets · `bail` bail long · `voisin` entraide (annule une fois A1 ou A3) · `vivier` candidat en réserve (annule la perte de P2) · `bricole` entretien à moitié prix · `depot` dépôt-vente de pâtisseries · `frigo` et `entretien` viennent du matériel, pas des événements.

### 1.2 Écriture d'un effet

| Écriture | Sens |
|---|---|
| `ca-40` | la caisse perd 40 % de R, tout de suite |
| `cl-25/3` | clients −25 % pendant 3 journées |
| `us=20` | valeur fixée |
| `d5:ca+150` | effet différé de 5 journées |
| `50%:(ca+200 rep+5)` | une chance sur deux, tirée par le générateur à graine ; la chance est **affichée** sur le bouton |
| `>C5+1` | déclenche l'événement C5 une journée plus tard (chaîne) |
| `F+assur` | pose un drapeau |
| `fin` | la journée s'arrête |
| `0` | rien |

Plancher commun : un effet ne fait jamais passer la caisse sous 0 ; le reste devient de la dette à la daret (`dt`), sans intérêt.

### 1.3 Forme de données

Une ligne de texte par gabarit, champs séparés par `|` (un objet par événement coûterait 35 octets de plus par ligne, soit 4 Ko) :

`id | étape | système et signe | condition | titre | texte | libellé A | effets A | libellé B | effets B | équité | valeurs du paramètre` — plus, si besoin, `libellé C | effets C`.

```
A1|2|S-|st.{x}<2|Rupture de {x}|Ton fournisseur n’a plus de {x} cette semaine.|Payer plus cher|cx.{x}+40/3|Faire sans|cl-25/3|P:st3|caf,lai,suc
```

Équité : `A3` annoncé 3 journées avant, `P:frigo` parade, `C` choix seul.

**Budget, mesuré sur ce document** : les 109 gabarits pèsent environ 15,5 Ko dans cette forme ; les étapes des huit arcs en ajoutent environ 4. Le catalogue complet fait donc près de 20 Ko et dépasse le budget de 15 Ko. Deux façons de tenir : livrer les arcs des étapes 5 à 7 (S2, S7, S8) au dernier lot avec un budget revu, ou ramener le catalogue à 90 gabarits. Le premier lot (15 événements) pèse 2 Ko. Les paramètres (`{x}`, `{emp}`, `{client}`, `{lieu}`, `{ville}`, `{boisson}`, `{pote}`, `{quartier}`) font qu'un gabarit donne plusieurs situations.

---

## 2. Les règles du tirage

1. **Deux graines.** Les événements de calendrier viennent de la graine du jour (date `AAAAMMJJ`) : ils sont les mêmes pour tous les joueurs ce jour-là. Les autres viennent de `hash(graine de la partie, numéro de journée)` : rejouer la même partie avec les mêmes choix redonne les mêmes événements, ce qui rend le robot de test possible.
2. **Fréquence par journée.**

| Étape | Événements par journée | Remarque |
|---|---|---|
| 1 | 0 les deux premières journées, puis 1 journée sur 2 | positifs ou à choix seulement, sauf F1, H9 et M9 qui sont annoncés |
| 2 | 0 ou 1 (60 %) | la commune apparaît à la 2e journée de l'étape |
| 3 | 1 | |
| 4 et 5 | 1, parfois 2 (30 %) | le second n'est jamais négatif |
| 6 et 7 | 1 ou 2, plus un « rapport de point de vente » si une note baisse | |

3. **Ordre de sélection.** D'abord les événements dus (chaîne arrivée à terme, calendrier, seuil d'état comme `rc≥100` ou l'échéance F1) ; sinon un tirage pondéré parmi les gabarits dont l'étape et la condition sont remplies.
4. **Pas deux négatifs de suite**, et au plus un négatif par journée. Après un négatif, la journée suivante tire dans les positifs et les dilemmes. Les événements dus négatifs (renvoi, échéance) comptent dans cette règle : ils retardent le prochain négatif tiré.
5. **Délai de retour** : un même gabarit ne revient pas avant 8 journées (15 pour un paramètre identique) ; une même famille pas avant 2 journées ; les événements d'histoire (K6, K7, F4, F11, V4) n'arrivent qu'une fois par partie.
6. **Équité.** Tout négatif porte au moins une des trois marques, vérifiée par un test :
   - **A — annoncé** : un signe visible 1 à 10 journées avant (bandeau « à venir », jauge, phrase d'un voisin) ;
   - **P — parade** : une préparation l'annule ou le réduit (stock de sécurité, assurance, entretien, frigo, comptes tenus, deuxième fournisseur) ;
   - **C — choix** : deux sorties dont aucune ne coûte plus de 40 % de R.
7. **Plafond de malheur.** Sans choix du joueur, un événement ne retire jamais plus de 25 % de la caisse. Sur 5 journées glissantes, la somme des pertes subies ne dépasse pas 1 R.
8. **Signes avant-coureurs.** `us>60` : « la machine tousse » · `rc≥70` : un voisin prévient · `mo<50` : « équipe fatiguée » · `en<40` : le héros bâille · caisse projetée sous les charges à 3 journées : bandeau orange · note d'un point de vente sous 60 : pastille. Le bandeau « à venir » montre les événements annoncés et leur délai.
9. **Chaînes.** Un choix peut programmer une suite (`>id+n`). La suite est due, mais respecte la règle 4 : si elle est négative et tombe après un négatif, elle glisse d'une journée. Au plus 3 chaînes en attente.
10. **État du joueur.** Jamais de panne avant la 6e journée ni avec `us<70` ; jamais de rupture si le stock couvre 3 journées ; aucun événement de personnel sans employé ; aucun événement de loyer dans la rue ; aucun événement de commune au local, sauf la terrasse ; V1 jamais si la caisse est sous 2 R.
11. **Calendrier réel.** Une petite table embarquée donne les périodes : Ramadan et Aïds (dates lunaires, à ±1 jour : les deux jours de bord sont joués comme des jours ordinaires), rentrée (septembre), été et retour des MRE (15 juillet au 31 août), vendredi, grandes compétitions. Un événement de calendrier vaut pour toutes les journées jouées ce jour réel. Horloge reculée : pas d'événement de calendrier, rien d'autre ne change.
12. **Ramadan.** Pendant tout le mois, la journée de jeu n'a qu'un service, le soir, après le ftour ; aucun client n'est servi de jour ; les événements de la journée sont tirés normalement, sans gag.
13. **Jamais d'impasse.** Aucun choix n'est grisé sans qu'un autre soit possible ; si la caisse ne permet aucun des choix payants, un choix gratuit existe toujours.

---

## 3. Le catalogue (109 gabarits)

Colonnes : identifiant · étape minimale · système (STK stock, PER personnel, MAT matériel, MKT clients et marketing, FIN finance, CON concurrence, COM lieu et commune, CAL calendrier) · signe (`+` positif, `−` négatif, `?` dilemme) · condition · titre · texte · choix A · choix B · équité ou 3e choix.

### 3.1 Approvisionnement

| id | ét | sys | ± | condition | titre | texte | choix A | choix B | équité / 3e choix |
|---|---|---|---|---|---|---|---|---|---|
| A1 | 2 | STK | − | `st.{x}<2` ; x : café, lait, sucre | Rupture de {x} | Ton fournisseur n'a plus de {x} cette semaine. | Payer plus cher : `cx.{x}+40/3` | Faire sans : `cl-25/3` | P : stock ≥ 3 journées, 2e fournisseur ou `voisin` |
| A2 | 2 | STK | − | — | Le café augmente | Le sac de café prend 20 % dès demain. | Stocker aujourd'hui : `ca-60 st.caf+300 cx.caf+20/10` | Attendre : `cx.caf+20/10` | A : c'est l'annonce |
| A3 | 2 | STK | − | `st.{x}<2` | Livraison en retard | Le {x} arrivera demain, pas aujourd'hui. | Dépanner à l'épicerie : `ca-15 st.{x}+100` | Attendre demain : `dl+1` | P : stock ≥ 2 journées ou `voisin` |
| A4 | 3 | STK | ? | — | Lot douteux | Ce sac de café sent le brûlé. | Le renvoyer : `st.caf-100 dl+1` | Servir quand même : `ql-15/3 40%:(>C5+1)` | C |
| A5 | 2 | STK | ? | — | Nouveau fournisseur | Un torréfacteur du quartier propose son café, moins cher. | Essayer un sac : `cx.caf-10/10 30%:(ql-10/10)` | Rester fidèle : `dl-1` | C |
| A6 | 2 | STK | + | — | Achat groupé | Trois vendeurs du quartier commandent ensemble. Tu en es ? | Oui, ensemble : `ca-40 st.caf+250` | Non merci : `0` | — |
| A7 | 3 | STK | − | `st.lai>0`, pas de `frigo` | Lait tourné | La chaleur a gâté une partie du lait. | Jeter et racheter : `ca-10` | Carte sans lait : `st.lai-60 cl-15/1` | P : frigo ; A : canicule H10 ou frigo M9 |
| A8 | 2 | STK | − | `st.gob<3` | Pénurie de gobelets | Plus un gobelet chez les grossistes avant trois jours. | Payer le double : `cx.gob+100/3` | Servir en verre : `cap-20/3` | P : stock ≥ 3 journées |
| A9 | 3 | STK | + | — | Bonne récolte | Bonne récolte : le café baisse pendant dix jours. | Faire du stock : `ca-50 st.caf+300` | Acheter au fil : `cx.caf-15/10` | — |

### 3.2 Matériel

| id | ét | sys | ± | condition | titre | texte | choix A | choix B | équité / 3e choix |
|---|---|---|---|---|---|---|---|---|---|
| M1 | 2 | MAT | − | `us>70`, journée ≥ 6 | Panne de machine | La machine s'arrête en plein service. | Réparer aujourd'hui : `ca-40 us=20 cap-50/1` | Bricoler : `us=60 50%:(>M1+3)` | A : « la machine tousse » dès `us>60` ; P : entretien, `assur` (coût à 0) |
| M2 | 3 | MAT | − | `us>50` | Fuite sous le comptoir | Un joint lâche, l'eau coule doucement. | Appeler le plombier : `ca-20` | Poser une bassine : `us+20` | C |
| M3 | 3 | MAT | − | local ; x : eau, courant | Coupure de {x} | Pas de {x} demain matin dans tout le quartier. | Prévoir un secours : `ca-15` | Ouvrir à midi : `d1:cl-40/1` | A : la veille |
| M4 | 2 | MAT | − | pas d'entretien depuis 10 journées | Entretien oublié | Le café a un petit goût de calcaire. | Détartrer ce soir : `ca-8 us-20` | Plus tard : `ql-10/3 us+10` | P : entretien régulier |
| M5 | 2 | MAT | + | — | Occasion à saisir | Un café ferme et vend sa machine à moitié prix. | L'acheter : `ca-150 cap+30` | Passer : `0` | — |
| M6 | 3 | MAT | − | local | Vitrine fêlée | Un ballon du quartier a fêlé la vitrine. | La remplacer : `ca-30` | Scotcher pour l'instant : `rep-3` | P : `assur` (coût à 0) |
| M7 | 2 | MAT | + | — | Le cousin bricoleur | Ton cousin propose de réviser la machine. | Révision complète : `us-30` | Apprendre avec lui : `us-15 F+bricole` | — |
| M8 | 4 | MAT | ? | frigo de plus de 30 journées | Frigo fatigué | Le frigo fait un bruit inquiétant. | Le changer : `ca-60` | Attendre : `40%:(>A7+2)` | C ; c'est le signe d'A7 |
| M9 | 1 | MAT | ? | départ « coffre » | La voiture de papa | Ton père a besoin de sa voiture samedi. | La lui rendre : `cl-100/1 fam+8 en+15` | Louer une carriole : `ca-15` | A : 2 journées |
| M10 | 2 | MAT | + | `rep>40` | Le vieux moulin | Un habitué retraité t'offre son moulin à café. | L'installer : `ql+8` | L'exposer : `rep+3 hab+1` | — |

### 3.3 Personnel

`{emp}` est le prénom d'un employé du joueur.

| id | ét | sys | ± | condition | titre | texte | choix A | choix B | équité / 3e choix |
|---|---|---|---|---|---|---|---|---|---|
| P1 | 4 | PER | − | `eq≥1` | Absent ce matin | {emp} est malade aujourd'hui. | Tenir seul : `en-15 cap-20/1` | Appeler un extra : `ca-12` | C |
| P2 | 4 | PER | − | `mo<40` | Démission | {emp} annonce son départ en fin de semaine. | Augmenter pour retenir : `ch+3 mo+15` | Laisser partir : `d3:eq-1` | A : alerte dès `mo<50` ; P : `vivier` |
| P3 | 4 | PER | ? | `eq≥1` | Demande d'augmentation | {emp} demande 10 % de plus. | Accepter : `ch+2 mo+15` | Refuser poliment : `mo-12` | 3e : Prime sur objectif : `mo+5`, prime versée si R est atteint |
| P4 | 4 | PER | − | `eq≥2` | Tension en salle | Deux employés ne se parlent plus. | En parler ensemble : `en-10 mo+8` | Séparer les horaires : `cap-10/3` | C |
| P5 | 4 | PER | + | `mo>60` | Employée brillante | {emp} a réorganisé le comptoir. Tout va plus vite. | La féliciter : `mo+10 cap+10` | La nommer responsable : `ch+2 cap+15 >S4` | — |
| P6 | 4 | PER | − | `eq≥1`, pas de `caisse` | Erreur de caisse | Le compte de la caisse ne tombe pas juste. | Recompter ensemble : `ca-3 mo+3` | Caisse à tickets : `ca-10 F+caisse` | P : caisse à tickets. Personne n'est accusé. |
| P7 | 4 | PER | ? | un concurrent dans la zone | Débauchage | Le café d'en face propose plus à {emp}. | S'aligner : `ch+3` | Offrir une formation : `ca-15 mo+10 ql+5` | 3e : Bonne route : `eq-1 rep+1` |
| P8 | 4 | PER | + | `eq≥1` | Formation barista | Un stage de deux jours améliore le service. | Envoyer {emp} : `ca-20 cap-15/2 ql+10` | Pas maintenant : `0` | — |
| P9 | 3 | PER | ? | — | Embaucher un proche | Ta tante propose ton cousin pour t'aider. | L'embaucher : `eq+1 ch+3 fam+8 50%:(cap-10/5)` | Refuser gentiment : `fam-5` | C |
| P10 | 4 | PER | + | — | Bonne candidature | Une barista expérimentée cherche une place. | L'embaucher : `eq+1 ch+4 ql+8` | Garder son numéro : `F+vivier` | — |

### 3.4 Clients et réputation

`{client}` est un des clients de la fiche (l'étudiante, le chauffeur de petit taxi, la khalti, le retraité…).

| id | ét | sys | ± | condition | titre | texte | choix A | choix B | équité / 3e choix |
|---|---|---|---|---|---|---|---|---|---|
| C1 | 3 | MKT | + | `rep>60` | Bel avis | Cinq étoiles : « le meilleur noss-noss du quartier ». | Remercier : `rep+3` | L'afficher : `cl+6/5` | — |
| C2 | 3 | MKT | − | file pleine la veille | Avis sévère | Deux étoiles : « trop d'attente ». | Répondre et s'excuser : `rep-1` | Ne rien dire : `rep-4` | A : file pleine ; 3e : Offrir un café : `ca-2 rep+1` |
| C3 | 1 | MKT | + | 5 journées dans la même zone | Client fidèle | {client} vient chaque matin depuis une semaine. | Carte de fidélité : `ca-2 hab+2` | Un café offert : `hab+1 rep+2` | — |
| C4 | 2 | MKT | ? | — | Grosse commande | Un bureau veut 40 cafés demain à 9 h. | Accepter : `d1:(st.caf-80 ca+60 cl-10/1)` | Refuser : `0` | C ; le stock nécessaire est affiché |
| C5 | 3 | MKT | − | `ql<50` ou chaîne A4 | Plainte au comptoir | Un client trouve son café tiède. | Refaire et offrir : `ca-1 rep+1` | S'excuser seulement : `rep-2` | C ; P : qualité ≥ 50 |
| C6 | 2 | MKT | + | — | Vidéo du quartier | Une vidéo de ton café tourne sur les téléphones. | En profiter : `ca-10 cl+30/3 rc+10` | Rester discret : `cl+12/3` | — |
| C7 | 3 | MKT | − | pas de `frigo` | Lait à vérifier | Tu remarques à temps que le lait date. | Tout jeter : `st.lai-100` | Trier les briques : `en-8 st.lai-40` | P : frigo. Aucun client n'est malade, aucune option « servir ». |
| C8 | 3 | MKT | + | `hab≥5` | Habitué et collègues | {client} revient avec tout son bureau. | Table réservée : `hab+3` | Formule groupe : `ca-3 cl+8/5` | — |
| C9 | 2 | MKT | ? | — | Client pressé | Un taxi veut dix cafés, tout de suite. | Le servir d'abord : `ca+8 rep-2` | Respecter la file : `rep+2` | C |

### 3.5 Concurrence

Trois rivaux : le café de quartier (prix), la franchise locale (promotions), la chaîne internationale (image).

| id | ét | sys | ± | condition | titre | texte | choix A | choix B | équité / 3e choix |
|---|---|---|---|---|---|---|---|---|---|
| K1 | 3 | CON | − | — | Ouverture en face | Un café de quartier ouvre en face dans cinq jours. | Fidéliser avant : `ca-15 hab+3` | Attendre de voir : `d5:pc+8` | A : 5 journées |
| K2 | 3 | CON | − | `pc>15` | Guerre des prix | Le voisin vend son café 2 DH moins cher. | S'aligner : `mg-20/5` | Soigner la qualité : `ca-10 ql+10 pc+3` | 3e : Ne rien changer : `cl-12/5` |
| K3 | 4 | CON | − | franchise dans la zone | Promo d'en face | La franchise offre le deuxième café toute la semaine. | Carte de fidélité : `ca-10 hab+2` | Laisser passer : `cl-15/5` | A : affiche la veille |
| K4 | 4 | CON | ? | `rep>50` | Carte copiée | Le voisin a copié ta boisson vedette. | Créer une nouveauté : `ca-20 cl+8/10` | En sourire : `rep+2 pc+3` | C |
| K5 | 3 | CON | + | `pc>0` | Un rival ferme | Le café du coin baisse le rideau. | Accueillir ses habitués : `hab+4 pc-10` | Racheter son matériel : `ca-80 cap+20 pc-10` | — |
| K6 | 5 | CON | ? | `rep>70`, une fois | Offre de rachat | Une franchise locale veut racheter ton café. | Écouter l'offre : `>FIN2` | Refuser net : `mo+5` | C |
| K7 | 4 | CON | − | 10e journée de l'étape, une fois | La chaîne arrive | Une chaîne internationale ouvrira au bout de la rue. | Se préparer : `ca-20 hab+3 >S1` | Observer : `>S1` | A : 10 journées |
| K8 | 4 | CON | + | franchise dans la zone | La franchise déçoit | Les clients trouvent la franchise trop chère. | Formule du midi : `ca-5 cl+12/5` | Ne rien changer : `cl+5/5` | — |
| K9 | 3 | CON | + | — | Bon voisinage | Le café voisin propose de se dépanner en stock. | Accepter : `F+voisin` | Décliner : `0` | — |
| K10 | 4 | CON | + | chaîne dans la zone | Curieux de la chaîne | Des clients de la chaîne viennent goûter chez toi. | Offrir une dégustation : `ca-4 hab+3` | Service habituel : `hab+1` | — |

### 3.6 Lieu et commune

Aucun personnage d'agent : la commune parle par un avis, un voisin prévient. La bonne voie est toujours l'autorisation, puis le local.

| id | ét | sys | ± | condition | titre | texte | choix A | choix B | équité / 3e choix |
|---|---|---|---|---|---|---|---|---|---|
| L1 | 2 | COM | − | rue, `rc>40` | Tournée annoncée | Un voisin prévient : tournée de la commune demain. | Changer de zone : `cl-20/1 rc-20` | Rester : `rc+25` | A : c'est le signe |
| L2 | 2 | COM | − | rue, `rc≥100` | Renvoi | La commune te demande de libérer la place. | Plier aujourd'hui : `fin rc=40 rv+1` | Demander l'autorisation : `fin rc=40 rv+1 ca-20 >L6` | A : alerte à `rc≥70` ; au 3e, arc S5 |
| L3 | 3 | COM | − | local | Travaux dans la rue | La rue sera en chantier pendant cinq jours. | Panneau et livraison : `ca-8 cl-10/5` | Attendre la fin : `cl-30/5` | A : 2 journées |
| L4 | 2 | COM | − | rue | Place prise | Un autre vendeur est déjà installé à ta place. | S'installer à côté : `cl-15/1` | Changer de zone : `cl-10/1 rc+5` | 3e : S'entendre ensemble : `cl-8/1 F+voisin` |
| L5 | 2 | COM | + | lieu : une école, des bureaux, un centre d'appels | Nouveau voisinage | {lieu} ouvre près de ta zone. | S'installer devant : `cl+20 rc+10` | Formule du matin : `ca-5 hab+3` | — |
| L6 | 2 | COM | ? | rue | Demande d'autorisation | Tu peux demander une occupation temporaire de la place. | Déposer le dossier : `ca-20 70%:(>L7+5) 30%:(>L8+5)` | Plus tard : `0` | C ; la chance dépend de la zone et s'affiche |
| L7 | 2 | COM | + | chaîne L6 | Autorisation accordée | Ton dossier est accepté pour cette zone. | L'afficher : `rc=0 rep+3 ch+2` | Ajouter une zone : `rc=0 ch+4 cl+10` | — |
| L8 | 2 | COM | − | chaîne L6 | Dossier refusé | Zone non autorisée. Une autre zone t'est proposée. | Prendre l'autre zone : `rc=0 ch+2 cl-10` | Viser un local : caution −20 % | C ; aucune des deux sorties n'est une perte sèche |
| L9 | 3 | COM | − | local, bail de plus de 20 journées, pas de `bail` | Hausse du loyer | Le propriétaire annonce une hausse dans dix jours. | Bail plus long : `d10:ch+2 F+bail` | Accepter : `d10:ch+4` | A : 10 journées ; 3e : Chercher ailleurs : `>X1` |
| L10 | 3 | COM | − | local | Voisin mécontent | Le voisin du dessus se plaint du bruit du matin. | Ouvrir plus tard : `cl-8/5` | Isoler la machine : `ca-15` | C |
| L11 | 4 | COM | ? | local | Terrasse | Tu peux demander une terrasse, contre une taxe. | Demander : `ch+4 d3:cap+25` | Rester dedans : `0` | C |
| L12 | 2 | COM | + | — | Fête de quartier | Le quartier organise une fête samedi. | Tenir un stand : `st.caf-50 cl+40/1` | Offrir le thé : `ca-5 rep+5 hab+2` | — |
| L13 | 3 | COM | + | local | Rue piétonne | La rue devient piétonne le week-end. | Sortir des tables : `ch+1 cap+15` | Vente à emporter : `cl+10` | — |

### 3.7 Finance

| id | ét | sys | ± | condition | titre | texte | choix A | choix B | équité / 3e choix |
|---|---|---|---|---|---|---|---|---|---|
| F1 | 1 | FIN | − | `dt>0`, échéance E | Échéance du prêt | Le remboursement tombe dans deux jours. | Payer à l'heure : `ca-E dt-E fam+3 sc+3` | Demander un report : `dt+5 fam-3 sc-5` | A : 2 journées, échéancier visible |
| F2 | 3 | FIN | − | caisse projetée sous les charges | Caisse trop juste | À ce rythme, le loyer de vendredi ne passe pas. | Avance de daret : `ca+50 dt+50` | Vendre du matériel : `ca+40 cap-15` | A : bandeau orange ; 3e : Demander un délai : `sc-8` |
| F3 | 3 | FIN | − | le joueur a demandé un prêt, `sc<50` | Prêt refusé | La banque refuse : historique trop court. | Tenir mes comptes : `ch+1 F+compta sc+10` | Voir la daret : `ca+50 dt+50` | C ; suite d'une demande du joueur, jamais tirée au hasard |
| F4 | 4 | FIN | ? | `rep>60`, une fois | Offre de l'angel | Un entrepreneur du quartier veut investir contre 20 %. | Accepter : `ca+300 ctl+20 >S2` | Négocier 10 % : `50%:(ca+150 ctl+10 >S2)` | 3e : Refuser : `0` |
| F5 | 5 | FIN | − | investisseur, objectif manqué | Objectif raté | L'objectif du trimestre n'est pas atteint. | Présenter un plan : `en-10 sc-5` | Céder des parts : `ca+100 ctl+10` | A : objectif et compte à rebours affichés dès la signature |
| F6 | 4 | FIN | − | local | Contrôle fiscal | Tes comptes seront vérifiés dans cinq jours. | Tout ranger : `en-15 ca-10` | Prendre un comptable : `ch+2 F+compta` | A : 5 journées ; P : `compta` → aucun coût, `rep+2` |
| F7 | 2 | FIN | + | — | Concours jeunes entrepreneurs | Un concours récompense les jeunes projets du quartier. | Candidater : `en-10 50%:(ca+200 rep+5)` | Pas le temps : `0` | — |
| F8 | 2 | FIN | + | membre d'une daret | Ton tour de daret | C'est ton tour de recevoir la cagnotte. | Encaisser : `ca+150` | Passer mon tour : `fam+5 d5:ca+165` | — |
| F9 | 4 | FIN | + | `sc>60` | La banque rappelle | Bon historique : un crédit d'équipement est possible. | Emprunter : `ca+400 dt+440` | Pas besoin : `sc+3` | — |
| F10 | 3 | FIN | ? | — | Assurance | Un assureur propose de couvrir matériel et local. | Souscrire : `ch+2 F+assur` | Refuser : `0` | C |
| F11 | 5 | FIN | ? | `pv≥2`, une fois | Fonds d'investissement | Un fonds veut financer dix cafés contre 35 %. | Accepter : `ca+2000 ctl+35 >S2` | Refuser : `0` | 3e : Négocier 25 % : `50%:(ca+1400 ctl+25 >S2)` |
| F12 | 2 | FIN | ? | prêt familial remboursé | Entrer en daret | Les commerçants lancent une tontine de dix tours. | Participer : `ch+3/10 >F8` | Refuser : `0` | C |

### 3.8 Calendrier et ville

« cal » : déclenché par la date réelle. « jour » : tiré par la graine du jour, identique pour tous.

| id | ét | sys | ± | condition | titre | texte | choix A | choix B | équité / 3e choix |
|---|---|---|---|---|---|---|---|---|---|
| H1 | 1 | CAL | ? | cal : 1er jour du Ramadan | Ramadan | Fermé en journée ; le rush vient après le ftour. | Carte du soir : `ca-10 cl+30` | Horaires simples : `cl+15 en+5` | C ; règle valable tout le mois |
| H2 | 1 | CAL | + | cal : veille de l'Aïd | Veille de l'Aïd | Tout le quartier fait ses courses ce soir. | Ouvrir tard : `en-10 cl+35/1` | Fermer en famille : `fam+8 en+15` | — |
| H3 | 1 | CAL | ? | cal : Aïd | Jour de l'Aïd | Jour de fête : les rues sont calmes. | Fermer aujourd'hui : `fam+5 mo+10 en+20` | Ouvrir l'après-midi : `cl-40/1 mo-5` | C |
| H4 | 2 | CAL | + | cal : septembre | La rentrée | Parents et étudiants reprennent le chemin du matin. | Formule petit-déjeuner : `ca-5 cl+20/7` | Ouvrir plus tôt : `en-8 cl+25/7` | — |
| H5 | 2 | CAL | + | cal : 15 juillet au 31 août | Retour des MRE | Les familles reviennent au pays pour l'été. | Carte glacée : `ca-15 cl+25/10` | Rien de spécial : `cl+10/10` | — |
| H6 | 1 | CAL | + | jour | Soir de match | Grand match ce soir, tout le monde sort. | Prévoir plus : `ca-10 cl+40/1` | Service habituel : `cl+15/1` | — |
| H7 | 2 | CAL | ? | jour, deux fois par an | Soir de derby | Derby en ville : la foule, mais des rues fermées. | Doubler le stock : `ca-30 st.caf+150 cl+60/1 rc+15` | Fermer avant : `cl-20/1 en+10` | A : 3 jours |
| H8 | 2 | CAL | ? | cal : table des compétitions | Grande compétition | Un mois de matchs et de visiteurs. | Horaires prolongés : `en-10 cl+25/10` | Carte trilingue : `ca-10 cl+20/10` | C ; dans la rue, `rc` monte deux fois plus vite, annoncé |
| H9 | 1 | CAL | − | jour | Pluie demain | La météo annonce la pluie pour demain. | Sortir la bâche : `ca-5 d1:cl-10/1` | Journée courte : `d1:cl-35/1 en+10` | A : la veille |
| H10 | 2 | CAL | − | cal : été | Canicule | Quarante degrés annoncés pendant trois jours. | Boissons glacées : `ca-10 cl+5/3` | Ne rien changer : `cl-20/3 40%:(>A7+1)` | A : la veille ; P : frigo |
| H11 | 1 | CAL | ? | cal : vendredi | Vendredi midi | Le quartier déjeune en famille : rue vide à midi. | Fermer à midi : `cl-20/1 fam+3 en+10` | Rester ouvert : `cl-10/1` | C |
| H12 | 2 | CAL | + | jour, une fois par semaine et par quartier | Jour de souk | Le souk de la semaine attire tout le quartier. | Aller à l'entrée : `cl+30/1 rc+10` | Garder sa place : `cl+10/1` | — |
| H13 | 3 | CAL | + | cal : été | Saison des mariages | Un traiteur cherche du café pour trois mariages. | Prendre les trois : `en-15 ca+90 st.caf-150` | En prendre un : `ca+30 st.caf-50` | — |
| H14 | 2 | CAL | − | jour | Grand embouteillage | Le boulevard est bloqué, ta livraison aussi. | Aller la chercher : `en-10 cl-5/1` | Attendre : `dl+1` | P : stock ≥ 2 journées |
| H15 | 3 | CAL | − | jour, `eq≥1` | Grève des transports | Ni bus ni tram demain. | Ouvrir plus tard : `d1:cl-20/1` | Taxi pour l'équipe : `ca-6 mo+5` | A : la veille |

### 3.9 Famille et vie

`{pote}` est l'ami qui a donné la machine au début de l'histoire.

| id | ét | sys | ± | condition | titre | texte | choix A | choix B | équité / 3e choix |
|---|---|---|---|---|---|---|---|---|---|
| V1 | 2 | FIN | ? | dette familiale, caisse > 2 R | La famille a besoin | Ton oncle aimerait récupérer une partie du prêt. | Rembourser la moitié : `ca-50 dt-50 fam+10` | Demander un mois : `fam-8` | A : 3 journées |
| V2 | 2 | PER | − | `en<30` | Coup de fatigue | Tu dors debout. Ton corps demande une pause. | Jour de repos : `cl-100/1 en+50` | Continuer : `cap-20/3 en-10` | A : jauge d'énergie ; P : repos régulier, employé |
| V3 | 3 | PER | ? | cal : un samedi | Mariage du cousin | Le mariage tombe un samedi de rush. | Y aller : `cl-100/1 fam+12 en+10` | Rester au café : `fam-10 cl+10/1` | A : 5 jours ; 3e : Passer le soir : `en-15 fam+5` ; avec un employé, « y aller » ne coûte que `cap-30/1` |
| V4 | 3 | MAT | ? | 20e journée, une fois | Le pote revient | {pote} repasse : « Elle marche bien, ma machine ! » | Offrir une part : `ctl+5 fam+5 >S6` | Racheter la machine : `ca-60 >S6` | 3e : Café à vie : `rep+2 hab+1` |
| V5 | 2 | FIN | + | prêt familial remboursé | La famille est fière | Prêt remboursé ! Ta mère le raconte partout. | Fêter ça : `ca-5 fam+10 hab+2` | Tout réinvestir : `fam+5 sc+5` | — |
| V6 | 2 | MKT | + | `fam>50` | Les msemen de maman | Ta mère propose ses msemen pour le matin. | Les vendre : `st.pat+100 cl+8/5 fam+5` | Le week-end seulement : `cl+4/5 fam+3` | — |
| V7 | 4 | PER | + | `eq≥1`, `mo>50` | Un jour pour toi | Ton équipe peut tenir sans toi demain. | Souffler : `en+40 cap-10/1` | Venir quand même : `en-5 mo-3` | — |

### 3.10 Opportunités

| id | ét | sys | ± | condition | titre | texte | choix A | choix B | équité / 3e choix |
|---|---|---|---|---|---|---|---|---|---|
| O1 | 4 | MKT | ? | `eq≥1` | Séminaire d'entreprise | Une société veut un bar à café pour son séminaire. | Accepter : `ca+120 st.caf-150 cap-30/1` | Refuser : `0` | C |
| O2 | 3 | MKT | ? | — | Stand au festival | Un festival loue des stands pour trois jours. | Louer un stand : `ca-80 cl+50/3` | Passer : `0` | C ; la météo des trois jours est affichée |
| O3 | 3 | STK | + | — | Pâtisserie partenaire | La pâtisserie voisine propose un dépôt de gâteaux. | Accepter : `F+depot st.pat+100` | Faire maison : `ca-20 mg+5` | — |
| O4 | 4 | MKT | ? | — | Livraison à domicile | Un service de livraison propose de te référencer. | S'inscrire : `cl+20 mg-10` | Livrer soi-même : `ch+3 cl+10` | 3e : Pas maintenant : `0` |
| O5 | 4 | MKT | ? | boisson : spanish latte, matcha, café glacé | Boisson à la mode | Tout le monde parle du {boisson}. | L'ajouter : `ca-25 cl+15/10` | Rester classique : `rep+2` | C |
| O6 | 5 | COM | ? | lieu : à la gare, à la fac | Kiosque à prendre | Un kiosque se libère {lieu}. | Candidater : `ca-200 pv+1` | Passer : `0` | C |
| O7 | 4 | MKT | + | — | Client traiteur | Une salle des fêtes cherche un fournisseur régulier. | Signer : `ch-3 en-5` | Commande par commande : `ca+20` | — |

### 3.11 Expansion

| id | ét | sys | ± | condition | titre | texte | choix A | choix B | équité / 3e choix |
|---|---|---|---|---|---|---|---|---|---|
| X1 | 5 | COM | + | caisse > 3 R | Local idéal | Un local d'angle se libère près du tram. | Signer vite : `ca-300 pv+1` | Visiter d'abord : `50%:(ca-270 pv+1)` | — |
| X2 | 6 | PER | − | un franchisé noté sous 50 | Franchisé peu sérieux | Le franchisé de {quartier} ouvre quand il veut. | Le former encore : `ca-30 ql+15` | Reprendre le café : `ca-200 ql+30` | A : note du point visible ; arc S7 |
| X3 | 5 | MKT | − | `pv≥2`, un café noté sous 60 | Qualité en baisse | Les avis de ton deuxième café chutent. | Y aller moi-même : `en-15 ql+15` | Nommer un responsable : `ch+3 ql+10` | A : note par café |
| X4 | 7 | MKT | ? | arrivée dans une ville | Nouvelle ville | À {ville}, on boit surtout {boisson}. | Adapter la carte : `ca-80 cl+20` | Garder ma carte : `cl-10 rep+3` | C ; arc S8 |
| X5 | 5 | STK | + | `pv≥2` | Prix de gros | Avec deux cafés, le torréfacteur baisse ses prix. | Contrat annuel : `cx.caf-12` | Entrepôt commun : `ca-100 cx.caf-8 dl-1` | — |
| X6 | 7 | COM | ? | arrivée dans une ville | Associé local | À {ville}, un associé connaît bien le terrain. | S'associer : `ctl+10 pv+1` | Y aller seul : `ca-150 d5:pv+1` | C |
| X7 | 6 | PER | + | `mo>60`, un employé de plus de 30 journées | Gérante toute trouvée | {emp} est prête à diriger un café. | La nommer gérante : `ch+4 ql+15` | Recruter dehors : `ca-40 ql+8` | — |

---

## 4. Les scénarios longs (8 arcs)

Un arc est une suite d'événements dus, espacés de plusieurs journées, avec une mémoire (ce que le joueur a choisi). Un seul arc négatif actif à la fois. Chaque étape d'arc suit les mêmes limites de texte et le même vocabulaire.

### S1 — La chaîne internationale s'installe
Déclencheur : K7 (étape 4 ou plus, une fois).

| Quand | Titre | Texte | Choix |
|---|---|---|---|
| J+10 | Ouverture en fanfare | La chaîne ouvre. La file est chez eux. | Promo de bienvenue : `mg-15/5` · Tenir le cap : `cl-25/5` · Jouer le local : `ca-20 hab+4 cl-10/5` |
| J+20 | Ils recrutent | La chaîne propose un poste à {emp}. | P7, avec un salaire plus haut (`ch+4`) |
| J+30 | Le quartier choisit | Un mois après : qui revient chez toi ? | Résultat calculé : `hab≥15` et `ql≥60` → `cl+15`, sinon `pc+15` ; puis Monter en gamme : `ca-40 mg+10` · Rester populaire : `hab+3` |
| J+45 | Issue | | voir ci-dessous |

Issues : **cohabitation** (la chaîne garde les pressés, toi le quartier ; `pc` se stabilise) · **proposition** (la chaîne offre de racheter ton emplacement → fin « rachat ») · **retrait** (si ta réputation dépasse 80, la chaîne ferme ce point et son local devient X1).

### S2 — L'investisseur prend le contrôle
Déclencheur : F4 ou F11 accepté.

| Quand | Titre | Texte | Choix |
|---|---|---|---|
| J0 | L'objectif | Objectif : doubler la recette en trente journées. | affiché en permanence, avec compte à rebours |
| J+10 | Sa carte à lui | L'investisseur veut une carte identique partout. | Accepter : `mg+5 hab-3 sc+5` · Défendre ma carte : `sc-5 rep+3` |
| J+30 | Le bilan | Objectif atteint : `sc+10` ; sinon F5. | |
| J+40 | Nouveau tour | Il propose plus d'argent contre plus de parts. | Accepter : `ca+300 ctl+15` · Refuser : `sc-3` · Racheter ses parts : `ca-400 ctl-20` |
| dès `ctl≥50` | Le vote | Tu n'as plus la majorité. | Rester directeur · Vendre mes parts |

Issues : **patron** (`ctl<50`, l'investisseur devient un appui : `sc` haut, crédit moins cher) · **directeur salarié** (le jeu continue, mais un objectif imposé par trimestre) · **sortie** (fin « rachat »). Le seuil de 50 % est toujours visible sur l'écran du capital.

### S3 — La crise du café
Déclencheur : une fois par partie, étape 3 ou plus, annoncé.

| Quand | Titre | Texte | Choix |
|---|---|---|---|
| J0 | Mauvaise récolte | Les journaux annoncent une récolte mondiale très faible. | Stocker : `ca-80 st.caf+400` · Attendre : `0` |
| J+3 | Le prix s'envole | Le café coûte 30 % de plus. | Monter mes prix : `cl-10/15` · Rogner ma marge : `mg-20/15` · Mélange moins cher : `ql-10/15` |
| J+8 | Tout le quartier souffre | Les cafés voisins peinent aussi. | Achat groupé : `cx.caf-15/7 F+voisin` · Seul : `pc-5` |
| J+15 | Le prix retombe | Le café revient à son prix. | Baisser mes prix : `hab+4 rep+3` · Garder la marge : `mg+10/10 rep-3` |

Issues : sorti **renforcé** (habitués et entraide), **indemne**, ou **endetté** (la daret a couvert les achats).

### S4 — L'employée qui devient associée
Déclencheur : P5, choix « la nommer responsable ».

| Quand | Titre | Texte | Choix |
|---|---|---|---|
| J+10 | Elle a une idée | {emp} propose une carte de petit-déjeuner. | Lui laisser la main : `cl+10 mo+10` · Garder la main : `mo-8` |
| J+20 | Une offre ailleurs | On lui propose un poste de gérante. | Lui offrir 10 % : `ctl+10 mo+20` · L'augmenter : `ch+4` · La laisser partir : `eq-1 ql-10/10` |
| J+35 | Issue | | voir ci-dessous |

Issues : **associée** (elle ouvre et tient le deuxième café : X7 sans coût) · **pilier** (elle reste, le moral ne descend plus sous 50) · **consœur** (elle ouvre son propre café ailleurs : `pc+5` dans une zone, mais drapeau `voisin` permanent).

### S5 — La saisie et le retour
Déclencheur : troisième renvoi (`rv=3`). Chaque renvoi a été annoncé à `rc≥70`.

| Quand | Titre | Texte | Choix |
|---|---|---|---|
| J0 | Saisie | Trois avertissements. Ton matériel part à la fourrière. | perdus : matériel et stock, amende de 50 % de R ; gardés : caisse restante, habitués, réputation, titres |
| J0 | Et maintenant ? | La rue encore, ou un vrai local ? | Rester dans la rue : matériel de base prêté, `rv=0 fam-5` · Louer un local : caution, la daret avance le manque |
| J+2 | Ils te cherchent | Tes habitués demandent où tu es passé. | Les prévenir : `cl+20/3` · Carte de fidélité : `ca-2 hab+2` |
| J+5 | La fourrière | Tu peux récupérer ton matériel contre les frais. | Payer les frais : `ca-100`, matériel rendu · Laisser : `0` |
| J+8 | Le dossier | Avec un dossier, tu peux être en règle. | L6, à 90 % de chances |

Issues : **en règle dans la rue** (autorisation, `rc=0`) · **au local** (étape 3) · **deuxième cycle** (une seconde saisie est possible ; la famille ne reprête alors que pour la caution du local). Se faire saisir n'est jamais un raccourci : qui loue avant garde son matériel.

### S6 — Le pote à la machine
Déclencheur : V4.

| Quand | Titre | Texte | Choix |
|---|---|---|---|
| J+10 | Son projet à lui | {pote} veut sa carriole, sous ton nom. | L'aider à démarrer : `ca-50 ch-2` · Refuser : `fam-5 pc+3` |
| J+18 | Coup dur pour lui | Sa machine à lui est en panne. | Prêter la tienne : `cap-30/2 fam+8` · Payer la réparation : `ca-20` |
| J+25 | Issue | | voir ci-dessous |

Issues : **associé fidèle** (futur gérant : X7 disponible plus tôt) · **ami et rival** (un duel amical de recette chaque semaine) · **comptes réglés** (machine rachetée, amitié intacte).

### S7 — Le franchisé qui dérape
Déclencheur : X2 (étape 6).

| Quand | Titre | Texte | Choix |
|---|---|---|---|
| J+7 | Avis en chaîne | Ses mauvais avis touchent toute ta marque. | Audit complet : `ca-40 ql+10` · S'expliquer en ligne : `ca-20 rep+3` |
| J+12 | Il conteste | Le franchisé dit manquer de soutien. | L'accompagner un mois : `en-10 ch+2 ql+15` · Rappeler le contrat : `sc+3 mo-5` |
| J+20 | Issue | | voir ci-dessous |

Issues : **redressé** (une charte qualité divise par deux la fréquence de X2) · **repris en propre** (`ca-200`, le café devient le tien) · **contrat rompu** (`pv-1`, réputation préservée).

### S8 — La nouvelle ville
Déclencheur : première ouverture hors de Casablanca (étape 7).

| Quand | Titre | Texte | Choix |
|---|---|---|---|
| J0 | X4 | les habitudes de la ville | adapter ou garder la carte |
| J+5 | X6, puis le retard | Tes machines arrivent avec dix jours de retard. | Louer sur place : `ca-60` · Reporter l'ouverture : `d10:pv+1` |
| J+12 | Les goûts d'ici | À {ville}, ta boisson vedette ne prend pas. | Créer une boisson locale : `ca-40 cl+15` · Insister : `50%:(cl+10)` |
| J+30 | Issue | | voir ci-dessous |

Issues : **ville conquise** (+10 % de recette partout, un objet de collection propre à la ville) · **un seul point rentable** (on reste, sans s'étendre) · **retrait** (`pv-1`, la moitié de la mise est récupérée). Chaque ville n'apporte qu'une boisson et une habitude d'horaire, validées par une personne du pays.

---

## 5. Les fins et les états extrêmes

Aucune fin ne ferme le jeu : chacune donne un titre, une carte à partager, puis une suite.

| État | Quand | Ce qui se passe | Comment on repart |
|---|---|---|---|
| **Caisse à zéro** | caisse 0, pas de stock | la famille dépanne une journée de stock (`fam-5`) ; la daret avance les charges | on continue, avec une dette |
| **Faillite** (FIN1) | dette > 10 R et 5 journées de perte de suite, après deux bandeaux d'alerte | « Tu fermes. Tout le quartier connaît ton café. » Le matériel paie la dette | on repart à l'étape précédente avec la machine du pote, les habitués, la réputation, la collection, les titres, et le bonus « expérience » (+10 % de recette). À l'étape 1 ou 2 : simple retour au prêt familial |
| **Rachat** (FIN2) | K6, issue de S1 ou de S2 | offre chiffrée : 20 à 40 R selon la réputation | Vendre : nouvelle partie dans un autre quartier, avec ce capital · Rester gérant : le jeu continue avec des objectifs · Refuser |
| **Perte de contrôle** | `ctl≥50` | arc S2 : directeur salarié ou sortie | comme le rachat |
| **Saisie** | `rv=3` | arc S5 | rue ou local, rien d'autre n'est perdu |
| **Rester petit** (FIN3) | 30 journées à la même étape, comptes sains | titre « Le café du quartier », carte à partager | fin pleinement valable : le jeu continue sans relance d'expansion ; les événements de quartier et de calendrier tournent |
| **Empire** (FIN4) | objectif de l'étape 7 | titre « Ambassadeur » | mode libre, ou « passer la main » : recommencer dans une autre ville avec un bonus permanent |
| **Épuisement** | `en=0` | deux journées de repos forcé, le café tourne à `cap-30` s'il y a une équipe | on reprend avec `en=60` |

Règle commune : la collection, les titres, les habitués et la réputation ne sont jamais perdus ; aucune fin n'efface plus d'une étape de progression.

---

## 6. La matrice de couverture

Comptée sur les 109 gabarits du catalogue (hors étapes d'arcs), par le système principal de chaque ligne.

| Système | Positifs | Négatifs | Dilemmes | Total |
|---|---|---|---|---|
| Stock et fournisseurs | 4 | 5 | 2 | 11 |
| Personnel et héros | 5 | 6 | 4 | 15 |
| Matériel | 3 | 5 | 3 | 11 |
| Clients et marketing | 6 | 4 | 7 | 17 |
| Finance | 4 | 5 | 5 | 14 |
| Concurrence | 4 | 4 | 2 | 10 |
| Lieu et commune | 5 | 7 | 4 | 16 |
| Calendrier et ville | 6 | 4 | 5 | 15 |
| **Total** | **37** (33 %) | **40** (36 %) | **32** (29 %) | **109** |

Lecture : chaque système a des événements des trois signes ; aucun n'est seulement punitif. Le matériel et la commune penchent vers le négatif par nature (une machine s'use, la rue est surveillée) : c'est là que les parades sont les plus nombreuses (entretien, assurance, autorisation). Les clients et le marketing penchent vers le dilemme. Au total : un tiers de positifs, un peu plus d'un tiers de négatifs (tous annoncés, parables ou à choix), un peu moins d'un tiers de dilemmes.

---

## 7. Ce qui est sensible (relecteur marocain ou juridique)

| Sujet | Événements | Question à trancher | Qui |
|---|---|---|---|
| Vente sans autorisation, renvoi, saisie, fourrière | L1, L2, L6 à L8, S5 | le héros prospère d'abord hors règle, dans l'application d'un opérateur régulé ; vocabulaire (« renvoi », « saisie », « occupation temporaire ») et procédure réelle | juridique, avant le lot de la rue |
| Contrôle fiscal, comptes, commerce déclaré | F3, F6 | aucun choix de triche n'existe ; vérifier que le ton ne suggère pas que l'on puisse y échapper | juridique |
| Daret, prêt, crédit, investisseur | F1, F2, F8, F9, F11, F12, V1, S2 | la tontine et le crédit côtoient le mobile money de la super-app : risque de confusion avec une offre réelle ; dirham ou monnaie inventée | juridique, produit |
| Ramadan, Aïd, vendredi | H1, H2, H3, H11 | aucun gag ; fermé en journée ; dates lunaires à ±1 jour ; faut-il seulement proposer « ouvrir l'après-midi » le jour de l'Aïd ? | relecteur marocain |
| Football | H6, H7, H8 | ni club, ni couleurs, ni chant réels ; « derby » sans nommer les équipes ; rues fermées sans évoquer de débordements | relecteur, juridique (droits des compétitions) |
| Grève, travaux, coupures d'eau et de courant, embouteillages | H14, H15, L3, M3 | faits de la vie présentés sans commentaire ni responsable ; garder ou retirer la grève | produit |
| Concurrents | K1 à K10, S1 | aucune enseigne réelle, aucun logo ni couleur reconnaissable pour la franchise et la chaîne | juridique |
| Lait, hygiène | A7, C7 | le client n'est jamais malade ; pas d'option « servir quand même » pour le lait (elle existe pour le café brûlé, A4, sans risque sanitaire) | produit |
| Personnel | P2, P3, P6, P7, P9, S4 | pas d'accusation de vol, pas de licenciement punitif ; embauche d'un proche sans moquerie | relecteur |
| Famille | V1, V3, V5, V6, M9 | registre et vraisemblance (qui prête, qui réclame, comment on le dit) | relecteur marocain |
| Villes et pays | X4, X6, S8, L5 | une boisson et une habitude par ville, sans cliché ; aucune carte à frontières | relecteur de chaque pays |
| Darija et prénoms | tous les textes à paramètre | orthographe, registre, prénoms des employés et des clients | relecteur marocain |
| Chance affichée | tous les `n%` | la chance d'un choix est toujours montrée ; rien ne doit ressembler à un jeu d'argent | juridique |

Rappel de la fiche (sections 13 et 16) : pas d'enseigne réelle, pas de club, pas de drapeau ni de portrait, pas de mosquée en décor commercial, pas de formule religieuse sur un échec, pas de gag sur les accents, les régions ou les quartiers, pas d'humour aux dépens des vendeurs de rue ou des agents.

---

## 8. Lotissement

### Premier lot jouable : 15 événements (étapes 1 et 2, la rue)

| Signe | Événements |
|---|---|
| Positifs (6) | C3 Client fidèle · A6 Achat groupé · M7 Le cousin bricoleur · C6 Vidéo du quartier · L5 Nouveau voisinage · H6 Soir de match |
| Négatifs (6) | A1 Rupture de {x} · M1 Panne de machine · L1 Tournée annoncée · L2 Renvoi · H9 Pluie demain · F1 Échéance du prêt |
| Dilemmes (3) | C4 Grosse commande · V1 La famille a besoin · H11 Vendredi midi |

Ils couvrent les huit systèmes sauf le personnel (pas d'employé avant le local) et la concurrence (pas de rival dans la rue), et suffisent à éprouver les règles du tirage : annonce (L1, H9, F1), parade (A1, M1), choix, chaîne (L2 vers la saisie S5, réduite à ses deux premières étapes), calendrier réel (H11) et graine du jour (H6, H9). Poids : environ 2 Ko.

### Lots suivants

| Lot | Ajoute | Total |
|---|---|---|
| 2. La rue complète | tous les gabarits d'étape 1 et 2, arc S5 entier | 45 |
| 3. Le local et le coffee shop | les gabarits d'étape 3 et 4, arcs S1, S3, S4, S6 | 98 |
| 4. L'expansion | les gabarits d'étape 5 à 7, arcs S2, S7, S8, fins FIN2 à FIN4 | 109 |

### Tests à écrire avec le catalogue
- chaque gabarit respecte les limites de mots et n'emploie que le vocabulaire de la section 1 ;
- tout négatif porte une marque A, P ou C, et aucun choix ne dépasse le plafond de malheur ;
- sur 20 graines et 200 journées, jamais deux négatifs de suite, jamais de panne avant la 6e journée, jamais de caisse négative ;
- un robot qui choisit toujours A, un autre toujours B, franchissent chaque étape : aucun choix n'est un piège mortel.
