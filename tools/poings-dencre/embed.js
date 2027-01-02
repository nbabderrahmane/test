'use strict';
// Copies roster.json into games/poings-dencre/index.html (without the image prompts).
//   node tools/poings-dencre/embed.js          rewrite the block between the ROSTER markers
//   node tools/poings-dencre/embed.js --check  fail if the embedded block is stale
const fs = require('node:fs');
const path = require('node:path');
const FILE = path.join(__dirname, '..', '..', 'games', 'poings-dencre', 'index.html');

function build() {
  const r = JSON.parse(fs.readFileSync(path.join(__dirname, 'roster.json'), 'utf8'));
  delete r._doc;
  for (const x of r.girls.concat(r.fighters)) delete x.art;
  const line = x => JSON.stringify(x);
  return '/*ROSTER*/\nvar ROSTER = {"tiers":[\n' + r.tiers.map(line).join(',\n') + '],\n"girls":[\n' +
    r.girls.map(line).join(',\n') + '],\n"fighters":[\n' + r.fighters.map(line).join(',\n') + ']};\n/*END ROSTER*/';
}
const html = fs.readFileSync(FILE, 'utf8');
const re = /\/\*ROSTER\*\/[\s\S]*?\/\*END ROSTER\*\//;
if (!re.test(html)) throw new Error('ROSTER markers not found');
const next = html.replace(re, () => build());
if (process.argv.includes('--check')) {
  if (next !== html) { console.error('embedded roster differs from roster.json'); process.exit(1); }
} else fs.writeFileSync(FILE, next);
