# Origo · diagrammer med mennesker, tegnet med gen/figur.py. Kør fra repoets rod: python3 gen/mennesker.py
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from figur import *
INK, MUT = '#1C1A17', '#6E675B'; B, GR, R, Y = ('#3E5A9E', '#E3EAF6'), ('#2F7D74', '#E1F0EC'), ('#B5432A', '#F7E4DC'), ('#9A6B12', '#F6EBD0')
def svg(navn, ti, un, k):
    for i, e in ((0, ''), (1, '-en')):
        g = lambda x: x.split('|')[i] if '|' in x else x
        def t(x, y, s, sz=17, f=INK, b=False, an='middle'): return ''.join(f'<text x="{x}" y="{y+n*(sz+5)}" text-anchor="{an}" font-size="{sz}" fill="{f}"{" font-weight=\"bold\"" if b else ""}>{l}</text>\n' for n, l in enumerate(g(s).split('/')))
        open(f'img/{navn}{e}.svg', 'w', encoding='utf-8').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" font-family="Arial, Helvetica, sans-serif" fill="{INK}">\n<rect width="800" height="600" fill="#FBF8F2"/>\n<text x="400" y="42" text-anchor="middle" font-family="Georgia, serif" font-size="28" font-weight="bold">{g(ti)}</text>\n' + t(400, 72, un, 17, MUT) + k(t) + '</svg>\n')
def boble(x, y, w, h, c, tx): return f'<path d="M{x+26} {y}h{w-52}q26 0 26 24v{h-48}q0 24 -26 24h-{w-52-70}q-6 16 -26 26q4 -14 0 -26h-44q-26 0 -26 -24v-{h-48}q0 -24 26 -24z" fill="#fff" stroke="{c}" stroke-width="3"/>\n'
def skaler(s, x, y, k): return f'<g transform="translate({x} {y}) scale({k})">{s}</g>\n'
def gaa(p, s, hop=0, **k): # hofte i (0,-150), gulv i 0
    return person((0, -150 - hop), 4 + s * 6, ((46 + s * 10, -18 - hop * .6), (-52 - s * 22, -30 - s * 24)), ((-26 - s * 8, -168 - s * 26), (52 + s * 4, -180 - s * 26)), p, fv=(-16 + s * 8, 48 + s * 14), ben_side=(-1, -1), **k)
def tale(t):
    o = '<path d="M20 455C40 300 150 330 270 300C400 270 470 260 560 215C660 170 770 180 785 455Z" fill="#E6EFE9"/>\n<path d="M20 455H785" stroke="#CFC6B4" stroke-width="3" stroke-linecap="round"/>\n'
    D = [(130, 5, 0, 0, 'Let|Light', 'Du kan synge|You can sing', '♪ La la la ♪', B), (395, 0, .5, 0, 'Moderat|Moderate', 'Du kan tale|You can talk', '"Skal vi ses/i morgen?"|"Shall we meet/tomorrow?"', GR), (655, 1, 2.0, 8, 'Høj|High', 'Svært at tale|Hard to talk', '"Ja ... puh ..."|"Yes ... phew ..."', R)]
    for x, p, s, hop, a, b, sig, f in D:
        o += skygge(x, 455, 62) + skaler(gaa(p, s, hop), x, 455, .82) + boble(x - 95, 96 + (0 if x < 200 else 0), 190, 78, f[0], sig) + t(x, 96 + (45 if '/' not in sig else 34), sig, 18) + t(x, 492, a, 24, f[0], True) + t(x, 518, b, 17)
    return o + t(400, 556, 'Mål: moderat til høj, mindst 30 minutter om dagen|Goal: moderate to high, at least 30 minutes a day', 18, INK, True) + t(400, 582, 'Kilde: Sundhedsstyrelsen, voksne|Source: Danish Health Authority, adults', 14, MUT)
