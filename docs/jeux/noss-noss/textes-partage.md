# Noss-Noss — textes de partage, défi et lancement (24 décembre 2026)

Relecture des textes du directeur marketing et growth (`marketing-growth.md` §3 et §6). `validation-proprietaire.md` prime. Statut : à valider.

**Lecture des tableaux.** `<br>` = retour à la ligne. « Car. » = nombre de caractères, espaces comprises, sans le lien, avec ces valeurs d'exemple : `{quartier}` Derb Ghallef, `{n}` 46, `{part}` 31, `{part_ami}` 24, `{ecart}` 7, `{rang}` 2e, `{indice}` 112, `{modele}` pâtisserie, `{modele_ami}` snack, `{choix}` changé de coin. Les longueurs changent avec le quartier.

**Variables.** `{part}` et `{part_ami}` : entiers. `{rang}` : « 1er », « 2e »… `{modele…}` : « pur café », « pâtisserie », « snack », « petit-déj et goûter », « tout-en-un » (majuscule en début de ligne). `{prenom}` et `{cafe}` ne sont pas utilisés : le lien ne porte pas le prénom et le nom du café est masqué par défaut.

## 1. Textes de partage

### 1.1 Premier jour

Non proposé si `{n}` vaut 0. Si `{n}` vaut 1 : « 1 café vendu ».

| Clé | Texte | Car. | Où |
|---|---|---|---|
| `partage.jour1.msg.a` | Ça y est, j'ai ouvert mon café à {quartier} !<br>Premier jour dans Noss-Noss : {n} cafés vendus.<br>Toi, tu t'installerais où ?<br>{lien} | 122 | premier bilan, message |
| `partage.jour1.msg.b` | J'ai un café à {quartier}. Enfin, dans un jeu.<br>{n} cafés vendus le premier jour.<br>Viens ouvrir le tien, on compare.<br>{lien} | 115 | premier bilan, message |
| `partage.jour1.statut.a` | Premier jour à {quartier} : {n} cafés vendus. Noss-Noss<br>{lien} | 56 | premier bilan, statut |
| `partage.jour1.statut.b` | Mon café a ouvert à {quartier}, dans Noss-Noss.<br>{lien} | 49 | premier bilan, statut |

### 1.2 Choix du modèle

`{modele_a}` et `{modele_b}` : les deux modèles que le joueur a comparés, dans cet ordre.

| Clé | Texte | Car. | Où |
|---|---|---|---|
| `partage.modele.msg.a` | J'ai un local à {quartier} dans Noss-Noss.<br>{modele_a} ou {modele_b} ?<br>Donne-moi ton avis avant que je signe.<br>{lien} | 105 | signature du bail, message |
| `partage.modele.msg.b` | Grande question dans mon café de {quartier} :<br>{modele_a} ou {modele_b} ?<br>Toi qui as toujours un avis, c'est le moment.<br>{lien} | 115 | signature du bail, message |
| `partage.modele.statut.a` | {modele_a} ou {modele_b} à {quartier} ? Vos avis. Noss-Noss<br>{lien} | 56 | signature du bail, statut |
| `partage.modele.statut.b` | J'hésite pour mon café : {modele_a} ou {modele_b} ?<br>{lien} | 46 | signature du bail, statut |

### 1.3 Fin du défi

| Clé | Texte | Car. | Où |
|---|---|---|---|
| `partage.defi.msg.a` | Défi Noss-Noss à {quartier}, 5 journées.<br>J'ai pris {part} % du marché,<br>face à des concurrents simulés.<br>Choisis ton café, tu verras le mien après.<br>{lien} | 143 | fin du défi, message |
| `partage.defi.msg.b` | Je viens de jouer {quartier} dans Noss-Noss.<br>{part} % du marché contre des concurrents simulés.<br>Mon choix de café ? Secret.<br>Joue, et on compare.<br>{lien} | 142 | fin du défi, message |
| `partage.defi.statut.a` | {part} % à {quartier}, face à des concurrents simulés. Et toi ?<br>{lien} | 61 | fin du défi, statut |
| `partage.defi.statut.b` | {quartier} : {part} % contre des concurrents simulés. Qui tente ?<br>{lien} | 63 | fin du défi, statut |

### 1.4 Le retour

`{choix}` : « changé de coin » ou « fermé quelques jours ». Proposé seulement à qui s'est vraiment arrêté, et seulement si des habitués sont revenus. Jamais au moment d'une saisie.

