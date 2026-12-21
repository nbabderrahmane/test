'use strict';
// Screenshots of the screens at 320x640 (look review).   node tools/course-des-pions/shots.js <out-dir>
const path = require('node:path');
const fs = require('node:fs');
const { chromium } = require('playwright');
const { FILE } = require('./load');
const OUT = process.argv[2] || '.';
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 320, height: 640 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { try { if (!sessionStorage.__s) { sessionStorage.__s = 1; localStorage.setItem('mj:course-des-pions:v1', JSON.stringify({ max: 13, stars: [3, 3, 2, 3, 1, 2, 3, 3, 2, 3, 2, 1], best: [20, 19, 22, 14, 13, 15, 22, 24, 21, 26, 20, 22] })); } } catch (e) { /* ignore */ } });
  const page = await ctx.newPage();
  const shot = async name => { await page.waitForTimeout(1000); await page.screenshot({ path: path.join(OUT, 'course-des-pions-' + name + '.png') }); };
  await page.goto('file://' + FILE);
  await page.waitForFunction(() => !!window.__game);
  await shot('accueil');
  await page.click('#bLevels'); await shot('niveaux');
  await page.evaluate(() => { document.getElementById('grid').scrollTop = 700; }); await shot('niveaux-bas');
  await page.click('#bLBack'); await page.click('#bHHelp'); await shot('regles'); await page.click('#bKOk');
  await page.click('#bHot'); await shot('plusieurs'); await page.click('#bHBack');
  await page.click('#bGo');
  await page.evaluate(() => window.__game.instant(true));
  await page.evaluate(() => window.__game.loadLevel(23));
  await page.evaluate(() => window.__game.seed(11));
  for (let i = 0; i < 40; i++) {
    const st = await page.evaluate(() => window.__game.state());
    if (st.over) break;
    if (st.phase === 'roll' && st.human) await page.click('#die');
    else if (st.phase === 'pick') await page.click('.pion.go');
  }
  await page.evaluate(() => window.__game.instant(false));
  await shot('jeu');
  await page.evaluate(() => window.__game.instant(true));
  await page.evaluate(() => window.__game.loadLevel(3)); await page.evaluate(() => window.__game.seed(2));
  for (let i = 0; i < 300; i++) {
    const st = await page.evaluate(() => window.__game.state());
    if (st.over) break;
    if (st.phase === 'roll' && st.human) await page.click('#die');
    else if (st.phase === 'pick') await page.click('.pion.go');
  }
  await page.evaluate(() => window.__game.instant(false));
  await page.waitForSelector('#res', { state: 'visible' });
  await shot('victoire');
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
