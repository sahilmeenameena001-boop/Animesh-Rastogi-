"""Turn photos into the site's green duotone.

Usage:  python -I scripts/duotone.py <input image> <output name> [max width]
Writes public/images/<output name>.webp (deep green shadows, warm stone highlights).
"""
import sys
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(sys.argv[0]).resolve().parent.parent
SHADOW, MID, LIGHT = (18, 36, 33), (82, 110, 102), (236, 232, 223)

src, name = sys.argv[1], sys.argv[2]
width = int(sys.argv[3]) if len(sys.argv) > 3 else 2000
im = Image.open(src).convert('L')
im = ImageOps.autocontrast(im, cutoff=1)
im.thumbnail((width, width * 2))
out = ImageOps.colorize(im, black=SHADOW, mid=MID, white=LIGHT)
dest = ROOT / 'public' / 'images' / f'{name}.webp'
out.save(dest, 'WEBP', quality=80)
print(dest.name, out.size)
