# Origo · skemaer lavet om til små scener med mennesker. Teksterne er de samme som før. Kør fra repoets rod: python3 gen/scener.py
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from figur import *
INK, MUT = '#1C1A17', '#6E675B'; B, GR, R, Y = ('#3E5A9E', '#E3EAF6'), ('#2F7D74', '#E1F0EC'), ('#B5432A', '#F7E4DC'), ('#9A6B12', '#F6EBD0')
def svg(navn, h, ti, un, k):
    for i, e in ((0, ''), (1, '-en')):
        g = lambda x: x.split('|')[i] if '|' in x else x
        def t(x, y, s, sz=17, f=INK, b=False, an='middle', lh=None): return ''.join(f'<text x="{x}" y="{y+n*(lh or sz+5)}" text-anchor="{an}" font-size="{sz}" fill="{f}"{" font-weight=\"bold\"" if b else ""}>{l}</text>\n' for n, l in enumerate(g(s).split('~')))
        open(f'img/{navn}{e}.svg', 'w', encoding='utf-8').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 {h}" font-family="Arial, Helvetica, sans-serif" fill="{INK}">\n<rect width="800" height="{h}" fill="#FBF8F2"/>\n<text x="400" y="42" text-anchor="middle" font-family="Georgia, serif" font-size="28" font-weight="bold">{g(ti)}</text>\n' + (t(400, 72, un, 17, MUT) if un else '') + k(t) + '</svg>\n')
def saet(s, x, y, k, spejl=False): return f'<g transform="translate({x} {y}) scale({-k if spejl else k} {k})">{s}</g>\n'
def gulv(a, b, y): return f'<path d="M{a} {y}H{b}" stroke="#CFC6B4" stroke-width="3" stroke-linecap="round"/>\n'
def bund(x, y, w, h, f): return f'<path d="M{x} {y}C{x-6} {y-h*.75} {x+w*.1} {y-h} {x+w*.36} {y-h*.97}C{x+w*.55} {y-h*.94} {x+w*.7} {y-h*1.04} {x+w*.85} {y-h*.92}C{x+w*1.02} {y-h*.78} {x+w*1.01} {y-h*.3} {x+w} {y}Z" fill="{f}"/>\n'
def nr(t, x, y, n, f, r=16): return f'<circle cx="{x}" cy="{y}" r="{r+3}" fill="#FBF8F2"/><circle cx="{x}" cy="{y}" r="{r}" fill="{f}"/>' + t(x, y + 7, str(n), 19, '#fff', True)
def staa(p, hd=((10, -149), (-2, -149)), vink=2, **k): return person((0, -157), vink, ((4, -16), (-6, -16)), hd, p, **k)
def sid(p, hd=((62, -124), (56, -122)), vink=6, **k): return person((0, -108), vink, ((78, -16), (68, -16)), hd, p, **k)
STOL = '<g fill="#B08A5E"><path d="M-50 -178q-2 -8 6 -8h4q6 0 7 7l6 88h-14z"/><rect x="-42" y="-92" width="92" height="13" rx="6"/><path d="M-36 -82h11l-3 82h-9zM32 -82h11l3 82h-10z" fill="#8F6E48"/></g>\n'
def boble(x, y, w, h, c, hale=0, f='#fff'): # hale: x for spidsen, 0 = ingen
    s = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="20" fill="{f}" stroke="{c}" stroke-width="3"/>'
    if hale: b = min(max(hale, x + 34), x + w - 34); s += f'<path d="M{b-13} {y+h-1.5}Q{b-4} {y+h+14} {hale} {y+h+24}Q{b+10} {y+h+14} {b+13} {y+h-1.5}" fill="{f}" stroke="{c}" stroke-width="3" stroke-linejoin="round"/><path d="M{b-11} {y+h-2}h22" stroke="{f}" stroke-width="5"/>'
    return s + '\n'
