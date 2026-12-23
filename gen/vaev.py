# Origo · tegninger til kapitlet "Væv og greb" (img/vg-*.svg og img/fl-greb.svg). Egne former. Kør fra repoets rod: python3 gen/vaev.py
import os, sys, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from figur import glat, sti
MK = ('#B97F57', '#A26C46', '#E9C7AC'); LY = ('#E9B794', '#D69E79', '#F9E3D2'); GL = '#FF6B3D'
def linje(d, c, w, x=''): return f'<path d="{d}" stroke="{c}" stroke-width="{w}" fill="none" stroke-linecap="round" stroke-linejoin="round"{x}/>'
def haand(p, ryg=True, saml=0, arm=150, prik=None):
    """Hånd set ovenfra, fingrene peger op, håndled i (0, 110). ryg: håndryg, ellers håndflade. saml: 0 = let spredt, 1 = samlet."""
    h, m, n = p; s = 1 - saml * .8; o = ''
    F = [(-39, -4, -39 - 20 * s, -78, 21), (-14, -16, -14 - 7 * s, -112, 23), (12, -17, 12 + 6 * s, -118, 23), (37, -8, 37 + 18 * s, -100, 22)]
    o += sti(glat([(-34, 92), (-31, 150), (-34, 110 + arm), (34, 110 + arm), (31, 150), (34, 92)]), h)
    tom = (46, 50, 88 - 26 * saml, -8 - 8 * saml, 26)
    for x0, y0, x1, y1, w in F + [tom]: o += linje(f'M{x0} {y0+26}L{x1} {y1}', h, w)
    o += sti(glat([(-50, -4), (-30, -22), (0, -28), (30, -24), (49, -8), (54, 30), (40, 76), (34, 104), (-34, 104), (-44, 70), (-53, 30)]), h)
    for (x0, y0, x1, y1, w), (a0, b0, a1, b1, w2) in zip(F, F[1:]): x, y = (x0 + a0) / 2, (y0 + b0) / 2; o += linje(f'M{x:.0f} {y-2:.0f}l{(x1-x0+a1-a0)*.06:.1f} -20', m, 4)
    if ryg:
        for x0, y0, x1, y1, w in F + [tom]:
            dx, dy = x1 - x0, y1 - y0 - 26; L = (dx*dx + dy*dy) ** .5; import math
            o += f'<ellipse cx="{x1}" cy="{y1}" rx="{w*.27:.1f}" ry="{w*.38:.1f}" fill="{n}" transform="rotate({math.degrees(math.atan2(dx, -dy)):.0f} {x1} {y1})"/>'
            kx, ky = x0 + dx * .56, y0 + 26 + dy * .56; o += linje(f'M{kx-w*.26:.1f} {ky:.1f}q{w*.26:.1f} 4 {w*.52:.1f} 0', m, 2.6)
    else:
        o += linje('M-44 26C-20 10 18 14 40 -2M-46 44C-14 34 14 40 30 66M34 96C14 76 14 48 44 34', m, 3.4)
        for x0, y0, x1, y1, w in F:
            for t in (.3, .62): kx, ky = x0 + (x1 - x0) * t, y0 + 26 + (y1 - y0 - 26) * t; o += linje(f'M{kx-w*.3:.1f} {ky:.1f}h{w*.6:.1f}', m, 2.6)
    if prik == 'fing': o += ''.join(f'<circle cx="{f[2]}" cy="{f[3]+1}" r="12" fill="{GL}" opacity=".78"/>' for f in F)
    if prik == 'flad': o += f'<ellipse cx="0" cy="40" rx="42" ry="44" fill="{GL}" opacity=".5"/>'
    if prik == 'ryg': o += f'<ellipse cx="0" cy="26" rx="42" ry="38" fill="{GL}" opacity=".5"/>'
    return o