| Clé | Texte | Car. | Où |
|---|---|---|---|
| `partage.retour.msg.a` | La commune faisait sa tournée dans mon coin.<br>Dans le jeu, j'ai {choix}.<br>Ce matin, mes habitués étaient là.<br>Toi, tu aurais fait quoi ?<br>{lien} | 140 | première journée après une tournée, message |
| `partage.retour.msg.b` | Petite pause pour mon café dans Noss-Noss.<br>Tournée de la commune : j'ai {choix}.<br>Et les habitués sont revenus !<br>Tu aurais fait pareil ?<br>{lien} | 142 | première journée après une tournée, message |
| `partage.retour.statut.a` | Retour au café : les habitués étaient là. Noss-Noss<br>{lien} | 51 | première journée après une tournée, statut |
| `partage.retour.statut.b` | Après la tournée, on repart. Noss-Noss<br>{lien} | 38 | première journée après une tournée, statut |

### 1.5 Bilan de semaine

| Clé | Texte | Car. | Où |
|---|---|---|---|
| `partage.semaine.msg.a` | Ma semaine dans Noss-Noss :<br>{rang} café de {quartier}, {part} % du marché.<br>Les concurrents sont simulés, ma fierté est vraie.<br>Et le tien, il en est où ?<br>{lien} | 146 | bilan de semaine, message |
| `partage.semaine.msg.b` | Bilan de la semaine à {quartier} :<br>{part} % du marché, {rang} café du quartier<br>parmi des concurrents simulés.<br>Tu viens ouvrir le tien ?<br>{lien} | 129 | bilan de semaine, message |
| `partage.semaine.statut.a` | {rang} café de {quartier}, face à des concurrents simulés.<br>{lien} | 56 | bilan de semaine, statut |
| `partage.semaine.statut.b` | Ma semaine : {part} % à {quartier}, concurrents simulés.<br>{lien} | 54 | bilan de semaine, statut |

### 1.6 Revanche

`{part}` : celui qui envoie. `{part_ami}` : celui qui reçoit.

| Clé | Texte | Car. | Où |
|---|---|---|---|
| `partage.revanche.msg.a` | Moi {modele} : {part} %. Toi {modele_ami} : {part_ami} %.<br>Même quartier, mêmes imprévus.<br>Concurrents simulés, mais la revanche est réelle.<br>On la refait ?<br>{lien} | 136 | réponse à un défi, bouton « Répondre », message |
| `partage.revanche.msg.b` | J'ai répondu à ton défi à {quartier}.<br>{modele} {part} %, {modele_ami} {part_ami} %,<br>face à des concurrents simulés.<br>Une autre manche ?<br>{lien} | 119 | réponse à un défi, bouton « Répondre », message |
| `partage.revanche.statut.a` | {modele} {part} %, {modele_ami} {part_ami} % (concurrents simulés).<br>{lien} | 50 | réponse à un défi, bouton « Répondre », statut |
| `partage.revanche.statut.b` | Défi rendu à {quartier}. La revanche est ouverte.<br>{lien} | 51 | réponse à un défi, bouton « Répondre », statut |

### 1.7 Mon quartier, ton quartier

Le texte dit « j'ai joué » : jamais « {quartier} gagne ». Indice réservé au lot 2.

| Clé | Texte | Car. | Où |
|---|---|---|---|
| `partage.quartier.msg.a` | J'ai joué pour {quartier} : {indice} points.<br>100, c'est la référence du quartier.<br>Chez toi, ça donne quoi ?<br>Le thé est pour le plus curieux.<br>{lien} | 137 | fin de défi, bouton « Défendre mon quartier », message |
| `partage.quartier.msg.b` | {quartier} a parlé : {indice} points dans Noss-Noss.<br>(100 = la gestion de référence du quartier.)<br>Ton quartier répond ?<br>Sans rancune, on se dit bonjour après.<br>{lien} | 155 | fin de défi, bouton « Défendre mon quartier », message |
| `partage.quartier.statut.a` | {quartier} : {indice} points. Ton quartier répond ?<br>{lien} | 48 | fin de défi, bouton « Défendre mon quartier », statut |
| `partage.quartier.statut.b` | {indice} points pour {quartier}. Et chez toi ?<br>{lien} | 43 | fin de défi, bouton « Défendre mon quartier », statut |

## 2. Écran du destinataire d'un lien de défi

### Défi simple

