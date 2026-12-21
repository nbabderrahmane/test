'use strict';
/*
 * Tests for tools/publish/wrap.js: the Artifact-tool page of a game, with its durable history on a fake in-memory
 * window.claude (db + user capabilities). Plain node + playwright.   node tests/publish-wrap.spec.js
 */
const assert = require('node:assert/strict');
const http = require('node:http');
const { chromium } = require('playwright');
const { wrap } = require('../tools/publish/wrap');
const fs = require('node:fs');
const path = require('node:path');

const SLUG = process.argv[2] || 'puzzle-animaux';
const SRC = fs.readFileSync(path.join(__dirname, '..', 'games', SLUG, 'index.html'), 'utf8');
const results = [];
async function test(name, fn) {
  try { await fn(); results.push(true); console.log('  ok    ' + name); }
  catch (e) { results.push(false); console.log('  FAIL  ' + name + '\n        ' + String(e && e.stack || e).split('\n').join('\n        ')); }
}

(async () => {
  // ---- static shape
  await test('wrap: no doctype/html/head/body/charset/viewport, title and style first, color-scheme, script before the game', async () => {
    for (const dark of [false, true]) {
      const out = wrap(SRC, SLUG, { dark, share: 'https://example.invalid/x' });
      assert.ok(!/<!doctype|<html|<head|<\/head|<body|<\/body|charset|name="viewport"/i.test(out.replace(/<script>[\s\S]*?<\/script>/g, m => m.includes('MJ_CONFIG') ? '' : m)), 'skeleton tags are gone');
      assert.ok(/^<title>[^<]+<\/title>\n<style>/.test(out), 'title then style at the top');
      assert.equal((out.match(/color-scheme:/g) || []).length, 1);
      assert.ok(out.includes(':root{color-scheme:' + (dark ? 'dark' : 'light') + ';'));
      const i = out.indexOf('MJ_CONFIG'), j = out.indexOf("const GAME = 'puzzle-animaux'") >= 0 ? out.indexOf("const GAME = 'puzzle-animaux'") : out.search(/\(function \(\) \{\s*'use strict'/);
      assert.ok(i > 0 && j > i, 'storage script comes before the game script');
      assert.ok(out.includes('"https://example.invalid/x"'));
    }
  });

  // ---- behaviour, with a fake claude
  const browser = await chromium.launch();
  const OUT = wrap(SRC, SLUG, { dark: false });
  const page_html = '<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>' + OUT + '</body></html>';
  const server = http.createServer((q, r) => { r.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); r.end(page_html); });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const ORIGIN = 'http://127.0.0.1:' + server.address().port;
  const problems = [];

  async function open(fake, seed) {
    const context = await browser.newContext({ hasTouch: true, isMobile: true, viewport: { width: 360, height: 640 } });
    await context.addInitScript(([f, seedDb]) => {
      if (!f) return;
      const store = window.__fake = { docs: seedDb || {}, sets: [], paths: [], inflight: 0, maxInflight: 0, calls: [] };
      const docRef = path => {
        if (path.split('/').length % 2) throw new TypeError('collection path used as document: ' + path);
        return {
          get: async () => { store.paths.push(path); const d = store.docs[path]; return { exists: d !== undefined, data: () => d === undefined ? undefined : JSON.parse(JSON.stringify(d)) }; },
          set: async data => { store.inflight++; store.maxInflight = Math.max(store.maxInflight, store.inflight); store.paths.push(path); await new Promise(r => setTimeout(r, 30)); store.docs[path] = JSON.parse(JSON.stringify(data)); store.sets.push([path, data]); store.inflight--; }
        };
      };
      const db = { doc: docRef, collection: cp => { if (cp.split('/').length % 2 === 0) throw new TypeError('document path used as collection: ' + cp); return { doc: id => docRef(cp + '/' + id) }; } };
      const user = { id: async () => f.id === undefined ? 'u_abc' : f.id };
      window.claude = { use: async name => { store.calls.push(name); if (f.hang) return new Promise(() => {}); return name === 'db' ? (f.noDb ? null : db) : name === 'user' ? (f.noUser ? null : user) : null; } };
    }, [fake, seed]);
    const page = await context.newPage();
    page.on('pageerror', e => problems.push('pageerror: ' + e.message));
    page.on('console', m => { if (m.type() === 'error') problems.push('console.error: ' + m.text()); });
    const t0 = Date.now();
    await page.goto(ORIGIN + '/');
    await page.waitForFunction(() => !!window.__game);
    await page.waitForFunction(() => document.getElementById('wait').hidden, null, { timeout: 8000 });
    return { context, page, dt: () => Date.now() - t0 };
  }
  const st = page => page.evaluate(() => window.__game.state());
  const finish = page => page.evaluate(() => window.__game.state().reserve.forEach(i => window.__game.place(i)));
  const DOC = 'data/users/u_abc/save-' + SLUG;

  await test('fake claude: a finished level is written to the private player document, and found again with localStorage empty', async () => {
    const A = await open({});
    await A.page.locator('#bPlay').tap();
    await finish(A.page);
    await A.page.waitForTimeout(1400);
    const f = await A.page.evaluate(() => window.__fake);
    assert.ok(f.sets.length >= 1);
    assert.ok(f.sets.every(([p, d]) => p === DOC && typeof d.json === 'string' && Object.keys(d).join() === 'json'), 'path and shape: ' + JSON.stringify(f.sets.map(x => x[0])));
    assert.equal(f.maxInflight, 1, 'one write at a time');
    const last = f.docs[DOC].json;
    assert.deepEqual(JSON.parse(last).done, [1]);
    assert.ok(new Set(f.sets.map(x => x[1].json)).size === f.sets.length, 'only on change');
    await A.context.close();
    const B = await open({}, { [DOC]: { json: last } });      // new browser, empty localStorage
    assert.deepEqual((await st(B.page)).done, [1]);
    assert.ok(B.dt() < 2500);
    await B.context.close();
  });

  await test('fake claude: db absent, user absent, no identity, a hanging claude.use, or no window.claude at all: the game starts and plays', async () => {
    for (const [name, fake, maxMs] of [['no db', { noDb: true }, 2500], ['no user', { noUser: true }, 2500], ['no id', { id: null }, 2500], ['hang', { hang: true }, 4500], ['no claude', null, 2500]]) {
      const A = await open(fake);
      assert.ok(A.dt() < maxMs, name + ' starts in time: ' + A.dt());
      await A.page.locator('#bPlay').tap();
      await finish(A.page);
      const s = await st(A.page);
      assert.deepEqual([s.complete, s.done], [true, [1]], name);
      if (fake && !fake.hang) assert.equal((await A.page.evaluate(() => window.__fake.sets.length)), 0, name + ': nothing written');
      await A.context.close();
    }
  });

  await test('fake claude: a corrupted document is ignored', async () => {
    for (const d of [{ json: '{nope' }, { json: 12 }, {}, { other: 1 }]) {
      const A = await open({}, { [DOC]: d });
      assert.deepEqual((await st(A.page)).done, []);
      await A.context.close();
    }
  });

  assert.deepEqual(problems, []);
  await browser.close(); server.close();
  const failed = results.filter(r => !r).length;
  console.log(`\n${results.length - failed}/${results.length} tests passed`);
  process.exit(failed ? 1 : 0);
})();
