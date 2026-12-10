# Origo · egne coverillustrationer til kapitlerne (320 x 160). Alt er tegnet fra bunden med enkle former.
import math, os, sys
OUT = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/origo-app-/img/cover'
os.makedirs(OUT, exist_ok=True)
A = '#c9f03a'
FAG = {  # bg, soft, line
 'anat': ('#3a2420', '#5c3b33', '#f4b8a2'),
 'fys': ('#1d2c2b', '#2f4947', '#8fdcc0'),
 'syg': ('#28243b', '#3f3a63', '#c6c0f7'),
 'kem': ('#30291a', '#514429', '#f3d38a'),
 'blod': ('#3a1f25', '#5e303b', '#f6a9b7'),
 'straal': ('#1c2835', '#2c435a', '#a2cbf0'),
 'klin': ('#213022', '#35503a', '#b6df8e'),
 'samf': ('#2b2b2b', '#454545', '#dcdcdc'),
}
FAGAF = {}
for f, ids in {
 'anat': 'bevaegelser knogler skulder albue hofte fod ryg snitanatomi', 'fys': 'fysiologi kredslob fordoejelse nervesystem nyrehormon klinfys cellebiologi',
 'syg': 'patologi farmakologi mikrobiologi genetik akut', 'kem': 'kemi biokemi', 'blod': 'blodimmun haemostase labteknik',
 'straal': 'straaling billeddiag nuklear', 'klin': 'vitale hygiejne forflytning biomekanik oevelser ernaering', 'samf': 'psykologi etikjura evidens folkesundhed'}.items():
    for i in ids.split(): FAGAF[i] = f

def pol(cx, cy, r, deg): a = math.radians(deg); return cx + r * math.cos(a), cy + r * math.sin(a)
def arc(cx, cy, r, a0, a1):
    x0, y0 = pol(cx, cy, r, a0); x1, y1 = pol(cx, cy, r, a1); big = 1 if (a1 - a0) % 360 > 180 else 0
    return f'M{x0:.1f} {y0:.1f} A{r} {r} 0 {big} 1 {x1:.1f} {y1:.1f}'

ICON = {}
def icon(name):
    def d(f): ICON[name] = f; return f
    return d

@icon('kredslob')
def _(bg, S, L): return f'<path d="M160 120 C108 88 110 50 138 50 C150 50 158 58 160 64 C162 58 170 50 182 50 C210 50 212 88 160 120Z" fill="{S}" stroke="{L}"/><path d="M146 50 V34 M174 50 V34 M146 34 H132 M174 34 H188" stroke="{A}"/><circle cx="160" cy="86" r="5" fill="{A}" stroke="none"/>'
@icon('cellebiologi')
def _(bg, S, L): return f'<circle cx="160" cy="80" r="50" fill="{S}" stroke="{L}"/><circle cx="148" cy="76" r="17" fill="{bg}" stroke="{A}"/><circle cx="148" cy="76" r="5" fill="{A}" stroke="none"/><ellipse cx="192" cy="62" rx="11" ry="6" transform="rotate(-30 192 62)" fill="{bg}"/><ellipse cx="188" cy="102" rx="10" ry="5" transform="rotate(25 188 102)" fill="{bg}"/><circle cx="126" cy="108" r="5" fill="{bg}"/><circle cx="198" cy="82" r="3.5" fill="{L}" stroke="none"/>'
@icon('fysiologi')
def _(bg, S, L):
    z = ''.join(f'<path d="M{x} 46 V114"/>' for x in (96, 144, 192, 240 - 0))
    m = ''.join(f'<path d="M{x+14} {y} H{x+34}" stroke="{A}"/>' for x in (96, 144, 192) for y in (66, 80, 94))
    a = ''.join(f'<path d="M{x} {y} H{x+10} M{x+38} {y} H{x+48}" stroke-width="2"/>' for x in (96, 144, 192) for y in (66, 80, 94))
    return f'<rect x="84" y="40" width="168" height="80" rx="10" fill="{S}" stroke="none"/>{z}{a}{m}'
