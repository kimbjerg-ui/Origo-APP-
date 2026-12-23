# Origo · tegner de seks hjem til "Noget er anderledes" (data/anderledesscener.js). Hver ting har [som det plejer, i dag]. Bruger rummene fra gen/hjem.py. Kør fra repoets rod: python3 gen/anderledes.py
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from hjem import *
kop = lambda x, y, c='#3E5A9E', fuld=False: R(x - 19, y - 32, 38, 32, c, 7) + S(f'M{x+19} {y-25}q17 0 15 10q-2 10 -15 9', c, 6) + (E_(x, y - 31, 16, 4.5, '#5A3724') if fuld else '')
tal2 = lambda x, y, ind='': E_(x, y, 54, 11, '#fff') + E_(x, y - 2, 36, 6, '#E4E9EA') + ind
mad = lambda x, y: E_(x - 16, y - 9, 15, 8, '#B5793A') + E_(x + 6, y - 11, 15, 9, '#A46B32') + C(x + 24, y - 8, 6, '#77B090') + C(x + 31, y - 5, 5, '#5F9A7A') + C(x + 19, y - 14, 5, '#77B090')
brod = lambda x, y: R(x - 24, y - 17, 40, 14, '#D9A55C', 6) + R(x - 22, y - 20, 36, 6, '#F6D36B', 3)
aeske = lambda x, y, n: R(x, y, 168, 42, '#7A5EA8', 7) + ''.join(R(x + 6 + 23 * i, y + 6, 19, 30, '#EFE8F7' if i >= n else '#B7A5D3', 4) + (C(x + 12 + 23 * i, y + 16, 4, '#D9654A') + C(x + 19 + 23 * i, y + 26, 4, '#F0B93A') if i >= n else '') for i in range(7))
pude = lambda x, y, c='#F4F0F8': F(f'M{x-50} {y-26}Q{x} {y-38} {x+50} {y-26}Q{x+60} {y} {x+48} {y+24}Q{x} {y+34} {x-48} {y+24}Q{x-60} {y} {x-50} {y-26}Z', c)
kal = lambda x, y, n: R(x, y, 118, 112, '#fff', 6) + R(x, y, 118, 26, '#D9654A', 6) + ''.join(R(x + 11 + 21 * (i % 5), y + 36 + 24 * (i // 5), 13, 13, '#CBD8E8', 3) for i in range(15)) + ''.join(S(f'M{x+11+21*(i%5)} {y+36+24*(i//5)}l13 13', '#D9654A', 4) for i in range(n))
vase = lambda x, y: ''.join(S(f'M{x} {y-40}Q{x+a*.4:.0f} {y-80} {x+a} {y-b}', '#5F9A7A', 5) + ''.join(C(x + a + p, y - b + q, 9, f) for p, q in ((0, -9), (9, 0), (0, 9), (-9, 0))) + C(x + a, y - b, 6, '#F6D36B') for a, b, f in ((-32, 104, '#E9A98A'), (0, 124, '#D9654A'), (32, 104, '#C98BA0'))) + F(f'M{x-20} {y-52}H{x+20}L{x+15} {y}H{x-15}Z', '#8FC1D6')
aviser = lambda x, y, n: ''.join(F(f'M{x+(i%2)*9} {y-15*i}h112l12 16h-116z', ('#F7F4EC', '#E4DFD2')[i % 2]) + S(f'M{x+20+(i%2)*9} {y+6-15*i}h64', '#8D887B', 4) for i in range(n))
dag_bg = rum('#F3E3D8', '#CBA57B') + R(228, 60, 140, 170, '#BFDCEB', 8) + S('M298 60V230M228 146H368', '#fff', 7) + '<rect x="228" y="60" width="140" height="170" rx="8" fill="none" stroke="#fff" stroke-width="9"/>' + seng_
gard = lambda t: S('M196 44H402', '#C9A77A', 8) + (F('M206 44H252Q246 140 254 250H200Z', '#C98BA0') + F('M344 44H392L398 250H344Q352 140 344 44Z', '#C98BA0') if t == 0 else F('M204 44H394L400 250H198Z', '#C98BA0') + ''.join(S(f'M{x} 50Q{x-5} 150 {x+2} 246', '#A86C82', 4) for x in range(222, 390, 24)))
bordl = lambda: R(424, 392, 104, 110, '#8F7455', 7) + S('M434 446H518', '#6B563E', 4) + C(476, 424, 5, '#E3C08F') + C(476, 470, 5, '#E3C08F')
brill = lambda x, y, k=1, kn=False: f'<g transform="translate({x} {y}) scale({k})">' + ''.join(f'<circle cx="{a}" cy="0" r="17" fill="#DCEBF2" stroke="#3A3734" stroke-width="5"/>' for a in (-21, 21)) + S('M-5 -3Q0 -8 5 -3M-38 -4L-50 -12M38 -4L50 -12', '#3A3734', 5) + (S('M12 -12L22 2L16 9L30 12M22 2L32 -6', '#3A3734', 3) if kn else '') + '</g>'
kat = lambda x, y: E_(x, y, 46, 23, '#E3A15A') + C(x + 38, y - 13, 18, '#E3A15A') + F(f'M{x+24} {y-24}l3 -17l12 9zM{x+40} {y-32}l12 -9l3 17z', '#E3A15A') + S(f'M{x-42} {y+4}q-22 14 -2 20q26 4 44 -2', '#C98543', 9) + S(f'M{x+31} {y-13}q4 4 7 0M{x+42} {y-13}q4 4 7 0', '#3A3734', 2.5) + S(f'M{x-14} {y-21}v14M{x} {y-22}v14', '#C98543', 5)
stue2 = lambda: R(286, 566, 200, 18, TRAE, 8) + S('M306 584V648M466 584V648', TRM, 13)
rollator = lambda x, y: S(f'M{x} {y}V{y-128}M{x+66} {y}L{x+22} {y-128}M{x+8} {y-54}H{x+42}', '#3E5A9E', 9) + S(f'M{x-20} {y-130}H{x+24}', '#2A2824', 11) + R(x - 2, y - 74, 48, 13, '#2A2824', 5) + C(x, y + 3, 12, '#2A2824') + C(x + 66, y + 3, 12, '#2A2824') + C(x, y + 3, 4, '#D9D2C2') + C(x + 66, y + 3, 4, '#D9D2C2')
A = {
 'gerda': (kok_bg, {
    'kaffe': [kop(76, 356, '#D9654A'), kop(76, 356, '#D9654A', True) + E_(76, 325, 13, 3, '#8A6A54')],
    'mad': [tal2(196, 350), tal2(196, 350, mad(196, 350))],
    'komfur': [R(312, 350, 108, 7, '#2A2824', 3) + gryde(366, 352, 84, 46, '#3F8F84'), R(312, 350, 108, 7, '#E8542A', 3) + E_(366, 350, 72, 13, '#FF9A5A', ' opacity=".5"') + gryde(366, 352, 84, 46, '#5B5148') + S('M340 268Q326 244 344 226Q358 208 344 186M382 268Q370 244 386 224Q400 206 386 184', '#8D887B', 9, ' opacity=".65"')],
    'vand': [F('M462 268H530L524 356H468Z', '#E3F0F5') + F('M466 326H527L524 356H468Z', '#9CCBE0') + S('M530 284q26 4 -4 44', '#CFE2E8', 9), F('M462 268H530L524 356H468Z', '#E3F0F5') + F('M463 282H529L524 356H468Z', '#9CCBE0') + S('M530 284q26 4 -4 44', '#CFE2E8', 9)],
    'blomster': [F('M604 304H644L639 356H609Z', '#8FC1D6'), vase(624, 356)],
    'kalender': [kal(36, 84, 9)] * 2, 'ur': [ur(356, 112, 40)] * 2}),
 'boerge': (stu_bg + R(474, 268, 118, 232, '#EFE6D4', 4) + R(486, 280, 94, 220, '#A9B99E', 3) + C(500, 398, 6, '#F0B93A'), {
    'stol': [stolen(0), stolen(0) + f'<g transform="rotate(-12 122 436)">{pude(134, 440)}</g>' + F('M112 530Q190 510 270 532L280 628Q240 642 196 632Q150 642 104 630Z', '#3F8F84') + S('M118 560Q196 544 274 562M112 594Q196 580 278 596', '#8CC7BE', 7)],
    'sko': [F('M508 566Q510 536 532 538Q548 548 576 552Q588 560 584 570H510Z', '#5A3724') + F('M548 592Q550 562 572 564Q588 574 616 578Q628 586 624 596H550Z', '#5A3724'), F('M612 560Q614 534 634 536Q648 546 674 550Q684 556 680 566H614Z', '#5A3724') + F('M632 552l34 6', '#5A3724') + '<g transform="translate(22 -46)">' + F('M470 588Q472 560 504 560Q540 562 552 582Q556 594 544 596H480Q470 596 470 588Z', '#C98BA0') + F('M470 588Q474 562 504 562L512 584Z', '#E7B9C6') + F('M510 624Q512 596 544 596Q580 598 592 618Q596 630 584 632H520Q510 632 510 624Z', '#C98BA0') + F('M510 624Q514 598 544 598L552 620Z', '#E7B9C6') + '</g>'],
    'bord': [stue2() + ''.join(R(300 + 24 * i, 545, 22, 20, ('#5F9A7A', '#8FC1D6', '#F0B93A')[i % 3], 4) for i in range(3)), stue2() + ''.join(R(300 + 24 * i, 545, 22, 20, ('#5F9A7A', '#8FC1D6', '#F0B93A')[i % 3], 4) for i in range(7))],
    'avis': [aviser(560, 648, 1), aviser(560, 650, 5)],
    'piller': [R(20, 262, 200, 13, TRAE, 5) + aeske(36, 220, 5), R(20, 262, 200, 13, TRAE, 5) + aeske(36, 220, 2)],
    'tv': [R(616, 330, 104, 72, '#2A2824', 7) + R(624, 338, 96, 56, '#5F9A5A', 3) + S('M672 338V394', '#fff', 3) + R(606, 402, 114, 98, TRAE, 6) + S('M616 450H716', TRM, 4)] * 2,
    'plante': [R(560, 212, 124, 12, TRAE, 5) + plante(622, 210, .82)] * 2}),
 'inger': (dag_bg, {
    'bord': [bordl(), bordl()],
    'lampe': [S('M500 392V344', '#C9A77A', 7) + F('M470 346L484 300H516L530 346Z', '#F0B93A'), sk(590, 616, 76, 8) + S('M526 590L588 602', '#7A5530', 9) + E_(522, 589, 9, 22, '#7A5530') + F('M584 582L664 574L652 640L574 622Z', '#F0B93A') + F('M584 582L574 622L562 618L570 584Z', '#C08A1E')],
    'briller': [brill(452, 380, .5), brill(396, 652, 1, True)],
    'pude': [E_(66, 456, 62, 26, '#F4F0F8'), E_(66, 456, 62, 26, '#F4F0F8') + F('M52 440Q62 432 74 438Q88 442 80 452Q68 460 56 454Q46 448 52 440Z', '#C24A3E')],
    'piller': [R(540, 262, 150, 13, TRAE, 5) + R(566, 206, 46, 56, '#F4F1E8', 7) + R(570, 192, 38, 16, '#D9654A', 5) + R(566, 224, 46, 20, '#D9654A', 0) + F('M640 262V214Q640 208 646 208H676V262Z', '#fff') + S('M648 224h20M648 236h20', '#D9654A', 4)] * 2,
    'kat': [kat(236, 432), kat(292, 222)],
    'foto': [ramme(60, 200, 92, 108, C(106, 238, 16, '#EBC3A4') + F('M76 300Q78 262 106 262Q134 262 136 300Z', '#3E5A9E'))] * 2,
    'gardin': [gard(0)] * 2}),
 'svend': (stu_bg, {
    'gardin': [F('M224 72H278Q272 170 280 268H216Z', '#E0A458') + F('M412 72H466L474 268H410Q418 170 412 72Z', '#E0A458') + S('M210 72H480', '#8F6E48', 9), F('M222 72H468L476 268H214Z', '#E0A458') + ''.join(S(f'M{x} 80Q{x-5} 170 {x+2} 264', '#C08439', 5) for x in range(244, 460, 28)) + S('M210 72H480', '#8F6E48', 9)],
    'stol': [stolen(0)] * 2,
    'tv': [R(500, 330, 130, 90, '#2A2824', 7) + R(509, 339, 112, 70, '#3A3734', 3) + R(486, 420, 158, 82, TRAE, 6) + S('M496 460H634', TRM, 4), R(500, 330, 130, 90, '#2A2824', 7) + R(509, 339, 112, 70, '#5F9A5A', 3) + S('M565 339V409', '#fff', 3) + S('M644 344q16 24 0 48M660 332q24 36 0 72', '#D9654A', 6) + R(486, 420, 158, 82, TRAE, 6) + S('M496 460H634', TRM, 4)],
    'bord': [stue2() + tal2(352, 558) + kop(444, 566), stue2() + tal2(352, 558, brod(352, 558)) + kop(444, 566, fuld=True)],
    'rollator': [rollator(520, 640), f'<g transform="translate(108 -22)">{rollator(520, 640)}</g>' + ''.join(E_(x, y, 9, 5, '#8F6E48') for x, y in ((520, 622), (546, 636), (500, 650), (560, 612)))],
    'foto': [ramme(520, 96, 130, 104, C(562, 136, 13, '#EBC3A4') + C(606, 142, 11, '#EBC3A4') + F('M540 188Q542 154 562 154Q584 154 586 188Z', '#5F9A7A') + F('M588 188Q590 158 606 158Q626 158 628 188Z', '#D9654A'))] * 2,
    'ur': [ur(112, 170, 42)] * 2}),
 'karen': (dag_bg, {
    'chok': [bordl() + R(436, 368, 80, 24, '#8A3F4B', 4) + ''.join(C(449 + 18 * i, 372, 5, '#5A2730' if i > 1 else '#D9A07A') for i in range(4)), bordl() + ''.join(R(432, 368 - 26 * i, 88, 24, c, 4) + S(f'M476 {368-26*i}v24', '#F0B93A', 5) for i, c in enumerate(('#8A3F4B', '#3E5A9E', '#5F9A7A')))],
    'kjole': [R(556, 96, 132, 404, '#A9835A', 8) + R(568, 110, 108, 378, '#8F6E48', 4) + S('M600 150H644L622 130Z', STAAL, 5) + F('M596 152H648L640 230L668 372H576L604 230Z', '#7A5EA8') + S('M604 232H640', '#F0B93A', 9), R(556, 96, 132, 404, '#A9835A', 8) + R(568, 110, 108, 378, '#8F6E48', 4) + S('M600 150H644L622 130Z', STAAL, 5) + F('M604 152H640L632 230L652 372H592L612 230Z', '#7A5EA8') + S('M611 232H633', '#F0B93A', 9) + ''.join(S(f'M{x} {y}l12 6', '#E9ECEF', 5) for x, y in ((594, 196), (594, 262), (640, 196), (642, 262)))],
    'tand': [R(20, 338, 130, 12, TRAE, 5) + F('M58 278H108L103 338H63Z', '#E3F0F5'), R(20, 338, 130, 12, TRAE, 5) + F('M58 278H108L103 338H63Z', '#E3F0F5') + F('M60 296H106L103 338H63Z', '#9CCBE0') + F('M66 318Q83 298 100 318Q98 332 90 326Q83 318 76 326Q68 332 66 318Z', '#E58F8F') + ''.join(R(69 + 7 * i, 317 - (3 if 0 < i < 3 else 0), 6, 8, '#fff', 2) for i in range(4))],
    'strik': [sk(474, 648, 60) + '<g transform="translate(0 28)">' + R(420, 566, 108, 54, '#C9A06A', 14) + S('M430 580H518M428 598H520', '#A8804E', 4) + F('M438 508Q488 494 540 508L536 572H444Z', '#D9654A') + ''.join(S(f'M442 {y}H538', '#F0B9A8', 4) for y in (526, 544)) + S('M424 498L560 516', '#8D887B', 7) + '</g>', sk(474, 648, 60) + '<g transform="translate(0 28)">' + R(420, 566, 108, 54, '#C9A06A', 14) + S('M430 580H518M428 598H520', '#A8804E', 4) + C(462, 562, 22, '#D9654A') + S('M446 552Q462 566 478 556M444 566Q462 578 480 568', '#F0B9A8', 3.5) + C(500, 564, 16, '#8FC1D6') + S('M430 540L520 562', '#8D887B', 7) + '</g>'],
    'foto': [ramme(56, 116, 92, 108, C(102, 156, 15, '#EBC3A4') + F('M74 214Q76 178 102 178Q128 178 130 214Z', '#5F9A7A'))] * 2,
    'gardin': [gard(0)] * 2, 'plante': [plante(300, 232, .55)] * 2}),
 'ole': (kok_bg, {
    'kop': [kop(92, 356, '#3E5A9E', True), F('M104 352Q160 344 214 354Q232 366 206 366H132Q100 366 104 352Z', '#6B4630') + S('M196 366V398M176 366V384', '#6B4630', 8) + f'<g transform="rotate(-88 92 336)">{kop(92, 352, "#3E5A9E")}</g>'],
    'mad': [tal2(236, 350, brod(238, 350)), tal2(236, 350) + f'<g transform="translate(268 634) rotate(196)">{brod(0, 0)}</g>' + E_(266, 656, 34, 6, '#1C1A17', ' opacity=".1"')],
    'avis': [F('M470 352L484 312H590L602 352Z', '#F7F4EC') + S('M496 324h50M494 336h92', '#6E675B', 5) + R(556, 318, 26, 12, '#8FC1D6', 2), F('M470 352L484 312H590L602 352Z', '#F7F4EC') + S('M494 326h92M530 339h56', '#6E675B', 5) + R(492, 333, 28, 13, '#8FC1D6', 2)],
    'telefon': [R(606, 238, 62, 92, '#3A3734', 9) + R(596, 226, 24, 104, '#2A2824', 11) + ''.join(C(636 + 14 * (i % 2), 266 + 16 * (i // 2), 4.5, '#D9D2C2') for i in range(6)), R(606, 238, 62, 92, '#3A3734', 9) + ''.join(C(636 + 14 * (i % 2), 266 + 16 * (i // 2), 4.5, '#D9D2C2') for i in range(6)) + S('M618 330C606 380 640 410 622 460', '#2A2824', 5, ' stroke-dasharray="1 9"') + R(610, 458, 24, 100, '#2A2824', 11)],
    'ur': [ur(356, 118, 40)] * 2, 'hylde': [R(22, 76, 196, 116, '#E3D3B4', 7) + S('M22 134H218', TRM, 7) + tal(76, 126) + R(140, 96, 30, 34, '#D9654A', 5) + R(44, 150, 30, 36, '#5F9A7A', 5) + R(100, 156, 50, 30, '#3E5A9E', 5)] * 2,
    'urter': [''.join(F(f'M{x-15} 330H{x+15}L{x+11} 356H{x-11}Z', '#D98A5F') + ''.join(E_(x + a, 330 - b, 10, 13, f) for a, b, f in ((-10, 10, '#5F9A7A'), (8, 12, '#77B090'), (0, 24, '#5F9A7A'))) for x in (404, 440))] * 2}),
}
UD2 = {n: {'b': b, 't': t} for n, (b, t) in A.items()}
if __name__ == '__main__':
    open('data/anderledesscener.js', 'w', encoding='utf-8').write('// Origo · de seks hjem til "Noget er anderledes". Lavet med gen/anderledes.py, ret dér. b = baggrund, t = hver ting [som det plejer, i dag].\nOB.ANDSCENE = ' + json.dumps(UD2, ensure_ascii=False) + ';\n')
    if len(sys.argv) > 1: open(sys.argv[1], 'w', encoding='utf-8').write('<body style="margin:0;background:#777;display:grid;grid-template-columns:repeat(6,460px);gap:8px">' + ''.join(f'<svg viewBox="0 0 {W} {H}" width="460">{v["b"]}{"".join(x[i] for x in v["t"].values())}</svg>' for i in (0, 1) for v in UD2.values()))
