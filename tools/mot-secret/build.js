'use strict';
/*
 * Mot Tapi build tool (node tools/mot-secret/build.js).
 *  - reads tools/mot-secret/mots.txt (admitted words) and the 50 answers below;
 *  - strips accents, keeps 4..7 letters a-z, de-duplicates, sorts;
 *  - writes tools/mot-secret/niveaux.json (answers, for the tests and the content doc);
 *  - writes tools/mot-secret/mots-admis.txt (the final admitted list, one per line);
 *  - patches the data block of games/mot-secret/index.html (between the DATA markers).
 * Answers are stored lightly encoded in the game (not shown to the casual reader of the source).
 */
const fs = require('node:fs');
const path = require('node:path');

// The 50 levels. Lengths: 4 (1-5), 5 (6-11), 6 (12-16), 7 (17-20), 5 (21-30), 6 (31-40), 7 (41-50).
const ANSWERS = [
  'chat', 'pain', 'cafe', 'pont', 'clef',
  'table', 'plage', 'fleur', 'carte', 'fruit', 'cycle',
  'chemin', 'pigeon', 'miroir', 'saison', 'bateau',
  'cuisine', 'prairie', 'musique', 'mystere',
  // Levels 21-50: 5 letters (21-30), 6 letters (31-40), 7 letters (41-50), common words first.
  'porte', 'terre', 'chien', 'foret', 'pomme', 'pluie', 'tigre', 'train', 'champ', 'femme',
  'poulet', 'soleil', 'marche', 'bureau', 'cheval', 'balcon', 'savane', 'poumon', 'mouton', 'cerise',
  'chemise', 'courage', 'couleur', 'passage', 'poisson', 'machine', 'monnaie', 'matelas', 'paysage', 'tableau',
];
const MIN_CANDIDATES = 30;   // R9: admitted words with the same length and first letter, per level
const ROOT = path.join(__dirname, '..', '..');
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/œ/g, 'oe').replace(/æ/g, 'ae').toLowerCase();

const raw = fs.readFileSync(path.join(__dirname, 'mots.txt'), 'utf8');
const set = new Set();
let dropped = 0;
raw.split('\n').forEach(l => {
  if (l.startsWith('#')) return;
  l.split(/\s+/).filter(Boolean).forEach(w => {
    const n = norm(w);
    if (/^[a-z]{4,7}$/.test(n)) set.add(n); else dropped++;
  });
});
const blocked = new Set(fs.readFileSync(path.join(__dirname, 'bloques.txt'), 'utf8').split('\n').filter(l => !l.startsWith('#')).join(' ').split(/\s+/).filter(Boolean).map(norm));
blocked.forEach(w => set.delete(w));
ANSWERS.forEach(a => { if (blocked.has(a)) throw new Error('blocked answer ' + a); set.add(a); });   // an answer must always be admitted
const words = [...set].sort();
const byLen = { 4: [], 5: [], 6: [], 7: [] };
words.forEach(w => byLen[w.length].push(w));
const cand = a => words.filter(w => w.length === a.length && w[0] === a[0]).length;
ANSWERS.forEach((a, i) => { if (cand(a) < MIN_CANDIDATES) throw new Error('level ' + (i + 1) + ' ' + a + ': only ' + cand(a) + ' candidates'); });
fs.writeFileSync(path.join(__dirname, 'mots-admis.txt'), words.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'niveaux.json'), JSON.stringify({ answers: ANSWERS }, null, 1) + '\n');

