// Captures of docs/gfx3. Serve trois-gorets/ over HTTP first: node art/tools/shoot.js [port]
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const out = path.join(__dirname, '..', '..', 'docs', 'gfx3');
(async () => {
	const base = `http://127.0.0.1:${process.argv[2] || 8765}/docs/gfx3/`;
	const b = await chromium.launch();
	const errors = [];
	const open = async (file, opt) => {
		const p = await b.newPage(opt);
		p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(m.text()); });
		p.on('pageerror', (e) => errors.push(e.message));
		p.on('requestfailed', (r) => errors.push('failed ' + r.url()));
		await p.goto(base + file);
		await p.waitForFunction('window.planchePrete');
		await p.evaluate(() => document.fonts.ready);
		await p.waitForTimeout(500);
		return p;
	};
	const p = await open('planche.html', { viewport: { width: 1120, height: 900 } });
	await p.screenshot({ path: path.join(out, 'planche.png'), fullPage: true });
	for (const [fn, file] of [['room', 'salle.png'], ['arena', 'arene.png'], ['cabaret', 'cabaret.png']]) {
		const url = await p.evaluate((fn) => {
			const c = document.createElement('canvas'); c.width = 900; c.height = 1050;
			const g = c.getContext('2d'); g.scale(2.5, 2.5); Scenes[fn](g, 0); return c.toDataURL();
		}, fn);
		fs.writeFileSync(path.join(out, file), Buffer.from(url.split(',')[1], 'base64'));
	}
	if (fs.existsSync(path.join(out, 'ui.html'))) {
		const u = await open('ui.html', { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
		await u.screenshot({ path: path.join(out, 'ui.png') });
	}
	const d = await open('dialogue.html', { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
	await d.screenshot({ path: path.join(out, 'dialogue.png') });
	console.log('errors:', errors);
	await b.close();
})();
