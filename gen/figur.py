# Origo · tegnemotor: mennesker med rigtige former i stedet for stregmænd. En stilling beskrives med hofte, kroppens hældning og hvor hænder og fødder er.
# Alt er set fra siden, og figuren kigger mod højre. Længder er faste, så kroppen altid har de samme proportioner.
import math
L = dict(torso=84, hals=15, oarm=47, uarm=43, laar=72, skin=70, fod=33)
P = [ # hud, skygge på hud, hår, trøje, trøje-skygge, bukser, bukse-skygge, sko
 dict(hud='#E9B794', hudm='#D69E79', haar='#4A2F23', tr='#2F7D74', trm='#256760', bu='#27324A', bum='#1D2638', sko='#F3EEE3', stil='kort'),
 dict(hud='#8D5A3C', hudm='#77492F', haar='#1E1714', tr='#E8A33D', trm='#CF8A27', bu='#3E4C74', bum='#303C5E', sko='#FFFFFF', stil='knold'),
 dict(hud='#F0C6A6', hudm='#DEAC89', haar='#C9C4BC', tr='#3E5A9E', trm='#334B86', bu='#4A4743', bum='#3A3734', sko='#E9E2D4', stil='graa'),
 dict(hud='#D79F76', hudm='#C0885F', haar='#2A1C18', tr='#D9654A', trm='#BF5239', bu='#2F3E3C', bum='#24302E', sko='#F3EEE3', stil='hale'),
 dict(hud='#B97F57', hudm='#A26C46', haar='#201815', tr='#7A5EA8', trm='#674E91', bu='#2B2F45', bum='#212437', sko='#F6F1E7', stil='skaeg'),
 dict(hud='#F2CDB2', hudm='#E0B393', haar='#D8D3CB', tr='#4F8F6B', trm='#407757', bu='#5A4A5E', bum='#493B4D', sko='#F3EEE3', stil='graaknold')]
GLOD = '#FF6B3D'
rad = math.radians
def pol(o, vink, l): return (o[0] + math.sin(rad(vink)) * l, o[1] - math.cos(rad(vink)) * l) # 0 = op, 90 = højre
def ik(a, b, l1, l2, side): # leddet mellem a og b; side 1/-1 afgør, hvilken vej det bøjer
    dx, dy = b[0] - a[0], b[1] - a[1]; d = max(1e-6, math.hypot(dx, dy)); m = l1 + l2 - .5
    if d > m: b = (a[0] + dx / d * m, a[1] + dy / d * m); dx, dy = b[0] - a[0], b[1] - a[1]; d = m
    d = max(d, abs(l1 - l2) + 1); x = (l1 * l1 - l2 * l2 + d * d) / (2 * d); h = math.sqrt(max(0, l1 * l1 - x * x)); ux, uy = dx / d, dy / d
    return (a[0] + ux * x - uy * h * side, a[1] + uy * x + ux * h * side), b
def glat(pk, luk=True): # Catmull-Rom til bløde kurver
    n = len(pk); s = f'M{pk[0][0]:.1f} {pk[0][1]:.1f}'
    for i in range(n if luk else n - 1):
        g = lambda k: pk[k % n] if luk else pk[max(0, min(n - 1, k))]
        a, b, c, d = g(i - 1), g(i), g(i + 1), g(i + 2)
        s += f'C{b[0]+(c[0]-a[0])/6:.1f} {b[1]+(c[1]-a[1])/6:.1f} {c[0]-(d[0]-b[0])/6:.1f} {c[1]-(d[1]-b[1])/6:.1f} {c[0]:.1f} {c[1]:.1f}'
    return s + ('Z' if luk else '')
def sti(d, f, o=1, x=''): return f'<path d="{d}" fill="{f}"{f" opacity=\"{o}\"" if o != 1 else ""}{x}/>\n'
def lem(a, b, v, h, f, o=1): # v og h: halve bredder langs lemmet på venstre og højre side, fra a til b
    dx, dy = b[0] - a[0], b[1] - a[1]; d = math.hypot(dx, dy) or 1; ux, uy = dx / d, dy / d; nx, ny = uy, -ux
    pkt = lambda t, w: (a[0] + dx * t + nx * w, a[1] + dy * t + ny * w); n = len(v)
    A = [pkt(i / (n - 1), v[i]) for i in range(n)]; Bb = [pkt(i / (n - 1), -h[i]) for i in range(n)][::-1]
    e1 = (b[0] + ux * (v[-1] + h[-1]) / 2 * .9, b[1] + uy * (v[-1] + h[-1]) / 2 * .9); e0 = (a[0] - ux * (v[0] + h[0]) / 2 * .9, a[1] - uy * (v[0] + h[0]) / 2 * .9)
    return sti(glat(A + [e1] + Bb + [e0]), f, o)
