# Origo · test- og arbejdsstillinger med rigtige menneskefigurer. Kør fra repoets rod: python3 gen/klinik.py
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from figur import *
INK, MUT, BR, GR, BL, RO = '#1C1A17', '#6E675B', '#3b2f2a', '#2F7D74', '#3E5A9E', '#B5432A'
def ud(navn, w, h, titel, note, k):
    for i, e in ((0, ''), (1, '-en')):
        g = lambda x: x.split('|')[i] if '|' in x else x
        def t(x, y, s, sz=25, f=INK, b=False, an='middle'): return f'<text x="{x}" y="{y}" text-anchor="{an}" font-size="{sz}" fill="{f}"{" font-weight=\"bold\"" if b else ""}>{g(s)}</text>\n'
        open(f'img/{navn}{e}.svg', 'w', encoding='utf-8').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" font-family="Arial, Helvetica, sans-serif">\n<rect width="{w}" height="{h}" fill="#FBF8F2"/>\n' + t(w / 2, 60, titel, 38, INK, True) + k(t) + t(w / 2, h - 26, note, 22, MUT) + '</svg>\n')
def saet(s, x, y, k, spejl=False): return f'<g transform="translate({x} {y}) scale({-k if spejl else k} {k})">{s}</g>\n'
def baggrund(x, y, w, h, f): return f'<path d="M{x} {y}C{x-10} {y-h*.7} {x+w*.12} {y-h} {x+w*.35} {y-h*.96}C{x+w*.55} {y-h*.92} {x+w*.7} {y-h*1.04} {x+w*.85} {y-h*.92}C{x+w*1.02} {y-h*.8} {x+w*1.01} {y-h*.3} {x+w} {y}Z" fill="{f}"/>\n'
def gulv(a, b, y): return f'<path d="M{a} {y}H{b}" stroke="#CFC6B4" stroke-width="5" stroke-linecap="round"/>\n'
def nr(t, x, y, n, f=BR): return f'<circle cx="{x}" cy="{y}" r="20" fill="{f}"/>' + t(x, y + 9, str(n), 25, '#fff', True)
def stol(): return '<g fill="#B08A5E"><path d="M-50 -178q-2 -8 6 -8h4q6 0 7 7l6 88h-14z"/><rect x="-42" y="-92" width="92" height="13" rx="6"/><path d="M-36 -82h11l-3 82h-9zM32 -82h11l3 82h-10z" fill="#8F6E48"/></g>\n'
def pilv(x1, y1, x2, y2, f='#B9AF9B'): d = 1 if x2 > x1 else -1; return f'<path d="M{x1} {y1}H{x2}M{x2-16*d} {y2-13}L{x2} {y2}L{x2-16*d} {y2+13}" stroke="{f}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>\n'
sid = lambda p, hd, vink=6, **k: person((0, -108), vink, ((78, -16), (68, -16)), hd, p, **k)

def gang(t):
    p = dict(P[3]); p.update(bu='#23509C', bum='#9DBDE2'); o = baggrund(40, 480, 1320, 380, '#E6EFE9') + gulv(40, 1360, 480)
    F = [((0, -148), ((50, -20), (-50, -28)), ((-34, -160), (46, -172)), (-20, 42)), ((0, -157), ((3, -16), (-36, -54)), ((4, -150), (14, -152)), (0, 38)),
         ((0, -148), ((-50, -28), (50, -20)), ((46, -172), (-34, -160)), (42, -20)), ((0, -157), ((14, -46), (0, -16)), ((10, -151), (0, -150)), (6, 0))]
    for n, (hf, fo, hd, fv) in enumerate(F):
        x = 200 + n * 328; o += skygge(x, 480, 90) + saet(person(hf, 3, fo, hd, p, fv=fv), x, 480, 1.22) + t(x, 524, ['Hælen lander|Heel strike', 'Midt i støtten|Mid-stance', 'Afsæt|Push-off', 'Benet svinger|Leg swings'][n], 26, INK, True) + nr(t, x, 559, n + 1, GR if n < 3 else '#9A6B12')
    o += f'<rect x="60" y="600" width="934" height="56" rx="16" fill="#E1F0EC" stroke="{GR}" stroke-width="3"/><rect x="1010" y="600" width="330" height="56" rx="16" fill="#F6EBD0" stroke="#9A6B12" stroke-width="3"/>'
    return o + t(527, 637, 'Standfase: det mørke ben bærer vægten|Stance phase: the dark leg carries the weight', 25, INK, True) + t(1175, 637, 'Svingfase: benet er frit|Swing phase: leg is free', 25, INK, True)
ud('te-gang', 1400, 730, 'Ét skridt ad gangen: gangens faser|One step at a time: the phases of gait', 'Følg det mørkeblå ben fra 1 til 4.|Follow the dark blue leg from 1 to 4.', gang)

