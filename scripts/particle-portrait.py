"""Build the hero's particle portrait density map.

Usage:  python -I scripts/particle-portrait.py <cut-out RGBA png> [keep 0..1 of the figure's height, from the top]
The input is the portrait with its background removed (for example with rembg).
Writes public/images/ar-particles.png, two halves side by side: on the left the photo's colours
(each particle takes the colour under it), on the right the density (how many particles land there).
Light areas and facial edges come out dense, the dark suit sparse but still outlined, and the
bottom of the bust fades away so the figure dissolves into the hero instead of ending on a hard line.
"""
import sys
from pathlib import Path

from PIL import Image, ImageChops, ImageFilter, ImageOps

ROOT = Path(sys.argv[0]).resolve().parent.parent
src = Image.open(sys.argv[1]).convert('RGBA')
keep = float(sys.argv[2]) if len(sys.argv) > 2 else 1.0

# Crop to the figure's bounding box (keeping its upper part), then size down: sampling needs no more.
alpha = src.getchannel('A')
l, t, r, b = alpha.point(lambda a: 255 if a > 40 else 0).getbbox()
b = t + int((b - t) * keep)
src = src.crop((l, t, r, b))
l2, _, r2, _ = src.getchannel('A').point(lambda a: 255 if a > 40 else 0).getbbox()
src = src.crop((l2, 0, r2, src.height))
src.thumbnail((520, 520))
W, H = src.size
alpha = src.getchannel('A').filter(ImageFilter.GaussianBlur(0.6))

lum = ImageOps.autocontrast(src.convert('RGB').convert('L'), cutoff=1)
edges = lum.filter(ImageFilter.FIND_EDGES).filter(ImageFilter.GaussianBlur(0.8))
edges = ImageOps.autocontrast(edges, cutoff=2)
rim = alpha.filter(ImageFilter.FIND_EDGES).filter(ImageFilter.MaxFilter(3))

# density = floor inside the figure + brightness (curved) + edge detail + the silhouette rim
d = lum.point(lambda v: int(10 + 245 * (v / 255) ** 1.8))
d = ImageChops.add(d, edges.point(lambda v: int(v * 0.45)))
d = ImageChops.lighter(d, rim.point(lambda v: int(v * 0.6)))

# The face is the focal point: full density in the head, the gown below it quieter.
focus = Image.new('L', (1, H))
for y in range(H):
    k = min(max((y / H - 0.42) / 0.12, 0), 1)
    focus.putpixel((0, y), int(255 * (1 - 0.45 * k)))
d = ImageChops.multiply(d, focus.resize((W, H)))

# Fade the lowest quarter of the bust to nothing.
fade = Image.new('L', (1, H))
for y in range(H):
    k = (y / H - 0.78) / 0.22
    fade.putpixel((0, y), int(255 * (1 - min(max(k, 0), 1)) ** 1.6))
alpha = ImageChops.multiply(alpha, fade.resize((W, H)))

# One opaque image, two halves (opaque so the browser never premultiplies the colours away):
# left = the photo's own colour for each point, right = density x figure mask.
colour = src.convert('RGB')
dens = ImageChops.multiply(d, alpha)
out = Image.new('RGB', (W * 2, H))
out.paste(colour, (0, 0))
out.paste(Image.merge('RGB', (dens, dens, dens)), (W, 0))
dest = ROOT / 'public' / 'images' / 'ar-particles.png'
out.save(dest, optimize=True)
print(dest.name, out.size)