def lin(x1, y1, x2, y2, f, w=4, x=''): return f'<path d="M{x1} {y1}L{x2} {y2}" stroke="{f}" stroke-width="{w}" stroke-linecap="round" {x}/>\n'
def pilhoved(x, y, v, f, s=12): return f'<path d="M{-s} {-s*.8}L0 0L{-s} {s*.8}" transform="translate({x} {y}) rotate({v})" stroke="{f}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>\n'
def ansigt(p, mund, skaev=False, taler=False): # forfra, midte i (0,0), ca. 110 bredt
    p = P[p]; H, hm, hr = p['hud'], p['hudm'], p['haar']; o = ''
    if p['stil'] in ('knold', 'graaknold'): o += f'<circle cx="0" cy="-74" r="19" fill="{hr}"/>'
    if p['stil'] == 'hale': o += f'<path d="M34 -40C74 -30 66 30 54 52C50 20 44 0 38 -16Z" fill="{hr}"/>'
    o += f'<path d="M-20 40h40v44h-40z" fill="{hm}"/><path d="M-52 104C-50 78 -34 72 -20 70C-10 82 10 82 20 70C34 72 50 78 52 104Z" fill="{p["tr"]}"/><ellipse cx="-49" cy="2" rx="8" ry="13" fill="{hm}"/><ellipse cx="49" cy="2" rx="8" ry="13" fill="{hm}"/>'
    o += sti(glat([(-46, -34), (0, -60), (46, -34), (47, 8), (34, 42), (0, 60), (-34, 42), (-47, 8)]), H) + sti(glat([(-50, -4), (-52, -36), (-30, -62), (2, -69), (34, -60), (53, -34), (50, -4), (42, -26), (18, -38), (-12, -34), (-38, -26)]), hr)
    dy = 0
    o += f'<path d="M-30 -16q9 -7 19 -2" stroke="{hr}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M11 {-18+dy}q10 -5 19 {2+dy/2}" stroke="{hr}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="-20" cy="-3" r="4.6" fill="#2A1C18"/>'
    o += '<circle cx="20" cy="-3" r="4.6" fill="#2A1C18"/>' + f'<path d="M0 0q-7 14 3 16" stroke="{hm}" stroke-width="4" fill="none" stroke-linecap="round"/>'
    return o + f'<path d="{mund}" stroke="#8A4A38" stroke-width="5" fill="{"#8A4A38" if taler else "none"}" stroke-linecap="round" stroke-linejoin="round"/>\n'

def smil(t):
    o = ''
    for n, (f, bg) in enumerate(((R, '#F7E4DC'), (B, '#E3EAF6'), (GR, '#E1F0EC'))): x = 40 + n * 245; o += bund(x, 330, 230, 236, bg)
    o += saet(ansigt(2, 'M-22 26Q-6 38 6 32Q18 28 24 42', True), 155, 214, 1.08) + f'<path d="M196 244q16 8 14 26" stroke="{R[0]}" stroke-width="4" fill="none" stroke-linecap="round"/>' + pilhoved(210, 271, 95, R[0])
    p = P[3]; kr = f'<path d="M370 252C368 232 384 224 400 224C416 224 432 232 430 252L426 330H374Z" fill="{p["tr"]}"/>'
    o += lem((376, 236), (334, 236), [9, 9, 8], [9, 9, 8], p['hud']) + lem((334, 236), (300, 234), [8, 7, 6], [8, 7, 6], p['hud']) + haand((296, 234), 180, p, False) + lem((424, 236), (458, 262), [9, 9, 8], [9, 9, 8], p['hud']) + lem((458, 262), (482, 288), [8, 7, 6], [8, 7, 6], p['hud']) + haand((485, 291), 48, p, False) + kr
    o += lem((380, 236), (356, 236), [13, 12], [13, 12], p['tr']) + lem((420, 236), (442, 251), [13, 12], [13, 12], p['tr']) + saet(ansigt(3, 'M-14 30Q0 36 14 30'), 400, 166, .62) + f'<path d="M500 232v32" stroke="{B[0]}" stroke-width="4" stroke-linecap="round"/>' + pilhoved(500, 266, 90, B[0])
    o += saet(ansigt(4, 'M-15 28Q0 20 15 28Q12 42 0 43Q-12 42 -15 28Z', False, True), 610, 224, .95) + boble(660, 112, 106, 68, GR[0], 664) + f'<path d="M680 136q8 -10 16 0t16 0t16 0t16 0M680 157q8 -10 16 0t16 0t16 0" stroke="{GR[0]}" stroke-width="4" fill="none" stroke-linecap="round"/>'
    for n, (f, a, b) in enumerate(((R, 'Smil|Smile', 'Hænger den ene mundvig?|Does one corner droop?'), (B, 'Stræk|Stretch', 'Falder den ene arm ned?|Does one arm drift down?'), (GR, 'Snak|Speak', 'Er ordene slørede?|Are the words slurred?'))): x = 155 + n * 245; o += t(x, 364, a, 25, f[0], True) + t(x, 392, b, 17)
    return o + f'<rect x="150" y="416" width="500" height="56" rx="28" fill="{R[0]}"/>' + t(400, 452, 'Ét tegn er nok: ring 112 med det samme|One sign is enough: call 112 at once', 22, '#fff', True) + t(400, 504, 'Skriv ned, hvornår personen sidst havde det normalt.|Note when the person was last known to be well.', 16, MUT)
svg('ca-smil', 526, 'Stræk, snak, smil|Stretch, speak, smile', '', smil)

