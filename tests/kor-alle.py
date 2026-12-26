#!/usr/bin/env python3 -I
"""Samlet test af Origo. Kør fra repoets rod:  python3 -I tests/kor-alle.py
Starter selv en lokal server, tester dansk og engelsk og skriver OK eller FEJL for hvert punkt."""
import json, re, subprocess, sys, time, os, signal
from playwright.sync_api import sync_playwright
ROD = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); PORT = 8798; U = f'http://localhost:{PORT}/'
fejl = []
def ok(navn, betingelse, detalje=''):
    print(('OK   ' if betingelse else 'FEJL ') + navn + (f'  {detalje}' if detalje and not betingelse else ''))
    if not betingelse: fejl.append(navn)
# 1. Filer og versioner
html = open(f'{ROD}/app.html', encoding='utf-8').read(); sw = open(f'{ROD}/sw.js', encoding='utf-8').read()
scripts = [(s, v) for s, v in re.findall(r'<script src="([^"?]+)\?v=(\d+)"', html) if "'" not in s]
ok('Alle script-filer findes', all(os.path.exists(f'{ROD}/{s}') for s, _ in scripts), str([s for s, _ in scripts if not os.path.exists(f'{ROD}/{s}')]))
ok('Alle script-versioner er ens', len({v for _, v in scripts}) == 1, str({v for _, v in scripts}))
ok('Alle data-filer ligger i sw.js', all(s in sw for s, _ in scripts if s.startswith('data/') and s != 'data/openstax.js'), str([s for s, _ in scripts if s.startswith('data/') and s != 'data/openstax.js' and s not in sw]))
_imp = set(re.findall(r"^import .* from '\./([^']+)';", open(f'{ROD}/app.js', encoding='utf-8').read(), re.M)); _pre = set(re.findall(r'<link rel="modulepreload" href="([^"]+)"', html))
ok('app.html henter de samme modulnumre som app.js', _imp <= _pre, str(sorted(_imp - _pre)))
# sw.js viser filer med ?v= direkte fra telefonen. Ændret indhold med samme nummer ville give brugerne en gammel fil.
def _numre(laes):
    ud = {}
    for f in ('app.html', 'app.js', 'i18n.js', 'tutor.js', 'ai.js', 'mundtlig.js', 'dybdekort.js'):
        for n, v in re.findall(r"""['"](?:\./)?([\w/-]+\.(?:js|css))\?v=(\d+)""", laes(f) or ''): ud.setdefault(n, set()).add(v)
    return ud
def _git(f):
    r = subprocess.run(['git', 'show', 'origin/main:' + f], cwd=ROD, capture_output=True); return r.stdout.decode('utf-8', 'replace') if r.returncode == 0 else None
if _git('app.html'):
    _nu = _numre(lambda f: open(f'{ROD}/{f}', encoding='utf-8').read()); _foer = _numre(_git)
    _gl = [n for n, v in _nu.items() if v & _foer.get(n, set()) and (_git(n) is not None) and _git(n) != open(f'{ROD}/{n}', encoding='utf-8').read()]
    ok('Ændrede filer har fået et nyt nummer (?v=)', not _gl, str(_gl))
    if any(_git(n) != open(f'{ROD}/{n}', encoding='utf-8').read() for n in _nu if os.path.exists(f'{ROD}/{n}')):
        _c = lambda s: re.search(r"CACHE = '([^']+)'", s).group(1); ok('sw.js har fået et nyt lagernavn (CACHE)', _c(sw) != _c(_git('sw.js')))
for _s in ('index.html', 'en/index.html', 'app.html'):
    _m = re.search(r'og:image" content="https://[^/]+/([^?"]+)', open(f'{ROD}/{_s}', encoding='utf-8').read()); ok(f'{_s}: delebillede findes', bool(_m) and os.path.exists(f'{ROD}/{_m.group(1)}'))
for f in ['app.js'] + [s for s, _ in scripts]:
    r = subprocess.run(['node', '--check', f'{ROD}/{f}'], capture_output=True, text=True); ok('Syntaks ' + f, r.returncode == 0, r.stderr[:200])
