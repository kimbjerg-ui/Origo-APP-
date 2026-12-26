// Origo · service worker. Gør appen installérbar og lader den åbne uden net.
// - Selve siden (html): netværket først, så man altid får den nyeste version. Er nettet meget langsomt eller væk, bruges den gemte.
// - Filer med versionsnummer (?v=): fra telefonen med det samme. Et nyt indhold SKAL derfor have et nyt nummer. tests/kor-alle.py melder fejl, hvis det mangler.
// - Resten: netværket først, og den gemte kopi som reserve.
// Kun filer fra Origo selv gemmes, aldrig login eller fremgang (Supabase) og aldrig andre sider.
const CACHE = 'origo-ren-v262';
// Det, appen skal bruge for at starte. Data og moduler læses desuden ud af app.html, så numrene altid passer.
const START = ['./', 'index.html', 'vendor/fonts/fraunces-latin-400-italic.woff2', 'vendor/fonts/fraunces-latin-500-italic.woff2', 'vendor/fonts/fraunces-latin-500-normal.woff2', 'vendor/fonts/fraunces-latin-600-normal.woff2', 'vendor/fonts/ibm-plex-sans-latin-400-normal.woff2', 'vendor/fonts/ibm-plex-sans-latin-500-normal.woff2', 'vendor/fonts/ibm-plex-sans-latin-600-normal.woff2', 'manifest.webmanifest', 'ikoner/ikon.svg'];
// Hentes stille i baggrunden, når appen har været åben lidt (beskeden 'resten' fra app.html). Så virker alt uden net.
const RESTEN = [
  'app.js', 'dyst.js', 'kort.js', 'eksamen.js', 'eksamenkrav.js', 'filer.js', 'i18n.js', 'navne.js', 'viewer3d.js', 'config.js', 'krop.js', 'bevaeg.js', 'dyb3d.js', 'dyb-fael.js', 'dyb-fod.js', 'dyb-knae.js', 'dyb-skulder.js', 'dyb-albue.js', 'dyb-haand.js', 'plantekst.js', 'data/krop.js', 'data/kropsog.js', 'data/opsporing.js', 'data/sygdomsforloeb.js', 'data/sygeplejeproces.js', 'data/sygecases.js', 'data/sosupraksis.js', 'data/sosudelegation.js', 'data/livetsafslutning.js', 'data/icf.js', 'data/vaevheling.js', 'data/skadesundersoegelse.js', 'data/idraetspraksis.js', 'data/ugeplan.js', 'ugeplan.js', 'egenuge.js', 'plan.js', 'makker.js', 'data/makker.js', 'img/fl-makker.svg', 'data/armrum.js', 'data/kroprum.js', 'data/thoraxbilleder.js', 'data/anamnese.js', 'data/cellelivdod.js', 'data/hovedhals.js', 'data/ergo-ekstra.js', 'data/ergopraksis.js', 'data/radpraksis.js', 'data/rad-ekstra.js', 'data/kropkobling.js', 'medregn.js', 'undersoeg.js', 'skader.js', 'labsvar.js', 'data/labsvar.js', 'billedtjek.js', 'data/billedtjek.js', 'hjem.js', 'data/hjem.js', 'data/hjemscener.js', 'anderledes.js', 'data/anderledes.js', 'data/anderledesscener.js', 'data/notat2.js', 'data/medregn.js', 'data/medforloeb.js', 'data/undersoeg.js', 'data/skader.js', 'data/skulder.js', 'data/cellebiologi.js', 'data/klinfys.js', 'data/biomekanik.js', 'data/oevelser.js', 'data/albue.js', 'data/hofte.js', 'data/fod.js', 'data/ryg.js', 'data/figurer.js', 'data/kredslob.js', 'data/fysiologi.js', 'data/patologi.js', 'data/farmakologi.js', 'data/fordoejelse.js', 'data/grundlag.js', 'data/tjek.js', 'data/ren.js', 'data/faggrupper.js', 'data/biokemi.js', 'data/hygiejne.js', 'data/forflytning.js', 'data/mikrobiologi.js', 'data/nervesystem.js', 'data/vitale.js', 'data/nyrehormon.js', 'data/psykologi.js', 'data/etikjura.js', 'data/evidens.js', 'data/folkesundhed.js', 'data/genetik.js', 'data/akut.js', 'data/ernaering.js', 'data/blodimmun.js', 'data/kemi.js', 'data/labteknik.js', 'data/haemostase.js', 'data/skelet.js', 'data/led.js', 'data/muskler.js', 'data/nerverkar.js', 'data/regioner.js', 'data/stamme.js', 'data/hjertelunge.js', 'data/organer.js', 'data/spinalnerver.js', 'data/baevsener.js', 'data/sprog.js', 'data/tunge.js', 'data/spalteholz.js', 'data/cunningham.js', 'data/sobotta.js', 'data/sygepleje.js', 'data/cabot.js', 'data/nci.js', 'data/sygepleje-praksis.js', 'data/sygepleje-praksis2.js', 'data/ergo-haand.js', 'data/ergo-ergonomi.js', 'data/ergo-aktivitet.js', 'data/ergo-hjaelpemidler.js', 'data/straale-behandling.js', 'data/studieteknik.js', 'data/journalfoering.js', 'data/holdtraening.js', 'data/testpraksis.js', 'data/patientcases.js', 'data/dagens.js', 'data/lommekort.js', 'data/samtaler.js', 'data/proeve.js', 'proeve.js', 'egeneksamen.js', 'data/program.js', 'program.js', 'data/ansigter.js', 'data/kilder.js', 'data/traeningslaere.js', 'data/undervisning.js', 'data/vaevgreb.js', 'anim/lag.js', 'img/fl-greb.svg', 'img/vg-lag.svg', 'img/vg-haand.svg', 'img/vg-tonus.svg', 'img/vg-greb.svg', 'img/vg-ben.svg', 'img/jf-notat.svg', 'samtale.js', 'testuge.js', 'foelg.js', 'notat.js', 'data/notat.js', 'foelg-scene.js', 'data/foelg.js', 'img/foelg-agnete.svg', 'data/sygeplejebilleder.js', 'data/klinisk-undersoegelse.js', 'data/straaling.js', 'data/billeddiag.js', 'data/snitanatomi.js', 'data/nuklear.js', 'data/credits.js', 'data/servier.js', 'synopsis.js', 'mundtlig.js', 'ai.js', 'ordliste.js', 'tutor.js', 'grupper.js',
  'dybde-oe.js', 'dybdekort.js', 'dybde-ue.js', 'dybde-st.js', 'lang/en.js', 'lang/mere-en.js', 'lang/plancher-en.js', 'data/fysiologi-en.js', 'data/grundlag-en.js', 'data/ben-ryg-en.js', 'data/arm-en.js', 'data/kredslob-en.js', 'data/fordoejelse-en.js', 'data/patologi-en.js',
  'img/knae-3d.webp', 'img/kroppen.webp', 'img/fl-anatomi.svg', 'img/fl-dyst.svg', 'img/fl-uge.svg', 'img/fl-stopur.svg', 'img/fl-medregn.svg', 'img/fl-labsvar.svg', 'img/fl-billedtjek.svg', 'img/fl-hjemmet.svg', 'img/fl-opdag.svg', 'img/roe-baekken-drejet.webp', 'img/roe-baekken-god.webp', 'img/roe-fod-god.webp', 'img/roe-fod-rystet.webp', 'img/roe-haand-god.webp', 'img/roe-haand-ring.webp', 'img/roe-knae-drejet.webp', 'img/roe-knae-god.webp', 'img/roe-knae-lidt.webp', 'img/roe-thorax-drejet.webp', 'img/roe-thorax-god.webp', 'img/roe-thorax-indaand.webp', 'img/roe-thorax-kaede.webp', 'img/roe-thorax-skaaret.webp', 'img/a-b1.svg', 'img/a-b2.svg', 'img/a-kg1.svg', 'img/a-kg2.svg', 'img/a-kg3.svg', 'img/a-kg4.svg', 'img/a-km1.svg', 'img/a-km2.svg', 'img/a-km3.svg', 'img/a-km4.svg', 'img/a-ku1.svg', 'img/a-ku2.svg', 'img/a-ku3.svg', 'img/a-ku4.svg', 'img/a-mg1.svg', 'img/a-mg2.svg', 'img/a-mg3.svg', 'img/a-mg4.svg', 'img/a-mm1.svg', 'img/a-mm2.svg', 'img/a-mm3.svg', 'img/a-mm4.svg', 'img/a-mu1.svg', 'img/a-mu2.svg', 'img/a-mu3.svg', 'img/fl-samtale.svg', 'img/fl-program.svg', 'img/fl-eksamen.svg', 'img/fl-lommekort.svg', 'img/fl-test.svg', 'img/fl-vitale.svg', 'img/fl-ring.svg', 'img/fl-seng.svg', 'img/fl-forflyt.svg', 'img/fl-anderledes.svg', 'img/fl-haender.svg', 'img/fl-koekken.svg', 'img/fl-haand.svg', 'img/fl-skrivebord.svg', 'img/fl-undersoeg.svg', 'img/fl-skader.svg', 'img/fl-akut.svg', 'img/fl-roentgen.svg', 'img/fl-scanner.svg', 'img/fl-dosis.svg', 'img/fl-snit.svg', 'img/fl-lab.svg', 'img/fl-blod.svg', 'img/fl-svar.svg', 'img/fl-celler.svg', 'img/d-plexus-brachialis.svg', 'img/d-blodets-vej.svg', 'img/d-knae-ledbaand.svg', 'img/d-myotomer.svg', 'img/sp-albueled.webp', 'img/sp-baekkenbund.webp', 'img/sp-baekkenmuskler.webp', 'img/sp-baekkenorganer.webp', 'img/sp-fodled.webp', 'img/sp-gluteal-nerver.webp', 'img/sp-hofteled.webp', 'img/sp-knae-bag.webp', 'img/sp-knae-for.webp', 'img/sp-knae-snit.webp', 'img/sp-rotatorcuff-bag.webp', 'img/sp-rotatorcuff-for.webp', 'img/sp-skulderled.webp', 'img/d-retninger.svg', 'img/d-organer.svg', 'img/d-spinalnerve.svg', 'img/d-hjerte.svg', 'img/d-lunger.svg', 'img/d-hovedhals.svg', 'img/d-rygsoejle2.svg', 'img/d-thorax.svg', 'img/d-bugvaeg.svg', 'vendor/jszip.min.js', 'vendor/fonts/fraunces-latin-ext-400-italic.woff2', 'vendor/fonts/fraunces-latin-ext-500-italic.woff2', 'vendor/fonts/fraunces-latin-ext-500-normal.woff2', 'vendor/fonts/fraunces-latin-ext-600-normal.woff2', 'vendor/fonts/ibm-plex-sans-latin-ext-400-normal.woff2', 'vendor/fonts/ibm-plex-sans-latin-ext-500-normal.woff2', 'vendor/fonts/ibm-plex-sans-latin-ext-600-normal.woff2', 'ikoner/hi/skeleton.svg', 'ikoner/hi/heart-organ.svg', 'ikoner/hi/lungs.svg', 'ikoner/hi/neurology.svg', 'ikoner/hi/nerve.svg', 'ikoner/hi/stomach.svg', 'ikoner/hi/kidneys.svg', 'ikoner/hi/ear.svg', 'ikoner/ikon-192.png'
];