@icon('fordoejelse')
def _(bg, S, L): return f'<path d="M140 38 V62 C114 70 108 98 124 114 C142 130 182 124 190 98 C194 84 182 76 170 76 V38Z" fill="{S}" stroke="{L}"/><path d="M200 60 C220 52 232 68 214 76 C196 84 214 100 232 96" stroke="{A}"/><path d="M140 44 H170" stroke="{L}"/>'
@icon('patologi')
def _(bg, S, L): return f'<path d="M178 38 L152 86" stroke-width="14" stroke="{S}"/><path d="M178 38 L152 86" stroke="{L}"/><path d="M186 56 C214 70 212 108 176 116" stroke="{L}"/><path d="M120 118 H206 M128 102 H170" stroke="{L}"/><circle cx="152" cy="94" r="6" fill="{bg}" stroke="{A}"/><path d="M112 132 H214" stroke="{S}" stroke-width="6"/>'
@icon('biomekanik')
def _(bg, S, L): return f'<path d="M104 116 L160 82 L214 50" stroke="{L}" stroke-width="8"/><circle cx="160" cy="82" r="11" fill="{bg}" stroke="{A}"/><path d="M184 98 A30 30 0 0 0 188 66" stroke="{A}" stroke-width="2.5"/><path d="M104 116 H66 M214 50 V30" stroke="{S}" stroke-width="3" stroke-dasharray="4 5"/>'
@icon('biokemi')
def _(bg, S, L):
    pts = [pol(150, 80, 32, a) for a in (0, 60, 120, 180, 240, 300)]; p = ' '.join(f'{x:.1f},{y:.1f}' for x, y in pts)
    x0, y0 = pts[0]; x1, y1 = pts[5]
    return f'<polygon points="{p}" fill="{S}" stroke="{L}"/><path d="M{pts[1][0]-5:.1f} {pts[1][1]-5:.1f} L{pts[2][0]+4:.1f} {pts[2][1]-6:.1f}" stroke="{L}" stroke-width="2"/><path d="M{x0:.1f} {y0:.1f} L{x0+30:.1f} {y0:.1f} L{x0+44:.1f} {y0-24:.1f}" stroke="{A}"/><circle cx="{x0+30:.1f}" cy="{y0:.1f}" r="6" fill="{bg}" stroke="{A}"/><circle cx="{x0+44:.1f}" cy="{y0-24:.1f}" r="6" fill="{A}" stroke="none"/><circle cx="{pts[3][0]:.1f}" cy="{pts[3][1]:.1f}" r="4" fill="{L}" stroke="none"/>'
