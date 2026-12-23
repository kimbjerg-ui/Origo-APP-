// Origo · service worker. Gør appen installérbar og lader den åbne uden net.
// Netværket først: man får altid den nyeste version, når der er forbindelse,
// og den sidst hentede version, når der ikke er. 'no-cache' får browseren til at
// spørge serveren hver gang i stedet for at bruge sin egen 10-minutters cache. Kun filer fra Origo selv gemmes,
// aldrig login eller fremgang (Supabase) og aldrig andre sider.
const CACHE = 'origo-ren-v181';
const SKAL = [
  './', 'index.html', 'app.html', 'app.js', 'kort.js', 'eksamen.js', 'filer.js', 'i18n.js', 'navne.js', 'lang/en.js', 'lang/mere-en.js', 'lang/plancher-en.js', 'viewer3d.js', 'config.js',
  'data/skulder.js', 'data/cellebiologi.js', 'data/klinfys.js', 'data/biomekanik.js', 'data/oevelser.js', 'data/albue.js', 'data/hofte.js', 'data/fod.js', 'data/ryg.js',
  'data/figurer.js', 'img/knae-3d.webp', 'data/kredslob.js', 'data/fysiologi.js', 'data/patologi.js', 'data/fysiologi-en.js', 'data/grundlag-en.js', 'data/ben-ryg-en.js', 'data/arm-en.js', 'data/kredslob-en.js', 'data/fordoejelse-en.js', 'data/patologi-en.js', 'data/farmakologi.js', 'data/fordoejelse.js', 'data/grundlag.js', 'data/tjek.js', 'data/ren.js', 'data/faggrupper.js', 'data/biokemi.js', 'data/hygiejne.js', 'data/forflytning.js', 'data/mikrobiologi.js', 'data/nervesystem.js', 'data/vitale.js', 'data/nyrehormon.js', 'data/psykologi.js', 'data/etikjura.js', 'data/evidens.js', 'data/folkesundhed.js', 'data/genetik.js', 'data/akut.js', 'data/ernaering.js', 'data/blodimmun.js', 'data/kemi.js', 'data/labteknik.js', 'data/haemostase.js', 'data/skelet.js', 'data/led.js', 'data/muskler.js', 'data/nerverkar.js', 'data/regioner.js', 'data/stamme.js', 'data/hjertelunge.js', 'data/organer.js', 'data/spinalnerver.js', 'data/baevsener.js', 'data/sprog.js', 'data/tunge.js', 'data/spalteholz.js', 'data/cunningham.js', 'data/sobotta.js', 'data/sygepleje.js', 'data/cabot.js', 'data/nci.js', 'data/sygepleje-praksis.js', 'data/sygepleje-praksis2.js', 'data/ergo-haand.js', 'data/ergo-ergonomi.js', 'data/ergo-aktivitet.js', 'data/straale-behandling.js', 'data/studieteknik.js', 'data/journalfoering.js', 'data/holdtraening.js', 'data/testpraksis.js', 'data/patientcases.js', 'data/dagens.js', 'data/lommekort.js', 'data/samtaler.js', 'data/proeve.js', 'proeve.js', 'data/program.js', 'program.js', 'data/ansigter.js', 'data/kilder.js', 'img/a-b1.svg', 'img/a-b2.svg', 'img/a-kg1.svg', 'img/a-kg2.svg', 'img/a-kg3.svg', 'img/a-kg4.svg', 'img/a-km1.svg', 'img/a-km2.svg', 'img/a-km3.svg', 'img/a-km4.svg', 'img/a-ku1.svg', 'img/a-ku2.svg', 'img/a-ku3.svg', 'img/a-ku4.svg', 'img/a-mg1.svg', 'img/a-mg2.svg', 'img/a-mg3.svg', 'img/a-mg4.svg', 'img/a-mm1.svg', 'img/a-mm2.svg', 'img/a-mm3.svg', 'img/a-mm4.svg', 'img/a-mu1.svg', 'img/a-mu2.svg', 'img/a-mu3.svg', 'img/fl-samtale.svg', 'img/fl-program.svg', 'img/fl-eksamen.svg', 'img/fl-lommekort.svg', 'img/fl-test.svg', 'img/fl-vitale.svg', 'img/fl-ring.svg', 'img/fl-seng.svg', 'img/fl-forflyt.svg', 'img/fl-anderledes.svg', 'img/fl-haender.svg', 'img/fl-koekken.svg', 'img/fl-haand.svg', 'img/fl-skrivebord.svg', 'img/fl-undersoeg.svg', 'img/fl-akut.svg', 'img/fl-roentgen.svg', 'img/fl-scanner.svg', 'img/fl-dosis.svg', 'img/fl-snit.svg', 'img/fl-lab.svg', 'img/fl-blod.svg', 'img/fl-svar.svg', 'img/fl-celler.svg', 'data/traeningslaere.js', 'data/undervisning.js', 'samtale.js', 'data/sygeplejebilleder.js', 'data/klinisk-undersoegelse.js', 'dybde-oe.js', 'dybdekort.js', 'dybde-ue.js', 'dybde-st.js', 'img/d-plexus-brachialis.svg', 'img/d-blodets-vej.svg', 'img/d-knae-ledbaand.svg', 'img/d-myotomer.svg', 'img/sp-albueled.webp', 'img/sp-baekkenbund.webp', 'img/sp-baekkenmuskler.webp', 'img/sp-baekkenorganer.webp', 'img/sp-fodled.webp', 'img/sp-gluteal-nerver.webp', 'img/sp-hofteled.webp', 'img/sp-knae-bag.webp', 'img/sp-knae-for.webp', 'img/sp-knae-snit.webp', 'img/sp-rotatorcuff-bag.webp', 'img/sp-rotatorcuff-for.webp', 'img/sp-skulderled.webp', 'img/d-retninger.svg', 'img/d-organer.svg', 'img/d-spinalnerve.svg', 'img/d-hjerte.svg', 'img/d-lunger.svg', 'img/d-hovedhals.svg', 'img/d-rygsoejle2.svg', 'img/d-thorax.svg', 'img/d-bugvaeg.svg', 'data/straaling.js', 'data/billeddiag.js', 'data/snitanatomi.js', 'data/nuklear.js', 'data/credits.js', 'data/servier.js', 'synopsis.js', 'mundtlig.js', 'ai.js', 'ordliste.js', 'tutor.js', 'grupper.js',
  'vendor/jszip.min.js', 'vendor/fonts/fonts.css?v=84', 'vendor/fonts/fraunces-latin-400-italic.woff2', 'vendor/fonts/fraunces-latin-500-italic.woff2', 'vendor/fonts/fraunces-latin-500-normal.woff2', 'vendor/fonts/fraunces-latin-600-normal.woff2', 'vendor/fonts/fraunces-latin-ext-400-italic.woff2', 'vendor/fonts/fraunces-latin-ext-500-italic.woff2', 'vendor/fonts/fraunces-latin-ext-500-normal.woff2', 'vendor/fonts/fraunces-latin-ext-600-normal.woff2', 'vendor/fonts/ibm-plex-sans-latin-400-normal.woff2', 'vendor/fonts/ibm-plex-sans-latin-500-normal.woff2', 'vendor/fonts/ibm-plex-sans-latin-600-normal.woff2', 'vendor/fonts/ibm-plex-sans-latin-ext-400-normal.woff2', 'vendor/fonts/ibm-plex-sans-latin-ext-500-normal.woff2', 'vendor/fonts/ibm-plex-sans-latin-ext-600-normal.woff2', 'manifest.webmanifest', 'ikoner/ikon.svg', 'ikoner/hi/skeleton.svg', 'ikoner/hi/heart-organ.svg', 'ikoner/hi/lungs.svg', 'ikoner/hi/neurology.svg', 'ikoner/hi/nerve.svg', 'ikoner/hi/stomach.svg', 'ikoner/hi/kidneys.svg', 'ikoner/hi/ear.svg', 'ikoner/ikon-192.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SKAL)).catch(() => {}));
  self.skipWaiting();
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
  // Cachenavnet skiftes ved hver udgivelse, så gamle kopier ryger med.
  if (/\/(img|3d|vendor)\//.test(new URL(req.url).pathname)) {
    e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const kopi = res.clone(); caches.open(CACHE).then(c => c.put(req, kopi)); }
      return res;
    })));
    return;
  }
  e.respondWith(
    fetch(req, { cache: 'no-cache' }).then(res => {
      if (res.ok) { const kopi = res.clone(); caches.open(CACHE).then(c => c.put(req, kopi)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true })
      .then(hit => hit || (req.mode === 'navigate' ? caches.match('app.html') : Response.error())))
  );
});