def mel(a, b, t): return (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)
def rot(o, vink): c, s = math.cos(rad(vink)), math.sin(rad(vink)); return lambda x, y: (o[0] + x * c - y * s, o[1] + x * s + y * c)

def fod(ank, vink, p, m): # vink: 0 = flad mod højre
    q = rot(ank, vink); f = '#D8D0C0' if m else p['sko']
    return sti(glat([q(-11, -6), q(-13, 8), q(-10, 14), q(8, 14), q(26, 14), q(29, 8), q(20, 1), q(9, -5)]), f) + sti(glat([q(-13, 11), q(-11, 16), q(8, 16), q(27, 16), q(29, 11), q(8, 12.5)]), '#D9654A' if not m else '#B9553F')
def haand(h, retn, p, m):
    q = rot(h, retn); return sti(glat([q(-6, -4), q(-6, 5), q(2, 7), q(9, 5), q(10, -1), q(4, -6)]), p['hudm'] if m else p['hud'])
def ben(hofte, ank, side, p, m, glo, fv, lange=True, helt=None):
    knae, ank = ik(hofte, ank, L['laar'], L['skin'], side); b, bm = p['bu'], p['bum']; f = bm if m else b
    fv = fv if fv is not None else 0; o = fod(ank, fv, p, m)
    # side -1: knæet peger fremad (mod højre), så forsiden er på den ene side
    fr, ba = ([15, 17, 15, 10.5], [14, 14, 12, 10]), ([10, 9, 8, 6.5], [10, 15, 10.5, 6.5])
    sk = f if lange else (p['hudm'] if m else p['hud'])
    o += lem(knae, ank, ba[0], ba[1], sk) + lem(hofte, knae, fr[0], fr[1], f)
    if not m:
        if 'laar' in glo: o += lem(mel(hofte, knae, .16), mel(hofte, knae, .9), [7, 11, 9, 4], [1, 2, 2, 2], GLOD, .85)
        if 'baglaar' in glo: o += lem(mel(hofte, knae, .16), mel(hofte, knae, .9), [1, 0, 0, 2], [6, 11, 9, 4], GLOD, .85)
        if 'laeg' in glo: o += lem(mel(knae, ank, .1), mel(knae, ank, .66), [0, 0, 1, 1], [5, 12, 8, 2], GLOD, .85)
        o += lem(mel(knae, ank, .93), ank, [6, 6, 6], [6, 6, 6], p['hudm'], .55) if not lange else ''
    return o
def arm(sk, hd, side, p, m, glo, vaegt=None):
    alb, hd = ik(sk, hd, L['oarm'], L['uarm'], side); h, t = (p['hudm'], p['trm']) if m else (p['hud'], p['tr'])
    r = math.degrees(math.atan2(hd[1] - alb[1], hd[0] - alb[0])); o = ''
    if vaegt and m: o += vaegt(hd)
    o += lem(alb, hd, [8, 8.5, 6.5, 5], [8, 8.5, 6.5, 5], h) + haand(hd, r, p, m) + lem(sk, alb, [10, 10.5, 9.5, 8], [10, 10.5, 9.5, 8], h) + lem(sk, mel(sk, alb, .56), [11.5, 12.5, 12], [11.5, 12.5, 12], t)
    if not m:
        if 'biceps' in glo: o += lem(mel(sk, alb, .3), mel(sk, alb, .92), [4, 7, 3], [1, 1, 1], GLOD, .85)
        if 'triceps' in glo: o += lem(mel(sk, alb, .25), mel(sk, alb, .92), [1, 1, 1], [4, 7.5, 3], GLOD, .85)
        if 'skulder' in glo: o += f'<ellipse cx="{sk[0]:.1f}" cy="{sk[1]:.1f}" rx="13" ry="12" fill="{GLOD}" opacity=".85"/>\n'
        if vaegt: o += vaegt(hd) + haand(hd, r, p, m)
    return o
