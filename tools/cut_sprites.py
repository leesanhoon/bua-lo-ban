#!/usr/bin/env python3
"""Cắt sprite nền trắng -> WebP trong suốt cho Bùa Lỗ Ban.
  cut_sprites.py sheet <sheet.png> tl tr bl br   (tên '-' bỏ qua; ra game/img/i_<tên>.webp, 160px vuông)
  cut_sprites.py one <img.png> <tên> [cao]      (một nhân vật; crop bbox, ra game/img/<tên>.webp cao <cao>px)
Nền trắng xoá bằng flood-fill từ mép (phần trắng bên trong giữ nguyên); mảnh lẻ chạm mép ô bị bỏ.
"""
import sys, pathlib
from collections import deque
import numpy as np
from PIL import Image, ImageFilter

OUT = pathlib.Path(__file__).resolve().parent.parent / 'game' / 'img'


def remove_bg(img, tol=24):
    a = np.array(img.convert('RGBA'))
    h, w = a.shape[:2]
    white = a[:, :, :3].astype(int).min(axis=2) >= 255 - tol
    bg = np.zeros((h, w), bool); q = deque()
    for x in range(w):
        for y in (0, h - 1):
            if white[y, x] and not bg[y, x]: bg[y, x] = True; q.append((y, x))
    for y in range(h):
        for x in (0, w - 1):
            if white[y, x] and not bg[y, x]: bg[y, x] = True; q.append((y, x))
    while q:
        y, x = q.popleft()
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            ny, nx = y + dy, x + dx
            if 0 <= ny < h and 0 <= nx < w and white[ny, nx] and not bg[ny, nx]:
                bg[ny, nx] = True; q.append((ny, nx))
    alpha = np.where(bg, 0, 255).astype(np.uint8)
    # mềm viền + làm trong các vùng gần trắng ở mép (khói ma)
    m = Image.fromarray(alpha).filter(ImageFilter.GaussianBlur(1.2))
    a[:, :, 3] = np.array(m)
    return keep_main(Image.fromarray(a))


def keep_main(im):
    a = np.array(im); h, w = a.shape[:2]
    solid = a[:, :, 3] > 40
    lab = np.zeros((h, w), np.int32); n = 0; sizes = {}; touch = {}
    for y in range(h):
        for x in range(w):
            if solid[y, x] and not lab[y, x]:
                n += 1; q = deque([(y, x)]); lab[y, x] = n; c = 0; t = False
                while q:
                    cy, cx = q.popleft(); c += 1
                    if cy in (0, h - 1) or cx in (0, w - 1): t = True
                    for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        ny, nx = cy + dy, cx + dx
                        if 0 <= ny < h and 0 <= nx < w and solid[ny, nx] and not lab[ny, nx]:
                            lab[ny, nx] = n; q.append((ny, nx))
                sizes[n] = c; touch[n] = t
    if not sizes: return im
    big = max(sizes, key=sizes.get)
    for k in sizes:
        if k != big and (touch[k] or sizes[k] < 30): a[lab == k, 3] = 0
    return Image.fromarray(a)


def bbox_crop(im, pad=6):
    bb = im.getchannel('A').point(lambda v: 255 if v > 20 else 0).getbbox()
    if not bb: return im
    l, t, r, b = bb
    return im.crop((max(0, l - pad), max(0, t - pad), min(im.width, r + pad), min(im.height, b + pad)))


def square(im, size):
    s = max(im.size); c = Image.new('RGBA', (s, s)); c.paste(im, ((s - im.width) // 2, (s - im.height) // 2))
    return c.resize((size, size), Image.LANCZOS)


if __name__ == '__main__':
    mode, src = sys.argv[1], sys.argv[2]
    img = Image.open(src).convert('RGB')
    if mode == 'sheet':
        w, h = img.size; names = sys.argv[3:7]
        cells = [(0, 0), (w // 2, 0), (0, h // 2), (w // 2, h // 2)]
        for nm, (x, y) in zip(names, cells):
            if nm == '-': continue
            sp = square(bbox_crop(remove_bg(img.crop((x, y, x + w // 2, y + h // 2)))), 160)
            sp.save(OUT / f'i_{nm}.webp', 'WEBP', quality=88); print('i_' + nm)
    else:
        nm = sys.argv[3]; H = int(sys.argv[4]) if len(sys.argv) > 4 else 700
        # ảnh nhân vật nằm giữa; thu nhỏ trước để flood-fill nhanh
        sc = 1400 / max(img.size); img = img.resize((round(img.width * sc), round(img.height * sc)), Image.LANCZOS)
        sp = bbox_crop(remove_bg(img)); r = H / sp.height
        sp = sp.resize((round(sp.width * r), H), Image.LANCZOS)
        sp.save(OUT / f'{nm}.webp', 'WEBP', quality=88); print(nm, sp.size)
