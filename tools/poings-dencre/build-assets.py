#!/usr/bin/env python3
"""Build games/poings-dencre/assets/ from the raw Suno takes.

Usage: python3 -I build-assets.py <raw_dir>
<raw_dir> holds <name>_<take>.jpg as listed in assets-manifest.json; PICKS says which take ships.
Outputs: f-<id> front sprite 384, t-<id> grid thumbnail 128, b-<id> back sprite 384,
gf-<id> / gk-<id> punching glove (toward the camera / away from it) tinted in the fighter's glove colour 192,
g-<id> ring girl 384, bg-<tier> and title 540, belt, coach, pad, impact, rope 256.
"""
import json, os, sys, tempfile
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cutout import cutout

PICKS = {'f-chidi': 2, 'f-khadija': 2, 'f-mehdi': 2, 'g-ines': 2, 'bg-national': 2, 'bg-regional': 2,
         'title': 2, 'x-belt': 2, 'x-gloveback': 2, 'x-rope': 2}   # default: take 1
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', '..', 'games', 'poings-dencre', 'assets')


def save(im, name, q=80):
    p = os.path.join(OUT, name + '.webp')
    im.save(p, 'WEBP', quality=q, method=6)
    return os.path.getsize(p)


def tint(im, hexcol):
    """Multiply the grey parts of a white glove by a colour; skin and outlines keep their own colour."""
    a = np.asarray(im.convert('RGBA')).astype(float)
    rgb = a[..., :3]
    grey = (rgb.max(axis=2) - rgb.min(axis=2)) < 28
    col = np.array([int(hexcol[i:i + 2], 16) for i in (1, 3, 5)], float)
    # Very dark glove colours would swallow the ink outline: lift them a little.
    col = np.maximum(col, 46)
    out = rgb.copy()
    out[grey] = rgb[grey] * col / 255.0
    a[..., :3] = out
    return Image.fromarray(a.astype(np.uint8), 'RGBA')


def main(raw):
    os.makedirs(OUT, exist_ok=True)
    names = [k for k in json.load(open(os.path.join(HERE, 'assets-manifest.json'))) if not k.startswith('_')]
    roster = json.load(open(os.path.join(HERE, 'roster.json'), encoding='utf-8'))
    total = 0
    tmp = tempfile.mkdtemp()
    gloves = {}
    for n in names:
        src = os.path.join(raw, '%s_%d.jpg' % (n, PICKS.get(n, 1)))
        if n[:2] in ('f-', 'g-', 'b-'):
            dst = os.path.join(OUT, n + '.webp')
            cutout(src, dst, 384)
            total += os.path.getsize(dst)
            if n.startswith('f-'):
                total += save(Image.open(dst).crop((64, 0, 320, 256)).resize((128, 128), Image.LANCZOS), 't-' + n[2:], 72)
        elif n.startswith('x-glove'):
            t = os.path.join(tmp, n + '.webp')
            cutout(src, t, 192)
            gloves[n] = Image.open(t).convert('RGBA')
        elif n.startswith('x-'):
            dst = os.path.join(OUT, n[2:] + '.webp')
            cutout(src, dst, 256)
            total += os.path.getsize(dst)
        else:
            total += save(Image.open(src).convert('RGB').resize((540, 540), Image.LANCZOS), n, 55)
    for f in roster['fighters']:
        total += save(tint(gloves['x-glovefront'], f['glove']), 'gf-' + f['id'])
        total += save(tint(gloves['x-gloveback'], f['glove']), 'gk-' + f['id'])
    print('images: %d files, %d KB' % (len([x for x in os.listdir(OUT) if x.endswith('.webp')]), total // 1024))


if __name__ == '__main__':
    main(sys.argv[1])