// Content sheet for the human review (docs/contenu/mot-secret.md).
const up = w => w.toUpperCase();
const doc = ['# Mot Tapi (`mot-secret`) - contenu à valider',
  '',
  '**À valider par un humain avant publication.** Généré par `tools/mot-secret/build.js` à partir de `tools/mot-secret/mots.txt` : ne pas éditer à la main.',
  '',
  'Règles : noms communs au singulier et verbes à l\'infinitif, accents ignorés à la saisie (les mots sont écrits ci-dessous sans accent, comme dans le jeu).',
  '',
  'Ce que le script vérifie : longueurs 4 à 7, lettres a-z, pas de doublon, chaque réponse est admise, au moins ' + MIN_CANDIDATES + ' mots admis de même longueur et même première lettre par niveau, et aucun mot de `tools/mot-secret/bloques.txt` (religion, politique et origine, violence, alcool et tabac, armée, police et justice, jeux d\'argent, porc : ' + blocked.size + ' mots écartés ; liste non exhaustive).',
  '',
  'Ce qui n\'est PAS vérifié : l\'orthographe et le caractère « courant » des mots. Ils ont été écrits de mémoire par le modèle, sans dictionnaire (aucun n\'a pu être obtenu). Une relecture humaine de toute la liste est nécessaire, y compris pour les mots sensibles non repérés.',
  '',
  '**Règle de progression.** Niveaux 1 à 20 (inchangés) : 4 lettres (1-5), 5 (6-11), 6 (12-16), 7 (17-20). Niveaux 21 à 50 : 5 lettres (21-30), 6 lettres (31-40), 7 lettres (41-50), mots courants d\'abord (porte, terre, chien...) puis plus longs et moins fréquents (machine, paysage, tableau). Les 30 mots des niveaux 21 à 50 sont **nouveaux et à valider par un humain** (orthographe, mot connu des joueurs francophones d\'Afrique, rien de sensible).',
  '',
  '## Les 50 niveaux (mot à trouver)',
  '',
  '| Niveau | Longueur | Lettre donnée | Mot | Candidats admis | Statut |', '|---|---|---|---|---|---|'];
ANSWERS.forEach((a, i) => doc.push('| ' + (i + 1) + ' | ' + a.length + ' | ' + up(a[0]) + ' | ' + up(a) + ' | ' + cand(a) + ' | ' + (i < 20 ? 'déjà livré' : 'nouveau, à valider par un humain') + ' |'));
doc.push('', '## Mots admis comme essais (' + words.length + ')', '',
  'Un essai doit figurer dans cette liste pour être accepté. Elle est volontairement compacte : un mot courant absent est refusé (« Mot inconnu »). Les formes conjuguées, les pluriels et les adjectifs n\'y sont pas.', '');
[4, 5, 6, 7].forEach(n => doc.push('### ' + n + ' lettres (' + byLen[n].length + ')', '', byLen[n].join(' '), ''));
fs.mkdirSync(path.join(ROOT, 'docs', 'contenu'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'docs', 'contenu', 'mot-secret.md'), doc.join('\n'));

// Light encoding of an answer (reverse + position-dependent shift). Decoded by the game at boot.
const enc = w => w.split('').map((c, i) => String.fromCharCode((c.charCodeAt(0) - 97 + 7 + i * 3) % 26 + 97)).reverse().join('');
const data = '/*DATA:BEGIN (generated by tools/mot-secret/build.js, do not edit by hand)*/\n' +
  'var ANS="' + ANSWERS.map(enc).join(' ') + '";\n' +
  'var DICT={' + [4, 5, 6, 7].map(n => n + ':"' + byLen[n].join('') + '"').join(',') + '};\n' +
  '/*DATA:END*/';
const file = path.join(ROOT, 'games', 'mot-secret', 'index.html');
if (fs.existsSync(file)) {
  let html = fs.readFileSync(file, 'utf8');
  const re = /\/\*DATA:BEGIN[\s\S]*?\/\*DATA:END\*\//;
  if (!re.test(html)) throw new Error('DATA markers not found');
  html = html.replace(re, () => data);
  fs.writeFileSync(file, html);
}
console.log('admitted words: ' + words.length + ' (' + [4, 5, 6, 7].map(n => n + ':' + byLen[n].length).join(' ') + '), dropped (length/charset): ' + dropped);
