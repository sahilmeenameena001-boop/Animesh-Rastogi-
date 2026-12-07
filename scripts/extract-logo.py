"""Extract the identity marks from LOGO/ANIMESH RASTOGI.pdf (identity proposal, three directions).

Usage (from the project root):  python -I scripts/extract-logo.py      (needs: pip install pymupdf)
Writes src/marks.js and public/logo/*.svg:
  AR_SERIF   - direction 1, serif "AR" ligature; AR_SERIF_CUTS is its cream counter, applied as a mask
  AR_PEAK    - direction 2, the solid triangular "A"
  AR_LINES   - direction 3, the striped "AR"
  All three share one 60x60 box so MorphSVG can morph between them.
  DISPLAY    - the large display lettering "ANIMESH RASTOGI", one path per letter
  WORDMARK   - the small "ANIMESH RASTOGI" wordmark, one path per letter
  CHAMBERS   - the "CHAMBERS OF" line, one path per letter
"""
import re
import sys
from pathlib import Path

import pymupdf

ROOT = Path(sys.argv[0]).resolve().parent.parent
page = pymupdf.open(ROOT / 'LOGO' / 'ANIMESH RASTOGI.pdf')[0]
D = page.get_drawings()

GREEN = (0.1412, 0.2314, 0.2039)
CREAM = (0.9608, 0.9373, 0.8863)
BRONZE = (0.6588, 0.5412, 0.3882)
IVORY = (0.9686, 0.9725, 0.9608)


def near(c, ref, tol=0.02):
    return c is not None and all(abs(a - b) < tol for a, b in zip(c, ref))


def inside(d, box):
    r = d['rect']
    return r.x0 >= box[0] and r.y0 >= box[1] and r.x1 <= box[2] and r.y1 <= box[3]


def fmt(v):
    s = f'{v:.2f}'.rstrip('0').rstrip('.')
    return '0' if s in ('-0', '') else s


def to_path(draws, fx):
    out = []
    for d in draws:
        cur = None
        for it in d['items']:
            k = it[0]
            if k in ('l', 'c'):
                pts = [fx(x) for x in it[1:]]
                p1 = pts[0]
                if cur is None or abs(cur[0] - p1[0]) > 1e-3 or abs(cur[1] - p1[1]) > 1e-3:
                    if cur is not None:
                        out.append('Z')
                    out.append(f'M{fmt(p1[0])} {fmt(p1[1])}')
                if k == 'l':
                    out.append(f'L{fmt(pts[1][0])} {fmt(pts[1][1])}')
                else:
                    out.append('C' + ' '.join(f'{fmt(x)} {fmt(y)}' for x, y in pts[1:4]))
                cur = pts[-1]
            elif k == 're':
                r = it[1]
                a, b = fx((r.x0, r.y0)), fx((r.x1, r.y1))
                if cur is not None:
                    out.append('Z')
                out.append(f'M{fmt(a[0])} {fmt(a[1])}H{fmt(b[0])}V{fmt(b[1])}H{fmt(a[0])}')
                cur = None
            elif k == 'qu':
                q = it[1]
                pts = [fx((p.x, p.y)) for p in (q.ul, q.ur, q.lr, q.ll)]
                if cur is not None:
                    out.append('Z')
                out.append('M' + 'L'.join(f'{fmt(x)} {fmt(y)}' for x, y in pts))
                cur = None
        out.append('Z')
    return re.sub(r'Z+', 'Z', ''.join(out))


def same_winding(d):
    """Make every subpath wind the same way so overlapping pieces fill solidly (nonzero rule)."""
    out = []
    for sub in re.findall(r'M[^M]*', d):
        sub = sub.rstrip('Z')
        start = [float(v) for v in re.match(r'M(-?[\d.]+) (-?[\d.]+)', sub).groups()]
        segs = []  # (kind, [points...]) where the last point is the segment end
        for k, body in re.findall(r'([LC])([^LC]*)', sub[len(re.match(r'M[^LC]*', sub).group(0)):]):
            nums = [float(v) for v in re.findall(r'-?\d*\.?\d+', body)]
            segs.append((k, [(nums[i], nums[i + 1]) for i in range(0, len(nums), 2)]))
        pts = [tuple(start)] + [s[1][-1] for s in segs]
        area = sum(x0 * y1 - x1 * y0 for (x0, y0), (x1, y1) in zip(pts, pts[1:] + pts[:1]))
        if area < 0:  # reverse the subpath
            rev, cur = [], pts[-1]
            for i in range(len(segs) - 1, -1, -1):
                k, ps = segs[i]
                prev = pts[i]
                rev.append((k, (list(reversed(ps[:-1])) + [prev]) if k == 'C' else [prev]))
            start, segs = cur, rev
        out.append(f'M{fmt(start[0])} {fmt(start[1])}' + ''.join(k + ' '.join(f'{fmt(x)} {fmt(y)}' for x, y in ps) for k, ps in segs) + 'Z')
    return ''.join(out)


def bbox(draws):
    r = pymupdf.Rect(draws[0]['rect'])
    for d in draws[1:]:
        r |= d['rect']
    return r


