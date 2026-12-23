# Origo · stuen i "Følg patienten". Laver foelg-scene.js. Kør fra repoets rod: python3 gen/foelg.py
# Alt er Origos egne former. Agnete er opdigtet. Tilstand 0 (meget syg) til 3 (godt tilpas), tid 0-3 (kl. 8, 11, 15 og 19).
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from figur import glat, sti
H, HM, HR, BR, LIN = '#F0C6A6', '#DEAC89', '#EFEBE3', '#B9B0A4', '#2A1C18'
def ansigt(t):
    hud, hm = (H, HM) if t > 0 else ('#EBC4AB', '#D5A98C'); kind = [.62, .55, .2, .22][t]; o = ''
    o += ''.join(f'<circle cx="{x}" cy="{y}" r="20" fill="{HR}"/>' for x, y in ((-46, -14), (-46, -38), (-28, -58), (0, -66), (28, -58), (46, -38), (46, -14)))
    o += f'<path d="M-21 34h42v28q-2 15 -21 15q-19 0 -21 -15z" fill="{hm}"/><ellipse cx="-48" cy="2" rx="8" ry="13" fill="{hm}"/><ellipse cx="48" cy="2" rx="8" ry="13" fill="{hm}"/>'
    o += sti(glat([(-46, -34), (0, -60), (46, -34), (46, 8), (33, 42), (0, 58), (-33, 42), (-46, 8)]), hud)
    o += ''.join(f'<circle cx="{x}" cy="{y}" r="13" fill="{HR}"/>' for x, y in ((-32, -40), (-12, -47), (10, -47), (31, -40), (0, -56)))
    o += f'<ellipse cx="-30" cy="15" rx="11" ry="7.5" fill="#D9503A" opacity="{kind}"/><ellipse cx="30" cy="15" rx="11" ry="7.5" fill="#D9503A" opacity="{kind}"/>'
    s = lambda d, c=LIN, w=4: f'<path d="{d}" stroke="{c}" stroke-width="{w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
    # bryn
    o += s(['M-31 -12q9 -6 19 -5M12 -17q10 -1 19 5', 'M-31 -13q8 -7 19 -7M12 -20q11 0 19 7', 'M-30 -15q9 -4 19 -2M11 -17q10 -2 19 2', 'M-30 -16q9 -7 19 -2M11 -18q10 -5 19 2'][t], '#A89F93')
    # øjne
    oeje = lambda x, laag: f'<circle cx="{x}" cy="-1" r="4.8" fill="{LIN}"/>' + (f'<path d="M{x-9} -9h18v{laag}q-9 -3 -18 0z" fill="{hud}"/>' + s(f'M{x-8} {-9+laag}q8 -3 16 0', hm, 2.6) if laag else '')
    o += s('M-28 -1q8 5 16 0M12 -1q8 5 16 0', LIN, 3.4) if t == 0 else oeje(-20, [0, 8, 6, 0][t]) + oeje(20, [0, 8, 6, 0][t])
    o += s('M1 2q-7 11 3 13', hm, 3.6) + s('M-38 7q5 5 10 4M38 7q-5 5 -10 4M-14 -30q14 -4 28 0', hm, 2.6)
    o += ['<ellipse cx="0" cy="34" rx="8" ry="6.5" fill="#7A3B2E"/>', '<ellipse cx="0" cy="33" rx="7" ry="4" fill="#8A4A38"/>', s('M-10 34h20', '#8A4A38', 4.5), s('M-14 30Q0 41 14 30', '#8A4A38', 4.5)][t]
    if t < 2: o += ''.join(f'<path d="M{x} {y}q-5 8 0 11q5 -3 0 -11z" fill="#8EC1E8"/>' for x, y in ((-36, -30), (37, -26)) + (((-42, 0),) if t == 0 else ()))
    if t < 3: o += ''.join(f'<path d="M{a}" stroke="{HR}" stroke-width="5" fill="none" stroke-linecap="round"/>' for a in (('-22 -34q3 9 -2 15', '18 -36q-1 9 5 13') if t < 2 else ('18 -36q-1 8 4 11',)))
    return o