def g(x, y, r, s, ind): return f'<g transform="translate({x} {y}) rotate({r}) scale({s})">{ind}</g>\n'
def pil(d, h): # kurve og hoved: (x, y, vinkel)
    return linje(d, '#1C1A17', 6) + ''.join(f'<path d="M-13 -10L4 0L-13 10" transform="translate({x} {y}) rotate({v})" stroke="#1C1A17" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' for x, y, v in h)
def gem(navn, w, h, f):
    for e, i in (('', 0), ('-en', 1)):
        t = lambda s: s.split('|')[i]
        open(f'img/{navn}{e}.svg', 'w', encoding='utf-8').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" font-family="Arial, Helvetica, sans-serif">\n<rect width="{w}" height="{h}" fill="#FBF8F2"/>\n{f(t)}</svg>\n')
T = lambda x, y, s, z=22, b=1, a='middle', c='#1C1A17': f'<text x="{x}" y="{y}" font-size="{z}"{" font-weight=\"bold\"" if b else ""} text-anchor="{a}" fill="{c}">{s}</text>\n'
def felt(i, x, y, w, h, bg, ind): return f'<clipPath id="k{i}"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="22"/></clipPath><g clip-path="url(#k{i})"><rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{bg}"/><g transform="translate({x} {y})">{ind}</g></g>\n'
# 1. Tre dele af hånden
def dele(t):
    o = ''
    for i, (pk, ryg, a, b, bg) in enumerate((('ryg', True, 'Håndryggen|Back of the hand', 'varme og kulde|warmth and cold', '#F3E7DC'), ('fing', False, 'Fingerspidserne|Fingertips', 'form, kanter og strenge|shape, edges and strings', '#E6EFE9'), ('flad', False, 'Hele håndfladen|The whole palm', 'bevægelse og spænding|movement and tension', '#EAE6F2'))):
        x = 14 + i * 262; o += felt(i, x, 14, 248, 322, bg, g(124, 178, 0, 1.12, haand((LY, MK, LY)[i], ryg, .35, 180, pk))) + T(x + 124, 370, t(a), 21) + T(x + 124, 397, t(b), 18, 0, c='#4A463E')
    return o
gem('vg-haand', 800, 414, dele)
# 2. Fire greb: hud set ovenfra
HUD = lambda w, h, c='#F0C6A6': f'<rect width="{w}" height="{h}" fill="{c}"/>'
def fibre(w, h, retn='v', op=.3): return ''.join(linje(f'M{x} -10V{h+10}' if retn == 'v' else f'M-10 {x}H{w+10}', '#C9574A', 7, f' opacity="{op}"') for x in range(18, (w if retn == 'v' else h), 26))
def greb(t):
    w, h = 380, 250; o = ''
    A = HUD(w, h) + fibre(w, h, 'h', .16) + g(230, 125, -90, 1.0, haand(MK, True, .75, 260)) + pil('M34 40H214', ((214, 40, 0),)) + pil('M34 210H214', ((214, 210, 0),))
    rulle = sti(glat([(150, 40), (190, 26), (230, 40), (238, 125), (230, 210), (190, 224), (150, 210), (142, 125)]), '#E3AE8A') + sti(glat([(168, 56), (190, 46), (206, 58), (208, 125), (204, 192), (190, 200), (172, 190), (164, 125)]), '#F9DDC6')
    B = HUD(w, h) + rulle + g(84, 128, 90, .86, haand(MK, True, .9, 200)) + g(296, 122, -90, .86, haand(MK, True, .9, 200)) + pil('M112 44C130 24 154 20 172 28', ((172, 28, 24),)) + pil('M268 208C250 228 226 232 208 224', ((208, 224, 204),))
    C = HUD(w, h) + fibre(w, h, 'h', .42) + g(196, 158, 0, .92, haand(MK, True, .9, 200)) + pil('M92 24V104', ((92, 104, 90), (92, 24, -90))) + pil('M300 24V104', ((300, 104, 90), (300, 24, -90)))
    D = HUD(w, h) + fibre(w, h, 'h', .16) + ''.join(f'<circle cx="196" cy="62" r="{r}" fill="none" stroke="{GL}" stroke-width="4" opacity="{q}"/>' for r, q in ((30, .9), (46, .55), (62, .28))) + g(190, 172, 0, .95, haand(MK, True, 1, 200))
    for i, (ind, a, b) in enumerate(((A, '1. Strygning|1. Stroking', 'lange, rolige strøg|long, calm strokes'), (B, '2. Æltning|2. Kneading', 'løft, klem og slip|lift, squeeze and let go'), (C, '3. På tværs|3. Across', 'små træk på tværs af fibrene|small movements across the fibres'), (D, '4. Stille tryk|4. Still pressure', 'hold trykket, og vent|hold the pressure and wait'))):
        x, y = 14 + i % 2 * 392, 14 + i // 2 * 336; o += felt(i, x, y, w, h, '#fff', ind) + T(x + 190, y + 280, t(a), 23) + T(x + 190, y + 307, t(b), 18, 0, c='#4A463E')
    return o
