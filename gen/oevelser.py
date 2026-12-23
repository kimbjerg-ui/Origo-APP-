# Origo · tegner øvelserne med gen/figur.py. Kør fra repoets rod: python3 gen/oevelser.py
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from figur import *
G = 392 # gulvet
A = G - 16 # ankelhøjde ved fladt fod
def fil(navn, arb, m1, m2, krop, bg='#E6EFE9'):
    for i, e in ((0, ''), (1, '-en')):
        t = lambda x: x.split('|')[i]
        chip = f'<g><circle cx="42" cy="432" r="8" fill="{GLOD}"/><text x="60" y="438" font-size="19" fill="#4A463E">{t(arb)}</text></g>\n'
        lab = ''.join(f'<text x="{x}" y="50" text-anchor="middle" font-size="22" font-weight="bold" fill="#1C1A17">{t(s)}</text>\n' for x, s in ((m1[0], m1[1]), (m2[0], m2[1]) if m2 else (0, '|')) if t(s))
        open(f'img/{navn}{e}.svg', 'w', encoding='utf-8').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 460" font-family="Arial, Helvetica, sans-serif">\n<rect width="800" height="460" fill="#FBF8F2"/>\n<path d="M40 250C20 120 150 70 290 88C420 104 520 60 650 84C780 108 790 240 762 330C745 385 700 {G} 640 {G}H150C80 {G} 52 330 40 250Z" fill="{bg}"/>\n<path d="M24 {G}H776" stroke="#CFC6B4" stroke-width="3" stroke-linecap="round"/>\n{krop}{lab}{chip}</svg>\n')
def pil(x, y=230): return f'<path d="M{x-26} {y}q22 -10 44 0" stroke="#B9AF9B" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M{x+6} {y-13}l15 12l-18 9" stroke="#B9AF9B" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>\n'
def staa(x, p, haender=None, **k): h = (x, A - 141); return person(h, k.pop('vink', 2), ((x + 4, A), (x - 6, A)), haender or ((x + 10, h[1] + 8), (x - 2, h[1] + 8)), p, **k)
def maatte(x, w): return f'<rect x="{x}" y="{G-7}" width="{w}" height="10" rx="5" fill="#8FB8A8"/>\n'
def stol(x): return f'<g fill="#B08A5E"><path d="M{x-6} 214q-2 -8 6 -8h4q6 0 7 7l6 88h-14z"/><rect x="{x+2}" y="{G-92}" width="92" height="13" rx="6"/><path d="M{x+8} {G-82}h11l-3 82h-9zM{x+76} {G-82}h11l3 82h-10z" fill="#8F6E48"/></g>\n'

fil('d-ov-squat', 'Arbejder: forlår og sædemuskler|Works: quadriceps and glutes', (215, 'Start|Start'), (585, 'Bund|Bottom'),
    skygge(215, G, 60) + staa(215, 1, ((262, 182), (256, 184)), arm_side=(1, 1)) + pil(400) + skygge(585, G, 80) + person((540, 316), 34, ((588, A), (578, A)), ((668, 252), (662, 254)), 1, ('laar', 'balde')))
fil('d-ov-lunge', 'Arbejder: forreste lår og sædemuskler|Works: front thigh and glutes', (200, 'Start|Start'), (565, 'Bund|Bottom'),
    skygge(200, G, 60) + staa(200, 3, ((206, 242), (188, 240))) + pil(362) + skygge(565, G, 140) + person((560, 298), 4, ((628, A), (470, A - 6)), ((572, 296), (548, 296)), 3, ('laar', 'balde'), ben_side=(-1, -1), fv=(0, 38)), '#F3E7DC')
fil('d-ov-bridge', 'Arbejder: sædemuskler og baglår|Works: glutes and hamstrings', (210, 'Start|Start'), (590, 'Top|Top'),
    maatte(60, 320) + person((225, 370), -92, ((300, A), (290, A)), ((234, 381), (230, 381)), 0, nik=6, arm_side=(-1, -1)) + pil(405) + maatte(430, 330) + person((590, 318), -122, ((666, A), (654, A)), ((612, 380), (608, 380)), 0, ('balde', 'baglaar'), nik=36, arm_side=(-1, -1)))
fil('d-ov-calf', 'Arbejder: lægmuskler|Works: calf muscles', (215, 'Start|Start'), (585, 'Op på tæer|Up on the toes'),
    skygge(215, G, 60) + staa(215, 4, lange=False) + pil(400) + skygge(592, G, 50) + person((585, A - 163), 2, ((584, A - 22), (574, A - 22)), ((596, A - 155), (584, A - 155)), 4, ('laeg',), fv=(42, 42), lange=False), '#EAE6F2')