def rss(t):
    o = baggrund(40, 470, 1010, 370, '#E3EAF3') + gulv(40, 1050, 470); X = (200, 535, 850)
    for x in X: o += saet(stol(), x, 470, 1.25)
    o += skygge(270, 470, 100) + saet(sid(2, ((22, -172), (16, -164))), X[0], 470, 1.25)
    o += saet(person((14, -124), 38, ((70, -16), (60, -16)), ((78, -176), (72, -168)), 2, ('laar', 'balde'), nik=-6), X[1], 470, 1.25)
    o += saet(person((76, -157), 2, ((80, -16), (70, -16)), ((97, -219), (91, -211)), 2, ('laar', 'balde')), X[2], 470, 1.25) + pilv(345, 235, 405, 235) + pilv(705, 235, 765, 235)
    for x, n, s in ((230, 1, 'Sid med krydsede arme|Sit, arms crossed'), (590, 2, 'Læn dig frem|Lean forward'), (915, 3, 'Rejs dig helt op|Stand up fully')): o += nr(t, x, 515, n) + t(x, 572, s, 26, INK, True)
    o += f'<rect x="1184" y="146" width="32" height="26" rx="6" fill="{BR}"/><path d="M1272 196l13 -13" stroke="{BR}" stroke-width="12" stroke-linecap="round"/><circle cx="1200" cy="268" r="96" fill="#fff" stroke="{BR}" stroke-width="9"/><path d="M1200 268V188A80 80 0 0 1 1200 348Z" fill="#FF6B3D" opacity=".28"/><path d="M1200 268V340" stroke="{RO}" stroke-width="7" stroke-linecap="round"/><circle cx="1200" cy="268" r="9" fill="{BR}"/>'
    o += ''.join(f'<path d="M1200 184v12" stroke="{BR}" stroke-width="5" transform="rotate({a} 1200 268)"/>' for a in range(0, 360, 30))
    return o + t(1200, 420, '30 sekunder|30 seconds', 30, INK, True) + t(1200, 458, 'Tæl hver hel gang|Count each full stand', 24)
ud('te-rss', 1400, 660, 'Rejse-sætte-sig: hvor mange gange?|Sit-to-stand: how many times?', 'Tegningen viser princippet. Følg altid stedets vejledning.|The drawing shows the principle. Always follow the local guide.', rss)

def maaler(h): return f'<g transform="translate({h[0]:.1f} {h[1]:.1f})"><rect x="-3" y="-15" width="7" height="32" rx="3.5" fill="#3A3734"/><rect x="14" y="-15" width="8" height="32" rx="4" fill="#6E675B"/><path d="M0 -13H18M0 15H18" stroke="#3A3734" stroke-width="5"/><circle cx="10" cy="-29" r="15" fill="#fff" stroke="#3A3734" stroke-width="3.5"/><path d="M10 -29l7 -7" stroke="{RO}" stroke-width="3" stroke-linecap="round"/></g>\n'
def haandkraft(t):
    G = 560; k = 1.6; X = 250; q = lambda x, y: (X + x * k, G + y * k)
    o = baggrund(70, G, 640, 450, '#EAE6F2') + gulv(70, 710, G) + skygge(X + 60, G, 130) + saet(stol(), X, G, k)
    o += saet(person((0, -108), 3, ((78, -16), (68, -16)), ((49, -139), (46, -106)), 4, vaegt=lambda h: maaler(h) if h[1] < -120 else '', arm_side=(1, 1)), X, G, k)
    for (px, py), y, a, b in ((q(74, -168), 162, 'Måleren viser grebets kraft|The gauge shows grip force', 'Spørg om nye skader i hånden først|Ask about recent hand injuries first'), (q(50, -139), 282, 'Håndleddet er næsten lige|The wrist is almost straight', 'Tommelfingeren peger opad|The thumb points upward'), (q(8, -136), 402, 'Albuen er bøjet i en ret vinkel|The elbow is bent at a right angle', 'Overarmen er tæt ved kroppen|The upper arm is close to the body'), (q(106, -6), 522, 'Begge fødder på gulvet|Both feet on the floor', 'Samme stilling næste gang|Same position next time')):
        o += f'<path d="M{px:.0f} {py:.0f}L770 {y}H800" stroke="{MUT}" stroke-width="3" fill="none"/><circle cx="{px:.0f}" cy="{py:.0f}" r="7" fill="{INK}" stroke="#fff" stroke-width="2.5"/>' + t(815, y + 9, a, 28, INK, True, 'start') + t(815, y + 43, b, 24, MUT, False, 'start')
    return o
ud('te-haand', 1380, 640, 'Sådan måles gribestyrke|How grip strength is measured', 'Tegningen viser princippet. Følg altid stedets vejledning.|The drawing shows the principle. Always follow the local guide.', haandkraft)

