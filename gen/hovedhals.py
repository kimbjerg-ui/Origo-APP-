#!/usr/bin/env python3
"""Tegner de fire skemaer til kapitlet Hoved og hals i dybden (dansk og engelsk). Kør fra repoets rod: python3 gen/hovedhals.py
Egne tegninger fra bunden. Skematiske, ikke målfaste."""
import html
INK, MUT, PAP, RED, BLU, GRN, OKR, GUL = '#1C1A17', '#4A443D', '#FBF8F2', '#B23A1E', '#2F5F9E', '#2E7D4F', '#7A6A3A', '#E3B23C'
def T(x, y, s, size=15, a='start', f=INK, b=False):
    return f'<text x="{x}" y="{y}" font-size="{size}" text-anchor="{a}" fill="{f}"{" font-weight=\"bold\"" if b else ""}>{html.escape(s)}</text>'
def side(navn, titel, krop, h=540):
    for i, e in enumerate(('', '-en')):
        s = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 {h}" font-family="Arial, Helvetica, sans-serif" fill="{INK}" role="img" aria-label="{html.escape(titel[i])}">'
             f'<defs><marker id="a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="{MUT}"/></marker></defs>'
             f'<rect width="800" height="{h}" fill="{PAP}"/><text x="400" y="34" text-anchor="middle" font-family="Georgia, serif" font-size="24" font-weight="bold">{html.escape(titel[i])}</text>{krop(i)}</svg>')
        open(f'img/{navn}{e}.svg', 'w', encoding='utf-8').write(s)
def nr(x, y, n, f=RED): return f'<circle cx="{x}" cy="{y}" r="12" fill="{f}" stroke="#fff" stroke-width="1.5"/>' + T(x, y + 5, str(n), 14, 'middle', '#fff', True)

# 1. Kraniebunden set ovenfra
def kranie(i):
    s = '<path d="M225 62C120 62 78 150 62 245C40 390 110 515 225 515C340 515 410 390 388 245C372 150 330 62 225 62Z" fill="#E9DFC9" stroke="#4A443D" stroke-width="3"/>'
    s += '<path d="M225 80C140 80 104 140 92 205C140 190 185 205 225 222C265 205 310 190 358 205C346 140 310 80 225 80Z" fill="#F6EFDF" stroke="#A8977A" stroke-width="2"/>'
    s += '<path d="M88 222C62 290 74 330 96 352C130 340 165 318 200 296L200 238C165 222 125 210 88 222ZM362 222C388 290 376 330 354 352C320 340 285 318 250 296L250 238C285 222 325 210 362 222Z" fill="#DDCBA6" stroke="#A8977A" stroke-width="2"/>'
    s += '<path d="M104 366C140 350 180 326 204 312L246 312C270 326 310 350 346 366C340 440 290 498 225 498C160 498 110 440 104 366Z" fill="#CDB587" stroke="#A8977A" stroke-width="2"/>'
    s += '<rect x="204" y="244" width="42" height="44" rx="12" fill="#F6EFDF" stroke="#A8977A" stroke-width="2"/>'
    s += '<rect x="212" y="112" width="11" height="58" rx="5" fill="#4A443D"/><rect x="227" y="112" width="11" height="58" rx="5" fill="#4A443D"/><ellipse cx="225" cy="410" rx="34" ry="42" fill="#4A443D"/>'
    g = ('Forreste grav', 'Anterior fossa'), ('Midterste', 'Middle'), ('Bageste grav', 'Posterior fossa'), ('Sella', 'Sella')
    s += T(290, 130, ('Forreste', 'Anterior')[i], 14, 'middle', MUT, True) + T(290, 147, ('grav', 'fossa')[i], 14, 'middle', MUT, True) + T(112, 262, g[1][i], 14, 'middle', MUT, True) + T(225, 482, g[2][i], 14, 'middle', MUT, True) + T(225, 271, g[3][i], 13, 'middle', MUT)
    huller = [(197, 212, 2), (172, 232, 3), (166, 262, 4), (152, 290, 5), (128, 306, 6), (186, 298, 7), (160, 352, 8), (158, 382, 9), (176, 412, 10)]
    for x, y, _ in huller: s += f'<ellipse cx="{450-x}" cy="{y}" rx="7" ry="5" fill="#4A443D"/>'
    s += nr(196, 141, 1) + ''.join(nr(*h) for h in huller) + nr(225, 410, 11)
    L = [(('Lamina cribrosa', 'Cribriform plate'), 'I'), (('Canalis opticus', 'Optic canal'), 'II + a. ophthalmica'), (('Fissura orbitalis superior', 'Superior orbital fissure'), 'III, IV, V1, VI'), (('Foramen rotundum',) * 2, 'V2'), (('Foramen ovale',) * 2, 'V3'), (('Foramen spinosum',) * 2, 'a. meningea media'), (('Canalis caroticus', 'Carotid canal'), 'a. carotis interna'), (('Porus acusticus internus', 'Internal acoustic opening'), 'VII, VIII'), (('Foramen jugulare', 'Jugular foramen'), 'IX, X, XI + v. jugularis int.'), (('Canalis n. hypoglossi', 'Hypoglossal canal'), 'XII'), (('Foramen magnum',) * 2, ('forlænget marv, aa. vertebrales', 'medulla, aa. vertebrales')[i])]
    for k, (n, ind) in enumerate(L):
        y = 74 + k * 41; s += nr(438, y, k + 1) + T(460, y - 2, n[i], 16, b=True) + T(460, y + 16, ind, 14, f=MUT)
    return s + T(225, 532, ('Set ovenfra. Panden er øverst.', 'Seen from above. Forehead at the top.')[i], 13, 'middle', MUT)