def liggende(p): return person((0, -22), -90, ((140, -14), (136, -14)), ((8, -11), (4, -11)), p, nik=4, fv=(-75, -75), arm_side=(-1, -1))
def knael(p, hd, vink=28): return person((0, -80), vink, ((-62, -16), (-56, -16)), hd, p, fv=(86, 86))
def hjaelp(t):
    o = ''; Yg = (238, 390, 542)
    for y, f in zip(Yg, (R, GR, B)): o += bund(50, y, 320, 138, f[1]) + gulv(50, 370, y)
    o += f'<path d="M270 {Yg[0]-8}l44 -76q6 -9 12 0l44 76q3 8 -6 8h-88q-9 0 -6 -8z" fill="#F0B93A" transform="translate(-4 0)"/>' + t(316, Yg[0] - 18, '!', 48, INK, True) + saet(staa(0, ((52, -214), (-14, -142))), 145, Yg[0], .44)
    o += saet(liggende(4), 210, Yg[1], .62) + saet(knael(3, ((60, -52), (54, -50))), 108, Yg[1], .56)
    tlf = lambda h: f'<rect x="{h[0]-5:.1f}" y="{h[1]-20:.1f}" width="9" height="30" rx="3" fill="#2A2824"/>'
    o += saet(liggende(4), 238, Yg[2], .52) + saet(staa(3, ((26, -262), (30, -190)), vaegt=lambda h: tlf(h) if h[1] < -240 else ''), 118, Yg[2], .44)
    for y, n, f, a, b in ((Yg[0], 1, R, 'Skab sikkerhed|Make it safe', 'Sig stop for fare: trafik, strøm,~ild, vand. Beskyt dig selv først.|Stop the danger: traffic, electricity,~fire, water. Protect yourself first.'), (Yg[1], 2, GR, 'Giv førstehjælp|Give first aid', 'Gå først til dem, der er stille.~Frie luftveje, vejrtrækning,~stop blødning, lejring.|Go first to those who are silent.~Open airway, breathing,~stop bleeding, positioning.'), (Yg[2], 3, B, 'Tilkald hjælp|Call for help', 'Ring 112 og følg vejledningen.~Bliv hos personen, til hjælpen kommer.|Call 112 and follow the guidance.~Stay with the person until help arrives.')):
        o += nr(t, 415, y - 98, n, f[0]) + t(444, y - 90, a, 24, f[0], True, 'start') + t(444, y - 58, b, 17, INK, False, 'start')
    return o + t(400, 588, 'Ved tvivl om alvor: ring 112. Hellere en gang for meget end en gang for lidt.|If in doubt: call 112. Better once too often than once too few.', 16, INK, True)
svg('d-foerstehjaelp', 612, 'Førstehjælpens tre hovedpunkter|The three main points of first aid', 'Rækkefølgen holder dig rolig og dig selv sikker.|The order keeps you calm and safe.', hjaelp)

def seng(x, y, w, ryg=0): # madras med top i y; ryg = hævet rygdel i grader
    o = f'<g stroke="#9A9284" stroke-width="7" stroke-linecap="round"><path d="M{x+18} {y+34}V{y+74}M{x+w-18} {y+34}V{y+74}M{x+4} {y+34}H{x+w-4}"/><path d="M{x} {y-34}V{y+40}M{x+w} {y-22}V{y+40}"/></g><circle cx="{x+18}" cy="{y+78}" r="7" fill="#4A463E"/><circle cx="{x+w-18}" cy="{y+78}" r="7" fill="#4A463E"/><rect x="{x+4}" y="{y}" width="{w-8}" height="28" rx="10" fill="#fff" stroke="#D9D2C3" stroke-width="2"/>'
    return o + '\n'
