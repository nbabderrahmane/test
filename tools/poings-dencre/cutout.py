#!/usr/bin/env python3
"""Chroma-key a generated character image (flat green background) to a transparent WebP.

Usage: python3 -I cutout.py <in.jpg> <out.webp> [size]
Background connected to the border is removed, plus any pure key green enclosed by the character.
"""
import sys
from collections import deque
import numpy as np
from PIL import Image, ImageFilter


def cutout(src, dst, size=384):
    im = Image.open(src).convert('RGB')
    a = np.asarray(im).astype(np.int16)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    green = g - np.maximum(r, b)          # how much green dominates
    cand = green > 40                     # background candidates
    h, w = cand.shape
    seen = np.zeros((h, w), bool)
    q = deque()
    for x in range(w):
        for y in (0, h - 1):
            if cand[y, x] and not seen[y, x]:
                seen[y, x] = True; q.append((y, x))
    for y in range(h):
        for x in (0, w - 1):
            if cand[y, x] and not seen[y, x]:
                seen[y, x] = True; q.append((y, x))
    while q:
        y, x = q.popleft()
        for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
            if 0 <= ny < h and 0 <= nx < w and cand[ny, nx] and not seen[ny, nx]:
                seen[ny, nx] = True; q.append((ny, nx))
    # Pure key green enclosed by the character (between raised arms, in hair gaps) goes too.
    seen |= (g > 170) & (r < 110) & (b < 110)
    alpha = Image.fromarray(np.where(seen, 0, 255).astype(np.uint8))
    # Shrink the matte by one pixel and soften it to hide the green fringe.
    alpha = alpha.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
    # Despill: green may not exceed the other channels near the matte edge.
    near = np.asarray(alpha.filter(ImageFilter.MinFilter(9))) < 255
    out = a.copy()
    lim = np.maximum(r, b)
    out[..., 1] = np.where(near & (g > lim), lim, g)
    rgba = Image.fromarray(out.astype(np.uint8)).convert('RGBA')
    rgba.putalpha(alpha)
    box = rgba.getbbox()
    if box:
        rgba = rgba.crop(box)
    # Fit into a square canvas, feet on the bottom edge, centred horizontally.
    rgba.thumbnail((size, size), Image.LANCZOS)
    canvas = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    canvas.paste(rgba, ((size - rgba.width) // 2, size - rgba.height))
    canvas.save(dst, 'WEBP', quality=80, method=6)
    cover = float(np.mean(np.asarray(canvas)[..., 3] > 0))
    return cover


if __name__ == '__main__':
    size = int(sys.argv[3]) if len(sys.argv) > 3 else 384
    print('%s coverage=%.2f' % (sys.argv[2], cutout(sys.argv[1], sys.argv[2], size)))
