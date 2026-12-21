#!/usr/bin/env node
'use strict';
/*
 * Wrap one mini-game as a page for the Artifact tool, with a durable history on the claude.ai `db` capability.
 *
 *   node tools/publish/wrap.js <slug> <out.html> [--light|--dark] [--share <url>]
 *
 * - strips doctype / html / head / body and the charset + viewport metas (the Artifact tool adds its own skeleton),
 *   keeps <title> and <style> at the top;
 * - adds `color-scheme: light|dark` to the first `:root{`;
 * - injects, BEFORE the game script, a script that defines window.MJ_CONFIG.storage ({ load, save }) on the
 *   `db` + `user` capabilities (see artifact-capabilities: claude.d.ts, db.d.ts, user.d.ts):
 *     the viewer's private document  data/users/<id>/save-<slug>  with one field, `json`
 *     (a collection path needs an odd number of segments, so `data/users/<id>/saves/<slug>` would throw; this one is
 *     collection `data/users/<id>` + document `save-<slug>`, 4 segments);
 *     load() resolves the saved string, or null when db / user / identity is absent or after 2.5 s;
 *     save() writes with set(), one write at a time, only when the string changed.
 *   Nothing here breaks when window.claude does not exist: the game then keeps using localStorage only.
 * - --share <url> is exposed as window.MJ_CONFIG.shareUrl (the public link of the published page) for the game to use.
 *
 * Publish the result with capabilities {"db":{},"user":{}} (printed on stdout).
 */
const fs = require('node:fs');
const path = require('node:path');

function storageScript(slug, share) {
  return `<script>
/* mini-jeu durable history: private document on the claude.ai db capability (absent => localStorage only) */
(function () {
  var SLUG = ${JSON.stringify(slug)}, WAIT = 2500;
  var cfg = window.MJ_CONFIG = window.MJ_CONFIG || {};
${share ? `  cfg.shareUrl = cfg.shareBaseUrl = ${JSON.stringify(share)};\n` : ''}  var ready = (async function () {
    try {
      var c = window.claude;
      if (!c || typeof c.use !== 'function') return null;
      var r = await Promise.all([c.use('db'), c.use('user')]);
      var db = r[0], user = r[1];
      if (!db || !user) return null;
      var id = await user.id();
      if (!id) return null;
      return db.collection('data/users/' + id).doc('save-' + SLUG);
    } catch (e) { return null; }
  })();
  var written = null, pending = null, busy = false;
  function pump() {
    if (busy || pending === null || pending === written) return;
    busy = true;
    var json = pending;
    ready.then(function (ref) {
      if (!ref) return;
      return ref.set({ json: json }).then(function () { written = json; });
    }).catch(function () { /* refused (view-only, offline...): localStorage still has it */ }).then(function () {
      busy = false;
      if (pending !== null && pending !== written && written !== null) pump();
    });
  }
  cfg.storage = {
    load: function () {
      var timeout = new Promise(function (res) { setTimeout(function () { res(null); }, WAIT); });
      var read = ready.then(function (ref) {
        if (!ref) return null;
        return ref.get().then(function (snap) {
          var d = snap && snap.exists === true ? snap.data() : null;
          if (d && typeof d.json === 'string') { written = d.json; return d.json; }
          return null;
        });
      }).catch(function () { return null; });
      return Promise.race([read, timeout]);
    },
    save: function (json) { if (typeof json !== 'string') return; pending = json; pump(); }
  };
})();
</script>
`;
}

function wrap(html, slug, opts) {
  opts = opts || {};
  const scheme = opts.dark ? 'dark' : 'light';
  const title = (html.match(/<title>[\s\S]*?<\/title>/i) || ['<title>' + slug + '</title>'])[0];
  const styles = (html.match(/<style[\s\S]*?<\/style>/gi) || []).map(s => s.replace(/:root\s*\{/, m => m + 'color-scheme:' + scheme + ';'));
  // the body, without its own tag; the head keeps nothing else
  let body = (html.match(/<body[^>]*>([\s\S]*)<\/body>/i) || [null, ''])[1];
  if (!body) throw new Error('no <body> found in ' + slug);
  const k = body.search(/<script[\s>]/i);
  if (k < 0) throw new Error('no game <script> found in ' + slug);
  body = body.slice(0, k) + storageScript(slug, opts.share) + body.slice(k);
  // a body/html attribute that mattered (class, style) is not carried: games style body from their own CSS
  return title + '\n' + styles.join('\n') + '\n' + body.trim() + '\n';
}

module.exports = { wrap, storageScript };

if (require.main === module) {
  const a = process.argv.slice(2);
  const pos = [], opts = {};
  for (let i = 0; i < a.length; i++) {
    if (a[i] === '--light') opts.dark = false;
    else if (a[i] === '--dark') opts.dark = true;
    else if (a[i] === '--share') opts.share = a[++i];
    else pos.push(a[i]);
  }
  if (pos.length !== 2 || !/^[a-z0-9][a-z0-9-]*$/.test(pos[0]) || (a.includes('--share') && !opts.share)) {
    console.error('usage: node tools/publish/wrap.js <slug> <out.html> [--light|--dark] [--share <url>]');
    process.exit(2);
  }
  const src = path.join(__dirname, '..', '..', 'games', pos[0], 'index.html');
  if (!fs.existsSync(src)) { console.error('no such game: ' + src); process.exit(2); }
  fs.mkdirSync(path.dirname(path.resolve(pos[1])), { recursive: true });
  fs.writeFileSync(pos[1], wrap(fs.readFileSync(src, 'utf8'), pos[0], opts));
  console.log('wrote ' + pos[1] + ' (' + fs.statSync(pos[1]).size + ' bytes). Publish with capabilities {"db":{},"user":{}}');
}