def pude(x, y, w, h, v=0, f='#C9D9EE'): return f'<rect x="{-w/2}" y="{-h/2}" width="{w}" height="{h}" rx="{h/2.2:.0f}" fill="{f}" stroke="#A9BEDB" stroke-width="2" transform="translate({x} {y}) rotate({v})"/>\n'
def haender(t):
    o = f'<rect x="56" y="96" width="688" height="312" rx="60" fill="#F3EFE3" stroke="#B9AF9B" stroke-width="3" stroke-dasharray="10 9"/>' + t(180, 134, 'Patientens omgivelser|Patient surroundings', 16, MUT) + gulv(90, 710, 384)
    o += f'<path d="M178 384V176H206" stroke="#9A9284" stroke-width="5" fill="none"/><rect x="194" y="178" width="26" height="42" rx="7" fill="#D7E9F2" stroke="#8FC3D6" stroke-width="2"/><path d="M207 220C207 262 270 240 312 278" stroke="#8FC3D6" stroke-width="3" fill="none"/>'
    o += f'<rect x="92" y="308" width="66" height="76" rx="6" fill="#CDAE84"/><path d="M92 342h66" stroke="#B08A5E" stroke-width="3"/><path d="M106 308l3 -24h16l3 24z" fill="#A9D3E3"/>'
    o += seng(226, 306, 260) + pude(266, 292, 62, 24, -8) + saet(person((0, -20), -82, ((140, -12), (136, -12)), ((44, -30), (20, -11)), 5, nik=0, fv=(-75, -75), arm_side=(-1, -1)), 338, 307, .82) + f'<path d="M330 306C336 280 370 276 400 282L472 284Q486 288 484 306Z" fill="#8FB8A8"/>'
    o += f'<path d="M462 340v14" stroke="#9A9284" stroke-width="3"/><path d="M448 354h28l-3 22h-22z" fill="#F0D58A" stroke="#D0AE4A" stroke-width="2"/>'
    o += skygge(560, 384, 40) + saet(staa(3, ((70, -170), (64, -168)), 8), 560, 384, .86, True)
    for x, y, n, f in ((500, 190, 1, B[0]), (250, 216, 2, GR[0]), (430, 372, 3, R[0]), (622, 250, 4, B[0]), (125, 262, 5, GR[0])): o += nr(t, x, y, n, f, 19)
    for n, (f, s) in enumerate(((B, 'Før kontakt med patienten|Before touching the patient'), (GR, 'Før en ren eller steril procedure|Before a clean or sterile procedure'), (R, 'Efter risiko for kropsvæsker|After risk of body fluids'), (B, 'Efter kontakt med patienten|After touching the patient'), (GR, 'Efter kontakt med omgivelserne|After touching the surroundings'))):
        x, y = (80, 444 + n * 40) if n < 3 else (430, 444 + (n - 3) * 40); o += nr(t, x, y, n + 1, f[0]) + t(x + 30, y + 7, s, 18, INK, False, 'start')
    return o
svg('d-fem-oejeblikke', 560, 'De fem øjeblikke for håndhygiejne|The five moments for hand hygiene', 'Før og efter patienten, før rene procedurer, efter kropsvæsker og efter omgivelserne.|Before and after the patient, before clean procedures, after body fluids and surroundings.', haender)

def smitte(t):
    o = ''; import random; r = random.Random(4)
    for n, f in enumerate((R, B, GR)): x = 30 + n * 252; o += bund(x, 330, 236, 226, f[1]) + gulv(x, x + 236, 330)
    o += saet(staa(1, ((68, -186), (2, -150))), 100, 330, .7) + saet(staa(4, ((68, -186), (2, -150))), 198, 330, .7, True) + ''.join(f'<circle cx="{149+dx}" cy="{199+dy}" r="{rr}" fill="{R[0]}"/>' for dx, dy, rr in ((-9, -9, 4), (2, -14, 5), (10, -6, 4), (0, 12, 4), (-14, 5, 3)))
    o += saet(staa(0, ((8, -150), (-4, -149)), 6), 335, 330, .7) + saet(staa(5, ((10, -149), (-2, -149))), 466, 330, .7, True) + ''.join(f'<circle cx="{366+a}" cy="{147+b}" r="{c}" fill="{B[0]}"/>' for a, b, c in ((2, 0, 5), (16, -6, 6), (16, 9, 5), (32, 2, 6), (34, 20, 5), (48, 34, 5), (30, -12, 4), (56, 58, 5)))
    o += saet(staa(3), 590, 330, .7) + saet(staa(2), 734, 330, .7, True) + ''.join(f'<circle cx="{r.uniform(556,756):.0f}" cy="{r.uniform(118,310):.0f}" r="{r.choice((1.8,2.4,3))}" fill="{GR[0]}"/>' for _ in range(46))
    for n, (f, a, b, c) in enumerate(((R, 'Kontakt|Contact', 'hænder, udstyr, overflader|hands, equipment, surfaces', 'Håndhygiejne~Handsker og forklæde~efter behov~Rengør udstyr|Hand hygiene~Gloves and apron~as needed~Clean equipment'), (B, 'Dråber|Droplets', 'hoste, nys, tale. Rækker kort|cough, sneeze, speech. Short range', 'Mundbind og visir~Afstand~Håndhygiejne|Mask and visor~Distance~Hand hygiene'), (GR, 'Luftbåren|Airborne', 'små partikler, bliver i luften|tiny particles, stay in the air', 'Særlige værnemidler~Særligt rum~Følg instruksen|Special protection~Special room~Follow the instructions'))):
        x = 148 + n * 252; o += t(x, 362, a, 23, f[0], True) + t(x, 386, b, 15, MUT) + t(x, 420, 'Forebyggelse|Prevention', 16, f[0], True) + t(x, 444, c, 16)
    return o + t(400, 546, 'Basale hygiejniske principper gælder ved alle patienter.|Standard precautions apply to all patients.', 18, INK, True) + t(400, 572, 'Værnemidler vælges efter, hvilken vej smitten kan tage, og efter arbejdsstedets instruks.|Protection depends on how the infection can spread and on local instructions.', 15, MUT)