svg('tl-tale', 'Taletesten|The talk test', 'Hvor hårdt er det? Prøv at sige noget.|How hard is it? Try saying something.', tale)
def vend(s): return f'<g transform="scale(-1 1)">{s}</g>'
def st(p, hd=None, **k): return person((0, -157), 2, ((4, -16), (-6, -16)), hd or ((10, -149), (-2, -149)), p, **k)
def hug(p): return person((-22, -112), 26, ((18, -16), (8, -16)), ((74, -184), (68, -182)), p)
def hold(t):
    o = '<path d="M30 330C20 170 90 110 215 112C340 112 382 180 378 330Z" fill="#E3EAF6"/><path d="M420 330C410 170 480 108 600 112C730 112 784 180 776 330Z" fill="#E1F0EC"/>\n<path d="M30 330H378M420 330H776" stroke="#CFC6B4" stroke-width="3" stroke-linecap="round"/>\n'
    o += skygge(160, 330, 45) + skaler(hug(2), 160, 330, .68) + skygge(272, 330, 40) + skaler(vend(st(3, ((44, -196), (30, -150)))), 272, 330, .68)
    for x, p in ((470, 5), (540, 4), (610, 1)): o += skygge(x, 330, 40) + skaler(hug(p), x, 330, .62)
    o += skygge(715, 330, 38) + skaler(vend(st(0, ((52, -214), (40, -200)))), 715, 330, .66)
    o += t(204, 368, 'Alene|Alone', 25, B[0], True) + t(598, 368, 'På hold|In a group', 25, GR[0], True)
    for x, L in ((204, ['Noget nyt eller svært|Something new or difficult', 'Tæt støtte og private emner|Close support and private matters', 'Helt eget tempo|Entirely your own pace']), (598, ['Følgeskab og opmuntring|Company and encouragement', 'Rollemodeller|Role models', 'En fast aftale i ugen|A fixed date in the week'])):
        for n, l in enumerate(L): o += t(x, 402 + n * 32, l, 18)
    return o + t(400, 530, 'Mange begynder alene og fortsætter på hold.|Many start alone and continue in a group.', 20, INK, True) + t(400, 566, 'Ved smerter i muskler og led er resultatet i gennemsnit næsten ens.|For muscle and joint pain the result is on average almost the same.', 16, MUT)
svg('un-hold', 'Alene eller på hold?|Alone or in a group?', 'Vælg ud fra personen og situationen|Choose based on the person and the situation', hold)
def isbjerg(t):
    o = '<defs><linearGradient id="v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9D3E3"/><stop offset="1" stop-color="#3F7FA3"/></linearGradient><linearGradient id="is" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4FBFD"/><stop offset="1" stop-color="#BFE0EA"/></linearGradient></defs>\n'
    o += '<circle cx="668" cy="140" r="34" fill="#F3CE7A"/><path d="M96 128q18 -22 40 -8q14 -20 36 -4q24 -4 22 18h-104q-10 0 6 -6z" fill="#fff"/>\n'
    o += '<path d="M0 238q50 -14 100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0V600H0Z" fill="url(#v)"/>\n'
    o += f'<path d="{glat([(268,240),(300,196),(322,150),(362,128),(392,92),(424,104),(452,146),(486,172),(520,214),(534,240)])}" fill="#fff"/><path d="{glat([(392,92),(424,104),(452,146),(486,172),(534,240),(440,240),(418,180),(404,140)])}" fill="#DCEEF4"/>\n'
    o += f'<path d="{glat([(230,244),(400,240),(566,244),(636,300),(640,372),(596,440),(560,508),(470,566),(388,580),(300,548),(226,486),(178,404),(172,312)])}" fill="url(#is)" opacity=".95"/><path d="{glat([(566,244),(636,300),(640,372),(596,440),(560,508),(470,566),(520,470),(570,380),(580,300)])}" fill="#8FC3D6" opacity=".45"/>\n'
    o += '<path d="M0 238q50 -14 100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0" fill="none" stroke="#fff" stroke-width="4" opacity=".8"/>\n'
    o += t(402, 190, 'Adfærd|Behaviour', 22, B[0], True) + t(402, 216, 'råb, tavshed, et nej|shouting, silence, a no', 15)
    for n, (a, b) in enumerate([('Tanker|Thoughts', '"Ingen lytter til mig"|"Nobody listens to me"'), ('Følelser|Feelings', 'frygt, skam, sorg|fear, shame, grief'), ('Erfaringer|Experiences', '"Sidst gik det galt"|"Last time it went wrong"'), ('Behov|Needs', 'tryghed, kontrol|safety, control')]): o += t(400, 298 + n * 70, a, 22, '#1F5F58', True) + t(400, 322 + n * 70, b, 17)
    return o + t(150, 200, 'Det ser du|You see this', 19, R[0], True) + t(84, 548, 'Det spørger/du til|You ask/about this', 19, '#fff', True)
svg('ps-isbjerg', 'Over og under overfladen|Above and below the surface', 'Du ser kun toppen|You only see the tip', isbjerg)
