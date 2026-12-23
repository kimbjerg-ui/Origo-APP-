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
            fs = pg.evaluate("Object.entries(OB.FORSIDE).flatMap(([u,L])=>L.map(([h,b,t,s])=>[u,h,b,L.length,t.split('|').length+s.split('|').length,h.startsWith('lommekort/')?OB.LOMME[0].some(x=>x.id===h.slice(10)):['samtale','program','proeve'].includes(h)||OB.KERNE[u].includes(h)]))")
            fe = [x for x in fs if x[3] != 4 or x[4] != 4 or not x[5] or not os.path.exists(f'img/fl-{x[2]}.svg')]
            ok(f'[{lang}] Studiernes forsidefelter findes', len(fs) == 28 and not fe, str(fe))
            prg = pg.evaluate("OB.PROGRAM.flatMap(L=>L.map(x=>x.oev.length===6&&x.oev.filter(o=>o.p===2).length>=3&&[x.maal,x.dosis,x.just].every(a=>a.length===3&&a.filter(b=>b.p===2).length===1&&a.every(b=>b.t&&b.h))&&x.les.every(l=>{const m=/^(.+)-(\\d+)$/.exec(l);return OB.LEKTIONER[m[1]]&&OB.LEKTIONER[m[1]][m[2]-1]})?0:x.id)).filter(Boolean)")
            ok(f'[{lang}] Byg et program er helt', not prg, str(prg))
            sam = pg.evaluate("OB.SAMTALER.flatMap(L=>L.map(s=>{const m=/^(.+)-(\\d+)$/.exec(s.lek);return s.titel&&s.hvem&&s.hvor&&s.raad.length===3&&s.bag&&s.teori&&s.sikker&&s.ture.length===3&&s.ture.every(t=>t.siger&&t.svar.length===3&&t.svar.some(a=>a.p===2)&&t.svar.every(a=>a.t&&a.r&&a.h))&&OB.LEKTIONER[m[1]]&&OB.LEKTIONER[m[1]][m[2]-1]?0:s.id})).filter(Boolean)")
            ok(f'[{lang}] Samtaler er hele', not sam, str(sam))
            dag = pg.evaluate("OB.DAGENS.flatMap((L,i)=>[L.length===84?0:'antal '+L.length,...L.map(c=>{const m=/^(.+)-(\\d+)$/.exec(c.lek);return c.titel&&c.sker&&c.husk&&c.hold.length>=3&&c.hold.every(h=>h[1]&&h[2])&&c.q.length===2&&c.q.every(q=>q.q&&q.x&&q.r===0&&new Set(q.a).size===4&&q.a.every(Boolean))&&OB.LEKTIONER[m[1]]&&OB.LEKTIONER[m[1]][m[2]-1]?0:c.id+' '+i})]).filter(Boolean)")
            ok(f'[{lang}] Dagens patient: 84 hele cases med gyldige lektioner', not dag, str(dag))
            nt = pg.evaluate("OB.NOTAT.flatMap(L=>L.map(x=>x.s.map(y=>y[0]).join('')==='SSOVMPUEX'&&x.s.every(y=>y[1])&&x.s[8][2]&&x.m.length===3&&x.mx&&x.navn&&x.hvem&&x.a?0:x.id)).filter(Boolean)")
            ok(f'[{lang}] Byg et notat er helt', not nt and pg.evaluate("OB.NOTAT[0].length") == 7, str(nt))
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
            an = pg.evaluate("""async()=>{const f=[],A=OB.ANSIGT||{};for(const c of OB.DAGENS[0])if(!(A.dagens||{})[c.id]&&!['skaevt','stuen','kontrol'].includes(c.id))f.push('dagens '+c.id);for(const [t,l] of [['samtale',OB.SAMTALER],['program',OB.PROGRAM],['proeve',OB.PROEVE]])for(const x of l[0])if(!(A[t]||{})[x.id]&&x.id!=='b-vej'&&x.id!=='b-urin')f.push(t+' '+x.id);for(const u of new Set([...Object.values(A).flatMap(o=>Object.values(o)).map(n=>'img/a-'+n+'.svg'),...Object.values(OB.LOMMEB||{}).map(n=>'img/fl-'+n+'.svg')])){const r=await fetch(u);if(!r.ok)f.push(u)}return f}""")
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
        b.close()
finally:
    srv.send_signal(signal.SIGTERM)
print('\n' + ('ALT OK' if not fejl else f'{len(fejl)} FEJL: ' + ', '.join(fejl))); sys.exit(1 if fejl else 0)
