// Origo · Noget er anderledes: se hjemmet, som det plejer at være, og som det er i dag. Find tegnene, vælg, hvor meget det haster, og giv beskeden videre. Data: data/anderledes.js og data/anderledesscener.js.
export const andNaeste = (L, S) => L.find(x => S.andet[x.id] === undefined) || [...L].sort((a, b) => S.andet[a.id] - S.andet[b.id])[0];
export function anderledes(c, id) {
  const { app, L, S, esc, shuf, en } = c, x = L.find(y => y.id === id), T = (da, e) => en ? e : da, TRYK = 5;
  const lag = (k, i) => { const s = window.OB.ANDSCENE[k]; return `<svg viewBox="0 0 720 680" aria-hidden="true">${s.b}${Object.entries(s.t).map(([n, v]) => `<g data-l="${n}">${v[i]}</g>`).join('')}</svg>`; };
  if (!x) return liste();
  c.track('lektion_start', 'anderledes');
  const HAST = [['nu', T('Ring efter hjælp nu', 'Call for help now'), T('112 eller den, I ringer til, når det er akut', '112, or whoever you call in an emergency')], ['idag', T('Giv sygeplejersken besked i dag', 'Tell the nurse today'), T('Bliv, eller kom igen, til der er en plan', 'Stay, or come back, until there is a plan')], ['foelg', T('Skriv det ned, og følg med', 'Write it down and keep an eye on it'), T('Den næste skal kunne se, hvad du så', 'The next person must be able to see what you saw')]];
  const V = x.ting.filter(t => t.vigtig), set = new Set(); let hast = -1, bp = 0;
  const top = (n) => `<div class="kvtop"><a class="kvx" href="#anderledes" aria-label="${T('Luk øvelsen', 'Close the exercise')}">✕</a><div class="bar" style="flex:1" aria-hidden="true"><i style="width:${n / 4 * 100}%"></i></div><span class="mut small">${T('Trin', 'Step')} ${n} ${T('af', 'of')} 4</span></div>`;
  const ramme = (n, h) => { app.innerHTML = `<div class="sam prv und" data-no-t>${top(n)}${h}</div>`; window.scrollTo(0, 0); app.querySelector('h1')?.focus({ preventScroll: true }); };
  (function plejer() {
    ramme(1, `<h1 tabindex="-1">${esc(x.titel)}</h1><div class="samp">${c.ansigt(x.id)}<p class="samh"><b>${esc(x.navn)}</b><br>${esc(x.plejer)}</p></div><p class="anm"><span>${esc(x.foer)}</span>${T('Læg mærke til, hvordan her plejer at se ud.', 'Notice how it usually looks here.')}</p><div class="hjr">${lag(x.id, 0)}</div><div class="kvbund"><button class="btn acc" id="anN">${T('Kom ind i dag', 'Come in today')}</button></div><button class="kvmeld" id="anF">${T('Er der en fejl i casen?', 'Is there a mistake in the case?')}</button>`);
    app.querySelector('#anN').onclick = idag; app.querySelector('#anF').onclick = () => c.meld(1, x.titel);
  })();
  function idag() {
    ramme(2, `<h1 tabindex="-1" class="hjh">${T('Hvad er anderledes?', 'What is different?')}</h1><div class="samc"><div class="bob de">${esc(x.siger)}</div></div><div class="ant" role="group" aria-label="${T('Sammenlign', 'Compare')}"><button data-v="0" aria-pressed="false">${esc(x.foer)}</button><button data-v="1" aria-pressed="true">${T('I dag', 'Today')}</button></div><div class="hjr" id="anR"><div id="anB">${lag(x.id, 1)}</div>${x.ting.map(t => { const [a, b, w, h] = t.f; return `<button class="hjs" data-t="${t.id}" style="left:${a / 7.2}%;top:${b / 6.8}%;width:${w / 7.2}%;height:${h / 6.8}%" aria-label="${esc(t.n)}"><i aria-hidden="true">?</i></button>`; }).join('')}</div><div id="anK" aria-live="polite"><p class="mut">${T(`Tryk på det, du vil undersøge. Du kan nå ${TRYK} ting.`, `Tap what you want to check. You have time for ${TRYK} things.`)}</p></div>`);
    const R = app.querySelector('#anR'), B = app.querySelector('#anB'), K = app.querySelector('#anK'), faerdig = () => set.size >= TRYK || V.every(t => set.has(t.id));
    const vis = i => { B.innerHTML = lag(x.id, i); R.classList.toggle('foer', !i); app.querySelectorAll('.ant button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.v === i)); };
    app.querySelector('.ant').onclick = e => { const b = e.target.closest('[data-v]'); if (b) vis(+b.dataset.v); };
    R.onclick = e => {
      const b = e.target.closest('[data-t]'); if (!b || b.disabled || faerdig()) return; const t = x.ting.find(y => y.id === b.dataset.t); set.add(t.id); vis(1); b.disabled = true; b.classList.add(t.vigtig ? 'ok' : 'nej'); b.querySelector('i').textContent = t.vigtig ? '!' : '·'; c.touch(t.vigtig ? 3 : 0);
      const slutnu = faerdig(); if (slutnu) app.querySelectorAll('.hjs').forEach(y => { y.disabled = true; });
      K.innerHTML = `<div class="samx p${t.vigtig ? 2 : 1}"><b>${esc(t.n)}.</b> <span>${esc(t.h)}</span></div>${slutnu ? `<div class="kvbund"><button class="btn acc" id="anN">${T('Hvad gør du nu?', 'What do you do now?')}</button></div>` : `<p class="mut" style="margin-top:12px">${T(`Du kan nå ${TRYK - set.size} mere.`, `You have time for ${TRYK - set.size} more.`)}</p>`}`;
      if (slutnu) { const n = K.querySelector('#anN'); n.onclick = haster; n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'nearest' }); } else K.scrollIntoView({ block: 'nearest' });
    };
  }
  function haster() {
    ramme(3, `<h1 tabindex="-1">${T('Hvor meget haster det?', 'How urgent is it?')}</h1><ul class="anl">${V.map(t => `<li><b>${esc(t.n)}:</b> ${esc(t.h)}</li>`).join('')}</ul><div class="opts anh" style="grid-template-columns:1fr" role="group">${HAST.map(([k, t, u], i) => `<button class="opt ${k}" data-i="${i}"><b>${t}</b><span>${u}</span></button>`).join('')}</div><div id="anS" aria-live="polite"></div>`);
    app.querySelector('.anh').onclick = e => {
      const b = e.target.closest('[data-i]'); if (!b || hast >= 0) return; hast = +b.dataset.i; const r = hast === x.haster; c.touch(r ? 6 : 0);
      app.querySelectorAll('.anh .opt').forEach((y, i) => { y.disabled = true; if (y === b) y.classList.add('valgt'); if (i === x.haster) y.classList.add('ret'); });
      app.querySelector('#anS').innerHTML = `<div class="samx p${r ? 2 : 0}"><b>${r ? T('Rigtigt vurderet.', 'Well judged.') : T('Ikke denne gang.', 'Not this time.')}</b> <span>${esc(x.hv[hast])}</span></div>${r ? '' : `<p class="mut" style="margin-top:10px"><b>${HAST[x.haster][1]}.</b> ${esc(x.hv[x.haster])}</p>`}<div class="kvbund"><button class="btn acc" id="anN">${T('Videre', 'Continue')}</button></div>`;
      const n = app.querySelector('#anN'); n.onclick = besked; n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'nearest' });
    };
  }
  function besked() {
    const A = shuf([...x.besked]);
    ramme(4, `<h1 tabindex="-1">${x.haster === 2 ? T('Hvad skriver du?', 'What do you write?') : T('Hvad siger du i telefonen?', 'What do you say on the phone?')}</h1><div class="opts" style="grid-template-columns:1fr" role="group">${A.map((o, i) => `<button class="opt" data-i="${i}">${esc(o.t)}</button>`).join('')}</div><div id="anS" aria-live="polite"></div>`);
    let valgt = false; app.querySelector('.opts').onclick = e => {
      const b = e.target.closest('[data-i]'); if (!b || valgt) return; valgt = true; const o = A[+b.dataset.i], bedst = A.find(y => y.p === 2); bp = o.p; c.touch(o.p * 3); app.querySelectorAll('.opt').forEach(y => { y.disabled = true; if (y === b) y.classList.add('valgt'); });
      app.querySelector('#anS').innerHTML = `<div class="samx p${o.p}"><b>${[T('Det hjælper ikke den næste.', 'That does not help the next person.'), T('Næsten.', 'Almost.'), T('Klar besked.', 'Clear message.')][o.p]}</b> <span>${esc(o.h)}</span></div>${o.p === 2 ? '' : `<p class="mut" style="margin-top:10px"><b>${T('Bedre sådan', 'Better like this')}:</b> ${esc(bedst.t)}</p>`}<div class="kvbund"><button class="btn acc" id="anN">${T('Se, hvordan det gik', 'See how it went')}</button></div>`;
      const n = app.querySelector('#anN'); n.onclick = slut; n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'nearest' });
    };
  }
  function slut() {
    const fundet = V.filter(t => set.has(t.id)).length, pt = fundet + (hast === x.haster ? 2 : 0) + bp, max = V.length + 4, p = Math.round(pt / max * 100), foer = S.andet[x.id], glemt = V.filter(t => !set.has(t.id));
    S.andet[x.id] = Math.max(foer ?? 0, p); c.touch(foer === undefined ? 30 : 10); c.save(); c.track('lektion_faerdig', 'anderledes'); const n = andNaeste(L.filter(y => y.id !== x.id), S);
    app.innerHTML = `<div class="samslut" data-no-t><div class="kick">${esc(x.titel)}</div><div class="kvtal">${pt}/${max}</div><h1>${p >= 85 ? T('Du så det i tide', 'You saw it in time') : p >= 55 ? T('Du er godt på vej', 'You are well on your way') : T('Kig en gang til', 'Take another look')}</h1><div class="samp">${c.ansigt(x.id)}<p class="samh"><b>${T('Det viste sig', 'It turned out')}</b><br>${esc(x.slut)}</p></div>
      <div class="anp"><figure><div class="hjr">${lag(x.id, 0)}</div><figcaption>${esc(x.foer)}</figcaption></figure><figure><div class="hjr">${lag(x.id, 1)}</div><figcaption>${T('Da du kom', 'When you came')}</figcaption></figure></div>
      ${glemt.length ? `<h2 class="lagh">${T('Det overså du', 'What you missed')}</h2>${glemt.map(t => `<div class="unf"><b>${esc(t.n)}</b><p>${esc(t.h)}</p></div>`).join('')}` : ''}<div class="lomn"><b>${T('Husk', 'Remember')}</b><p>${esc(x.husk)}</p></div>
      <div class="kvvalg">${n ? `<a class="btn acc" href="#anderledes/${n.id}">${T('Næste besøg', 'Next visit')}: ${esc(n.navn)}</a>` : ''}<button class="btn line" id="anI">${T('Prøv igen', 'Try again')}</button>${x.les.map(c.laes).join('')}<a class="btn ghost" href="#anderledes">${T('Alle besøg', 'All visits')}</a></div><p class="note" style="margin-top:20px">${T('Personerne er opdigtede. Følg altid reglerne på din arbejdsplads for, hvem du ringer til. Er du i tvivl, så ring.', 'The people are made up. Always follow your workplace’s rules on whom to call. If in doubt, call.')}</p></div>`;
    app.querySelector('#anI').onclick = () => anderledes(c, id); window.scrollTo(0, 0);
  }
  function liste() {
    app.innerHTML = `<div data-no-t><div class="kick">SOSU</div><h1>${T('Noget er anderledes', 'Something is different')}</h1><p class="lead" style="margin-bottom:18px">${T('Du er den, der kommer hver dag. Derfor er det ofte dig, der ser det først.', 'You are the one who comes every day. That is why you are often the first to see it.')}</p>
      <a class="btn acc" href="#anderledes/${andNaeste(L, S).id}">${T('Tag på besøg', 'Go on a visit')}</a><h2 class="lagh" style="margin-top:28px">${T('Besøg', 'Visits')}</h2>
      <div class="btg hjg">${L.map(y => `<a class="btk${S.andet[y.id] !== undefined ? ' ok' : ''}" href="#anderledes/${y.id}">${lag(y.id, S.andet[y.id] !== undefined ? 1 : 0)}<b>${esc(y.titel)}</b><span>${esc(y.navn)}${S.andet[y.id] !== undefined ? ` · ${S.andet[y.id]} %` : ''}</span></a>`).join('')}</div>
      <details class="mdhj" style="margin-top:22px"><summary>${T('Hvorfor netop dig?', 'Why you?')}</summary><p>${T('I et studie på plejehjem lagde personalet tæt på beboerne ofte mærke til ændringer, før sygdommen blev opdaget. Men det blev sjældent sagt videre på en fast måde.', 'In a nursing home study, the staff closest to the residents often noticed changes before the illness was discovered. But it was rarely passed on in a systematic way.')} <a href="https://pubmed.ncbi.nlm.nih.gov/10983908/" target="_blank" rel="noopener">Boockvar, 2000</a></p></details>
      <p class="note" style="margin-top:20px">${T('Personerne er opdigtede, og øvelsen er ikke fagligt godkendt endnu.', 'The people are made up, and the exercise has not been professionally approved yet.')}</p></div>`;
  }
}
