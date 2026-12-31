# Noss-Noss — fiche du jeu (état au commit cb9f3c4)

Simulation de gestion de café à Casablanca. On reprend un genre, pas un jeu : nom, règles, chiffres et personnages sont à nous. Le dirham est une monnaie de jeu.

## La règle en cinq lignes
1. Ta tante te prête 1 500 DH et Yassine une machine : tu vends du café dans la rue, depuis un coffre de voiture ou une carriole.
2. Le café vend tout seul ; toi tu décides (commande, prix, place, matériel, publicité), puis tu ouvres la journée.
3. Tu rends le prêt, tu réunis 7 400 DH, tu prends un local : le loyer tombe que tu vendes ou non.
4. Au local tu joues par semaine, une histoire à la fois : Ramadan, employé, chaîne en face, ta part, crédit.
5. Pas de fin de partie : on perd, on redescend, on repart.

## Histoires
Découpage : `noss-noss/histoires.md`. Parcours détaillé : `noss-noss/parcours.md`.

| N° | Histoire | Au commit cb9f3c4 |
|---|---|---|
| 1 | La rue | livrée |
| 2 | Le chariot, la commune | livrée |
| 3 | Le local | livrée |
| 4 | Le Ramadan | livrée |
| 5 | Travailler à deux | livrée |
| 6 | La chaîne en face | livrée |
| 7 | Ta part à toi | livrée |
| 8 | Le crédit de la banque | codée ; revue : corrections 1 à 6 à faire (1 à 3 bloquantes) |
| 9 | Un deuxième café | à venir (pas dans le code ; en codage) |
| 10 à 12 | Une marque, La centrale, La franchise | à venir (cahiers écrits) |
| 13 à 15 | L'associé, Le patron, La Bourse de Casablanca | à venir (à écrire) |

L'international est la V2. Après l'histoire 8, le café continue et annonce « Bientôt : un deuxième café ».

## 3 bis. La commune (règle du propriétaire)
- Une tournée dure 5 journées, dans un quartier. Avertissement poli ; au 3e avertissement, saisie.
- Une tournée respectée jusqu'au bout efface les avertissements.
- Agents bienveillants. Pas de pot-de-vin, pas de fuite, pas d'autorisation payante.
- CFC a sa règle : un jour sur trois environ, on te fait partir un moment.
- Au local, plus de commune.

## Intégration
**Messages vers la page hôte** (`window.parent.postMessage`, toujours avec `source:'mini-jeu'`, `game:'noss-noss'`) :

| `event` | Champs | Quand |
|---|---|---|
| `ready` | — | jeu affiché |
| `save` | `data` (sauvegarde sans prénom, genre ni nom du café) | à chaque enregistrement |
| `day_done` | `day`, `stage` | fin d'une journée, d'une soirée ou d'une semaine |
| `stage_up` | `stage` (2 ou 3) | changement d'étape |
| `seizure` | — | saisie par la commune |
| `lot_end` | — | passage à l'étape 3 (le jeu continue ensuite : le nom date du lot 1) |

**Entrée et sauvegarde**
- Clé `mj:noss-noss:v1` (`localStorage`, dans un `try/catch`).
- Si la page hôte fournit `window.MJ_CONFIG.storage` (`load`, `save`) : copie chez l'hôte, au plus une fois par seconde.
- Dans ce cas, le jeu accepte aussi un message `{target:'mini-jeu', game:'noss-noss', event:'restore', data}`.
- La plus récente des parties (compteur `rev`) est reprise.

**Menu « Copier ma partie » / « Coller ma partie »**
- Code texte `NOSS1:…`, à garder ou à porter sur un autre téléphone.
- Le code copié contient toute la partie, prénom et nom du café compris. Il ne part que si le joueur le partage.
- Coller demande confirmation ; un code abîmé est refusé.

**Partage** : `navigator.share`, repli presse-papiers.

## Poids
- 657 959 octets au commit cb9f3c4 (un seul fichier, sans réseau).
- Dérogation du propriétaire : jusqu'à 1 Mo (AGENTS.md, règle 2). Le test limite à 800 Kio (819 200 octets).

## Recette
- `npm test` : 333/333 au commit cb9f3c4 (message du commit).
- Durée : 64 min en lecture rapide, 72 en lisant tout (estimation de la revue du lot 4a).
- Essai avec des débutants sur téléphone : à mesurer.

## Décisions du propriétaire
- **Prêt de famille** : ni frais, ni intérêt, ni date.
- **Rien sans annonce** : rien n'arrive sans avoir été dit avant.
- **« Responsable », pas « gérant »** : « gérant » est réservé au gérant légal.
- **« Sarout (pas-de-porte) »** : la traduction toujours entre parenthèses.
  - Ces deux mots concernent l'histoire 9 : absents du jeu au commit cb9f3c4.
- Poids jusqu'à 1 Mo ; monnaie : dirham ; langue : français.
- Commune montrée telle qu'elle est, sans moquerie ni corruption.
- Café noir : produit de base, 7 à 10 DH ; noss-noss en second. Nom confirmé : « Noss-Noss ».
- Découpage en histoires indépendantes, une équipe par histoire (`noss-noss/histoires.md`).
- Détail : `noss-noss/validation-proprietaire.md` (prime sur les annexes), `noss-noss/lot-3.md`.

## Annexes
| Fichier | Contenu |
|---|---|
| `noss-noss/histoires.md` | les 15 histoires |
| `noss-noss/systemes.md` | les systèmes codés et leurs constantes |
| `noss-noss/parcours.md`, `parcours-10h.md` | parcours réel, durées, reste à faire |
| `noss-noss/lot-1.md`, `lot-1-ter.md`, `lot-2.md`, `lot-3.md` | cahiers des lots |
| `noss-noss/docs/qa/NOSS-NOSS-LOT-2-REVUE.md` | revues et décisions |
| `noss-noss/histoire.md`, `scenarios.md`, `carte-et-interface.md`, `strategie.md`, `casablanca.md` | conception d'origine ; en partie non construite |
