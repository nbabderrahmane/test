# Noss-Noss — le parcours réel (commit cb9f3c4)

Plan : `histoires.md` (15 histoires, une nouveauté chacune). Constantes : `systemes.md`.
L'ancien parcours en neuf étapes est abandonné (historique git).

## Durées
- Total des histoires 1 à 8 : **64 min en lecture rapide, 72 en lisant tout** (revue du lot 4a, au commit cb9f3c4).
- C'est une estimation, pas un chronométrage de joueurs.
- Par histoire, lecture rapide : dernières valeurs écrites dans la revue, relevées à des commits différents. Leur somme (63) ne tombe pas juste sur 64.
- Par histoire, tout lu : à mesurer au commit cb9f3c4.

| N° | Histoire | Lecture rapide | Relevé au | Cible du cahier |
|---|---|---|---|---|
| 1 | La rue (étape 1) | 6 min | 1f580d4 | — |
| 2 | Le chariot, la commune (étape 2) | 10 min | 1f580d4 | — |
| 3 | Le local (semaines 1 à 14) | 17 min | 1f580d4 | — |
| 4 | Le Ramadan | 8 min | 1f580d4 | ≥ 10 (au robot) |
| 5 | Travailler à deux | 6 min | 1f580d4 | ≥ 12 (au robot) |
| 6 | La chaîne en face | 7 min | f494e36 | ≥ 10 (abaissée à 7) |
| 7 | Ta part à toi | 4 min | f494e36 | ≥ 10 |
| 8 | Le crédit de la banque | 5 min | cb9f3c4 (codeur) | ≥ 12 |

## Histoire par histoire

### 1. La rue
- Leçon : la caisse, vendre plus cher qu'on achète.
- Coffre ou carriole, une des deux places de Maârif, commande, thermos, remboursement.
- Passage : prêt rendu et 1 000 DH.

### 2. Le chariot, la commune
- Leçon : le risque, la saisie.
- Compte des clients, prix, publicité, places et quartiers, tournées, Hajj Larbi, Si Brahim, semi-pro et gammes.
- Passage : 7 400 DH.

### 3. Le local
- Leçon : les charges fixes, le seuil.
- Trois locaux ; 7 jours, puis des semaines jusqu'à la 14e ; recettes ; loyer et tirelire.
- But : 4 semaines de loyer payées de suite.

### 4. Le Ramadan
- Leçon : la saison, la réserve.
- Annoncé semaines 12 à 14 ; préparation, soirée d'essai, 4 semaines, lendemain de l'Aïd.

### 5. Travailler à deux
- Leçon : le salaire, ce qu'un employé rapporte.
- Imane, Hamza ou Si Driss ; 10 semaines.

### 6. La chaîne en face
- Leçon : la concurrence, tenir une réponse.
- Moon Coffee ; 8 semaines ; but : garder 80 % des clients.

### 7. Ta part à toi
- Leçon : se payer sans vider le café.
- 8 semaines, la première à blanc ; but : 6 semaines payées.

### 8. Le crédit de la banque
- Leçon : l'échéance fixe.
- M. Bennis ; 10 semaines ; petit crédit, gros crédit ou attendre.
- Ouvert : revue, corrections 1 à 6. L'offre décide de tout ; comptes faux après le chapitre et sur « payer en avance ».

### 9 à 15 (pas dans le code)

| N° | Histoire | Leçon | État |
|---|---|---|---|
| 9 | Un deuxième café | un compte par café, le responsable | en codage |
| 10 | Une marque | la fiche recette | cahier écrit |
| 11 | La centrale | l'argent qui dort dans le stock | cahier écrit |
| 12 | La franchise | la redevance, le contrôle | cahier écrit |
| 13 | L'associé | vendre une part | à écrire |
| 14 | Le patron | diriger par trois chiffres | à écrire |
| 15 | La Bourse de Casablanca | prix, actionnaires | à écrire |

## 2 bis. Le crédit des proches
- Ni frais, ni intérêt, ni date.
- Personne en attente : tout, 1 500 DH au plus ; une : la moitié, 750 ; deux : le tiers, 200 ; trois : rien.
- Détail : `systemes.md`, section 10.

## Ordre des travaux (`histoires.md`)
1. Finir 8 et 9 ; textes de 10 à 12 ; cahiers 13 à 15.
2. Découper les sources (`src/`) et les tests par histoire, sans changer le comportement.
3. Coder 10, 11, 12 en trois équipes ; puis 13, 14, 15.