@icon('hygiejne')
def _(bg, S, L): return f'<path d="M160 40 C160 40 128 78 128 98 C128 116 142 126 160 126 C178 126 192 116 192 98 C192 78 160 40 160 40Z" fill="{S}" stroke="{L}"/><path d="M146 100 C146 108 152 112 158 112" stroke="{A}"/><circle cx="212" cy="58" r="9" stroke="{L}"/><circle cx="224" cy="88" r="5" stroke="{L}"/><circle cx="104" cy="66" r="7" stroke="{L}"/><path d="M96 100 v10 M91 105 h10" stroke="{A}" stroke-width="2.5"/>'
@icon('forflytning')
def _(bg, S, L): return f'<circle cx="138" cy="52" r="10" fill="{S}" stroke="{L}"/><path d="M138 64 V96 L120 118 M138 96 L158 118 M138 72 L168 62" stroke="{L}"/><path d="M104 122 H216 M112 122 V132 M208 122 V132" stroke="{S}" stroke-width="6"/><path d="M186 100 C204 88 206 64 192 50" stroke="{A}"/><path d="M186 46 L194 52 L200 42" stroke="{A}" stroke-width="2.5"/>'
@icon('mikrobiologi')
def _(bg, S, L): return f'<circle cx="160" cy="80" r="48" fill="{S}" stroke="{L}"/><circle cx="160" cy="80" r="40" stroke="{L}" stroke-width="1.5"/><rect x="128" y="66" width="28" height="9" rx="4.5" transform="rotate(-25 142 70)" fill="{A}" stroke="none"/><rect x="164" y="92" width="26" height="9" rx="4.5" transform="rotate(30 177 96)" fill="{A}" stroke="none"/><circle cx="178" cy="62" r="6" fill="{L}" stroke="none"/><circle cx="144" cy="98" r="5" fill="{L}" stroke="none"/><circle cx="188" cy="82" r="4" fill="{L}" stroke="none"/>'
@icon('nervesystem')
def _(bg, S, L): return f'<path d="M112 56 L128 72 M104 82 H126 M112 108 L128 90" stroke="{L}"/><circle cx="136" cy="81" r="14" fill="{S}" stroke="{L}"/><circle cx="136" cy="81" r="5" fill="{A}" stroke="none"/><path d="M150 81 H222" stroke="{L}"/><rect x="160" y="74" width="16" height="14" rx="6" fill="{S}" stroke="{L}"/><rect x="184" y="74" width="16" height="14" rx="6" fill="{S}" stroke="{L}"/><path d="M222 81 L238 66 M222 81 L240 82 M222 81 L238 98" stroke="{A}"/>'
@icon('vitale')
def _(bg, S, L): return f'<rect x="96" y="46" width="128" height="76" rx="10" fill="{S}" stroke="{L}"/><path d="M106 88 H130 L138 68 L150 106 L160 80 L168 88 H214" stroke="{A}"/><circle cx="106" cy="56" r="3" fill="{L}" stroke="none"/><path d="M144 122 V134 M176 122 V134 M130 134 H190" stroke="{L}"/>'
@icon('farmakologi')
def _(bg, S, L): return f'<g transform="rotate(-35 150 78)"><rect x="104" y="64" width="92" height="30" rx="15" fill="{S}" stroke="{L}"/><path d="M150 64 H181 A15 15 0 0 1 181 94 H150Z" fill="{A}" stroke="{L}"/></g><circle cx="206" cy="108" r="17" fill="{S}" stroke="{L}"/><path d="M194 108 H218" stroke="{L}" stroke-width="2"/>'
@icon('nyrehormon')
def _(bg, S, L): return f'<path d="M148 42 C116 42 104 80 118 104 C128 122 150 122 154 108 C157 98 146 94 148 84 C150 74 162 72 162 62 C162 50 156 42 148 42Z" fill="{S}" stroke="{L}"/><path d="M200 62 C200 62 182 84 182 96 C182 107 190 114 200 114 C210 114 218 107 218 96 C218 84 200 62 200 62Z" fill="{bg}" stroke="{A}"/><path d="M162 84 H176" stroke="{L}" stroke-width="2" stroke-dasharray="3 4"/>'
@icon('psykologi')
def _(bg, S, L): return f'<path d="M96 52 H174 A10 10 0 0 1 184 62 V90 A10 10 0 0 1 174 100 H130 L112 116 V100 H96 A10 10 0 0 1 86 90 V62 A10 10 0 0 1 96 52Z" fill="{S}" stroke="{L}"/><path d="M200 70 H228 A10 10 0 0 1 238 80 V100 A10 10 0 0 1 228 110 H224 V124 L208 110 H200 A10 10 0 0 1 190 100 V80 A10 10 0 0 1 200 70Z" fill="{bg}" stroke="{A}"/><path d="M104 70 H166 M104 84 H146" stroke="{L}" stroke-width="2.5"/>'
@icon('etikjura')
def _(bg, S, L): return f'<path d="M160 40 V122 M128 122 H192" stroke="{L}"/><path d="M104 56 H216" stroke="{L}"/><path d="M104 56 L88 92 M104 56 L120 92 M216 56 L200 92 M216 56 L232 92" stroke="{L}" stroke-width="2"/><path d="M84 92 H124 A20 14 0 0 1 84 92Z" fill="{S}" stroke="{L}"/><path d="M196 92 H236 A20 14 0 0 1 196 92Z" fill="{S}" stroke="{A}"/><circle cx="160" cy="44" r="5" fill="{A}" stroke="none"/>'
@icon('evidens')
def _(bg, S, L): return f'<polygon points="160,38 210,122 110,122" fill="{S}" stroke="{L}"/><path d="M143 68 H177 M128 94 H192" stroke="{L}" stroke-width="2.5"/><polygon points="160,38 177,68 143,68" fill="{A}" stroke="{L}"/><circle cx="222" cy="58" r="14" stroke="{L}"/><path d="M232 68 L246 82" stroke="{L}"/>'
@icon('folkesundhed')
def _(bg, S, L): return f'<circle cx="160" cy="70" r="13" fill="{S}" stroke="{L}"/><path d="M132 116 C132 94 188 94 188 116Z" fill="{S}" stroke="{L}"/><circle cx="112" cy="82" r="10" stroke="{L}"/><path d="M92 116 C92 100 132 100 134 116" stroke="{L}"/><circle cx="208" cy="82" r="10" stroke="{L}"/><path d="M186 116 C188 100 228 100 228 116" stroke="{L}"/><path d="M160 54 C148 44 148 36 156 36 C159 36 160 40 160 40 C160 40 161 36 164 36 C172 36 172 44 160 54Z" fill="{A}" stroke="none"/>'
@icon('genetik')
def _(bg, S, L):
    a = b = ''; r = ''
    pts1 = [(160 + 26 * math.sin(math.radians(t * 12)), 36 + t * 3.1) for t in range(0, 29)]
    pts2 = [(160 - 26 * math.sin(math.radians(t * 12)), 36 + t * 3.1) for t in range(0, 29)]
    a = 'M' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in pts1); b = 'M' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in pts2)
    for t in range(1, 29, 3): r += f'<path d="M{pts1[t][0]:.1f} {pts1[t][1]:.1f} L{pts2[t][0]:.1f} {pts2[t][1]:.1f}" stroke="{A}" stroke-width="2.5"/>'
    return f'<path d="{a}" stroke="{L}"/><path d="{b}" stroke="{L}"/>{r}'