const hent = async (c, u) => { const r = await fetch(new Request(u, { cache: 'no-cache' })); if (r.ok) await c.put(u, r); };

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE), r = await fetch(new Request('app.html', { cache: 'no-cache' }));
    if (!r.ok) return;
    const html = await r.clone().text(); await c.put('app.html', r);
    const fra = [...html.matchAll(/<(?:script src|link rel="modulepreload" href|link rel="stylesheet" href)="([^"]+)"/g)].map(m => m[1]).filter(u => !u.includes("'") && !u.includes('openstax'));
    await Promise.all([...new Set([...START, ...fra])].map(u => hent(c, u).catch(() => {})));
  })().catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('message', e => {
  const vil = e.data && Array.isArray(e.data.hent) && e.data.hent.filter(u => /^img\/[\w\/-]+\.(svg|webp)$/.test(u));
  if (vil) { e.waitUntil((async () => { const c = await caches.open(CACHE); for (const u of vil) if (!await c.match(u, { ignoreSearch: true })) await hent(c, u).catch(() => {}); })()); return; }
  if (e.data !== 'resten') return;
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    for (const u of RESTEN) if (!await c.match(u, { ignoreSearch: true })) await hent(c, u).catch(() => {});
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // Store, uforanderlige filer (billeder, 3D, bibliotekerne): først fra cachen, så sparer mobilen en netværksrunde pr. fil.
  // Adressen skal passe helt, også nummeret. Ellers bliver en gammel 3D-model vist i stedet for en ny.
  // Cachenavnet skiftes ved hver udgivelse, så gamle kopier ryger med.
  if (/\/(img|3d|vendor)\//.test(new URL(req.url).pathname)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const kopi = res.clone(); caches.open(CACHE).then(c => c.put(req, kopi)); }
      return res;
    })));
    return;
  }
  const gem = res => { if (res.ok) { const kopi = res.clone(); caches.open(CACHE).then(c => c.put(req, kopi)); } return res; };
  const reserve = () => caches.match(req, { ignoreSearch: true }).then(hit => hit || (req.mode === 'navigate' ? caches.match('app.html') : Response.error()));
  // Nøjagtig samme adresse, også nummeret: så kan en gammel fil aldrig blive vist i stedet for en ny.
  if (/[?&]v=\d/.test(req.url)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req, { cache: 'no-cache' }).then(gem).catch(reserve)));
    return;
  }
  const net = fetch(req, { cache: 'no-cache' }).then(gem);
  if (req.mode === 'navigate') {
    e.respondWith(new Promise(svar => {
      const ur = setTimeout(() => caches.match(req, { ignoreSearch: true }).then(hit => hit && svar(hit)), 3000);
      net.then(svar, () => svar(reserve())).finally(() => clearTimeout(ur));
    }));
    return;
  }
  e.respondWith(net.catch(reserve));
});