gem('vg-greb', 800, 678, greb)
# 3. Er det ene ben anderledes? Læggen set bagfra
def ben(t):
    def b(x, s, syg):
        hud, sk = ('#E9B794', '#D69E79') if not syg else ('#E0846C', '#C96A54')
        o = sti(glat([(-46, -10), (-52*s, 70), (-60*s, 130), (-46*s, 210), (-27, 290), (-26, 330), (-34, 356), (34, 356), (26, 330), (27, 290), (44*s, 210), (56*s, 130), (50*s, 70), (46, -10)]), hud)
        o += linje(f'M0 90C-3 130 -3 170 0 196M{-34*s:.0f} 176C-20 214 -10 224 0 232C10 224 20 214 {32*s:.0f} 176', sk, 4) + linje('M-24 14q24 14 48 0', sk, 4) + linje('M-8 262V318M8 262V318', sk, 4)
        return f'<g transform="translate({x} 60)">{o}</g>'
    varme = ''.join(linje(f'M{x} {y}q10 -12 0 -24q-10 -12 0 -24', GL, 6) for x, y in ((432, 190), (652, 190), (432, 270), (652, 270)))
    o = '<rect x="14" y="14" width="772" height="414" rx="22" fill="#E6EFE9"/>' + b(258, 1, 0) + b(542, 1.34, 1) + varme
    o += T(258, 466, t('Som det plejer|As usual'), 22) + T(542, 466, t('Hævet, varmt, rødt eller ømt|Swollen, warm, red or sore'), 22) + T(400, 500, t('Massér ikke. Få det vurderet samme dag.|Do not massage. Have it assessed the same day.'), 21, c='#B23A1E')
    return o
