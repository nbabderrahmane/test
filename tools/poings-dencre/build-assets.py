#!/usr/bin/env python3
"""Build games/poings-dencre/assets/ from the raw Suno takes.

Usage: python3 -I build-assets.py <raw_dir>
<raw_dir> holds <name>_<take>.jpg as listed in assets-manifest.json; PICKS says which take ships.
"""
import json, os, sys
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cutout import cutout

PICKS = {'f-chidi': 2, 'f-khadija': 2, 'f-mehdi': 2, 'g-ines': 2,
         'bg-national': 2, 'bg-regional': 2, 'title': 2}   # default: take 1
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', '..', 'games', 'poings-dencre', 'assets')


def main(raw):
    os.makedirs(OUT, exist_ok=True)
    names = [k for k in json.load(open(os.path.join(HERE, 'assets-manifest.json'))) if not k.startswith('_')]
    for n in names:
        src = os.path.join(raw, '%s_%d.jpg' % (n, PICKS.get(n, 1)))
        dst = os.path.join(OUT, n + '.webp')
        if n[:2] in ('f-', 'g-'):
            cutout(src, dst, 384)
            if n.startswith('f-'):
                # Small portrait for the selection grid: head and gloves, 128 px.
                Image.open(dst).crop((64, 0, 320, 256)).resize((128, 128), Image.LANCZOS).save(
                    os.path.join(OUT, 't-' + n[2:] + '.webp'), 'WEBP', quality=72, method=6)
        else:
            Image.open(src).convert('RGB').resize((540, 540), Image.LANCZOS).save(dst, 'WEBP', quality=55, method=6)
        print('%-22s %6d bytes' % (os.path.basename(dst), os.path.getsize(dst)))


if __name__ == '__main__':
    main(sys.argv[1])
