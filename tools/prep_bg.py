#!/usr/bin/env python3
"""Raw Gemini bg PNG -> game/img/<name>.webp 1920x1080 (xoá dấu Gemini góc phải dưới) + bản lưới toạ độ để đặt điểm bấm."""
import sys, pathlib
from PIL import Image, ImageDraw, ImageFilter
src, name = sys.argv[1], sys.argv[2]
root = pathlib.Path(__file__).resolve().parent.parent
im = Image.open(src).convert('RGB')
w, h = im.size
tw, th = 1920, 1080
s = max(tw / w, th / h)
im = im.resize((round(w * s), round(h * s)), Image.LANCZOS)
l, t = (im.width - tw) // 2, (im.height - th) // 2
im = im.crop((l, t, l + tw, t + th))
# xoá dấu ✦ Gemini: chép mảng ngay bên trái đè lên rồi làm mờ mép
bx, by, bw, bh = 1790, 960, 130, 120
patch = im.crop((bx - bw, by, bx, by + bh)).transpose(Image.FLIP_LEFT_RIGHT)
im.paste(patch, (bx, by))
reg = im.crop((bx - 20, by - 20, tw, th)).filter(ImageFilter.GaussianBlur(3))
im.paste(reg, (bx - 20, by - 20))
out = root / 'game' / 'img' / f'{name}.webp'
im.save(out, 'WEBP', quality=82)
g = im.copy(); d = ImageDraw.Draw(g)
for x in range(0, tw, 100):
    d.line([(x, 0), (x, th)], fill=(255, 0, 0) if x % 500 == 0 else (255, 255, 0), width=1)
    d.text((x + 3, 3), str(x), fill=(255, 255, 0))
for y in range(0, th, 100):
    d.line([(0, y), (tw, y)], fill=(255, 0, 0) if y % 500 == 0 else (255, 255, 0), width=1)
    d.text((3, y + 3), str(y), fill=(255, 255, 0))
g.save(root / 'design' / 'raw' / f'grid_{name}.jpg', quality=80)
print(out, out.stat().st_size)
