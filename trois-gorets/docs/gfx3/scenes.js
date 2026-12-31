// Demo compositions (GFX 360x420 logical scene).
var Scenes = {
	room: function (g, t) {
		function T(n, c, r, v) { GFX.tile(g, n, c, r, v || 0); }
		function D(id, x, y, k) { GFX.deco(g, id, x, y, k); }
		var x;
		GFX.backdrop(g, 'ruelle');
		for (x = 0; x < 6; x++) {
			if (x !== 2) T('floor', x, 0, x % 3);
			if (x !== 4) T('floor', x, 1, (x + 1) % 3);
			T('floor', x, 2, (x + 2) % 3);
		}
		T('ledge', 1, 0, 0); T('ledge', 3, 0, 1);
		T('door-rebus', 5, 0, 0); T('lever', 1, 1, 0); T('gate', 3, 1, 1); T('loose', 4, 1, 1); T('chest', 5, 1, 0);
		D('lantern', 140, 0, 1); D('laundry', 255, 140, 0.9); D('lantern', 345, 280, 0.8); D('disco', 270, 325, 0.6);
		D('neonheart', 27, 70, 0.8);
		// floor 3
		D('amp', 30, 125, 1); D('pizza', 62, 126, 0.9); D('lavalamp', 210, 125, 0.9); D('cans', 290, 126, 0.9); D('duck', 318, 126, 1);
		// floor 2
		D('mattress', 25, 265, 0.9); D('gacha', 46, 265, 0.9); D('ashtray', 215, 265, 0.8); D('spray', 300, 266, 1);
		// floor 1
		D('vending', 30, 405, 1); D('ramen', 140, 405, 0.9); D('vinyls', 245, 406, 1); D('trolley', 335, 405, 0.9);
		GFX.sprite(g, 'paille.idle', Math.floor(t * 2), 90, 124, false);
		GFX.sprite(g, 'kunoichi.idle', 1, 245, 124, true);
		GFX.sprite(g, 'ratf.idle', Math.floor(t * 3), 150, 264, false);
		GFX.sprite(g, 'buche.walk', 0, 92, 404, false);
		GFX.sprite(g, 'limace.idle', 0, 196, 404, false);
		GFX.sprite(g, 'zombie.walk', Math.floor(t * 6), 290, 404, true);
		D('cone', 172, 408, 0.7); D('cans', 225, 410, 0.7); D('pizza', 345, 412, 0.8); D('duck', 58, 410, 1);
		D('cactus', 185, 126, 0.8); D('luckycat', 340, 265, 0.8);
	},
	cabaret: function (g, t) {
		GFX.backdrop(g, 'cabaret');
		for (var x = 0; x < 6; x++) { GFX.tile(g, 'floor', x, 1, x % 3); GFX.tile(g, 'floor', x, 2, (x + 1) % 3); }
		GFX.sprite(g, 'ratm.idle', Math.floor(t * 3), 80, 264, false);
		GFX.sprite(g, 'ratf.attack', 1, 265, 264, true);
		GFX.sprite(g, 'buche.strike', 2, 70, 404, false);
		GFX.sprite(g, 'limace.squash', 2, 180, 404, false);
		GFX.sprite(g, 'zombie.attack', 0, 305, 404, true);
		GFX.fx(g, 'splotch', 165, 320, 0.2);
	},
	arena: function (g, t) {
		GFX.backdrop(g, 'arene');
		for (var x = 0; x < 6; x++) GFX.tile(g, 'floor', x, 2, x % 3);
		GFX.sprite(g, 'huissier.idle', Math.floor(t * 2), 265, 404, true);
		GFX.sprite(g, 'buche.parry', 0, 80, 404, false);
		GFX.fx(g, 'bam', 165, 265, 0.2);
	}
};
