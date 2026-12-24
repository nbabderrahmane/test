# Noss-Noss — fiche de conception (24 décembre 2026)

Nom de travail. Jeu de gestion de café ancré à Casablanca. On reprend un genre (gestion à progression), pas un jeu : nom, règles, chiffres et habillage sont à nous.

Conçu par une équipe de quatre agents (systèmes, engagement, contenu local, architecture), fusionné par la session principale, relu par un agent critique dont les corrections sont intégrées (liste en fin de fiche).
**Statut : à valider par le propriétaire du produit. Rien n'est codé.**
Tous les chiffres sont des valeurs de départ, non simulées : un robot de test les réglera au lot 1. Le dirham est une monnaie de jeu.

**Deux mots à ne pas confondre** : une **journée** est une unité de jeu (3 services, environ 3 minutes) ; un **jour** est un jour réel du calendrier. La série, le rush du jour, le bilan de semaine et le Ramadan comptent en jours ; les objectifs d'étape comptent en journées.

## La règle en cinq lignes
1. Tu empruntes à ta famille et tu vends du café dans ton quartier, depuis le coffre de la voiture de ton père ou avec une carriole.
2. Un service dure 45 secondes : tu prépares les commandes en tapant les bons ingrédients avant que le client perde patience.
3. Entre deux services tu décides : où t'installer, à quel prix, quoi acheter, quand rembourser.
4. Dans la rue, la commune te surveille : au troisième renvoi, ton matériel est saisi, et tu choisis de rester dans la rue ou de louer un local.
5. Du local au coffee shop, puis à la franchise, puis aux autres villes.

---

## 1. Le service (l'arcade, 45 s)

**Écran** : une file de 2 ou 3 clients visibles en haut, chacun avec sa bulle de 2 à 4 symboles · le gobelet au centre · 4 à 6 gros boutons d'ingrédients en bas (56 px au moins) · « Servir » · « Vider » (annule, coûte 1 s) · « Plier » (arrête le service en gardant la recette).

**Le geste** : taper les ingrédients de la bulle, dans n'importe quel ordre, puis Servir. Une barre de patience se vide. Erreur ou patience à zéro : le client part, rien d'autre n'est perdu.