side('d-kraniebund', ('Kraniebundens huller', 'Openings of the skull base'), kranie, 548)

# 2. Halsen i tværsnit
def hals(i):
    s = '<ellipse cx="270" cy="285" rx="236" ry="215" fill="#F3D9C4" stroke="#4A443D" stroke-width="2.5"/><ellipse cx="270" cy="285" rx="222" ry="201" fill="#FBF1E4" stroke="#B23A1E" stroke-width="5"/>'
    mus = lambda d: f'<path d="{d}" fill="#C9705A" stroke="#B23A1E" stroke-width="4"/>'
    s += mus('M112 148C150 118 180 120 178 142C160 182 118 214 82 222C76 196 88 170 112 148Z') + mus('M428 148C390 118 360 120 362 142C380 182 422 214 458 222C464 196 452 170 428 148Z')
    s += mus('M84 380C110 398 170 420 262 432L262 474C180 470 112 432 84 380Z') + mus('M456 380C430 398 370 420 278 432L278 474C360 470 428 432 456 380Z')
    # dybt lag
    s += '<path d="M270 262C330 262 372 290 384 330C396 380 340 422 270 422C200 422 144 380 156 330C168 290 210 262 270 262Z" fill="#F7E7D2" stroke="#2E7D4F" stroke-width="5"/>'
    dyb = lambda x, y, rx, ry: f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="#D98F78"/>'
    s += dyb(246, 280, 15, 9) + dyb(294, 280, 15, 9) + dyb(192, 312, 22, 15) + dyb(348, 312, 22, 15) + dyb(205, 382, 34, 22) + dyb(335, 382, 34, 22)
    s += '<ellipse cx="270" cy="318" rx="42" ry="28" fill="#E9DFC9" stroke="#4A443D" stroke-width="2"/><path d="M232 344L262 384L270 408L278 384L308 344Z" fill="#E9DFC9" stroke="#4A443D" stroke-width="2"/><circle cx="270" cy="358" r="12" fill="#fff" stroke="#4A443D" stroke-width="2"/>'
    # midterste lag
    s += '<path d="M270 118C330 118 344 160 338 200C332 240 306 252 270 252C234 252 208 240 202 200C196 160 210 118 270 118Z" fill="#FDF7EC" stroke="#2F5F9E" stroke-width="5"/>'
    s += dyb(240, 134, 20, 7) + dyb(300, 134, 20, 7) + '<path d="M222 160C214 196 226 214 238 206L240 176L300 176L302 206C314 214 326 196 318 160C300 150 240 150 222 160Z" fill="#A8566B"/>'
    s += '<circle cx="270" cy="190" r="25" fill="#fff" stroke="#4A443D" stroke-width="4"/><ellipse cx="270" cy="232" rx="22" ry="10" fill="#E5A79A" stroke="#4A443D" stroke-width="2"/>'
    for m in (1, -1):
        X = lambda x: x if m == 1 else 540 - x
        s += f'<ellipse cx="{X(168)}" cy="236" rx="34" ry="28" fill="#fff" stroke="#7A6A3A" stroke-width="4" stroke-dasharray="6 4"/><circle cx="{X(180)}" cy="232" r="12" fill="#B23A1E"/><circle cx="{X(154)}" cy="230" r="14" fill="#2F5F9E"/><circle cx="{X(168)}" cy="253" r="6" fill="#E3B23C" stroke="#4A443D"/>'
    s += nr(270, 190, 1, INK) + nr(270, 232, 2, INK) + nr(308, 178, 3, INK) + nr(270, 318, 4, INK) + nr(420, 172, 5, INK) + nr(376, 442, 6, INK) + nr(348, 312, 7, INK) + nr(410, 256, 8, INK)
    n = [('Luftrør', 'Trachea'), ('Spiserør', 'Oesophagus'), ('Skjoldbruskkirtel', 'Thyroid gland'), ('Halshvirvel', 'Cervical vertebra'), ('Sternocleidomastoideus', 'Sternocleidomastoid'), ('Trapezius', 'Trapezius'), ('Scaleni', 'Scalenes'), ('Karskeden', 'Carotid sheath')]
    for k, q in enumerate(n): s += nr(540, 78 + k * 30, k + 1, INK) + T(562, 83 + k * 30, q[i], 15)
    s += T(530, 340, ('Fasciens lag', 'Layers of the fascia')[i], 16, b=True)
    for k, (c, q) in enumerate([(RED, ('Overfladisk lag', 'Superficial layer')), (BLU, ('Midterste lag', 'Middle layer')), (GRN, ('Dybt lag', 'Deep layer'))]): s += f'<line x1="530" y1="{363+k*26}" x2="556" y2="{363+k*26}" stroke="{c}" stroke-width="6"/>' + T(566, 368 + k * 26, q[i], 15)
    s += T(530, 452, ('I karskeden', 'In the carotid sheath')[i], 16, b=True)
    for k, (c, q) in enumerate([(RED, ('A. carotis', 'Carotid artery')), (BLU, ('V. jugularis interna', 'Internal jugular vein')), (GUL, ('N. vagus', 'Vagus nerve'))]): s += f'<circle cx="541" cy="{471+k*24}" r="8" fill="{c}"/>' + T(566, 476 + k * 24, q[i], 15)
    return s + T(270, 60, ('Forrest', 'Front')[i], 14, 'middle', MUT) + T(270, 522, ('Bagest', 'Back')[i], 14, 'middle', MUT)
