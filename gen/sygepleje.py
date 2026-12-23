# Origo · tegninger til "Sygepleje i billeder" (img/sb-*.svg), dansk og engelsk. Tekst mindst 24 på 800 bred, så den kan læses på en telefon. Kør fra repoets rod: python3 gen/sygepleje.py
import os, sys, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from figur import *
_v = open('gen/vaev.py', encoding='utf-8').read().split('# 1. Tre dele')[0]; exec(_v[_v.index('MK = '):])  # hånden og hjælperne derfra
INK, MUT, RO, GN, BL = '#1C1A17', '#4A463E', '#B5432A', '#2F7D74', '#3E5A9E'
HUD, HM, BIND, BK = '#E9B794', '#D69E79', '#FBF6EA', '#C9BDA4'
def L2(t, x, y, s, z=24, b=0, a='middle', c=INK, h=30): return ''.join(T(x, y + i * h, l, z, b, a, c) for i, l in enumerate(t(s).split('/')))
def ring(x, y, r, c=RO): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}" opacity=".25"/><circle cx="{x}" cy="{y}" r="{r*.52:.0f}" fill="{c}" stroke="#fff" stroke-width="3"/>\n'
def nr(x, y, n, c=INK, r=24): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/>' + T(x, y + 9, str(n), 26, c='#fff')
_n = [0]
def klip(d, ind): _n[0] += 1; return f'<clipPath id="s{_n[0]}"><path d="{d}"/></clipPath><g clip-path="url(#s{_n[0]})">{ind}</g>\n'
def stribe(x0, y0, x1, y1, w): # en bindomgang med kant
    dx, dy = x1 - x0, y1 - y0; l = math.hypot(dx, dy); nx, ny = -dy / l * w / 2, dx / l * w / 2
    return f'<path d="M{x0+nx:.1f} {y0+ny:.1f}L{x1+nx:.1f} {y1+ny:.1f}L{x1-nx:.1f} {y1-ny:.1f}L{x0-nx:.1f} {y0-ny:.1f}Z" fill="{BIND}" stroke="{BK}" stroke-width="3" stroke-linejoin="round"/>'
# 1. Fire bindinger
def bindinger(t):
    w, h, o = 380, 216, ''
    lige = glat([(-30, 66), (120, 62), (260, 62), (410, 66), (410, 152), (260, 156), (120, 156), (-30, 152)])
    kegle = glat([(-30, 84), (90, 82), (220, 62), (410, 34), (410, 184), (220, 156), (90, 136), (-30, 132)])
    A = sti(lige, HUD) + klip(lige, ''.join(stribe(x, 40, x, 180, 62) for x in (188, 191, 194))) + pil('M150 30C176 12 210 12 234 28', ((234, 28, 35),))
    B = sti(lige, HUD) + klip(lige, ''.join(stribe(x - 34, 176, x + 34, 42, 58) for x in range(92, 300, 30))) + pil('M80 26H300', ((300, 26, 0),))
    C = sti(kegle, HUD) + klip(kegle, ''.join(stribe(x - 26, 190, x + 26, 28, 54) + f'<path d="M{x-24} {109}L{x+4} 86L{x+14} 124Z" fill="#E6DCC4" stroke="{BK}" stroke-width="2.5"/>' for x in range(86, 330, 34))) + pil('M70 26H262', ((262, 26, 0),))
    fo = glat([(96, -20), (98, 60), (92, 112), (78, 144), (84, 170), (130, 176), (210, 178), (292, 176), (312, 160), (296, 142), (240, 124), (196, 98), (184, 50), (186, -20)])
    D = sti(fo, HUD) + klip(fo, stribe(60, 30, 220, 30, 40) + stribe(210, 100, 210, 200, 46) + stribe(80, 60, 262, 168, 44) + stribe(70, 160, 230, 52, 44)) + pil('M236 60C286 74 300 92 304 116', ((304, 116, 82),))
    for i, (ind, a, b) in enumerate(((A, '1. Cirkulær|1. Circular', 'Rundt oven i sig selv/Start og afslutning|Round on top of itself/Start and finish'), (B, '2. Spiral|2. Spiral', 'Skråt opad med overlap/Hvor lemmet er lige tykt|Slanting up, overlapping/Where the limb is even'), (C, '3. Spiral med vending|3. Spiral reverse', 'Bindet vendes hver gang/Hvor lemmet bliver tykkere|Folded over each turn/Where the limb widens'), (D, '4. Ottetal|4. Figure of eight', 'Krydser over leddet/Ankel, knæ og albue|Crosses over the joint/Ankle, knee and elbow'))):
        x, y = 14 + i % 2 * 392, 14 + i // 2 * 344; o += felt(f'b{i}', x, y, w, h, ('#E1F0EC', '#E3EAF6', '#F6EBD0', '#EAE6F2')[i], ind) + T(x + 190, y + 252, t(a), 28) + L2(t, x + 190, y + 284, b, 24, c=MUT)
    return o