svg('d-smittevej', 594, 'Tre smitteveje|Three routes of infection', 'Kontakt, dråber og luft. Hver har sin forebyggelse.|Contact, droplets and air. Each has its own prevention.', smitte)

def komm(t):
    o = bund(40, 420, 720, 300, '#E6EFE9') + gulv(40, 760, 420) + skygge(150, 420, 50) + skygge(650, 420, 50) + saet(staa(3, ((58, -196), (4, -150))), 150, 420, .92) + saet(staa(2, ((10, -149), (-2, -149))), 650, 420, .92, True)
    o += boble(238, 108, 324, 92, B[0], 210) + t(400, 140, 'Budskab|Message', 20, B[0], True) + t(400, 168, 'ord, tonefald, kropssprog|words, tone, body language', 17)
    o += f'<path d="M400 {222}l12 16l18 -10l2 20l22 2l-10 16l26 8l-18 14l20 14l-24 6l6 18l-24 -2l-6 18l-20 -12l-14 16l-12 -16l-20 10l-4 -18l-26 0l8 -18l-22 -8l20 -14l-16 -16l26 -4l-6 -20l24 4z" fill="{R[1]}" stroke="{R[0]}" stroke-width="3" stroke-linejoin="round" transform="translate(-103 -60) scale(1.26 1.12)"/>' + t(400, 254, 'Støj|Noise', 18, R[0], True) + t(400, 276, 'travlhed, smerte,~frygt, sprog|rush, pain,~fear, language', 14, INK, False, 'middle', 18)
    o += f'<path d="M598 372C540 392 270 392 206 372" stroke="{GR[0]}" stroke-width="5" fill="none" stroke-linecap="round"/>' + pilhoved(204, 371, 196, GR[0], 15) + t(400, 372, 'Feedback: "Har jeg forstået dig rigtigt?"|Feedback: "Have I understood you correctly?"', 17, GR[0], True)
    o += t(150, 452, 'Afsender|Sender', 21, B[0], True) + t(150, 476, 'mener noget|means something', 16) + t(650, 452, 'Modtager|Receiver', 21, GR[0], True) + t(650, 476, 'forstår noget|understands something', 16)
    return o + t(400, 512, 'Tjek altid, om budskabet nåede frem, som du mente det.|Always check that the message arrived the way you meant it.', 18, INK, True) + t(400, 540, 'Kroppen siger ofte mere end ordene: blik, tonefald, afstand.|The body often says more than words: gaze, tone, distance.', 16, MUT)
svg('d-kommunikation', 566, 'Kommunikation: sender, budskab, modtager|Communication: sender, message, receiver', 'Det, du mener, er ikke altid det, der bliver forstået.|What you mean is not always what is understood.', komm)

def stress(t):
    o = bund(40, 400, 720, 300, '#F6ECD9') + gulv(40, 760, 400) + '<path d="M352 400L392 326q8 -12 16 0L448 400Z" fill="#8F6E48"/><g transform="rotate(-5 400 318)"><rect x="110" y="310" width="580" height="16" rx="8" fill="#B08A5E"/>'
    kr = lambda x, y, w, s, f: f'<rect x="{x}" y="{y}" width="{w}" height="36" rx="11" fill="{f}"/>' + t(x + w / 2, y + 24, s, 16, '#fff', True)
    o += ''.join(kr(*a, R[0]) for a in ((124, 274, 106, 'arbejde|work'), (234, 274, 92, 'ansvar|duty'), (142, 236, 80, 'tid|time'), (226, 236, 80, 'sorg|grief'), (184, 198, 80, 'uro|worry')))
    o += ''.join(kr(*a, GR[0]) for a in ((462, 274, 82, 'søvn|sleep'), (548, 274, 124, 'indflydelse|influence'), (480, 236, 84, 'støtte|support'), (568, 236, 90, 'pauser|breaks'), (516, 198, 100, 'overblik|overview'))) + '</g>\n'
    o = o.replace('rotate(-5 400 318)', 'rotate(0 400 318)') + saet(person((0, -157), 0, ((14, -16), (-14, -16)), ((60, -226), (-60, -226)), 1, fv=(0, 0), arm_side=(1, -1)), 400, 311, .52)
    o += t(225, 126, 'Krav|Demands', 24, R[0], True) + t(575, 126, 'Ressourcer|Resources', 24, GR[0], True) + t(400, 440, 'Balance = trivsel. Ubalance over tid = stress.|Balance = well-being. Imbalance over time = stress.', 19, INK, True)
    for n, (a, b) in enumerate((('Tegn i kroppen|Signs in the body', 'hjertebanken, spændinger,~dårlig søvn|palpitations, tension,~poor sleep'), ('Tegn i tanker|Signs in thoughts', 'koncentration, glemsomhed,~irritabilitet|concentration, forgetfulness,~irritability'), ('Tegn i adfærd|Signs in behaviour', 'trækker sig, spiser/sover~anderledes|withdraws, eats/sleeps~differently'))): x = 145 + n * 255; o += t(x, 484, a, 18, Y[0], True) + t(x, 508, b, 16)
    return o