gem('vg-ben', 800, 520, ben)
# 4. Lagene (stillbillede af den bevægelige tegning) og forsidefeltet
K = """import fs from 'fs';
for (const [sprog, e] of [['da', ''], ['en', '-en']]) {
  globalThis.document = { documentElement: { lang: sprog } };
  const { lagSvg } = await import('data:text/javascript;base64,' + Buffer.from(fs.readFileSync('anim/lag.js', 'utf8') + '//' + sprog).toString('base64'));
  fs.writeFileSync(`img/vg-lag${e}.svg`, lagSvg(262).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ') + '\\n');
  if (!e) fs.writeFileSync('img/fl-greb.svg', lagSvg(236).replace(/<g opacity=".*$/s, '</svg>').replace('<svg viewBox="0 88 400 324"', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 118 400 250"') + '\\n');
}"""
subprocess.run(['node', '--input-type=module', '-e', K], check=True)
# 5. Tonus: modstand ved langsom og hurtig bevægelse. Søjlerne viser forskellen og er ikke målinger.
def tonus(t):
    o = ''
    for i, (a, b, l, h, bg, u) in enumerate((('Hypotonus|Hypotonia', 'slap og tung|limp and heavy', 26, 26, '#EAE6F2', 0), ('Normal|Normal', 'giver let efter|yields easily', 58, 62, '#E6EFE9', 0), ('Spasticitet|Spasticity', 'mere, når det går hurtigt|more when you move fast', 84, 200, '#F3E7DC', 1), ('Rigiditet|Rigidity', 'ens hele vejen|the same all the way', 166, 166, '#F3DDD6', 0))):
        x = 14 + i * 196; ind = linje('M20 262H162', '#B9AF9B', 4) + f'<rect x="38" y="{262-l}" width="44" height="{l}" rx="8" fill="#2F7D74"/><rect x="100" y="{262-h}" width="44" height="{h}" rx="8" fill="#E8873D"/>'
        o += felt(i, x, 60, 184, 290, bg, ind) + T(x + 92, 384, t(a), 21) + T(x + 92, 410, t(b), 15, 0, c='#4A463E')
    o += f'<rect x="20" y="22" width="20" height="20" rx="5" fill="#2F7D74"/>' + T(50, 39, t('Langsom bevægelse|Slow movement'), 18, 0, 'start') + f'<rect x="250" y="22" width="20" height="20" rx="5" fill="#E8873D"/>' + T(280, 39, t('Hurtig bevægelse|Fast movement'), 18, 0, 'start') + T(780, 39, t('Søjlen viser modstanden|The bar shows the resistance'), 17, 0, 'end', '#4A463E')
    return o
gem('vg-tonus', 800, 430, tonus)
# 6. Journalnotat trin for trin (kapitlet om journalføring)
def notat(t):
    R = (('Subjektivt|Subjective', 'Det, personen fortæller|What the person tells you', '"Det trækker ned i låret, når jeg sidder."|"It pulls down my thigh when I sit."', '#F3E7DC', '#96590f'), ('Objektivt|Objective', 'Det, du ser, mærker og måler|What you see, feel and measure', 'Øm over lænden. Kan gå på tæer og hæle.|Tender over the low back. Can walk on toes and heels.', '#E6EFE9', '#2f7a53'),
         ('Vurdering|Assessment', 'Det, du tror, det betyder|What you think it means', 'Lændesmerter uden faresignaler i dag.|Low back pain with no warning signs today.', '#EAE6F2', '#674E91'), ('Mål|Goal', 'Det, personen vil kunne|What the person wants to do', 'Sidde en hel film uden pause.|Sit through a whole film without a break.', '#F3E6C4', '#8a6a00'),
         ('Plan|Plan', 'Det, I aftaler|What you agree on', 'Gåture og to øvelser. Ses igen om en uge.|Walks and two exercises. See again in a week.', '#DDE6F3', '#2b6cb0'), ('Udført|Done', 'Det, du gjorde|What you did', 'Øvede begge. Ingen ekstra smerte bagefter.|Practised both. No extra pain afterwards.', '#DCEBE8', '#256760'), ('Evaluering|Evaluation', 'Virkede det?|Did it work?', 'Så en halv film. Fortsætter og øger lidt.|Watched half a film. Continue and increase a little.', '#F3DDD6', '#b5362a'))
    o = linje('M40 60V750', '#D8D0C0', 5)
    for i, (a, b, c, bg, f) in enumerate(R):
        y = 14 + i * 112; o += f'<rect x="78" y="{y}" width="452" height="100" rx="18" fill="{bg}"/><circle cx="40" cy="{y+50}" r="26" fill="{f}"/>' + T(40, y + 59, t(a)[0], 26, c='#fff') + T(96, y + 40, t(a), 23, 1, 'start') + T(232, y + 40, t(b), 18, 0, 'start', '#4A463E') + T(96, y + 76, t(c), 18.5, 0, 'start')
    return o
gem('jf-notat', 544, 802, notat)
