"""White-background removal and sheet slicing."""
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

def load(path):
    return np.asarray(Image.open(path).convert('RGB')).astype(np.int16)

def alpha_mask(rgb, hole_min=None, erode=2, floor=230):
    """Foreground mask. Background = near-white reachable from the border, plus
    (if hole_min) large pure-white pockets enclosed by limbs or props."""
    lo, hi = rgb.min(2), rgb.max(2)
    cand = (lo >= floor) & (hi - lo <= 18)
    lab, n = ndi.label(cand)
    border = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))
    bg = np.isin(lab, border[border > 0])
    if hole_min:
        idx = np.arange(1, n + 1)
        area = ndi.sum(cand, lab, idx)
        mean = ndi.mean(lo, lab, idx)
        holes = idx[(area >= hole_min) & (mean >= 244)]
        bg |= np.isin(lab, holes)
    fg = ~bg
    if erode:
        fg = ndi.binary_erosion(fg, iterations=erode)
    return fg

def rgba(rgb, fg):
    a = ndi.gaussian_filter(fg.astype(np.float32), 0.7) * fg
    out = np.dstack([rgb.astype(np.uint8), (np.clip(a * 1.15, 0, 1) * 255).astype(np.uint8)])
    return Image.fromarray(out, 'RGBA')

def slice_grid(path, cols, rows, hole_min=600, keep=0.015, keep_px=None, erase=None, floor=230):
    """One RGBA cut-out per grid cell; components are assigned by centroid."""
    rgb = load(path)
    fg = alpha_mask(rgb, hole_min, floor=floor)
    for cell, (x0, y0, x1, y1) in (erase or {}).items():
        fg[y0:y1, x0:x1] = False
    lab, n = ndi.label(ndi.binary_dilation(fg, iterations=4))
    lab = lab * fg
    H, W = fg.shape
    cells = {}
    for i, sl in enumerate(ndi.find_objects(lab), 1):
        if sl is None:
            continue
        m = lab[sl] == i
        area = int(m.sum())
        cy, cx = ndi.center_of_mass(m)
        cx, cy = cx + sl[1].start, cy + sl[0].start
        key = int(min(rows - 1, cy * rows // H)) * cols + int(min(cols - 1, cx * cols // W))
        cells.setdefault(key, []).append((area, i))
    out = []
    for k in range(cols * rows):
        comps = sorted(cells.get(k, []), reverse=True)
        big = comps[0][0]
        limit = (keep_px or {}).get(k, max(250, keep * big))
        m = np.isin(lab, [i for a, i in comps if a >= limit])
        img = rgba(rgb, m)
        out.append(img.crop(img.getbbox()))
    return out

def slice_objects(path, rows_y, hole_min=None, min_area=900, merge=6):
    """Loose objects sheet: components in reading order, row by row."""
    rgb = load(path)
    fg = alpha_mask(rgb, hole_min)
    lab, n = ndi.label(ndi.binary_dilation(fg, iterations=merge))
    lab = lab * fg
    objs = []
    for i, sl in enumerate(ndi.find_objects(lab), 1):
        if sl is None:
            continue
        m = lab[sl] == i
        if m.sum() < min_area:
            continue
        cy, cx = (sl[0].start + sl[0].stop) / 2, (sl[1].start + sl[1].stop) / 2
        img = rgba(rgb[sl], m)
        objs.append((sum(cy > y for y in rows_y), cx, img.crop(img.getbbox()), sl))
    objs.sort(key=lambda o: (o[0], o[1]))
    return objs
