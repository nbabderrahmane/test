'use strict';
/*
 * Equivalence classes of the puzzle pieces of games/puzzle-animaux.
 * Two pieces of a level are "twins" when their renderings are indistinguishable by eye
 * (less than 3 % of the pixels differ by a visible amount): the game accepts a piece on any slot of its class.
 *   node tools/puzzle-animaux/classes.js        prints the table embedded in the game (levels with twins only)
 * The spec re-computes it and fails when the embedded table is stale.
 */
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const GAME = process.env.PA_FILE || path.join(__dirname, '..', '..', 'games', 'puzzle-animaux', 'index.html');
const MAX_RATIO = 0.03, PIXEL_DELTA = 40;

// Runs inside the page: renders every animal once at 300x300, compares the cells of each level.
function inPage(args) {
  const { maxRatio, delta } = args;
  const levels = window.__game.levels;
  const load = svg => new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => rej(new Error('svg')); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); });
  const cache = {};
  return (async () => {
    const out = {};
    for (const lv of levels) {
      if (!cache[lv.animal]) {
        const a = ART[lv.animal];
        const im = await load(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="300" height="300">${a.bg}${a.an}${a.fg || ''}</svg>`);
        const c = document.createElement('canvas'); c.width = c.height = 300;
        const g = c.getContext('2d'); g.drawImage(im, 0, 0);
        cache[lv.animal] = g.getImageData(0, 0, 300, 300).data;
      }
      const px = cache[lv.animal], w = 300 / lv.cols, h = 300 / lv.rows;
      const cell = i => { const x0 = (i % lv.cols) * w, y0 = Math.floor(i / lv.cols) * h; return { x0, y0 }; };
      const diff = (a, b) => {
        const A = cell(a), B = cell(b); let bad = 0;
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
          const p = ((A.y0 + y) * 300 + A.x0 + x) * 4, q = ((B.y0 + y) * 300 + B.x0 + x) * 4;
          if (Math.max(Math.abs(px[p] - px[q]), Math.abs(px[p + 1] - px[q + 1]), Math.abs(px[p + 2] - px[q + 2])) > delta) bad++;
        }
        return bad / (w * h);
      };
      const par = Array.from({ length: lv.count }, (_, i) => i);
      const find = i => par[i] === i ? i : (par[i] = find(par[i]));
      for (let i = 0; i < lv.count; i++) for (let j = i + 1; j < lv.count; j++) if (diff(i, j) < maxRatio) { const a = find(i), b = find(j); if (a !== b) par[Math.max(a, b)] = Math.min(a, b); }
      const cls = par.map((_, i) => find(i));
      if (cls.some((c, i) => c !== i)) out[lv.n] = cls;
    }
    return out;
  })();
}

async function compute(browser) {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 640 } });
  const page = await ctx.newPage();
  await page.goto(pathToFileURL(GAME).href);
  await page.waitForFunction(() => !!window.__game);
  const r = await page.evaluate(inPage, { maxRatio: MAX_RATIO, delta: PIXEL_DELTA });
  await ctx.close();
  return r;
}
module.exports = { compute };

if (require.main === module) {
  const { chromium } = require('playwright');
  (async () => {
    const b = await chromium.launch();
    const r = await compute(b);
    await b.close();
    process.stdout.write(JSON.stringify(r));
  })();
}
