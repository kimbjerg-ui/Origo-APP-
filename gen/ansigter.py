# Origo · ansigter til de opdigtede personer (img/a-*.svg). Ingen af dem forestiller en rigtig person. Kør fra repoets rod: python3 gen/ansigter.py
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from figur import glat, sti
LYS, MEL, BRUN, MOERK, OLIV = ('#F0C6A6', '#DEAC89'), ('#E9B794', '#D69E79'), ('#B97F57', '#A26C46'), ('#8D5A3C', '#77492F'), ('#D79F76', '#C0885F')
A = { # hud, hår, stil, tøj, baggrund, ekstra
 'ku1': (MEL, '#5A3724', 'langt', '#D9654A', '#CFE5DC', ''), 'ku2': (MOERK, '#1E1714', 'knold', '#E8A33D', '#E5DBF0', ''), 'ku3': (LYS, '#C99A54', 'hale', '#3E5A9E', '#F3DDC9', ''), 'ku4': (OLIV, '#241814', 'langt', '#7A5EA8', '#F3E6C4', ''),
 'km1': (OLIV, '#2A1C18', 'bob', '#2F7D74', '#F3D6CF', ''), 'km2': (LYS, '#8A4B2E', 'bob', '#4F8F6B', '#D3DDF0', ''), 'km3': (MEL, '#B98B4E', 'langt', '#3E5A9E', '#CFE5DC', 'b'), 'km4': (BRUN, '#1E1714', 'langt', '#D9654A', '#D3DDF0', ''),
 'kg1': (LYS, '#DAD5CC', 'knold', '#4F8F6B', '#E5DBF0', 'r'), 'kg2': (MEL, '#C9C4BC', 'bob', '#7A5EA8', '#F3E6C4', 'br'), 'kg3': (LYS, '#EFEBE3', 'kroel', '#D9654A', '#CFE5DC', 'r'), 'kg4': (MEL, '#B7B0A6', 'kroel', '#3E5A9E', '#F3DDC9', 'br'),
 'mu1': (LYS, '#5A3724', 'kort', '#2F7D74', '#F3E6C4', ''), 'mu2': (MOERK, '#1B1512', 'kort', '#E8A33D', '#D3DDF0', ''), 'mu3': (MEL, '#C99A54', 'kort', '#7A5EA8', '#CFE5DC', ''),
 'mm1': (OLIV, '#2A1C18', 'kort', '#3E5A9E', '#F3DDC9', 's'), 'mm2': (LYS, '#6B4630', 'kort', '#4F8F6B', '#E5DBF0', 'b'), 'mm3': (MEL, '#8E857B', 'kort', '#D9654A', '#D3DDF0', 's'), 'mm4': (BRUN, '#201815', 'kort', '#2F7D74', '#F3D6CF', 's'),
 'mg1': (LYS, '#C9C4BC', 'kort', '#3E5A9E', '#CFE5DC', 'r'), 'mg2': (MEL, '#D8D3CB', 'skaldet', '#4F8F6B', '#F3DDC9', 'r'), 'mg3': (LYS, '#E6E1D8', 'skaldet', '#7A5EA8', '#D3DDF0', 'bmr'), 'mg4': (MEL, '#DAD5CC', 'kort', '#D9654A', '#E5DBF0', 'mr'),
 'b1': (LYS, '#7A5230', 'barn', '#E8A33D', '#CFE5DC', ''),
 'b2': (MEL, '#8A4B2E', 'hale', '#7A5EA8', '#F3E6C4', '')}
