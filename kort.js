// Origo · kortvisning (prøve): en lektion som korte kort. Billede, kort forklaring, tryk på tegningen, næste.
// Kortene ligger i lektionens felt `kort`:
//   { k: 'info', pl?, h, p?, liste?, fag?, farve? }   billede og kort tekst. farve: fys, med, syg, erg eller fare
//   { k: 'anim', anim, h, p? }                    bevægelig tegning fra anim/<anim>.js
//   { k: 'tryk', img, q, m: [[x, y, navn, sted]], r, x }   tryk på det rigtige punkt (x og y er 0-1 af billedet)
//   { k: 'quiz', n }                              spørgsmål nr. n fra lektionens egen quiz
export function kortvis(c) {
  const { app, l, id, src, esc, swipe } = c, K = l.kort, svar = K.map(() => null);
  // start: genoptag på det kort, hvor du slap. Kort før det tæller kun med, hvis du går tilbage til dem.
  let i = Math.min(c.start || 0, K.length - 1), ret = 1, lav = i;
  app.innerHTML = `<div class="kv"><div class="kvtop"><a class="kvx" href="#${c.luk || id}" aria-label="Luk kortene">✕</a><div class="kvbar" aria-hidden="true">${K.map(() => '<i></i>').join('')}</div><span class="mut small" id="kvn"></span></div><div id="kvk" aria-live="polite"></div></div>`;
  const box = app.querySelector('#kvk'), fri = x => x.k === 'info' || x.k === 'anim';
  const gaa = d => { const j = i + d; if (j < 0 || j > K.length) return; if (d > 0 && K[i] && !fri(K[i]) && !svar[i]) return; ret = d; i = j; vis(true); };
  const giv = (ok, valgt, fejl) => { if (svar[i]) return; svar[i] = { ok, valgt }; c.svar(ok, fejl); vis(false); };
  const bund = laast => `<div class="kvbund${laast ? '' : ' fri'}">${i ? '<button class="btn ghost" id="kvT">Tilbage</button>' : ''}<button class="btn acc" id="kvN"${laast ? ' disabled' : ''}>${i < K.length - 1 ? 'Næste' : 'Se resultat'}</button></div>${c.meld ? '<button class="kvmeld" id="kvF">Er der en fejl på kortet?</button>' : ''}`;
  const forkl = (ok, x) => `<div class="expl${ok ? '' : ' bad'}"><b>${ok ? 'Rigtigt.' : 'Ikke helt.'}</b> <span>${esc(x)}</span></div>`;

  function vis(nyt) {
    app.querySelectorAll('.kvbar i').forEach((e, j) => e.className = j < i ? 'f' : j === i ? 'n' : '');
    app.querySelector('#kvn').textContent = i < K.length ? `${i + 1}/${K.length}` : '';
    lav = Math.min(lav, i); if (nyt) c.trin?.(i, K.length);
    const s = K[i], a = svar[i];
    if (!s) return slut();
    if (s.k === 'info') box.innerHTML = `<article class="kvkort${s.farve ? ' kvf kvf-' + s.farve : ''}">${s.pl ? `<button type="button" class="kvforst" data-forst="${s.pl}"><img class="kvimg${/\.svg$/.test(src(s.pl)) ? ' lys' : ''}" src="${src(s.pl)}" alt="${esc(c.titel(s.pl))}"><span>Gør større</span></button>` : ''}${s.ans || ''}${s.fag ? `<span class="kvfag">${esc(s.fag)}</span>` : ''}<h1>${esc(s.h)}</h1>${s.p ? `<p>${s.p}</p>` : ''}${s.html ? `<div class="kvtx">${s.html}</div>` : ''}${s.liste ? `<ul class="kvliste">${s.liste.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}</article>${bund(false)}`;
    if (s.k === 'anim') { box.innerHTML = `<article class="kvkort"><h1>${esc(s.h)}</h1>${s.p ? `<p>${s.p}</p>` : ''}<div class="kvan"></div></article>${bund(false)}`; const v = box.querySelector('.kvan'); import(`./anim/${s.anim}.js`).then(m => v.isConnected && m.mount(v)).catch(() => {}); }
    if (s.k === 'tryk') box.innerHTML = `<article class="kvkort"><div class="kick">Tryk på tegningen</div><h1>${esc(s.q)}</h1><div class="kvtryk"><img src="${s.img}" alt="">${s.m.map((m, j) => `<button data-m="${j}" class="${a ? (j === s.r ? 'ja' : j === a.valgt ? 'nej' : '') : ''}" style="left:${m[0] * 100}%;top:${m[1] * 100}%" aria-label="${a ? esc(m[2]) : 'Punkt ' + (j + 1)}"${a ? ' aria-disabled="true"' : ''}></button>${a && (j === s.r || j === a.valgt) ? `<span class="kvnavn ${j === s.r ? 'ja' : 'nej'}" style="left:${m[0] * 100}%;top:${m[1] * 100}%">${esc(m[2])}</span>` : ''}`).join('')}</div>${a ? forkl(a.ok, s.x) : ''}</article>${bund(!a)}`;
    if (s.k === 'quiz') {
      const q = l.quiz[s.n]; s.o ||= q.fast ? q.a.map((t, j) => ({ t, r: j === q.r })) : c.shuf(q.a.map((t, j) => ({ t, r: j === q.r })));
      box.innerHTML = `<article class="kvkort"><div class="kick">${esc(q.kick || 'Tjek dig selv')}</div><h1>${q.html ? q.q : esc(q.q)}</h1><div class="opts" role="group">${s.o.map((o, j) => `<button class="opt${a ? (o.r ? ' right' : j === a.valgt ? ' wrongo' : '') : ''}" data-j="${j}"${a ? ' aria-disabled="true"' : ''}>${esc(o.t)}</button>`).join('')}</div>${a ? forkl(a.ok, q.x) : ''}</article>${bund(!a)}`;
      box.querySelector('.opts').onclick = e => { const b = e.target.closest('[data-j]'); if (!b || a) return; const o = s.o[+b.dataset.j]; giv(o.r, +b.dataset.j, { id: q.fid || `q:${id}:${s.n}`, kid: q.kid, kap: q.kap, q: q.q, a: q.a[q.r], d: q.a.filter((_, j) => j !== q.r), x: q.x }); };
    }
    if (s.k === 'tryk' && !a) box.querySelector('.kvtryk').onclick = e => {
      const b = e.target.closest('[data-m]'); let v = b ? +b.dataset.m : -1;
      if (e.detail) { // Finger eller mus: vælg det nærmeste punkt, så man ikke skal ramme præcist.
        const r = e.currentTarget.getBoundingClientRect(), d = s.m.map(m => Math.hypot(e.clientX - r.left - m[0] * r.width, e.clientY - r.top - m[1] * r.height)), n = Math.min(...d);
        v = n < 48 ? d.indexOf(n) : -1;
      }
      if (v < 0) { c.toast('Tryk på et af de markerede punkter.'); return; }
      const m = s.m[s.r]; giv(v === s.r, v, { id: 't:' + s.q, q: s.q, a: m[3], d: s.m.filter((_, j) => j !== s.r).map(x => x[3]), x: s.x });
    };
    knapper(nyt);
  }
  function knapper(nyt) {
    const k = box.querySelector('.kvkort');
    // Tabeller med tre eller flere kolonner vises som små blokke på en telefon. Hver celle får sin kolonneoverskrift med.
    k.querySelectorAll('.kvtx table').forEach(t => { const h = [...t.querySelectorAll('thead th')].map(x => x.textContent); if (h.length < 3) return; t.classList.add('blok'); t.querySelectorAll('tbody tr').forEach(r => [...r.children].forEach((c, j) => { if (j && h[j]) c.dataset.th = h[j]; })); });
    if (nyt) k.classList.add(ret > 0 ? 'ind' : 'indt');
    box.querySelector('#kvN') && (box.querySelector('#kvN').onclick = () => gaa(1));
    box.querySelector('#kvF') && (box.querySelector('#kvF').onclick = () => c.meld(i + 1, k.querySelector('h1')?.textContent || ''));
    box.querySelector('#kvT') && (box.querySelector('#kvT').onclick = () => gaa(-1));
    if (!k.querySelector('.kvan')) swipe(k, gaa);
    if (nyt) window.scrollTo(0, 0);
    else { const n = box.querySelector('#kvN'); n?.focus({ preventScroll: true }); box.querySelector('.expl')?.scrollIntoView({ block: 'nearest' }); }
  }
  let faerdig = false, ny = false;
  function slut() {
    if (!faerdig) { faerdig = true; ny = c.faerdig?.(); }
    const ok = svar.filter(x => x?.ok).length, opg = K.slice(lav).filter(x => !fri(x)).length;
    if (c.slut) { box.innerHTML = `<article class="kvkort kvslut">${c.slut(ok, opg)}</article>`; c.slutKlar?.(box); knapper(true); return; }
    box.innerHTML = `<article class="kvkort kvslut"><div class="kvtal">${ok}/${opg}</div><h1>Lektionen er gennemført</h1>${ny ? '<span class="chip acc">+40 XP</span>' : ''}<p>${ok === opg ? 'Alt rigtigt. Flot!' : 'Det, du svarede forkert på, kommer igen i repetitionen.'}</p>
      <div class="kvvalg">${c.plan ? `<a class="btn acc" href="#hjem" data-no-t>${c.plan}</a>` : ''}${c.naeste ? `<a class="btn ${c.plan ? 'line' : 'acc'}" href="#${c.naeste.id}">Næste lektion: ${esc(c.naeste.titel)}</a>` : ''}<a class="btn line" href="#${id}">Læs hele lektionen</a><button class="btn ghost" id="kvI">Tag kortene igen</button></div>
      <button class="btn ghost" id="kvM">Hvad synes du om kortene?</button></article>`;
    box.querySelector('#kvI').onclick = () => { svar.fill(null); K.forEach(s => delete s.o); i = lav = 0; ret = 1; vis(true); };
    box.querySelector('#kvM').onclick = c.mening;
    knapper(true);
  }
  const tast = e => {
    if (!box.isConnected) return document.removeEventListener('keydown', tast);
    if (document.querySelector('#lb:not([hidden])')) return; // et billede er åbent
    if (e.target.closest?.('input, textarea, select') || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'ArrowRight') gaa(1); if (e.key === 'ArrowLeft') gaa(-1);
  };
  document.addEventListener('keydown', tast);
  vis(true);
}
