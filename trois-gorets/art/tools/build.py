#!/usr/bin/env python3
"""v3 build: media/ (atlases, backgrounds, scenes, ui), art/atlas.json, docs/gfx3/{gfx.js,fonts.css}."""
import base64, json, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont, ImageColor
from scipy import ndimage as ndi
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cut import load, alpha_mask, rgba, slice_grid, slice_objects

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
MEDIA, ART, DOC = (os.path.join(ROOT, p) for p in ('media', 'art', 'docs/gfx3'))
K = 2.5      # atlas pixels per logical pixel
FLOOR = 124
def src(n, d='src'): return os.path.join(ROOT, 'art', d, n)
def new(n): return src(n, 'src3')
def px(v): return round(v * K)

def resize(im, w, h):
    return im.convert('RGBa').resize((max(1, w), max(1, h)), Image.LANCZOS).convert('RGBA')

def scale(im, f): return resize(im, round(im.width * f), round(im.height * f))

def fit(im, w=None, h=None):
    """Resize to a logical size (keeps the ratio when one side is omitted)."""
    W = px(w) if w else round(im.width * h * K / im.height)
    H = px(h) if h else round(im.height * w * K / im.width)
    return resize(im, W, H)

def shade(im, bright=1.0, sat=1.0):
    a = im.getchannel('A')
    rgb = ImageEnhance.Color(ImageEnhance.Brightness(im.convert('RGB')).enhance(bright)).enhance(sat)
    rgb.putalpha(a)
    return rgb

def frac(im, x0=0.0, y0=0.0, x1=1.0, y1=1.0):
    return im.crop((round(im.width * x0), round(im.height * y0), round(im.width * x1), round(im.height * y1)))

def font(name, size):
    return ImageFont.truetype(os.path.join(ROOT, 'art', 'fonts', name + '.woff2'), size)

def save(im, name, q=82):
    im.save(os.path.join(MEDIA, name), 'WEBP', quality=q, alpha_quality=88, method=6)

def pack(items, width):
    """Shelf packer. items: {name: image}; returns atlas and {name: [x, y, w, h]}."""
    x = y = row = 0
    pos = {}
    for n in sorted(items, key=lambda n: -items[n].height):
        im = items[n]
        if x + im.width > width:
            x, y, row = 0, y + row + 2, 0
        pos[n] = [x, y, im.width, im.height]
        x += im.width + 2
        row = max(row, im.height)
    atlas = Image.new('RGBA', (width, y + row))
    for n, p in pos.items():
        atlas.paste(items[n], (p[0], p[1]))
    return atlas, pos

# ---------------------------------------------------------------- characters
EDGE = 2   # atlas px of thin dark contour