fil('d-ov-pushup', 'Arbejder: bryst, skuldre og bagsiden af overarmen|Works: chest, shoulders and back of the upper arm', (210, 'Oppe|Up'), (595, 'Nede|Down'),
    skygge(210, G, 150) + person((186, 326), 70, ((52, A - 4), (48, A - 4)), ((268, 382), (262, 382)), 1, nik=-26, fv=(72, 72), arm_side=(1, 1)) + skygge(590, G, 150) + person((566, 356), 84, ((428, A - 2), (424, A - 2)), ((636, 384), (630, 384)), 1, ('bryst', 'triceps', 'skulder'), nik=-34, fv=(78, 78), arm_side=(1, 1)), '#F6ECD9')
fil('d-ov-row', 'Arbejder: øvre ryg og biceps|Works: upper back and biceps', (215, 'Start|Start'), (585, 'Træk|Pull'),
    ''.join(skygge(x + 10, G, 75) + person((x - 26, 262), 58, ((x + 6, A), (x - 6, A)), hd, 4, gl, vaegt=haandvaegt, nik=-14, arm_side=(1, 1)) for x, hd, gl in ((215, ((262, 300), (254, 302)), ()), (585, ((586, 262), (578, 264)), ('oevryg', 'biceps')))) + pil(400), '#EAE6F2')
fil('d-ov-press', 'Arbejder: skuldre og bagsiden af overarmen|Works: shoulders and back of the upper arm', (215, 'Start|Start'), (585, 'Top|Top'),
    skygge(215, G, 60) + staa(215, 3, ((242, 152), (228, 152)), vaegt=haandvaegt, arm_side=(1, 1)) + pil(400) + skygge(585, G, 60) + staa(585, 3, ((598, 74), (586, 74)), vaegt=haandvaegt, glo=('skulder', 'triceps'), arm_side=(1, 1)), '#F3E7DC')
fil('d-ov-plank', 'Arbejder: mave, balder og skuldre|Works: abdominals, glutes and shoulders', (210, 'Planke|Plank'), (595, 'Lettere: på knæ|Easier: on the knees'),
    maatte(30, 350) + person((186, 338), 80, ((50, A - 2), (46, A - 2)), ((312, 382), (306, 382)), 0, ('mave', 'balde'), nik=-24, fv=(74, 74), arm_side=(1, 1)) + maatte(405, 365) + person((566, 340), 80, ((432, 372), (428, 372)), ((692, 382), (686, 382)), 0, ('mave', 'balde'), nik=-24, fv=(150, 150), ben_side=(-1, -1), arm_side=(1, 1)))
fil('d-ov-birddog', 'Arbejder: ryg, balder og mave|Works: back, glutes and abdominals', (210, 'Start|Start'), (580, 'Modsat arm og ben|Opposite arm and leg'),
    maatte(70, 290) + person((172, 312), 92, ((108, 376), (104, 376)), ((252, 382), (246, 382)), 5, nik=-26, fv=(150, 150), arm_side=(1, 1)) + pil(396) + maatte(440, 280) + person((556, 312), 92, ((414, 302), (490, 376)), ((640, 382), (728, 292)), 5, ('ryg', 'balde', 'baglaar'), nik=-26, fv=(86, 150), arm_side=(1, -1)))
fil('d-ov-deadbug', 'Arbejder: mavemuskler|Works: abdominals', (210, 'Start|Start'), (590, 'Modsat arm og ben|Opposite arm and leg'),
    maatte(60, 310) + person((236, 366), -90, ((304, 300), (296, 302)), ((158, 286), (150, 286)), 4, nik=4, fv=(-10, -10), arm_side=(-1, -1)) + pil(400) + maatte(420, 350) + person((600, 366), -90, ((734, 344), (660, 302)), ((522, 286), (440, 342)), 4, ('mave',), nik=4, fv=(-60, -10), arm_side=(-1, -1)), '#EAE6F2')
fil('d-ov-balance', 'Arbejder: hofte, ankel og fod|Works: hip, ankle and foot', (215, 'Ved et bord|At a counter'), (585, 'Ét ben|One leg'),
    ''.join(f'<path d="M{x+54} {G-116}h96q6 0 6 6v8h-108v-8q0 -6 6 -6z" fill="#B08A5E"/><rect x="{x+64}" y="{G-102}" width="82" height="102" fill="#CDAE84"/>\n' for x in (215, 585)) + skygge(215, G, 60) + staa(215, 2, ((282, 268), (276, 268))) + pil(420) + skygge(585, G, 50) + person((585, A - 141), 2, ((589, A), (606, A - 58)), ((640, 238), (560, 246)), 2, ('balde', 'laeg'), fv=(0, 24)), '#E3EAF3')
