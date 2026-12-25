// Origo · hvilket ansigt (img/a-…svg, tegnet af gen/ansigter.py) de opdigtede personer har. Kun pynt: står en person ikke her, vises der intet ansigt.
(function () {
  const m = s => Object.fromEntries(s.trim().split(/\s+/).map(x => x.split(':')));
  OB.ANSIGT = {
    dagens: m(`pc1:kg1 pc2:mg3 pc3:mm4 pc4:kg4 pc5:kg2 pc6:km1 ankel:ku3 foeling:mm3 haemolyse:km2 skelsaettende:mg1 akilles:mm2 neglekt:kg4 appendicit:mu2 dvt:ku4 mi:kg2 skulder:mm3 jernmangel:km4 cauda:mm1 braend:ku1 parkinson:mg4 anafylaksi:mu3 tommel:kg3 nyresten:mm2 id:kg1 astma:ku2 hoved:ku1 pyelo:km3 gravid:ku3 lunge:mg2 fold:kg1 reaktion:kg4 teddy:b1 ledninger:mg3 toblod:km2 dyrkning:mg1 pust:ku4
      hede:kg3 synke:mg4 mave:mg2 bump:mg3 kateter:mg1 pung:kg1 kaffe:mg4 energi:km2 mus:mu1 bad:kg2 haenger:mu2 larm:b1 venflon:km4 forbinding:mm3 vaek:mg1 ryster:km3 sprit:mg4 nej:kg3
      tinding:kg4 gul:mm3 nakke:mu1 toerst:ku3 galop:km1 svimmel:km2 stille:mu3 baadben:mu2 kvarter:kg2 roer:mm1 solskoldet:km3 side:mg1 nat:mg3 tarm:kg4 fodsaar:mm3 pakning:mg4 mund:kg3 doer:kg1 vaeske:mg2 loeft:mg1 skinne:km4 bil:mg4 glider:mg3 stroemper:b2 fyldt:kg2 droparm:mm2 rejse:mm4
      i-loeber:mu3 i-hoved:ku1 i-energi:ku3 i-hjerte:mu2 i-plateau:mm4 i-talent:b1 i-test:mm3 i-varme:km1`),
    uge: m('emma:ku2 peter:mm2 nora:ku4 ali:mm1 karen:kg2 oliver:mu1 brian:mm3 bobby:mu3'),
    samtale: m('bange:ku4 vred:mm3 nikker:mg2 nejtak:kg3 hjem:kg1 doede:mm1 vaner:km3 tolk:km4 nysgerrig:kg4 oevelser:kg2 holdet:mg1 truer:mm4 uenige:ku1 gensvar:mu3'),
    anderledes: m('gerda:kg4 boerge:mg4 inger:kg2 svend:mg1 karen:kg3 ole:mg2'),
    hjem: m('edith:kg1 viggo:mg1 nadia:km1 kurt:mg3 sofie:ku2'),
    billedtjek: m('maja:ku1 hans:mg2 aase:km3 nikolaj:mm1 fatima:km1 emil:mu2 signe:km4 bo:mm2 oliver:b1 karla:kg3 leila:ku3'),
    labsvar: m('ole:mm3 sofie:b2 boerge:mg1 gerda:kg1 amir:mu1 lis:km2 poul:mg3 kontrol:ku2 torben:mm4 ruth:kg4'),
    undersoeg: m('mads:mu2 inge:kg1 thomas:mm2 lene:km4 jonas:mu3 kirsten:kg2 hans:mg4 grethe:kg3'),
    program: m('lone:km2 ejnar:mg3 omar:mm4 sara:ku1 nadja:ku2 hanne:kg4'),
    proeve: m('f-knae:mu2 f-fald:kg1 f-ryg:mm2 s-sepsis:kg4 s-hofte:mg1 s-kol:kg3 o-mad:mg2 o-bad:kg2 o-piller:mg4 e-koekken:mm3 e-tommel:km2 e-skole:b1 m-bryst:mg1 m-mave:ku4 m-traet:km3 r-thorax:km1 r-kontrast:mg3 r-mr:ku3 b-blod:km2 f-slag:mm3 f-artrose:kg2 f-kol:mg2 s-diabetes:mm4 s-tryksaar:kg1 s-sidste:kg4 o-gulv:mg4 o-vred:mg3 o-ensom:kg3 e-traet:ku1 e-komfur:mg1 e-sover:km4 m-aande:km3 m-bevidst:mm2 m-hoved:km1 r-traume:ku3 r-brystvaeg:kg2 r-barn:b2 b-ekg:mg1 b-dyrk:mg2 b-celler:km2 i-saeson:km3 i-knae:ku2 i-skole:b2 i-begynder:mm3 i-maraton:km4 i-test2:mm2')
  };
  // Lommekortenes små billeder er forsidens felter (img/fl-…svg).
  OB.LOMMEB = m('isbar:ring abcde:akut slag:anderledes haender:haender hvem:lommekort smerte:vitale forstaaet:samtale gensvar:samtale laerfra:program faldet:forflyt anderledes:anderledes delir:anderledes gang:test vaelgtest:test aktivitet:koekken tryk:seng foermr:scanner foerct:roentgen blodproeve:blod maerkeligt:svar samtale:undersoeg');
})();