@icon('akut')
def _(bg, S, L): return f'<rect x="108" y="38" width="104" height="84" rx="14" fill="{S}" stroke="{L}"/><path d="M152 52 H168 V66 H182 V82 H168 V96 H152 V82 H138 V66 H152Z" fill="{A}" stroke="none"/><path d="M118 112 H140 L146 104 L154 118 L160 108 H202" stroke="{L}" stroke-width="2.5"/>'
@icon('ernaering')
def _(bg, S, L): return f'<path d="M160 62 C140 46 110 60 114 92 C118 116 140 130 160 122 C180 130 202 116 206 92 C210 60 180 46 160 62Z" fill="{S}" stroke="{L}"/><path d="M160 62 C160 52 164 44 172 38" stroke="{L}"/><path d="M168 48 C176 36 194 36 200 42 C194 54 178 56 168 48Z" fill="{A}" stroke="none"/><path d="M132 82 C134 74 140 70 146 70" stroke="{L}" stroke-width="2"/>'
@icon('blodimmun')
def _(bg, S, L): return f'<ellipse cx="124" cy="70" rx="24" ry="22" fill="{S}" stroke="{L}"/><ellipse cx="124" cy="70" rx="10" ry="8" fill="{bg}" stroke="none"/><ellipse cx="170" cy="104" rx="20" ry="18" fill="{S}" stroke="{L}"/><ellipse cx="170" cy="104" rx="8" ry="6" fill="{bg}" stroke="none"/><circle cx="204" cy="62" r="24" fill="{bg}" stroke="{A}"/><circle cx="198" cy="58" r="6" fill="{A}" stroke="none"/><circle cx="210" cy="68" r="5" fill="{A}" stroke="none"/><circle cx="202" cy="72" r="4" fill="{A}" stroke="none"/>'
@icon('kemi')
def _(bg, S, L): return f'<path d="M148 42 H172 V72 L206 120 H114 L148 72Z" fill="{bg}" stroke="{L}"/><path d="M134 98 H186 L206 120 H114Z" fill="{S}" stroke="none"/><path d="M148 42 H172 V72 L206 120 H114 L148 72Z" fill="none" stroke="{L}"/><path d="M142 42 H178" stroke="{L}"/><circle cx="152" cy="108" r="4" fill="{A}" stroke="none"/><circle cx="168" cy="102" r="3" fill="{A}" stroke="none"/><circle cx="160" cy="90" r="4" fill="{L}" stroke="none"/><circle cx="166" cy="72" r="2.5" fill="{L}" stroke="none"/>'
@icon('labteknik')
def _(bg, S, L): return f'<path d="M122 44 V108 A12 12 0 0 0 146 108 V44" fill="{bg}" stroke="{L}"/><path d="M122 92 H146 V108 A12 12 0 0 1 122 108Z" fill="{A}" stroke="none"/><path d="M148 44 V108 A12 12 0 0 0 172 108 V44" transform="translate(0 0)" fill="{bg}" stroke="{L}"/><path d="M148 76 H172 V108 A12 12 0 0 1 148 108Z" fill="{S}" stroke="none"/><path d="M174 44 V108 A12 12 0 0 0 198 108 V44" fill="{bg}" stroke="{L}"/><path d="M174 84 H198 V108 A12 12 0 0 1 174 108Z" fill="{L}" stroke="none" opacity=".7"/><path d="M110 70 H210" stroke="{L}" stroke-width="2.5"/><path d="M116 130 H204" stroke="{S}" stroke-width="6"/>'
@icon('haemostase')
def _(bg, S, L): return f'<clipPath id="c"><path d="M160 40 C160 40 124 82 124 102 C124 120 140 128 160 128 C180 128 196 120 196 102 C196 82 160 40 160 40Z"/></clipPath><path d="M160 40 C160 40 124 82 124 102 C124 120 140 128 160 128 C180 128 196 120 196 102 C196 82 160 40 160 40Z" fill="{S}" stroke="{L}"/><g clip-path="url(#c)" stroke="{A}" stroke-width="2.5"><path d="M110 70 L210 130 M110 90 L210 150 M110 110 L190 150 M210 70 L110 130 M210 90 L110 150 M210 110 L130 150"/></g><circle cx="222" cy="62" r="8" fill="{bg}" stroke="{L}"/><circle cx="100" cy="86" r="6" fill="{bg}" stroke="{L}"/>'
@icon('straaling')
def _(bg, S, L):
    g = ''
    for a0 in (-90 - 30, -90 + 90, -90 + 210):
        x0, y0 = pol(160, 80, 14, a0); x1, y1 = pol(160, 80, 46, a0); x2, y2 = pol(160, 80, 46, a0 + 60); x3, y3 = pol(160, 80, 14, a0 + 60)
        g += f'<path d="M{x0:.1f} {y0:.1f} L{x1:.1f} {y1:.1f} A46 46 0 0 1 {x2:.1f} {y2:.1f} L{x3:.1f} {y3:.1f} A14 14 0 0 0 {x0:.1f} {y0:.1f}Z" fill="{A}" stroke="none"/>'
    return f'<circle cx="160" cy="80" r="54" fill="{S}" stroke="{L}"/>{g}<circle cx="160" cy="80" r="8" fill="{bg}" stroke="{L}"/>'
