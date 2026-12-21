# Qui va où (les-familles) — fiche, mise à jour

Complète la fiche de `docs/jeux/VAGUES-1-2.md` (non modifiée ; R1 à R21 restent valables).

- **50 niveaux** (les 20 premiers inchangés). Une sauvegarde existante garde toute sa progression ; le niveau 21 s'ouvre après le 20. Contenu : `docs/contenu/les-familles.md` (à valider par un humain avant publication).
- **Look** : direction A « Soleil » de `docs/design/DESIGN-SYSTEM.md` (jetons §4.1 repris tels quels, accent du jeu `#7A5C00`), entête noire avec filet d'accent, cartes blanches à contour 2 px et ombre franche, boutons icône + mot, police système, animations transform/opacity seulement, `prefers-reduced-motion` respecté. Les familles restent distinguées par une forme (✚ ♥ ✦ ▲) en plus de la couleur.
- **Historique durable (R22)** : `localStorage` (clé `mj:les-familles:v1`) toujours ; si `window.MJ_CONFIG.storage = { load(): Promise<string|null>, save(json) }` existe, attente de `load()` 3 s au plus (écran d'attente discret), puis la sauvegarde la plus avancée gagne (compteur `rev`, puis progression). Écriture vers l'hôte au plus une fois par seconde, plus à `pagehide` / `visibilitychange`. Chaque écriture émet aussi `postMessage({source:'mini-jeu', game:'les-familles', event:'save', data})` ; pendant l'attente (et à l'accueil) le jeu accepte `{target:'mini-jeu', game:'les-familles', event:'restore', data}`, validé comme une sauvegarde normale. Une erreur de l'hôte ne casse jamais le jeu.
- Défi : bouton « Abandonner le défi » avec confirmation dans la page.
- Tests : `node tests/les-familles.spec.js`. Outils : `tools/les-familles/` (`verify.js` prouve une seule découpe par grille, `build.js` intègre les grilles).