def contour(im):
    big = Image.new('RGBA', (im.width + 2 * EDGE, im.height + 2 * EDGE))
    big.paste(im, (EDGE, EDGE))
    back = Image.new('RGBA', big.size, (10, 4, 16, 0))
    back.putalpha(big.getchannel('A').filter(ImageFilter.MaxFilter(2 * EDGE + 1)).point(lambda v: v * 230 // 255))
    back.alpha_composite(big)
    return back

def feet_x(im):
    a = np.asarray(im.getchannel('A')) > 128
    cols = np.where(a[int(a.shape[0] * .9):].any(0))[0]
    return (cols[0] + cols[-1]) / 2

def characters():
    a = slice_grid(new('buche-a.webp'), 4, 2)
    alt = slice_grid(new('buche-a-alt.webp'), 4, 2)     # its hanging pose keeps the hands
    b = slice_grid(new('buche-b.webp'), 4, 2, hole_min=500)
    duo = slice_grid(new('duo.webp'), 3, 2, hole_min=700)
    boss = [p.transpose(Image.FLIP_LEFT_RIGHT)
            for p in slice_grid(src('huissier.webp'), 4, 2, hole_min=500, keep=.004)]
    rat = slice_objects(src('props-b.webp'), [390, 800, 1160], hole_min=250)
    fa = 104 * K / a[0].height
    fl = 136 * K / alt[4].height                        # arms up: 1.3 x standing
    fb = fa * a[1].height / b[0].height                  # both sheets agree on the walk pose
    fp, fq = 112 * K / duo[0].height, 106 * K / duo[3].height
    fh = 190 * K / boss[0].height
    fr = 28 * K / rat[0][2].height
    # name: (image, factor, anchor x as a fraction of the width or None = middle of the feet)
    spec = {
        'b_idle': (a[0], fa, None), 'b_walk': (a[1], fa, None), 'b_run': (a[2], fa, .50),
        'b_jump': (a[3], fa, .50), 'b_hang': (alt[4], fl, None), 'b_crouch': (a[5], fa, .52),
        'b_strike': (a[6], fa, .42), 'b_parry': (a[7], fa, .46),
        'b_walk2': (b[0], fb, None), 'b_run2': (b[1], fb, .52), 'b_mantle': (b[2], fb, .50),
        'b_fall': (b[3], fb, .50), 'b_hit': (b[4], fb, .52), 'b_dead': (b[5], fb, .50),
        'b_windup': (b[6], fb, .52),
        'h_idle': (boss[0], fh, .52), 'h_walk': (boss[1], fh, .50), 'h_walk2': (boss[2], fh, .50),
        'h_up': (boss[3], fh, .50), 'h_slam': (boss[4], fh, .38), 'h_stun': (boss[5], fh, .42),
        'h_hit': (boss[6], fh, .50), 'h_dead': (boss[7], fh, .50),
        'p_idle': (duo[0], fp, None), 'p_cheer': (duo[1], fp, None), 'p_sing': (duo[2], fp, .50),
        'q_idle': (duo[3], fq, None), 'q_thumb': (duo[4], fq, .42), 'q_stop': (duo[5], fq, .36),
        'r_walk': (rat[0][2], fr, .55), 'r_dead': (rat[1][2], fr, .50),
    }
    out = {}
    for n, (im, f, ax) in spec.items():
        x = feet_x(im) if ax is None else ax * im.width
        s = contour(scale(im, f))
        ay = s.height - 1 - EDGE
        if n == 'b_hang':
            ay = px(120)          # hands 120 logical px above the feet point
        out[n] = (s, round(x * f) + EDGE, ay)
    return out

def enemies():
    """Bestiary, all facing right. Small detached bits (hearts, stars, arcs, drops) are kept."""
    z = slice_grid(new('zombie.webp'), 4, 2, hole_min=1800, keep=.002)
    r = slice_grid(new('rats.webp'), 4, 2, hole_min=1800, keep=.002, floor=220)   # keeps the white cuffs
    r[4:] = slice_grid(new('rats.webp'), 4, 2, hole_min=350, keep=.002, floor=220)[4:]
    s = slice_grid(new('limace.webp'), 4, 2, hole_min=None, keep=.001, floor=214)
    fz, fm, ff, fs = 104 * K / z[0].height, 108 * K / r[0].height, 108 * K / r[4].height, 70 * K / s[0].height
    spec = {
        'z_kiss': (z[0], fz, .40), 'z_walk': (z[1], fz, .42), 'z_walk2': (z[2], fz, .45),
        'z_bag': (z[3], fz, .35), 'z_bite': (z[4], fz, .42), 'z_hit': (z[5], fz, .45),
        'z_apart': (z[6], fz, .36), 'z_ko': (z[7], fz, .50),
        'm_pose': (r[0], fm, .52), 'm_dance': (r[1], fm, .42), 'm_kick': (r[2], fm, .36), 'm_ko': (r[3], fm, .50),
        'f_pose': (r[4], ff, .45), 'f_dance': (r[5], ff, .45), 'f_tail': (r[6], ff, .55), 'f_ko': (r[7], ff, .50),
        's_pose': (s[0], fs, .55), 's_crawl': (s[1], fs, .55), 's_crawl2': (s[2], fs, .55),
        's_kiss': (s[3], fs, .48), 's_scared': (s[4], fs, .55), 's_half': (s[5], fs, .50),
        's_flat': (s[6], fs, .50), 's_splash': (s[7], fs, .50),
    }
    out = {}
    for n, (im, f, ax) in spec.items():
        g = contour(scale(im, f))
        out[n] = (g, round(ax * im.width * f) + EDGE, g.height - 1 - EDGE)
    return out

# ---------------------------------------------------------------- tenants, busts, clutter
NPC_A, NPC_B = ('kunoichi', 'oni', 'bunny'), ('mecano', 'host', 'biker')
# pockets of white enclosed by hair or limbs, one seed point each (sheet seen 1200 px wide)
HOLES = {'manga-a': [(364, 64), (426, 70), (320, 76), (449, 155), (434, 410), (451, 451), (419, 471), (536, 449), (662, 543), (899, 95), (918, 117)],
         'manga-b': [(283, 106), (337, 130), (338, 412), (276, 441)],
         'manga-busts': [(115, 122), (242, 161), (334, 174), (159, 176), (364, 198), (97, 213), (369, 254), (367, 294), (245, 301), (1116, 167), (1138, 224), (923, 132), (895, 256), (123, 543), (525, 371)]}
HOLES['hero-busts'] = [(447, 278), (121, 297), (145, 320), (1098, 621)]
HEROES = ('buche', 'paille', 'brique', 'coach', 'huissier', 'leloup')
SPLIT = {'manga-a': (0, 470, 740, 1200), 'manga-b': (0, 455, 750, 1200)}   # columns, 1200 px wide

def open_holes(path, name):
    """Sheet cut-out mask with the seeded pockets removed."""
    rgb = load(path)
    if name == 'manga-busts':     # the white coat runs off the bottom edge: block the flood there
        k = rgb.shape[1] / 1200
        walled = rgb.copy()
        walled[-3:, int(850 * k):int(1150 * k)] = 0
        fg = alpha_mask(walled, floor=232)
        fg[-3:] = False
        x1, y1 = int(400 * k), int(345 * k)    # kunoichi has no white clothes: eat the pale halo in her hair
        hair = alpha_mask(rgb, floor=212)
        fg[:int(290 * k), :x1] &= hair[:int(290 * k), :x1]
    else:
        fg = alpha_mask(rgb, floor=232)
    lab, _ = ndi.label((rgb.min(2) >= 232) & (rgb.max(2) - rgb.min(2) <= 18))
    k = rgb.shape[1] / 1200
    for x, y in HOLES[name]:
        i = lab[int(y * k), int(x * k)]
        assert i, (name, x, y)
        fg &= ~ndi.binary_dilation(lab == i, iterations=2)
    return rgb, fg

def cells(path, name, cols, rows):
    rgb, fg = open_holes(path, name)
    # feet of the top row touch the heads of the bottom row: cut at the emptiest line, column by column
    k = rgb.shape[1] / 1200
    for x0, x1 in zip(SPLIT.get(name, []), SPLIT.get(name, [])[1:]):
        band = fg[:, int(x0 * k):int(x1 * k)]
        lo, hi = int(fg.shape[0] * .49), int(fg.shape[0] * .55)
        y = lo + int(np.argmin(band[lo:hi].sum(1)))
        band[y - 1:y + 2] = False
    lab, _ = ndi.label(ndi.binary_dilation(fg, iterations=4))
    lab = lab * fg
    H, W = fg.shape
    groups = {}
    for i, sl in enumerate(ndi.find_objects(lab), 1):
        if sl is None:
            continue
        m = lab[sl] == i
        cy, cx = ndi.center_of_mass(m)
        key = int((cy + sl[0].start) * rows // H) * cols + int((cx + sl[1].start) * cols // W)
        if m.sum() >= 250:
            groups.setdefault(key, []).append(i)
    out = []
    for k in range(cols * rows):
        img = rgba(rgb, np.isin(lab, groups[k]))
        out.append(img.crop(img.getbbox()))
    return out

def tenants():
    """Sources look left: flipped so that every sprite faces right. Frames: neutral, talking."""
    out = {}
    for sheet, ids in (('manga-a', NPC_A), ('manga-b', NPC_B)):
        c = [p.transpose(Image.FLIP_LEFT_RIGHT) for p in cells(new(sheet + '.webp'), sheet, 3, 2)]
        for i, n in enumerate(ids):
            f = 108 * K / c[i].height
            for suffix, im in (('0', c[i]), ('1', c[i + 3])):
                g = contour(scale(im, f))
                out['n_' + n + suffix] = (g, round(feet_x(im) * f) + EDGE, g.height - 1 - EDGE)
    return out

def hologram():
    """Coach cell of the hero sheet: soft alpha, so that the green glow survives the white background."""
    rgb = load(new('hero-busts.webp'))
    H, W = rgb.shape[:2]
    c = rgb[int(H * .515):, :W // 3].astype(float)
    a = np.clip((255 - c.min(2) - 14) / 120.0, 0, 1)
    core = ndi.binary_opening(ndi.binary_fill_holes(ndi.binary_closing(a > .45, iterations=4)), iterations=6)
    a = np.where(ndi.binary_erosion(core, iterations=5), np.maximum(a, .9), a)
    col = np.clip((c - (1 - a[..., None]) * 255) / np.maximum(a, .25)[..., None], 0, 255)
    col = np.where((a > .85)[..., None], c, col)
    col = np.where((a < .6)[..., None], (140, 255, 90), col)    # faint glow: flat green, no dark fringe
    # the palest part of the glow is almost white on the sheet: give the whole silhouette a green veil
    sil = ndi.binary_fill_holes(ndi.binary_closing(np.pad(a > .1, 20), iterations=12))[20:-20, 20:-20]
    veil = ndi.gaussian_filter(sil.astype(float), 10) * .38
    col = np.where((a < veil)[..., None], (140, 255, 90), col)
    a = np.maximum(a, veil)
    inner = ndi.binary_erosion(sil, iterations=18, border_value=1) & (a < .75)    # pale shirt, not a hole
    col = np.where(inner[..., None], (175, 250, 140), col)
    a = np.where(inner, .8, a)
    lines = (np.arange(a.shape[0]) % 7 < 3)[:, None] & (inner | (a < .5))           # scanlines over the flat areas
    a = np.where(lines, a * .55, a)
    img = Image.fromarray(np.dstack([col, a * 255]).astype(np.uint8), 'RGBA')
    return img.crop(img.getchannel('A').point(lambda v: 255 if v > 20 else 0).getbbox())

def busts():
    os.makedirs(os.path.join(MEDIA, 'busts'), exist_ok=True)
    c = cells(new('manga-busts.webp'), 'manga-busts', 3, 2)
    h = cells(new('hero-busts.webp'), 'hero-busts', 3, 2)
    h[3] = hologram()
    out = {}
    for n, im in zip(NPC_A + NPC_B + HEROES, c + h):
        im = scale(im, min(1.0, 600 / im.height))
        save(im, 'busts/%s.webp' % n, 62)
        out[n] = im.size
    return out

# name: logical height
DECO = [('pizza', 34), ('cans', 30), ('mattress', 86), ('amp', 48), ('laundry', 62), ('trolley', 62),
        ('cone', 46), ('ramen', 60), ('neonheart', 56), ('lavalamp', 50), ('gacha', 62), ('vending', 112),
        ('lantern', 44), ('luckycat', 40), ('ashtray', 38), ('disco', 44), ('vinyls', 36), ('spray', 28),
        ('duck', 22), ('cactus', 42)]
HANGING = ('laundry', 'lantern')

def clutter():
    path = new('fouillis.webp')
    solid = slice_grid(path, 5, 4, keep=.002, floor=222)
    wired = slice_grid(path, 5, 4, hole_min=250, keep=.002, floor=222)    # see-through wires
    out = {}
    for i, (n, h) in enumerate(DECO):
        im = wired[i] if n in ('trolley', 'neonheart') else solid[i]
        out[n] = contour(fit(im, h=h))
    return out

# ---------------------------------------------------------------- ui sheets
def ui_badges():
    o = slice_objects(new('ui-badges.webp'), [390, 790, 1150], min_area=1500, merge=3)
    names = ['btn-left', 'btn-right', 'btn-up', 'btn-down', 'btn-fist', 'badge-yellow', 'badge-pink',
             'badge-cyan', 'heart', 'heart-empty', 'cap', 'pick', 'pin', 'skull', 'bolt', 'lock', 'coin', 'star']
    assert len(o) == len(names), len(o)
    out = {n: x[2] for n, x in zip(names, o)}
    holes = slice_objects(new('ui-badges.webp'), [390, 790, 1150], min_area=1500, merge=3, hole_min=900)
    for n in ('pin', 'lock'):          # see-through rings
        cx = o[names.index(n)][1]
        out[n] = min(holes, key=lambda h: abs(h[1] - cx) + 1000 * abs(h[0] - o[names.index(n)][0]))[2]
    return out

def blobs(path, points, floor=206):
    """Components of a sheet picked by a point inside each (given at 1200 px wide)."""
    rgb = load(path)
    fg = alpha_mask(rgb, erode=2, floor=floor)   # 206 also drops the grey drop shadows
    lab, _ = ndi.label(ndi.binary_dilation(fg, iterations=2))
    lab = lab * fg
    k = rgb.shape[1] / 1200
    out = {}
    for n, (x, y) in points.items():
        i = lab[int(y * k), int(x * k)]
        assert i, n
        sl = ndi.find_objects((lab == i).astype(np.int8))[0]
        img = rgba(rgb[sl], lab[sl] == i)
        out[n] = img.crop(img.getbbox())
    return out

def clean_form(im):
    """Empties the printed interior of the green form so that it can be stretched."""
    w, h = im.size
    patch = im.crop((int(w * .14), int(h * .12), int(w * .50), int(h * .50)))
    tile = Image.new('RGBA', (patch.width * 2, patch.height * 2))
    for dx, fx in ((0, False), (patch.width, True)):
        for dy, fy in ((0, False), (patch.height, True)):
            p = patch.transpose(Image.FLIP_LEFT_RIGHT) if fx else patch
            tile.paste(p.transpose(Image.FLIP_TOP_BOTTOM) if fy else p, (dx, dy))
    mx, my = int(w * .045), int(h * .045)
    inner = tile.resize((w - 2 * mx, h - 2 * my), Image.LANCZOS)
    mask = Image.new('L', inner.size, 255)
    d = ImageDraw.Draw(mask)     # keep the hazard stripes and screws
    iw, ih = inner.size
    d.rectangle([0, 0, int(w * .40), int(h * .08)], fill=0)
    d.rectangle([iw - int(w * .46), ih - int(h * .08), iw, ih], fill=0)
    for x in (0, iw):
        for y in (0, ih):
            d.ellipse([x - w * .05, y - w * .05, x + w * .05, y + w * .05], fill=0)
    out = im.copy()
    out.paste(inner, (mx, my), mask)
    out.putalpha(im.getchannel('A'))
    return out

def ui_frames():
    main = blobs(new('ui-frames.webp'), {
        'bubble': (860, 630), 'shout': (1075, 640),
        'plaque': (270, 860), 'belt': (600, 850), 'ticket': (300, 1080), 'label-pink': (860, 1055)})
    alt = blobs(new('ui-frames-alt.webp'), {'panel-paper': (380, 250), 'strip-paper': (380, 600), 'form-syndic': (850, 500), 'radio': (1000, 330)})
    alt['form-syndic'] = clean_form(alt['form-syndic'])
    main.update(alt)
    sticker = blobs(new('ui-frames.webp'), {'label-pink': (860, 1055)}, floor=232)   # white edge stays
    main.update(sticker)
    return main

# output width in px (twice the CSS width it is designed for)
UI_W = {'btn-left': 156, 'btn-right': 156, 'btn-up': 156, 'btn-down': 156, 'btn-fist': 188,
        'badge-yellow': 128, 'badge-pink': 128, 'badge-cyan': 128, 'heart': 60, 'heart-empty': 60,
        'cap': 64, 'pick': 60, 'pin': 64, 'skull': 64, 'bolt': 52, 'lock': 56, 'coin': 64, 'star': 72,
        'panel-paper': 700, 'strip-paper': 640, 'form-syndic': 680, 'radio': 700, 'bubble': 480,
        'shout': 400, 'plaque': 600, 'belt': 460, 'ticket': 460, 'label-pink': 340}

def build_ui():
    os.makedirs(os.path.join(MEDIA, 'ui'), exist_ok=True)
    parts = dict(ui_badges(), **ui_frames())
    sizes = {}
    for n, w in UI_W.items():
        im = scale(parts[n], w / parts[n].width)
        sizes[n] = im.size
        save(im, 'ui/%s.webp' % n, 82)
    return parts, sizes

# ---------------------------------------------------------------- tiles and effects
M = 20   # logical margin around the 60x140 cell

def cell():
    return Image.new('RGBA', (px(60 + 2 * M), px(140 + 2 * M)))

def put(c, im, x, y):
    c.alpha_composite(im, (px(x + M), px(y + M)))
    return c

def stand(im, w=None, h=None, x=30, base=FLOOR + 2):
    s = fit(im, w, h)
    return put(cell(), s, x - s.width / K / 2, base - s.height / K)

def write(im, xy, text, size, fill='#FFF6E0', stroke=3, face='bangers'):
    ImageDraw.Draw(im).text(xy, text, font=font(face, size), anchor='mm', fill=fill,
                            stroke_width=stroke, stroke_fill='#111111')

def poster(paper, icon, top, bottom, tint):
    base = resize(paper, px(46), px(62))
    rgb = np.array(base).astype(np.float32)
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    sheet = ~((b < 110) & (r > 150) & (g > 120))     # leave the yellow tape alone
    rgb[..., :3][sheet] *= np.array(tint, np.float32) / 255
    im = Image.fromarray(rgb.astype(np.uint8))
    w, h = im.size
    write(im, (w / 2, h * .18), top, px(12))
    ic = scale(icon, min(px(26) / icon.width, px(26) / icon.height))
    im.alpha_composite(ic, ((w - ic.width) // 2, int(h * .48) - ic.height // 2))
    write(im, (w / 2, h * .80), bottom, px(10), '#FFE600')
    return stand(im.rotate(-4, Image.BICUBIC, expand=True), w=48, base=84)

def tiles(ui):
    A = [o[2] for o in slice_objects(src('props-a.webp'), [390, 790, 1150], hole_min=250)]
    B = [o[2] for o in slice_objects(src('props-a-alt.webp'), [390, 790, 1150], hole_min=150)]
    C = [o[2] for o in slice_objects(src('props-b.webp'), [390, 800, 1160])]
    D = [o[2] for o in slice_objects(src('props-b-alt.webp'), [390, 800, 1160])]
    assert len(A) == 14 and len(B) == 14 and len(C) == 16 and len(D) == 17, (len(A), len(B), len(C), len(D))
    slab, brick, shards, fence, lever, plate, can, pillar = B[0], B[1], B[2], B[3], B[4], B[5], B[9], B[13]
    chest0, chest1, key, door0, trash, pipe = A[6], A[7], A[8], A[10], A[11], A[12]
    exitd, cracked, rubble, neon, door1 = D[5], D[6], D[7], D[13], C[7]

    def band(x0, x1):     # 60x17 slab whose lit top face is the walk line
        return fit(shade(frac(slab, x0, .02, x1, .98), 1.15, .9), 60, 17)
    def floor(x0, x1):
        return put(cell(), band(x0, x1), 0, FLOOR - 1)
    T = {}
    T['floor'] = [floor(.06, .40), floor(.33, .67), floor(.57, .91)]
    T['ledge'] = [floor(.66, 1.0), floor(0.0, .34)]
    T['spikes'] = [put(floor(.33, .67), fit(frac(shards, 0, .55, 1, 1), 52, 7), 4, FLOOR - 4),
                   put(floor(.33, .67), fit(shade(shards, 1.15), 59, 46), .5, FLOOR - 44)]
    warm = np.array(band(.1, .44)).astype(np.float32)
    warm[..., :3] = np.clip(warm[..., :3] * [1.2, .9, .6], 0, 255)
    warm = Image.fromarray(warm.astype(np.uint8))
    ImageDraw.Draw(warm).line([(px(26), px(1)), (px(31), px(7)), (px(27), px(11)), (px(33), px(16))],
                              fill='#111111', width=px(1.4))
    T['loose'] = [put(cell(), warm, 0, FLOOR - 1),
                  put(cell(), fit(shade(cracked, 1.2), 60, 21), 0, FLOOR - 2),
                  put(cell(), fit(rubble, 60, 24), 0, FLOOR - 4)]
    plate = shade(plate, 1.25, 1.6)
    T['plate'] = [put(floor(.2, .54), fit(plate, 48, 17), 6, FLOOR - 12),
                  put(floor(.2, .54), fit(plate, 52, 7), 4, FLOOR - 3)]
    T['pillar'] = [put(floor(.4, .74), fit(pillar, 36, FLOOR + 2), 12, 0)]
    face = frac(brick, .02, .015, .80, .97)
    block = fit(shade(face, .62, .9), 60, 46.8)
    flip = block.transpose(Image.FLIP_LEFT_RIGHT)
    T['wall'] = [put(put(put(cell(), a, 0, 0), b, 0, 46.6), c, 0, 93.2)
                 for a, b, c in ((block, flip, block), (flip, block, flip), (block, block, flip))]
    grate = fit(shade(fence, 1.5), 52, 122)
    T['gate'] = []
    for lift in (0, 30, 64, 100):
        c = cell()
        put(c, grate.crop((0, px(lift), grate.width, grate.height)), 4, 4)
        d = ImageDraw.Draw(c)
        for x0, x1, y1 in ((0, 6, FLOOR + 1), (54, 60, FLOOR + 1), (0, 60, 9)):
            d.rectangle([px(x0 + M), px(M), px(x1 + M) - 1, px(y1 + M)], fill='#4b4f6b', outline='#111111', width=3)
        for x in (3, 16, 30, 44, 57):
            d.ellipse([px(x - 1.5 + M), px(3 + M), px(x + 1.5 + M), px(6 + M)], fill='#FFE600', outline='#111111')
        T['gate'].append(c)
    levers = [stand(lever.transpose(Image.FLIP_LEFT_RIGHT), h=50), stand(lever, h=50)]
    write(levers[0], (px(51 + M), px(96 + M)), 'O', px(18))
    write(levers[1], (px(9 + M), px(96 + M)), 'I', px(18))
    T['lever'] = levers
    T['door-rebus'] = [stand(door0, 56, 110), stand(door1, 58, 114)]
    T['exit'] = [stand(exitd, 58, 114)]
    T['torch'] = [put(cell(), fit(neon, 54), 3, 26), put(cell(), shade(fit(neon, 54), .35, .2), 3, 26)]
    T['chest'] = [stand(chest0, w=50), stand(chest1, w=54)]
    T['potion'] = [stand(shade(can, 1.08, 1.1), h=34)]
    T['key'] = [stand(shade(key, 1.1), w=40, base=108)]
    paper = ui['panel-paper']
    T['poster'] = [poster(paper, ui['skull'], 'GORETS', 'EN LIVE', (255, 66, 150)),
                   poster(paper, ui['coin'], 'BRUIT', 'SAMEDI', (90, 205, 255)),
                   poster(paper, ui['bolt'], 'LARD', 'FURIEUX', (170, 110, 235))]
    mid, flange = frac(pipe, .2, .08, .62, .92), frac(pipe, 0, 0, .16, 1)
    # horizontal pipe at head height: bottom edge 74 px above the floor, one crouches under it
    hor = put(cell(), fit(mid, 61, 20), 0, 27)
    put(hor, fit(flange, 10, 26), 0, 24)
    ver = put(cell(), fit(mid.transpose(Image.ROTATE_90), 19, 141), 20, -.5)
    put(ver, fit(flange.transpose(Image.ROTATE_90), 25, 10), 17, 56)
    T['pipe'] = [hor, ver]
    T['bin'] = [stand(trash, h=54)]

    def word(text, fill, burst, size, angle):
        im = fit(burst, 108)
        t = Image.new('RGBA', im.size)
        write(t, (im.width / 2, im.height / 2), text, size, fill, px(3))
        im.alpha_composite(t.rotate(angle, Image.BICUBIC))
        return im
    boom = C[14]
    fx = {'bam': word('BAM !', '#FFE600', boom, px(31), 9),
          'crac': word('CRAC !', '#00D4FF', boom, px(28), -7),
          'aie': word('AÏE !', '#FF2E88', boom, px(31), 6),
          'dust': fit(C[15], 56), 'spark': fit(boom, 24)}
    green = np.array(boom).astype(np.float32)
    lum = green[..., :3].mean(2, keepdims=True) / 255
    green[..., :3] = np.clip(lum * np.array([150, 265, 20]) + (lum ** 6) * 70, 0, 255)
    fx['splotch'] = word('SPLOTCH !', '#FFF6E0', Image.fromarray(green.astype(np.uint8)), px(24), -8)
    return T, fx

# ---------------------------------------------------------------- the rest
def backdrops():
    for out, name in (('cave', 'cave-1'), ('cave2', 'cave-2'), ('poubelles', 'poubelles-2'),
                      ('chaufferie', 'chaufferie-1'), ('arene', 'arene-1'), ('cabaret', None), ('ruelle', None)):
        im = Image.open(src('bg-%s.jpg' % name) if name else new({'cabaret': 'bg-cabaret-2.jpg', 'ruelle': 'bg-ruelle-1.jpg'}[out])).convert('RGB')
        w = round(im.height * 6 / 7)
        x = (im.width - w) // 2
        im = im.crop((x, 0, x + w, im.height)).resize((900, 1050), Image.LANCZOS)
        im = ImageEnhance.Color(ImageEnhance.Brightness(im).enhance(.87)).enhance(1.08)
        save(im, 'bg-%s.webp' % out, 52)
    for n in ('intro', 'vs', 'win'):
        save(Image.open(new('scene-%s.jpg' % n)).convert('RGB').resize((900, 900), Image.LANCZOS),
             'scene-%s.webp' % n, 60)

# name: (x, y, side) of the head-and-shoulders square inside the bust, background colour
FACES = {'buche': (85, 0, 300, '#FFD400'), 'paille': (90, 0, 320, '#FF2D8A'), 'brique': (170, 0, 300, '#12C4E8'),
         'coach': (160, 5, 320, '#06140A'), 'huissier': (170, 0, 300, '#D4142B'), 'leloup': (150, 0, 300, '#F3E3BC'),
         'kunoichi': (90, 10, 340, '#5A2AA8'), 'oni': (95, 0, 340, '#FF8A1E'), 'bunny': (60, 0, 370, '#D4146A'),
         'mecano': (95, 0, 310, '#0E8C86'), 'host': (100, 0, 310, '#7A1028'), 'biker': (50, 0, 320, '#E8C070')}

def portraits():
    """192 px squares cut from the busts (run busts() first). The Syndic keeps its first portrait."""
    ids = ['buche', 'paille', 'brique', 'coach', 'syndic', 'huissier', 'leloup'] + list(NPC_A + NPC_B)
    strip = Image.new('RGB', (192 * len(ids), 192))
    pos = {}
    for i, n in enumerate(ids):
        if n == 'syndic':
            sheet = Image.open(src('portraits.webp')).convert('RGB')
            k = sheet.width / 1200
            tile = sheet.crop(tuple(round(v * k) for v in (20, 355, 290, 625))).resize((192, 192), Image.LANCZOS)
        else:
            x, y, side, bg = FACES[n]
            tile = Image.new('RGBA', (side, side), bg)
            d = ImageDraw.Draw(tile)
            if n == 'coach':
                for v in range(0, side, 8):
                    d.line((0, v, side, v), fill=(30, 110, 40), width=2)
            else:                      # halftone dots, darker towards the bottom
                dot = tuple(int(c * .78) for c in ImageColor.getrgb(bg))
                for row, v in enumerate(range(0, side, 14)):
                    r = 1 + 4 * v / side
                    for u in range(7 * (row % 2), side, 14):
                        d.ellipse((u - r, v - r, u + r, v + r), fill=dot)
            bust = Image.open(os.path.join(MEDIA, 'busts', n + '.webp')).convert('RGBA')
            tile.alpha_composite(bust.crop((x, y, x + side, y + side)))
            tile = tile.convert('RGB').resize((192, 192), Image.LANCZOS)
        strip.paste(tile, (i * 192, 0))
        pos[n] = i * 192
    save(strip, 'atlas-portraits.webp', 70)
    return pos

def fonts_css():
    out = []
    for name, fam in (('bangers', 'Bangers'), ('permanent-marker', 'Permanent Marker'),
                      ('special-elite', 'Special Elite')):
        with open(os.path.join(ART, 'fonts', name + '.woff2'), 'rb') as f:
            b = base64.b64encode(f.read()).decode()
        out.append("@font-face{font-family:'%s';src:url(data:font/woff2;base64,%s) format('woff2');font-display:swap}\n" % (fam, b))
    with open(os.path.join(DOC, 'fonts.css'), 'w') as f:
        f.write(''.join(out))

def main():
    os.makedirs(DOC, exist_ok=True)
    data = {'k': K, 'c': {}, 't': {}, 'f': {}}
    ch = characters()
    atlas, pos = pack({n: v[0] for n, v in ch.items()}, 2048)
    save(atlas, 'atlas-chars.webp', 80)
    for n, (_, ax, ay) in ch.items():
        data['c'][n] = pos[n] + [ax, ay]

    en = enemies()
    atlas, pos = pack({n: v[0] for n, v in en.items()}, 1600)
    save(atlas, 'atlas-enemies.webp', 76)
    data['e'] = {n: pos[n] + [ax, ay] for n, (_, ax, ay) in en.items()}

    npc = tenants()
    atlas, pos = pack({n: v[0] for n, v in npc.items()}, 1400)
    save(atlas, 'atlas-npc.webp', 76)
    data['n'] = {n: pos[n] + [ax, ay] for n, (_, ax, ay) in npc.items()}

    deco = clutter()
    atlas, pos = pack(deco, 1024)
    save(atlas, 'atlas-deco.webp', 76)
    data['d'] = {n: pos[n] for n in deco}

    bust_sizes = busts()
    data['p'] = portraits()
    ui, sizes = build_ui()
    T, fx = tiles(ui)
    trimmed, offs = {}, {}
    for name, variants in T.items():
        for i, c in enumerate(variants):
            box = c.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox()
            trimmed[name, i] = c.crop(box)
            offs[name, i] = (box[0] - px(M), box[1] - px(M))
    for n, im in fx.items():
        trimmed['fx', n] = im
    atlas, pos = pack(trimmed, 1024)
    save(atlas, 'atlas-props.webp', 82)
    for name, variants in T.items():
        data['t'][name] = [pos[name, i] + list(offs[name, i]) for i in range(len(variants))]
    for n in fx:
        data['f'][n] = pos['fx', n]

    backdrops()
    fonts_css()
    js = json.dumps(data, separators=(',', ':'))
    with open(os.path.join(ART, 'atlas.json'), 'w') as f:
        f.write(js + '\n')
    with open(os.path.join(ART, 'tools', 'gfx3.src.js')) as f:
        tpl = f.read()
    with open(os.path.join(DOC, 'gfx.js'), 'w') as f:
        f.write(tpl.replace('/*ATLAS*/null', js))

    total = 0
    for base, _, files in os.walk(MEDIA):
        for n in sorted(files):
            if n.endswith('.webp'):
                total += os.path.getsize(os.path.join(base, n))
    for n in sorted(os.listdir(MEDIA)):
        if n.endswith('.webp'):
            print('%-22s %7d' % (n, os.path.getsize(os.path.join(MEDIA, n))))
    print('busts', bust_sizes, sum(os.path.getsize(os.path.join(MEDIA, 'busts', n)) for n in os.listdir(os.path.join(MEDIA, 'busts'))))
    print('ui/', sum(os.path.getsize(os.path.join(MEDIA, 'ui', n)) for n in os.listdir(os.path.join(MEDIA, 'ui'))))
    print('total webp', total, 'gfx.js', os.path.getsize(os.path.join(DOC, 'gfx.js')))
    print(' '.join('%s=%dx%d' % (n, *s) for n, s in sizes.items()))

if __name__ == '__main__':
    main()