| Clé | Texte | Car. | Où |
|---|---|---|---|
| `recu.a.titre` | On te lance un défi | 19 | titre, à l'ouverture du lien |
| `recu.a.phrase` | {part} % à {quartier} contre des concurrents simulés. Tu fais comment ? | 69 | phrase sous le titre, avant les cinq cartes |
| `recu.a.bouton` | Je choisis | 10 | bouton (mène aux cinq cartes, ou valide la carte touchée) |
| `recu.b.titre` | Quel café tu ouvres ? | 21 | titre |
| `recu.b.phrase` | À battre : {part} % à {quartier}, face à des concurrents simulés. | 63 | phrase |
| `recu.b.bouton` | J'ouvre | 7 | bouton |

### Défi de quartier (lot 2)

| Clé | Texte | Car. | Où |
|---|---|---|---|
| `recu.q.a.titre` | Ton quartier répond ? | 21 | titre |
| `recu.q.a.phrase` | {quartier} a fait {indice} points. Choisis le tien et joue. | 56 | phrase |
| `recu.q.a.bouton` | Choisir mon quartier | 20 | bouton |
| `recu.q.b.titre` | Et chez toi, ça donne ? | 23 | titre |
| `recu.q.b.phrase` | Score reçu pour {quartier} : {indice}. Mêmes imprévus pour toi. | 60 | phrase |
| `recu.q.b.bouton` | À mon tour | 10 | bouton |

### Aperçu du lien (le même pour tous les défis)

| Clé | Texte | Car. | Où |
|---|---|---|---|
| `apercu.a` | Noss-Noss, ton café à Casa. Quel café tu ouvrirais ? | 52 | aperçu WhatsApp |
| `apercu.b` | Noss-Noss, ton café à Casa. On compare nos idées ? | 50 | aperçu WhatsApp |

## 3. Lancement et notifications

### Accroches

| Clé | Texte | Car. | Où |
|---|---|---|---|
| `accroche.1.a` | Et si tu ouvrais ton café à Derb Ghallef ? | 42 | tuile super-app |
| `accroche.1.b` | Derb Ghallef, ton café : tu commences quand ? | 45 | tuile super-app |
| `accroche.2.a` | Une machine prêtée, 1 500 DH, ton quartier. | 43 | tuile super-app ; avec la mention ci-dessous |
| `accroche.2.b` | On te prête une machine. Tu en fais quoi ? | 42 | tuile super-app ; avec la mention ci-dessous |
| `accroche.3.a` | Snack ou pâtisserie ? À toi de trancher. | 40 | tuile super-app |
| `accroche.3.b` | Café-snack ou café-pâtisserie, toi ? | 36 | tuile super-app |
| `accroche.4.a` | Du coffre de la voiture au café du coin. | 40 | tuile super-app |
| `accroche.4.b` | Un café noir, une carriole, et c'est parti. | 43 | tuile super-app |
| `accroche.5.a` | Ton café, ton quartier, ta façon. | 33 | tuile super-app |
| `accroche.5.b` | Ouvre le café que tu aurais voulu. | 34 | tuile super-app |
| `accroche.mention` | Jeu gratuit, argent fictif. | 27 | sous les accroches 2 |

### Titres de notification

| Clé | Texte | Car. | Où |
|---|---|---|---|
| `notif.1.a` | Nouveau : {quartier} est ouvert | 33 | à une vague, d'abord à ceux qui l'ont demandé |
| `notif.1.b` | {quartier} arrive dans Noss-Noss | 34 | à une vague, d'abord à ceux qui l'ont demandé |
| `notif.2.a` | Soir de derby : pense au stock | 30 | jour du derby |
| `notif.2.b` | Derby ce soir, ton café est prêt ? | 34 | jour du derby |
| `notif.3.a` | Le défi de la semaine : {quartier} | 36 | une fois par semaine au plus |
| `notif.3.b` | Cette semaine, on joue {quartier} | 35 | une fois par semaine au plus |
| `notif.4.a` | Chaud à Casa : sors les glaçons | 31 | chaleur réelle, lot saisons |
| `notif.4.b` | Grosse chaleur : des boissons fraîches ? | 40 | chaleur réelle, lot saisons |
| `notif.5.a` | Ton café est resté tel quel | 27 | une seule fois, après 7 jours d'absence |
| `notif.5.b` | Ton café t'a gardé la place | 27 | une seule fois, après 7 jours d'absence |

## 4. Verdict de fin de défi

### Gagné, perdu, égalité