gem('sb-bindinger', 800, 696, bindinger)
# 2. Tjek efter bandagen
def tjek(t):
    a = HUD; o = '<rect x="14" y="14" width="300" height="640" rx="26" fill="#E1F0EC"/>'
    arm_ = haand((HUD, HM, '#F9E3D2'), True, .3, 420); o += f'<clipPath id="ta"><rect x="14" y="14" width="300" height="640" rx="26"/></clipPath><g clip-path="url(#ta)">' + g(164, 196, 0, 1.34, arm_ + klip('M-60 128H60V330H-60Z', klip('M-36 100L-34 340L34 340L36 100Z', ''.join(stribe(-60, y + 16, 60, y - 16, 34) for y in range(120, 350, 22))))) + ''.join(ring(x, y, 15, GN) for x, y in ((99, 74), (150, 36), (182, 28), (233, 54))) + '</g>'
    R = (('Farve|Colour', 'Bleg eller blå er/et faresignal|Pale or blue is/a warning sign', RO), ('Varme|Warmth', 'Kold hud kan betyde/for lidt blod|Cold skin can mean/too little blood', '#9A6B12'), ('Bevægelse|Movement', 'Kan fingre eller tæer/bevæges som før?|Can fingers or toes/move as before?', GN), ('Følelse|Feeling', 'Snurren eller smerte?/Så løsnes bindet|Tingling or pain?/Then loosen it', BL))
    for i, (x, y, c) in enumerate(R):
        Y = 14 + i * 162; o += f'<rect x="334" y="{Y}" width="452" height="150" rx="22" fill="#fff" stroke="{c}" stroke-width="3"/>' + nr(376, Y + 46, i + 1, c) + T(414, Y + 56, t(x), 30, 1, 'start', c) + L2(t, 414, Y + 92, y, 25, a='start', c=MUT)
    return o
gem('sb-tjek', 800, 668, tjek)
# 3. Blødning
def bloedning(t):
    o = ''
    def saar(x, y): return f'<ellipse cx="{x}" cy="{y}" rx="13" ry="7" fill="{RO}"/>'
    arm_ = glat([(-30, 96), (120, 84), (260, 82), (420, 92), (420, 176), (260, 186), (120, 184), (-30, 172)])
    A = sti(arm_, '#F0C6A6') + f'<rect x="150" y="66" width="104" height="86" rx="12" fill="#fff" stroke="{BK}" stroke-width="3"/><ellipse cx="202" cy="112" rx="24" ry="15" fill="{RO}" opacity=".75"/>' + g(214, 84, 176, .86, haand(MK, True, .95, 220))
    tlf = f'<rect x="138" y="30" width="112" height="196" rx="20" fill="{INK}"/><rect x="148" y="48" width="92" height="150" rx="6" fill="#fff"/>' + T(194, 132, '112', 44, c=RO) + f'<circle cx="194" cy="212" r="7" fill="#fff"/>' + pil('M276 90C296 110 296 146 276 166', ()) + pil('M112 90C92 110 92 146 112 166', ())
    C = sti(arm_, '#F0C6A6') + saar(300, 134) + f'<rect x="132" y="70" width="54" height="128" rx="10" fill="#2B2F45"/><rect x="118" y="58" width="82" height="18" rx="9" fill="#6E675B"/>' + T(159, 40, 'kl. 14.05' if t('a|b') == 'a' else '14:05', 26, c=RO)
    for i, (ind, a, b, bg, c) in enumerate(((A, 'Tryk direkte på såret|Press directly on the wound', 'Brug rent stof, og bliv/ved med at trykke.|Use clean cloth and/keep pressing.', '#F7E4DC', RO), (tlf, 'Ring 112|Call 112', 'Ved kraftig blødning.|If the bleeding is heavy.', '#E3EAF6', BL), (C, 'Årepresse|Tourniquet', 'Kun ved livsfare fra arm/eller ben, når tryk ikke er/nok, og du er oplært./Skriv tiden på.|Only for life-threatening/bleeding from a limb, when/pressure is not enough and/you are trained. Note the time.', '#F6EBD0', '#9A6B12'))):
        y = 14 + i * 268; o += felt(f'c{i}', 14, y, 384, 252, bg, ind) + nr(446, y + 40, i + 1, c) + L2(t, 484, y + 50, a if i else 'Tryk direkte/på såret|Press directly/on the wound', 28, 1, 'start', c, 34) + L2(t, 422, y + (132 if i == 0 else 98), b, 24, a='start', c=MUT, h=32)
    return o
