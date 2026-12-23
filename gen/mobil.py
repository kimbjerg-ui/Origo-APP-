#!/usr/bin/env python3
"""Telefonudgaver af de anatomiske tegninger: tal på tegningen og store navne ved siden af.
Læser img/d-*.svg (tegning + prikker + navne) og skriver img/<navn>-m.svg. Kør fra repoets rod: python3 gen/mobil.py"""
import base64, glob, io, re, html
from PIL import Image
NAVNE = 'albue bugvaeg hjerte hofte hovedhals kar-lemmer knae knogle led lunger muskler-bag muskler-for nerver-arm nerver-ben organer rygsoejle rygsoejle2 skelet skulder spinalnerve thorax'.split()
W, IW, FS, TX = 1000, 540, 38, 632
def linjer(t, n=18):
    ud, l = [], ''
    for o in t.split():
        if l and len(l) + 1 + len(o) > n: ud.append(l); l = o
        else: l = (l + ' ' + o).strip()
    return ud + [l]
for n in NAVNE:
    for sp in ('', '-en'):
        s = open(f'img/d-{n}{sp}.svg', encoding='utf-8').read()
        x0, y0, w, h = map(float, re.search(r'<image x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"', s).groups())
        im = Image.open(io.BytesIO(base64.b64decode(re.search(r'href="data:image/\w+;base64,([^"]+)', s)[1]))).convert('RGB')
        # billedet er vist uforvrænget midt i feltet
        k = min(w / im.width, h / im.height); ox, oy = x0 + (w - im.width * k) / 2, y0 + (h - im.height * k) / 2; vw, vh = im.width * k, im.height * k
        t = re.sub(r'href="data:[^"]+"', '', s); P = []
        for m in re.finditer(r'<circle cx="([\d.]+)" cy="([\d.]+)"[^>]*/>\s*<text ([^>]*)>([^<]*)</text>', t): P.append([float(m[1]), float(m[2]), html.unescape(m[4]).strip()])
        assert P and len(P) == t.count('<circle'), (n, len(P), t.count('<circle'))
        P.sort(key=lambda p: (p[1], p[0])); q = IW / vw; IH = vh * q
        D = [[(p[0] - ox) * q, (p[1] - oy) * q] for p in P]
        for _ in range(60):  # skub prikker fra hinanden, der ligger oven i hinanden
            for i in range(len(D)):
                for j in range(i):
                    dx, dy = D[i][0] - D[j][0], D[i][1] - D[j][1]; a = (dx * dx + dy * dy) ** .5
                    if a < 46: f = (46 - a) / 2 / (a or 1); dx, dy = (dx, dy) if a else (1, 1); D[i][0] += dx * f; D[i][1] += dy * f; D[j][0] -= dx * f; D[j][1] -= dy * f
        L = [linjer(p[2]) for p in P]; hoej = sum(len(l) * 42 for l in L); luft = max(12, min(34, (IH - 40 - hoej) / len(L))); H = max(IH, hoej + luft * len(L) + 20); y = (H - hoej - luft * (len(L) - 1)) / 2
        b = io.BytesIO(); im.resize((900, round(900 * im.height / im.width)), Image.LANCZOS).save(b, 'WEBP', quality=80)
        iy = (H - IH) / 2; bg = '#%02x%02x%02x' % im.getpixel((6, 6))
        o = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H:.0f}" font-family="Arial, Helvetica, sans-serif" fill="#1C1A17"><rect width="{W}" height="{H:.0f}" fill="#faf7f0"/><rect width="{IW}" height="{H:.0f}" fill="{bg}"/><image x="0" y="{iy:.0f}" width="{IW}" height="{IH:.0f}" href="data:image/webp;base64,{base64.b64encode(b.getvalue()).decode()}"/>'
        prik = lambda cx, cy, i: f'<circle cx="{cx:.0f}" cy="{cy:.0f}" r="21" fill="#1C1A17" stroke="#fff" stroke-width="3"/><text x="{cx:.0f}" y="{cy + 9:.0f}" text-anchor="middle" font-size="26" font-weight="bold" fill="#fff">{i + 1}</text>'
        o += ''.join(prik(min(IW - 24, max(24, d[0])), iy + d[1], i) for i, d in enumerate(D))
        for i, l in enumerate(L):
            o += prik(TX - 48, y + 21, i) + ''.join(f'<text x="{TX - 14}" y="{y + 34 + 42 * j:.0f}" font-size="{min(FS, 700 // max(1, len(a))) if len(a) > 18 else FS}">{html.escape(a)}</text>' for j, a in enumerate(l)); y += len(l) * 42 + luft
        open(f'img/d-{n}{sp}-m.svg', 'w', encoding='utf-8').write(o + '</svg>')
print(len(NAVNE) * 2, 'tegninger')