svg('d-stress', 556, 'Stress: belastning og ressourcer|Stress: load and resources', 'Stress opstår, når kravene overstiger det, du føler, du kan klare.|Stress arises when demands exceed what you feel you can manage.', stress)

def tyngde(t):
    G = 420; o = bund(40, G, 720, 270, '#E3EAF3') + gulv(40, 760, G)
    o += f'<circle cx="70" cy="112" r="8" fill="{R[0]}"/>' + t(86, 118, 'Tyngdepunkt|Centre of gravity', 15, MUT, an='start') + lin(240, 112, 276, 112, INK, 3, 'stroke-dasharray="6 6"') + t(286, 118, 'Lodlinje|Line of gravity', 15, MUT, an='start') + lin(420, 112, 456, 112, GR[0], 7) + t(466, 118, 'Støtteflade|Base of support', 15, MUT, an='start')
    def pt(x, y, f, x1, x2): return lin(x, y, x, G + 8, f, 3, 'stroke-dasharray="6 7"') + f'<circle cx="{x}" cy="{y}" r="10" fill="{R[0]}" stroke="#fff" stroke-width="3"/>' + lin(x1, G + 12, x2, G + 12, GR[0], 8)
    o += saet(staa(0), 140, G, .92) + pt(148, 268, GR[0], 128, 168)
    o += f'<g transform="rotate(24 398 {G})">' + saet(person((0, -157), 4, ((4, -16), (-6, -16)), ((84, -200), (76, -216)), 3, fv=(0, 0)), 370, G, .92) + '</g>\n' + pt(438, 280, R[0], 360, 399)
    o += saet(person((0, -120), 12, ((58, -16), (-62, -20)), ((60, -170), (66, -176)), 4, fv=(0, 26)), 630, G, .92) + pt(634, 304, GR[0], 562, 712)
    for x, f, a, b in ((140, GR, 'Stabil|Stable', 'lodlinjen er inden for~støttefladen|the line is inside~the base'), (398, R, 'Vælter|Falls', 'lodlinjen er uden for~støttefladen|the line is outside~the base'), (634, GR, 'Mere stabil|More stable', 'bred støtteflade og~lavt tyngdepunkt|wide base and~low centre of gravity')): o += t(x, 460, a, 22, f[0], True) + t(x, 484, b, 16)
    return o
svg('d-tyngdepunkt', 530, 'Tyngdepunkt og støtteflade|Centre of gravity and base of support', 'Lodlinjen fra tyngdepunktet skal falde inden for støttefladen|The line from the centre of gravity must fall inside the base', tyngde)

def loft(t):
    G = 400; k = 1.02; o = ''
    for x0, bx, f, p, hd, vi in ((150, 38, GR, 0, ((44, -178), (40, -178)), 2), (510, 114, R, 0, ((102, -198), (100, -196)), 2)):
        o += bund(x0 - 100, G, 330, 290, f[1]) + gulv(x0 - 100, x0 + 230, G) + skygge(x0, G, 50)
        y = G + (-196 if bx < 60 else -204) * k; kasse = f'<rect x="{x0+bx*k-20}" y="{y-22:.0f}" width="40" height="42" rx="5" fill="#CDAE84" stroke="#8F6E48" stroke-width="3"/><path d="M{x0+bx*k-20} {y-8:.0f}h40" stroke="#8F6E48" stroke-width="3"/>\n'
        o += (saet(staa(p, hd, vi, glo=('ryg',)), x0, G, k) + kasse) + f'<circle cx="{x0}" cy="{G-172*k:.0f}" r="8" fill="{INK}" stroke="#fff" stroke-width="2.5"/>'
        yy = G - 172 * k; X = x0 + bx * k; o += lin(X, y + 24, X, G - 60, f[0], 5) + pilhoved(X, G - 58, 90, f[0], 14) + lin(x0 + 10, yy, X, yy, f[0], 6) + t((x0 + X) / 2 + (4 if bx > 60 else 60), yy + 24, 'arm|arm', 18, f[0], True)
        o += t(X + (34 if bx < 60 else 26), y + 6, 'Last|Load', 16, INK, True, 'start')
    o += t(215, 434, 'Tæt på kroppen|Close to the body', 22, GR[0], True) + t(215, 460, 'Ryg- og benmuskler skal arbejde mindre|Back and leg muscles work less', 16) + t(575, 434, 'Langt fra kroppen|Far from the body', 22, R[0], True) + t(575, 460, 'Ryg- og benmuskler skal arbejde meget mere|Back and leg muscles work much harder', 16)
    return o + t(400, 502, 'Tre gange så lang arm giver tre gange så stort moment, hvis vægten er den samme.|An arm three times as long gives three times the moment if the weight is the same.', 17, INK, True) + t(400, 528, 'Drejningspunktet (sort prik) sidder i lænden.|The pivot (black dot) is in the lower back.', 16, MUT)