| Clé | Texte | Car. | Où |
|---|---|---|---|
| `verdict.gagne.a.titre` | Tu passes devant ! | 18 | titre, fin de défi |
| `verdict.gagne.a.phrase` | Toi {part} %, en face {part_ami} %. Ton choix a payé. | 41 | phrase |
| `verdict.gagne.b.titre` | Belle manche ! | 14 | titre |
| `verdict.gagne.b.phrase` | {ecart} points d'avance avec ton choix : {modele}. | 46 | phrase |
| `verdict.perdu.a.titre` | Pas loin du tout | 16 | titre, seulement si l'écart est de 5 points ou moins |
| `verdict.perdu.a.phrase` | Toi {part} %, en face {part_ami} %. Un autre choix ? | 40 | phrase |
| `verdict.perdu.b.titre` | Manche pour ton ami | 19 | titre, quel que soit l'écart |
| `verdict.perdu.b.phrase` | {ecart} points à reprendre. La revanche est ouverte. | 46 | phrase |
| `verdict.egal.titre` | Match nul ! | 11 | titre |
| `verdict.egal.phrase` | {part} % chacun. Il faut une autre manche. | 38 | phrase |
| `verdict.mention` | Face à des concurrents simulés. | 31 | sous chaque verdict, toujours affiché |
| `verdict.bouton.repondre` | Répondre | 8 | bouton de partage (un seul par écran) |
| `verdict.bouton.ouvrir` | Ouvrir mon café | 15 | bouton vers la partie longue |

## 5. Note au directeur

### Ce qui a changé, et pourquoi
1. **« Concurrents simulés » partout où un rang ou une part apparaît**, y compris fin de défi, revanche et verdict. Vos moments 3 et 5 (message) laissaient lire « du marché » comme un vrai marché.
2. **Modèles en variables** au message 2 : « Snack ou pâtisserie » figé contredisait votre propre règle.
3. **Le retour** dit ce que le joueur a fait (`{choix}`), nomme la commune sans la moquer, et dit « dans le jeu ». « Une semaine » est devenu « quelques jours » : la tournée dure environ 5 journées. « Changé de coin » vaut pour la voiture comme pour la carriole.
4. **Quartiers** : « points » expliqués (100 = référence), ton souriant, aucun gagnant entre quartiers. Le robot de référence n'est pas nommé au joueur : « référence du quartier » suffit.
5. **Destinataire** : « Ton ami » évité là où c'est possible (le lien peut venir d'une amie ou d'un groupe).
6. **Notifications** raccourcies, aucune fondée sur une perte. « Fais ton stock » est devenu « pense au stock ».
7. **Accroches** : « chacun a son avis » retiré (affirmation collective) ; une variante met le café noir, produit de base, en avant.
8. **Verdict perdu** : on donne l'écart et une suite, jamais « perdu » ni « battu ». `verdict.perdu.a` ne s'affiche que si l'écart est de 5 points ou moins ; sinon `perdu.b`.

### À faire valider par le propriétaire (lecteur casablancais)
- **Mots et références** : « Casa » ; « tournée de la commune » ; « habitués » ; « mon coin », « changé de coin » ; « café du coin » ; « coffre de la voiture » ; « carriole » (français retenu, pas « caroussa ») ; « café noir » ; « Noss-Noss ».
- **Lieux** : Derb Ghallef (orthographe et accroche à son nom).
- **Usages** : « Le thé est pour le plus curieux » (`quartier.msg.a`) ; « Sans rancune, on se dit bonjour après » (`quartier.msg.b`) ; « Soir de derby » sans nom de club ; « sors les glaçons ».
- **Duel de quartiers** : sourire ou vexer ? Votre question 5 est toujours ouverte.
- **Prépositions devant les quartiers** : « à {quartier} » et « de {quartier} » ne marchent pas partout (Médina, Oasis, Polo, La Gironde…). Il faut, par quartier, les formes « à » et « de » validées, stockées en table.
- **Singulier** : écrire « 1 point », « 1 café » quand la valeur vaut 1.
- **Accords** : les messages à la première personne évitent les accords de genre ; « resté » et « gardé » portent sur le café.

### Limites
- Longueurs non vérifiées sur un écran de 320 px ni dans l'aperçu WhatsApp réel. Les titres de notification tournent autour de 25 à 40 caractères ; un quartier long peut être coupé.
- « Jeu gratuit » (mention de l'accroche 2) est repris de votre plan ; à confirmer par la super-app.