side('d-halsfascier', ('Halsens rum i tværsnit', 'The spaces of the neck in cross-section'), hals)

# 3. A. carotis og grenene
def karotis(i):
    s = '<path d="M392 56C520 40 640 90 650 190C654 235 636 262 640 300C644 372 660 420 676 500L380 500C384 460 372 432 340 424C290 420 262 412 262 384C262 366 268 356 260 342C252 332 262 322 258 312C240 304 222 298 226 286C232 268 254 240 258 214C262 130 300 70 392 56Z" fill="#F3E6D3" stroke="#A8977A" stroke-width="2.5"/>'
    s += '<path d="M330 372C380 384 440 372 476 340L492 268" fill="none" stroke="#A8977A" stroke-width="3" stroke-dasharray="7 5"/><ellipse cx="520" cy="250" rx="13" ry="21" fill="#EAD3B8" stroke="#A8977A" stroke-width="2.5"/>'
    r = lambda d, w=7, c=RED: f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round"/>'
    s += r('M520 500L520 424', 15) + r('M524 424C552 380 548 320 545 270C542 220 520 190 480 165', 11, OKR) + '<ellipse cx="528" cy="410" rx="13" ry="16" fill="#7A6A3A"/>' + r('M518 424C500 385 500 320 496 270C494 235 482 205 462 172', 10)
    s += r('M508 402C480 404 462 420 456 446', 5) + r('M503 380C470 362 430 352 384 352', 5) + r('M501 362C470 366 440 384 414 380C380 350 340 320 306 262', 6) + r('M502 345C540 330 580 300 606 262', 5) + r('M497 285C450 272 410 280 350 292', 6)
    lab = [(140, 470, ('A. thyroidea superior', 'Superior thyroid'), 455, 446), (140, 412, ('A. lingualis', 'Lingual'), 392, 354), (100, 348, ('A. facialis', 'Facial'), 352, 324), (100, 285, ('A. maxillaris', 'Maxillary'), 352, 292), (140, 130, ('A. temporalis superf.', 'Superficial temporal'), 464, 176)]
    for x, y, q, tx, ty in lab: s += f'<line x1="{x+84}" y1="{y-5}" x2="{tx}" y2="{ty}" stroke="{MUT}" stroke-width="1.3"/><rect x="{x-88 if x>=100 else 4}" y="{y-24}" width="176" height="32" rx="6" fill="#fff" stroke="{RED}"/>' + T(x, y - 3, q[i], 14, 'middle')
    s += T(400, 122, ('Til hjernen', 'To the brain')[i], 15, 'middle', OKR, True) + f'<line x1="430" y1="132" x2="474" y2="160" stroke="{OKR}" stroke-width="2.5" marker-end="url(#a)"/>'
    s += T(668, 246, 'A. occipitalis' if i == 0 else 'Occipital', 14) + f'<line x1="664" y1="242" x2="612" y2="256" stroke="{MUT}" stroke-width="1.3"/>'
    s += T(668, 318, ('A. carotis interna', 'Internal carotid')[i], 14, f=OKR, b=True) + T(668, 336, ('Ingen grene på halsen', 'No branches in the neck')[i], 12, f=MUT) + f'<line x1="664" y1="314" x2="554" y2="326" stroke="{OKR}" stroke-width="1.6"/>'
    s += T(668, 402, ('Sinus caroticus', 'Carotid sinus')[i], 14, b=True) + T(668, 420, ('Måler blodtryk', 'Measures pressure')[i], 12, f=MUT) + f'<line x1="664" y1="398" x2="542" y2="409" stroke="{MUT}" stroke-width="1.3"/>'
    s += T(538, 482, ('A. carotis communis', 'Common carotid')[i], 13, b=True)
    return s + T(400, 528, ('Rød: a. carotis externa med grene. Brun: a. carotis interna. Skematisk.', 'Red: external carotid with branches. Brown: internal carotid. Schematic.')[i], 13, 'middle', MUT)
