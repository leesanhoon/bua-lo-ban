#!/usr/bin/env python3
"""Ghép ảnh chụp thành lưới 2 cột để xem nhanh. sheet.py <dir> <out.jpg> <tên1> <tên2> ..."""
import sys
from PIL import Image
d, out, names = sys.argv[1], sys.argv[2], sys.argv[3:]
ims = [Image.open(f'{d}/{n}.png').convert('RGB').resize((960, 540)) for n in names]
W = Image.new('RGB', (1920, 540 * ((len(ims) + 1) // 2)))
for i, im in enumerate(ims):
    W.paste(im, ((i % 2) * 960, (i // 2) * 540))
W.save(out, quality=85)