vindue = lambda: '<rect x="34" y="34" width="150" height="138" rx="10" fill="#F6F1E7"/><rect x="44" y="44" width="130" height="118" rx="5" fill="SKY"/>SOL' \
    + '<g clip-path="url(#fv)">' + sti(glat([(30, 150), (70, 128), (110, 140), (150, 122), (200, 140), (200, 190), (30, 190)]), 'BAKKE') + '</g><path d="M109 44v118M44 100h130" stroke="#F6F1E7" stroke-width="6"/>' \
    + sti('M22 26h52c2 46 -8 100 -34 158h-18z', 'GARDIN') + sti('M196 26h-46c-2 46 6 100 30 158h16z', 'GARDIN') + '<path d="M36 34c0 50 -2 100 -6 146M54 34c0 40 -6 90 -14 130M182 34c0 50 2 100 5 146" stroke="#000" stroke-opacity=".08" stroke-width="4" fill="none"/><rect x="14" y="20" width="190" height="9" rx="4.5" fill="#B08D62"/>'
seng = '<rect x="196" y="118" width="300" height="250" rx="34" fill="#8FA6A3"/><rect x="212" y="134" width="268" height="230" rx="24" fill="#A9BDBA"/>' \
    + sti(glat([(228, 178), (262, 146), (346, 138), (430, 146), (464, 178), (470, 236), (440, 272), (346, 280), (252, 272), (222, 236)]), '#FFFFFF') + sti(glat([(240, 240), (300, 262), (346, 266), (392, 262), (452, 240), (444, 268), (346, 278), (248, 268)]), '#E4E8EC')
krop = sti(glat([(300, 262), (322, 256), (346, 272), (370, 256), (392, 262), (430, 284), (448, 350), (346, 372), (244, 350), (262, 284)]), '#BFD6E6') + '<path d="M322 256Q346 288 370 256" stroke="#9DBAD0" stroke-width="6" fill="none" stroke-linecap="round"/>' \
    + ''.join(f'<circle cx="{x}" cy="{y}" r="2.6" fill="#8FB0C8"/>' for x, y in ((286, 292), (312, 300), (346, 304), (380, 300), (406, 292), (298, 318), (330, 322), (362, 322), (396, 318)))
dyne = sti('M150 440C148 372 176 330 232 322C300 334 392 334 460 322C516 330 544 372 542 440Z', '#EDE4D2') + sti('M176 366C190 336 208 326 232 322C300 334 392 334 460 322C484 326 502 336 516 366C420 352 272 352 176 366Z', '#FBF6EA') \
    + '<path d="M238 372C232 396 230 416 232 440M346 362C350 390 348 414 344 440M452 372C460 396 462 416 460 440" stroke="#D9CDB6" stroke-width="5" fill="none" stroke-linecap="round"/>'
def arm(m): # venstre arm og spejlet
    a = sti(glat([(258, 290), (240, 318), (236, 348), (254, 362), (276, 350), (284, 318), (280, 294)]), '#AECADD') + sti(glat([(246, 344), (262, 366), (292, 374), (312, 366), (308, 352), (284, 350), (266, 338)]), H) + '<path d="M300 356q9 3 14 9M296 363q9 3 13 9" stroke="#DEAC89" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
    return a if not m else f'<g transform="translate(692 0) scale(-1 1)">{a}</g>'
bord = '<rect x="552" y="300" width="92" height="14" rx="7" fill="#B08D62"/><rect x="560" y="312" width="76" height="140" rx="8" fill="#C9A679"/><rect x="570" y="334" width="56" height="34" rx="6" fill="#B08D62"/><circle cx="598" cy="351" r="4" fill="#F6F1E7"/>' \
    + '<path d="M566 262h24l-3 38h-18z" fill="#DCECF3" stroke="#A9C6D3" stroke-width="2.4"/><path d="M568 276h20l-2 23h-16z" fill="#A6D0E4"/>' \
    + '<path d="M604 266h26l-4 34h-18z" fill="#D9654A"/>' + ''.join(f'<path d="M617 268C{617+d*.3:.0f} 250 {617+d*.8:.0f} 240 {617+d} 228" stroke="#4F8F6B" stroke-width="4" fill="none"/><circle cx="{617+d}" cy="224" r="10" fill="{c}"/><circle cx="{617+d}" cy="224" r="4" fill="#F6F1E7"/>' for d, c in ((-16, '#E8A33D'), (2, '#F3D6CF'), (18, '#7A5EA8')))