gem('sb-bloedning', 800, 804, bloedning)
# 4. Ro over og under bruddet
def skinne(t):
    o = '<rect x="14" y="14" width="772" height="330" rx="26" fill="#E3EAF6"/>'
    # overarm og underarm med hånd, skinnen under
    ov = glat([(60, 30), (150, 26), (196, 150), (212, 214), (180, 262), (124, 250), (96, 180)]); un = glat([(130, 180), (240, 172), (400, 180), (560, 196), (640, 206), (652, 230), (640, 256), (560, 256), (400, 262), (230, 266), (140, 258)])
    o += '<rect x="112" y="262" width="560" height="22" rx="11" fill="#B08A55"/><rect x="112" y="248" width="560" height="16" rx="8" fill="#FBF6EA" stroke="#C9BDA4" stroke-width="2"/>'
    o += g(700, 230, 90, .55, haand((HUD, HM, '#F9E3D2'), True, .8, 60)) + sti(ov, '#2F7D74') + sti(un, HUD) + f'<path d="M396 200l12 18l-10 12l14 20" stroke="{RO}" stroke-width="6" fill="none" stroke-linejoin="round" stroke-linecap="round"/>'
    for x in (262, 326, 478, 542): o += f'<rect x="{x}" y="166" width="40" height="122" rx="9" fill="{BIND}" stroke="{BK}" stroke-width="3"/>'
    o += ring(168, 218, 32, GN) + ring(616, 230, 30, GN) + T(256, 78, t('Albuen i ro|Elbow kept still'), 27, 1, 'start', GN) + linje('M250 84C212 104 188 140 176 178', GN, 4) + T(700, 134, t('Håndleddet i ro|Wrist kept still'), 27, 1, 'end', GN) + linje('M626 146V192', GN, 4) + T(404, 326, t('Bruddet|The break'), 27, c=RO)
    for i, (a, b, c) in enumerate((('Hold leddet over og under i ro|Keep the joints above and below still', 'i den stilling, der gør mindst ondt|in the position that hurts least', GN), ('Pol hårde kanter|Pad hard edges', 'så skinnen ikke trykker på huden|so the splint does not press on the skin', '#9A6B12'), ('Tjek før og efter|Check before and after', 'farve, varme, bevægelse og følelse|colour, warmth, movement and feeling', BL))):
        y = 392 + i * 86; o += nr(44, y, i + 1, c) + T(84, y + 2, t(a), 28, 1, 'start', c) + T(84, y + 34, t(b), 25, 0, 'start', MUT)
    return o