@icon('billeddiag')
def _(bg, S, L): return f'<circle cx="160" cy="76" r="50" fill="{S}" stroke="{L}"/><circle cx="160" cy="76" r="34" fill="{bg}" stroke="{L}"/><ellipse cx="160" cy="76" rx="20" ry="24" stroke="{A}"/><path d="M148 70 C152 64 158 68 160 76 C162 68 168 64 172 70" stroke="{A}" stroke-width="2"/><path d="M148 84 C154 90 166 90 172 84" stroke="{A}" stroke-width="2"/><path d="M96 132 H224" stroke="{L}" stroke-width="5"/>'
@icon('snitanatomi')
def _(bg, S, L): return f'<ellipse cx="160" cy="82" rx="58" ry="38" fill="{S}" stroke="{L}"/><ellipse cx="132" cy="76" rx="16" ry="20" fill="{bg}" stroke="{L}" stroke-width="2"/><ellipse cx="188" cy="76" rx="16" ry="20" fill="{bg}" stroke="{L}" stroke-width="2"/><path d="M160 70 C150 60 146 74 160 90 C174 74 170 60 160 70Z" fill="{A}" stroke="none"/><circle cx="160" cy="108" r="7" fill="{bg}" stroke="{L}" stroke-width="2"/><path d="M80 82 H240" stroke="{A}" stroke-width="2" stroke-dasharray="5 5"/>'
@icon('nuklear')
def _(bg, S, L): return ''.join(f'<ellipse cx="160" cy="80" rx="58" ry="20" transform="rotate({a} 160 80)" stroke="{L}"/>' for a in (0, 60, 120)) + f'<circle cx="160" cy="80" r="10" fill="{A}" stroke="none"/><circle cx="218" cy="80" r="5" fill="{L}" stroke="none"/><circle cx="131" cy="130" r="5" fill="{L}" stroke="none"/><circle cx="131" cy="30" r="5" fill="{L}" stroke="none"/>'
@icon('bevaegelser')
def _(bg, S, L): return f'<polygon points="112,100 188,100 216,70 140,70" fill="{S}" stroke="{L}" stroke-width="2"/><polygon points="160,38 160,118 190,100 190,50" fill="{bg}" stroke="{L}" stroke-width="2" opacity=".85"/><path d="M96 118 L112 100" stroke="{L}"/><path d="M160 80 H234" stroke="{A}"/><path d="M226 74 L234 80 L226 86" stroke="{A}" stroke-width="2.5"/><path d="M160 80 V34" stroke="{A}"/><path d="M154 42 L160 34 L166 42" stroke="{A}" stroke-width="2.5"/>'
@icon('knogler')
def _(bg, S, L): return f'<g transform="rotate(-22 160 80)"><rect x="98" y="73" width="124" height="14" rx="7" fill="{S}" stroke="{L}"/><circle cx="98" cy="68" r="11" fill="{S}" stroke="{L}"/><circle cx="98" cy="92" r="11" fill="{S}" stroke="{L}"/><circle cx="222" cy="68" r="11" fill="{S}" stroke="{L}"/><circle cx="222" cy="92" r="11" fill="{S}" stroke="{L}"/><path d="M130 80 H190" stroke="{A}" stroke-width="2" stroke-dasharray="3 4"/></g>'
@icon('skulder')
def _(bg, S, L): return f'<path d="M200 36 L130 52 C116 56 112 70 120 82 L152 106" stroke="{L}" fill="{S}"/><circle cx="150" cy="82" r="22" fill="{bg}" stroke="{A}"/><path d="M140 100 C134 110 128 122 124 136" stroke="{L}" stroke-width="10"/><path d="M200 36 L214 60" stroke="{L}"/>'
@icon('albue')
def _(bg, S, L): return f'<path d="M134 38 V98" stroke="{L}" stroke-width="12"/><path d="M134 98 H214" stroke="{L}" stroke-width="12"/><path d="M134 38 V98 H214" stroke="{S}" stroke-width="6"/><circle cx="134" cy="98" r="13" fill="{bg}" stroke="{A}"/><path d="M160 98 A26 26 0 0 0 134 72" stroke="{A}" stroke-width="2.5"/><circle cx="134" cy="98" r="3" fill="{A}" stroke="none"/>'
@icon('hofte')
def _(bg, S, L): return f'<path d="M{pol(176,66,36,-120)[0]:.1f} {pol(176,66,36,-120)[1]:.1f} A36 36 0 0 1 {pol(176,66,36,60)[0]:.1f} {pol(176,66,36,60)[1]:.1f}" stroke="{L}" stroke-width="8"/><circle cx="170" cy="72" r="22" fill="{S}" stroke="{A}"/><path d="M154 86 L120 100 L104 136" stroke="{L}" stroke-width="12"/><path d="M154 86 L120 100" stroke="{S}" stroke-width="5"/>'
@icon('fod')
def _(bg, S, L): return f'<path d="M104 118 V96 C104 76 130 72 150 78 L176 86 C198 88 214 98 214 110 V118Z" fill="{S}" stroke="{L}"/><path d="M122 118 C128 96 160 94 178 118" stroke="{A}"/><path d="M196 118 V104 M206 118 V108" stroke="{L}" stroke-width="2"/><path d="M104 130 H220" stroke="{L}" stroke-width="3"/>'
@icon('ryg')
def _(bg, S, L):
    o = ''
    for i in range(7):
        y = 38 + i * 14; x = 160 + 16 * math.sin(i * 0.8 - 0.8); w = 34 + (i * 2)
        o += f'<rect x="{x - w/2:.1f}" y="{y}" width="{w}" height="11" rx="5" fill="{A if i == 3 else S}" stroke="{L}" stroke-width="2.5"/>'
    return o

