#!/usr/bin/env python3
"""OBSOLETE v2 build (kept for reference): running it overwrites the v3 media/ atlases."""
import json, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cut import slice_grid, slice_objects

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
SRC, MEDIA, ART = (os.path.join(ROOT, p) for p in ('art/src', 'media', 'art'))
K = 3  # atlas pixels per logical pixel
def src(n): return os.path.join(SRC, n)

def scale(im, f):
    w, h = max(1, round(im.width * f)), max(1, round(im.height * f))
    return im.convert('RGBa').resize((w, h), Image.LANCZOS).convert('RGBA')

def fit(im, w=None, h=None):
    """Resize to a logical size (keeps the ratio when one side is omitted)."""
    W = round(w * K) if w else max(1, round(im.width * h * K / im.height))
    H = round(h * K) if h else max(1, round(im.height * w * K / im.width))
    return im.convert('RGBa').resize((W, H), Image.LANCZOS).convert('RGBA')

def shade(im, bright=1.0, sat=1.0):
    a = im.getchannel('A')
    rgb = ImageEnhance.Color(ImageEnhance.Brightness(im.convert('RGB')).enhance(bright)).enhance(sat)
    rgb.putalpha(a)
    return rgb

def frac(im, x0=0.0, y0=0.0, x1=1.0, y1=1.0):
    return im.crop((round(im.width * x0), round(im.height * y0), round(im.width * x1), round(im.height * y1)))

# ---------------------------------------------------------------- characters
def feet_x(im):
    a = np.asarray(im.getchannel('A')) > 128
    cols = np.where(a[int(a.shape[0] * .9):].any(0))[0]
    return (cols[0] + cols[-1]) / 2

RIM = 2   # atlas px of cream edge, so black ink stays readable on the dark rooms