_f = open(f'{ROD}/data/faggrupper.js', encoding='utf-8').read().split('OB.KERNE = {')[1]
kerne = {u: len(re.findall(r"'", l)) // 2 for u, l in re.findall(r'^  (\w+): \[(.*?)\]', _f, re.M)}
for _s in ('index.html', 'en/index.html'):
    _st = json.loads(re.search(r'const ST = (\{.*\});', open(f'{ROD}/{_s}', encoding='utf-8').read()).group(1))
    ok(f'{_s}: kapitler pr. studie svarer til OB.KERNE', {u: len(x['k']) for u, x in _st.items()} == kerne, str(kerne))
    _x = open(f'{ROD}/{_s}', encoding='utf-8').read(); _ul = re.search(r'<h3 id="stH">(\d+) .*?<ul id="stL"[^>]*>(.*?)</ul>', _x, re.S)
    ok(f'{_s}: tallet og listen fra start passer til fysioterapi', int(_ul.group(1)) == kerne['fys'] == _ul.group(2).count('<li>'), _ul.group(1))
ensvg = set(re.findall(r"'([a-z0-9-]+)'", re.search(r'const ENSVG = new Set\(\[([^\]]*)\]\)', open(f'{ROD}/app.js', encoding='utf-8').read()).group(1)))
filer = {f[:-7] for f in os.listdir(f'{ROD}/img') if f.endswith('-en.svg')}
ok('Alle engelske tegninger er koblet på i app.js (ENSVG)', filer <= ensvg, str(sorted(filer - ensvg)))
# 2. Browser
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT)], cwd=ROD, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1.2)
try:
    with sync_playwright() as p:
        b = p.chromium.launch()
        for lang in ('da', 'en'):
            c = b.new_context(viewport={'width': 430, 'height': 900}); pg = c.new_page(); errs = []; fire = set()
            pg.on('response', lambda r: fire.add(r.url) if r.status >= 400 else None)
            pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
            pg.add_init_script("localStorage.setItem('origo-velkommen','1');localStorage.setItem('origo-sprog','%s')" % lang)
            pg.goto(U + 'app.html'); pg.wait_for_timeout(1800)
            ok(f'[{lang}] Siden indlæses uden fejl', not errs, str(errs[:2]))
            fire.clear()
            ud = pg.evaluate("(()=>{const i=OB.FAGOMR.flatMap(f=>f.kaps);return OB.KAPITLER.filter(k=>!k.skjult&&!i.includes(k.id)).map(k=>k.id)})()"); ok(f'[{lang}] Alle synlige kapitler hører til et fag', not ud, str(ud))
            dob = pg.evaluate("(()=>{const o=[];for(const [k,ls] of Object.entries(OB.LEKTIONER))ls.forEach((l,i)=>{const s=new Set();for(const q of l.quiz){const n=(q.q+(q.t||'')).toLowerCase();if(s.has(n)&&!q.fig&&!OB.KAPITLER.find(x=>x.id===k)?.skjult)o.push(k+(i+1)+': '+q.q);s.add(n)}});return o})()"); ok(f'[{lang}] Ingen lektion stiller det samme spørgsmål to gange', not [x for x in dob if 'IKKE i orden' not in x and 'NOT' not in x], str(dob[:4]))
            la = pg.evaluate("Object.entries(OB.LAESOGSAA).flatMap(([k,v])=>[k,...v]).filter(k=>!OB.KAPITLER.some(x=>x.id===k))"); ok(f'[{lang}] Læs også peger på kapitler, der findes', not la, str(la))
            ok(f'[{lang}] Ren udgave', pg.evaluate('OVB_CONFIG.variant') == 'ren')
            ok(f'[{lang}] Ingen OpenStax-figurer', pg.evaluate("Object.values(OB.PLANCHER).filter(p=>p.os).length") == 0)
            skjult = pg.evaluate("OB.KAPITLER.filter(k=>['grundlag','grundlag-en'].includes(k.id)&&!k.skjult).length")
            ok(f'[{lang}] Skjulte kapitler er skjult', skjult == 0)
            r = pg.evaluate("""(()=>{const o=[];for(const [id,ls] of Object.entries(OB.LEKTIONER)){if(!Array.isArray(ls))continue;
              ls.forEach((l,n)=>{(l.plancher||[]).forEach(x=>{if(!OB.PLANCHER[x])o.push(id+n+' mangler figur '+x)});
              (l.quiz||[]).forEach((q,j)=>{const w=id+n+'.'+j;if(q.t==='par'){if(!q.p||q.p.length<2)o.push(w+' par')}else if(q.t==='raek'||q.t==='sf'){}
              else if(!q.q||!q.a||q.a.length<2||q.r==null||q.r<0||q.r>=q.a.length)o.push(w+' flervalg');
              if(!q.x)o.push(w+' mangler forklaring')})})}return o})()""")
            ok(f'[{lang}] Lektioner og quiz er hele', not r, str(r[:4]) + f' ({len(r)})')
            raa = pg.evaluate(r"Object.entries(OB.LEKTIONER).flatMap(([id,ls])=>Array.isArray(ls)?ls.map((l,n)=>/<\w/.test((l.intro||'')+(l.titel||''))?id+'-'+(n+1):0).filter(Boolean):[])")
            ok(f'[{lang}] Ingen rå koder i titler og introer', not raa, str(raa))
            kort = pg.evaluate("Object.entries(OB.LEKTIONER).flatMap(([id,ls])=>Array.isArray(ls)?ls.flatMap((l,n)=>(l.kort||[]).map((k,j)=>(k.k==='info'?(!k.pl||OB.PLANCHER[k.pl])&&k.h&&(k.p||k.liste&&k.liste.length):k.k==='anim'?k.anim&&k.h:k.k==='tryk'?k.img&&k.x&&k.m[k.r]&&k.m.every(m=>m.length===4):k.k==='quiz'&&l.quiz[k.n]&&Array.isArray(l.quiz[k.n].a))?0:id+'-'+(n+1)+' kort '+j)).filter(Boolean):[])")
            ok(f'[{lang}] Kort er hele', not kort, str(kort))
            lom = pg.evaluate("OB.LOMME.flatMap(L=>L.map(k=>{const m=/^(.+)-(\\d+)$/.exec(k.lek);return k.titel&&k.naar&&k.husk&&k.trin.length>3&&k.trin.every(t=>t.length===2&&t[0]&&t[1])&&(!k.pl||OB.PLANCHER[k.pl])&&OB.LEKTIONER[m[1]]&&OB.LEKTIONER[m[1]][m[2]-1]?0:k.id})).filter(Boolean)")
            ok(f'[{lang}] Lommekort er hele', not lom, str(lom))
            if lang == 'en':
                man = pg.evaluate("async()=>{const E=(await import('./lang/plancher-en.js?t=1')).PLANCHER,sk=new Set(OB.KAPITLER.filter(k=>k.skjult).map(k=>k.id)),o=[];for(const [k,L] of Object.entries(OB.LEKTIONER))if(!sk.has(k))for(const l of L)for(const id of l.plancher||[]){const p=OB.PLANCHER[id];for(const f of ['t','d'])if(p&&p[f]&&!E[p[f]])o.push(id+'.'+f)}return o}")
                ok('[en] Alle billedtekster er oversat', not man, str(man[:8]))
            prv = pg.evaluate("OB.PROEVE.flatMap(L=>L.map(x=>x.titel&&x.sag&&x.opg&&x.g.length===3&&x.g.every(g=>g[1].length>2)&&x.spm.length===2&&x.les.every(l=>{const m=/^(.+)-(\\d+)$/.exec(l);return OB.LEKTIONER[m[1]]&&OB.LEKTIONER[m[1]][m[2]-1]})?0:x.id)).filter(Boolean)")
            ok(f'[{lang}] Eksamenscases er hele', not prv, str(prv))
            cov = pg.evaluate("[...document.querySelectorAll('img.th')].map(i=>i.getAttribute('src'))")
            ok(f'[{lang}] Kapitelbilleder findes', all(os.path.exists(x) for x in cov), str(cov))
            ok(f'[{lang}] Hvert studie har mindst 5 patienter med hovedrollen', pg.evaluate("Object.keys(OB.KERNE).every(u=>OB.DAGENS[0].filter(c=>c.hold[0][0]===u).length>=5)"))
            fs = pg.evaluate("Object.entries(OB.FORSIDE).flatMap(([u,L])=>L.map(([h,b,t,s])=>[u,h,b,L.length,t.split('|').length+s.split('|').length,h.startsWith('lommekort/')?OB.LOMME[0].some(x=>x.id===h.slice(10)):['makker','samtale','program','proeve','medregn','undersoeg','labsvar','billedtjek','hjemmet','anderledes','skader','uge'].includes(h)||['oev/anat','lommekort'].includes(h)||OB.KERNE[u]?.includes(h)]))")
            fe = [x for x in fs if x[3] != 3 or x[4] != 4 or not x[5] or not os.path.exists(f'img/fl-{x[2]}.svg')]
            ok(f'[{lang}] Studiernes forsidefelter findes', len(fs) == 27 and not fe, str(fe))
            prg = pg.evaluate("OB.PROGRAM.flatMap(L=>L.map(x=>x.oev.length===6&&x.oev.filter(o=>o.p===2).length>=3&&[x.maal,x.dosis,x.just].every(a=>a.length===3&&a.filter(b=>b.p===2).length===1&&a.every(b=>b.t&&b.h))&&x.les.every(l=>{const m=/^(.+)-(\\d+)$/.exec(l);return OB.LEKTIONER[m[1]]&&OB.LEKTIONER[m[1]][m[2]-1]})?0:x.id)).filter(Boolean)")
            ok(f'[{lang}] Byg et program er helt', not prg, str(prg))
            und = pg.evaluate("OB.UNDERSOEG.flatMap((L,i)=>L.map(x=>[x.spm,x.test].every(A=>A.length===6&&A.filter(a=>a.p===2).length>=3&&A.every(a=>a.t&&a.s&&a.h))&&[x.fare.a,x.konk].every(A=>A.length===3&&A.filter(a=>a.p===2).length===1&&A.every(a=>a.t&&a.h))&&x.grund&&x.husk&&(!x.proeve||OB.PROEVE[i].some(p=>p.id===x.proeve))&&OB.ANSIGT.undersoeg[x.id]&&x.les.every(l=>{const m=/^(.+)-(\\d+)$/.exec(l);return OB.LEKTIONER[m[1]]&&OB.LEKTIONER[m[1]][m[2]-1]})?0:x.id)).filter(Boolean)")
            ok(f'[{lang}] Undersøg en patient er hel', not und, str(und))
            ska = pg.evaluate("OB.SKADER.flatMap(L=>L.map(x=>x.a.length===3&&['navn','sag','mek','tegn','test','obs'].every(k=>x[k]&&!x[k].includes('|'))&&OB.SKADEOMR[0].some(o=>o[0]===x.omr)?0:x.id)).filter(Boolean).concat(OB.SKADER[0].length===27&&new Set(OB.SKADER[0].flatMap(x=>x.reg)).size===13?[]:['antal'])")
            ok(f'[{lang}] Hyppige skader er hele og dækker alle regioner', not ska, str(ska))
            lab = pg.evaluate("OB.LABSVAR.flatMap(L=>L.map(x=>x.tjek.length===5&&x.tjek.filter(a=>a.p===2).length>=3&&x.tjek.every(a=>a.t&&a.s&&a.h)&&x.aarsag.length===4&&new Set(x.aarsag.map(a=>a.k)).size===4&&x.gor.length===3&&x.gor.filter(a=>a.p===2).length===1&&x.svar.every(r=>r.n.length>2&&Math.abs(r.nu)<=3&&Math.abs(r.foer)<=3)&&x.husk&&OB.ANSIGT.labsvar[x.id]&&x.les.every(l=>{const m=/^(.+)-(\\d+)$/.exec(l);return OB.LEKTIONER[m[1]]&&OB.LEKTIONER[m[1]][m[2]-1]})?0:x.id)).filter(Boolean).concat(OB.LABMOENSTRE.flatMap((L,i)=>L.filter(m=>!OB.LABAARSAG[i][m.k]||!OB.LABAARSAG[i][m.k].f).map(m=>m.k)))")
            ok(f'[{lang}] Find fejlen i prøvesvaret er hel', not lab, str(lab))
            hjm = pg.evaluate("OB.HJEM.flatMap(L=>L.map(x=>{const v=x.ting.filter(t=>t.vigtig);return v.length===4&&x.ting.length===7&&v.every(t=>t.valg.length===3&&t.valg.filter(a=>a.p===2).length===1&&t.valg.every(a=>a.t&&a.h))&&x.ting.every(t=>t.n&&t.h&&(OB.HJEMSCENE[x.scene].t[t.id]||[]).length===2&&t.f[0]+t.f[2]<=720&&t.f[1]+t.f[3]<=680)&&x.husk&&x.slut&&OB.ANSIGT.hjem[x.id]&&x.les.every(l=>{const m=/^(.+)-(\\d+)$/.exec(l);return OB.LEKTIONER[m[1]]&&OB.LEKTIONER[m[1]][m[2]-1]})?0:x.id})).filter(Boolean)")
            ok(f'[{lang}] Gør hjemmet klar er hel', not hjm, str(hjm))
            hjl = pg.evaluate("OB.HJEM.map(L=>{const V=L.flatMap(x=>x.ting.filter(t=>t.vigtig));return V.filter(t=>t.valg.find(a=>a.p===2).t.length===Math.max(...t.valg.map(a=>a.t.length))).length/V.length})")
            ok(f'[{lang}] Gør hjemmet klar: det rigtige svar er sjældent det længste', max(hjl) <= .4, str(hjl))
            adl = pg.evaluate("OB.ANDERLEDES.flatMap(L=>L.map(x=>x.ting.length===7&&x.ting.filter(t=>t.vigtig).length===4&&x.ting.every(t=>t.n&&t.h&&(OB.ANDSCENE[x.id].t[t.id]||[]).length===2&&t.f[0]+t.f[2]<=720&&t.f[1]+t.f[3]<=680)&&x.ting.filter(t=>t.vigtig&&t.id!=='piller').every(t=>OB.ANDSCENE[x.id].t[t.id][0]!==OB.ANDSCENE[x.id].t[t.id][1])&&x.haster>=0&&x.haster<3&&x.hv.length===3&&x.besked.length===3&&x.besked.filter(b=>b.p===2).length===1&&x.slut&&x.husk&&OB.ANSIGT.anderledes[x.id]&&x.les.every(l=>{const m=/^(.+)-(\\d+)$/.exec(l);return OB.LEKTIONER[m[1]]&&OB.LEKTIONER[m[1]][m[2]-1]})?0:x.id)).filter(Boolean)")
            ok(f'[{lang}] Noget er anderledes er hel', not adl and pg.evaluate("new Set(OB.ANDERLEDES[0].map(x=>x.haster)).size===3"), str(adl))
            anl = pg.evaluate("OB.ANDERLEDES.map(L=>L.filter(x=>x.besked.find(a=>a.p===2).t.length===Math.max(...x.besked.map(a=>a.t.length))).length/L.length)")
            ok(f'[{lang}] Noget er anderledes: det rigtige svar er sjældent det længste', max(anl) <= .4, str(anl))
            btj = pg.evaluate("OB.BILLEDTJEK.flatMap(L=>L.map(x=>x.dom.length===3&&x.dom.filter(a=>a.p===2).length===1&&x.aarsag.length===4&&new Set(x.aarsag.map(a=>a.k)).size===4&&(x.valg==='ok')===(x.aarsag[0].k==='fin')&&x.gor.length===3&&x.gor.filter(a=>a.p===2).length===1&&x.ringe.length&&x.husk&&OB.ANSIGT.billedtjek[x.id]&&x.les.every(l=>{const m=/^(.+)-(\\d+)$/.exec(l);return OB.LEKTIONER[m[1]]&&OB.LEKTIONER[m[1]][m[2]-1]})?0:x.id)).filter(Boolean)")
            bmg = [x for x in pg.evaluate("OB.BILLEDTJEK[0].flatMap(x=>[x.b,x.god]).filter(Boolean)") if not os.path.exists(f'img/roe-{x}.webp')]
            ok(f'[{lang}] Er billedet godt nok? er hel', not btj and not bmg, str(btj + bmg))
            oevs = pg.evaluate("OB.BILLEDTJEK.map(L=>L.filter(x=>x.gor.find(a=>a.p===2).t.length===Math.max(...x.gor.map(a=>a.t.length))).length/L.length)")
            ok(f'[{lang}] Er billedet godt nok?: det rigtige svar er sjældent det længste', max(oevs) <= .4, str(oevs))
            labl = pg.evaluate("OB.LABSVAR.map(L=>L.filter(x=>x.gor.find(a=>a.p===2).t.length===Math.max(...x.gor.map(a=>a.t.length))).length/L.length)")
            ok(f'[{lang}] Find fejlen i prøvesvaret: det rigtige svar er sjældent det længste', max(labl) <= .4, str(labl))
            laengst = pg.evaluate("OB.UNDERSOEG.map(L=>{const A=L.flatMap(x=>[x.fare.a,x.konk]);return A.filter(o=>o.find(a=>a.p===2).t.length===Math.max(...o.map(a=>a.t.length))).length/A.length})")
            ok(f'[{lang}] Undersøg en patient: det rigtige svar er sjældent det længste', max(laengst) <= .4, str(laengst))
            med = pg.evaluate("OB.MEDREGN.flatMap(t=>[0,1].flatMap(s=>Array.from({length:200},()=>{const en=document.documentElement.lang==='en',f=x=>x.toLocaleString(en?'en-GB':'da-DK',{maximumFractionDigits:4}),o=OB.MEDLAV(t,s,(d,e)=>en?e:d,f);return o.svar>0&&OB.MEDTJEK(o,OB.MEDTAL(f(o.svar),en),o.enh[0])===''&&o.fejl.every(([x,k])=>OB.MEDFEJL[k]&&OB.MEDTJEK(o,x,o.enh[0]))&&!/undefined|NaN/.test(JSON.stringify(o))?0:t.id+s}))).filter(Boolean)")
            igen = pg.evaluate("OB.MEDREGN.flatMap(t=>[0,1].flatMap(s=>{const set={},H=[];for(let i=0;i<300;i++){const q=OB.MEDNY(t,s,(d,e)=>d,x=>String(x),set).q,p=H.lastIndexOf(q);if(p>=0&&i-p<=OB.MEDHUSK)return t.id+s;H.push(q)}return []}))")
            pas = pg.evaluate("OB.MEDREGN.flatMap(t=>Array.from({length:150},()=>{const f=x=>String(x),o=OB.MEDLAV(t,0,(d,e)=>d,f),r=OB.MEDPASSER(o,0,f),x=OB.MEDPASSER(o,1,f,t.id);return !o.fig||r.tal!==o.svar||r.k?t.id+' ret':!x.k?(Math.abs(x.tal-o.svar)<1e-9?0:t.id+' tal'):x.valg.length===3&&new Set(x.valg).size===3&&x.valg.every(k=>OB.MEDFEJL[k])&&OB.MEDTJEK(o,x.tal,o.enh[0])===x.k?0:t.id+' '+x.k})).filter(Boolean)")
            mfl = pg.evaluate("OB.MEDFORLOEB.flatMap(x=>Array.from({length:120},()=>{const en=document.documentElement.lang==='en',f=x=>x.toLocaleString(en?'en-GB':'da-DK',{maximumFractionDigits:4}),o=OB.MEDFORLAV(x,(d,e)=>en?e:d,f);return o.trin.length!==x.n||/undefined|NaN/.test(JSON.stringify(o))?x.id+' tekst':o.trin.map((s,i)=>s.svar>0&&s.enh.length===3&&new Set(s.enh).size===3&&OB.MEDTJEK(s,OB.MEDTAL(f(s.svar),en),s.enh[0])===''&&s.fejl.length&&s.fejl.every(([y,k])=>OB.MEDFEJL[k]&&OB.MEDTJEK(s,y,s.enh[0]))&&OB.MEDRENS(s)?0:x.id+i+' '+s.svar).filter(Boolean)[0]})).filter(Boolean)")
            ok(f'[{lang}] Medicinregning: patientforløb har facit og entydige fejl', not mfl, str(sorted(set(mfl))[:6]))
            hur = pg.evaluate("Array.from({length:800},()=>{const o=OB.MEDHURTIG((d,e)=>d,x=>String(x));return o.valg.length===4&&new Set(o.valg).size===4&&o.valg[0]===o.svar?0:o.q+o.til}).filter(Boolean)")
            ok(f'[{lang}] Medicinregning: hurtige enheder har fire forskellige valg', not hur, str(hur[:5]))
            ok(f'[{lang}] Medicinregning: Passer det? har altid en fejl, der svarer til tallet', not pas, str(pas[:4]))
            ok(f'[{lang}] Medicinregning: samme opgave kommer ikke igen før efter mindst 40 andre', not igen, str(igen))
            ok(f'[{lang}] Medicinregning: facit godtages, og fejlsvar afvises', not med, str(med[:4]))
            sam = pg.evaluate("OB.SAMTALER.flatMap(L=>L.map(s=>{const m=/^(.+)-(\\d+)$/.exec(s.lek);return s.titel&&s.hvem&&s.hvor&&s.raad.length===3&&s.bag&&s.teori&&s.sikker&&s.ture.length===3&&s.ture.every(t=>t.siger&&t.svar.length===3&&t.svar.some(a=>a.p===2)&&t.svar.every(a=>a.t&&a.r&&a.h))&&OB.LEKTIONER[m[1]]&&OB.LEKTIONER[m[1]][m[2]-1]?0:s.id})).filter(Boolean)")
            ok(f'[{lang}] Samtaler er hele', not sam, str(sam))
            dag = pg.evaluate("OB.DAGENS.flatMap((L,i)=>[L.length===92?0:'antal '+L.length,...L.map(c=>{const m=/^(.+)-(\\d+)$/.exec(c.lek);return c.titel&&c.sker&&c.husk&&c.hold.length>=3&&c.hold.every(h=>h[1]&&h[2])&&c.q.length===2&&c.q.every(q=>q.q&&q.x&&q.r===0&&new Set(q.a).size===4&&q.a.every(Boolean))&&OB.LEKTIONER[m[1]]&&OB.LEKTIONER[m[1]][m[2]-1]?0:c.id+' '+i})]).filter(Boolean)")
            ok(f'[{lang}] Dagens patient: 92 hele cases med gyldige lektioner', not dag, str(dag))
            nt = pg.evaluate("OB.NOTAT.flatMap(L=>L.map(x=>x.s.map(y=>y[0]).join('')==='SSOVMPUEX'&&x.s.every(y=>y[1])&&x.s[8][2]&&x.m.length===3&&x.mx&&x.navn&&x.hvem&&x.a?0:x.id)).filter(Boolean)")
            ok(f'[{lang}] Byg et notat er helt', not nt and pg.evaluate("OB.NOTAT[0].length") == 21, str(nt))
            flg = pg.evaluate("OB.FOELG.flatMap(L=>L.flatMap(P=>[P.kl11.length===3&&P.kl15.length===3&&P.slut.length===4&&P.vagtvalg.filter(x=>x[1]).length===3?0:P.id,...Object.entries(P.fag).map(([f,x])=>x.job&&x.hvor&&x.s15&&x.ting.length===5&&x.ting.filter(t=>t[2]).length===2&&['valg11','valg15'].every(k=>x[k].map(v=>v[1]).join()==='2,1,0'&&x[k].every(v=>v.length===4&&v.every(y=>y!==undefined&&y!=='')))?0:f)])).filter(Boolean)")
            ok(f'[{lang}] Følg patienten er hel for alle fag', not flg and pg.evaluate("Object.keys(OB.FOELG[0][0].fag).length") == 7, str(flg))
            kil = pg.evaluate("Object.keys(OB.KILDE).filter(k=>!OB.KILDE[k].every(x=>x[0]&&x[1].startsWith('https://'))||![...OB.DAGENS[0],...OB.PROEVE[0]].some(c=>c.id===k))")
            ok(f'[{lang}] Kilder hører til en rigtig case', not kil, str(kil))
            gf = []
            for fag in ('', '/med', '/bio'):
                pg.goto(U + 'app.html#gennemsyn' + fag); pg.wait_for_timeout(500)
                n = pg.locator('.gen details').count(); foer = pg.locator('.gen details:not([hidden])').count(); pg.click('#gM')
                if foer != 12 or n < 40 or pg.locator('.gen details:not([hidden])').count() != n: gf.append((fag, n, foer))
            ok(f'[{lang}] Gennemsyn viser 12 først og resten bagefter', not gf, str(gf))
            ordb = pg.evaluate("performance.getEntriesByType('resource').some(r=>/lang\\/mere-en/.test(r.name))")
            ok(f'[{lang}] Engelsk ordbog hentes kun på engelsk', ordb == (lang == 'en'))
            if lang == 'en':
                rest = {}
                for side in ('hjem', 'opslag/plancher', 'filer', 'mundtlig', 'mundtlig/skulder', 'synopsis', 'overblik', 'tutor', 'privatliv', 'vilkaar', 'kreditering', 'kredslob-2'):
                    pg.goto(U + 'app.html#' + side); pg.wait_for_timeout(600)
                    r = pg.evaluate("""()=>{document.querySelectorAll('details').forEach(d=>d.open=true);const R=/[æøåÆØÅ]|\\b(og|ikke|til|som|hvad|eller|skal|hvis|fra|bliver|dig|med|af)\\b/,o=[],w=document.createTreeWalker(document.querySelector('#app'),4);let n;while(n=w.nextNode()){const t=n.data.trim();if(R.test(t)&&!n.parentElement.closest('style,script,[data-no-t]'))o.push(t.slice(0,60))}return o}""")
                    if r: rest[side] = r[:3]
                ok('[en] Ingen dansk tekst tilbage på de store sider', not rest, str(rest))
            # Forsidens store kort skifter efter situationen
            pg.goto(U + 'app.html#hjem'); pg.wait_for_timeout(300)
            gemt = pg.evaluate("localStorage.oevebord2 || ''"); fs = []
            for navn, ventet, st in (('ny', 'patient', "{udd:'syg'}"), ('eksamen', 'eksamen', "{udd:'med',eksamen:d(9),days:[d(-1)],sager:{dvt:1}}"), ('midt', 'lektion', "{udd:'fys',days:[d(-1)],sager:{dvt:1},midt:{id:'muskler-1',i:4,n:11,d:d(-1)}}"),
                                     ('væk', 'patient', "{udd:'erg',days:[d(-6)],sager:{dvt:1}}"), ('gentag', 'gentag', "{udd:'syg',days:[d(0)],sager:{dvt:1},dagens:{d:d(0),id:'dvt',ok:1},done:{'vitale-1':true},cards:{'q:vitale-1-0':{box:2,due:d(-1)},'q:vitale-1-1':{box:2,due:d(-1)}}}"), ('klaret', 'samtale', "{udd:'sosu',days:[d(0)],sager:{dvt:1},dagens:{d:d(0),id:'dvt',ok:1}}")):
                pg.evaluate("s=>{const d=n=>{const x=new Date();x.setHours(12);x.setDate(x.getDate()+n);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};localStorage.oevebord2=JSON.stringify(eval('('+s+')'))}", st)
                pg.reload(); pg.wait_for_timeout(450)
                fik = pg.evaluate("(document.querySelector('.dag')||{dataset:{}}).dataset.top||''")
                if fik != ventet: fs.append(f'{navn}: {fik}')
            pg.evaluate("g=>{if(g)localStorage.oevebord2=g;else localStorage.removeItem('oevebord2')}", gemt); pg.reload(); pg.wait_for_timeout(400)
            ok(f'[{lang}] Forsiden viser det rigtige i seks situationer', not fs, str(fs))
            an = pg.evaluate("""async()=>{const f=[],A=OB.ANSIGT||{};for(const c of OB.DAGENS[0])if(!(A.dagens||{})[c.id]&&!['skaevt','stuen','kontrol'].includes(c.id))f.push('dagens '+c.id);for(const [t,l] of [['samtale',OB.SAMTALER],['program',OB.PROGRAM],['proeve',OB.PROEVE],['uge',OB.UGEPLAN]])for(const x of l[0])if(!(A[t]||{})[x.id]&&x.id!=='b-vej'&&x.id!=='b-urin')f.push(t+' '+x.id);for(const u of new Set([...Object.values(A).flatMap(o=>Object.values(o)).map(n=>'img/a-'+n+'.svg'),...Object.values(OB.LOMMEB||{}).map(n=>'img/fl-'+n+'.svg')])){const r=await fetch(u);if(!r.ok)f.push(u)}return f}""")
            ok(f'[{lang}] Alle opdigtede personer har et ansigt, og billederne findes', not an, str(an[:6]))
            en = pg.evaluate("Object.entries(OB.LEKTIONER).filter(([id,l])=>Array.isArray(l)&&OB.LEKTIONER_EN&&OB.LEKTIONER_EN[id]&&OB.LEKTIONER_EN[id].length!==l.length).map(x=>x[0])")
            ok(f'[{lang}] Engelske lektioner har samme antal som danske', not en, str(en))
            urls = pg.evaluate("[...new Set(Object.keys(OB.PLANCHER).map(id=>{const p=OB.PLANCHER[id];return p.src||('img/'+id+'.webp')}))]")
            dele = pg.evaluate("""async (u)=>{const bad=[];for(const x of u){const t=await fetch(x).then(r=>r.status).catch(()=>0);if(t!==200)bad.push(x+' '+t)}return bad}""", urls)
            ok(f'[{lang}] Alle {len(urls)} figurer hentes', not dele, str(dele[:4]))
            ids = pg.evaluate("OB.KAPITLER.filter(k=>!k.skjult).map(k=>k.id)"); mislykket = []
            for i in ids:
                pg.goto(U + 'app.html#' + i); pg.wait_for_timeout(250)
            ok(f'[{lang}] {len(ids)} synlige kapitler åbner uden fejl', not errs and not fire, str(errs[:2]) + str(sorted(fire)[:3]))
            c.close()
        # 3. Login: en ny enhed må aldrig slette den fremgang, der ligger på profilen (falsk server, rigtige profiler røres ikke)
        FALSK = """export function createClient(){const g=k=>JSON.parse(localStorage.getItem(k)||'null'),p=(k,v)=>localStorage.setItem(k,JSON.stringify(v));let cb=[];const ses=()=>{const u=g('fk-user');return u?{user:u}:null};
const q=t=>{const o={select:()=>o,eq:()=>o,order:()=>o,limit:()=>o,in:()=>o,delete:()=>o,insert:()=>o,update:()=>o,maybeSingle:async()=>({data:t==='fremgang'&&g('fk-sky-'+ses().user.id)?{data:g('fk-sky-'+ses().user.id)}:null,error:null}),upsert:async r=>{if(t==='fremgang')p('fk-sky-'+r.user_id,r.data);return{error:null}},then:f=>f({data:[],error:null})};return o};
return{auth:{onAuthStateChange:f=>{cb.push(f)},getSession:async()=>({data:{session:ses()}}),signInWithPassword:async({email})=>{const u={id:email.split('@')[0],email};p('fk-user',u);cb.forEach(f=>f('SIGNED_IN',{user:u}));return{data:{session:{user:u},user:u},error:null}},signOut:async()=>{localStorage.removeItem('fk-user')}},from:q,rpc:async()=>({data:[],error:null}),storage:{from:()=>({list:async()=>({data:[],error:null})})},channel:()=>({on(){return this},subscribe(){return this}})}}"""
        nu = int(time.time() * 1000)
        def enhed(her, sky, mere, login):
            c = b.new_context(viewport={'width': 430, 'height': 900}, service_workers='block'); pg = c.new_page()
            pg.route('**/vendor/supabase/**', lambda r: r.fulfill(body=FALSK, content_type='text/javascript')); pg.route('**/*.supabase.co/**', lambda r: r.fulfill(json=[]))
            pg.goto(U + 'sw.js'); pg.evaluate("([h,s,m])=>{localStorage.setItem('origo-velkommen','1');localStorage.setItem('origo-sprog','da');localStorage.setItem('oevebord2',JSON.stringify(h));if(s)localStorage.setItem('fk-sky-kim',JSON.stringify(s));for(const k in m)localStorage.setItem(k,m[k])}", [her, sky, mere])
            pg.goto(U + 'app.html'); pg.wait_for_timeout(1200)
            if login:
                pg.locator('#chips .cloud').first.click(); pg.locator('#acc [data-sw=ind]').click(); pg.fill('#acc input[type=email]', login + '@x.dk'); pg.fill('#acc input[type=password]', 'test1234'); pg.press('#acc input[type=password]', 'Enter'); pg.wait_for_timeout(1800)
            r = json.loads(pg.evaluate("n=>localStorage.getItem('fk-sky-'+n)||'{}'", login or 'kim')); c.close(); return r
        SKY = {'_t': nu - 864e5, 'udd': 'fys', 'xp': 900, 'days': ['2026-12-20'], 'done': {'skulder-1': 1}, 'mine': [{'id': 'a', 'q': 'x', 'a': 'y'}]}; HER = {'_t': nu, 'udd': 'fys', 'xp': 20, 'days': ['2026-12-23'], 'done': {'hofte-1': 1}, 'mine': []}
        k = enhed(HER, SKY, {}, 'kim'); ok('Login på ny enhed: gammel og ny fremgang lægges sammen', k.get('xp') == 900 and set(k['done']) == {'skulder-1', 'hofte-1'} and len(k['days']) >= 2 and len(k['mine']) == 1, str(k)[:200])
        k = enhed(HER, {**SKY, '_t': nu - 5000}, {'origo-synk': 'kim', 'fk-user': '{"id":"kim","email":"kim@x.dk"}'}, ''); ok('Kendt enhed: det nyeste vinder, og slettede kort kommer ikke igen', k.get('mine') == [] and k.get('xp') == 20, str(k)[:200])
        k = enhed(HER, None, {'origo-synk': 'kim'}, 'bo'); ok('En anden person på samme enhed får ikke den førstes fremgang', not k.get('done'), str(k)[:200])
        # Kroppen i 3D: alle muskler har et lag, alle henvisninger findes, og siden åbner
        c = b.new_context(viewport={'width': 390, 'height': 780}, service_workers='block', reduced_motion='reduce'); pg = c.new_page(); _f = []; pg.on('pageerror', lambda e: _f.append(str(e)))
        pg.goto(U + 'sw.js'); pg.evaluate("()=>{localStorage.setItem('origo-velkommen','1');localStorage.setItem('origo-sprog','da');localStorage.setItem('oevebord2',JSON.stringify({udd:'fys'}))}"); pg.goto(U + 'app.html'); pg.wait_for_timeout(700)
        r = pg.evaluate("""()=>{const K=OB.KROP,L=K.lag.flatMap(x=>x.split(' ')),o=[],ek=Object.keys(K.ekstra);if(new Set(L).size!==L.length)o.push('dobbelt i lag');for(const k in OB.MUSKLER)if(!L.includes(k))o.push('uden lag '+k);for(const k of L)if(!OB.MUSKLER[k])o.push('ukendt '+k);
          const kendt=k=>OB.MUSKLER[k]||BONE_NAMES[k]||ek.includes(k);for(const g of K.goer)for(const k of g[3].split(' '))if(!kendt(k.startsWith('x:')?k.replaceAll('_',' '):k))o.push(g[0]+' '+k);for(const [l,ks] of K.patient){const [a,i]=l.split('/');if(!(a==='dagens'?OB.DAGENS:OB.UNDERSOEG)[0].some(x=>x.id===i))o.push(l);for(const k of ks.split(' '))if(!kendt(k))o.push(l+' '+k)}
          for(const k in OB.MUSKLER)if(!OB.MUSKF_EN[k])o.push('mangler engelsk '+k);return o}""")
        mf = pg.evaluate("Object.keys(OB.MUSKLER).filter(k=>!['n','o','i','inn','rod','f'].every(f=>OB.MUSKLER[k][f])).concat(Object.keys(OB.KNOGLER).filter(k=>!OB.KNOGLER[k].punkter.length))")
        ok('Alle muskler har udspring, hæfte, nerve og funktion, og alle knogler har fremspring', not mf, str(mf))
        ce = b.new_context(service_workers='block'); pe = ce.new_page(); pe.goto(U + 'sw.js'); pe.evaluate("()=>{localStorage.setItem('origo-velkommen','1');localStorage.setItem('origo-sprog','en');localStorage.setItem('oevebord2',JSON.stringify({udd:'fys'}))}"); pe.goto(U + 'app.html'); pe.wait_for_timeout(900)
        da = pe.evaluate(r"(()=>{const D=/[æøåÆØÅ]|(^|[^\p{L}])(og|af|på|ved|den|til|fra|flade|øverste|nederste|laterale|bagside|forside|bagsiden|forsiden|bagside|tommelen|tå|huden|går|ligger|løber|proksimale|yderste)(?![\p{L}])/iu,o=[];for(const [k,m] of Object.entries(OB.MUSKLER))for(const f of ['o','i','inn','f'])if(D.test(m[f].replace(/the thumb/g,'')))o.push(k+'.'+f+': '+m[f]);for(const [k,n] of Object.entries(OB.NERVER))for(const f of ['til'])if(D.test(n[f])&&k!=='ic')o.push(k+'.'+f+': '+n[f]);return o})()")
        ok('Muskler og nerver er uden dansk på engelsk', not da, str(da)); ce.close()
        ok('Kroppen: lag, opgaver og patienter hænger sammen', not r, str(r[:6]))
        ok('Kroppen står på forsiden', pg.locator('a.krokort').count() == 1); pg.goto(U + 'app.html#kroppen')
        try: pg.wait_for_selector('#krF', timeout=30000); ok('Kroppen åbner uden fejl', not _f, str(_f[:2]))
        except Exception: ok('Kroppen åbner uden fejl', 'WebGL' in str(pg.inner_text('#krS')) or 'kunne ikke' in pg.inner_text('#krS'), str(_f[:2]))
        r = pg.evaluate("""async()=>{const m=await import('./bevaeg.js?v=3'),o=[],K=OB.KROP;for(const b in m.BEV)for(let t=0;t<1;t+=.02)if(/null/.test(JSON.stringify(m.BEV[b].f(t))))o.push('tal '+b);for(const b in m.BEV)if(!m.VIS[b]||m.VIS[b].some(l=>!m.LED[l]))o.push('led '+b);for(const b in m.ENKELT)if(!m.VIS[b]||m.udfoer(b).some(k=>!(OB.MUSKLER[k]||K.ekstra[k])))o.push('enkelt '+b);for(const k in m.VISER)if(!m.BEV[m.VISER[k]]||!(OB.MUSKLER[k]||K.ekstra[k]))o.push('viser '+k);for(const g of K.goer)if(!m.BEV[g[0]])o.push('mangler '+g[0]);
          for(const k in OB.MUSKLER)for(const p of [[-.1,1.2,0],[-.22,1.1,0],[-.08,.45,0],[-.08,.05,0],[-.02,1.5,0]]){const w=m.vaegt(k,p).v.reduce((n,x)=>n+x[1],0);if(Math.abs(w-1)>1e-6)o.push('vægt '+k)}return o}""")
        ok('Bevægelser: alle vinkler og vægte er gyldige', not r, str(r[:5]))
        if pg.locator('#krF').count():
            for g in ('trappe', 'kasse', 'arm', 'taa', 'loeft', 'greb', 'kig', 'aande'): pg.click(f'[data-g={g}]'); pg.wait_for_selector('#krPa'); pg.wait_for_timeout(120); pg.click('#krZ')
            pg.click('[data-pl=s]'); pg.click('[data-en=knbuk]'); pg.wait_for_selector('#krPl dl'); ok('Kroppen: plan og akse vises til en bevægelse', 'Transversalakse' in pg.inner_text('#krPl') and pg.locator('.krla span').count() == 3, pg.inner_text('#krPl')[:80]); pg.click('#krZ')
            pg.evaluate("location.hash='#kroppen/b_ossacarpi'"); pg.wait_for_selector('[data-de]', timeout=30000); pg.locator('[data-de]').nth(4).click(); ok('Kroppen: man kan vælge en enkelt lille knogle', 'Os scaphoideum' in pg.inner_text('.krk h2'), pg.inner_text('.krk h2')); ok('Kroppen: bevægelser kører uden fejl', not _f, str(_f[:2]))
        for _o in ('fod', 'knae', 'skulder', 'albue', 'haand'):
            pg.goto(U + 'app.html#kroppen/' + _o); pg.wait_for_timeout(700)
            r = pg.evaluate("""async o=>{const F=(await import('./dyb-'+o+'.js?v=1')).default,T=await import('three'),{GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js'),{MeshoptDecoder}=await import('three/addons/libs/meshopt_decoder.module.js'),g=await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(F.fil),K=new Map(),o2=[];g.scene.traverse(n=>{if(n.userData?.t)K.set(n.userData.k,n.userData)});
              const E=F.EKS||{},B=/^art(icular)?_cart/,har=k=>F.X[k]||E[k]||OB.MUSKLER[k]||B.test(k)||(/^k_/.test(k)&&OB.KROPDEL(K.get(k).l));for(const k of K.keys())if(!har(k))o2.push('uden tekst '+k);for(const k in F.X){if(!K.has(k))o2.push('findes ikke '+k);if(F.X[k][1].split('|').length!==2||F.X[k][2].split('|').length!==2||!F.FRA[F.X[k][3]])o2.push('sprog eller retning '+k)}for(const k in E)if(!K.has(k)||!OB.KROP.ekstra[E[k]])o2.push('eks '+k);
              const d=s=>s.split(' ').filter(Boolean),brugt=[...F.TEMA.flatMap(t=>(t.dele||[]).flatMap(x=>d(x[1])).concat(t.med?d(t.med):[])),...F.LEDDENE.flatMap(l=>d(l.br+' '+l.li)),...Object.values(F.TX).flatMap(x=>d(x[2]))];for(const k of brugt)if(!K.has(k))o2.push('tema '+k);
              const i=new Set(brugt);for(const k of K.keys())if(!i.has(k)&&!B.test(k)&&!/capsule_of_talocrural/.test(k)&&!(/^k_/.test(k)&&F.kno.some(x=>x[1].test(k))))o2.push('ikke i noget tema '+k);
              for(const l of F.LEDDENE)if(l.b&&!F.TX[l.b])o2.push('led '+l.id);for(const s of F.start)if(!F.TX[s[0]]||!F.BEVS.BEV[s[0]])o2.push('start '+s[0]);
              const J=Array.from({length:51},()=>new T.Matrix4()),M=F.BEVS;for(const b in M.BEV)for(let t=0;t<1;t+=.05){const q=M.BEV[b].f(t);M.stil(T,q,J);for(const l of M.VIS[b]){const u=M.maal(T,l,q,J);if(![u.p.x,u.v,u.a?u.a.y:0,u.e?u.e.z:0].every(isFinite))o2.push('tal '+b)}
                // passer vinklen med det, der faktisk drejer?
                if(t===0)continue;for(const l of M.VIS[b]){const L=M.LED[l];if(L.glid||!L.p)continue;const v0=M.BEV[b].f(0);M.stil(T,v0,J);const a=M.maal(T,l,v0,J);M.stil(T,q,J);const e=M.maal(T,l,q,J),r=x=>{const w=x.e.clone().sub(x.o);return w.addScaledVector(x.a,-w.dot(x.a)).normalize()};if(M.VIS[b].length===1){const p=r(a).applyAxisAngle(e.a,(e.v-a.v)*(L.s||1)*Math.PI/180).angleTo(r(e))*57.3;if(p>8)o2.push('vinkel '+b+' '+l+' '+p.toFixed(0))}}}
              return [K.size,[...new Set(o2)]]}""", _o)
            ok(f'I dybden, {_o}: alle dele har navn, tekst på to sprog og plads i et tema', not r[1], f'{r[0]} dele ' + str(r[1][:8]))
        r = pg.evaluate("""async()=>{const M=await import('./bevaeg.js?v=3'),o=[];for(const k in M.OMVENDT){const x=JSON.stringify(M.OMVENDT[k]),m=x.match(/o_[a-z]+/g)||[];if(!M.BEV[k])o.push('ukendt '+k);for(const b of m)if(!M.BEV[b])o.push('ukendt '+b)}return [Object.keys(M.OMVENDT).length,o]}""")
        ok('Punctum fixum og mobile: alle omvendte bevægelser findes', r[0] > 8 and not r[1], str(r))
        # Holdkoden: forkert kode åbner intet, og med godkendt kode vises de syv anatomikapitler og eksamensstoffet
        hk = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block'); hp = hk.new_page(); hf = []; hp.on('pageerror', lambda e: hf.append(str(e)[:120])); hp.goto(U + 'sw.js')
        hp.evaluate("()=>{localStorage.setItem('origo-velkommen','1');localStorage.setItem('oevebord2',JSON.stringify({udd:'fys'}))}"); hp.goto(U + 'app.html#eksamen'); hp.wait_for_timeout(900); h1 = hp.evaluate('location.hash')
        hp.goto(U + 'app.html#hold'); hp.fill('#hKode', 'ikke-en-rigtig-kode'); hp.click('#hForm button'); hp.wait_for_function("/passer ikke/.test(document.querySelector('#hSvar').textContent)", timeout=20000)
        ok('Holdkode: uden den rigtige kode er stoffet lukket', h1 == '#mundtlig' and hp.evaluate("!localStorage.getItem('origo-hold')&&OB.KAPITLER.filter(k=>k.skjult).length===7"), h1)
        hp.evaluate("localStorage.setItem('origo-hold','1')"); hs = []
        hp.goto('about:blank'); hp.goto(U + 'app.html#eksamen'); hp.wait_for_selector('a[href="#eks/r1"]', timeout=20000)
        for h in hp.evaluate("[...new Set([...document.querySelectorAll('#app a[href^=\"#eks/\"]')].map(a=>a.getAttribute('href')))].concat(OB.KAPITLER.filter(k=>k.hold).flatMap(k=>['#'+k.id,...OB.LEKTIONER[k.id].map((_,i)=>'#'+k.id+'-'+(i+1))]))"):
            hp.goto(U + 'app.html' + h); hp.wait_for_timeout(250)
            if hp.evaluate('location.hash') != h or len(hp.inner_text('#app')) < 200 or hp.evaluate('document.documentElement.scrollWidth-innerWidth') > 0: hs.append(h)
        # Eksamensrunden: ét af 17 spørgsmål, præcis liste, runde fra start til slut, og det glemte kommer igen
        hp.goto(U + 'app.html#eksamen'); hp.wait_for_selector('#eDrawB'); tr = hp.evaluate("()=>{const n=new Set;for(let i=0;i<600;i++){document.querySelector('#eDrawB').click();n.add(document.querySelector('#eDrawOut .eyebrow').textContent.replace(/\\D/g,''))}return n.size}")
        kr = hp.evaluate("async()=>{const m=await import('./eksamenkrav.js?v=3'),o=[];for(const r of OB.EKS.REG){const P=m.krav(r,OB.EKS,null).flatMap(g=>g.p),i=P.map(p=>p.id);if(new Set(i).size!==i.length)o.push('dublet '+r.id);for(const p of P)if(/undefined|null|NaN/.test(p.t+p.svar)||(!/^demo/.test(p.id)&&p.svar.replace(/<[^>]*>/g,'').trim().length<30)||/>Se [A-ZÆØÅ]|>Se de|>Som ovenfor/.test(p.svar))o.push(r.id+' '+p.id);if(P.length<35||!P.some(p=>/^kar/.test(p.id))||m.censor(r,OB.EKS,null).length!==4)o.push('for lidt '+r.id)}return o}")
        hp.goto(U + 'app.html#eks/r8'); hp.click('[data-runde]'); hp.click('[data-til=prep]'); u1 = hp.inner_text('#kU'); hp.click('[data-til=tal]'); hp.click('[data-til=censor]'); hp.click('[data-til=tjek]'); hp.click('[data-alle=mus]'); hp.click('[data-gem]'); rs = hp.inner_text('.eoin h2'); hp.click('.eoin a.big'); hp.wait_for_selector('#kVis'); hp.click('#kVis'); hp.click('[data-v="1"]'); hp.wait_for_selector('#kVis')
        ok('Eksamensrunde: 17 spørgsmål, præcis liste og øvelse af det glemte', tr == 17 and not kr and u1.startswith(('40:00', '39:5')) and rs.startswith('11 af 47'), f'{tr} {kr[:5]} {u1} {rs}')
        ok('Holdkode: anatomikapitler og eksamensstof åbner uden fejl', not hs and not hf, f'{hs} {hf[:3]}'); hk.close()
        with pg.expect_download() as _d: pg.goto(U + 'app.html#privatliv'); pg.click('#hentMine')
        import json as _j; _x = _j.load(open(_d.value.path(), encoding='utf-8')); ok('Hent mine data giver én fil med fremgangen', _x['app'] == 'Origo' and 'fremgang_paa_enheden' in _x and 'paa_profilen' not in _x, str(list(_x)))
        c.close(); _m = re.search(r"const MOBIL = new Set\('([^']+)'", open(f'{ROD}/app.js', encoding='utf-8').read()).group(1).split()
        ok('Alle telefontegninger findes', all(os.path.exists(f'{ROD}/img/d-{x}{e}-m.svg') for x in _m for e in ('', '-en')))
        # Teksten på skemaerne kan læses ud af alle svg-plancher, og telefonen viser den under tegningen
        c = b.new_context(viewport={'width': 390, 'height': 780}, service_workers='block'); pg = c.new_page(); pg.goto(U + 'sw.js'); pg.evaluate("()=>{localStorage.setItem('origo-velkommen','1');localStorage.setItem('origo-sprog','da');localStorage.setItem('oevebord2',JSON.stringify({udd:'syg'}))}"); pg.goto(U + 'app.html#sygeplejebilleder-2'); pg.wait_for_selector('.ptx', timeout=9000)
        r = pg.evaluate("async()=>{const {plantekst}=await import('./plantekst.js?v=1'),o=[];const u=[...new Set(Object.values(OB.LEKTIONER).flat().flatMap(l=>l.plancher||[]).map(i=>(OB.PLANCHER[i]||{}).src).filter(s=>/\\.svg$/.test(s||'')))];for(const x of u)if(!(await plantekst(x)).length)o.push(x);return o}")
        ok('Teksten kan læses ud af alle skemaer', not r, str(r[:6])); pg.click('.ptx summary'); ok('Telefonen viser teksten på et skema', '112' in pg.inner_text('.ptx')); c.close()
        # Velkomstsidens kort går direkte til øvelsen på det rigtige sprog, og siden Øvelser viser alle øvelser
        vf = []
        for s in ('', 'en/'):
            c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block'); pg = c.new_page(); pg.goto(U + s); H = pg.evaluate("[...document.querySelectorAll('#oev a')].map(a=>a.href)")
            for h in H:
                pg.goto('about:blank'); pg.goto(h); pg.wait_for_timeout(900)
                if pg.evaluate("location.hash") != '#' + h.split('#')[1] or pg.locator('[role=dialog]:visible').count() or len(pg.inner_text('#app')) < 60: vf.append(h)
            vf += [] if len(H) == 10 else [f'{s} {len(H)} kort']; c.close()
        ok('Velkomstsidens kort åbner den rigtige øvelse med det samme', not vf, str(vf))
        c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block'); pg = c.new_page(); pg.goto(U + 'sw.js'); pg.evaluate("()=>{localStorage.setItem('origo-velkommen','1');localStorage.setItem('origo-sprog','en');localStorage.setItem('oevebord2',JSON.stringify({udd:'andre'}))}"); pg.goto(U + 'app.html#oev'); pg.wait_for_timeout(900)
        x = ' '.join(pg.locator('.ovp').all_inner_texts()); ok('Øvelser viser alle sytten øvelser på engelsk', pg.locator('.ovp a').count() == 16 and pg.locator('a.dybj').count() == 1 and not re.search('[æøåÆØÅ]', x), x[:200]); c.close()
        EGNE = {'fys': {'makker', 'undersoeg', 'program', 'uge'}, 'syg': {'medregn'}, 'sosu': {'medregn', 'anderledes'}, 'erg': {'makker', 'program', 'hjemmet'}, 'idr': {'makker', 'program', 'uge'}, 'med': {'medregn'}, 'rad': {'billedtjek'}, 'bio': {'labsvar'}}; pf = []
        for u, vil in EGNE.items():
            c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block'); pg = c.new_page(); pg.goto(U + 'sw.js'); pg.evaluate("u=>{localStorage.setItem('origo-velkommen','1');localStorage.setItem('origo-sprog','da');localStorage.setItem('oevebord2',JSON.stringify({udd:u}))}", u); pg.goto(U + 'app.html#oev'); pg.wait_for_selector('.ovp')
            har = pg.evaluate("Object.fromEntries([...document.querySelectorAll('.ovm')].filter(m=>m.querySelector('.ovp')).map(m=>[m.querySelector('h2').innerText,[...m.querySelectorAll('.ovp a')].map(a=>a.hash.slice(1))]))")
            if set(har.get('Lavet til dit studie', [])) != vil or set(har) - {'Lavet til dit studie', 'Til alle studier'}: pf.append((u, har))
            c.close()
        ok('Hvert studies egne øvelser står under det rigtige studie', not pf, str(pf)[:300])
        c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block'); pg = c.new_page(); pg.goto(U + 'sw.js'); pg.evaluate("()=>{localStorage.setItem('origo-velkommen','1');localStorage.setItem('origo-sprog','da');localStorage.setItem('oevebord2',JSON.stringify({udd:'erg'}))}"); pg.goto(U + 'app.html#hjem'); pg.wait_for_timeout(900)
        c.set_offline(True); pg.evaluate("location.hash='lommekort/slag'"); pg.wait_for_timeout(700); n1 = pg.locator('.mglt').count(); c.set_offline(False); pg.wait_for_timeout(900)
        ok('Uden net bliver et manglende billede til en rolig besked og kommer igen med nettet', n1 >= 1 and pg.locator('.mglt').count() == 0 and pg.evaluate("[...document.querySelectorAll('#app img')].every(i=>!i.dataset.mgl)"), str(n1)); c.close()
        # 3b. Det, der hører til et andet studie, må ikke kunne findes: hverken i menuer, lister eller søgning
        fr = []; ALLE = {x for v in EGNE.values() for x in v}; LAAN = {'idr': 'fys'} # idræt låner fysioterapiens cases, se OB.LAAN
        for u, vil in EGNE.items():
            c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block'); pg = c.new_page(); pg.goto(U + 'sw.js'); pg.evaluate("u=>{localStorage.setItem('origo-velkommen','1');localStorage.setItem('origo-sprog','da');localStorage.setItem('oevebord2',JSON.stringify({udd:u}))}", u); pg.goto(U + 'app.html#hjem'); pg.wait_for_timeout(900)
            D = pg.evaluate("()=>({kun:OB.KUN,kerne:OB.KERNE,lommekort:Object.fromEntries(OB.LOMME[0].map(x=>[x.id,x.fag])),proeve:Object.fromEntries(OB.PROEVE[0].map(x=>[x.id,x.fag])),notat:Object.fromEntries(OB.NOTAT[0].map(x=>[x.id,x.fag]))})"); hs = {}
            fr += [f'{k} er kernestof på {u}, men skjult' for k in D['kerne'][u] if u not in D['kun'].get(k, [u])]
            for r in ['hjem', 'kapitler', 'oev', 'lommekort', 'proeve', 'notat', 'foelg', 'dagens', *sorted(vil), *D['kerne'][u]]:
                pg.evaluate("r=>{location.hash=r}", r); pg.wait_for_timeout(110)
                for h in pg.evaluate("[...document.querySelectorAll('#app a[href^=\"#\"]')].map(a=>a.getAttribute('href').slice(1))"): hs.setdefault(h, r)
            for h, r in hs.items():
                d = h.split('/'); f = D[d[0]].get(d[1]) if d[0] in ('lommekort', 'proeve', 'notat') and len(d) > 1 else None; kap = re.sub(r'-\d+$', '', d[0])
                if (d[0] in ALLE and d[0] not in vil) or (f and f != 'alle' and not {u, LAAN.get(u, u)} & set([f] if isinstance(f, str) else f)) or u not in D['kun'].get(kap, [u]) or (d[0] == 'foelg' and len(d) > 1 and d[1] != LAAN.get(u, u)): fr.append(f'{u}: {h} på {r}')
            for q in ('hjem', 'røntgen', 'prøve', 'dosis'):
                pg.evaluate("location.hash='hjem'"); pg.wait_for_timeout(60); pg.keyboard.press('/'); pg.wait_for_selector('#sQ'); pg.fill('#sQ', q); pg.wait_for_timeout(120)
                g3 = pg.evaluate("[...document.querySelectorAll('#sRes h3')].map(e=>e.innerText.replace(/\\s*\\d+$/,'').trim())"); fr += [f'{u}: søgning {q} viser {g}' for g, m in (('Ergoterapi', 'erg'), ('Radiografi', 'rad'), ('Bioanalytik', 'bio'), ('SOSU', 'sosu')) if g in g3 and u != m]; pg.click('[data-x]')
            c.close()
        A = open('app.js', encoding='utf-8').read(); gr = set(re.findall(r"a\.push\(\{ g: '([^']+)'", A)); vist = set(re.findall(r"'([^']+)'", re.search(r"\nconst GRP = \[(.*?)\];", A)[1]))
        ok('Søgningen viser alle grupper, den leder i', len(gr) > 8 and not gr - vist, str(gr - vist))
        ok('Et studie viser ikke andre studiers kapitler, øvelser, lommekort, cases eller notater', not fr, str(fr)[:400])
        # 4. Anatomi-quizzen er synlig, hvor anatomi er kernestof
        fs = []
        for u, vent in (('fys', 'ja'), ('erg', 'ja'), ('idr', 'ja'), ('med', 'ja'), ('rad', 'ja'), ('andre', 'ja'), ('syg', ''), ('sosu', ''), ('bio', '')):
            c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block'); pg = c.new_page(); pg.goto(U + 'sw.js'); pg.evaluate("u=>{localStorage.setItem('origo-velkommen','1');localStorage.setItem('origo-sprog','da');localStorage.setItem('oevebord2',JSON.stringify({udd:u}))}", u); pg.goto(U + 'app.html'); pg.wait_for_timeout(700)
            fik = pg.evaluate("(()=>{const a=document.querySelector('.lomh a[href=\"#oev/anat\"]');return document.querySelectorAll('.lomh .fl').length!==3?'ikke tre':a?'ja':''})()"); fs += [] if fik == vent else [f'{u}: {fik}']; c.close()
        ok('Anatomi-quizzen står på forsiden for de rigtige studier', not fs, str(fs))
        # 5. Ugens dyst: øvedysten uden profil, på begge sprog
        for lang in ('da', 'en'):
            c = b.new_context(viewport={'width': 360, 'height': 780}, service_workers='block'); pg = c.new_page(); er = []; pg.on('pageerror', lambda e: er.append(str(e)))
            pg.goto(U + 'sw.js'); pg.evaluate("l=>{localStorage.setItem('origo-velkommen','1');localStorage.setItem('origo-sprog',l);localStorage.setItem('oevebord2',JSON.stringify({udd:'idr'}))}", lang); pg.goto(U + 'app.html#dyst'); pg.wait_for_selector('.dyst .btn')
            bred = [pg.evaluate('document.documentElement.scrollWidth')]; pg.click('a[href="#dyst/proev"]'); pg.wait_for_selector('.dys'); foer = pg.locator('.dyst').inner_text(); bred.append(pg.evaluate('document.documentElement.scrollWidth'))
            pg.click('.dyst .btn.big'); rigtige = 0
            for _ in range(3):
                pg.wait_for_selector('.dyq'); bred.append(pg.evaluate('document.documentElement.scrollWidth')); pg.locator('.topt .mode').first.click(); pg.wait_for_selector('#dyN'); rigtige += pg.locator('.topt .mode.bad').count() == 0; pg.click('#dyN')
            pg.wait_for_selector('.dys'); t = pg.locator('.dyst').inner_text(); mig = pg.locator('.dyn .mig b').first.inner_text()
            ok(f'[{lang}] Ugens dyst: øvedysten kan spilles, og point tælles', mig == str(rigtige) and '3/3' in t and not er, f'{mig} {rigtige} {er}')
            ok(f'[{lang}] Ugens dyst: højst fem naboer og ingen vandret rulning', pg.locator('.dyg .card').first.locator('li').count() <= 5 and max(bred) <= 360, str(bred))
            if lang == 'en': ok('[en] Ugens dyst er på engelsk', not re.search('[æøåÆØÅ]', foer + t), str(re.findall('.*[æøåÆØÅ].*', foer + t)[:3]))
            c.close()
        # Dysten må ikke gemme sig: øverst på forsiden og under Øvelser for alle studier, også når man er med eller har svaret
        fd = []
        for u in ('fys', 'syg', 'sosu', 'erg', 'idr', 'med', 'rad', 'bio', 'andre', ''):
            for lang, L, dag, vent in (('da', [], 0, '#dyst'), ('en', [{'id': 'd1', 'titel': 'Fysioterapi 2. semester mod Idræt 2. semester', 'til': '2099-01-01'}], 0, '#dyst/d1'), ('da', [{'id': 'd1', 'titel': 'A mod B', 'til': '2099-01-01'}], 1, '#dyst/d1')):
                if L and u not in ('fys', ''): continue
                c = b.new_context(viewport={'width': 360, 'height': 780}, service_workers='block'); pg = c.new_page(); pg.goto(U + 'sw.js'); pg.evaluate("([u,l,L,d])=>{localStorage.setItem('origo-velkommen','1');localStorage.setItem('origo-sprog',l);const t=new Date(),i=[t.getFullYear(),t.getMonth()+1,t.getDate()].map(x=>String(x).padStart(2,'0')).join('-');localStorage.setItem('oevebord2',JSON.stringify({udd:u,dyst:L,dystDag:d?{d1:i}:{}}))}", [u, lang, L, dag])
                for h in ('hjem', 'oev'):
                    pg.goto(U + f'app.html?{h}#{h}'); pg.wait_for_timeout(700); k = pg.locator('a.dybj'); y = k.bounding_box()['y'] if k.count() == 1 else 9999
                    if y > 420 or k.get_attribute('href') != vent or pg.evaluate('document.documentElement.scrollWidth') > 360: fd.append(f'{u}/{lang}/{h}: {y}')
                c.close()
        ok('Ugens dyst står øverst på forsiden og under Øvelser for alle studier', not fd, str(fd))
        # Planlæg ugen: alle uger kan løses, forslaget holder, og øvelsen kan spilles på begge sprog
        for lang in ('da', 'en'):
            c = b.new_context(viewport={'width': 360, 'height': 780}, service_workers='block'); pg = c.new_page(); er = []; pg.on('pageerror', lambda e: er.append(str(e)))
            pg.goto(U + 'sw.js'); pg.evaluate("l=>{localStorage.setItem('origo-velkommen','1');localStorage.setItem('origo-sprog',l);localStorage.setItem('oevebord2',JSON.stringify({udd:'idr'}))}", lang); pg.goto(U + 'app.html#uge'); pg.wait_for_selector('.ugp .lom')
            F = pg.evaluate("async()=>{const m=await import('./ugeplan.js?v=3'),P=OB.UGEPAS[0];return OB.UGEPLAN[0].map(x=>[x.id,m.forslag(x,P)]).map(([i,W])=>{const x=OB.UGEPLAN[0].find(y=>y.id===i),r=W&&m.tjekUge(x,W,P);return [i,W,!!r&&r.ok===r.R.length&&Object.entries(x.fast).every(([d,k])=>W[d]===k)]})}")
            txt = pg.inner_text('#app'); bred = []
            for i, W, holder in F:
                pg.goto(U + f'app.html?{i}#uge/{i}'); pg.wait_for_selector('#ugN'); txt += pg.inner_text('#app'); pg.click('#ugN')
                for d in range(7):
                    if pg.locator(f'[data-d="{d}"]').is_disabled(): continue
                    pg.click(f'[data-d="{d}"]'); pg.click(f'[data-p="{W[d]}"]')
                bred.append(pg.evaluate('document.documentElement.scrollWidth')); pg.click('#ugN'); pg.wait_for_selector('.ugr'); txt += pg.inner_text('#app'); holder = holder and pg.locator('.ugr .nej').count() == 0
                if not holder: er.append(i)
            ok(f'[{lang}] Planlæg ugen: otte uger kan løses og giver fuldt point', len(F) == 8 and not er and max(bred) <= 360 and pg.evaluate("Object.values(JSON.parse(localStorage.oevebord2).ugeplan).join()") == ','.join(['100'] * 8), f'{er} {bred}')
            # Min egen uge: gem et pas og en hviledag, slet igen, og hold fast efter genindlæsning
            pg.goto(U + 'app.html?eg#uge/min'); pg.wait_for_selector('#egG'); aaben = pg.locator('.egh[open]').count(); laast = pg.locator('#egG').is_disabled(); pg.click('[data-k="loeb"]'); pg.fill('#egM', '700'); pg.click('[data-r="4"]'); laast = laast and pg.locator('#egG').is_disabled(); pg.fill('#egM', '45'); knap = pg.inner_text('#egG'); txt += pg.inner_text('#app'); pg.click('#egG'); pg.wait_for_selector('.egl li')
            pg.click('[data-u="-7"]'); pg.click('#egH'); pg.wait_for_selector('.egl li'); txt += pg.inner_text('#app'); br = pg.evaluate('document.documentElement.scrollWidth'); pg.reload(); pg.wait_for_selector('.egl li'); gemt = pg.evaluate("Object.values(JSON.parse(localStorage.oevebord2).traening).map(a=>a[0].join()).sort().join('|')"); lukket = pg.locator('.egh[open]').count() == 0; pg.click('.egl [data-x]')
            ok(f'[{lang}] Min egen uge: vejleder, regner, gemmer og sletter', aaben == 1 and laast and '= 180' in knap and gemt == 'hvile,0,0|loeb,45,4' and lukket and pg.locator('.egl').count() == 0 and br <= 360 and not er, f'{aaben} {laast} {knap} {gemt} {lukket} {br} {er}')
            if lang == 'en': ok('[en] Planlæg ugen er på engelsk', not re.search('[æøåÆØÅ]', txt), str(re.findall('.*[æøåÆØÅ].*', txt)[:3]))
            c.close()
        # Find den på en makker: hele data, prikken på alle muskler, og en runde med rollebytte
        for lang in ('da', 'en'):
            c = b.new_context(viewport={'width': 360, 'height': 780}, service_workers='block', reduced_motion='reduce'); pg = c.new_page(); er = []; mf = []; pg.on('pageerror', lambda e: er.append(str(e))); pg.goto(U + 'sw.js')
            pg.evaluate("l=>{localStorage.setItem('origo-velkommen','1');localStorage.setItem('origo-sprog',l);localStorage.setItem('oevebord2',JSON.stringify({udd:'fys',tur:1}))}", lang); pg.goto(U + 'app.html#makker'); pg.wait_for_selector('.mak-l a')
            mf += pg.evaluate("OB.MAKKER.filter(x=>!OB.MUSKLER[x.m]||!OB.MAKKEROMR[x.o]||x.r.length!==3||!['st','hvor','goer','foel','pas'].every(f=>x[f]&&x[f].split('|').length===2&&x[f].split('|').every(Boolean))).map(x=>x.id)"); mf += [] if pg.locator('.mak-l a').count() == 20 else ['antal']
            if lang == 'en': mf += [] if not re.search('[æøåÆØÅ]', pg.inner_text('.mak')) else ['dansk på listen']
            pg.goto(U + 'app.html#makker/runde'); pg.click('#maS'); pg.wait_for_selector('.mak-3 canvas', timeout=60000)
            for n in range(5):
                mf += [] if pg.locator('.krprik').count() == 0 else ['prikken røber svaret']; pg.click('#maV'); pg.wait_for_selector('.krprik', state='attached', timeout=20000); br = pg.evaluate('document.documentElement.scrollWidth'); mf += [] if br <= 360 else [f'bredde {br}']
                if lang == 'en': mf += [] if not re.search('[æøåÆØÅ]', pg.inner_text('.mak-d') + pg.inner_text('.mak .lomn')) else ['dansk i øvelsen']
                pg.click('[data-f="%d"]' % (n > 0))
            pg.wait_for_selector('.kvtal'); mf += [] if pg.inner_text('.kvtal') == '4/5' and pg.evaluate("Object.keys(JSON.parse(localStorage.oevebord2).makker).length") == 4 else ['fluebenene passer ikke']
            pg.click('#maR'); pg.click('#maS'); pg.wait_for_selector('#maV'); pg.goto(U + 'app.html#makker'); pg.wait_for_selector('.mak-l a.ok'); mf += [] if pg.locator('.mak-l a.ok').count() == 4 else ['listen']
            ok(f'[{lang}] Find den på en makker: data, 3D, runde og rollebytte', not mf and not er, f'{mf} {er[:3]}'); c.close()
        # Min plan: regler, opsætning for alle studier, egne slides i dagens kort og dage tæt på og efter eksamen
        MPD = "const d=n=>{const x=new Date();x.setDate(x.getDate()+n);return [x.getFullYear(),x.getMonth()+1,x.getDate()].map(q=>String(q).padStart(2,'0')).join('-')};"
        for lang in ('da', 'en'):
            c = b.new_context(viewport={'width': 360, 'height': 780}, service_workers='block'); pg = c.new_page(); er = []; mf = []; pg.on('pageerror', lambda e: er.append(str(e))); pg.goto(U + 'sw.js')
            def saet(js): pg.evaluate("l=>{localStorage.setItem('origo-velkommen','1');localStorage.setItem('origo-sprog',l);" + MPD + "localStorage.setItem('oevebord2',JSON.stringify(" + js + "))}", lang)
            def hjem(): pg.goto(U + 'app.html?m=' + str(time.time()) + '#hjem'); pg.wait_for_selector('.hero'); pg.wait_for_timeout(500)
            for u in kerne:
                saet("{udd:'%s',tur:1}" % u); hjem(); mf += [] if pg.locator('.mpi').count() == 1 else [u + ' mangler invitation']
                pg.click('.mpi'); pg.wait_for_selector('#mpG'); pg.locator('[data-se]').last.click() if pg.locator('[data-se]').count() else None; pg.click('#mpG'); pg.wait_for_selector('.mplan')
                t = pg.inner_text('.mplan'); br = pg.evaluate('document.documentElement.scrollWidth'); mf += [] if pg.locator('.mpl li').count() >= 2 and 'undefined' not in t and 'NaN' not in t and br <= 360 and pg.locator('.plan').count() == 0 else [f'{u} plan {br} {t[:80]}']
            P0 = "plan:{sem:2,praktik:false,min:%d,fag:['muskler','led'],uden:%s,fra:d(-40)}"; EG = "mine:[0,1,2,3].map(i=>({id:'e:t'+i,q:'Q'+i,a:'A'+i,x:'',e:'Forel 3'}))"; ty = "JSON.parse(localStorage.oevebord2).planD.trin.map(t=>t.t).join()"
            for navn, js, vent in (('kun gentagelse lige før eksamen', "{udd:'fys',eksamen:d(3),done:{'muskler-1':true}," + P0 % (20, '[]') + "}", 'kort,proeve'), ('efter eksamen', "{udd:'fys',eksamen:d(-1)," + P0 % (20, '[]') + "}", 'lek,case'), ('30 minutter', "{udd:'fys',done:{'muskler-1':true}," + P0 % (30, '[]') + "}", 'kort,lek,lek,case'), ('10 minutter', "{udd:'fys',done:{'muskler-1':true}," + P0 % (10, '[]') + "}", 'lek')):
                saet(js); hjem(); fik = pg.evaluate(ty); mf += [] if fik == vent else [f'{navn}: {fik}']
            saet("{udd:'fys',done:{'muskler-1':true}," + EG + "," + P0 % (20, "[]") + "}"); hjem(); eg = "JSON.parse(localStorage.oevebord2).planD.trin[0].ids.filter(i=>i.startsWith('e:')).length"
            mf += [] if pg.evaluate(eg) == 4 else ['egne kort er ikke med']; pg.click('.mpl a[href="#plan/kort"]'); pg.wait_for_selector('#pBody .card')
            for _ in range(40):
                if pg.locator('#pBody .done').count(): break
                if pg.locator('#vis').count(): pg.click('#vis'); pg.click('[data-g="1"]')
                else: pg.locator('#pBody .opt').first.click(); pg.click('#nx')
            pg.click('#pBody .done a'); pg.wait_for_selector('.mplan'); mf += [] if pg.locator('.mpl li.ok').count() == 1 else ['kortene blev ikke klaret']
            saet("{udd:'fys',done:{'muskler-1':true}," + EG + "," + P0 % (20, "['Forel 3']") + "}"); hjem(); mf += [] if pg.evaluate(eg) == 0 else ['fravalgte slides er med']
            # En fil uden kort bliver til et trin, og det er klaret, når der er lavet kort af den
            saet("{udd:'fys'," + P0 % (20, '[]') + "}"); hjem(); pg.evaluate("async()=>{const m=await import('./filer.js?v=74');await m.filTilfoej({navn:'Uge 4',fil:'u4.pptx',typ:'pptx',slides:[{nr:1,t:'Hoften',l:['Caput femoris'],n:''},{nr:2,t:'Knæet',l:['Patella'],n:''}]})}"); pg.evaluate("()=>{const s=JSON.parse(localStorage.oevebord2);s.planD=null;localStorage.oevebord2=JSON.stringify(s)}"); hjem()
            mf += [] if pg.evaluate(ty).startswith('slides') else ['filen blev ikke et trin: ' + pg.evaluate(ty)]
            pg.evaluate("()=>{const s=JSON.parse(localStorage.oevebord2);s.mine=[{id:'e:u4',q:'Q',a:'A',x:'',e:'Uge 4'}];localStorage.oevebord2=JSON.stringify(s)}"); hjem(); mf += [] if pg.locator('.mpl li.ok').count() == 1 and pg.evaluate(ty).startswith('slides,kort') else ['slides blev ikke klaret: ' + pg.evaluate(ty)]
            # Praktik: skiftevis lommekort og samtale for alle studier, og de krydses af. En gentaget eksamenscase tæller også
            PK = "{udd:'%s',plan:{sem:0,praktik:true,min:20,fag:['psykologi'],uden:[],fra:d(%d)}}"
            for u in kerne:
                for dg, vent in ((0, 'lomme'), (-1, 'samt')): saet(PK % (u, dg)); hjem(); fik = pg.evaluate(ty).split(',')[-1]; mf += [] if fik == vent and pg.locator('.mpl li').count() >= 1 else [f'praktik {u}: {fik}']
            saet(PK % ('syg', 0)); hjem(); pg.click('.mpl a[href^="#lommekort/"]'); pg.wait_for_selector('.lomk'); pg.evaluate("location.hash='hjem'"); pg.wait_for_selector('.mplan'); mf += [] if pg.locator('.mpl li.ok a[href^="#lommekort/"]').count() == 1 else ['lommekort ikke krydset af']
            saet("{udd:'fys',eksamen:d(3)," + P0 % (20, '[]') + "}"); hjem(); hr = pg.locator('.mpl a[href^="#proeve/"]').get_attribute('href'); pg.evaluate("h=>{const s=JSON.parse(localStorage.oevebord2);const t=s.planD.d;s.proeve={[h.slice(8)]:100};s.oevet={[h.slice(1)]:t};localStorage.oevebord2=JSON.stringify(s)}", hr); hjem(); mf += [] if pg.locator('.mpl li.ok').count() == 1 else ['gentaget case tæller ikke']
            # Påmindelsen: gyldig kalenderfil med tidspunkt og slutdato, og et Google-link
            pg.goto(U + 'app.html?h=1#plan/husk'); pg.wait_for_selector('#mpI'); pg.click('[data-kl="21:00"]')
            with pg.expect_download() as dl: pg.click('#mpI')
            ic = open(dl.value.path(), encoding='utf-8', newline='').read(); sl = pg.evaluate("()=>{" + MPD + "return d(3).replaceAll('-','')}"); go = pg.locator('#mpGo').get_attribute('href')
            mf += [] if ic.startswith('BEGIN:VCALENDAR\r\n') and ic.endswith('END:VCALENDAR\r\n') and 'T210000\r\n' in ic and f'UNTIL={sl}T235959' in ic and 'TRIGGER:PT0M' in ic and go.startswith('https://calendar.google.com/') and 'T210000' in go and pg.evaluate('document.documentElement.scrollWidth') <= 360 else [f'påmindelse {ic[:300]} {go}']
            r = pg.evaluate("async()=>{const m=await import('./plan.js?v=3');return m.paamind({kl:'23:50',idag:'2026-12-31',eks:'',min:20,url:'x',en:false,addDays:(d,n)=>{const x=new Date(d+'T12:00:00Z');x.setUTCDate(x.getUTCDate()+n);return x.toISOString().slice(0,10)}}).ics}"); mf += [] if 'DTEND:20270101T001000' in r else ['over midnat']
            saet("{udd:'fys',plan:{fag:'x'},planD:7}"); hjem(); mf += [] if pg.locator('.mpi').count() == 1 else ['ødelagt plan']
            ok(f'[{lang}] Min plan: alle studier, egne slides og eksamen', not mf and not er, f'{mf} {er[:3]}'); c.close()
        # Forsiderne: fire kapitler og tre genveje med hver sit billede, og kun de eksamensredskaber, der hører til studiet
        ff = []
        for u in ('fys', 'syg', 'sosu', 'erg', 'idr', 'med', 'rad', 'bio', 'andre'):
            c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block'); pg = c.new_page(); pg.goto(U + 'sw.js'); pg.evaluate("u=>{localStorage.setItem('origo-velkommen','1');localStorage.setItem('oevebord2',JSON.stringify({udd:u}))}", u); pg.goto(U + 'app.html#hjem'); pg.wait_for_timeout(800)
            bil = pg.evaluate("[...document.querySelectorAll('.lomh .fl img,.dk .kap .th')].map(i=>i.getAttribute('src'))"); red = pg.evaluate("['mundtlig','synopsis'].map(h=>+!!document.querySelector(`main a[href='#${h}']`)).join('')")
            if len(bil) != 7 or len(set(bil)) != 7: ff.append(f'{u}: {bil}')
            if red != {'fys': '11', 'idr': '11', 'andre': '11', 'erg': '10', 'med': '10', 'rad': '10'}.get(u, '00'): ff.append(f'{u} {red}')
            c.close()
        c = b.new_context(viewport={'width': 1280, 'height': 900}, service_workers='block'); pg = c.new_page(); pg.goto(U + 'sw.js'); pg.evaluate("()=>{localStorage.setItem('origo-velkommen','1');localStorage.setItem('oevebord2',JSON.stringify({udd:'syg',days:[new Date().toISOString().slice(0,10)]}))}"); pg.goto(U + 'app.html#hjem'); pg.wait_for_timeout(800)
        kb = pg.evaluate("[document.querySelector('.dagb').offsetWidth,document.querySelectorAll('.dag .wkd').length]"); ff += [] if kb[0] > 250 and kb[1] == 1 else [f'dagens patient er klemt {kb}']; c.close()
        ok('Hvert studies forside har egne billeder og kun egne eksamensredskaber', not ff, str(ff)[:600])
        # Invitation til en dyst: intet spørgsmål om studie oven på, og koden overlever en genindlæsning uden adressen
        c = b.new_context(viewport={'width': 360, 'height': 780}, service_workers='block'); pg = c.new_page(); pg.goto(U + 'app.html#dyst/kode/abc234'); pg.wait_for_selector('.dyst .btn'); pg.wait_for_timeout(900)
        fri = pg.locator('#acc').count(); pg.goto(U + 'app.html?frisk=1#kreditering'); pg.evaluate("localStorage.setItem('origo-velkommen','1')"); pg.goto(U + 'app.html?frisk=2#hjem'); pg.wait_for_timeout(900)
        kort = pg.locator('a.exban[href="#dyst/kode/ABC234"]').count() == 1 and pg.locator('a.inv').bounding_box()['y'] < 500; pg.evaluate("localStorage.setItem('origo-dystkode', JSON.stringify({k:'ABC234',t:Date.now()-4*864e5}))"); pg.goto(U + 'app.html?frisk=3#hjem'); pg.wait_for_timeout(900)
        ok('Dyst: invitationen vises frit, huskes og udløber', fri == 0 and kort and pg.locator('a.exban[href^="#dyst/kode"]').count() == 0, f'{fri} {kort}'); c.close()
        b.close()
finally:
    srv.send_signal(signal.SIGTERM)
# .assetsignore følger samme regler som .gitignore: et navn uden / foran rammer i alle mapper. 25. dec. 2026 røg loginbiblioteket i vendor/supabase ud på den måde.
_brugt = sorted(f for f in subprocess.run(['git', 'ls-files'], capture_output=True, text=True).stdout.split('\n') if f.startswith(('vendor/', 'img/', '3d/', 'data/', 'lang/')) or ('/' not in f and f.endswith(('.js', '.html', '.webmanifest'))))
_vaek = subprocess.run(['git', '-c', 'core.excludesFile=' + os.path.abspath('.assetsignore'), 'check-ignore', '--no-index', '--stdin'], input='\n'.join(_brugt), capture_output=True, text=True).stdout.split()
ok('Alle filer, appen bruger, kommer med i udgivelsen', len(_brugt) > 50 and 'vendor/supabase/supabase.js' in _brugt and not _vaek, str(_vaek[:5]))
print('\n' + ('ALT OK' if not fejl else f'{len(fejl)} FEJL: ' + ', '.join(fejl))); sys.exit(1 if fejl else 0)
