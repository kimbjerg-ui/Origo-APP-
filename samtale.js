// Origo · Samtaletræning: patienten siger noget, du vælger dit svar og ser reaktionen. Data ligger i data/samtaler.js.
const fjern = s => /^\(.*\)$/.test(s); // (handling) vises i kursiv og uden talebobbel-anførsel
export const samtaleNaeste = (L, S) => L.find(s => S.samt[s.id] === undefined);
export function samtale(c, id) {
  if (SIDER[id]) return SIDER[id](c);
  const { app, L, S, esc, shuf, src } = c, s = L.find(x => x.id === id);
  if (!s) return liste();
  c.track('lektion_start', 'samtale');
  const valg = [], pct = () => Math.round(50 + valg.reduce((a, p) => a + (p - 1), 0) * 50 / s.ture.length);
  let t = 0;
  app.innerHTML = `<div class="sam"><div class="kvtop"><a class="kvx" href="#samtale" aria-label="Luk samtalen">✕</a><div class="samm"><span>Tryghed</span><div class="bar"><i id="samP" style="width:50%"></i></div></div></div>
    <h1>${esc(s.titel)}</h1><div class="samp">${c.ansigt('samtale', s.id)}<p class="samh"><b>${esc(s.hvem)}</b><br>${esc(s.hvor)}</p></div><div class="samc" id="samC" role="log" aria-live="polite"></div><div id="samV"></div>
    <button class="kvmeld" id="samF">Er der en fejl i samtalen?</button></div>`;
  const C = app.querySelector('#samC'), V = app.querySelector('#samV');
  app.querySelector('#samF').onclick = () => c.meld(t + 1, s.titel);
  const boble = (tekst, du) => { const d = document.createElement('div'); d.className = `bob ${du ? 'du' : 'de'}${fjern(tekst) ? ' gor' : ''}`; d.textContent = tekst; C.append(d); return d; };
  const rul = e => e.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  function tur() {
    if (t >= s.ture.length) return slut();
    boble(s.ture[t].siger); vaelg(s.ture[t].svar, true);
  }
  function vaelg(svar, foerste) {
    V.innerHTML = `<p class="samq">${foerste ? 'Hvad siger du?' : 'Prøv et andet svar'}</p><div class="opts" role="group">${shuf(svar.map((x, j) => ({ x, j }))).map(({ x, j }) => `<button class="opt" data-j="${j}">${esc(x.t)}</button>`).join('')}</div>`;
    V.querySelector('.opts').onclick = e => {
      const b = e.target.closest('[data-j]'); if (!b) return; const x = svar[+b.dataset.j];
      if (foerste) { valg.push(x.p); app.querySelector('#samP').style.width = Math.max(6, pct()) + '%'; }
      const min = [boble(x.t, true), boble(x.r)];
      V.innerHTML = `<div class="samx p${x.p}"><b>${['Det lukker samtalen.', 'Fint, men der er et bedre svar.', 'Godt svar.'][x.p]}</b> <span>${esc(x.h)}</span></div><div class="kvbund">${x.p < 2 ? '<button class="btn ghost" id="samI">Prøv et andet svar</button>' : ''}<button class="btn acc" id="samN">${t < s.ture.length - 1 ? 'Videre' : 'Afslut'}</button></div>`;
      const igen = V.querySelector('#samI'); if (igen) igen.onclick = () => { min.forEach(m => m.remove()); vaelg(svar.filter(y => y !== x), false); };
      V.querySelector('#samN').onclick = () => { t++; tur(); };
      V.querySelector('#samN').focus({ preventScroll: true }); rul(V);
    };
    rul(V);
  }
  function slut() {
    const p = pct(), foer = S.samt[s.id]; S.samt[s.id] = Math.max(foer ?? 0, p); c.touch(foer === undefined ? 20 : 0); c.save(); c.track('lektion_faerdig', 'samtale');
    const n = samtaleNaeste(L, S), navn = s.hvem.split(',')[0];
    app.querySelector('.sam').innerHTML = `<div class="samslut"><div class="kick">${esc(s.titel)}</div><h1>${p >= 84 ? (s.id === 'truer' ? 'Du passede på dig selv' : 'Personen føler sig hørt') : p >= 50 ? 'Godt på vej' : 'Prøv den igen'}</h1>
      <div class="card samo"><b>Hvad kan ligge bag?</b><p>${esc(s.bag)}</p></div>
      <details class="card samteo"><summary><b>Teorien bag</b></summary><p>${esc(s.teori)}</p><p class="samned">Hvor sikkert er det?</p><p>${esc(s.sikker)}</p>${c.laes(s.lek)}</details>
      <h2>Tag det her med</h2><ol class="kvliste">${s.raad.map(r => `<li>${esc(r)}</li>`).join('')}</ol>
      <div class="card samo"><b>Øv den højt med en anden</b><p>Den ene er ${esc(navn)}, og den anden er dig. Læs situationen, luk telefonen, og tag samtalen med jeres egne ord. Byt roller bagefter, og slut med at sige én ting, der virkede, og én ting, I ville prøve næste gang.</p></div>
      <div class="kvvalg">${n ? `<a class="btn acc" href="#samtale/${n.id}">Næste: ${esc(n.titel)}</a>` : ''}<button class="btn line" id="samR">Tag samtalen igen</button><a class="btn ghost" href="#samtale/reaktioner">Sådan kan folk reagere</a><a class="btn ghost" href="#samtale">Alle samtaler</a></div></div>`;
    app.querySelector('#samR').onclick = () => samtale(c, id); window.scrollTo(0, 0);
  }
  tur(); window.scrollTo(0, 0);
  function liste() {
    const f = L.filter(x => S.samt[x.id] !== undefined).length;
    app.innerHTML = `<div class="kick">For alle studier</div><h1>Øv en samtale</h1><p class="lead" style="margin-bottom:20px">Patienten siger noget, og du vælger dit svar. Så ser du, hvordan det bliver modtaget. Hver samtale tager ca. 3 minutter.</p>
      ${f ? `<p class="mut">${f} af ${L.length} samtaler øvet</p>` : ''}<div class="lomg">${L.map(x => `<a class="lom lomr${S.samt[x.id] !== undefined ? ' ok' : ''}" href="#samtale/${x.id}">${c.ansigt('samtale', x.id)}<b>${esc(x.titel)}</b><span>${esc(x.hvem)}</span></a>`).join('')}</div>
      <h2 class="lagh" style="margin-top:30px">Bliv bedre til mennesker</h2><div class="lomg"><a class="lom" href="#samtale/lyt"><b>Lyt bedre</b><span>Syv teknikker, du kan bruge i dag</span></a><a class="lom" href="#samtale/laes"><b>Læs personen</b><span>Se, gæt og spørg. Med en lille øvelse</span></a><a class="lom" href="#samtale/konflikt"><b>Løs en konflikt</b><span>Fire trin op og vejen ned igen</span></a><a class="lom" href="#samtale/reaktioner"><b>Sådan kan folk reagere</b><span>Vrede, tavshed, gråd eller jokes. Hvad kan ligge bag, og hvad hjælper?</span></a></div>
      <h2 class="lagh" style="margin-top:30px">Fem greb, der næsten altid virker</h2><ol class="kvliste samg"><li><b>Spørg åbent.</b> "Hvad er det værste ved det?" og ikke "Er du bange?"</li><li><b>Vent.</b> Tæl til tre, før du svarer.</li><li><b>Anerkend først.</b> "Det lyder hårdt", før du forklarer.</li><li><b>Bed om gensvar.</b> "Fortæl mig med dine egne ord, hvad du skal."</li><li><b>Aftal det næste.</b> Sig, hvad der sker nu, og hvornår du er tilbage.</li></ol>`;
  }
}
// Opslagssiderne: hver række kan foldes ud. felter = [[overskrift, indeks i rækken], ...]
const fold = (esc, R, under, felter) => `<div class="reak">${R.map(r => `<details class="card"><summary><b>${esc(r[0])}</b>${under === null ? '' : `<span>${esc(r[under])}</span>`}</summary><dl>${felter.map(([t, n]) => `<dt>${t}</dt><dd>${esc(r[n])}</dd>`).join('')}</dl></details>`).join('')}</div>`;
function side(c, titel, html) {
  const { app } = c; c.track('lektion_start', 'samtalehjaelp');
  app.innerHTML = `<div class="sam"><a class="lomb" href="#samtale">← Alle samtaler</a><h1>${titel}</h1>${html}<button class="kvmeld" id="samF">Er der en fejl på siden?</button></div>`;
  app.querySelector('#samF').onclick = () => c.meld(1, titel); window.scrollTo(0, 0);
}
const SIDER = {
  konflikt: c => {
    side(c, 'Løs en konflikt', `<p class="lead">En konflikt vokser trin for trin. Jo tidligere du gør noget, jo lettere er den at løse. Tryk på et trin.</p>
    <div class="samt" role="group" aria-label="Konflikttrappe">${c.D.trappe.map((r, n) => `<button data-n="${n}" aria-pressed="false" style="height:${76 + n * 34}px"><b>${n + 1}</b><span>${c.esc(r[0])}</span></button>`).join('')}</div><div id="samT" aria-live="polite"></div>
    <h2 class="lagh" style="margin-top:28px">Når det spidser til</h2>
    <ol class="kvliste samg"><li><b>Træk vejret.</b> Tal langsommere og lavere end den anden.</li><li><b>Giv plads.</b> Hold afstand, og stå, så I begge kan komme ud.</li><li><b>Lyt først.</b> "Jeg kan høre, at det her er vigtigt for dig."</li><li><b>Vær ærlig.</b> Sig, hvad du kan gøre, og hvad du ikke kan.</li><li><b>Giv et valg.</b> "Skal vi tage den nu eller om ti minutter?"</li></ol>
    <div class="card samo"><b>Det gør det værre</b><p>"Fald nu ned." At afbryde, at pege, at få det sidste ord eller at diskutere, hvem der har ret.</p></div>
    <div class="lomn fare"><b>Din sikkerhed kommer først</b><p>Bliver du bange eller truet, så gå. Du behøver ikke være sikker på, at det er alvorligt. Ring 112 ved akut fare.</p></div>
    <div class="lomn"><b>Bagefter</b><p>Fortæl det til din vejleder eller en kollega samme dag, og spørg, hvordan det skal skrives ned dér, hvor du er. Det er normalt at ryste, græde eller være træt. Du skal ikke gå alene hjem med det.</p></div>
    <p><a class="btn line" href="#samtale/truer">Øv dig: Han hæver stemmen</a> <a class="btn line" href="#samtale/uenige">Øv dig: Uenig med en kollega</a></p>`);
    const A = [...c.app.querySelectorAll('.samt button')], vis = n => { const r = c.D.trappe[n]; A.forEach((b, j) => b.setAttribute('aria-pressed', j === n)); c.app.querySelector('#samT').innerHTML = `<div class="card samo"><b>${c.esc(r[0])}</b><p>${c.esc(r[1])}</p><p class="samned">${n === 3 ? 'Gør det her:' : 'Et trin ned:'}</p><p>${c.esc(r[2])}</p></div>`; };
    A.forEach((b, n) => b.onclick = () => vis(n)); vis(0);
  },
  lyt: c => side(c, 'Lyt bedre', `<p class="lead">At lytte er noget, du gør. Vælg én teknik, og brug den i din næste samtale.</p>
    ${fold(c.esc, c.D.lyt, 1, [['Sådan gør du', 2], ['Det kan lyde sådan', 3]])}
    <div class="lomn"><b>Prøv det med en ven</b><p>Den ene fortæller i to minutter. Den anden må kun lytte, nikke og gentage nøgleord. Saml op til sidst, og spørg: "Forstod jeg dig rigtigt?" Byt så.</p></div>`),
  laes: c => {
    side(c, 'Læs personen', `<p class="lead">Ingen kan læse tanker. Et ansigt eller en arm over kors kan betyde mange ting. Derfor gør du tre ting:</p>
    <ol class="kvliste samg"><li><b>Se.</b> Hvad kan du se og høre? Hvad er anderledes end i går?</li><li><b>Gæt.</b> Find mindst to forklaringer.</li><li><b>Spørg.</b> Sig, hvad du så, og lad personen forklare.</li></ol>
    <h2 class="lagh" style="margin-top:28px">Set eller gættet?</h2><div id="samG"></div>
    <h2 class="lagh" style="margin-top:28px">Hvad kan det være?</h2><p class="mut">Find selv to bud, før du trykker.</p>
    ${fold(c.esc, c.D.laes, null, [['Det kan være', 1], ['Gør eller sig', 2]])}
    <div class="lomn"><b>Kend det normale</b><p>Det vigtigste tegn er ofte en forandring. Spørg dem, der kender personen: "Hvordan plejer hun at være?"</p></div>`);
    const G = c.app.querySelector('#samG'), L = c.shuf(c.D.set); let n = 0, ok = 0;
    (function vis() {
      if (n >= L.length) { G.innerHTML = `<div class="card"><b>${ok} af ${L.length} rigtige</b><p class="mut">Skriv altid ned, hvad du så og hørte. Skriv dit gæt som et gæt.</p><button class="btn line" id="samR">Prøv igen</button></div>`; G.querySelector('#samR').onclick = () => { n = ok = 0; vis(); }; return; }
      const q = L[n];
      G.innerHTML = `<div class="card samg2"><p class="mut">${n + 1} af ${L.length}</p><p class="samu">${c.esc(q.t)}</p><div class="kvbund"><button class="btn line" data-s="1">Set eller hørt</button><button class="btn line" data-s="0">Gættet</button></div></div>`;
      G.querySelector('.kvbund').onclick = e => {
        const b = e.target.closest('[data-s]'); if (!b) return; const r = +b.dataset.s === q.s; if (r) ok++;
        G.querySelector('.kvbund').outerHTML = `<div class="samx p${r ? 2 : 0}" role="status"><b>${r ? 'Rigtigt.' : 'Ikke helt.'}</b> <span>${c.esc(q.h)}</span></div><div class="kvbund"><button class="btn acc" id="samN">Videre</button></div>`;
        const v = G.querySelector('#samN'); v.onclick = () => { n++; vis(); }; v.focus({ preventScroll: true });
      };
    })();
  },
  reaktioner: c => side(c, 'Sådan kan folk reagere', `<p class="lead">Den samme besked kan få én til at græde og en anden til at lave en joke. Ingen reaktion er forkert. Gæt først, hvad der kan ligge bag, og tryk så.</p>
    ${fold(c.esc, c.D.reak, 1, [['Det kan ligge bag', 2], ['Det kan hjælpe', 3]])}
    <div class="lomn"><b>Husk</b><p>Det er bud og ikke diagnoser. To personer kan reagere ens af helt forskellige grunde, så spørg: "Hvordan har du det med det?"</p></div>
    <div class="lomn fare"><b>Hent hjælp med det samme</b><p>Hvis nogen taler om ikke at ville leve, så tag det alvorligt, bliv hos personen, og tilkald en kollega. Ring 112 ved akut fare. Det gælder også, hvis nogen truer dig eller andre.</p></div>`)
};
