// Origo · Medicinregning: find din fejltype, træn den, og tag en øveprøve. Opgaver og fejltyper: data/medregn.js.
const RUNDE = 5, PROEVE = 10, MINUTTER = 20, BESTAA = 8; // øveprøven følger de 80 %, som flere uddannelser kræver
let ur = 0;
const andel = r => r && r[1] ? r[0] / r[1] : 0;
export const medSikre = (S, L) => L.filter(t => (S.medr.t?.[t.id] || [])[2] >= 3).length;
export function medregn(c, del) {
  const { app, S, esc, en } = c, L = window.OB.MEDREGN, FEJL = window.OB.MEDFEJL; clearInterval(ur);
  const T = (da, e) => en ? e : da, p2 = s => s.split('|')[en ? 1 : 0];
  const f = x => (Math.round(x * 1e4) / 1e4).toLocaleString(en ? 'en-GB' : 'da-DK', { maximumFractionDigits: 4 });
  const M = S.medr; M.t ||= {}; M.f ||= {}; M.q ||= {};
  const type = id => L.find(t => t.id === id), sikker = t => (M.t[t.id] || [])[2] >= 3;
  const svageste = () => [...L].sort((a, b) => andel(M.t[a.id]) - andel(M.t[b.id]) || !M.t[a.id] - !M.t[b.id]);
  const note = `<p class="note mdnote">${T('Kun til øvelse. Tallene er opdigtede og må ikke bruges til at regne medicin ud til en patient.', 'For practice only. The numbers are made up and must not be used to work out medicine for a patient.')}</p>`;
  const lav = (t, svaer) => ({ t, o: window.OB.MEDNY(t, svaer ? 1 : 0, T, f, M.q) });
  const husk = (t, ok) => { const r = M.t[t.id] ||= [0, 0, 0]; r[1]++; if (ok) { r[0]++; r[2]++; } else r[2] = 0; };
  // ---- tegninger ud fra opgavens egne tal ----
  const tegn = o => {
    const g = o.fig; if (!g) return '';
    if (g.k === 'tab' && g.n <= 6) { const n = Math.ceil(g.n); return `<svg class="mdfig" viewBox="0 0 ${n * 74} 94" style="max-width:${n * 74}px" role="img" aria-label="${f(g.n)} ${o.enh[0]}">${Array.from({ length: n }, (_, i) => { const halv = i === n - 1 && g.n % 1; return `<g transform="translate(${i * 74 + 37} 36)"><path d="${halv ? 'M0-30A30 30 0 0 0 0 30Z' : 'M0-30A30 30 0 1 0 0 30A30 30 0 1 0 0-30Z'}" fill="var(--acc)"/>${halv ? '<path d="M0-30A30 30 0 0 1 0 30" fill="none" stroke="var(--mut)" stroke-width="2" stroke-dasharray="4 5"/>' : '<path d="M0-24V24" stroke="var(--on-acc)" stroke-width="2" opacity=".45"/>'}<text y="48" text-anchor="middle">${esc(g.l)}</text></g>`; }).join('')}</svg>`; }
    if (g.k === 'sproejte') { const m = g.n <= 5 ? 5 : 10, w = 240 * g.n / m; return `<svg class="mdfig" viewBox="0 0 330 84" style="max-width:330px" role="img" aria-label="${f(g.n)} ml"><rect x="40" y="16" width="${w}" height="34" fill="var(--acc)"/><rect x="40" y="16" width="240" height="34" rx="4" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M40 33H14M${40 + w} 16V50M${40 + w} 33H312M312 20V46" stroke="var(--ink)" stroke-width="3"/>${Array.from({ length: 6 }, (_, i) => `<path d="M${40 + i * 48} 50v8" stroke="var(--mut)" stroke-width="2"/><text x="${40 + i * 48}" y="75" text-anchor="middle">${f(m / 5 * i)}</text>`).join('')}</svg>`; }
    if (g.k === 'blok') return `<div class="mdblok" role="img" aria-label="${g.n} × ${esc(g.l)}">${Array.from({ length: g.n }, () => `<span>${esc(g.l)}</span>`).join('')}</div>`;
    return '';
  };
  const udregning = o => `<div class="mdud"><b>${T('Sådan regnes den', 'How to solve it')}</b><ol>${o.trin.map(x => `<li>${esc(x)}</li>`).join('')}</ol>${tegn(o)}<p><b>${T('Kan det passe?', 'Can it be right?')}</b> ${esc(o.tjek)}</p></div>`;
  const ved = o => `<dl class="mdved">${o.ved.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>`;
  const felt = (o, u) => `<form id="mdF" novalidate><label class="mdl" for="mdI">${T('Dit svar', 'Your answer')}</label><div class="mdsvar"><input id="mdI" class="anin" type="text" inputmode="decimal" autocomplete="off" aria-describedby="mdE"><div class="mdenh" role="group" aria-label="${T('Vælg enhed', 'Choose unit')}">${u.map(e => `<button type="button" data-e="${esc(e)}" aria-pressed="false">${esc(e)}</button>`).join('')}</div></div><p class="mdfejl" id="mdE" aria-live="polite"></p>`;
  // Læser tal og enhed. Giver null og en besked, hvis noget mangler.
  const laes = enh => { const E = app.querySelector('#mdE'), I = app.querySelector('#mdI'), tal = window.OB.MEDTAL(I.value, en); if (tal === null) { E.textContent = T('Skriv et tal, for eksempel 2 eller 0,5.', 'Enter a number, for example 2 or 0.5.'); I.focus(); return null; } if (!enh) { E.textContent = T('Vælg også en enhed.', 'Choose a unit too.'); return null; } return tal; };
  const enhKlik = cb => { app.querySelector('.mdenh').onclick = e => { const b = e.target.closest('[data-e]'); if (!b) return; app.querySelectorAll('[data-e]').forEach(x => x.setAttribute('aria-pressed', x === b)); app.querySelector('#mdE').textContent = ''; cb(b.dataset.e); }; app.querySelector('#mdI').oninput = () => { app.querySelector('#mdE').textContent = ''; }; };
  const ramme = (i, n, html, hoejre = '') => { app.innerHTML = `<div class="sam md" data-no-t><div class="kvtop"><a class="kvx" href="#medregn" aria-label="${T('Luk øvelsen', 'Close the exercise')}">✕</a><div class="bar" style="flex:1" aria-hidden="true"><i style="width:${i / n * 100}%"></i></div><span class="mut small">${hoejre || `${i + 1} ${T('af', 'of')} ${n}`}</span></div>${html}${note}</div>`; app.querySelector('.kvx').onclick = e => { if (location.hash === '#medregn') { e.preventDefault(); menu(); } }; window.scrollTo(0, 0); };
  const fejlkort = k => `<b>${p2(FEJL[k][0])}</b><br><span>${p2(FEJL[k][1])}</span>`;

  // ---------- træning med svar med det samme ----------
  function traen(vaelg) {
    c.track('lektion_start', 'medregn'); let i = 0; const res = [];
    (function naeste() {
      if (i >= RUNDE) return faerdig();
      const t = vaelg(i); const x = lav(t, (M.t[t.id] || [])[2] >= 2);
      const o = x.o, u = c.shuf(o.enh); let enh = '', forsoeg = 0;
      ramme(i, RUNDE, `<div class="kick">${p2(t.navn)}</div><h1 class="mdq">${esc(o.q)}</h1>${ved(o)}<details class="mdhj"><summary>${T('Hjælp til metoden', 'Help with the method')}</summary><p>${p2(t.metode)}</p></details>${felt(o, u)}<div class="kvbund"><button class="btn acc" id="mdT">${T('Tjek svar', 'Check answer')}</button></div></form><div id="mdS" aria-live="polite"></div>`);
      enhKlik(e => { enh = e; });
      app.querySelector('#mdF').onsubmit = e => {
        e.preventDefault(); const tal = laes(enh); if (tal === null) return; forsoeg++;
        const k = window.OB.MEDTJEK(o, tal, enh), S1 = app.querySelector('#mdS');
        if (forsoeg === 1) { husk(t, !k); if (k) M.f[k] = (M.f[k] || 0) + 1; res.push([t, k]); c.touch(k ? 0 : 10); c.save(); c.track(k ? 'quiz_fejl' : 'quiz_ok', 'medregn'); }
        const slut = !k || forsoeg > 1;
        S1.innerHTML = `<div class="samx ${k ? 'p0' : 'p2'}">${k ? fejlkort(k) : `<b>${T('Rigtigt', 'Correct')}</b>`}</div>${slut ? udregning(o) + `<div class="kvbund"><button class="btn acc" id="mdN">${i + 1 < RUNDE ? T('Næste opgave', 'Next question') : T('Se resultatet', 'See the result')}</button></div>` : `<div class="kvbund"><button class="btn line" id="mdV">${T('Vis udregningen', 'Show the solution')}</button></div>`}`;
        const videre = () => { app.querySelector('#mdN').onclick = () => { i++; naeste(); }; app.querySelector('#mdN').focus({ preventScroll: true }); };
        if (slut) { laas(); videre(); } else app.querySelector('#mdV').onclick = () => { laas(); S1.innerHTML = udregning(o) + `<div class="kvbund"><button class="btn acc" id="mdN">${i + 1 < RUNDE ? T('Næste opgave', 'Next question') : T('Se resultatet', 'See the result')}</button></div>`; videre(); };
        if (!slut) app.querySelector('#mdT').textContent = T('Tjek igen', 'Check again');
        S1.scrollIntoView({ block: 'nearest' });
      };
    })();
    function laas() { app.querySelector('#mdT').parentNode.remove(); app.querySelector('#mdI').disabled = true; app.querySelectorAll('[data-e]').forEach(b => { b.disabled = true; }); }
    function faerdig() {
      const ok = res.filter(r => !r[1]).length; c.touch(10); c.save(); c.track('lektion_faerdig', 'medregn');
      slutside(T('Træning', 'Practice'), ok, RUNDE, ok === RUNDE ? T('Alle rigtige i første forsøg', 'All correct at the first try') : ok >= 3 ? T('Du er på vej', 'You are getting there') : T('Godt, du øvede dig', 'Good that you practised'), res.map(([t, k]) => ({ t, k })), `<button class="btn acc" id="mdI2">${T('Tag fem mere', 'Do five more')}</button>`);
      app.querySelector('#mdI2').onclick = () => traen(vaelg);
    }
  }
  // ---------- prøve: svarene vises først til sidst ----------
  function proeve(tid) {
    c.track('lektion_start', 'medregn'); const O = c.shuf(L).slice(0, PROEVE).map(t => { const x = lav(t, tid && Math.random() < .5); return { ...x, u: c.shuf(x.o.enh), raa: '', enh: '', k: 'tom' }; }), til = Date.now() + MINUTTER * 6e4; let i = 0, slut = false;
    const gem = () => { const x = O[i]; x.raa = app.querySelector('#mdI').value; };
    const vis = () => {
      const x = O[i];
      ramme(i, PROEVE, `<div class="kick">${p2(x.t.navn)}</div><h1 class="mdq">${esc(x.o.q)}</h1>${ved(x.o)}${felt(x.o, x.u)}<div class="kvbund">${i ? `<button type="button" class="btn line" id="mdB">${T('Tilbage', 'Back')}</button>` : ''}<button class="btn acc" id="mdT">${i + 1 < PROEVE ? T('Gem og fortsæt', 'Save and continue') : T('Aflever', 'Hand in')}</button></div></form><button class="kvmeld" id="mdO">${i + 1 < PROEVE ? T('Spring over', 'Skip') : T('Aflever uden svar her', 'Hand in without this answer')}</button>`, `${i + 1} ${T('af', 'of')} ${PROEVE}${tid ? ' · <span id="mdU" role="timer"></span>' : ''}`);
      if (i) { const luk = app.querySelector('.kvx'); let spurgt = false; luk.onclick = e => { e.preventDefault(); if (!spurgt) { spurgt = true; app.querySelector('#mdE').textContent = T('Tryk på krydset igen for at stoppe. Dine svar bliver ikke gemt.', 'Press the cross again to stop. Your answers will not be saved.'); return; } slut = true; if (location.hash === '#medregn') menu(); else location.hash = '#medregn'; }; }
      app.querySelector('#mdI').value = x.raa; if (x.enh) app.querySelector(`[data-e="${x.enh}"]`)?.setAttribute('aria-pressed', 'true');
      enhKlik(e => { x.enh = e; });
      const frem = () => { if (++i < PROEVE) vis(); else ret(); };
      app.querySelector('#mdF').onsubmit = e => { e.preventDefault(); if (laes(x.enh) === null) return; gem(); frem(); };
      app.querySelector('#mdO').onclick = () => { x.raa = ''; x.enh = ''; frem(); };
      app.querySelector('#mdB') && (app.querySelector('#mdB').onclick = () => { gem(); i--; vis(); });
      if (tid) { clearInterval(ur); const tik = () => { const U = app.querySelector('#mdU'); if (!U) return clearInterval(ur); const r = Math.max(0, Math.round((til - Date.now()) / 1000)); U.textContent = `${Math.floor(r / 60)}:${String(r % 60).padStart(2, '0')}`; if (!r) { gem(); ret(); } }; tik(); ur = setInterval(tik, 500); }
    };
    function ret() {
      if (slut) return; slut = true; clearInterval(ur);
      for (const x of O) { const tal = window.OB.MEDTAL(x.raa, en); x.k = tal === null || !x.enh ? 'tom' : window.OB.MEDTJEK(x.o, tal, x.enh); if (x.k !== 'tom') { husk(x.t, !x.k); if (x.k) M.f[x.k] = (M.f[x.k] || 0) + 1; } } // ubesvarede tæller ikke imod det, man allerede kan
      const ok = O.filter(x => !x.k).length; if (tid) M.p = Math.max(M.p || 0, ok); M.s = 1; c.touch(10 + ok * 5); c.save(); c.track('lektion_faerdig', 'medregn');
      const D = [...new Set(O.filter(x => x.k).map(x => x.t))];
      slutside(tid ? T('Øveprøve', 'Practice exam') : T('Dine svage punkter', 'Your weak points'), ok, PROEVE, tid ? (ok >= BESTAA ? T('Over grænsen i dag', 'Above the limit today') : T('Ikke over grænsen endnu', 'Not above the limit yet')) : D.length ? T('Nu ved du, hvad du skal øve', 'Now you know what to practise') : T('Alt var rigtigt', 'Everything was correct'), O,
        D.length ? `<button class="btn acc" id="mdD">${T('Træn det, der drillede', 'Practise what was hard')}</button>` : `<a class="btn acc" href="#medregn">${T('Videre', 'Continue')}</a>`, tid ? T('Flere uddannelser kræver 80 % rigtige. Tjek kravet på din egen.', 'Several programmes require 80% correct. Check the requirement at your own.') : '');
      app.querySelector('#mdD') && (app.querySelector('#mdD').onclick = () => traen(n => D[n % D.length]));
    }
    vis();
  }
  // ---------- resultat med fejlmønster ----------
  function slutside(kick, ok, n, titel, O, knap, ekstra = '') {
    const G = {}; O.filter(x => x.k && x.k !== 'tom' && x.k !== 'andet').forEach(x => (G[x.k] ||= []).push(p2(x.t.navn))); const top = Object.entries(G).sort((a, b) => b[1].length - a[1].length);
    app.innerHTML = `<div class="samslut md" data-no-t><div class="kick">${kick}</div><div class="kvtal">${ok}/${n}</div><h1>${titel}</h1>${ekstra ? `<p class="mut">${ekstra}</p>` : ''}
      ${top.length ? `<h2>${T('Det gik galt her', 'This is where it went wrong')}</h2>${top.map(([k, A]) => `<div class="samx p0 mdf">${fejlkort(k)}<p class="mut">${A.length > 1 ? A.length + ' ' + T('gange', 'times') + ': ' : ''}${[...new Set(A)].join(', ')}</p></div>`).join('')}` : ''}
      ${O[0].o ? `<h2>${T('Alle svar', 'All answers')}</h2>${O.map((x, i) => `<details class="mdalle"><summary><span>${x.k ? '✗' : '✓'}</span> ${i + 1}. ${p2(x.t.navn)}<small>${x.k === 'tom' ? T('Ikke besvaret', 'Not answered') : `${T('Dit svar', 'Your answer')}: ${esc(x.raa)} ${esc(x.enh)}`}</small></summary><p>${esc(x.o.q)}</p>${udregning(x.o)}</details>`).join('')}` : ''}
      <div class="kvvalg">${knap}<a class="btn ghost" href="#medregn">${T('Alle opgavetyper', 'All question types')}</a></div>${note}</div>`;
    app.querySelectorAll('.kvvalg a').forEach(a => { a.onclick = e => { if (location.hash === '#medregn') { e.preventDefault(); menu(); } }; });
    window.scrollTo(0, 0);
  }
  // ---------- forside ----------
  function menu() {
    clearInterval(ur); const n = L.filter(sikker).length, sv = svageste().filter(t => !sikker(t)).slice(0, 3), topf = Object.entries(M.f).filter(([k]) => k !== 'andet').sort((a, b) => b[1] - a[1])[0];
    app.innerHTML = `<div class="md" data-no-t><div class="kick">${T('Medicinregning', 'Medication calculation')}</div><h1>${T('Find ud af, hvor det går galt', 'Find out where it goes wrong')}</h1><p class="lead" style="margin-bottom:18px">${T('Origo ser, hvilken slags fejl du laver, og giver dig flere opgaver af samme type.', 'Origo sees what kind of mistake you make and gives you more questions of the same type.')}</p>
      <div class="mdstart">${M.s ? `<button class="btn acc" data-g="svag">${T('Træn det, du har sværest ved', 'Practise what you find hardest')}</button><button class="btn line" data-g="tid">${T('Øveprøve på tid', 'Timed practice exam')}</button>` : `<button class="btn acc" data-g="find">${T('Find mine svage punkter', 'Find my weak points')}</button>`}</div>
      <p class="mut small">${M.s ? T(`Øveprøven har ${PROEVE} opgaver og varer ${MINUTTER} minutter.${M.p !== undefined ? ` Dit bedste: ${M.p}/${PROEVE}.` : ''}`, `The practice exam has ${PROEVE} questions and lasts ${MINUTTER} minutes.${M.p !== undefined ? ` Your best: ${M.p}/${PROEVE}.` : ''}`) : T('10 opgaver uden tid. Du ser svarene til sidst.', '10 questions without a time limit. You see the answers at the end.')}</p>
      ${topf ? `<div class="card samo"><b>${T('Din hyppigste fejl', 'Your most frequent mistake')}</b><p>${p2(FEJL[topf[0]][0])}. ${p2(FEJL[topf[0]][1])}</p></div>` : ''}
      <h2 class="lagh" style="margin-top:26px">${T('Opgavetyper', 'Question types')}</h2><p class="mut small">${n} ${T('af', 'of')} ${L.length} ${T('sidder fast. Det kræver tre rigtige i træk.', 'mastered. That takes three correct in a row.')}</p>
      <div class="lomg">${L.map(t => { const r = M.t[t.id]; return `<a class="lom" href="#medregn/${t.id}"><b>${sikker(t) ? '✓ ' : ''}${p2(t.navn)}</b><span>${r ? `${r[0]} ${T('af', 'of')} ${r[1]} ${T('rigtige', 'correct')}` : p2(t.kort)}</span></a>`; }).join('')}</div>
      ${M.s ? `<p style="margin-top:22px"><button class="btn ghost" data-g="find">${T('Find mine svage punkter igen', 'Find my weak points again')}</button></p>` : ''}${note}<button class="kvmeld" id="mdM">${T('Er der en fejl i en opgave?', 'Is there a mistake in a question?')}</button></div>`;
    app.querySelectorAll('[data-g]').forEach(b => { b.onclick = () => b.dataset.g === 'svag' ? traen(k => (sv.length ? sv : L)[k % (sv.length || L.length)]) : proeve(b.dataset.g === 'tid'); });
    app.querySelector('#mdM').onclick = () => c.meld(1, T('Medicinregning', 'Medication calculation'));
  }
  const t = type(del); t ? traen(() => t) : menu();
}
