'use strict';
// Puts the five ambience loops of tools/audio into the game, as base64 in a plain-text block after the game's
// script: nothing is read or decoded before the player touches the screen.   node noss-noss/tools/embed-audio.js
const fs = require('fs');
const path = require('path');

const NAMES = ['matin', 'medina', 'corniche', 'ramadan', 'affaires'];
const FILE = process.env.GAME_FILE || path.join(__dirname, '..', 'index.html');
const OPEN = '<script type="text/plain" id="sound">\n', CLOSE = '</script>\n';

const block = OPEN + NAMES.map(n => n + ':' + fs.readFileSync(path.join(__dirname, 'audio', n + '.mp3')).toString('base64')).join('\n') + '\n' + CLOSE;
let src = fs.readFileSync(FILE, 'utf8');
const from = src.indexOf(OPEN);
if (from >= 0) src = src.slice(0, from) + block + src.slice(src.indexOf(CLOSE, from) + CLOSE.length);
else src = src.replace('</body>', () => block + '</body>');
fs.writeFileSync(FILE, src);
console.log('embedded', NAMES.join(' '), Math.round(block.length / 1024) + ' KiB, file ' + Math.round(src.length / 1024) + ' KiB');
