/* Les Trois Gorets - code-drawn pop/punk graphics library. Canvas 2D only, single global: GFX.
 * Everything is pre-rendered once by GFX.init(dpr), then blitted with drawImage. */
var GFX = (function () {
	'use strict';
	var K = '#111111', CR = '#FFF6E0', PK = '#FF2E88', YE = '#FFE600', CY = '#00D4FF',
			AG = '#7CFF00', RD = '#E8112D', SKIN = '#FFC09A', WH = '#FFFFFF';
	var PI = Math.PI, TAU = PI * 2;
	var S = 2, LW = 1, cache = {}, FONT = 'Impact,"Arial Black",sans-serif';

	// ---------- drawing primitives ----------
	function cv(w, h) {
		var c = document.createElement('canvas');
		c.width = Math.ceil(w * S); c.height = Math.ceil(h * S);
		var g = c.getContext('2d');
		g.scale(S, S); g.lineJoin = 'round'; g.lineCap = 'round';
		return { c: c, g: g, w: c.width / S, h: c.height / S };
	}
	function path(g,pts, open) {
		g.beginPath(); g.moveTo(pts[0], pts[1]);
		for (var i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]);
		if (!open) g.closePath();
	}
	function ink(g,fill, lw) {
		if (fill) { g.fillStyle = fill; g.fill(); }
		if (lw !== 0) { g.lineWidth = (lw || 2) * LW; g.strokeStyle = K; g.stroke(); }
	}
	function poly(g,pts, fill, lw) { path(g,pts); ink(g,fill, lw); }
	function line(g,pts, col, w) { path(g,pts, true); g.lineWidth = w * LW; g.strokeStyle = col; g.stroke(); }
	// outlined thick stroke (limbs, pipes, sticks)
	function tube(g,pts, col, w) { line(g,pts, K, w + 3.2); line(g,pts, col, w); }
	function circ(g,x, y, r, fill, lw) { g.beginPath(); g.arc(x, y, r, 0, TAU); ink(g,fill, lw); }
	function oval(g,x, y, rx, ry, fill, lw, rot) { g.beginPath(); g.ellipse(x, y, rx, ry, rot || 0,0, TAU); ink(g,fill, lw); }
	function rect(g,x, y, w, h, fill, lw) { g.beginPath(); g.rect(x, y, w, h); ink(g,fill, lw); }
	function box(g,x, y, w, h, col) { g.fillStyle = col; g.fillRect(x, y, w, h); }
	// Ben-Day dots inside a box; size(u,v) gives the radius from normalised position
	function dots(g,x, y, w, h, col, step, size) {
		g.fillStyle = col; g.beginPath();
		for (var j = 0, yy = step / 2; yy < h; yy += step, j++)
			for (var xx = (j % 2 ? step : step / 2); xx < w; xx += step) {
				var r = typeof size === 'number' ? size : size(xx / w, yy / h);
				if (r > 0.25) { g.moveTo(x + xx + r, y + yy); g.arc(x + xx, y + yy, r, 0, TAU); }
			}
		g.fill();
	}
	// shade the current path with dots
	function shade(g,x, y, w, h) { g.save(); g.clip(); dots(g,x, y, w, h, 'rgba(17,17,17,.28)', 3,0.65); g.restore(); }
	function text(g,str, x, y, size, fill, lw, rot) {
		g.save(); g.translate(x, y); g.rotate(rot || 0);
		g.font = 'italic bold ' + size + 'px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle';
		if (lw !== 0) { g.lineWidth = lw || 3; g.strokeStyle = K; g.strokeText(str, 0,0); }
		g.fillStyle = fill; g.fillText(str, 0,0); g.restore();
	}
	function star(g,x, y, n, r1, r2, fill, lw, a0) {
		var p = [];
		for (var i = 0; i < n * 2; i++) {
			var a = (a0 || 0) + i * PI / n, r = i % 2 ? r2 : r1 * (i % 4 ? 0.85 : 1);
			p.push(x + Math.cos(a) * r, y + Math.sin(a) * r);
		}
		poly(g,p, fill, lw);
	}
	// cream "sticker" border around a rendered frame (one shared scratch canvas, drawn behind)
	var scratch;
	function sticker(f) {
		var w = f.c.width, h = f.c.height, d = Math.max(1, Math.round(S * 0.8));
		if (!scratch) scratch = document.createElement('canvas');
		scratch.width = w; scratch.height = h;
		var t = scratch.getContext('2d');
		t.drawImage(f.c, 0,0); t.globalCompositeOperation = 'source-in'; t.fillStyle = CR; t.fillRect(0,0, w, h);
		var g = f.g;
		g.save(); g.setTransform(1,0,0,1,0,0); g.globalCompositeOperation = 'destination-over';
		for (var i = 0; i < 4; i++) g.drawImage(scratch, i % 2 ? d : -d, i < 2 ? d : -d);
		g.restore();
		return f;
	}

	// ---------- puppet rig ----------
	// two-bone inverse kinematics: returns [root, joint, end]
	function ik(ax, ay, bx, by, l1, l2, dir) {
		var dx = bx - ax, dy = by - ay, d = Math.sqrt(dx * dx + dy * dy) || 0.01;
		var m = Math.min(d, l1 + l2 - 0.01), a = Math.atan2(dy, dx);
		var c = (l1 * l1 + m * m - l2 * l2) / (2 * l1 * m);
		var b = a + dir * Math.acos(Math.max(-1, Math.min(1, c)));
		return [ax, ay, ax + Math.cos(b) * l1, ay + Math.sin(b) * l1, ax + Math.cos(a) * m, ay + Math.sin(a) * m];
	}
	function shoe(g,x, y, col, air) {
		poly(g,[x - 3.5, y - 5, x + 2, y - 5, x + 7, y - 3, x + 7, y, x - 3.5, y], col, 1.8);
		if (!air) line(g,[x - 3, y - 1.2, x + 6, y - 1.2], CR, 1);
	}
	// pose: p hip, s shoulders, h head, ff/fb feet, af/ab hands (f = front, b = back), facing right
	function puppet(g,L, P) {
		var p = P.p, s = P.s, w = L.hipW, W = L.shW;
		function arm(hand, sx, dirn, back) {
			var a = ik(s[0] + sx, s[1] + 2, hand[0], hand[1], L.arm, L.arm, dirn);
			tube(g,a, back ? L.skinB : SKIN, L.armW);
			if (L.sleeve) tube(g,[a[0], a[1], a[0] + (a[2] - a[0]) / 2, a[1] + (a[3] - a[1]) / 2], back ? L.sleeveB : L.sleeve, L.armW + 1);
			if (L.band) line(g,[a[2] * 0.3 + a[4] * 0.7, a[3] * 0.3 + a[5] * 0.7, a[2] * 0.15 + a[4] * 0.85, a[3] * 0.15 + a[5] * 0.85], K, L.armW + 0.5);
			return a;
		}
		function hand(a) { circ(g,a[4], a[5], L.armW * 0.62,SKIN, 1.6); }
		function leg(foot, sx, back) {
			var l = ik(p[0] + sx, p[1], foot[0], foot[1] - 3,L.leg, L.leg, -1);
			tube(g,l, back ? L.pantsB : L.pants, L.legW);
			if (L.stripe && !back) line(g,l, L.stripe, 1.2);
			if (L.rip && !back) line(g,[l[2] - 2, l[3], l[2] + 2, l[3] - 1], SKIN, 2);
			shoe(g,l[4], l[5] + 3, back ? L.shoeB : L.shoe, foot[1] < -2);
		}
		function backArm() {
			var ab = arm(P.ab, -W * (L.ax || 0.55), P.eb || 1, true);
			if (L.prop) L.prop(g,P, ab, true);
			hand(ab);
		}
		if (!P.over) backArm();
		leg(P.fb, -w * 0.45, true);
		leg(P.ff, w * 0.45, false);
		// torso
		var tp = [s[0] - W, s[1], s[0] + W, s[1], p[0] + w + 1, p[1] + 2, p[0] - w - 1, p[1] + 2];
		poly(g,tp, L.top);
		path(g,[s[0] - W, s[1], s[0] - W * 0.3, s[1], p[0] - w * 0.3, p[1] + 2, p[0] - w - 1, p[1] + 2]);
		shade(g,s[0] - W - 6, s[1] - 2, W * 2 + 8, p[1] - s[1] + 8);
		path(g,tp); ink(g,null);
		if (L.deco) L.deco(g,p, s);
		line(g,[p[0] - w - 1, p[1] + 1, p[0] + w + 1, p[1] + 1], K, 2.6);
		box(g,p[0] + 1, p[1] - 0.3,3,2.6,L.buckle || YE);
		g.save(); g.translate(P.h[0], P.h[1]); g.rotate(P.tilt || 0); L.head(g,P.face || ''); g.restore();
		if (L.mid) L.mid(g,P);
		if (P.over) backArm();
		var af = arm(P.af, W * (L.ax || 0.55), P.ef || 1, false);
		if (L.prop) L.prop(g,P, af, false);
		hand(af);
	}

	function eyes(g,f, x, y) {
		if (f === 'x') {
			[x, x + 6].forEach(function (e) { line(g,[e - 2, y - 2, e + 2, y + 2], K, 1.6); line(g,[e + 2, y - 2, e - 2, y + 2], K, 1.6); });
			return;
		}
		if (f === 'shut') { line(g,[x - 2, y, x + 2, y + 1], K, 1.6); line(g,[x + 4, y + 1, x + 8, y], K, 1.6); return; }
		var big = f === 'o' ? 0.7 : 0;
		oval(g,x, y, 2.6 + big, 3 + big, WH, 1.2); oval(g,x + 6, y, 2.4 + big, 3 + big, WH, 1.2);
		circ(g,x + 1, y + 0.4,1.3,K, 0); circ(g,x + 6.8, y + 0.4,1.3,K, 0);
	}
	function mouth(g,f, x, y) {
		if (f === 'o' || f === 'x') oval(g,x, y + 0.5,2.4,2.8, '#7a0b22', 1.4);
		else if (f === 'grit' || f === 'shut') { rect(g,x - 3.5, y - 1.5,7.5,3.5,WH, 1.3); line(g,[x - 3, y + 0.3, x + 3.5, y + 0.3], K, 0.8); }
		else if (f === 'sing') oval(g,x, y + 0.5,3.6,3.2, '#7a0b22', 1.5);
		else { g.beginPath(); g.moveTo(x - 4, y - 1); g.quadraticCurveTo(x, y + 3.5, x + 4, y - 2); g.lineWidth = 1.7; g.strokeStyle = K; g.stroke(); }
	}
	var HEADS = {
		buche: function (g,f) {
			circ(g,-8,-7,4.5, '#C2410C', 1.8);
			line(g,[-12,-12,-4,-3], K, 3); line(g,[-12,-12,-4,-3], CR, 1.2);
			circ(g,0,0,10,SKIN);
			poly(g,[-10.5,3,-11,-5,-6,-11,2,-12,8,-9,11,-3,6,-5.5,3,-3.5,0,-6,-4,-4,-5,3], '#C2410C', 1.8);
			poly(g,[-10,-7,9.5,-8,10.3,-4.5,-10.5,-3.5], RD, 1.5);
			tube(g,[-10,-5,-14,-2], RD, 1.6);
			eyes(g,f, 0.5,0);
			if (!f || f === 'grit') { line(g,[-2.5,-4.6,2.5,-3], K, 1.8); line(g,[5,-3,9,-4.6], K, 1.8); }
			box(g,-2.5,3.5,1.3,1.3, '#C2410C'); box(g,0,4.2,1.3,1.3, '#C2410C');
			mouth(g,f, 4,6);
			circ(g,-5.5,3,1.7,SKIN, 1.2); circ(g,-5.5,5.5,1.2,YE, 0.8);
		},
		paille: function (g,f) {
			poly(g,[-9,-4,-13,-15,-7,-12,-7,-21,-2,-14,1,-23,4,-14,10,-20,8,-11,14,-12,8,-5], PK);
			line(g,[-6,-10,-7,-17], CR, 1); line(g,[1,-11,1,-18], CR, 1);
			oval(g,0,0,8.5,10,SKIN);
			path(g,[-8,-5,-3,-9,6,-8,7,-6,-4,-6,-7,2]); ink(g,'#a8587a', 0);
			eyes(g,f, 0,-1);
			if (!f) { line(g,[-2,-5,2.5,-5.5], K, 1.5); line(g,[4.5,-6,8,-4.5], K, 1.5); line(g,[-2.5,-2.2,2.5,-1.8], K, 1.6); line(g,[3.7,-1.8,8.3,-2.2], K, 1.6); }
			mouth(g,f, 3.5,5.5);
			circ(g,-5,2,1.6,SKIN, 1.2); circ(g,-5,5,1.8, null, 1.4);
		},
		brique: function (g,f) {
			poly(g,[-10,-9,-7,-12,8,-12,11,-8,11,5,8,10,-6,10,-10,4], SKIN);
			poly(g,[-10.5,-7,-10.5,-13,-6,-14,10,-14,11.5,-9,-5,-8,-7,-1], '#4a2a1a', 1.8);
			poly(g,[-6,3,-2,5,11,4,9,10.5,-4,10.5], '#6b4530', 1.4);
			if (f === 'x') eyes(g,f, 0,-2);
			else {
				poly(g,[-4,-5.5,12.5,-5.5,12,-1,8,0.5,6,-2.5,3.5,0.5,-2,0], K, 1);
				line(g,[-8,-4,-3,-4.5], K, 1.6); line(g,[-1.5,-4,0.5,-2], CY, 1.2); line(g,[7.5,-4,9.5,-2], CY, 1.2);
			}
			if (f) mouth(g,f, 4,6); else line(g,[1,6.5,8,6], K, 1.8);
			circ(g,-7,1,2,SKIN, 1.2);
		}
	};

	// ---------- characters ----------
	function stick(g,x, y, a) {
		var c = Math.cos(a), s = Math.sin(a);
		tube(g,[x - c * 4, y - s * 4, x + c * 12, y + s * 12], '#F2C27B', 1.8);
		circ(g,x + c * 13, y + s * 13,1.8,CR, 1.2);
	}
	function bass(g,x, y, a) {
		g.save(); g.translate(x, y); g.rotate(a);
		tube(g,[0,0,20,0], '#7a4a22', 3);
		poly(g,[19,-3,26,-4,27,2,20,3], K, 1.5);
		poly(g,[-14,-8,-6,-5,1,-8,3,-3,-1,0,3,6,-5,8,-13,7,-17,0], RD);
		line(g,[-10,-1,22,-1], CR, 0.8); circ(g,-9,3,1.5,YE, 1);
		g.restore();
	}
	function mic(g,x, y) {
		tube(g,[x, y + 3, x + 2, y - 3], '#888888', 2.4); circ(g,x + 3, y - 5,3.6, '#c9c9d6', 1.6);
		line(g,[x + 1, y - 6, x + 5, y - 4], K, 0.8);
	}
	var LOOKS = {
		buche: {
			hipW: 5.5, shW: 7.5, arm: 9.5, armW: 3.8, leg: 10.5, legW: 5.6, skinB: '#d8906a',
			pants: '#2c3a8c', pantsB: '#1e2760', rip: 1, shoe: RD, shoeB: '#8d0b1c', top: YE, head: HEADS.buche, band: 1,
			deco: function (g,p, s) {
				var x = (p[0] + s[0]) / 2 + 1, y = (p[1] + s[1]) / 2;
				line(g,[x - 4, y - 4, x + 4, y + 3], K, 1.8); line(g,[x + 4, y - 4, x - 4, y + 3], K, 1.8);
			},
			prop: function (g,P, a, back) { var st = P.st || [-1.1,-0.5]; if (st !== 'none') stick(g,a[4], a[5], st[back ? 0 : 1]); }
		},
		paille: {
			hipW: 4, shW: 6.5, arm: 10, armW: 3.8, leg: 13, legW: 4.6, skinB: '#d8906a',
			pants: '#d6145f', pantsB: '#8d0b40', stripe: K, shoe: '#3a2350', shoeB: K, top: '#3a2350',
			sleeve: '#3a2350', sleeveB: '#24153a', head: HEADS.paille, buckle: CR,
			deco: function (g,p, s) {
				poly(g,[s[0] - 2, s[1] + 1, s[0] + 4, s[1] + 1, p[0] + 2, p[1] - 2], SKIN, 1.2);
				line(g,[s[0] - 2, s[1] + 3, s[0] + 1, s[1] + 8, s[0] + 4, s[1] + 2], YE, 1);
				circ(g,s[0] - 4, s[1] + 6,1,CR, 0); circ(g,s[0] - 4, s[1] + 10,1,CR, 0);
			},
			prop: function (g,P, a, back) { if (!back) mic(g,a[4], a[5]); }
		},
		brique: {
			hipW: 9, shW: 13, arm: 10, armW: 7, leg: 9.5, legW: 8, skinB: '#d8906a',
			pants: '#4b4b63', pantsB: '#2e2e40', shoe: '#222222', shoeB: K, top: CY,
			ax: 0.88, head: HEADS.brique, buckle: CR,
			deco: function (g,p, s) {
				var y = (p[1] + s[1]) / 2;
				star(g,s[0] + 1, y - 1,5,5.5,2.4,CR, 1.2,-PI / 2);
			},
			mid: function (g,P) { if (P.bass) bass(g,P.bass[0], P.bass[1], P.bass[2]); },
			prop: null
		}
	};

	// Buche base pose; other poses override keys
	function mix(a, b) { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = b[k]; return o; }
	var B = { p: [0,-20], s: [0,-34], h: [1,-47], fb: [-6,0], ff: [6,0], ab: [-10,-20], af: [10,-21], eb: 1, ef: -1, st: [2.2,0.5] };
	function b(o) { return mix(B, o); }
	var POSES = {
		buche: {
			idle: [b({}), b({ s: [0,-33], h: [1,-46], ab: [-10,-19], af: [10,-20], st: [2.3,0.3] })],
			walk: [
				b({ p: [0,-19], fb: [-9,0], ff: [9,0], ab: [6,-21], af: [-4,-20], s: [1,-33], h: [2,-46], st: [0.8,2.2] }),
				b({ p: [0,-21], fb: [-2,-5], ff: [1,0], ab: [-6,-19], af: [8,-20], s: [1,-35], h: [2,-48] }),
				b({ p: [0,-19], fb: [9,0], ff: [-9,0], ab: [-12,-23], af: [13,-24], s: [1,-33], h: [2,-46], st: [2.6,0] }),
				b({ p: [0,-21], fb: [1,0], ff: [-2,-5], ab: [-6,-19], af: [8,-20], s: [1,-35], h: [2,-48] })],
			run: [
				b({ p: [-1,-19], s: [4,-32], h: [7,-44], fb: [-13,-6], ff: [11,0], ab: [13,-28], af: [-8,-27], ef: 1, st: [-0.6,3.4], face: 'grit' }),
				b({ p: [0,-22], s: [5,-35], h: [8,-47], fb: [-10,-10], ff: [1,-1], ab: [6,-23], af: [1,-23], ef: 1, st: [-0.4,2.8] }),
				b({ p: [-1,-19], s: [4,-32], h: [7,-44], fb: [11,0], ff: [-13,-6], ab: [-9,-27], af: [15,-28], st: [3.4,-0.6], face: 'grit' }),
				b({ p: [0,-22], s: [5,-35], h: [8,-47], fb: [1,-1], ff: [-10,-10], ab: [1,-23], af: [8,-23], st: [2.8,-0.2] })],
			jump: [
				b({ p: [-2,-13], s: [2,-26], h: [4,-39], fb: [-9,0], ff: [6,0], ab: [-14,-18], af: [-10,-16], eb: -1, ef: 1, st: [2.8,2.6], face: 'grit' }),
				b({ p: [0,-28], s: [2,-41], h: [4,-54], fb: [-15,-15], ff: [14,-19], ab: [-12,-48], af: [15,-47], eb: 1, ef: -1, st: [-2.4,-0.7], face: 'o' }),
				b({ p: [0,-15], s: [3,-28], h: [5,-41], fb: [-7,0], ff: [10,0], ab: [-13,-24], af: [15,-24], st: [3,0.2], face: 'grit' })],
			hang: [b({ p: [0,-34], s: [0,-48], h: [2,-54], fb: [-4,-14], ff: [3,-11], ab: [-13,-65], af: [14,-65], eb: -1, ef: 1, st: 'none', face: 'grit', over: 1 })],
			climb: [
				b({ p: [-1,-38], s: [0,-51], h: [2,-62], fb: [-6,-19], ff: [6,-28], ab: [-10,-64], af: [12,-64], eb: -1, ef: 1, st: 'none', face: 'grit' }),
				b({ p: [-3,-42], s: [2,-54], h: [5,-65], fb: [-7,-24], ff: [12,-44], ab: [-8,-45], af: [13,-45], eb: -1, ef: -1, st: 'none', face: 'shut' }),
				b({ p: [-2,-44], s: [2,-57], h: [4,-70], fb: [-7,-31], ff: [8,-33], ab: [-10,-42], af: [13,-45], st: 'none' })],
			crouch: [b({ p: [-3,-10], s: [1,-23], h: [4,-35], fb: [-8,0], ff: [8,0], ab: [-9,-12], af: [13,-16], st: [2.7,0.2] })],
			fall: [
				b({ p: [0,-23], s: [-1,-37], h: [0,-50], fb: [-10,-9], ff: [9,-5], ab: [-15,-48], af: [13,-52], eb: -1, ef: 1, st: [-2.6,-0.9], face: 'o', tilt: -0.1 }),
				b({ p: [0,-23], s: [-1,-37], h: [0,-50], fb: [-8,-4], ff: [11,-10], ab: [-13,-52], af: [16,-46], eb: -1, ef: 1, st: [-2,-0.3], face: 'o', tilt: 0.1 })],
			hit: [b({ p: [1,-19], s: [-5,-32], h: [-9,-43], fb: [-6,0], ff: [11,-4], ab: [-18,-36], af: [6,-40], st: [-2.6,-1.3], face: 'x', tilt: -0.3, fx: 'hit' })],
			strike: [
				b({ p: [-1,-19], s: [-3,-33], h: [-2,-46], fb: [-9,0], ff: [7,0], ab: [8,-28], af: [-13,-45], ef: 1, st: [-0.3,-2.5], face: 'grit' }),
				b({ p: [0,-19], s: [2,-33], h: [4,-46], fb: [-9,0], ff: [9,0], ab: [-8,-24], af: [10,-50], ef: -1, st: [2.8,-1], face: 'grit' }),
				b({ p: [2,-17], s: [7,-30], h: [9,-43], fb: [-10,0], ff: [13,0], ab: [-9,-28], af: [23,-29], ef: 1, st: [3.3,0.15], face: 'o', fx: 'swoosh' })],
			parry: [b({ p: [-2,-17], s: [-2,-31], h: [-3,-44], fb: [-10,0], ff: [7,0], ab: [8,-27], af: [11,-30], eb: 1, ef: 1, st: [-1,-2.15], face: 'grit', fx: 'parry' })],
			dead: [b({ fb: [-4,0], ff: [7,-3], ab: [-12,-28], af: [8,-18], st: 'none', face: 'x', rot: -PI / 2, at: [27,-13] })]
		},
		paille: (function () {
			var I = { p: [-1,-25], s: [0,-40], h: [1,-50], fb: [-5,0], ff: [6,0], ab: [-8,-26], af: [9,-34], eb: 1, ef: 1 };
			function q(o) { return mix(I, o); }
			return {
				idle: [q({}), q({ p: [0,-25], s: [1,-39], h: [2,-49], ab: [-7,-25], af: [10,-33] })],
				cheer: [
					q({ af: [13,-57], ab: [-13,-55], eb: -1, ef: 1, face: 'sing' }),
					q({ p: [0,-28], s: [0,-43], h: [1,-53], fb: [-8,-5], ff: [8,-4], af: [15,-52], ab: [-12,-58], eb: -1, ef: 1, face: 'shut' })],
				skill: [
					q({ s: [-3,-39], h: [-3,-49], p: [0,-23], fb: [-10,0], ff: [9,0], af: [8,-43], ab: [-16,-42], eb: -1, face: 'sing', tilt: -0.2, fx: 'sing1' }),
					q({ s: [3,-38], h: [5,-47], p: [-1,-21], fb: [-10,0], ff: [10,0], af: [13,-37], ab: [-14,-30], face: 'sing', tilt: 0.1, fx: 'sing2' })]
			};
		})(),
		brique: (function () {
			var I = { p: [0,-18], s: [0,-34], h: [1,-43], fb: [-8,0], ff: [8,0], ab: [-19,-16], af: [20,-16], eb: 1, ef: -1, bass: null };
			function q(o) { return mix(I, o); }
			return {
				idle: [q({}), q({ s: [0,-33], h: [1,-42], ab: [-19,-15], af: [20,-15] })],
				cheer: [
					q({ af: [20,-44], ab: [-18,-25], ef: 1 }),
					q({ s: [0,-35], h: [1,-45], af: [19,-52], ab: [-18,-26], ef: 1, face: 'o' })],
				skill: [
					q({ s: [-3,-33], h: [-3,-43], af: [-8,-48], ab: [-12,-44], ef: 1, eb: 1, bass: [-13,-48,-2.6], face: 'grit' }),
					q({ p: [2,-16], s: [5,-31], h: [6,-41], fb: [-10,0], ff: [13,0], af: [17,-23], ab: [11,-24], ef: 1, bass: [20,-22,0.35], face: 'o', fx: 'slam' })]
			};
		})()
	};

	function drawChar(who, P) {
		var w = who === 'brique' ? 96 : 80, f = cv(w, 104), g = f.g;
		f.ax = w / 2; f.ay = 90;
		g.translate(f.ax, f.ay);
		g.save();
		if (P.at) g.translate(P.at[0], P.at[1]);
		if (P.rot) g.rotate(P.rot);
		puppet(g,LOOKS[who], P);
		g.restore();
		if (P.fx === 'hit') { star(g,6,-52,5,7,3,YE, 1.6); star(g,-20,-55,4,4,1.8,CR, 1.2); }
		if (P.fx === 'swoosh') {
			g.beginPath(); g.arc(8,-32,29,-1.45,-0.15); g.arc(8,-32,21,-0.15,-1.45, true); ink(g,CR, 1.5);
			star(g,34,-28,5,6,2.5,YE, 1.3);
		}
		if (P.fx === 'parry') { line(g,[18,-52,22,-40,21,-26], CY, 2.5); line(g,[22,-55,27,-40,26,-23], CR, 1.6); }
		if (P.fx === 'sing1' || P.fx === 'sing2') {
			for (var i = 0; i < 3; i++) { g.beginPath(); g.arc(9,-46,10 + i * 6 + (P.fx === 'sing2' ? 3 : 0), -0.7,0.7); g.lineWidth = 4; g.strokeStyle = K; g.stroke(); g.lineWidth = 2; g.strokeStyle = i % 2 ? CR : PK; g.stroke(); }
			text(g,'\u266A', -18,-62,14,YE, 2.5);
		}
		if (P.fx === 'slam') { star(g,30,-7,7,11,5,YE, 1.6); line(g,[-12,0,36,0], CY, 2); }
		return sticker(f);
	}

	// ---------- boss: the bailiff (~56x72) ----------
	var SUIT = '#5a5f86', SUITB = '#3b3f5e', HSKIN = '#9ccf8a', HSKINB = '#6f9f63';
	function stamp(g,x, y, a) {
		g.save(); g.translate(x, y); g.rotate(a);
		circ(g,0,-5,6, '#b86b2b', 2); tube(g,[0,-2,0,9], '#b86b2b', 5);
		poly(g,[-9,9,9,9,11,14,-11,14], K);
		rect(g,-18,14,36,12,RD, 2.4);
		line(g,[-5,17,5,23], CR, 2.6); line(g,[5,17,-5,23], CR, 2.6); // mirror-safe mark
		box(g,-14,17,3,6,CR); box(g,11,17,3,6,CR);
		box(g,-17,26.5,34,2.5, '#7a0b1c');
		g.restore();
	}
	function bossHead(g,f) {
		poly(g,[-11,-8,-18,-17,-6,-13], CR); poly(g,[8,-12,17,-17,13,-6], CR);
		poly(g,[-13,-6,-9,-13,8,-13,14,-6,16,8,10,15,-7,15,-13,6], HSKIN);
		poly(g,[-13,-4,-11,-12,-3,-15,9,-14,13,-8,2,-10,-3,-7,-9,-8], K, 1.5);
		line(g,[-7,-12,5,-12], '#7777aa', 1);
		if (f === 'x') { eyes(g,'x', 1,-2); }
		else {
			rect(g,-2,-5.5,7,6,YE, 1.5); rect(g,7.5,-5.5,7,6,YE, 1.5); line(g,[5,-3,7.5,-3], K, 1.2);
			circ(g,2.5,-2.5,1.2,K, 0); circ(g,12,-2.5,1.2,K, 0);
			line(g,[-3,-8.5,4,-6], K, 2.2); line(g,[8,-6,15,-8.5], K, 2.2);
		}
		var open = f === 'o' || f === 'x';
		poly(g,[-2,5,15,4,12, open ? 14 : 11,1, open ? 14 : 11], '#4a0714', 1.6);
		poly(g,[-1,5,2,8,4,5,8,8,10,5,13,7,14,4.5], WH, 1);
		poly(g,[1, open ? 13 : 11,3,8,5, open ? 13 : 11], WH, 1); poly(g,[9, open ? 13 : 11,11,8,12, open ? 13 : 11], WH, 1);
		circ(g,-9,0,3,HSKIN, 1.5);
	}
	function boss(P) {
		var f = cv(128,128), g = f.g;
		f.ax = 60; f.ay = 114; g.translate(f.ax, f.ay);
		var p = P.p || [-2,-27], s = P.s || [0,-52], h = P.h || [3,-62];
		function leg(ft, sx, col) {
			var l = ik(p[0] + sx, p[1], ft[0], ft[1] - 4,13,13,-1);
			tube(g,l, col, 10);
			poly(g,[l[4] - 6, l[5] - 2, l[4] + 4, l[5] - 3, l[4] + 13, l[5] + 1, l[4] + 13, l[5] + 4, l[4] - 6, l[5] + 4], K);
			line(g,[l[4] + 2, l[5], l[4] + 8, l[5] + 1], CR, 1.2);
		}
		function arm(hx, hy, sx, col, sk, dir) {
			var a = ik(s[0] + sx, s[1] + 5, hx, hy, 17,17, dir);
			tube(g,a, col, 9);
			tube(g,[a[2] * 0.2 + a[4] * 0.8, a[3] * 0.2 + a[5] * 0.8, a[2] * 0.15 + a[4] * 0.85, a[3] * 0.15 + a[5] * 0.85], CR, 9);
			circ(g,a[4], a[5], 5.5, sk, 2);
		}
		if (P.dead) {
			oval(g,-4,-10,33,11,SUIT);
			tube(g,[-32,-8,-48,-4], SUITB, 9); poly(g,[-50,-10,-44,-10,-44,0,-54,0], K);
			g.save(); g.translate(25,-15); g.rotate(1.35); bossHead(g,'x'); g.restore();
			poly(g,[6,-16,17,-11,24,-2,14,-2], RD, 1.6);
			stamp(g,-8,-44,-0.45);
			for (var i = 0; i < 3; i++) { g.save(); g.translate(-40 + i * 36,-45 + (i % 2) * 14); g.rotate(i - 1); rect(g,-6,-8,12,16,CR, 1.5); line(g,[-3,-3,3,-3], K, 1); line(g,[-3,1,3,1], K, 1); g.restore(); }
			return sticker(f);
		}
		var st = P.st, ab = P.ab || [-20,-26], af = P.af || [23,-30];
		if (st && st[3]) stamp(g,st[0], st[1], st[2]);
		arm(ab[0], ab[1], -13,SUITB, HSKINB, 1);
		leg(P.fb || [-11,0], -6,SUITB);
		leg(P.ff || [10,0], 7,SUIT);
		var tp = [s[0] - 19, s[1], s[0] - 8, s[1] - 7, s[0] + 9, s[1] - 7, s[0] + 19, s[1] + 2, p[0] + 11, p[1] + 3, p[0] - 11, p[1] + 3];
		poly(g,tp, SUIT, 2.4);
		path(g,[s[0] - 19, s[1], s[0] - 8, s[1] - 7, p[0] - 2, p[1] + 3, p[0] - 11, p[1] + 3]); shade(g,s[0] - 22, s[1] - 8,30,40);
		for (var k = 8; k <= 16; k += 4) line(g,[s[0] + k - 1, s[1], p[0] + k * 0.6, p[1]], '#8a90bb', 0.8);
		poly(g,[s[0] - 5, s[1] - 6, s[0] + 11, s[1] - 6, s[0] + 4, s[1] + 12], CR, 1.6);
		poly(g,[s[0] + 2, s[1] - 1, s[0] + 6, s[1] - 1, s[0] + 8, s[1] + 14, s[0] + 4, s[1] + 19, s[0] + 1, s[1] + 14], RD, 1.5);
		circ(g,s[0] - 9, s[1] + 7,4,YE, 1.5); circ(g,s[0] - 9, s[1] + 7,1.5,K, 0);
		g.save(); g.translate(h[0], h[1]); g.rotate(P.tilt || 0); bossHead(g,P.face); g.restore();
		if (st && !st[3]) stamp(g,st[0], st[1], st[2]);
		arm(af[0], af[1], 13,SUIT, HSKIN, P.ef || -1);
		if (P.fx === 'slam') {
			star(g,42,-5,9,22,11,YE, 2); stamp(g,st[0], st[1], st[2]);
			circ(g,af[0], af[1], 5.5,HSKIN, 2);
			line(g,[14,-62,30,-50], CR, 2); line(g,[20,-72,38,-55], CR, 2);
		}
		if (P.fx === 'stun') [[-14,-84],[4,-91],[21,-82]].forEach(function (q, i) { star(g,q[0], q[1], 5,7,3, i === P.n ? CR : YE, 1.5, i + P.n); });
		if (P.fx === 'hit') { star(g,14,-52,8,15,7,CR, 2); star(g,14,-52,8,8,4,RD, 0); }
		return sticker(f);
	}
	var BOSS = {
		idle: [{ st: [23,-30,0] }, { s: [0,-50], h: [3,-60], af: [23,-28], st: [23,-28,0], face: 'o' }],
		walk: [
			{ ff: [14,0], fb: [-14,0], st: [23,-31,0.05], ab: [-14,-26] },
			{ p: [-2,-29], s: [0,-54], h: [3,-64], ff: [2,0], fb: [-3,-7], af: [23,-33], st: [23,-33,0] },
			{ ff: [-12,0], fb: [12,0], st: [23,-31,-0.05], ab: [-24,-28] },
			{ p: [-2,-29], s: [0,-54], h: [3,-64], ff: [-3,-7], fb: [2,0], af: [23,-33], st: [23,-33,0] }],
		windup: [
			{ s: [-3,-52], h: [-2,-62], af: [-6,-74], ab: [-15,-70], ef: 1, st: [-13,-77,2.5,1], face: 'o' },
			{ s: [-6,-53], h: [-6,-62], p: [-3,-26], af: [-10,-80], ab: [-19,-76], ef: 1, st: [-17,-84,2.9,1], face: 'o', fb: [-14,0], ff: [12,-5] }],
		slam: [
			{ s: [9,-49], h: [12,-58], p: [1,-25], af: [32,-52], ab: [20,-54], st: [34,-54,-1.5], face: 'o', ff: [17,0], fb: [-13,0] },
			{ s: [10,-42], h: [13,-50], p: [0,-21], af: [38,-30], ab: [24,-36], st: [40,-30,-0.15], face: 'grit', ff: [18,0], fb: [-15,0], fx: 'slam' }],
		stunned: [
			{ s: [-2,-46], h: [-1,-55], p: [-2,-24], af: [19,-15], ab: [-21,-16], st: [30,-28,0.1], face: 'x', tilt: -0.3, fx: 'stun', n: 0 },
			{ s: [2,-46], h: [6,-55], p: [-2,-24], af: [21,-15], ab: [-19,-16], st: [32,-28,-0.05], face: 'x', tilt: 0.3, fx: 'stun', n: 1 }],
		hit: [{ s: [-9,-49], h: [-11,-58], af: [12,-58], ab: [-34,-52], st: [22,-30,0.3], face: 'x', tilt: -0.35, ff: [15,-6], fx: 'hit' }],
		dead: [{ dead: 1 }]
	};

	function rat(n) {
		var f = cv(44,28), g = f.g, d = n === 2;
		f.ax = 22; f.ay = 24; g.translate(22,24);
		if (d) { g.translate(0,-12); g.scale(1,-1); g.translate(0,12); }
		g.beginPath(); g.moveTo(-9,-6); g.bezierCurveTo(-18,-2,-15,-18,-20, n ? -10 : -13);
		g.lineWidth = 4; g.strokeStyle = K; g.stroke(); g.lineWidth = 1.8; g.strokeStyle = PK; g.stroke();
		[-7,-2,4,8].forEach(function (x, i) { var o = (i + n) % 2 ? 2 : -2; tube(g,[x, -5, x + o, -1], PK, 1.6); });
		oval(g,-1,-8,10,6.5, '#8d86a8');
		poly(g,[4,-13,11,-13,18,-7,10,-3,4,-5], '#8d86a8');
		circ(g,5,-15,3.6,PK, 1.8); circ(g,18,-7,1.6,PK, 1);
		if (d) { line(g,[9,-12,13,-8], K, 1.3); line(g,[13,-12,9,-8], K, 1.3); }
		else { circ(g,11,-10,2.2,YE, 1.2); circ(g,11.6,-10,0.9,K, 0); }
		line(g,[-5,-14,-3,-11], K, 1); line(g,[-1,-15,1,-12], K, 1);
		return sticker(f);
	}

	// ---------- tiles (cell 40x80, floor slab = bottom 12px, margin 12 around) ----------
	var SLAB = '#E9C98F';
	function slab(g,v, col) {
		rect(g,0,68,40,12,col || SLAB, 0);
		box(g,0,68,40,3,CR); box(g,0,75,40,5, '#a9764a');
		dots(g,0,71,40,9, 'rgba(17,17,17,.28)', 3.5,0.8);
		line(g,[0,68,40,68], K, 2); line(g,[0,79.5,40,79.5], K, 1.6);
		var x = [[20],[12,30],[27]][v % 3];
		x.forEach(function (q) { line(g,[q, 69, q - 2,79], K, 1.4); });
	}
	function hazard(g,x, y, w, h) {
		g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); box(g,x, y, w, h, YE);
		for (var i = -h; i < w; i += 7) poly(g,[x + i, y + h, x + i + h, y, x + i + h + 3.5, y, x + i + 3.5, y + h], K, 0);
		g.restore();
	}
	function crate(g) { rect(g,6,54,28,14, '#b86b2b'); line(g,[6,54,34,68], K, 1.5); }
	var TILES = {
		floor: [3, function (g,v) { slab(g,v); }],
		wall: [3, function (g,v) {
			box(g,0,0,40,80, '#2a1030');
			for (var r = 0; r < 8; r++) for (var x = (r % 2 ? -10 : 0); x < 40; x += 20) {
				var x0 = Math.max(0, x) + 1, x1 = Math.min(40, x + 20) - 1;
				box(g,x0, r * 10 + 1, x1 - x0,8, (r * 3 + (x > 5 ? 1 : 0) + v) % 4 ? '#c2456b' : '#a8305c');
				box(g,x0, r * 10 + 1, x1 - x0,1.5, '#ee7f9c');
			}
			dots(g,0,0,40,80, 'rgba(17,17,17,.3)', 4, function (u) { return u * 1.3; });
			if (v === 1) text(g,'NO!', 20,36,13,YE, 3,-0.3);
			if (v === 2) { line(g,[12,20,19,31,15,40,24,52], K, 1.8); }
			line(g,[0,1,40,1], K, 2); line(g,[0,79,40,79], K, 2);
		}],
		pillar: [1, function (g) {
			rect(g,11,6,18,62, '#8fa0c8'); box(g,13,7,4,60, '#c6d2f0');
			g.beginPath(); g.rect(21,7,7,60); shade(g,21,7,7,60);
			rect(g,7,0,26,8, '#c6d2f0'); rect(g,7,62,26,7, '#c6d2f0');
			line(g,[14,24,20,31,17,38], K, 1.3);
			slab(g,0);
		}],
		ledge: [2, function (g,v) { // v0: open side on the right, v1: on the left
			if (v) { g.translate(40,0); g.scale(-1,1); }
			slab(g,0);
			poly(g,[28,66,43,66,43,73,39,78,39,73,28,73], YE);
			line(g,[31,69.5,40,69.5], WH, 1.4);
		}],
		spikes: [2, function (g,v) {
			slab(g,0);
			hazard(g,1,72,38,6);
			[7,17,27].forEach(function (x) {
				if (v) {
					poly(g,[x - 4,68, x + 1,46, x + 6,68], '#dfe6f5', 1.8); line(g,[x + 1,51, x + 2.5,66], '#8a96b8', 1.6);
					poly(g,[x - 0.3,52, x + 1,46, x + 2.3,52], RD, 0);
				} else { oval(g,x + 1,69.5,4.5,1.8,K, 0); line(g,[x, 68.5, x + 2,68.5], '#dfe6f5', 1.4); }
			});
			rect(g,33.5,70,5,8,K, 0); text(g,'!', 36,74,8, v ? RD : CR, 0);
		}],
		loose: [3, function (g,v) {
			if (v === 2) {
				box(g,0,68,40,12,K);
				poly(g,[0,68,7,68,4,72,6,80,0,80], SLAB); poly(g,[40,68,32,68,35,73,33,80,40,80], SLAB);
				poly(g,[10,76,17,73,19,80,11,80], '#a9764a', 1.4); poly(g,[23,79,27,74,31,77,29,80], '#a9764a', 1.4);
				line(g,[14,56,14,66], CR, 1.4); line(g,[26,52,26,63], CR, 1.4);
				return;
			}
			rect(g,2, v ? 69 : 68,36,11, '#d9a05b'); box(g,3, v ? 70 : 69,34,2.5,CR);
			dots(g,3,73,34,6, 'rgba(17,17,17,.3)', 3.5,0.8);
			circ(g,6,74,1.3,K, 0); circ(g,34,74,1.3,K, 0);
			if (v) { line(g,[14,69,19,74,15,79], K, 2); line(g,[19,74,27,72,31,79], K, 1.7); line(g,[27,72,29,69], K, 1.3); star(g,20,62,3,3,1.3,CR, 1,-PI / 2); }
			else line(g,[17,69,20,73], K, 1.2);
		}],
		plate: [2, function (g,v) {
			slab(g,0);
			if (v) { rect(g,6,67,28,3, '#7a0b1c', 1.6); line(g,[3,63,8,66], K, 1.6); line(g,[37,63,32,66], K, 1.6); }
			else { rect(g,6,63,28,6,RD, 2); box(g,8,64,24,1.5, '#ff8a98'); }
			text(g,v ? '\u25BC' : '\u25B2', 20,74.5,8,K, 0);
		}],
		gate: [4, function (g,v) {
			var bottom = 68 - [0,16,34,52][v];
			rect(g,1,0,6,68, '#565a78'); rect(g,33,0,6,68, '#565a78');
			g.save(); g.beginPath(); g.rect(7,4,26,66); g.clip();
			[11,17,23,29].forEach(function (x) { tube(g,[x, -2, x, bottom - 6], '#b9c2da', 2.6); poly(g,[x - 2.5, bottom - 6, x, bottom, x + 2.5, bottom - 6], '#b9c2da', 1.5); });
			for (var y = bottom - 14; y > -8; y -= 18) tube(g,[7, y, 33, y], '#8a93b4', 2.6);
			g.restore();
			rect(g,0,0,40,8, '#565a78');
			if (v === 3) text(g,'\u25B2', 20,4.5,8,AG, 0); else hazard(g,9,2,22,4);
		}],
		lever: [2, function (g,v) {
			rect(g,11,58,18,10, '#565a78'); circ(g,14.5,63,1.2,CR, 0); circ(g,25.5,63,1.2,CR, 0);
			var x = v ? 33 : 7;
			tube(g,[20,59, x, 40], '#b9c2da', 3); circ(g,x, 39,5, v ? CY : RD, 2);
			text(g,v ? 'I' : 'O', x, 39.5,7,K, 0);
		}],
		'door-rebus': [2, function (g,v) {
			rect(g,1,4,38,64, '#565a78'); rect(g,6,9,28,59,K, 0);
			if (!v) {
				rect(g,6,9,28,59, '#7b3fbf'); line(g,[20,10,20,67], K, 1.5);
				rect(g,10,17,20,24,CR, 1.8); text(g,'?', 20,30,22,PK, 3,-0.1);
				circ(g,29,50,2.5,YE, 1.4); text(g,'R\u00C9BUS', 20,60,8,YE, 2.5);
			} else {
				poly(g,[6,9,14,14,14,63,6,68], '#7b3fbf'); dots(g,15,10,18,56, '#3a2350', 4,1.2);
				line(g,[19,37,23,43,31,28], K, 6); line(g,[19,37,23,43,31,28], CR, 3);
			}
			rect(g,0,2,40,6, '#8a93b4');
		}],
		exit: [1, function (g) {
			rect(g,3,14,34,54, '#565a78'); rect(g,7,18,26,50, '#14324a');
			dots(g,7,18,26,50,CY, 4, function (u, w) { return 1.5 * (1 - w); });
			line(g,[7,68,16,56,33,56], CY, 1);
			poly(g,[11,38,21,38,21,32,31,42,21,52,21,46,11,46], CR);
			rect(g,-1,1,42,13,K); text(g,'SORTIE', 20,8,11,CY, 0);
		}],
		torch: [2, function (g,v) {
			rect(g,8,14,24,34, '#1c1030', 2);
			var bolt = [23,17,13,33,19,33,15,45,28,27,21,27,26,17];
			if (!v) { dots(g,1,7,38,48, 'rgba(255,230,0,.8)', 5, function (u, w) { return 1.6 - Math.hypot(u - 0.5, w - 0.5) * 3; }); rect(g,8,14,24,34, '#1c1030', 2); }
			poly(g,bolt, v ? '#6b5a2a' : YE, 2);
			if (!v) line(g,[21,21,17,30], WH, 1.6);
			line(g,[20,48,20,56,30,62], K, 1.6);
		}],
		chest: [2, function (g,v) {
			if (v) {
				poly(g,[6,54,8,40,32,40,34,54], '#8d0b40');
				star(g,20,49,9,17,8,YE, 1.6);
				rect(g,6,53,28,15, '#b86b2b'); line(g,[6,57,34,57], K, 1.3);
			} else {
				g.beginPath(); g.moveTo(6,56); g.quadraticCurveTo(20,40,34,56); g.closePath(); ink(g,'#d9822f');
				crate(g); rect(g,6,54,28,14, '#b86b2b'); line(g,[6,56,34,56], K, 2);
			}
			rect(g,9, v ? 53 : 49,4, v ? 15 : 19,YE, 1.4); rect(g,27, v ? 53 : 49,4, v ? 15 : 19,YE, 1.4);
			rect(g,17,55,7,8,YE, 1.5); circ(g,20.5,58,1.3,K, 0);
		}],
		potion: [1, function (g) { // can of lukewarm beer, with a heart
			rect(g,12,46,16,21,CY); oval(g,20,46,8,2.6, '#d5dbea', 1.8); oval(g,20,66,8,2.2, '#d5dbea', 1.6);
			box(g,14,50,2.5,14,CR); rect(g,13,52,14,10,CR, 1);
			g.beginPath(); g.moveTo(20,61); g.bezierCurveTo(12,55,16,50,20,55); g.bezierCurveTo(24,50,28,55,20,61); ink(g,RD, 1.2);
			line(g,[18,45.5,23,45.5], K, 1.5);
			g.beginPath(); g.moveTo(17,42); g.quadraticCurveTo(13,37,18,34); g.moveTo(24,42); g.quadraticCurveTo(20,37,25,34); g.lineWidth = 3.4; g.strokeStyle = K; g.stroke(); g.lineWidth = 1.6; g.strokeStyle = CR; g.stroke();
		}],
		key: [1, function (g) {
			circ(g,13,52,9,YE, 2.2); circ(g,13,52,3.5,K, 0);
			poly(g,[21,49.5,36,49.5,36,62,32,62,32,55,29,55,29,59,25.5,59,25.5,55,21,55], YE, 2);
			star(g,31,40,4,6,1.8,CR, 1.2);
		}],
		poster: [3, function (g,v) {
			g.translate(20,32); g.rotate([-0.08,0.07,-0.04][v]);
			rect(g,-16,-24,32,46, [PK, YE, CY][v]);
			if (v === 0) {
				circ(g,0,-1,10,K, 0); circ(g,-3.5,-3,2.2,PK, 0); circ(g,3.5,-3,2.2,PK, 0); box(g,-5,3,10,2,PK);
				text(g,'GORETS', 0,-16,10,CR, 2.5); text(g,'EN LIVE', 0,15,8,K, 0);
			} else if (v === 1) {
				star(g,0,-2,10,13,6,RD, 1.5); text(g,'BRUIT', 0,-16,11,K, 0); text(g,'5\u20AC', 0,-2,10,CR, 2); text(g,'SAMEDI', 0,15,8,K, 0);
			} else {
				poly(g,[-9,9,-9,-6,-4,-2,0,-10,4,-2,9,-6,9,9], K, 0);
				text(g,'LARD', 0,-16,11,K, 0); text(g,'FURIEUX', 0,16,7.5,K, 0);
			}
			[-15,15].forEach(function (x) { g.save(); g.translate(x, -23); g.rotate(x > 0 ? 0.7 : -0.7); box(g,-5,-2.5,10,5, 'rgba(255,246,224,.85)'); g.restore(); });
		}],
		pipe: [2, function (g,v) {
			if (v) { tube(g,[20,-1,20,81], '#e2793c', 9); line(g,[17.5,0,17.5,80], '#ffc08a', 2); rect(g,12,26,16,6, '#8a93b4'); }
			else { tube(g,[-1,16,41,16], '#e2793c', 9); line(g,[0,13.5,40,13.5], '#ffc08a', 2); rect(g,15,8,6,16, '#8a93b4'); }
		}],
		bin: [1, function (g) {
			poly(g,[7,42,33,42,31,68,9,68], '#3fa34d');
			line(g,[14,46,15,64], K, 1.6); line(g,[20,46,20,64], K, 1.6); line(g,[26,46,25,64], K, 1.6);
			poly(g,[4,37,36,34,37,40,5,43], '#6fd06a'); rect(g,16,32,8,4, '#6fd06a', 1.6);
			line(g,[28,34,33,25], K, 3); line(g,[28,34,33,25], CR, 1.2);
		}]
	};

	// ---------- portraits (96x96) ----------
	function bg(g,c1, c2) {
		box(g,0,0,96,96, c1);
		dots(g,0,0,96,96, c2,7, function (u, v) { return (u * 0.4 + v) * 2.4 - 0.3; });
	}
	function shoulders(g,col) { poly(g,[8,98,16,76,34,68,62,68,80,76,88,98], col, 3); }
	function goret(who, col, c1, c2, extra) {
		return function (g,talk) {
			bg(g,c1, c2); shoulders(g,col);
			if (extra) extra(g);
			var tall = who === 'paille', k = tall ? 2.3 : 2.6;
			g.save(); g.translate(46, tall ? 58 : 48); g.scale(k, k); LW = 0.6;
			HEADS[who](g,talk ? 'sing' : ''); g.restore();
		};
	}
	var PORTRAITS = {
		buche: goret('buche', YE, PK, '#b80d5c', function (g) { stick(g,72,86,-1.2); stick(g,84,90,-1.6); }),
		paille: goret('paille', '#3a2350', CY, '#0090b0'),
		brique: goret('brique', CY, YE, '#ff9a00'),
		coach: function (g,talk) {
			var D = '#0a3d1c', M = '#1f9e47', L = '#8dffa8';
			bg(g,D, '#13602d');
			shoulders(g,M); poly(g,[36,70,48,92,60,70], L, 2);
			line(g,[40,76,48,84,56,76], D, 2); circ(g,48,85,3,L, 1.5);
			// mullet
			poly(g,[22,40,24,16,40,7,62,9,74,20,76,42,82,74,68,66,66,78,58,62,36,62,30,78,26,66,14,72,22,56], M, 2.5);
			line(g,[30,18,44,10,60,13], L, 2.5); line(g,[18,66,25,52], L, 2); line(g,[76,62,72,46], L, 2);
			poly(g,[30,24,66,24,68,52,58,70,40,70,28,52], L, 2.5);
			poly(g,[30,24,42,17,52,27,66,21,68,32,50,31,40,29,30,36], M, 2);
			[39,58].forEach(function (x) { poly(g,[x - 9,36, x + 9,36, x + 8,45, x + 1,50, x - 6,47], D, 2.5); line(g,[x - 5,39, x - 1,43], WH, 2); });
			line(g,[48,37,49,37], D, 3);
			line(g,[48,44,46,52,51,53], D, 2);
			if (talk) oval(g,49,63,8,5.5,D, 2); else line(g,[42,63,56,61], D, 2.5);
			poly(g,[34,66,38,55,49,57,60,54,65,65,56,59,49,60.5,42,59], M, 2);
			tube(g,[26,44,22,62,36,66], M, 3); circ(g,27,44,5,M, 2);
			for (var y = 2; y < 96; y += 4) box(g,0, y, 96,1.4, 'rgba(10,30,15,.45)');
			box(g,0,30,96,5, 'rgba(190,255,200,.22)');
		},
		syndic: function (g,talk) {
			bg(g,K, '#2f6000'); g.translate(0,-5);
			circ(g,48,18,14,AG, 3); poly(g,[40,26,56,26,60,48,36,48], AG, 3);
			poly(g,[14,46,82,46,88,76,8,76], AG, 3.5);
			rect(g,8,76,80,9, '#3d7d00', 3);
			oval(g,48,60,19,12,CR, 3); circ(g,51,60,7.5, '#3d7d00', 2); circ(g,51,60,3.6,K, 0); circ(g,53.5,57.5,2,WH, 0);
			poly(g,[28,56,68,50,68,55,30,58], AG, 2.5);
			if (talk) { text(g,'BLA', 17,22,13,AG, 3,-0.3); text(g,'BLA', 79,30,13,AG, 3,0.25); }
			text(g,talk ? 'CHARGES' : 'PAY\u00C9 ?', 48,90.5,10,AG, 0); g.translate(0,5);
		},
		huissier: function (g,talk) {
			bg(g,RD, '#8d0b1c'); shoulders(g,SUIT);
			poly(g,[38,68,58,68,48,94], CR, 2.5); poly(g,[45,74,52,74,54,90,48,96,43,90], RD, 2.5);
			g.save(); g.translate(46,46); g.scale(2.3,2.3); LW = 0.65; bossHead(g,talk ? 'o' : ''); g.restore();
		},
		leloup: function (g,talk) {
			bg(g,'#5b21b6', '#2a0a5e');
			shoulders(g,'#e8e4f5'); [22,34,62,74].forEach(function (x) { line(g,[x, 76, x - 2,96], '#8a86a8', 1.5); });
			poly(g,[36,68,60,68,48,90], K, 2); poly(g,[44,72,52,72,50,92,46,92], YE, 2);
			var F = '#8b87a0';
			poly(g,[22,44,16,6,38,24,54,22,72,5,72,38,80,52,68,52,72,64,56,62,26,62,30,52,16,54], F, 3);
			poly(g,[23,16,24,34,33,26], PK, 0); poly(g,[66,15,56,25,67,32], PK, 0);
			var drop = talk ? 9 : 0;
			poly(g,[40,60,84,60 + drop, 70,70 + drop, 46,70 + drop / 2], '#4a0714', 2.5);
			poly(g,[46,68 + drop * 0.7,78,64 + drop, 68,72 + drop, 50,73 + drop / 2], CR, 2);
			poly(g,[38,42,56,40,90,52,86,62,62,64,42,58], '#d6d2e6', 3);
			poly(g,[83,48,93,52,89,58,82,55], K, 2);
			poly(g,[50,62,54,70,58,63,64,68,68,63,74,68,77,62], WH, 1.5); box(g,66,63,4,3.5,YE);
			[[36,37],[55,35]].forEach(function (e) { oval(g,e[0], e[1], 7,4.5,YE, 2); oval(g,e[0] + 2, e[1], 1.6,4,K, 0); });
			line(g,[27,28,44,35], K, 3.5); line(g,[48,33,63,26], K, 3.5);
			tube(g,[76,66 + drop / 2,93,74 + drop / 2], '#7a4a22', 4); circ(g,93,74 + drop / 2,2.5, '#ff8a00', 1.2);
		}
	};

	// ---------- backdrops (320x320) ----------
	function sil(g,col, list) { list.forEach(function (r) { box(g,r[0], r[1], r[2], r[3], col); }); }
	var BACK = {
		cave: function (g) {
			box(g,0,0,320,320, '#4b2e83');
			dots(g,0,0,320,320, '#3a2068', 9, function (u, v) { return v * 4.2; });
			for (var r = 0; r < 4; r++) for (var x = 6 + r * 37 % 60; x < 320; x += 104) {
				var y = r * 80 + 14 + (x % 3) * 5;
				line(g,[x, y, x + 26, y, x + 26, y + 9, x + 8, y + 9, x + 8, y + 18, x + 30, y + 18], '#6a48a8', 2);
			}
			[[30,186],[236,26]].forEach(function (a) {
				for (var i = 0; i < 2; i++) { box(g,a[0], a[1] + i * 27,44,25, '#3f2670'); circ(g,a[0] + 13, a[1] + 13 + i * 27,8, '#4b2e83', 0); circ(g,a[0] + 31, a[1] + 13 + i * 27,8, '#4b2e83', 0); }
			});
			text(g,'RIFF OU CR\u00C8VE', 210,130,18, '#8a63d2', 0,-0.08);
		},
		poubelles: function (g) {
			box(g,0,0,320,320, '#17706a');
			dots(g,0,0,320,320, '#0f524e', 9, function (u, v) { return (1 - u) * v * 5 + 0.8; });
			for (var x = 0; x <= 320; x += 32) line(g,[x, 0, x, 320], '#1f837b', 1.5);
			for (var y = 0; y <= 320; y += 32) line(g,[0, y, 320, y], '#1f837b', 1.5);
			[[40,228],[64,232],[270,148],[150,70],[292,150]].forEach(function (b) {
				oval(g,b[0], b[1], 17,14, '#0c3b3a'); poly(g,[b[0] - 4, b[1] - 13, b[0] - 8, b[1] - 22, b[0], b[1] - 17, b[0] + 7, b[1] - 22, b[0] + 4, b[1] - 13], '#0c3b3a');
			});
			text(g,'TRIEZ OU MOUREZ', 112,176,17, '#4fb8a8', 0,0.07);
		},
		chaufferie: function (g) {
			box(g,0,0,320,320, '#8a2b33');
			dots(g,0,0,320,320, '#64151f', 9, function (u, v) { return Math.abs(u - 0.5) * 6 + 0.5; });
			rect(g,110,80,100,190, '#5c1a24', 3); oval(g,160,80,50,14, '#5c1a24', 3);
			rect(g,134,200,52,40, '#1c0a0c', 3);
			poly(g,[138,240,144,214,150,228,158,206,165,226,174,212,182,240], '#e8701a', 0);
			poly(g,[148,240,154,224,160,232,166,220,172,240], '#f5b52a', 0);
			circ(g,160,130,20, '#c9a58a', 3); line(g,[160,130,174,119], RD, 3);
			[[20,0,20,320],[292,0,292,320],[0,36,320,36],[20,158,110,158],[210,112,292,112]].forEach(function (p) { line(g,p, '#3d0f15', 14); line(g,p, '#b4503a', 9); });
			text(g,'CHAUD DEVANT', 66,100,14, '#e8908a', 0,-0.12);
		},
		arene: function (g) {
			box(g,0,0,320,320, '#c41766');
			for (var i = 0; i < 16; i += 2) { var a = i * TAU / 16, c = (i + 1) * TAU / 16; poly(g,[160,170,160 + Math.cos(a) * 300,170 + Math.sin(a) * 300,160 + Math.cos(c) * 300,170 + Math.sin(c) * 300], '#8f0d4a', 0); }
			dots(g,0,0,320,320, 'rgba(17,17,17,.45)', 8, function (u, v) { return Math.hypot(u - 0.5, v - 0.53) * 6.5 - 1.2; });
			circ(g,160,170,60, '#e0247a', 0); circ(g,160,170,60, null, 3);
			text(g,'\u00A7', 160,174,90, '#8f0d4a', 0);
			for (var x = -10; x < 330; x += 26) { circ(g,x, 320,17 + (x * 7 % 9), '#2a0618', 0); line(g,[x, 305, x + (x % 3 - 1) * 9,284], '#2a0618', 5); }
			for (var x2 = 0; x2 < 320; x2 += 40) poly(g,[x2,0, x2 + 40,0, x2 + 20,18], K, 0);
		}
	};

	// ---------- manifest ----------
	function A(n, fps, loop) { return { frames: n, fps: fps, loop: !!loop }; }
	var manifest = {
		buche: { idle: A(2,2,1), walk: A(4,8,1), run: A(4,12,1), jump: A(3,8), hang: A(1,1), climb: A(3,7), crouch: A(1,1), fall: A(2,10,1), hit: A(1,1), strike: A(3,12), parry: A(1,1), dead: A(1,1) },
		paille: { idle: A(2,2,1), cheer: A(2,6,1), skill: A(2,8,1) },
		brique: { idle: A(2,2,1), cheer: A(2,4,1), skill: A(2,5) },
		huissier: { idle: A(2,2,1), walk: A(4,6,1), windup: A(2,4), slam: A(2,10), stunned: A(2,5,1), hit: A(1,1), dead: A(1,1) },
		rat: { walk: A(2,8,1), dead: A(1,1) }
	};

	// ---------- public API ----------
	function frames(key) {
		if (cache.spr[key]) return cache.spr[key];
		var k = key.split('.'), who = k[0], an = k[1], list = [];
		if (!manifest[who] || !manifest[who][an]) return null;
		for (var i = 0; i < manifest[who][an].frames; i++)
			list.push(who === 'huissier' ? boss(BOSS[an][i]) : who === 'rat' ? rat(an === 'dead' ? 2 : i) : drawChar(who, POSES[who][an][i]));
		return (cache.spr[key] = list);
	}
	// render everything still pending, synchronously (e.g. behind a loading screen)
	function warmAll() {
		for (var who in manifest) for (var an in manifest[who]) frames(who + '.' + an);
		for (var p in PORTRAITS) face(p);
		for (var th in BACK) back(th);
	}
	function face(who) {
		if (cache.por[who] || !PORTRAITS[who]) return cache.por[who];
		return (cache.por[who] = [0,1].map(function (talk) {
			var f = cv(96,96); PORTRAITS[who](f.g, talk); LW = 1; rect(f.g, 1.5,1.5,93,93, null, 3); return f.c;
		}));
	}
	function back(theme) {
		if (!BACK[theme]) theme = 'cave';
		if (!cache.back[theme]) { var f = cv(320,320); BACK[theme](f.g); cache.back[theme] = f.c; }
		return cache.back[theme];
	}
	function init(dpr) {
		var t0 = performance.now();
		S = Math.max(1, Math.min(2, dpr || window.devicePixelRatio || 1));
		cache = { spr: {}, tile: {}, por: {}, back: {}, fx: {} };
		var who, an, gen = cache, queue = [];
		for (who in manifest) for (an in manifest[who]) queue.push(who + '.' + an);
		// the playable heroine is rendered now; the rest on first use or in idle slices
		queue = queue.filter(function (k) { if (k.indexOf('buche.') && k.indexOf('rat.')) return true; frames(k); return false; });
		(function warm() {
			if (gen !== cache || !queue.length) return;
			frames(queue.shift()); setTimeout(warm, 16);
		})();
		for (var t in TILES) {
			cache.tile[t] = [];
			for (var v = 0; v < TILES[t][0]; v++) {
				var c = cv(64,104); c.g.translate(12,12); TILES[t][1](c.g, v); cache.tile[t].push(c);
			}
		}
		back('cave');
		[['bam', 'BAM', YE, RD],['crac', 'CRAC', CR, CY],['aie', 'A\u00CFE', RD, CR]].forEach(function (d) {
			var f = cv(84,68), g = f.g;
			star(g,42,34,11,39,24, d[2], 2.5); g.save(); g.translate(42,34); g.scale(1,0.7); star(g,0,0,9,27,20,K, 0,0.3); g.restore();
			text(g,d[1], 41,35, d[1].length > 3 ? 21 : 24, d[3], 4,-0.14);
			cache.fx[d[0]] = f;
		});
		var du = cv(40,20); [[9,13,6],[19,9,8],[30,13,7],[20,15,5]].forEach(function (q) { circ(du.g, q[0], q[1], q[2], CR, 1.6); });
		dots(du.g, 4,9,32,9, 'rgba(17,17,17,.25)', 3,0.8); cache.fx.dust = du;
		var sp = cv(28,28); star(sp.g, 14,14,4,13,3.5,YE, 1.6); circ(sp.g, 14,14,2.5,WH, 0); cache.fx.spark = sp;
		var sc = cv(128,128); for (var y = 0; y < 128; y += 4) box(sc.g, 0, y, 128,1.5, 'rgba(124,255,0,.28)');
		cache.fx.scan = sc;
		api.initMs = performance.now() - t0;
		return api;
	}

	function sprite(ctx,name, frame, x, y, flip) {
		var list = frames(name.indexOf('.') > 0 ? name : name + (name === 'rat' ? '.walk' : '.idle'));
		if (!list) return;
		var dot = name.indexOf('.'), m = manifest[dot < 0 ? name : name.slice(0, dot)];
		var loop = m && (dot < 0 || (m[name.slice(dot + 1)] || {}).loop);
		var i = Math.floor(frame) || 0;
		i = loop ? ((i % list.length) + list.length) % list.length : Math.max(0, Math.min(list.length - 1, i));
		var f = list[i];
		if (!flip) { ctx.drawImage(f.c, x - f.ax, y - f.ay, f.w, f.h); return; }
		ctx.save(); ctx.translate(x, y); ctx.scale(-1,1); ctx.drawImage(f.c, -f.ax, -f.ay, f.w, f.h); ctx.restore();
	}
	function tile(ctx,name, col, row, variant) {
		var list = cache.tile[name === 'neon' ? 'torch' : name];
		if (!list) return;
		var f = list[(variant || 0) % list.length];
		ctx.drawImage(f.c, col * 40 - 12, row * 80 - 12, f.w, f.h);
	}
	function portrait(ctx,who, x, y, size, talking) {
		var p = face(who);
		if (p) ctx.drawImage(p[talking && Math.floor(performance.now() / 130) % 2 ? 1 : 0], x, y, size, size);
	}
	function backdrop(ctx,theme) { ctx.drawImage(back(theme), 0,0,320,320); }

	// t = seconds since the effect started; returns false once it is over
	function fx(ctx,name, x, y, t, opt) {
		var f = cache.fx[name], s, i;
		if (name === 'scan') { // hologram scanlines over a square of side opt centred on x,y
			var n = opt || 96, off = (t * 24) % 4;
			ctx.drawImage(f.c, 0,0, f.c.width, f.c.height - 4 * S, x - n / 2, y - n / 2 + off, n, n - 4);
			box(ctx,x - n / 2, y - n / 2 + (t * 40) % (n - 4), n, 3, 'rgba(190,255,200,.3)');
			return true;
		}
		if (name === 'damage') {
			if (t > 0.9) return false;
			var v = opt === undefined ? 10 : opt;
			text(ctx,typeof v === 'number' ? (v > 0 ? '-' + v : '+' + -v) : v, x, y - t * 28, t < 0.12 ? 24 : 18, typeof v === 'number' && v < 0 ? CY : YE, 4,-0.1);
			return true;
		}
		if (name === 'dust') {
			if (t > 0.35) return false;
			s = 0.6 + t * 2.2;
			ctx.globalAlpha = 1 - t / 0.4;
			ctx.drawImage(f.c, x - 20 * s, y - 16 * s, 40 * s, 20 * s);
			ctx.globalAlpha = 1; return true;
		}
		if (name === 'spark') {
			if (t > 0.3) return false;
			for (i = 0; i < 3; i++) {
				var a = i * 2.1 + 0.4, r = t * 60; s = 18 * (1 - t / 0.35);
				ctx.drawImage(f.c, x + Math.cos(a) * r - s / 2, y + Math.sin(a) * r - s / 2, s, s);
			}
			return true;
		}
		if (!f || t > 0.6) return false;
		s = t < 0.08 ? 0.5 + t * 8 : t < 0.16 ? 1.14 - (t - 0.08) * 1.75 : 1;
		ctx.drawImage(f.c, x - 42 * s, y - 34 * s, 84 * s, 68 * s);
		return true;
	}

	var api = { init: init, warmAll: warmAll, sprite: sprite, tile: tile, portrait: portrait, fx: fx, backdrop: backdrop, manifest: manifest, initMs: 0 };
	return api;
})();
