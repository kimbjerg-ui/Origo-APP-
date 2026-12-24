# Bygger data/kropsog.js: søgeindeks over alle dele i de fem dybde-modeller (skulder, albue, hånd, knæ, fod).
# Kør: python3 gen/kropsog.py   Rækker: [område, nøgle, type, navn, dansk(valgfri)]. Modellens navne er engelske eller latinske.
import json, struct, re, sys
sys.path.insert(0, 'gen')
from dansknavn import tr
OM = {'skulder': 'skulder', 'albue': 'albue', 'haand': 'haand', 'knae': 'knae', 'fod': 'fod2'}
rows, seen = [], set()
for reg, f in OM.items():
    d = open(f'3d/{f}.glb', 'rb').read(); n = struct.unpack('<I', d[12:16])[0]; j = json.loads(d[20:20 + n])
    for nd in j['nodes']:
        e = nd.get('extras') or {}
        if 't' not in e: continue
        t = e['t']; k = e.get('k') or f"{t}:{e['l']}"
        names = [x['n'] for x in e.get('dele', [])] or [e['l']]
        for nm in dict.fromkeys(names):
            if (reg, k, nm) in seen: continue
            seen.add((reg, k, nm)); da = tr(nm, t); rows.append([reg, k, t, nm] + ([da] if da and da != nm else []))
out = '// Origo · Søgeindeks til 3D-modellerne (genereret af gen/kropsog.py). [område, nøgle, type, navn, dansk(valgfri)]. Typer: m muskel, x muskel, b knogle, c brusk, l ledbånd/led/slimsæk, n nerve, a arterie, v vene, f fascie.\nOB.KROPSOG = ' + json.dumps(rows, ensure_ascii=False, separators=(',', ':')) + ';\n'
open('data/kropsog.js', 'w', encoding='utf-8').write(out); print(len(rows), len(out))