gem('sb-skinne', 800, 622, skinne)
# 5. Her opstår tryksår
def staa(p): return person((0, -157), 0, ((0, -16), (-8, -16)), ((-4, -146), (-10, -146)), p)
def trykst(t):
    o = '<rect x="14" y="14" width="772" height="270" rx="26" fill="#E1F0EC"/><rect x="40" y="188" width="720" height="44" rx="14" fill="#fff" stroke="#C9BDA4" stroke-width="3"/><rect x="60" y="232" width="16" height="36" fill="#8C8477"/><rect x="724" y="232" width="16" height="36" fill="#8C8477"/><rect x="58" y="164" width="120" height="30" rx="13" fill="#F6EBD0"/>'
    o += f'<g transform="translate(700 166) rotate(-90) scale(1.92)">{staa(2)}</g>\n'
    P = ((124, 172, 'Baghoved|Back of head', 0), (232, 184, 'Skulderblad|Shoulder blade', 0), (292, 186, 'Albue|Elbow', 0), (402, 188, 'Korsben|Sacrum', 1), (684, 184, 'Hæl|Heel', 1))
    for x, y, a, v in P: o += ring(x, y, 24 if v else 17, RO)
    for i, (x, y, a, v) in enumerate(P): o += nr(x, 78 if i % 1 == 0 else 60, i + 1, RO if v else INK, 20) + linje(f'M{x} 100V{y-20}', INK, 2.5)
    for i, (x, y, a, v) in enumerate(P): X, Y = 40 + i % 2 * 390, 330 + i // 2 * 46; o += nr(X + 20, Y - 9, i + 1, RO if v else INK, 19) + T(X + 52, Y, t(a) + (t(' (oftest)| (most often)') if v else ''), 26, v, 'start', RO if v else INK)
    o += nr(450, 413, 6, INK, 19) + T(482, 422, t('Hofte, i sideleje|Hip, lying on the side'), 26, 0, 'start')
    o += f'<rect x="14" y="456" width="772" height="126" rx="22" fill="#F7E4DC"/>' + T(400, 498, t('Tryk på rødmen med en finger|Press the redness with a finger'), 28, c=RO) + L2(t, 400, 534, 'Bliver den ikke hvid, er det et tidligt tegn på tryksår./Aflast stedet, og sig det videre.|If it does not turn white, it is an early sign of a pressure ulcer./Take the pressure off and tell someone.', 24, c=MUT)
    return o
gem('sb-tryksteder', 800, 596, trykst)
# 6. Fire feberforløb i Celsius
def feber(t):
    o = ''; k = (('Kontinuerlig|Continuous', 'Høj hele døgnet|High day and night', [39.4, 39.7, 39.3, 39.8, 39.4, 39.8, 39.5, 39.7], RO), ('Remitterende|Remittent', 'Svinger, men bliver ikke normal|Varies, never normal', [38.2, 39.8, 38.3, 40, 38.1, 39.7, 38.3, 39.9], '#9A6B12'), ('Intermitterende|Intermittent', 'Er normal ind imellem|Normal in between', [37, 39.8, 36.9, 37, 39.9, 36.8, 37, 39.7], BL), ('Krise|Crisis', 'Pludseligt fald|Sudden fall', [38.6, 39.6, 39.8, 39.7, 39.9, 37.2, 36.9, 36.9], GN))
    for i, (a, b, d, c) in enumerate(k):
        x, y = 14 + i % 2 * 392, 14 + i // 2 * 336; Y = lambda v: 24 + (40.4 - v) * 46
        ind = '<rect width="380" height="232" fill="#fff"/>' + f'<rect x="58" y="{Y(37.5):.0f}" width="322" height="{Y(36.4)-Y(37.5):.0f}" fill="#E1F0EC"/>' + ''.join(f'<path d="M58 {Y(v):.0f}H380" stroke="#E3DCCD" stroke-width="2"/>' + T(50, Y(v) + 8, str(v), 24, 0, 'end', MUT) for v in (37, 38, 39, 40))
        pk = [(80 + j * 40, Y(v)) for j, v in enumerate(d)]; ind += linje('M' + 'L'.join(f'{p[0]} {p[1]:.1f}' for p in pk), c, 6) + ''.join(f'<circle cx="{p[0]}" cy="{p[1]:.1f}" r="7" fill="{c}"/>' for p in pk)
        o += felt(f'f{i}', x, y, 380, 232, '#fff', ind) + f'<rect x="{x}" y="{y}" width="380" height="232" rx="22" fill="none" stroke="#D8D0C0" stroke-width="3"/>' + T(x + 190, y + 268, t(a), 28, c=c) + T(x + 190, y + 300, t(b), 24, 0, c=MUT)
    return o + T(400, 704, t('Temperatur i °C over flere dage. Det grønne bånd er normalt.|Temperature in °C over several days. The green band is normal.'), 24, 0, c=MUT)
gem('sb-feber', 800, 726, feber)