drop = '<path d="M520 440V112M520 112h-20M520 112h20" stroke="#7E8A90" stroke-width="6" stroke-linecap="round" fill="none"/>' + sti(glat([(484, 120), (516, 120), (517, 172), (500, 184), (483, 172)]), '#E3F0F6') + '<path d="M485 142h31l1 30l-17 11l-16 -11z" fill="#A6D0E4"/><path d="M500 184C500 262 478 300 432 344" stroke="#A9C6D3" stroke-width="3.4" fill="none"/><rect x="418" y="340" width="20" height="12" rx="4" fill="#fff" transform="rotate(-28 428 346)"/>'
ud = dict(ANSIGT=[ansigt(t) for t in range(4)], VINDUE=vindue(), SENG=seng, KROP=krop, DYNE=dyne, ARME=arm(0) + arm(1), BORD=bord, DROP=drop)
js = '// Origo · tegningen i "Følg patienten". Lavet af gen/foelg.py. Ret ikke her.\nconst D = ' + json.dumps(ud, ensure_ascii=False).replace('\\n', '') + ''';
const LYS = [['#F3E3CC', '#BFE0EE', '#8DB88A', '#E9B36B', [66, 88]], ['#EFE7D8', '#A9D6EC', '#7FB07C', '#E9B36B', [104, 64]], ['#F2DDBE', '#F6CF94', '#93A86C', '#DE9F58', [150, 92]], ['#4A4459', '#262A4A', '#1D2238', '#6A5A78', [142, 70]]];
// t: tilstand 0-3, k: tid 0-3, drop: står der et dropstativ
export function scene(t, k, drop, tekst) {
  const [v, himmel, bakke, gardin, sol] = LYS[k], time = [8, 11, 15, 19][k], nat = k === 3;
  const vind = D.VINDUE.replace('SKY', himmel).replace('BAKKE', bakke).replaceAll('GARDIN', gardin).replace('SOL', `<circle cx="${sol[0]}" cy="${sol[1]}" r="${nat ? 13 : 17}" fill="${nat ? '#F4EFD8' : '#FFD666'}"/>`);
  return `<svg class="fsc a${t}" viewBox="0 0 660 440" role="img" aria-label="${tekst}"><defs><radialGradient id="fl"><stop offset="0" stop-color="#FFD9A0" stop-opacity=".5"/><stop offset="1" stop-color="#FFD9A0" stop-opacity="0"/></radialGradient><clipPath id="fv"><rect x="44" y="44" width="130" height="118" rx="5"/></clipPath></defs>
<rect width="660" height="440" fill="${v}"/><rect y="392" width="660" height="48" fill="#000" opacity=".1"/>${vind}
<g transform="translate(590 96)"><circle r="42" fill="#fff"/><circle r="42" fill="none" stroke="#2F7D74" stroke-width="7"/><path d="M0 -32v6M32 0h-6M0 32v-6M-32 0h6" stroke="#2A1C18" stroke-width="4" stroke-linecap="round"/><path d="M0 0V-26" stroke="#2A1C18" stroke-width="4.5" stroke-linecap="round"/><path d="M0 0V-17" stroke="#D9654A" stroke-width="6" stroke-linecap="round" transform="rotate(${time % 12 * 30})"/></g>
${nat ? '<ellipse cx="346" cy="190" rx="330" ry="240" fill="url(#fl)"/>' : ''}${D.SENG}<g class="fsk">${D.KROP}<g transform="translate(346 196) scale(1.08)${t === 0 ? ' rotate(9)' : t === 1 ? ' rotate(4)' : ''}">${D.ANSIGT[t]}</g></g>${D.BORD}<g class="fsd">${D.DYNE}</g><g class="fsk">${D.ARME}</g>${drop ? D.DROP : ''}</svg>`;
}
'''
open('foelg-scene.js', 'w', encoding='utf-8').write(js); print(len(js) // 1024, 'KB')

# Lille billede til forsiden (Agnete kl. 8)
import subprocess
K = """import fs from 'fs';
const {scene} = await import('data:text/javascript;base64,' + fs.readFileSync('foelg-scene.js').toString('base64'));
fs.writeFileSync('img/foelg-agnete.svg', scene(2, 0, false, '').replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ').replace('viewBox="0 0 660 440"', 'viewBox="146 84 420 280"') + '\\n');"""
subprocess.run(['node', '--input-type=module', '-e', K], check=True)