@icon('klinfys')
def _(bg, S, L): return f'<path d="M96 108 A64 64 0 1 1 224 108" fill="{S}" stroke="{L}"/><path d="M160 108 L196 70" stroke="{A}" stroke-width="4"/><circle cx="160" cy="108" r="7" fill="{A}" stroke="none"/><path d="M100 126 H136 L144 112 L154 140 L164 120 L170 126 H220" stroke="{L}" stroke-width="3"/><path d="M110 92 l-6 -4 M122 68 l-4 -6 M160 56 v-8 M198 68 l4 -6" stroke="{L}" stroke-width="2.5"/>'
@icon('oevelser')
def _(bg, S, L): return f'<path d="M96 80 H224" stroke="{L}" stroke-width="5"/><rect x="104" y="52" width="14" height="56" rx="5" fill="{S}" stroke="{L}"/><rect x="122" y="62" width="10" height="36" rx="4" fill="{S}" stroke="{L}"/><rect x="202" y="52" width="14" height="56" rx="5" fill="{S}" stroke="{L}"/><rect x="188" y="62" width="10" height="36" rx="4" fill="{S}" stroke="{L}"/><path d="M146 80 H174" stroke="{A}" stroke-width="5"/><path d="M160 40 V28 M150 34 L160 26 L170 34" stroke="{A}" stroke-width="2.5"/>'

ids = sorted(ICON)
for i in ids:
    f = FAGAF[i]; bg, S, L = FAG[f]
    body = ICON[i](bg, S, L)
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 160" role="img" aria-label="Coverillustration"><rect width="320" height="160" fill="{bg}"/><circle cx="160" cy="80" r="70" fill="{S}" opacity=".35"/><circle cx="34" cy="30" r="3" fill="{L}" opacity=".5"/><circle cx="290" cy="130" r="4" fill="{L}" opacity=".4"/><circle cx="278" cy="28" r="2" fill="{L}" opacity=".5"/><g fill="none" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">{body}</g></svg>'
    open(f'{OUT}/{i}.svg', 'w', encoding='utf-8').write(svg)
print(len(ids), 'covers')