for n, ((h, hm), hr, st, tr, bg, ex) in A.items():
    o = ''
    if st == 'langt': o += sti(glat([(-54, -20), (-40, -62), (0, -76), (40, -62), (54, -20), (58, 30), (52, 74), (30, 82), (-30, 82), (-52, 74), (-58, 30)]), hr)
    if st == 'bob': o += sti(glat([(-54, -20), (-40, -60), (0, -74), (40, -60), (54, -20), (57, 18), (47, 40), (-47, 40), (-57, 18)]), hr)
    if st == 'knold': o += f'<circle cx="0" cy="-76" r="20" fill="{hr}"/>'
    if st == 'hale': o += f'<path d="M34 -44C78 -34 72 34 56 58C50 24 44 0 38 -16Z" fill="{hr}"/>'
    if st == 'kroel': o += ''.join(f'<circle cx="{x}" cy="{y}" r="20" fill="{hr}"/>' for x, y in ((-46, -14), (-46, -38), (-28, -58), (0, -66), (28, -58), (46, -38), (46, -14)))
    o += f'<path d="M-20 40h40v44h-40z" fill="{hm}"/><path d="M-62 120C-62 84 -38 74 -20 71C-10 84 10 84 20 71C38 74 62 84 62 120Z" fill="{tr}"/>'
    if st not in ('langt', 'bob'): o += f'<ellipse cx="-48" cy="2" rx="8" ry="13" fill="{hm}"/><ellipse cx="48" cy="2" rx="8" ry="13" fill="{hm}"/>'
    o += sti(glat([(-46, -34), (0, -60), (46, -34), (46, 8), (33, 42), (0, 58), (-33, 42), (-46, 8)]), h)
    if 's' in ex: o += sti(glat([(-46, 4), (-38, 14), (-20, 18), (0, 15), (20, 18), (38, 14), (46, 4), (42, 32), (28, 54), (0, 64), (-28, 54), (-42, 32)]), hr) + f'<ellipse cx="0" cy="31" rx="17" ry="9" fill="{h}"/>'
    if st == 'skaldet': o += sti(glat([(-50, 2), (-52, -22), (-44, -40), (-40, -22), (-43, -2)]), hr) + sti(glat([(50, 2), (52, -22), (44, -40), (40, -22), (43, -2)]), hr)
    elif st == 'kort': o += sti(glat([(-49, -2), (-52, -34), (-30, -62), (2, -69), (34, -60), (53, -34), (49, -2), (42, -26), (18, -38), (-12, -34), (-38, -26)]), hr)
    elif st == 'barn': o += sti(glat([(-49, -6), (-53, -36), (-26, -66), (10, -70), (40, -56), (52, -30), (49, -6), (40, -20), (22, -18), (4, -26), (-16, -16), (-38, -20)]), hr)
    elif st == 'kroel': o += ''.join(f'<circle cx="{x}" cy="{y}" r="13" fill="{hr}"/>' for x, y in ((-32, -40), (-12, -47), (10, -47), (31, -40)))
    else: o += sti(glat([(-50, 4), (-53, -34), (-28, -62), (2, -69), (34, -60), (53, -34), (50, 4), (43, -20), (22, -42), (-6, -44), (-34, -28), (-43, -14)]), hr)
    br = '#A89F93' if 'r' in ex else hr
    o += f'<path d="M-30 -15q9 -6 19 -1M11 -16q10 -5 19 1" stroke="{br}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="-20" cy="-2" r="4.8" fill="#2A1C18"/><circle cx="20" cy="-2" r="4.8" fill="#2A1C18"/><path d="M1 0q-7 13 3 15" stroke="{hm}" stroke-width="4" fill="none" stroke-linecap="round"/>'
    if 'r' in ex: o += f'<path d="M-38 6q5 5 10 4M38 6q-5 5 -10 4M-14 -30q14 -4 28 0" stroke="{hm}" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
    if 'm' in ex: o += f'<path d="M0 21C-8 17 -20 20 -24 28C-14 31 -6 29 0 26C6 29 14 31 24 28C20 20 8 17 0 21Z" fill="{hr}"/>'
    o += '<path d="M-12 32Q0 36 12 32" stroke="#8A4A38" stroke-width="4.5" fill="none" stroke-linecap="round"/>'
    o += f'<ellipse cx="-31" cy="16" rx="8" ry="5" fill="#D9654A" opacity=".16"/><ellipse cx="31" cy="16" rx="8" ry="5" fill="#D9654A" opacity=".16"/>'
    if 'b' in ex: o += '<path d="M-6 -3q6 -4 12 0M-34 -4L-46 -7M34 -4L46 -7" stroke="#3A3734" stroke-width="3" fill="none"/><circle cx="-20" cy="-1" r="14" fill="#fff" fill-opacity=".18" stroke="#3A3734" stroke-width="3"/><circle cx="20" cy="-1" r="14" fill="#fff" fill-opacity=".18" stroke="#3A3734" stroke-width="3"/>'
    open(f'img/a-{n}.svg', 'w', encoding='utf-8').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><rect width="160" height="160" fill="{bg}"/><g transform="translate(80 88) scale(.84)">{o}</g></svg>\n')