fil('d-ov-hamstring', 'Strækker: bagsiden af låret|Stretches: the back of the thigh', (215, 'Start|Start'), (590, 'Læn frem|Lean forward'),
    ''.join(f'<rect x="{x+82}" y="{G-46}" width="74" height="46" rx="6" fill="#B08A5E"/><rect x="{x+78}" y="{G-52}" width="82" height="12" rx="6" fill="#CDAE84"/>\n' + skygge(x, G, 60) + person((x, A - 139), vi, ((x + 112, G - 66), (x - 4, A)), hd, 3, gl, fv=(-62, 0), nik=ni) for x, vi, hd, gl, ni in ((190, 4, ((206, 246), (194, 246)), (), 0), (560, 44, ((640, 268), (634, 270)), ('baglaar',), -6))) + pil(400), '#F3E7DC')
fil('d-ov-stol', 'Arbejder: forlår og sædemuskler|Works: quadriceps and glutes', (215, 'Start|Start'), (590, 'Oppe|Up'),
    stol(140) + skygge(240, G, 90) + person((184, G - 108), 12, ((262, A), (252, A)), ((246, 268), (240, 270)), 2, ('laar',)) + pil(400) + stol(500) + skygge(612, G, 60) + staa(616, 2, glo=('laar', 'balde')), '#E3EAF3')
def gaa(x, p, s, **k): return person((x, A - 134), 5 + s * 5, ((x + 46 + s * 8, A - 4), (x - 50 - s * 16, A - 14 - s * 10)), ((x - 26 - s * 6, A - 150 - s * 20), (x + 52 + s * 4, A - 164 - s * 22)), p, fv=(-16, 48), ben_side=(-1, -1), **k)
fil('d-ov-gang', 'Træner: hjerte, lunger og ben|Trains: heart, lungs and legs', (215, 'Rolig|Easy'), (585, 'Rask|Brisk'), skygge(215, G, 80) + gaa(215, 5, 0) + skygge(585, G, 95) + gaa(585, 5, 1), '#E6EFE9')
def cykel(x):
    hj = lambda c: f'<circle cx="{c}" cy="330" r="58" fill="none" stroke="#3A3734" stroke-width="7"/><circle cx="{c}" cy="330" r="49" fill="none" stroke="#CFC6B4" stroke-width="3"/><circle cx="{c}" cy="330" r="6" fill="#3A3734"/>'
    return hj(x - 112) + hj(x + 118) + f'<path d="M{x-112} 330L{x-34} 228L{x+70} 222L{x-6} 332ZM{x-34} 228L{x-6} 332L{x-112} 330M{x+118} 330L{x+64} 196" fill="none" stroke="#D9654A" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/><path d="M{x+64} 196q4 -12 20 -12h14" fill="none" stroke="#3A3734" stroke-width="7" stroke-linecap="round"/><path d="M{x-34} 228L{x-44} 200" stroke="#6E675B" stroke-width="7"/><path d="M{x-68} 194q22 -8 48 2q-4 10 -26 9q-20 0 -22 -11z" fill="#2A2824"/>\n<circle cx="{x-6}" cy="332" r="17" fill="none" stroke="#3A3734" stroke-width="5"/>\n'
fil('d-ov-cykel', 'Træner: hjerte, lunger og ben uden stød|Trains: heart, lungs and legs without impact', (400, '|'), None, skygge(400, G, 190) + cykel(395) + person((350, 184), 32, ((402, 300), (376, 340)), ((484, 184), (480, 186)), 1, ('laar',), fv=(8, 8), nik=-10), '#F6ECD9')
fil('d-ov-trappe', 'Arbejder: forlår, sædemuskler og kondition|Works: quadriceps, glutes and fitness', (400, '|'), None,
    f'<path d="M330 {G}v-40h88v-42h88v-42h120v124z" fill="#CDAE84"/><path d="M330 {G-40}h88v-42h88v-42h120" fill="none" stroke="#B08A5E" stroke-width="7" stroke-linejoin="round"/><path d="M352 {G-128}L640 {G-268}M372 {G-138}V{G-42}M600 {G-248}V{G-126}" stroke="#8F6E48" stroke-width="7" stroke-linecap="round"/>\n' + person((384, 214), 12, ((442, G - 98), (370, G - 56)), ((446, 214), (356, 206)), 5, ('laar', 'balde'), fv=(0, 12)), '#E3EAF3')