def rim(im):
    big = Image.new('RGBA', (im.width + 2 * RIM, im.height + 2 * RIM))
    big.paste(im, (RIM, RIM))
    a = big.getchannel('A').filter(ImageFilter.MaxFilter(2 * RIM + 1))
    back = Image.new('RGBA', big.size, '#FFF6E0')
    back.putalpha(a.point(lambda v: v * 210 // 255))
    back.alpha_composite(big)
    return back

def clear_box(im, x0, y0, y1):
    """Clears everything right of x0 between y0 and y1 (fractions of the cut-out)."""
    a = np.array(im)
    h, w = a.shape[:2]
    a[int(h * y0):int(h * y1), int(w * x0):, 3] = 0
    out = Image.fromarray(a)
    return out.crop(out.getbbox())

def characters():
    # The stone block of the climbing pose is erased (source pixels).
    k = 2064 / 1200
    block = {2: tuple(round(v * k) for v in (734, 217, 850, 335))}
    a = slice_grid(src('buche-a.webp'), 4, 2)
    b = slice_grid(src('buche-b.webp'), 4, 2, hole_min=250, erase=block)
    b[2] = clear_box(b[2], .66, .598, .68)         # leftover of the block's top edge
    boss = [p.transpose(Image.FLIP_LEFT_RIGHT) for p in slice_grid(src('huissier.webp'), 4, 2, hole_min=500, keep=.004)]
    duo = slice_grid(src('duo.webp'), 3, 2, hole_min=500)
    rat = slice_objects(src('props-b.webp'), [390, 800, 1160], hole_min=250)
    fa = 60 * K / a[0].height
    fb = fa * a[1].height / b[0].height            # both sheets agree on the walk pose
    fh = 84 * K / boss[0].height
    fp = 64 * K / duo[0].height
    fq = 60 * K / duo[3].height
    fr = 16 * K / rat[0][2].height
    # name: (image, factor, anchor x as a fraction of the width or None = middle of the feet)
    spec = {
        'b_idle': (a[0], fa, None), 'b_walk': (a[1], fa, None), 'b_run': (a[2], fa, .50),
        'b_jump': (a[3], fa, .50), 'b_hang': (a[4], fa, .50), 'b_crouch': (a[5], fa, .42),
        'b_strike': (a[6], fa, .42), 'b_parry': (a[7], fa, .48),
        'b_walk2': (b[0], fb, None), 'b_run2': (b[1], fb, .50), 'b_mantle': (b[2], fb, .52),
        'b_fall': (b[3], fb, .50), 'b_hit': (b[4], fb, .50), 'b_dead': (b[5], fb, .50),
        'b_windup': (b[6], fb, .52),
        'h_idle': (boss[0], fh, .52), 'h_walk': (boss[1], fh, .50), 'h_walk2': (boss[2], fh, .50),
        'h_up': (boss[3], fh, .50), 'h_slam': (boss[4], fh, .38), 'h_stun': (boss[5], fh, .42),
        'h_hit': (boss[6], fh, .50), 'h_dead': (boss[7], fh, .50),
        'p_idle': (duo[0], fp, None), 'p_cheer': (duo[1], fp, None), 'p_sing': (duo[2], fp, .50),
        'q_idle': (duo[3], fq, .50), 'q_thumb': (duo[4], fq, .48), 'q_stop': (duo[5], fq, .40),
        'r_walk': (rat[0][2], fr, .55), 'r_dead': (rat[1][2], fr, .50),
    }
    out = {}
    for n, (im, f, ax) in spec.items():
        x = feet_x(im) if ax is None else ax * im.width
        s = scale(im, f)
        ay = s.height - 1
        if n == 'b_hang':
            ay = 65 * K          # hands 65 logical px above the feet point
        out[n] = (rim(s), round(x * f) + RIM, ay + RIM)
    return out

# ---------------------------------------------------------------- tiles
def cell():
    """A tile canvas: the 40x80 cell plus a margin of 12 logical px."""
    return Image.new('RGBA', (64 * K, 104 * K))

def put(c, im, x, y):
    """Paste at logical cell coordinates (top-left corner)."""
    c.alpha_composite(im, (round((x + 12) * K), round((y + 12) * K)))
    return c

def stand(im, w=None, h=None, x=20, base=69):
    s = fit(im, w, h)
    return put(cell(), s, x - s.width / K / 2, base - s.height / K)

def label(c, text, x, y, size=8):
    d = ImageDraw.Draw(c)
    f = ImageFont.load_default(size * K)
    d.text(((x + 12) * K, (y + 12) * K), text, font=f, anchor='mm', fill='#FFF6E0', stroke_width=K, stroke_fill='#111111')
    return c

def tiles():
    A = [o[2] for o in slice_objects(src('props-a.webp'), [390, 790, 1150], hole_min=250)]
    B = [o[2] for o in slice_objects(src('props-a-alt.webp'), [390, 790, 1150], hole_min=150)]
    C = [o[2] for o in slice_objects(src('props-b.webp'), [390, 800, 1160])]
    D = [o[2] for o in slice_objects(src('props-b-alt.webp'), [390, 800, 1160])]
    slab, brick, shards, fence, lever, plate = B[0], B[1], B[2], B[3], B[4], B[5]
    can, pillar = B[9], B[13]
    chest0, chest1, key, door0, trash, pipe = A[6], A[7], A[8], A[10], A[11], A[12]
    assert len(A) == 14 and len(B) == 14 and len(C) == 16 and len(D) == 17, (len(A), len(B), len(C), len(D))
    exitd, cracked, rubble, neon, door1 = D[5], D[6], D[7], D[13], C[7]

    def band(x0, x1):    # 40x13 floor slab: the walk line (y = 68) sits on the lit top face
        return fit(shade(frac(slab, x0, .02, x1, .98), 1.18), 40, 13)
    def floor(x0, x1):
        return put(cell(), band(x0, x1), 0, 67)
    T = {}
    T['floor'] = [floor(.06, .36), floor(.34, .64), floor(.58, .88)]
    T['ledge'] = [floor(.69, 1.0), floor(0.0, .31)]
    T['spikes'] = [put(floor(.34, .64), fit(frac(shards, 0, .5, 1, 1), 34, 4), 3, 65),
                   put(floor(.34, .64), fit(shade(shards, 1.15), 39, 28), .5, 41)]
    # loose: warmer slab, then the cracked one, then rubble
    warm = np.array(band(.1, .4)).astype(np.float32)
    warm[..., :3] = np.clip(warm[..., :3] * [1.18, .92, .62], 0, 255)
    warm = Image.fromarray(warm.astype(np.uint8))
    d = ImageDraw.Draw(warm)
    d.line([(17 * K, 2 * K), (20 * K, 6 * K), (18 * K, 9 * K), (22 * K, 12 * K)], fill='#111111', width=K)
    T['loose'] = [put(cell(), warm, 0, 67),
                  put(cell(), fit(shade(cracked, 1.2), 40, 14), 0, 67),
                  put(cell(), fit(rubble, 40, 15), 0, 66)]
    plate = shade(plate, 1.25, 1.5)
    T['plate'] = [put(floor(.2, .5), fit(plate, 32, 11), 4, 59), put(floor(.2, .5), fit(plate, 34, 5), 3, 65)]
    T['pillar'] = [put(floor(.4, .7), fit(pillar, 24, 68), 8, 1)]
    face = frac(brick, .02, .015, .80, .97)    # front face only
    half = fit(shade(face, .66, .85), 40, 40)
    flip = half.transpose(Image.FLIP_LEFT_RIGHT)
    T['wall'] = [put(put(cell(), u, 0, 0), l, 0, 40) for u, l in ((half, half), (flip, half), (half, flip))]
    grate = fit(shade(fence, 1.45), 36, 66)
    T['gate'] = []
    for shift in (0, 16, 34, 52):
        c = cell()
        visible = grate.crop((0, shift * K, grate.width, grate.height))
        put(c, visible, 2, 3)
        d = ImageDraw.Draw(c)
        for x0, x1 in ((0, 4), (36, 40), (0, 40)):   # two posts and the lintel
            y1 = 68 if x1 - x0 < 40 else 5
            d.rectangle([(x0 + 12) * K, 12 * K, (x1 + 12) * K - 1, (y1 + 12) * K], fill='#565a78', outline='#111111', width=K)
        T['gate'].append(c)
    lv = [stand(lever.transpose(Image.FLIP_LEFT_RIGHT), h=30), stand(lever, h=30)]
    T['lever'] = [label(lv[0], 'O', 33, 54, 10), label(lv[1], 'I', 7, 54, 10)]
    T['door-rebus'] = [stand(door0, 38, 63), stand(door1, 38, 65)]
    T['exit'] = [stand(exitd, 36, 62)]
    T['torch'] = [put(cell(), fit(neon, 36), 2, 16), put(cell(), shade(fit(neon, 36), .38, .25), 2, 16)]
    T['chest'] = [stand(chest0, w=30), stand(chest1, w=32)]
    T['potion'] = [stand(shade(can, 1.05), h=23)]
    T['key'] = [stand(shade(key, 1.1), w=27, base=64)]
    mid = frac(pipe, .2, .08, .62, .92)
    flange = frac(pipe, 0, 0, .16, 1)
    h = put(cell(), fit(mid, 41, 13), 0, 11)
    put(h, fit(flange, 7, 17), 0, 9)
    v = put(cell(), fit(mid.transpose(Image.ROTATE_90), 13, 81), 14, -.5)
    put(v, fit(flange.transpose(Image.ROTATE_90), 17, 7), 12, 30)
    T['pipe'] = [h, v]
    T['bin'] = [stand(trash, h=33)]
    return T

# ---------------------------------------------------------------- packing
def pack(items, width):
    """Shelf packer. items: {name: image}; returns atlas and {name: [x, y, w, h]}."""
    order = sorted(items, key=lambda n: -items[n].height)
    x = y = row = 0
    pos = {}
    for n in order:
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

def save(atlas, name, q=85):
    atlas.save(os.path.join(MEDIA, name), 'WEBP', quality=q, alpha_quality=90, method=6)

def main():
    if '--force-v2' not in sys.argv:
        sys.exit('obsolete: use art/tools/build.py')
    data = {'c': {}, 't': {}, 'p': {}}
    ch = characters()
    atlas, pos = pack({n: v[0] for n, v in ch.items()}, 1400)
    save(atlas, 'atlas-chars.webp')
    for n, (_, ax, ay) in ch.items():
        data['c'][n] = pos[n] + [ax, ay]

    trimmed, offs = {}, {}
    for name, variants in tiles().items():
        for i, c in enumerate(variants):
            box = c.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox()
            trimmed[name, i] = c.crop(box)
            offs[name, i] = (box[0] - 12 * K, box[1] - 12 * K)
    atlas, pos = pack(trimmed, 1024)
    save(atlas, 'atlas-props.webp')
    for (name, i), p in pos.items():
        data['t'].setdefault(name, {})[i] = p + list(offs[name, i])
    data['t'] = {n: [v[i] for i in sorted(v)] for n, v in data['t'].items()}

    # portraits: square crops of the framed sheet (rectangles given at 1200 px wide)
    sheet = Image.open(src('portraits.webp')).convert('RGB')
    k = sheet.width / 1200
    boxes = {'buche': (20, 27, 290), 'paille': (316, 24, 588), 'brique': (613, 22, 886),
             'coach': (910, 24, 1180), 'syndic': (20, 355, 290), 'huissier': (316, 355, 588),
             'leloup': (613, 356, 886)}
    strip = Image.new('RGB', (160 * len(boxes), 160))
    for i, (n, (x0, y0, x1)) in enumerate(boxes.items()):
        side = x1 - x0
        im = sheet.crop(tuple(round(v * k) for v in (x0, y0, x0 + side, y0 + side)))
        strip.paste(im.resize((160, 160), Image.LANCZOS), (i * 160, 0))
        data['p'][n] = i * 160
    save(strip, 'atlas-portraits.webp', 82)

    for out, name in (('cave', 'cave-1'), ('cave2', 'cave-2'), ('poubelles', 'poubelles-2'),
                      ('chaufferie', 'chaufferie-1'), ('arene', 'arene-1')):
        im = Image.open(src('bg-%s.jpg' % name)).convert('RGB').resize((800, 800), Image.LANCZOS)
        im = ImageEnhance.Color(ImageEnhance.Brightness(im).enhance(.76)).enhance(.85)
        im.save(os.path.join(MEDIA, 'bg-%s.webp' % out), 'WEBP', quality=68, method=6)

    js = json.dumps(data, separators=(',', ':'))
    with open(os.path.join(ART, 'atlas.json'), 'w') as f:
        f.write(js + '\n')
    tpl = open(os.path.join(ART, 'tools', 'gfx2.src.js')).read()
    with open(os.path.join(ROOT, 'docs', 'gfx2', 'gfx2.js'), 'w') as f:
        f.write(tpl.replace('/*ATLAS*/null', js))
    total = 0
    for n in sorted(os.listdir(MEDIA)):
        if n.endswith('.webp'):
            s = os.path.getsize(os.path.join(MEDIA, n)); total += s
            print('%-22s %7d' % (n, s))
    print('total webp', total, 'gfx2.js', os.path.getsize(os.path.join(ROOT, 'docs/gfx2/gfx2.js')))

if __name__ == '__main__':
    main()
