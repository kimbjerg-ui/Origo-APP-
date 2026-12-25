// Origo · Rene Origo: styrer, hvad der vises, når config.js har variant: 'ren'.
// I beta-varianten (standard) gør filen ingenting, og alt vises som før.
// Sæt et kapitel til true, når dets tekster, figurer og kilder er afklaret i rettighedsoversigten.
// Hold styr på hver ændring i oversigten, så den og denne fil siger det samme.
OB.REN = {
  kapitler: {
    cellebiologi: true, // egne tekster og tegninger, ingen eksterne kilder
    klinfys: true, // egne tekster og tegning
    biomekanik: true, // egne tekster og tre egne tegninger, ingen eksterne kilder
    oevelser: true, // egne tekster og tolv egne streg-tegninger, ingen eksterne kilder
    biokemi: true, // egne tekster og tre egne tegninger, ingen eksterne kilder
    hygiejne: true, // egne tekster og tre egne tegninger, faglig reference (WHO, SSI), intet kopieret
    ergohaand: true, ergonomi: true, aktivitetsanalyse: true, hjaelpemidler: true, // egne tekster og tegninger, ingen doser
    straalebehandling: true, // egne tekster og tegninger, ingen doser
    studieteknik: true, // egne tekster og tegninger, intet kopieret
    testpraksis: true, // kendte test i egne ord, egne tegninger; ingen beskyttede skemaer; bør gennemses af fagpersoner
    patientcases: true, // opdigtede cases, egne tekster; bør gennemses af en fagperson fra hvert fag
    traeningslaere: true, // egne tekster og tegninger; tal er offentlige anbefalinger med kilde (Sundhedsstyrelsen, WHO, ACSM, Cochrane); bør gennemses af fysioterapeut
    vaevgreb: true, // egne tekster og tegninger, intet skolemateriale, ingen doser eller tal for tryk; bør gennemses af fysioterapeut
    undervisning: true, // egne tekster og tegninger, kendte teorier i egne ord, ingen doser; bør gennemses af fysioterapeut og underviser
    holdtraening: true, // egne tekster og tegninger, ingen tal eller doser; bør gennemses af fysioterapeut
    journalfoering: true, // egne tekster og tegninger, intet kopieret; regler bør tjekkes af fagperson
    sygeplejepraksis2: true, // egne tekster og tre egne tegninger (vener, smerteskala, tryksår), ingen doser
    sygeplejepraksis: true, // egne tekster og tre egne tegninger (pulspunkter, injektionssteder, lejring), ingen doser
    klinundersoegelse: true, // egne tekster, Cabot 1912, ingen doser
    sygeplejebilleder: true, // egne tekster og egne tegninger (gen/sygepleje.py), ingen doser, jf. RETTIGHEDER.md
    forflytning: true, // egne tekster og tre egne tegninger, faglig reference (Arbejdstilsynet), intet kopieret
    mikrobiologi: true, // egne tekster og tre egne tegninger, intet kopieret (OpenStax er CC BY-NC-SA og bruges ikke)
    nervesystem: true, // egne tekster og tre egne tegninger, intet kopieret
    radpraksis: true, // egne tekster, ingen doser eller tegninger; bør gennemses af radiograf
    ergopraksis: true, // egne tekster, ingen doser eller tegninger; bør gennemses af ergoterapeut
    sygecases: true, // egne tekster, ingen doser; bør gennemses af sygeplejerske
    sosudelegation: true, // egne tekster, ingen doser; bør gennemses af SOSU-lærer eller sygeplejerske
    livetsafslutning: true, // egne tekster, ingen doser; bør gennemses af SOSU-lærer eller sygeplejerske
    kroprum: true, // egne tekster; bør gennemses af anatomi-underviser
    thoraxbilleder: true, // egne tekster; bør gennemses af underviser
    anamnese: true, // egne tekster; bør gennemses af underviser
    hovedhals: true, // egne tekster og fire egne tegninger (gen/hovedhals.py); bør gennemses af anatomi-underviser
    cellelivdod: true, // egne tekster; bør gennemses af underviser
    armrum: true, // egne tekster; bør gennemses af anatomi-underviser
    idraetspraksis: true, // egne tekster; bør gennemses af underviser i idræt
    skadesundersoegelse: true, // egne tekster; bør gennemses af underviser
    vaevheling: true, // egne tekster, ingen behandlingsråd; bør gennemses af underviser
    icf: true, // egne tekster og cases; bør gennemses af underviser
    sosupraksis: true, // egne tekster, ingen doser; bør gennemses af SOSU-lærer eller sygeplejerske
    sygeplejeproces: true, // egne tekster, ingen doser eller tegninger; bør gennemses af sygeplejerske
    sygdomsforloeb: true, // egne tekster, ingen doser eller tegninger; bør gennemses af sygeplejerske
    opsporing: true, // egne tekster, ingen tegninger; pointgrænser kontrolleret mod NEWS2 (Royal College of Physicians); bør gennemses af sygeplejerske
    vitale: true, // egne tekster og tre egne tegninger, intet kopieret
    nyrehormon: true, // egne tekster og fire egne tegninger, faktatjek mod NIDDK, Sundhed.dk og Lex, intet kopieret
    psykologi: true, // egne tekster og fire egne tegninger, almindeligt kendte modeller i egne ord, intet kopieret
    etikjura: true, // egne tekster, faktatjekket mod sundhedsloven, sundhed.dk og borger.dk; regler ændrer sig
    evidens: true, // egne tekster og tegninger, almindeligt kendte begreber, intet kopieret
    folkesundhed: true, // egne tekster og tegninger, faktatjekket mod Sundhedsstyrelsen og borger.dk; anbefalinger opdateres
    genetik: true, // egne tekster og tegninger, faktatjekket mod NHGRI og CDC, intet kopieret
    akut: true, // egne tekster og tegninger efter ERC 2025 / Dansk Råd for Genoplivning; erstatter ikke kursus
    ernaering: true, // egne tekster og tegninger, faktatjekket mod Fødevarestyrelsen, NNR 2023 og Sundhedsstyrelsen, intet kopieret
    blodimmun: true, // egne tekster og tegninger, faktatjekket mod Sundhed.dk og Lex, intet kopieret
    kemi: true, // egne tekster og tegninger, faktatjekket mod Sundhed.dk (blodets pH), intet kopieret
    labteknik: true, // egne tekster og tegninger, faktatjekket mod Sundhed.dk og Ugeskrift for Læger, intet kopieret
    haemostase: true, // egne tekster og tegninger, faktatjekket mod Lex og Sundhed.dk, intet kopieret
    straaling: true, // egne tekster og tegninger, faktatjekket mod Lex og strålebeskyttelsesloven, intet kopieret
    billeddiag: true, // egne tekster og tegninger, faktatjekket mod Lex og Sundhed.dk, intet kopieret
    snitanatomi: true, // egne tekster og tegninger
    skelet: true, // egne tekster og tegninger, skrevet fra bunden uden skolemateriale; jf. RETTIGHEDER.md
    led: true, // egne tekster, skrevet fra bunden uden skolemateriale, jf. RETTIGHEDER.md
    muskler: true, // egne tekster, skrevet fra bunden uden skolemateriale, jf. RETTIGHEDER.md
    nerverkar: true, // egne tekster, skrevet fra bunden uden skolemateriale, jf. RETTIGHEDER.md
    tunge: true, // egne tekster og egne vektortegninger, jf. RETTIGHEDER.md
    sprog: true, // egne tekster og egen tegning, jf. RETTIGHEDER.md
    baevsener: true, // egne tekster, jf. RETTIGHEDER.md
    organer: true, spinalnerver: true, // egne tekster og AI-figurer, jf. RETTIGHEDER.md
    hjertelunge: true, // egne tekster og AI-figurer, jf. RETTIGHEDER.md
    stamme: true, // egne tekster og AI-figurer, jf. RETTIGHEDER.md
    regioner: true, // egne tekster, skrevet fra bunden uden skolemateriale, jf. RETTIGHEDER.md
    nuklear: true, // egne tekster og tegninger
    kredslob: true, // egne tekster og diagrammer, Gray (offentligt domæne), jf. RETTIGHEDER.md
    fysiologi: true, // egne tekster og diagrammer, Gray (offentligt domæne)
    patologi: true, // egne tekster og diagrammer, intet kopieret
    fordoejelse: true, // egne tekster og diagrammer, intet kopieret
    farmakologi: true, // egne tekster, ingen doser, links til Medicin.dk som henvisning
    // bevaegelser: false, knogler: false, skulder: false, albue: false, hofte: false, fod: false, ryg: false,
  },
  d3: true,        // true: 3D-modeller og anatomi-quiz virker, selv om kapitlerne er skjult (bruger kun deres strukturlister, ingen kapiteltekst)
  gray: true,      // Gray's Anatomy (1918), offentligt domæne. Tjekket 10. dec. 2026: alle plancher gennemset, stikprøve mod Gray fig. 235. Se RETTIGHEDER.md.
  openstax: false  // OpenStax-figurer: true, når de er tjekket mod bogens kreditliste
};
(function () {
  const C = window.OVB_CONFIG || (window.OVB_CONFIG = {}), R = OB.REN;
  if (C.variant !== 'ren') return;
  // Holdkode: er den godkendt på denne enhed (se #hold i app.js), vises anatomikapitlerne og eksamensstoffet fra betaen også.
  let hold = false; try { hold = localStorage.getItem('origo-hold') === '1'; } catch (e) {}
  C.hold = hold;
  if (hold) { for (const k of OB.KAPITLER) if (R.kapitler[k.id] !== true) k.hold = true; return; }
  C.kpMateriale = false;
  for (const k of OB.KAPITLER) if (R.kapitler[k.id] !== true) { k.skjult = true; if (R.d3 && k.r3d) k.kun3d = true; }
  for (const [id, p] of Object.entries(OB.PLANCHER)) {
    if (p.sv) continue;
    if (p.os ? !R.openstax : (!p.src && !R.gray)) delete OB.PLANCHER[id];
  }
  // Fodnoten må kun nævne kilder, der faktisk vises i den rene variant.
  const skjulNav = () => {
    document.querySelectorAll('a[href="#eksamen"]').forEach(a => a.remove());
    if (!R.openstax) document.querySelectorAll('.kr-os').forEach(e => e.remove());
    if (!R.gray) document.querySelectorAll('.kr-gray').forEach(e => e.remove());
  };
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', skjulNav) : skjulNav();
})();