svg('d-loft-arm', 554, 'Tæt på eller langt væk|Close or far away', 'Moment = kraft gange arm. Længere arm giver større moment i ryggen.|Moment = force times arm. A longer arm gives a larger moment in the back.', loft)

def samtale(t):
    o = bund(30, 440, 330, 310, '#E6EFE9') + gulv(30, 360, 440) + saet(STOL, 90, 440, .84) + saet(STOL, 300, 440, .84, True) + saet(sid(3, ((60, -146), (56, -122)), 14), 90, 440, .84) + saet(sid(2, ((62, -124), (56, -122))), 300, 440, .84, True)
    o += boble(60, 134, 128, 66, GR[0], 132) + t(124, 173, 'Hvordan ...?|How ...?', 17, GR[0], True) + f'<path d="M206 158q8 -10 16 0" stroke="none" fill="none"/>'
    for n, (f, a, b) in enumerate(((B, 'Åbne spørgsmål|Open questions', '"Fortæl mig, hvordan det har været?"~Ikke kun ja/nej-spørgsmål.|"Tell me, what has it been like?"~Not only yes/no questions.'), (GR, 'Aktiv lytning|Active listening', 'Se på personen, nik, vent,~undgå at afbryde.|Look at the person, nod, wait,~avoid interrupting.'), (B, 'Spejling og opsummering|Reflecting and summarising', '"Hvis jeg forstår dig rigtigt, ...?"~Sig kort det, du har hørt.|"If I understand you correctly, ...?"~Say briefly what you have heard.'), (GR, 'Anerkendelse|Validation', '"Det lyder svært."~Vis, at du har forstået følelsen.|"That sounds hard."~Show that you have understood the feeling.'))):
        y = 130 + n * 88; o += nr(t, 402, y, n + 1, f[0], 18) + t(432, y + 7, a, 21, f[0], True, 'start') + t(432, y + 31, b, 17, INK, False, 'start')
    return o + t(400, 494, 'Undgå: at love for meget, at afvise ("det skal nok gå") og at skynde dig videre.|Avoid: promising too much, dismissing ("it will be fine") and rushing on.', 17, R[0], True)
svg('d-samtale', 524, 'Den gode samtale|The good conversation', 'Fire redskaber, der virker i næsten alle samtaler.|Four tools that work in almost any conversation.', samtale)

def trin(t):
    o = ''; W = 148; x0 = 30; F = [(B, 'Ikke overvejet|Not considering', '"Det er ikke~et problem."|"It is not~a problem."'), (Y, 'Overvejer|Considering', '"Måske,~men ..."|"Maybe,~but ..."'), (R, 'Forbereder|Preparing', '"Hvordan kunne~jeg gøre det?"|"How could~I do it?"'), (GR, 'Handler|Acting', 'Begynder at~ændre vanen|Starts to change~the habit'), (B, 'Fastholder|Maintaining', 'Holder fast, også~når det er svært|Keeps going, even~when it is hard')]
    pos = [staa(1), staa(1, ((24, -232), (2, -150))), person((0, -152), 6, ((34, -20), (-20, -18)), ((40, -170), (-20, -156)), 1, fv=(-8, 14)), person((0, -148), 8, ((48, -19), (-50, -28)), ((-30, -172), (50, -186)), 1, fv=(-16, 46)), person((0, -157), 0, ((4, -16), (-6, -16)), ((40, -304), (-22, -306)), 1, arm_side=(1, -1))]
    for n, (f, a, b) in enumerate(F):
        x = x0 + n * W; y = 440 - n * 46; o += f'<path d="M{x} 550V{y+12}q0 -12 12 -12h{W-10}V550Z" fill="{f[1]}"/><path d="M{x+2} {y}h{W-2}" stroke="{f[0]}" stroke-width="6" stroke-linecap="round"/>' + saet(pos[n], x + 66, y - 2, .5) + t(x + W / 2, y + 34, a, 17, f[0], True) + t(x + W / 2, y + 58, b, 15, INK)
    return o + t(230, 150, 'Man kan rykke frem og tilbage.~Tilbagefald hører med.|You can move back and forth.~Relapse is part of it.', 19, INK, True) + t(400, 584, 'Spørg i stedet for at belære. Hvad er vigtigt for dig? Hvad kunne være et lille første skridt?|Ask instead of lecturing. What matters to you? What could be a small first step?', 16, MUT)
svg('d-forandring', 610, 'Forandringens trin|The stages of change', 'Mennesker er ikke altid klar til at ændre vaner. Mød dem, hvor de er.|People are not always ready to change habits. Meet them where they are.', trin)