def fit(draws, size=60, pad=3):
    b = bbox(draws)
    s = (size - 2 * pad) / max(b.width, b.height)
    ox = (size - b.width * s) / 2 - b.x0 * s
    oy = (size - b.height * s) / 2 - b.y0 * s
    return lambda p: (p[0] * s + ox, p[1] * s + oy)


def glyphs(draws):
    """Split a text drawing into letters: subpaths whose x-extents overlap form one glyph."""
    b = bbox(draws)
    d = to_path(draws, lambda p: (p[0] - b.x0, p[1] - b.y0))

    def ext(sub):
        xs = [float(n) for n in re.findall(r'-?\d*\.?\d+', sub)][0::2]
        return min(xs), max(xs)

    out = []
    for x0, x1, sub in sorted(((*ext('M' + s), 'M' + s) for s in d.split('M') if s), key=lambda t: t[0]):
        if out and x0 <= out[-1][1] + 0.3:
            out[-1] = (out[-1][0], max(out[-1][1], x1), out[-1][2] + sub)
        else:
            out.append((x0, x1, sub))
    return [g[2] for g in out], f'0 0 {fmt(b.width)} {fmt(b.height)}'


def mark(box):
    return [d for d in D if near(d.get('fill'), GREEN) and inside(d, box)]


serif_box, peak_box, lines_box = (285, 728, 445, 825), (895, 705, 1025, 825), (1480, 722, 1625, 826)
serif, peak, lines = mark(serif_box), mark(peak_box), mark(lines_box)
cuts = [d for d in D if near(d.get('fill'), CREAM) and inside(d, serif_box)]

display = [d for d in D if near(d.get('fill'), IVORY) and inside(d, (70, 320, 1260, 425))]
word = [d for d in D if d.get('fill') == (0.0, 0.0, 0.0) and inside(d, (815, 850, 1105, 880))]
chambers = [d for d in D if near(d.get('fill'), BRONZE) and inside(d, (890, 830, 1030, 850))]
assert serif and peak and lines and cuts and display and word and chambers, 'unexpected logo structure'

f_serif = fit(serif)
AR_SERIF = same_winding(to_path(serif, f_serif))
AR_SERIF_CUTS = to_path(cuts, f_serif)
AR_PEAK = to_path(peak, fit(peak))
AR_LINES = same_winding(to_path(lines, fit(lines)))
DISPLAY, DISPLAY_VB = glyphs(display)
WORD, WORD_VB = glyphs(word)
CHAMB, CHAMB_VB = glyphs(chambers)

arr = lambda xs: '[\n' + ''.join(f"  '{x}',\n" for x in xs) + ']'
(ROOT / 'src' / 'marks.js').write_text(
    '// Generated by scripts/extract-logo.py from LOGO/ANIMESH RASTOGI.pdf. Do not edit by hand.\n'
    '// The three AR marks share a 60x60 box so MorphSVG can morph between them.\n'
    f"export const AR_SERIF = '{AR_SERIF}';\nexport const AR_SERIF_CUTS = '{AR_SERIF_CUTS}';\n"
    f"export const AR_PEAK = '{AR_PEAK}';\nexport const AR_LINES = '{AR_LINES}';\n"
    f"export const DISPLAY_VIEWBOX = '{DISPLAY_VB}';\nexport const DISPLAY = {arr(DISPLAY)};\n"
    f"export const WORDMARK_VIEWBOX = '{WORD_VB}';\nexport const WORDMARK = {arr(WORD)};\n"
    f"export const CHAMBERS_VIEWBOX = '{CHAMB_VB}';\nexport const CHAMBERS = {arr(CHAMB)};\n",
    encoding='utf-8',
)

out = ROOT / 'public' / 'logo'
out.mkdir(parents=True, exist_ok=True)
svg = lambda vb, body: f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}">{body}</svg>\n'
mask = lambda mid: f'<defs><mask id="{mid}"><rect x="-20" y="-20" width="100" height="100" fill="#fff"/><path fill="#000" d="{AR_SERIF_CUTS}"/></mask></defs>'
(out / 'ar-serif.svg').write_text(svg('0 0 60 60', f'{mask("c")}<path fill="#172c29" mask="url(#c)" d="{AR_SERIF}"/>'))
(out / 'ar-peak.svg').write_text(svg('0 0 60 60', f'<path fill="#172c29" fill-rule="evenodd" d="{AR_PEAK}"/>'))
(out / 'ar-lines.svg').write_text(svg('0 0 60 60', f'<path fill="#172c29" d="{AR_LINES}"/>'))
(ROOT / 'public' / 'favicon.svg').write_text(
    svg('-8 -8 76 76', f'<rect x="-8" y="-8" width="76" height="76" rx="14" fill="#224b46"/><path fill="#eceae3" fill-rule="evenodd" d="{AR_PEAK}"/>')
)
print('serif', len(AR_SERIF), 'peak', len(AR_PEAK), 'lines', len(AR_LINES), 'display', len(DISPLAY), 'word', len(WORD), 'chambers', len(CHAMB))
