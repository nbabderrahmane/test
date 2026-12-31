// Serve trois-gorets/ over HTTP first: node art/tools/shoot.js [port]
const { chromium } = require('playwright');
const path = require('path');
const out = path.join(__dirname, '..', '..', 'docs', 'gfx2');
(async () => {
	const port = process.argv[2] || 8765;
	const b = await chromium.launch();
	const p = await b.newPage({ deviceScaleFactor: 2, viewport: { width: 1060, height: 900 } });
	const errors = [];
	p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(m.text()); });
	p.on('pageerror', (e) => errors.push(e.message));
	await p.goto(`http://127.0.0.1:${port}/docs/gfx2/planche.html`);
	await p.waitForFunction('window.planchePrete');
	await p.waitForTimeout(300);
	await p.screenshot({ path: path.join(out, 'planche.png'), fullPage: true });
	const url = await p.evaluate(() => {
		const c = document.createElement('canvas'); c.width = c.height = 960;
		const g = c.getContext('2d'); g.scale(3, 3); window.drawRoom(g, 0); return c.toDataURL();
	});
	require('fs').writeFileSync(path.join(out, 'salle.png'), Buffer.from(url.split(',')[1], 'base64'));
	// fallback check: atlases missing -> v1 drawing, no exception
	const q = await b.newPage();
	const fb = [];
	q.on('pageerror', (e) => fb.push(e.message));
	await q.route('**/media/*.webp', (r) => r.abort());
	await q.goto(`http://127.0.0.1:${port}/docs/gfx2/planche.html`);
	await q.waitForFunction('window.planchePrete');
	console.log('errors:', errors, 'fallback page errors:', fb);
	await b.close();
})();