def hoved(ha, vink, p):
    q = rot(ha, vink); H, hm, hr, st = p['hud'], p['hudm'], p['haar'], p['stil']; o = ''
    if st == 'hale': o += sti(glat([q(-14, -28), q(-30, -26), q(-37, -10), q(-33, 6), q(-28, -6), q(-20, -14)]), hr)
    if st in ('knold', 'graaknold'): c = q(-17, -40); o += f'<circle cx="{c[0]:.1f}" cy="{c[1]:.1f}" r="10" fill="{hr}"/>\n'
    o += sti(glat([q(-9, 6), q(-9, -10), q(7, -10), q(8, 6)]), hm) # hals
    # ansigt i profil: pande, næse, mund, hage, kæbe, nakke
    o += sti(glat([q(-2, -46), q(12, -41), q(17, -31), q(18.5, -27), q(23, -20), q(18, -17), q(17.5, -12), q(15, -5), q(7, -3), q(-4, -7), q(-15, -14), q(-17, -30), q(-12, -42)]), H)
    kort = [q(-1, -49), q(13, -45), q(18, -35), q(9, -35), q(3, -29), q(0, -22), q(-5, -20), q(-8, -13), q(-15, -10), q(-20, -20), q(-20, -34), q(-13, -45)]
    o += sti(glat(kort), hr)
    if st == 'skaeg': o += sti(glat([q(1, -20), q(8, -13), q(17, -14), q(18, -8), q(13, -1), q(4, -1), q(-5, -7)]), hr)
    e = q(-3, -22); y = q(12, -26); o += f'<ellipse cx="{e[0]:.1f}" cy="{e[1]:.1f}" rx="4" ry="5" fill="{hm}"/><circle cx="{y[0]:.1f}" cy="{y[1]:.1f}" r="1.9" fill="#2A1C18"/>\n'
    if st != 'skaeg': a, b, c = q(11, -12), q(14, -10), q(17, -12.5); o += f'<path d="M{a[0]:.1f} {a[1]:.1f}Q{b[0]:.1f} {b[1]:.1f} {c[0]:.1f} {c[1]:.1f}" stroke="#8A4A38" stroke-width="1.8" fill="none" stroke-linecap="round"/>\n'
    return o
def krop(hofte, vink, p, glo):
    q = rot(hofte, vink); T = L['torso']
    o = sti(glat([q(-17, -14), q(-20, 2), q(-15, 14), q(2, 17), q(15, 11), q(16, -4), q(13, -16)]), p['bu'])
    o += sti(glat([q(-15, -4), q(-13, -26), q(-18, -52), q(-17, -T + 6), q(-8, -T - 9), q(7, -T - 8), q(17, -T + 8), q(20, -T + 26), q(16, -34), q(15, -4), q(0, 0)]), p['tr'])
    o += sti(glat([q(-15, -4), q(-13, -26), q(-18, -52), q(-17, -T + 6), q(-12, -T + 10), q(-9, -50), q(-6, -26), q(-6, -2)]), p['trm'], .7)
    G = {'mave': [q(6, -8), q(5, -30), q(9, -48), q(16, -44), q(15, -28), q(14, -8)], 'ryg': [q(-14, -10), q(-13, -28), q(-17, -50), q(-16, -T + 10), q(-8, -T + 14), q(-7, -46), q(-5, -26), q(-6, -10)],
         'oevryg': [q(-17, -46), q(-17, -T + 6), q(-8, -T + 2), q(-6, -60), q(-9, -46)], 'bryst': [q(4, -T + 12), q(16, -T + 10), q(19, -T + 24), q(14, -T + 36), q(5, -T + 30)], 'balde': [q(-18, -10), q(-21, 3), q(-14, 14), q(-3, 12), q(-4, -4)]}
    for k, pk in G.items():
        if k in glo: o += sti(glat(pk), GLOD, .85)
    return o
def person(hofte, vink, fodder, haender, p=0, glo=(), nik=0, ben_side=(-1, -1), arm_side=(1, 1), fv=(0, 0), vaegt=None, lange=True, laegop=''):
    """fodder = (nær ankel, fjern ankel); haender = (nær, fjern)"""
    p = P[p] if isinstance(p, int) else p; sk = pol(hofte, vink, L['torso'] - 6); q = rot(hofte, vink); hb = q(1, -L['torso'] - 12); o = ''
    if haender[1]: o += arm(sk, haender[1], arm_side[1], p, True, glo, vaegt)
    o += ben(hofte, fodder[1], ben_side[1], p, True, glo, fv[1], lange) + krop(hofte, vink, p, glo) + ben(hofte, fodder[0], ben_side[0], p, False, glo, fv[0], lange)
    if 'balde' in glo: o += sti(glat([q(-18, -10), q(-21, 3), q(-14, 14), q(-3, 11), q(-5, -4)]), GLOD, .85)
    o += hoved(hb, vink * .55 + nik if abs(vink) < 60 else vink + nik, p) + laegop
    if haender[0]: o += arm(sk, haender[0], arm_side[0], p, False, glo, vaegt)
    return o
def haandvaegt(h): return f'<g transform="translate({h[0]:.1f} {h[1]:.1f})"><rect x="-19" y="-3.5" width="38" height="7" rx="3" fill="#6E675B"/><rect x="-24" y="-12" width="10" height="24" rx="4" fill="#2A2824"/><rect x="14" y="-12" width="10" height="24" rx="4" fill="#2A2824"/></g>\n'
def skygge(x, y, rx): return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="7" fill="#1C1A17" opacity=".13"/>\n'