def tug(t):
    G = 490; o = baggrund(40, G, 1320, 360, '#F6ECD9') + gulv(40, 1360, G) + saet(stol(), 140, G, 1.25) + skygge(200, G, 100) + saet(sid(5, ((62, -124), (56, -122))), 140, G, 1.25)
    o += skygge(560, G, 90) + saet(person((0, -150), 5, ((48, -19), (-52, -30)), ((-28, -170), (52, -180)), 5, fv=(-16, 46)), 560, G, 1.25)
    o += pilv(720, 235, 990, 235, BL) + pilv(990, 300, 720, 300, GR) + f'<path d="M1130 225C1215 225 1215 330 1138 332M1156 314L1136 332L1158 348" stroke="{BL}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M1130 {G-22}V{G+22}" stroke="{RO}" stroke-width="9" stroke-linecap="round"/>'
    for x, y, n, s in ((80, 128, 1, 'Rejs dig|Stand up'), (385, 178, 2, 'Gå frem|Walk out'), (1110, 172, 3, 'Vend om|Turn'), (740, 352, 4, 'Gå tilbage og sæt dig|Walk back and sit')): o += nr(t, x, y, n) + t(x + 30, y + 9, s, 26, INK, True, 'start')
    o += t(1130, G + 52, 'Streg på gulvet|Line on the floor', 24, RO, True) + f'<path d="M190 575H610M750 575H1130M190 561V589M1130 561V589" stroke="{MUT}" stroke-width="4" stroke-linecap="round"/>'
    return o + t(680, 585, '3 meter|3 metres', 28, INK, True)
ud('te-tug', 1400, 670, 'Timed Up and Go: rejs dig, gå, vend, sæt dig|Timed Up and Go: stand, walk, turn, sit', 'Tiden går fra startordet, til personen sidder igen.|Time runs from the start word until the person sits again.', tug)

def bord(t):
    G = 540; k = 1.62; X = 230; q = lambda x, y: (X + x * k, G + y * k)
    kon = '<path d="M-6 -80h12v52h-12z" fill="#6E675B"/><path d="M-40 -12q40 -26 80 0" stroke="#3A3734" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="-40" cy="-6" r="6" fill="#3A3734"/><circle cx="40" cy="-6" r="6" fill="#3A3734"/><circle cx="0" cy="-6" r="6" fill="#3A3734"/><path d="M0 -28V-14" stroke="#3A3734" stroke-width="8"/><rect x="-42" y="-94" width="88" height="15" rx="7" fill="#3E5A9E"/><path d="M-30 -86C-40 -100 -34 -120 -30 -134" stroke="#6E675B" stroke-width="7" fill="none"/><path d="M-26 -196q-14 24 -7 50q2 24 -2 40" stroke="#3E5A9E" stroke-width="13" fill="none" stroke-linecap="round"/>\n'
    sk = '<rect x="150" y="-132" width="6" height="0"/><path d="M36 -130H214" stroke="#B08A5E" stroke-width="10" stroke-linecap="round"/><path d="M200 -125V0" stroke="#8F6E48" stroke-width="10"/><rect x="50" y="-139" width="42" height="5" rx="2.5" fill="#3A3734"/><path d="M160 -135H184M172 -135V-168" stroke="#6E675B" stroke-width="7" stroke-linecap="round"/><path d="M158 -230l12 -2l4 74l-12 2z" fill="#2A2824"/><path d="M157 -227l3 68" stroke="#A9D3E3" stroke-width="4"/>\n'
    o = baggrund(40, G, 580, 430, '#E3EAF3') + gulv(40, 620, G) + saet(kon, X, G, k) + saet(person((0, -108), 1, ((74, -16), (64, -16)), ((56, -143), (52, -143)), 1), X, G, k) + saet(sk, X, G, k)
    for x, y, n, f in ((*q(192, -214), 1, BL), (*q(-46, -176), 2, BL), (*q(-6, -134), 3, GR), (*q(98, -92), 4, GR), (*q(72, -160), 5, BL)): o += f'<circle cx="{x:.0f}" cy="{y:.0f}" r="23" fill="#fff"/>' + nr(t, round(x), round(y), n, f)
    for n, (a, b) in enumerate([('Skærmen|The screen', "Øverste kant ved øjenhøjde, en armslængde væk|Top edge at eye level, an arm's length away"), ('Ryggen|The back', 'Støttet af stolens ryglæn, ikke foroverbøjet|Supported by the backrest, not bent forward'), ('Albuerne|The elbows', 'Ca. i ret vinkel, tæt på kroppen|About a right angle, close to the body'), ('Knæ og fødder|Knees and feet', 'Knæene i ca. ret vinkel, fødderne på gulvet|Knees at about a right angle, feet on the floor'), ('Håndleddene|The wrists', 'Lige, ikke bøjet op eller ud til siden|Straight, not bent up or sideways')]):
        y = 140 + n * 86; o += nr(t, 700, y, n + 1, (BL, BL, GR, GR, BL)[n]) + t(738, y + 9, a, 28, INK, True, 'start') + t(738, y + 42, b, 24, MUT, False, 'start')
    return o + t(710, 600, 'Vinkler er tommelfingerregler. Den bedste stilling er den, du skifter væk fra.|Angles are rules of thumb. The best position is the one you change away from.', 25, INK, True)
ud('ergo-siddende', 1420, 670, 'Siddestilling ved skrivebord|Sitting at a desk', 'Tegningen viser principper, ikke en instruktion. Følg altid dit arbejdssteds retningslinjer.|The drawing shows principles, not an instruction. Always follow your workplace guidelines.', bord)