side('d-karotis', ('Halspulsåren og dens grene', 'The carotid artery and its branches'), karotis)

# 4. H-testen
def oeje(i):
    F = {'III': GRN, 'IV': RED, 'VI': BLU}; s = ''
    s += T(400, 62, ('Personens højre øje, set af dig. Næsen er til højre på tegningen.', 'The person’s right eye, as you see it. The nose is to the right in the drawing.')[i], 14, 'middle', MUT)
    s += '<path d="M716 205C742 250 768 292 762 318C754 336 734 336 716 328" fill="none" stroke="#4A443D" stroke-width="3"/>' + T(735, 358, ('Næse', 'Nose')[i], 14, 'middle', MUT)
    s += f'<g stroke="{MUT}" stroke-width="3" fill="none"><line x1="286" y1="270" x2="252" y2="270" marker-end="url(#a)"/><line x1="514" y1="270" x2="548" y2="270" marker-end="url(#a)"/></g>'
    s += '<path d="M290 270C330 205 470 205 510 270C470 335 330 335 290 270Z" fill="#fff" stroke="#4A443D" stroke-width="3"/><circle cx="400" cy="270" r="42" fill="#7FA3B5" stroke="#4A443D" stroke-width="2"/><circle cx="400" cy="270" r="17" fill="#1C1A17"/><circle cx="408" cy="261" r="5" fill="#fff"/>'
    K = [(50, 95, ('Ud og op', 'Out and up'), 'Rectus superior', 'III'), (50, 235, ('Ud', 'Out'), 'Rectus lateralis', 'VI'), (50, 375, ('Ud og ned', 'Out and down'), 'Rectus inferior', 'III'), (550, 95, ('Ind og op', 'In and up'), 'Obliquus inferior', 'III'), (550, 235, ('Ind', 'In'), 'Rectus medialis', 'III'), (550, 375, ('Ind og ned', 'In and down'), 'Obliquus superior', 'IV')]
    for x, y, r, m, n in K:
        w = 200 if x == 50 else 158 if y == 235 else 200
        s += f'<rect x="{x}" y="{y}" width="{w}" height="72" rx="8" fill="{F[n]}"/>' + T(x + w / 2, y + 22, r[i], 14, 'middle', '#fff') + T(x + w / 2, y + 43, m, 16, 'middle', '#fff', True) + T(x + w / 2, y + 62, f'N. {n}', 14, 'middle', '#fff')
    s += f'<g stroke="{MUT}" stroke-width="3">' + ''.join(f'<line x1="{x}" y1="{a}" x2="{x}" y2="{b}" marker-end="url(#a)"/>' for x in (150, 630) for a, b in ((233, 171), (309, 371))) + '</g>'
    for k, (c, q) in enumerate([(GRN, ('III Oculomotorius: fire af de seks', 'III Oculomotor: four of the six')), (RED, ('IV Trochlearis', 'IV Trochlear')), (BLU, ('VI Abducens', 'VI Abducens'))]):
        x = (60, 400, 600)[k]; s += f'<rect x="{x}" y="480" width="18" height="18" rx="4" fill="{c}"/>' + T(x + 26, 495, q[i], 15)
    return s
side('d-oejenmuskler', ('Øjets muskler og H-testen', 'The eye muscles and the H test'), oeje, 520)
