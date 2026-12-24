// Origo · Eksamen af mine filer: træk et emne fra dine egne slides, forbered dig, svar højt på tid, kryds stikord af og gem det, du glemte, som kort.
// Alt sker i browseren. Intet sendes til en server. Emnerne er dine egne slides, så Origo ændrer ikke på indholdet.
const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const FORB = 120, SVAR = 180; // to minutter til at forberede sig, tre til at svare
const SPRING = /^(indhold|indholdsfortegnelse|dagsorden|agenda|oversigt|velkommen|tak|tak for ordet|spørgsmål\??|litteratur|referencer|kilder|program|pause|kaffepause|frokost|frokostpause|opsamling|læringsmål|forside)\b/i;
let ur = 0;

// Emner: slides med en overskrift og mindst to linjer (eller linjer plus underviserens noter).
export const emner = f => f.slides.filter(s => s.t && s.t.trim().length >= 3 && !SPRING.test(s.t.trim()) && ((s.l || []).length >= 2 || ((s.l || []).length >= 1 && s.n))).map(s => {
  const stik = (s.l || []).map(x => x.replace(/ \| /g, ' – ').trim()).filter(Boolean).slice(0, 8);
  const noter = String(s.n || '').split(/\n|(?<=[.!?])\s+/).map(x => x.trim()).filter(x => x.length > 12).slice(0, 4);
  return { nr: s.nr, t: s.t.trim().replace(/[.:]+$/, ''), stik, noter };
});

// Hvilket emne er næste? Dem, du aldrig har prøvet, kommer først, derefter dem med lavest score.
export const naeste = (E, score, taget = []) => {
  const frie = E.filter(x => !taget.includes(x.nr)), pool = frie.length ? frie : E;
  const ny = pool.filter(x => score[x.nr] === undefined);
  if (ny.length) return ny[Math.floor(Math.random() * ny.length)];
  return [...pool].sort((a, b) => score[a.nr] - score[b.nr])[0];
};

