"""Build the hero's particle portrait maps from the authentic portrait.

Usage:  python -I scripts/particle-portrait.py <cut-out RGBA png> [keep 0..1 of the figure's height, from the top]
The input is the portrait with its background removed (for example with rembg). Nothing about the
face is redrawn or retouched: every map below is measured from the photograph's own pixels.

Writes public/images/ar-particles-colour.webp (lossy): the photo's own RGB, for a touch of true colour,
and public/images/ar-particles.webp (lossless), two panels side by side, both the same size as the colour:
  1. R density  how many particles land here (brightness, edges, silhouette rim; bust fades out)
     G edge     local contrast / contour strength (eyes, brows, spectacles, beard, lapels)
     B face     1 inside the head, falling to 0 below the shoulders
  2. R depth    a rough depth proxy: nearer the face centre and lit = nearer the viewer
     G lum      luminance inside the figure (contrast-stretched, not equalised, so dark features stay dark)
     B shadow   how deep in shadow the pixel sits relative to its neighbourhood
The panels are opaque so the browser never premultiplies the data away.

Also writes public/images/ar-portrait-static.webp, the cut-out portrait used when WebGL is unavailable.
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
src.thumbnail((480, 480))
W, H = src.size
alpha = src.getchannel('A').filter(ImageFilter.GaussianBlur(0.6))
solid = alpha.point(lambda a: 255 if a > 128 else 0)

grey = src.convert('RGB').convert('L')
lum = ImageOps.autocontrast(grey, cutoff=1)

# Contours: fine edges (eyes, spectacles, beard) and local contrast against a blurred neighbourhood.
fine = lum.filter(ImageFilter.FIND_EDGES).filter(ImageFilter.GaussianBlur(0.7))
local = ImageChops.difference(lum, lum.filter(ImageFilter.GaussianBlur(6)))
edge = ImageOps.autocontrast(ImageChops.add(fine, local), cutoff=2)
shadow = ImageOps.autocontrast(ImageChops.subtract(lum.filter(ImageFilter.GaussianBlur(10)), lum), cutoff=2)
rim = alpha.filter(ImageFilter.FIND_EDGES).filter(ImageFilter.MaxFilter(3))

# Where the head ends: the first row (from the top) where the silhouette widens past 62% of its
# widest, i.e. the shoulders. Found from the mask, so it works for any portrait.
px = solid.load()
widths = [sum(1 for x in range(W) if px[x, y]) for y in range(H)]
widest = max(widths)
neck = next((y for y in range(int(H * 0.2), H) if widths[y] > widest * 0.62), int(H * 0.45))
face = Image.new('L', (1, H))
for y in range(H):
    k = min(max((y - (neck - H * 0.04)) / (H * 0.1), 0), 1)
    face.putpixel((0, y), int(255 * (1 - k)))
face = ImageChops.multiply(face.resize((W, H)), solid)

# Depth proxy: lit and close to the face's centre line comes forward; the gown's edges recede.
bbox_head = solid.crop((0, 0, W, max(neck, 1))).getbbox() or (0, 0, W, neck)
cx = (bbox_head[0] + bbox_head[2]) / 2
radial = Image.new('L', (W, 1))
for x in range(W):
    radial.putpixel((x, 0), int(255 * max(0.0, 1 - abs(x - cx) / (W * 0.55))))
radial = radial.resize((W, H))
depth = ImageChops.add(ImageChops.multiply(radial, Image.new('L', (W, H), 170)), ImageChops.multiply(lum, Image.new('L', (W, H), 85)))
depth = ImageChops.multiply(depth, solid)

# Density: floor + brightness (curved) + contour detail + silhouette rim. The face multiplier and
# the final adaptive balance are applied in the browser from src/visual-config.js.
d = lum.point(lambda v: int(10 + 245 * (v / 255) ** 1.8))
d = ImageChops.add(d, edge.point(lambda v: int(v * 0.5)))
d = ImageChops.lighter(d, rim.point(lambda v: int(v * 0.5)))

# Fade the lowest part of the bust to nothing.
fade = Image.new('L', (1, H))
for y in range(H):
    k = (y / H - 0.78) / 0.22
    fade.putpixel((0, y), int(255 * (1 - min(max(k, 0), 1)) ** 1.6))
alpha = ImageChops.multiply(alpha, fade.resize((W, H)))
dens = ImageChops.multiply(d, alpha)

out = Image.new('RGB', (W * 2, H))
out.paste(Image.merge('RGB', (dens, ImageChops.multiply(edge, solid), face)), (0, 0))
out.paste(Image.merge('RGB', (depth, ImageChops.multiply(lum, solid), ImageChops.multiply(shadow, solid))), (W, 0))
img = ROOT / 'public' / 'images'
out.save(img / 'ar-particles.webp', 'WEBP', lossless=True, method=6)
src.convert('RGB').save(img / 'ar-particles-colour.webp', 'WEBP', quality=80)
print('ar-particles.webp', out.size, 'neck at', round(neck / H, 2))

# Static fallback (no WebGL): the authentic cut-out, softly faded at the bottom like the particles.
still = src.copy()
still.putalpha(alpha)
still.save(ROOT / 'public' / 'images' / 'ar-portrait-static.webp', 'WEBP', quality=82)
