'use strict';
// Runs every tests/*.spec.js and */tests/*.spec.js in sequence (or only the slugs given as arguments).
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const wanted = process.argv.slice(2);
// the shared folder, and the tests folder of a game kept in its own folder
const root = path.join(__dirname, '..');
const dirs = [__dirname].concat(fs.readdirSync(root).filter(d => d !== 'archive' && d !== 'tests').map(d => path.join(root, d, 'tests')))
  .filter(d => fs.existsSync(d));
const specs = dirs.flatMap(d => fs.readdirSync(d).map(f => path.join(d, f)))
  .filter(p => p.endsWith('.spec.js'))
  .filter(p => !wanted.length || wanted.includes(path.basename(p, '.spec.js')))
  .sort((a, b) => path.basename(a).localeCompare(path.basename(b)));
let failed = 0;
for (const spec of specs) {
  console.log('\n=== ' + path.relative(root, spec) + ' ===');
  const r = spawnSync(process.execPath, [spec], { stdio: 'inherit' });
  if (r.status !== 0) failed++;
}
console.log('\n' + (specs.length - failed) + '/' + specs.length + ' suites passed');
process.exit(failed ? 1 : 0);
