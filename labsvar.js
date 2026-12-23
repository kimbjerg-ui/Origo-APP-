// Origo · Find fejlen i prøvesvaret: se på prøven, tjek to ting, find årsagen, og vælg, hvad der skal ske. Data: data/labsvar.js.
export const labNaeste = (L, S) => L.find(x => S.lab[x.id] === undefined) || [...L].sort((a, b) => S.lab[a.id] - S.lab[b.id])[0];
export function labsvar(c, id) {
  const { app, L, M, A, S, esc, shuf, en } = c, x = L.find(y => y.id === id), T = (da, e) => en ? e : da, RUNDE = 8;
  const DOM = [T('Ikke en god idé.', 'Not a good idea.'), T('Kan bruges.', 'Can be used.'), T('Godt valg.', 'Good choice.')];
  const GLAS = { klar: T('Klart, gult plasma', 'Clear, yellow plasma'), roed: T('Rødt plasma', 'Red plasma'), maelk: T('Mælkehvidt plasma', 'Milky white plasma'), koagel: T('Blod med en mørk klump i bunden', 'Blood with a dark clot at the bottom') };
  // Prøveglasset. Centrifugeret: plasma øverst og blodlegemer nederst. EDTA-glas: blandet blod.
  const glas = g => {
    const P = { klar: ['#F2D777', '#E3BF4E'], roed: ['#D9654A', '#BF4A35'], maelk: ['#F7F1E4', '#E4DAC4'], koagel: ['#A6323A', '#8E2831'] }[g], k = g === 'koagel', laag = k ? ['#8A6BB8', '#6F529B'] : ['#7DA35A', '#5F8440'];
    return `<svg class="lbg" viewBox="0 0 110 236" role="img" aria-label="${GLAS[g]}"><path d="M28 44H82V196a27 27 0 0 1-54 0Z" fill="#F4F0E6"/>${k ? `<path d="M31 78q12-5 24 0t24 0V196a24 24 0 0 1-48 0Z" fill="${P[0]}"/><path d="M40 196q-3-15 9-17q8-8 16 0q10 3 6 16q-2 13-15 13q-14 1-16-12Z" fill="#4E1218"/><path d="M47 190q4-6 10-5" stroke="#7A2A32" stroke-width="2.5" fill="none" stroke-linecap="round"/>` : `<path d="M31 72q12-5 24 0t24 0V142H31Z" fill="${P[0]}"/><path d="M66 74q7 1 13-2V142H66Z" fill="${P[1]}" opacity=".55"/><path d="M31 140q24-6 48 0V152q-24-6-48 0Z" fill="#DDE3DF"/><path d="M31 151q24-6 48 0V196a24 24 0 0 1-48 0Z" fill="#9A2F35"/>`}<path d="M37 84V186" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".38"/><path d="M28 44H82V196a27 27 0 0 1-54 0Z" fill="none" stroke="#3A3734" stroke-width="3" stroke-linejoin="round"/><rect x="21" y="12" width="68" height="36" rx="9" fill="${laag[0]}"/><path d="M34 19V41M46 19V41M58 19V41M70 19V41" stroke="${laag[1]}" stroke-width="4" stroke-linecap="round"/></svg>`;
  };
  const ord = n => n >= 2.5 ? T('Meget højt', 'Very high') : n > 1 ? T('Højt', 'High') : n <= -2.5 ? T('Meget lavt', 'Very low') : n < -1 ? T('Lavt', 'Low') : T('Normalt', 'Normal');
  // Ét svar som en prik på en linje. Det lyse felt er det normale, den åbne ring er sidste svar.
  const raekke = r => { const X = n => 100 + n * 29, ud = Math.abs(r.nu) > 1; return `<li><b>${esc(r.n)}</b><svg viewBox="0 0 200 26" aria-hidden="true"><path d="M10 13H190" stroke="var(--line)" stroke-width="4" stroke-linecap="round"/><rect x="67" y="4" width="66" height="18" rx="9" fill="color-mix(in srgb,var(--acc) 26%,var(--s1))"/>${r.foer !== undefined ? `<circle cx="${X(r.foer)}" cy="13" r="6.5" fill="none" stroke="var(--mut)" stroke-width="2.5"/>` : ''}<circle cx="${X(r.nu)}" cy="13" r="8" fill="${ud ? 'var(--warn)' : 'var(--acc)'}"/></svg><span${ud ? ' class="ud"' : ''}>${ord(r.nu)}${r.foer !== undefined && Math.abs(r.foer) > 1 !== ud ? `<i class="vh">. ${T('Sidst', 'Last time')}: ${ord(r.foer)}</i>` : ''}</span></li>`; };
  const panel = (g, R, foer = true) => `<div class="lbp"><figure>${glas(g)}<figcaption>${g === 'koagel' ? T('EDTA-glas', 'EDTA tube') : T('Efter centrifugering', 'After centrifugation')}</figcaption></figure><div><ul>${R.map(raekke).join('')}</ul><p class="lbf"><span><i class="n"></i>${T('normalt', 'normal')}</span><span><i class="d"></i>${T('nu', 'now')}</span>${foer ? `<span><i class="r"></i>${T('sidst', 'last time')}</span>` : ''}</p></div></div>`;
  const knap = t => `<div class="kvbund"><button class="btn acc" id="lbN">${t}</button></div>`, videre = f => { app.querySelector('#lbN').onclick = f; };
  const ramme = (trin, af, html) => { app.innerHTML = `<div class="sam prv und" data-no-t><div class="kvtop"><a class="kvx" href="#labsvar" aria-label="${T('Luk øvelsen', 'Close the exercise')}">✕</a><div class="bar" style="flex:1" aria-hidden="true"><i style="width:${trin / af * 100}%"></i></div><span class="mut small">${af === 4 ? T('Trin', 'Step') + ' ' : ''}${trin} ${T('af', 'of')} ${af}</span></div>${html}</div>`; window.scrollTo(0, 0); };
  if (id === 'moenstre') return moenstre();
  if (!x) return liste();
  c.track('lektion_start', 'labsvar');
  const navn = x.navn.split(',')[0], valgt = { tjek: [], aarsag: null, gor: null };
  const igen = aaben => `<details class="mdhj"${aaben ? ' open' : ''}><summary>${T('Prøven og svarene', 'The sample and the results')}</summary>${panel(x.glas, x.svar)}</details>`;
  (function start() {
    ramme(1, 4, `<h1>${esc(x.titel)}</h1><div class="samp">${c.ansigt(x.id)}<p class="samh"><b>${esc(x.navn)}</b><br>${esc(x.sag)}</p></div>${panel(x.glas, x.svar)}<p>${T('Kan du stole på svaret? Se på prøven og tallene, før du går videre.', 'Can you trust the result? Look at the sample and the numbers before you go on.')}</p>${knap(T('Undersøg det', 'Look into it'))}<button class="kvmeld" id="lbF">${T('Er der en fejl i casen?', 'Is there a mistake in the case?')}</button>`);
    videre(tjek); app.querySelector('#lbF').onclick = () => c.meld(1, x.titel);
  })();
  function tjek() {
    ramme(2, 4, `<div class="kick">${esc(navn)}</div><h1>${T('Hvad vil du tjekke først?', 'What will you check first?')}</h1><p class="mut">${T('Vælg to.', 'Choose two.')}</p>${igen(false)}<div class="unv" role="group">${shuf(x.tjek.map((a, j) => ({ a, j }))).map(({ a, j }) => `<button data-j="${j}" aria-pressed="false">${esc(a.t)}</button>`).join('')}</div><div class="kvbund"><button class="btn acc" id="lbN" disabled>${T('Vælg to', 'Choose two')}</button></div>`);
    const N = app.querySelector('#lbN'), V = valgt.tjek = [];
    app.querySelector('.unv').onclick = e => {
      const b = e.target.closest('[data-j]'); if (!b) return; const j = +b.dataset.j, i = V.indexOf(j);
      if (i >= 0) V.splice(i, 1); else if (V.length < 2) V.push(j); else return;
      b.setAttribute('aria-pressed', i < 0); N.disabled = V.length !== 2; N.textContent = V.length === 2 ? T('Tjek', 'Check') : T(`Vælg ${2 - V.length} mere`, `Choose ${2 - V.length} more`);
    };
    N.onclick = () => {
      const kort = a => `<div class="unf p${a.p}"><b>${esc(a.t)}</b><p class="uns">${esc(a.s)}</p><p><b class="und1">${DOM[a.p]}</b> ${esc(a.h)}</p></div>`, gik = x.tjek.filter((a, j) => !V.includes(j) && a.p === 2);
      ramme(2, 4, `<div class="kick">${esc(navn)}</div><h1>${T('Det finder du', 'What you find')}</h1>${V.map(j => kort(x.tjek[j])).join('')}${gik.length ? `<h2 class="lagh">${T('Det ville også have hjulpet', 'This would also have helped')}</h2>${gik.map(kort).join('')}` : ''}${knap(T('Videre', 'Continue'))}`);
      videre(() => et(3, T('Hvad er der sket?', 'What has happened?'), x.aarsag, 'aarsag', () => et(4, T('Hvad gør du nu?', 'What do you do now?'), x.gor, 'gor', slut)));
    };
  }
  function et(trin, h, V, felt, frem) {
    ramme(trin, 4, `<div class="kick">${esc(navn)}</div><h1>${h}</h1>${felt === 'aarsag' ? igen(true) : `<p class="lead">${esc(x.aarsag[0].t)}.</p>`}<div class="opts" style="grid-template-columns:1fr" role="group">${shuf(V.map((a, j) => ({ a, j }))).map(({ a, j }) => `<button class="opt" data-j="${j}">${esc(a.t)}</button>`).join('')}</div><div id="lbS" style="margin-top:12px" aria-live="polite"></div>`);
    const O = app.querySelector('.opts');
    O.onclick = e => {
      const b = e.target.closest('[data-j]'); if (!b || valgt[felt]) return; const a = valgt[felt] = V[+b.dataset.j], bedst = V.find(y => y.p === 2), ja = a.p === 2;
      O.querySelectorAll('.opt').forEach(o => { o.disabled = true; if (o === b) o.classList.add('valgt'); });
      app.querySelector('#lbS').innerHTML = `<div class="samx p${a.p}"><b>${felt === 'aarsag' ? ja ? T('Rigtigt.', 'Correct.') : T('Det passer ikke her.', 'That does not fit here.') : DOM[a.p]}</b> <span>${esc(a.h)}</span></div>${ja ? '' : `<p class="mut" style="margin-top:10px"><b>${felt === 'aarsag' ? T('Det er sket', 'What happened') : T('Bedre valg', 'Better choice')}:</b> ${esc(bedst.t)}. ${esc(bedst.h)}</p>`}${knap(T('Videre', 'Continue'))}`;
      videre(frem); const n = app.querySelector('#lbN'); n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'nearest' });
    };
  }
  function slut() {
    const pt = valgt.tjek.reduce((s, j) => s + x.tjek[j].p, 0) + valgt.aarsag.p + valgt.gor.p, p = Math.round(pt / 8 * 100), foer = S.lab[x.id];
    S.lab[x.id] = Math.max(foer ?? 0, p); c.touch(foer === undefined ? 30 : 10); c.save(); c.track('lektion_faerdig', 'labsvar'); const n = labNaeste(L.filter(y => y.id !== x.id), S);
    app.innerHTML = `<div class="samslut" data-no-t><div class="kick">${esc(x.titel)}</div><div class="kvtal">${pt}/8</div><h1>${p >= 85 ? T('Skarpt set', 'Sharp eye') : p >= 55 ? T('Du er godt på vej', 'You are well on your way') : T('Prøv den igen', 'Try it again')}</h1><div class="lomn"><b>${T('Husk', 'Remember')}</b><p>${esc(x.husk)}</p></div>
      <div class="kvvalg">${n ? `<a class="btn acc" href="#labsvar/${n.id}">${T('Næste prøve', 'Next sample')}: ${esc(n.navn)}</a>` : ''}<button class="btn line" id="lbI">${T('Prøv igen', 'Try again')}</button>${x.les.map(c.laes).join('')}<a class="btn ghost" href="#labsvar">${T('Alle prøver', 'All samples')}</a></div><p class="note" style="margin-top:20px">${T('Personer og svar er opdigtede. På et laboratorium gælder altid stedets egne instrukser.', 'People and results are made up. In a laboratory, the local instructions always apply.')}</p></div>`;
    app.querySelector('#lbI').onclick = () => labsvar(c, id); window.scrollTo(0, 0);
  }
  // Kend mønsteret: otte hurtige, ét valg hver.
  function moenstre() {
    c.track('lektion_start', 'labsvar'); const R = shuf(M).slice(0, RUNDE); let i = 0, ok = 0;
    (function naeste() {
      if (i >= R.length) {
        S.labm = Math.max(+S.labm || 0, ok); c.touch(15); c.save(); c.track('lektion_faerdig', 'labsvar');
        app.innerHTML = `<div class="samslut" data-no-t><div class="kick">${T('Kend mønsteret', 'Know the pattern')}</div><div class="kvtal">${ok}/${R.length}</div><h1>${ok >= 7 ? T('Mønstrene sidder', 'You know the patterns') : ok >= 4 ? T('Du er godt på vej', 'You are well on your way') : T('Godt, du øvede dig', 'Good that you practised')}</h1><div class="kvvalg"><button class="btn acc" id="lbI">${T('Otte nye', 'Eight new ones')}</button><a class="btn line" href="#labsvar">${T('Tilbage til prøverne', 'Back to the samples')}</a></div></div>`; app.querySelector('#lbI').onclick = moenstre; window.scrollTo(0, 0); return;
      }
      const m = R[i], V = shuf([m.k, ...shuf(Object.keys(A).filter(k => k !== m.k)).slice(0, 3)]);
      ramme(i + 1, R.length, `<h1>${T('Hvad er der sket?', 'What has happened?')}</h1><p class="lead">${esc(m.spor)}</p>${panel(m.glas, m.svar, false)}<div class="opts" style="grid-template-columns:1fr" role="group">${V.map(k => `<button class="opt" data-k="${k}">${esc(A[k].t)}</button>`).join('')}</div><div id="lbS" style="margin-top:12px" aria-live="polite"></div>`);
      const O = app.querySelector('.opts'); let faerdig = false;
      O.onclick = e => {
        const b = e.target.closest('[data-k]'); if (!b || faerdig) return; faerdig = true; const ja = b.dataset.k === m.k; if (ja) ok++; c.touch(ja ? 5 : 0); c.track(ja ? 'quiz_ok' : 'quiz_fejl', 'labsvar');
        O.querySelectorAll('.opt').forEach(o => { o.disabled = true; if (o === b) o.classList.add('valgt'); });
        app.querySelector('#lbS').innerHTML = `<div class="samx p${ja ? 2 : 0}"><b>${ja ? T('Rigtigt.', 'Correct.') : esc(A[m.k].t) + '.'}</b> <span>${esc(A[m.k].f)}</span></div>${knap(i + 1 < R.length ? T('Næste', 'Next') : T('Se resultatet', 'See the result'))}`;
        videre(() => { i++; naeste(); }); const n = app.querySelector('#lbN'); n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'nearest' });
      };
    })();
  }
  function liste() {
    const nx = labNaeste(L, S);
    app.innerHTML = `<div data-no-t><div class="kick">${T('Bioanalytik', 'Biomedical laboratory science')}</div><h1>${T('Find fejlen i prøvesvaret', 'Find the error in the result')}</h1><p class="lead" style="margin-bottom:18px">${T('Er det prøven, apparatet eller patienten? Se på glasset, tjek det vigtigste, og vælg, hvad der skal ske.', 'Is it the sample, the analyser or the patient? Look at the tube, check what matters and choose what should happen.')}</p>
      <a class="btn acc" href="#labsvar/${nx.id}">${T('Se en prøve', 'See a sample')}</a>
      <a class="card mdpas" style="margin-top:22px" href="#labsvar/moenstre"><span><b>${T('Kend mønsteret', 'Know the pattern')}</b><span>${T('Otte hurtige. Hvad er der sket med prøven?', 'Eight quick ones. What happened to the sample?')}</span></span><i aria-hidden="true">${S.labm ? `${S.labm}/${RUNDE}` : '›'}</i></a>
      <h2 class="lagh" style="margin-top:28px">${T('Prøver', 'Samples')}</h2>
      <div class="lomg">${L.map(y => `<a class="lom lomr${S.lab[y.id] !== undefined ? ' ok' : ''}" href="#labsvar/${y.id}">${c.ansigt(y.id)}<b>${esc(y.titel)}</b><span>${esc(y.navn)}${S.lab[y.id] !== undefined ? ` · ${S.lab[y.id]} %` : ''}</span></a>`).join('')}</div>
      <details class="mdhj" style="margin-top:22px"><summary>${T('Mønstre, du skal kende', 'Patterns you should know')}</summary><dl class="lbm">${Object.values(A).map(a => `<div><dt>${esc(a.t)}</dt><dd>${esc(a.f)}</dd></div>`).join('')}</dl></details>
      <p class="note" style="margin-top:20px">${T('Personer og svar er opdigtede og er ikke fagligt godkendt endnu. På et laboratorium gælder altid stedets egne instrukser.', 'People and results are made up and have not been professionally approved yet. In a laboratory, the local instructions always apply.')}</p></div>`;
  }
}
