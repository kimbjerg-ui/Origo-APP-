# Origo · laver velkomstsiderne index.html og en/index.html. Kør: python3 gen/kapitler.py && python3 gen/velkomst.py
import json,html
K=json.load(open('/tmp/kaps.json'))
U={'fys':('Fysioterapi','Physiotherapy'),'syg':('Sygepleje','Nursing'),'sosu':('SOSU','Social and healthcare'),'erg':('Ergoterapi','Occupational therapy'),'med':('Medicin','Medicine'),'rad':('Radiografi','Radiography'),'bio':('Bioanalytik','Biomedical laboratory science')}
CSS=open('/home/claude/origo-app-/index.html',encoding='utf-8').read().split('<style>')[1].split('</style>')[0]
if '/* prøv en patient */' not in CSS: CSS+="""
/* prøv en patient */
.prov{background:var(--s1);border:1px solid color-mix(in srgb,var(--acc) 45%,var(--line));border-radius:20px;padding:26px}
.prov .eb{font-size:13px;letter-spacing:.1em;text-transform:uppercase;color:var(--mut);margin:0 0 8px}
.prov h2{font-size:30px;margin-bottom:10px}.prov p{margin:0 0 16px;color:var(--ink2)}.prov .sp{color:var(--ink);font-weight:600}
.sv{display:grid;gap:9px}.sv button{all:unset;box-sizing:border-box;cursor:pointer;min-height:50px;padding:12px 16px;border-radius:12px;border:1px solid var(--line);background:var(--s2)}
.sv button:hover{border-color:var(--mut)}.sv button:focus-visible{outline:2px solid var(--acc);outline-offset:3px}
.sv .ja{background:var(--acc);color:var(--on-acc);border-color:var(--acc);font-weight:600}.sv .nej{border-color:var(--warn);color:var(--warn)}
.fk{margin-top:16px}.fk .btn{width:100%}
/* studie */
.stv{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:22px}.stv button{all:unset;cursor:pointer;box-sizing:border-box;min-height:46px;padding:10px 18px;border-radius:999px;border:1px solid var(--line);background:var(--s1)}
.stv button[aria-pressed=true]{background:var(--acc);border-color:var(--acc);color:var(--on-acc);font-weight:600}.stv button:focus-visible{outline:2px solid var(--acc);outline-offset:3px}
.stp h3{font-size:26px;margin-bottom:14px}.stp ul{list-style:none;padding:0;margin:0 0 22px;display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:4px 24px;color:var(--ink2)}.stp li{padding:7px 0;border-bottom:1px solid var(--line)}
.tre{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}.tre figure{margin:0}.tre img{display:block;width:100%;height:auto;border-radius:18px;border:1px solid var(--line)}.tre h3{font-size:22px;margin:16px 0 6px}.tre p{margin:0;color:var(--ink2);font-size:16px}
@media (max-width:760px){.hero{grid-template-columns:1fr;gap:30px;padding-top:34px;padding-bottom:44px}section{padding:52px 0}.tre{grid-template-columns:1fr}.tre img{max-width:300px;margin:0 auto}.tre figcaption{text-align:center}.prov{padding:20px}}
"""
if '/* felter */' not in CSS: CSS+="""
/* felter */
.flg{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:44px}.flg div{border:1px solid var(--line);border-radius:18px;overflow:hidden;background:var(--s1);padding-bottom:16px}.flg img{display:block;width:100%;height:auto}.flg h3{font-size:20px;margin:14px 16px 4px}.flg p{margin:0 16px;color:var(--ink2);font-size:15px}
.visa{display:none}
@media (max-width:900px){.flg{grid-template-columns:1fr 1fr;gap:12px}}
@media (max-width:760px){#stL.faa li:nth-child(n+9){display:none}#stL{margin-bottom:12px}.faa+.visa{display:inline-flex;margin:0 10px 12px 0}}
"""
X={
'nav':('Dit studie','Your study'),'nav2':('Sådan virker det','How it works'),'nav3':('Spørgsmål','Questions'),'aabn':('Åbn Origo','Open Origo'),
'titel':('Origo – én patient om dagen','Origo – one patient a day'),
'desc':('Studieapp til sundhedsuddannelserne. Mød en patient, gæt, hvad der er galt, og lær det, der er relevant for dit studie. Gratis i beta.','A study app for health programmes. Meet a patient, work out what is wrong, and learn what is relevant to your study. Free in beta.'),
'kick':('Gratis beta · for sundhedsstuderende','Free beta · for health students'),
'h1':('Én patient <em class="la">om dagen.</em>','One patient <em class="la">a day.</em>'),
'lead':('Mød en patient, gæt, hvad der er galt, og lær noget, du kan bruge på dit studie. Det tager to minutter.','Meet a patient, work out what is wrong, and learn something you can use in your studies. It takes two minutes.'),
'cta':('Mød dagens patient','Meet today’s patient'),'cta2':('Se, hvad dit studie får','See what your study gets'),
'uden':('Ingen profil og ingen betaling. Lavet af en tidligere fysioterapeutstuderende. Indholdet er ikke fagligt godkendt endnu.','No account and no payment. Made by a former physiotherapy student. The content has not been professionally approved yet.'),
'eb':('Prøv her','Try it here'),'ch':('Bent sveder og ryster','Bent is sweating and shaking'),
'cp':('Bent er 61 år og får insulin. Han nåede ikke frokosten. Nu ryster han på hænderne, sveder og er usædvanlig vrissen.','Bent is 61 and takes insulin. He missed lunch. Now his hands are shaking, he is sweating and is unusually irritable.'),
'cq':('Hvad er mest sandsynligt?','What is most likely?'),
'svar':(['Begyndende feber','Lavt blodsukker','Almindelig stress','Højt blodsukker'],['The start of a fever','Low blood sugar','Ordinary stress','High blood sugar']),
'ok':('Rigtigt.','Correct.'),'nej':('Ikke helt. Det er lavt blodsukker.','Not quite. It is low blood sugar.'),
'fk':('Insulin uden mad kan få blodsukkeret til at falde. Hjernen mangler sukker, og så ændrer humøret sig.','Insulin without food can make blood sugar fall. The brain lacks sugar, and his mood changes.'),
'sh':('Det, dit studie har brug for','What your study needs'),
'sp':('Vælg dit studie. Så står det vigtigste for dig først, og resten kan du stadig finde.','Choose your study. What matters most to you comes first, and you can still find the rest.'),
'sn':('{} kapitler til {}','{} chapters for {}'),'sg':('Start med {}','Start with {}'),
'sa':('Andet sundhedsfag? <a href="app.html#dagens">Start her</a>, og skriv til os, hvad du mangler.','Another health programme? <a href="../app.html#dagens">Start here</a> and tell us what you are missing.'),
'vh':('Sådan virker det','How it works'),
'v':([('forside','Mød dagens patient','Der er én ny patient hver dag. Læs, hvad der sker, og gæt, hvad det kan være.'),('hold','Se det med flere faglige øjne','Hvad gør fysioterapeuten, lægen eller sygeplejersken? Dit eget fag står øverst, når det er med.'),('kort','Gå i dybden, når du har tid','Hver lektion findes som små kort med billeder og spørgsmål. Det, du glemmer, kommer igen.')],
     [('forside','Meet today’s patient','There is one new patient every day. Read what happens and work out what it could be.'),('hold','See it through several professions','What does the physiotherapist, doctor or nurse do? Your own field comes first when it is included.'),('kort','Go deeper when you have time','Every lesson comes as small cards with pictures and questions. What you forget comes back.')]),
'og':('Mød en patient, og gæt, hvad der er galt','Meet a patient and work out what is wrong'),
'ogd':('To minutter om dagen. Gratis læringsapp til sundhedsstuderende.','Two minutes a day. A free study app for health students.'),
'oh':('Øv dig på det, du skal kunne','Practise what you need to know'),
'op':('Ingen lange tekster først. Du vælger, prøver og ser med det samme, hvad der sker.','No long texts first. You choose, try and see at once what happens.'),
'kh':('Skræl kroppen lag for lag','Peel the body layer by layer'),
'kp':('Drej kroppen i 3D, tryk på en muskel, og se udspring, hæfte, nerve og funktion.','Turn the body in 3D, tap a muscle and see its origin, insertion, nerve and action.'),
'kk':('Åbn kroppen i 3D','Open the body in 3D'),
'g':([('medregn','fl-medregn','Medicinregning','Læs ordinationen, find tallene, og regn trin for trin. Origo ser, hvor det går galt.'),('undersoeg','fl-undersoeg','Undersøg en patient','Vælg dine spørgsmål og test, og forklar, hvad du tror.'),('hjemmet','fl-hjemmet','Gør hjemmet klar','Tag på hjemmebesøg, og find det, der spænder ben.'),('billedtjek','fl-billedtjek','Er billedet godt nok?','Vurder et røntgenbillede, og vælg, om det skal tages om.'),('labsvar','fl-labsvar','Find fejlen i prøvesvaret','Er det prøven, apparatet eller patienten?'),('foelg','foelg-agnete','Følg en patient en hel dag','Dine valg bestemmer, hvordan Agnetes dag går.'),('samtale','fl-samtale','Øv en samtale','Vælg dit svar, og se, hvordan patienten reagerer.'),('proeve','fl-eksamen','Øv dig til eksamen','Få en case, og svar højt på tid.'),('lommekort','fl-lommekort','Lommekort','Korte tjeklister til praktikken. Virker også uden net.')],
     [('medregn','fl-medregn','Medication calculation','Read the prescription, find the numbers and calculate step by step. Origo sees where it goes wrong.'),('undersoeg','fl-undersoeg','Examine a patient','Choose your questions and tests, and explain what you think.'),('hjemmet','fl-hjemmet','Get the home ready','Go on a home visit and find what gets in the way.'),('billedtjek','fl-billedtjek','Is the image good enough?','Assess an X-ray and decide whether to take it again.'),('labsvar','fl-labsvar','Find the error in the result','Is it the sample, the analyser or the patient?'),('foelg','foelg-agnete','Follow a patient for a whole day','Your choices decide how Agnete’s day goes.'),('samtale','fl-samtale','Practise a conversation','Choose your answer and see how the patient reacts.'),('proeve','fl-eksamen','Practise for your exam','Get a case and answer aloud against the clock.'),('lommekort','fl-lommekort','Pocket cards','Short checklists for your placement. They also work offline.')]),
'va':('Se alle','See all'),
'm':([('Dine egne slides','Læg en PowerPoint eller PDF ind, og lav kort ud fra den.')],
     [('Your own slides','Add a PowerPoint or PDF and make cards from it.')]),
'fh':('Spørgsmål og svar','Questions and answers'),
'f':([('Hvem står bag Origo?','Origo er lavet af en tidligere fysioterapeutstuderende, som selv manglede en nemmere måde at lære på. Intet i appen er fagligt godkendt endnu.'),
      ('Koster det noget?','Nej, ikke i betaen. Hvis der senere kommer en betalt udgave, får du besked i god tid.'),
      ('Er indholdet fagligt godkendt?','Nej, intet er fagligt godkendt endnu. Teksterne er skrevet til Origo med hjælp fra AI, og vigtige steder er tjekket mod kilder som sundhed.dk. Næste skridt er, at fagpersoner læser dem igennem. Brug derfor altid Origo sammen med dit pensum, og ikke til at behandle patienter.'),
      ('Skal jeg have en profil?','Nej. Uden profil gemmes din fremgang på din enhed. Med en gratis profil følger den med på både telefon og computer.'),
      ('Hvem kan se mine slides og noter?','Kun du, medmindre du selv deler dem i en studiegruppe. Læg kun materiale ind, du har lov til at bruge, og aldrig oplysninger om patienter.'),
      ('Hvordan får jeg Origo på telefonen?','iPhone: åbn Origo i Safari, tryk på Del-knappen, og vælg Føj til hjemmeskærm. Android: åbn menuen i Chrome, og vælg Installér app.')],
     [('Who is behind Origo?','Origo is made by a former physiotherapy student who missed an easier way to learn. Nothing in the app has been professionally approved yet.'),
      ('Does it cost anything?','No, not during the beta. If a paid version comes later, you will be told in good time.'),
      ('Has the content been professionally approved?','No, nothing has been professionally approved yet. The texts are written for Origo with help from AI, and important parts have been checked against sources such as sundhed.dk. The next step is for professionals to read them through. So always use Origo together with your course material, and not to treat patients.'),
      ('Do I need an account?','No. Without an account your progress is saved on your device. With a free account it follows you on both phone and computer.'),
      ('Who can see my slides and notes?','Only you, unless you share them in a study group yourself. Only add material you are allowed to use, and never information about patients.'),
      ('How do I get Origo on my phone?','iPhone: open Origo in Safari, tap the Share button and choose Add to Home Screen. Android: open the menu in Chrome and choose Install app.')]),
'bh':('Hjælp os med at gøre den bedre','Help us make it better'),
'bp':('Brug Origo i en uge, og fortæl ærligt, hvad der er godt, og hvad der irriterer dig.','Use Origo for a week and tell us honestly what is good and what annoys you.'),
'bm':('Vi gemmer kun det, du skriver her, og bruger det kun til at kontakte dig om betaen. Skriv, hvis du vil slettes.','We only store what you write here and only use it to contact you about the beta. Write to us if you want to be deleted.'),
'b':(['Navn','E-mail','Uddannelse','Vælg …','Skole og semester','fx KP, 2. semester','Jeg vil gerne kontaktes om Origo-betaen på e-mail.','Tilmeld mig'],['Name','Email','Programme','Choose …','School and semester','e.g. KP, 2nd semester','I would like to be contacted about the Origo beta by email.','Sign me up']),
'uo':(['Fysioterapeut','Sygeplejerske','SOSU','Ergoterapeut','Radiograf','Bioanalytiker','Medicin','Jordemoder','Psykomotorisk terapeut','Andet'],)*2,
'uoe':(['Fysioterapeut','Sygeplejerske','SOSU','Ergoterapeut','Radiograf','Bioanalytiker','Medicin','Jordemoder','Psykomotorisk terapeut','Andet'],['Physiotherapist','Nurse','Social and healthcare','Occupational therapist','Radiographer','Biomedical laboratory scientist','Medicine','Midwife','Psychomotor therapist','Other']),
'e':(['Skriv en gyldig e-mail.','Vælg din uddannelse.','Sæt flueben, så vi må skrive til dig.','Tilmeldingen er ikke sat op endnu. Prøv igen senere.','Sender …','Tak! Du er tilmeldt.','Det lykkedes ikke at sende. Prøv igen om lidt.'],['Enter a valid email.','Choose your programme.','Tick the box so we may write to you.','Sign-up is not ready yet. Try again later.','Sending …','Thanks! You are signed up.','It could not be sent. Try again shortly.']),
'ft':('Origo er undervisningsmateriale og ikke rådgivning om behandling af patienter.','Origo is teaching material and not advice on treating patients.'),
'fl':(['Privatliv','Vilkår','Billeder og kilder'],['Privacy','Terms','Images and sources']),
}
def side(i):
    x=lambda k:X[k][i]; r='../' if i else ''; en='-en' if i else ''; E=html.escape
    lag=json.dumps({u:{'n':U[u][i],'k':[c[i] for c in K[u]]} for u in U},ensure_ascii=False)
    b=x('b'); f=K['fys']
    return f'''<!DOCTYPE html>
<html lang="{'en' if i else 'da'}">
<head>
<meta name="robots" content="noindex">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{x('titel')}</title>
<meta name="description" content="{E(x('desc'))}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Origo">
<meta property="og:title" content="{x('og')}">
<meta property="og:description" content="{x('ogd')}">
<meta property="og:url" content="https://origo-app.kimbjerg.workers.dev/{'en/' if i else ''}">
<meta property="og:image" content="https://origo-app.kimbjerg.workers.dev/img/del-{'en' if i else 'da'}.jpg?v=1">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="alternate" hreflang="da" href="https://origo-app.kimbjerg.workers.dev/">
<link rel="alternate" hreflang="en" href="https://origo-app.kimbjerg.workers.dev/en/">
<link rel="manifest" href="{r}manifest.webmanifest">
<meta name="theme-color" content="#13110E">
<link rel="icon" href="{r}ikoner/ikon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="{r}ikoner/apple-touch-icon.png">
<script>
  // Gamle links til appen (fx …/#laer) sendes videre til app.html.
  (function () {{ var h = location.hash.slice(1); if (h && !/^(studie|saadan|kan|start|installer|faq|beta|top)$/.test(h)) location.replace('{r}app.html' + location.hash); }})();
</script>
<link rel="stylesheet" href="{r}vendor/fonts/fonts.css?v=69">
<style>{CSS}</style>
</head>
<body id="top">
<header><div class="wrap top">
  <a class="logo" href="#top">Origo<b>.</b></a>
  <nav class="tnav"><a href="#studie">{x('nav')}</a><a href="#saadan">{x('nav2')}</a><a href="#faq">{x('nav3')}</a><a href="{'../' if i else 'en/'}" hreflang="{'da' if i else 'en'}" lang="{'da' if i else 'en'}">{'Dansk' if i else 'English'}</a></nav>
  <a class="btn acc sm" href="{r}app.html#hjem">{x('aabn')}</a>
</div></header>
<main>
<div class="wrap hero">
  <div>
    <p class="kick">{x('kick')}</p>
    <h1>{x('h1')}</h1>
    <p class="lead">{x('lead')}</p>
    <div class="cta"><a class="btn acc" href="{r}app.html#dagens">{x('cta')}</a><a class="btn" href="#studie">{x('cta2')}</a></div>
    <p class="mut" style="margin:18px 0 0">{x('uden')}</p>
  </div>
  <div class="prov" id="prov">
    <p class="eb">{x('eb')}</p><h2>{x('ch')}</h2><p>{x('cp')}</p><p class="sp" id="provQ">{x('cq')}</p>
    <div class="sv" role="group" aria-labelledby="provQ">{''.join(f'<button type="button">{E(s)}</button>' for s in x('svar'))}</div>
    <div class="fk" id="fk" role="status" hidden><p><b id="fkT"></b> {x('fk')}</p><a class="btn acc" href="{r}app.html#dagens">{x('cta')}</a></div>
  </div>
</div>

<section id="oev"><div class="wrap">
  <h2>{x('oh')}</h2><p class="sub">{x('op')}</p>
  <a class="krb" href="{r}app.html#kroppen"><img src="{r}img/kroppen.webp" alt="" width="1320" height="840" loading="lazy"><span><b>{x('kh')}</b><span>{x('kp')}</span><i>{x('kk')}</i></span></a>
  <div class="flg">{''.join(f'<a href="{r}app.html#{h}"><img src="{r}img/{n}.svg" alt="" width="400" height="250" loading="lazy"><h3>{t}</h3><p>{d}</p></a>' for h,n,t,d in x('g'))}</div>
</div></section>

<section id="studie"><div class="wrap">
  <h2>{x('sh')}</h2><p class="sub">{x('sp')}</p>
  <div class="stv" role="group" aria-label="{x('nav')}">{''.join(f'<button type="button" data-u="{u}" aria-pressed="{str(u=="fys").lower()}">{U[u][i]}</button>' for u in U)}</div>
  <div class="card stp" aria-live="polite"><h3 id="stH">{x('sn').format(len(f),U['fys'][i])}</h3><ul id="stL" class="faa">{''.join(f'<li>{E(c[i])}</li>' for c in f)}</ul><button type="button" class="btn visa" id="stA">{x('va')}</button><a class="btn acc" id="stG" href="{r}app.html?studie=fys#dagens">{x('sg').format(U['fys'][i])}</a></div>
  <p class="mut" style="margin:18px 0 0">{x('sa')}</p>
</div></section>

<section id="saadan"><div class="wrap">
  <h2>{x('vh')}</h2><div style="height:26px"></div>
  <div class="tre">{''.join(f'<figure><img src="{r}img/skaerm/{n}{en}.webp" alt="" width="585" height="1080" loading="lazy"><figcaption><h3>{t}</h3><p>{d}</p></figcaption></figure>' for n,t,d in x('v'))}</div>
  <div class="minis" style="margin-top:22px;grid-template-columns:repeat(auto-fit,minmax(240px,1fr))">{''.join(f'<div><b>{t}</b><span>{d}</span></div>' for t,d in x('m'))}</div>
</div></section>

<section id="faq"><div class="wrap">
  <h2>{x('fh')}</h2><div class="faq" style="margin-top:26px">{''.join(f'<details><summary>{q}</summary><p>{a}</p></details>' for q,a in x('f'))}</div>
</div></section>

<section id="beta"><div class="wrap beta">
  <div><h2>{x('bh')}</h2><p class="sub">{x('bp')}</p><p class="mut">{x('bm')}</p></div>
  <form id="betaForm" novalidate>
    <label>{b[0]} <input name="navn" autocomplete="name" maxlength="80"></label>
    <label>{b[1]} <input name="email" type="email" autocomplete="email" required maxlength="160"></label>
    <label>{b[2]} <select name="uddannelse" required><option value="">{b[3]}</option>{''.join(f'<option value="{v}">{t}</option>' for v,t in zip(X['uoe'][0],X['uoe'][i]))}</select></label>
    <label>{b[4]} <input name="skole" maxlength="120" placeholder="{b[5]}"></label>
    <label class="chk"><input type="checkbox" name="ok" required> {b[6]}</label>
    <button class="btn acc" type="submit">{b[7]}</button>
    <p class="msg" id="betaMsg" role="status"></p>
  </form>
</div></section>
</main>
<footer><div class="wrap">{x('ft')}<br><a href="{r}app.html#privatliv">{x('fl')[0]}</a> · <a href="{r}app.html#vilkaar">{x('fl')[1]}</a> · <a href="{r}app.html#kreditering">{x('fl')[2]}</a> · <a href="{'../' if i else 'en/'}" lang="{'da' if i else 'en'}">{'Dansk' if i else 'English'}</a></div></footer>
<script src="{r}config.js"></script>
<script>
// Prøv en patient
const sv = [...document.querySelectorAll('.sv button')];
sv.forEach((b, j) => b.onclick = () => {{ if (!document.getElementById('fk').hidden) return; sv[1].className = 'ja'; if (j !== 1) b.className = 'nej'; document.getElementById('fkT').textContent = j === 1 ? {json.dumps(x('ok'),ensure_ascii=False)} : {json.dumps(x('nej'),ensure_ascii=False)}; document.getElementById('fk').hidden = false; }});
// Vælg studie. Listen svarer til OB.KERNE i data/faggrupper.js.
const ST = {lag};
document.querySelectorAll('.stv button').forEach(b => b.onclick = () => {{
  const u = b.dataset.u, s = ST[u]; document.querySelectorAll('.stv button').forEach(x => x.setAttribute('aria-pressed', x === b));
  document.getElementById('stH').textContent = {json.dumps(x('sn'),ensure_ascii=False)}.replace('{{}}', s.k.length).replace('{{}}', s.n);
  document.getElementById('stL').replaceChildren(...s.k.map(t => Object.assign(document.createElement('li'), {{ textContent: t }})));
  document.getElementById('stL').className = 'faa';
  const g = document.getElementById('stG'); g.href = '{r}app.html?studie=' + u + '#dagens'; g.textContent = {json.dumps(x('sg'),ensure_ascii=False)}.replace('{{}}', s.n);
}});
document.getElementById('stA').onclick = () => document.getElementById('stL').className = '';
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('{r}sw.js').catch(() => {{}}));
// Betatilmelding: gemmes i tabellen beta_tilmelding i Supabase.
const T = {json.dumps(x('e'),ensure_ascii=False)}, form = document.getElementById('betaForm'), msg = document.getElementById('betaMsg');
const vis = (t, k) => {{ msg.textContent = t; msg.className = 'msg ' + (k || ''); }};
form.addEventListener('submit', async e => {{
  e.preventDefault();
  const f = new FormData(form), email = String(f.get('email') || '').trim();
  if (!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(email)) return vis(T[0], 'fejl');
  if (!f.get('uddannelse')) return vis(T[1], 'fejl');
  if (!f.get('ok')) return vis(T[2], 'fejl');
  const cfg = window.OVB_CONFIG || {{}}; if (!cfg.supabaseUrl) return vis(T[3], 'fejl');
  const knap = form.querySelector('button'); knap.disabled = true; vis(T[4]);
  try {{
    const r = await fetch(cfg.supabaseUrl + '/rest/v1/beta_tilmelding', {{ method: 'POST', headers: {{ apikey: cfg.supabaseKey, 'Content-Type': 'application/json', Prefer: 'return=minimal' }}, body: JSON.stringify({{ navn: String(f.get('navn') || '').trim() || null, email, uddannelse: f.get('uddannelse'), skole: String(f.get('skole') || '').trim() || null }}) }});
    if (!r.ok) throw new Error(r.status); form.reset(); vis(T[5], 'ok');
  }} catch (err) {{ vis(T[6], 'fejl'); }} finally {{ knap.disabled = false; }}
}});
</script>
</body>
</html>
'''
O='/home/claude/origo-app-/'
S=[side(0),side(1)]
open(O+'index.html','w',encoding='utf-8').write(S[0]); open(O+'en/index.html','w',encoding='utf-8').write(S[1])