def lejring(t):
    o = ''; Q = ((30, 74), (410, 74), (30, 350), (410, 350))
    for x, y in Q: o += f'<rect x="{x}" y="{y}" width="360" height="262" rx="26" fill="#fff"/>'
    fod_ = lambda x, y: f'<path d="M{x} {y}V{y-46}" stroke="#8F6E48" stroke-width="9" stroke-linecap="round"/>'
    x, y = Q[0]; y += 16; o += seng(x + 30, y + 128, 300) + pude(x + 72, y + 114, 66, 24, -6) + saet(person((0, -20), -88, ((140, -13), (136, -13)), ((14, -10), (4, -10)), 2, nik=2, fv=(-88, -88), arm_side=(-1, -1)), x + 158, y + 129, .92) + pude(x + 314, y + 108, 14, 40, 0)
    x, y = Q[1]; y += 16; o += seng(x + 30, y + 128, 300) + f'<path d="M{x+172} {y+124}L{x+92} {y+62}" stroke="#fff" stroke-width="22" stroke-linecap="round"/><path d="M{x+172} {y+124}L{x+92} {y+62}" stroke="#D9D2C3" stroke-width="26" stroke-linecap="round"/><path d="M{x+172} {y+124}L{x+92} {y+62}" stroke="#fff" stroke-width="22" stroke-linecap="round"/>' + pude(x + 98, y + 54, 58, 22, 38) + saet(person((0, -20), -52, ((128, -13), (124, -13)), ((40, -30), (34, -28)), 5, nik=10, fv=(-80, -80), arm_side=(-1, -1)), x + 186, y + 129, .76) + pude(x + 300, y + 108, 14, 40, 0)
    x, y = Q[2]; y += 16; cx, cy = x + 180, y + 104; o += f'<rect x="{x+40}" y="{y+146}" width="280" height="30" rx="11" fill="#FBF8F2" stroke="#D9D2C3" stroke-width="3"/><path d="M{cx+2} {y+146}L{cx+104} {y+146}L{cx+92} {y+88}Q{cx+60} {y+122} {cx+2} {y+146}Z" fill="#C9D9EE" stroke="#A9BEDB" stroke-width="2" stroke-linejoin="round"/>'
    p = P[4]; o += f'<g transform="translate({cx} {cy}) rotate(-30)">' + saet(ansigt(4, 'M-12 30Q0 36 12 30'), 0, -26, .5) + f'<ellipse cx="0" cy="14" rx="78" ry="31" fill="{p["tr"]}"/><path d="M-70 26Q0 58 70 26Q40 46 0 46Q-40 46 -70 26Z" fill="{p["trm"]}"/><ellipse cx="-80" cy="18" rx="15" ry="18" fill="{p["hud"]}"/><ellipse cx="80" cy="18" rx="15" ry="18" fill="{p["hud"]}"/></g>\n'
    o += f'<path d="M{x+92} {y+142}L{x+214} {y+142}M{x+92} {y+142}l104 -60" stroke="{R[0]}" stroke-width="3" stroke-dasharray="6 6" fill="none"/>' + t(x + 76, y + 132, '30°', 18, R[0], True)
    x, y = Q[3]; y += 16; o += seng(x + 30, y + 128, 300) + pude(x + 72, y + 114, 66, 24, -6) + pude(x + 232, y + 117, 78, 24, 0) + saet(person((0, -20), -88, ((134, -37), (130, -37)), ((14, -10), (4, -10)), 0, nik=2, fv=(-84, -84), arm_side=(-1, -1), ben_side=(1, 1)), x + 158, y + 129, .92) + f'<circle cx="{x+284}" cy="{y+108}" r="21" fill="none" stroke="{GR[0]}" stroke-width="3.5" stroke-dasharray="6 5"/>'
    for (x, y), a, b in zip(Q, ('Rygleje|Supine', 'Halvsiddende|Semi-sitting', '30 graders sideleje|30-degree side-lying', 'Fri hæl|Free heel'), ('Pude under hovedet. Støt fødderne.|Pillow under the head. Support the feet.', 'Ryggen hævet. Støt fødderne.|Back raised. Support the feet.', 'Set fra fodenden. Pude i ryggen~og mellem knæene.|Seen from the foot end. Pillow at the~back and between the knees.', 'Lægget på pude, hælen frit i luften.|Calf on a pillow, heel free in the air.')): o += t(x + 22, y + 30, a, 20, INK, True, 'start') + t(x + 22, y + (247 if b[0] != 'S' else 225), b, 15, MUT, False, 'start')
    return o + t(400, 642, 'Skemaet viser principper, ikke en instruktion. Følg altid dit arbejdssteds retningslinjer.|The drawing shows principles, not an instruction. Always follow your workplace guidelines.', 15, MUT)
svg('sy-lejring', 666, 'Fire lejringer|Four positions', '', lejring)