export async function egenEksamen(c, id) {
  const { app, S, esc, save, touch, track, filTekst } = c;
  clearInterval(ur);
  const f = id ? await filTekst(id) : null;
  if (!f) { app.innerHTML = `<div class="sam prv"><div class="kvtop"><a class="kvx" href="#filer" aria-label="Luk">✕</a></div><h1>Vælg en fil først</h1><p class="mut">Gå til dine filer, åbn en forelæsning, og tryk på Øv til eksamen.</p><div class="kvbund"><a class="btn acc" href="#filer">Se dine filer</a></div></div>`; return; }
  const E = emner(f), ord = f.typ === 'pdf' ? 'side' : f.typ === 'docx' ? 'afsnit' : 'slide';
  if (!E.length) { app.innerHTML = `<div class="sam prv"><div class="kvtop"><a class="kvx" href="#filer/${esc(id)}" aria-label="Luk">✕</a></div><h1>Ingen emner at øve</h1><p class="mut">Der er ingen ${ord}s i «${esc(f.navn)}» med både overskrift og mindst to linjer tekst. Lav kort af filen eller prøv en anden fil.</p><div class="kvbund"><a class="btn acc" href="#filer">Se dine filer</a></div></div>`; return; }
  const score = ((S.egenE ||= {})[id] ||= {}), taget = [];
  const ramme = (trin, html) => { clearInterval(ur); app.innerHTML = `<div class="sam prv"><div class="kvtop"><a class="kvx" href="#filer" aria-label="Luk øvelsen">✕</a><div class="bar" style="flex:1" aria-hidden="true"><i style="width:${trin * 25}%"></i></div><span class="mut small">Trin ${trin} af 4</span></div>${html}</div>`; window.scrollTo(0, 0); };
  const tid = '<div class="prvt"><span id="prvT" role="timer"></span><div class="bar"><i id="prvB"></i></div></div>';
  // Uret regner fra et sluttidspunkt, så det går videre, selv om fanen har været i baggrunden.
  function nedtael(sek, slut) {
    const til = Date.now() + sek * 1000, e = app.querySelector('#prvT'), b = app.querySelector('#prvB');
    const vis = () => { const r = Math.max(0, Math.round((til - Date.now()) / 1000)); if (!e.isConnected) return clearInterval(ur); e.textContent = mmss(r); b.style.width = r / sek * 100 + '%'; if (!r) { clearInterval(ur); slut(); } };
    vis(); ur = setInterval(vis, 250);
  }
  function emne(valgt) {
    const x = valgt || naeste(E, score, taget); if (!valgt) { taget.push(x.nr); if (taget.length >= E.length) taget.length = 0; }
    const opg = `<div class="card samo"><b>${esc(x.t)}</b><p class="prvo">Forklar emnet, som om du står til mundtlig eksamen. Det kommer fra ${ord} ${x.nr} i «${esc(f.navn)}».</p></div>`;
    const maal = new Set(), alle = x.stik.map((_, j) => 'a' + j).concat(x.noter.map((_, j) => 'n' + j));
    track('lektion_start', 'egeneksamen');
    function et() {
      ramme(1, `<h1>Forbered dig</h1>${opg}${tid}<p class="mut">Skriv kun stikord. Tre overskrifter er nok.</p><div class="kvbund"><button class="btn acc" id="prvN">Jeg er klar</button></div>`);
      app.querySelector('#prvN').onclick = to; nedtael(FORB, () => { app.querySelector('#prvT').textContent = 'Tiden er gået'; });
    }
    function to() {
      ramme(2, `<h1>Svar højt</h1>${opg}${tid}<p class="mut">Rejs dig op, og sig det højt. Du kan optage dig selv med telefonens egen optager.</p><div class="kvbund"><button class="btn acc" id="prvN">Jeg er færdig</button></div>`);
      app.querySelector('#prvN').onclick = tre; nedtael(SVAR, () => { app.querySelector('#prvT').textContent = 'Tiden er gået'; });
    }
    function tre() {
      ramme(3, `<h1>Hvad fik du sagt?</h1><p class="lead">Kryds kun det af, du sagde højt. Det er stikordene fra dine egne slides.</p>
        <fieldset class="prvg"><legend>${esc(x.t)}</legend>${x.stik.map((t, j) => `<label><input type="checkbox" data-m="a${j}"><span>${esc(t)}</span></label>`).join('')}</fieldset>
        ${x.noter.length ? `<fieldset class="prvg"><legend>Fra underviserens noter</legend>${x.noter.map((t, j) => `<label><input type="checkbox" data-m="n${j}"><span>${esc(t)}</span></label>`).join('')}</fieldset>` : ''}
        <div class="kvbund"><button class="btn acc" id="prvN">Se resultatet</button></div>`);
      app.querySelectorAll('[data-m]').forEach(i => i.onchange = () => { i.checked ? maal.add(i.dataset.m) : maal.delete(i.dataset.m); });
      app.querySelector('#prvN').onclick = slut;
    }
    function slut() {
      clearInterval(ur);
      const p = Math.round(maal.size / alle.length * 100), foer = score[x.nr];
      score[x.nr] = p; touch(foer === undefined ? 20 : 8); save(); track('lektion_faerdig', 'egeneksamen');
      const glemt = x.stik.filter((_, j) => !maal.has('a' + j)).concat(x.noter.filter((_, j) => !maal.has('n' + j)));
      const svagt = E.filter(y => score[y.nr] !== undefined && score[y.nr] < 60).length;
      ramme(4, `<div class="samslut" style="padding-top:8px"><div class="kick">${esc(x.t)}</div><div class="kvtal">${maal.size}/${alle.length}</div><h1>${p >= 75 ? 'Stærkt svar' : p >= 45 ? 'Godt grundlag' : 'En god første gang'}</h1>
        <p class="mut">Det er din egen vurdering og ikke en karakter. ${foer !== undefined ? `Sidste gang: ${foer} %.` : 'Prøv emnet igen om et par dage.'} ${svagt ? `Du har ${svagt} ${svagt === 1 ? 'emne' : 'emner'} i filen under 60 %.` : ''}</p>
        ${glemt.length ? `<h2>Få det her med næste gang</h2><div class="card samo"><ul class="prvm">${glemt.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>` : ''}
        <div class="kvvalg">${glemt.length ? '<button class="btn acc" id="prvK">Gem det, jeg glemte, som kort</button>' : ''}<button class="btn ${glemt.length ? 'line' : 'acc'}" id="prvNy">Næste emne</button><button class="btn line" id="prvR">Prøv emnet igen</button><a class="btn ghost" href="#filer/${esc(id)}">Tilbage til filen</a></div><p class="accm" id="prvM" role="status"></p></div>`);
      const K = app.querySelector('#prvK');
      if (K) K.onclick = () => {
        const q = `${x.t}: hvad skal jeg huske?`;
        if (S.mine.some(m => m.q === q)) { app.querySelector('#prvM').textContent = 'Kortet findes allerede under Egne kort.'; return; }
        if (S.mine.length >= 2000) { app.querySelector('#prvM').textContent = 'Du har nået grænsen på 2000 egne kort.'; return; }
        S.mine.push({ id: 'e:' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), q, a: glemt.slice(0, 8).join('\n').slice(0, 490), x: `${f.navn}, ${ord} ${x.nr}`, e: f.navn.slice(0, 60), src: { f: id, s: x.nr } });
        save(); K.disabled = true; app.querySelector('#prvM').textContent = 'Kortet er gemt under Egne kort og kommer med i din repetition.';
      };
      app.querySelector('#prvNy').onclick = () => emne(); app.querySelector('#prvR').onclick = () => emne(x);
      window.scrollTo(0, 0);
    }
    et();
  }
  emne();
}