**Ce qui le garde intéressant au centième service**
- **Série** : chaque commande juste d'affilée ajoute 10 % de pourboire, jusqu'à +50 %.
- **Habitués** : leur bulle est cachée (« comme d'habitude »), il faut se souvenir.
- **Coup de feu** : les 10 dernières secondes, les clients arrivent deux fois plus vite.
- **Un ingrédient neuf par étape** : café, lait, sucre, menthe, mousse, épices.
- **Plier ou rester** : chaque client servi fait monter le risque de la commune ; continuer rapporte, mais expose.
- **Choisir dans la file** : servir d'abord le plus pressé, ou le plus rentable.

**Le score n'est pas plafonné** : il y a toujours plus de clients que le temps ne permet d'en servir, et la rapidité comme la série comptent. Deux bons joueurs ne font donc pas le même score, ce qui rend le défi par lien départageable.
L'habileté pèse au plus ±30 % sur la recette de la partie longue : personne ne reste bloqué parce qu'il tape lentement.

## 2. La journée (3 min) et les décisions

Une journée = 3 services (matin, midi, soir), avec un écran de décisions avant chacun. Quatre leviers, pas plus :

| Levier | L'arbitrage |
|---|---|
| **Emplacement et heure** | Plus de passage = plus de risque. Derb : 8 clients, risque +8. Marché : 11, +15. Boulevard : 14, +25. Chaque lieu a son heure de pointe (+3 clients). |
| **Prix** | Pente continue : chaque dirham au-dessus du prix habituel du lieu retire de la patience et quelques clients ; en dessous, il en attire. Pas de seuil magique. |
| **Matériel et carte** | Vitesse (patience +15 %), capacité (+2 gobelets), ou boisson nouvelle (plus chère, un tap de plus). |
| **Argent** | Rembourser le prêt ou investir. Prêt remboursé : la *daret* du quartier (tontine) ouvre une avance sans intérêt, remboursée par 20 % des recettes. |

## 3. Les deux départs

| | Coffre de la voiture | Carriole |
|---|---|---|
| Capacité | 8 gobelets par service | 14 gobelets |
| Carte | 2 ingrédients | 3 ingrédients |
| Force | change de lieu gratuitement entre deux services | gagne un habitué par service au même endroit (jusqu'à +4) |
| Faiblesse | petit stock | se déplacer coûte un service |
| Style de jeu | suivre les heures de pointe, esquiver la commune | s'installer, grossir, plier au bon moment |

Cible : même gain net à ±10 %, vérifié par robot. Les deux se rejoignent au local.

## 4. La commune

- **Une jauge « tournée » de 0 à 100 par lieu, toujours visible**, avec un sifflet. Aucun tirage au sort : le joueur voit venir.
- **Monte à chaque client servi** (valeur du lieu : derb +1, marché +2, boulevard +3), deux fois plus vite pendant le créneau de tournée annoncé à l'avance, et encore si plus de 4 clients attendent sur le trottoir.
- **Baisse lentement** : −5 par service passé ailleurs. « Plier » fige la jauge, sans rien retirer.
- La commune se fait sentir dès la deuxième journée de l'étape 2 : la première alerte arrive tôt, pour que la règle soit comprise avant de coûter.
- **À 70** : un voisin prévient. **À 100** : renvoi. La journée s'arrête, la jauge revient à 40, un sifflet sur trois s'allume.
- **Troisième renvoi : saisie.** On perd le matériel et le stock, et une amende. On garde le reste de l'argent, les habitués, les titres, la collection.
- **Le choix** : « Rester dans la rue » (la famille reprête le matériel de base, compteur à zéro) ou « Louer un local » (caution de 2 500 DH, avancée par la daret s'il manque de l'argent).
- **Se faire saisir n'est pas un raccourci** : qui loue avant toute saisie garde son matériel amélioré et reçoit l'étoile « En règle » (clients plus patients au local). Qui arrive au local après une saisie repart du matériel de base et rembourse la daret.
- On peut louer à tout moment dès que la caution est réunie : la saisie est un accident de parcours, pas un passage obligé.
- **Jamais d'impasse** : l'argent ne passe pas sous zéro ; sans stock, la famille dépanne 5 gobelets.

**Ton** : pas de personnage d'agent, pas de pot-de-vin, pas de fuite, pas de moquerie. La bonne voie est toujours l'autorisation puis le local. Le phénomène est réel et documenté (opérations contre les cafés ambulants à Casablanca avant la CAN 2025) : à faire valider par le juridique de l'opérateur.

## 5. Les étapes

| # | Étape | Ce qui s'ouvre | Ce qui change au service | Objectif | Durée visée |
|---|---|---|---|---|---|
| 1 | Débuts | le derb, 2 ou 3 ingrédients | apprentissage, pas de commune | rembourser le prêt | 12 min |
| 2 | La rue | 3 lieux, heures, commune | habitués, coup de feu | réunir la caution, ou être saisi | 18 min |
| 3 | Petit local | loyer, plus de commune | 2 clients servis en parallèle | palier de caisse et 3 étoiles | 20 min |
| 4 | Coffee shop | employé, salle, carte « nouvelle vague » | l'employé sert le simple, le joueur fait les commandes à 4 symboles | palier | 25 min |
| 5 | Extension | terrasse autorisée (taxe), 2e café | à concevoir après le test des étapes 1 à 4 | | |
| 6 | Franchise | plusieurs cafés, carte de la ville | idem | | |
| 7 | Autres villes | Rabat, Tanger, Marrakech… puis Dakar, Abidjan, Tunis, Le Caire | un ingrédient et une règle propres à la ville | | |

**Arcade ou simulation ?** 70 % arcade aux étapes 1 à 3, puis la gestion prend le dessus. Le geste accroche, les décisions retiennent.
**Les étapes 5 à 7 ne sont qu'une direction.** La question « que fait le doigt quand on a cinq cafés ? » n'a pas encore de bonne réponse (une tournée obligatoire entre ses cafés serait une corvée). On la tranchera avec les retours du test, pas avant.
Les étapes 1 à 4 doivent se suffire à elles-mêmes : environ 1 h 15 de jeu.

## 6. L'économie (valeurs de départ)

| Paramètre | Valeur | Repère réel trouvé |
|---|---|---|
| Prêt familial | 1 500 DH | estimation réelle : 5 000 et plus |
| Matériel de départ | coffre 600 · carriole 1 000 | chariot dès 8 000, triporteur d'occasion ~20 000 |
| Noss-noss dans la rue | 8 à 10 DH, coût 3 | 6 à 18 DH |
| Recette d'une journée de rue | 250 à 600 DH, marge 150 à 400 | 200 à 1 000 DH |
| Caution du local | 2 500 DH | 3 à 6 mois de loyer |
| Loyer du petit local | 150 DH par jour | 3 000 à 5 000 DH par mois |
| Amélioration | coût × 1,5 par niveau, effet +15 %, 5 niveaux par piste | |

- Revenu multiplié par 3 ou 4 à chaque étape ; chaque objectif vaut 4 à 8 journées (12 à 25 minutes) ; une amélioration est rentabilisée en 2 à 4 journées.
- Le prêt est volontairement petit : au réel (5 000 DH et plus), il faudrait trente journées pour le rembourser, et l'étape 1 durerait une heure et demie.
- **Revenu d'absence** : aucun dans la rue. À partir du coffee shop (un employé), 20 % du revenu automatique, plafonné à 4 h : « la caisse est pleine ». Volontairement secondaire, pour ne pas glisser vers le jeu qu'on ouvre juste pour encaisser.
- Les montants sont compressés par rapport au réel pour tenir en 12 minutes par étape : à régler au robot.

---

## 7. Accrocher : les 60 premières secondes

- **0 s** : la carriole est là, un client attend, un seul bouton pulse.
- **2 s** : premier tap, le verre se remplit, « +8 DH ».
- **5 s** : deuxième client, deux boutons.
- **5-30 s** : huit clients, trois boissons. Une erreur fait partir le client, rien de plus.
- **30-40 s** : « Service fini : 8 clients, 62 DH ». Puis : « Ton oncle te prête 1 500 DH. Tu vends d'où ? » — deux images, coffre ou carriole.
- **40-50 s** : nom du café en un tap (« Chez Simo » proposé, un dé pour changer, pas de clavier), quartier parmi trois cartes.
- **50-60 s** : premier achat, le service suivant démarre.

Aucun texte d'explication : on joue avant de choisir.

## 8. Faire rejouer tout de suite
1. Le service suivant démarre en moins d'une seconde.
2. Il reste toujours un achat presque payé : « Il te manque 12 DH pour le parasol ».
3. L'erreur vient du joueur, jamais du hasard.
4. Un seul élément neuf par service pendant les dix premiers.
5. Le record de série sans erreur est affiché avant de relancer.

## 9. Faire revenir demain

| Mécanique | Règle | Risque de lassitude |
|---|---|---|
| **Le rush du jour** | mêmes clients pour tous (graine = date), rejouable à volonté, seul le premier score du jour compte pour le défi | faible si le thème change |
| **L'événement du jour** | derby, pluie, souk, rentrée, coupure, retour des MRE : il change la clientèle et les prix | faible |
| **La commande spéciale** | un client du quartier demande une boisson précise, qui donne un objet de collection | moyen (30 commandes à écrire) |
| **La série « jours d'ouverture »** | un service par jour ; le vendredi est un jour de grâce (« Vendredi couscous : fermé ») ; série cassée : elle repart, le record reste | moyen |
| **La caisse pleine** | revenu d'absence, dès le coffee shop | élevé, donc secondaire |

Pas de notification, pas de message culpabilisant.

## 10. Garder des semaines

| Quand | Ce qui est neuf |
|---|---|
| J1 | coffre ou carriole, 3 boissons |
| J3 | la commune, 4e boisson, première commande spéciale |
| J7 | premier bilan de semaine, le local devient atteignable |
| J14 | coffee shop, employé, décor (zellige, enseigne peinte) |
| J30 | franchise, puis recommencer dans une autre ville avec +10 % de recette et un objet propre à la ville |

- **Collection** : 24 objets locaux, purement décoratifs. Jamais saisis.
- **Titres** (à faire valider par un locuteur) : Weld l7ouma · Moul l9ehwa · M3ellem · Moul lmahal · Patron de chaîne · Ambassadeur.
- **Calendrier réel** : pendant le Ramadan, fermé en journée et rush après le ftour.

## 11. La couche « score » (inspirée des applications de suivi)

**Score du jour sur 100**, un anneau et trois barres :
- Service (40) : commandes justes sur commandes reçues.
- Caisse (40) : recette sur l'objectif du palier.
- Fidèles (20) : clients servis en moins de 4 s.
Une phrase : « Service parfait, caisse moyenne ».

**Carte de la semaine** : nom du café et quartier · score moyen · jours ouverts sur 7 · cafés servis · meilleur jour · renvois · un titre · flèche par rapport à la semaine d'avant.

**Titres à seuils publiés dans le jeu** : « Roi du noss-noss » (200 noss-noss) · « Main sûre » (3 jours sans erreur) · « Fauché mais ouvert » (7 jours ouverts, caisse sous 100 DH) · « En règle » (local loué sans aucune saisie).

**Comparaison honnête sans serveur** : paliers publiés (Bronze 50, Argent 70, Or 85) · soi contre ses quatre dernières semaines · un ami par lien.
**Aucun « tu es dans les x % » tant qu'il n'y a pas de serveur** : ce serait inventé.
Avec un petit serveur de comptage : vrai « mieux que x % des joueurs du jour », duel de quartiers réel, mesure des partages ouverts. Le jeu est conçu pour l'accueillir sans être refait (score du jour déterministe, envoi par la page hôte à la fin de journée, le jeu n'appelle jamais le réseau lui-même).

## 12. Le partage

Bouton de partage à quatre moments seulement. Aucune récompense au partage.

**Premier jour** — « fais mieux que moi »
> ☕ J'ai ouvert « Chez Simo » à Derb Sultan.
> Premier jour : 14 clients, 86 DH, zéro raté.
> Depuis le coffre de la voiture de mon père 🚗
> Mêmes clients pour toi. Tu fais mieux ? 👇

**Saisie** — l'échec qu'on raconte, en riant de soi et pas de la commune
> 😅 Trois avertissements, je n'ai pas écouté.
> Ma carriole est partie. Je repars de zéro.
> Moi au moins, j'ai servi 212 cafés avant.
> Tu tiens plus longtemps que moi ? 👇

**Ouverture du local** — « c'est nous »
> 🔑 Fini la rue ! « Chez Simo » a son local au Maârif.
> 9 jours, 3 renvois, 1 saisie… et un vrai comptoir.
> Le premier noss-noss est pour toi ☕

**Bilan de semaine** — « voilà qui je suis »
> 📊 Ma semaine « Chez Simo »
> Score 78/100 · 6 jours ouverts sur 7
> 412 cafés · 1 renvoi · meilleur jour : jeudi
> Titre : « Roi du noss-noss » 👑
> Et ta semaine ? 👇

**Le défi par lien** : le lien porte la graine du service et le score à battre (environ 20 caractères), pas un état de partie.
- À l'ouverture : « Simo a fait 86 DH avec 14 clients. Même rush, 45 secondes. À toi. » Un seul bouton, sans inscription.
- **Défi équitable** : le rush du défi se joue avec un matériel standard, le même pour tous, quel que soit l'avancement de chacun.
- **Le destinataire n'a jamais joué** : les trois premiers clients du défi sont faciles et ne comptent pas.
- Verdict : « Tu bats Simo de 12 DH » ou « Simo garde le quartier ». Puis « Lui répondre » ou « Ouvrir mon café ».
- **Raison de rester** : la recette du défi devient la première caisse du café du destinataire, qui saute l'accroche et arrive directement au choix coffre ou carriole.
- Un score dans un lien est falsifiable : c'est un défi entre amis, jamais la base d'un lot ou d'un classement.

C'est la pièce qui rend un jeu de gestion partageable : **elle est dans le lot 1**.

---

## 13. Le local

Dossier complet rendu par l'agent contenu ; l'essentiel :
- **Carte** : noss-noss, café noir, café cassé, thé à la menthe, café aux épices, jus d'orange, raïb, msemen, harcha, sfenj. Au coffee shop : latte, spanish latte, matcha.
- **Quartiers** : Derb Sultan, Hay Mohammadi, Sidi Bernoussi, Aïn Sebaâ, Sidi Maârouf, Bouskoura, Habous, Maârif, Gauthier, Aïn Diab. Le joueur choisit **son** quartier ; aucun n'est présenté comme un point de départ à quitter ni comme une récompense.
- **Clients** : l'étudiante avec son PC, le chauffeur de petit taxi rouge, la khalti du quartier, le supporter (couleurs inventées), le livreur, l'employé de centre d'appels, le MRE en vacances, le retraité habitué.
- **Mots** : salam, sbah lkhir, bsaha, safi, wakha, yallah, mzyan, khoya, m3ellem… en touches, dans les bulles.
- **Décor** : zellige, arches, carreaux de ciment, petit taxi rouge, enseigne peinte, verres à thé ; ocre, blanc, bleu, vert menthe.
- **Villes suivantes** : Rabat, Tanger, Marrakech (café aux épices), Fès, Agadir ; puis Dakar (café Touba), Abidjan, Tunis, Le Caire.

**À éviter** : enseignes de café réelles ; noms, écussons et chants des clubs ; drapeau, armoiries, portraits ; mosquée en décor commercial ; carte à frontières ; appel à la prière ; gags sur les accents, les régions ou les quartiers populaires ; formules religieuses sur un échec ; client servi de jour pendant le Ramadan.

**Réserve** : aucun agent n'est un locuteur natif. Orthographe et registre de la darija, prix de 2026, portrait des quartiers, règle actuelle sur les cafés ambulants et ton sur les saisies sont **à faire valider par une personne du pays** avant tout test public.

## 14. Technique

- **Faisable** : cible 110 Ko sur 150. Rendu DOM, CSS et SVG, pas de canvas (au plus 4 clients et 6 boutons à l'écran).
- **Moteur pur** à pas fixe de 100 ms, sans horloge réelle : le jeu se simule en quelques secondes.
- **Sauvegarde** : mécanisme durable déjà en place dans les autres jeux, clé `mj:noss-noss:v1`.
- **Temps** : horloge qui recule = gain nul ; avancer l'heure ne rapporte qu'un plafond. Rien de compétitif n'en dépend.
- **Accessibilité** : chaque ingrédient a une forme et un libellé, la patience est une barre avec pictogramme, pause automatique en arrière-plan, son coupé par défaut.
- **Événements vers la page hôte** : `ready` · `save` · `service_end {stage, score}` · `stage_up {stage}` · `day_done {score, streak}` · `seizure` · `share {kind}` · `challenge_open` · `challenge_end {won}`. Ni nom de café, ni quartier, ni identifiant.
- **Crochets de test (règle 10)** : `levels` est la table des étapes ; `loadLevel(n)` charge un état type de début d'étape n, à graine fixe.
- **Recommencer (règle 9)** : tout service se rejoue, y compris le rush du jour.

**La règle 5 traduite** (« tout niveau est gagnable, un test le prouve ») :
- un robot à stratégie simple franchit chaque étape, pour 20 graines fixées, en un nombre borné de journées ;
- aucun état n'est une impasse, y compris après saisie avec zéro dirham ;
- le test passe au rouge si une étape devient trop longue ou trop courte ;
- un robot à 2 taps par seconde atteint le seuil d'un service.

**Lots**
| Lot | Contenu | Poids | Répond à |
|---|---|---|---|
| 1. Le rush | le service complet, un seul départ (carriole), un lieu, 4 produits, le rush du jour, le défi par lien, sauvegarde, robot | ~40 Ko | le service est-il amusant, et est-ce que le défi circule ? |
| 2. La rue | étapes 1 et 2 : prêt, prix, 3 lieux, second départ (coffre), commune, saisie, choix rue ou local | +25 Ko | la gestion ajoute-t-elle quelque chose ? |
| 3. Le local | étapes 3 et 4 : loyer, matériel, employé, événement du jour, série, score du jour, bilan de semaine, revenu d'absence | +25 Ko | est-ce qu'on revient ? |
| 4. La suite | étapes 5 à 7, conçues d'après les retours ; sons, équilibrage final | à estimer | est-ce que ça dure ? |

Le lot 1 se teste en une semaine de mise en main et répond aux deux questions qui décident de tout le reste.

## 15. Mesurer au test terrain

| Mesure | Ça marche | On arrête |
|---|---|---|
| Première vente sur ouvertures | ≥ 85 % | < 70 % |
| Retour le lendemain | ≥ 30 % | < 20 % |
| Retour à 7 jours | ≥ 8 % | < 4 % |
| Joueurs actifs qui partagent dans la semaine | ≥ 10 % | < 3 % |
| Défis ouverts joués jusqu'au verdict | ≥ 40 % | < 20 % |

Seuils de jugement, ancrés sur la médiane du marché (22 % le lendemain, moins de 4 % à 7 jours).
Limite : le jeu ne sait pas si un partage a vraiment été envoyé ni combien de liens sont ouverts ; les deux dernières mesures demandent un comptage par la page hôte.

## 16. À ne pas faire
Série qui retombe à zéro avec reproche · faux compte à rebours, fausse rareté, faux « top x % » · monnaie qui ressemble à de l'argent réel ou à du crédit télécom · partage récompensé ou obligatoire · saisie qui efface des heures de jeu · humour aux dépens des vendeurs de rue ou des agents.

## 17. Décisions attendues du propriétaire
1. **Darija** : la règle 7 impose le français et la charte interdit l'argot. Dérogation pour ce jeu (touches de darija dans les bulles) ?
2. **Commune et saisie** : le joueur prospère d'abord en vendant sans autorisation, dans l'application d'un opérateur régulé. C'est le cœur de ton idée et le point le plus sensible. Ton à valider, avis juridique à demander **avant le lot 2**.
2 bis. **Dirham ou monnaie inventée** : le dirham à prix réalistes fait vrai, mais côtoie le mobile money dans la super-app, et la daret ressemble à du crédit. Garder le dirham, ou inventer une unité ?
3. **Serveur de comptage** : oui un jour, ou jamais ? Cela décide des « x % » et du duel de quartiers.
4. **Validation locale** : qui, au Maroc, relit le contenu ?
5. **Lien de partage** : la page hôte fournira-t-elle une adresse publique ouvrable sans la super-app ?
6. **Arabe à terme** ? Si oui, textes en table et sens droite-à-gauche dès le lot 1.

## Corrections issues de la relecture critique
- Commune : la jauge montait par service et « Plier » la vidait, donc on l'esquivait sans effort. Elle monte maintenant par client servi et « Plier » la fige.
- Saisie : c'était un raccourci vers le local. Elle coûte une amende et le matériel amélioré ; louer avant est récompensé.
- Économie : avec un prêt de 5 000 DH l'étape 1 durait dix fois trop. Prêt ramené à 1 500 DH.
- Journée de jeu et jour réel étaient confondus.
- Service : score plafonné, donc égalités dans les défis. File visible et score ouvert.
- Défi par lien : inéquitable et sans raison de rester. Matériel standard, clients d'apprentissage, recette reprise comme première caisse. Passé au lot 1.
- Étapes 5 à 7 : réduites à une direction.
- Titre « Habitué de la commune » retiré, message de saisie réécrit.
- Non résolu : la monnaie (décision 2 bis) et l'avis juridique (décision 2).

## Sources du contenu local (résumés de recherche, pages non ouvertes)
- https://lavieeco.com/actualite-maroc/cafe-mobile-comme-auto-emploi
- https://fr.le360.ma/societe/cafes-ambulants-des-petits-projets-pour-combattre-la-precarite-273066/
- https://actu-maroc.com/casablanca-interdit-cafes-ambulants-can-2025/
- https://www.casablancacity.ma/fr/demarche/60/occupation-temporaire-du-domaine-public
- https://lematin.ma/automobile/stellantis-maroc-transforme-le-fiat-tris-en-cafe-mobile-avec-afrikawa/371479
- https://guide-casa.ma/cafe/
- https://mahaly.ma/prix-immobilier-commercial-casablanca/
- https://www.africanews.com/2016/04/28/senegal-touba-coffee-touching-hearts-in-dakar/
