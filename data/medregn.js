// Origo · Medicinregning: seksten opgavetyper med opdigtede tal. Egne opgaver og egne tekster, dansk og engelsk skrevet samlet.
// Facit og fejlsvar regnes ud af kode, aldrig af AI. Lægemidler nævnes ikke ved navn, så ingen tager tallene for en rigtig dosis.
// Skal godkendes af en sygeplejerske eller underviser i medicinregning, før den bruges bredt, se GENNEMSYN.md.
(function () {
  // T(da, en) vælger sprog, f(tal) skriver tallet med det rigtige komma, v(liste) vælger et tilfældigt element.
  const ren = x => Math.round(x * 1e9) / 1e9;
  const helt = x => Math.abs(x - Math.round(x)) < 1e-9;
  const dec = (x, n) => helt(x * 10 ** n);
  // Træk tal, til de passer sammen (fx giver et pænt svar).
  const VOL = [100, 150, 200, 250, 300, 400, 450, 500, 600, 750, 800, 900, 1000, 1200, 1500, 2000];
  const find = (lav, god) => { for (let i = 0; i < 5000; i++) { const o = lav(); if (god(o)) return o; } throw new Error('medregn: ingen tal passer'); };

  // Et glas med det hele og en dråbe, der viser, hvad der er i 1 ml.
  const glas = (T, ml, alt, en) => ({ k: 'glas', a: alt, i: T(`i ${ml.toLocaleString('da-DK')} ml`, `in ${ml.toLocaleString('en-GB')} ml`), en, t: T('i 1 ml', 'in 1 ml') });

  OB.MEDFEJL = {
    ombyt: ['Du har byttet om på tallene|You swapped the numbers', 'Begynd med det, patienten skal have. Del det med det, der er i hver tablet eller milliliter.|Start with what the patient needs. Divide it by what is in each tablet or millilitre.'],
    gange: ['Du gangede, hvor du skulle dele|You multiplied where you should divide', 'Spørg dig selv: Hvor mange gange går det ene tal op i det andet?|Ask yourself: how many times does one number go into the other?'],
    enhed: ['En enhed er ikke regnet om|A unit was not converted', 'Få alle tal i samme enhed, før du regner.|Get all numbers into the same unit before you calculate.'],
    retning: ['Du regnede den forkerte vej|You converted the wrong way', 'Går du til en mindre enhed, bliver tallet større. Går du til en større enhed, bliver tallet mindre.|Going to a smaller unit makes the number larger. Going to a larger unit makes it smaller.'],
    komma: ['Kommaet står et forkert sted|The decimal point is in the wrong place', 'Cifrene er rigtige. Tæl nullerne igen, for den fejl gør dosis mindst ti gange forkert.|The digits are right. Count the zeros again, because this error makes the dose at least ten times wrong.'],
    doser: ['Du glemte at dele på antal doser|You forgot to divide by the number of doses', 'Du har regnet med hele døgnet. Opgaven spørger om én dosis.|You used the whole day. The question asks for one dose.'],
    vaegt: ['Du glemte patientens vægt|You forgot the patient’s weight', 'mg/kg betyder mg for hvert kilo. Gang derfor med vægten først.|mg/kg means mg for every kilo. Multiply by the weight first.'],
    procent: ['Du har ikke lavet procent om|You did not convert the percentage', '1 % er 1 g i 100 ml. Det er det samme som 10 mg/ml.|1% is 1 g in 100 ml. That is the same as 10 mg/ml.'],
    ialt: ['Du har forvekslet to mængder|You mixed up two volumes', 'Se efter, om opgaven spørger om den samlede mængde eller kun om det, der skal tilsættes.|Check whether the question asks for the total volume or only what must be added.'],
    tid: ['Timer og minutter er blandet sammen|Hours and minutes are mixed up', 'Der er 60 minutter på en time. Se, hvilken tid svaret skal være i.|There are 60 minutes in an hour. Check which time unit the answer needs.'],
    draaber: ['Du glemte at regne om til dråber|You forgot to convert to drops', 'Her er 1 ml det samme som 20 dråber.|Here 1 ml is the same as 20 drops.'],
    gentag: ['Du glemte, hvor mange gange i døgnet|You forgot how many times a day', 'Gang én dosis med antal gange. Så ved du, hvad der bruges på et døgn.|Multiply one dose by the number of times. Then you know what is used in a day.'],
    tal: ['Du tog et forkert tal|You picked the wrong number', 'Regnemåden kan være rigtig, men et af tallene hører ikke til dette trin. Læs ordinationen og etiketten igen.|The method may be right, but one of the numbers does not belong in this step. Read the prescription and the label again.'],
    gange2: ['Du delte, hvor du skulle gange|You divided where you should multiply', 'Her gælder dosis for hvert kilo. Flere kilo giver en større dosis.|Here the dose is for every kilo. More kilos give a larger dose.'],
    videre: ['Du er regnet et trin for langt|You went one step too far', 'Tallet er rigtigt til næste trin. Læs, hvad der bliver spurgt om her.|The number is right for the next step. Read what this step asks for.'],
    enhedmg: ['Du svarede i mg|You answered in mg', 'Mængden i mg er rigtig, men her skal du tælle tabletter.|The amount in mg is right, but here you must count tablets.'],
    halvvejs: ['Du er halvvejs|You are halfway', 'Mellemregningen er rigtig, men der mangler et trin. Læs igen, hvad der bliver spurgt om.|Your intermediate result is right, but one step is missing. Read again what the question asks for.'],
    afrund: ['Rigtigt regnet, men husk at afrunde|Correctly calculated, but remember to round', 'Du kan ikke tælle en del af en dråbe. Svaret skal være et helt tal.|You cannot count part of a drop. The answer must be a whole number.'],
    enhedvalg: ['Tallet er rigtigt, men enheden er forkert|The number is right, but the unit is wrong', 'Et tal uden den rigtige enhed kan give en forkert dosis. Begge dele skal passe.|A number without the right unit can give a wrong dose. Both must be right.'],
    andet: ['Ikke rigtigt endnu|Not right yet', 'Skriv det ned: Hvad skal jeg finde, hvad ved jeg, og er enhederne ens?|Write it down: what must I find, what do I know, and are the units the same?']
  };

  // Hver type: id, navn, kort forklaring, metode (hjælp før svaret), og lav(svær, T, f, v), som giver én opgave.
  // Opgaven: q tekst, ved [[navn, værdi]], svar, enh [rigtig enhed, forkerte...], trin [udregning], tjek (kan det passe?), fejl [[værdi, fejltype]], fig (tegning), rund (svaret afrundes).
  OB.MEDREGN = [
    { id: 'enhed', navn: 'Enheder|Units', kort: 'Gram, milligram og mikrogram|Grams, milligrams and micrograms',
      metode: '1 g er 1.000 mg, og 1 mg er 1.000 mikrogram. Til en mindre enhed ganger du med 1.000. Til en større enhed deler du med 1.000.|1 g is 1,000 mg, and 1 mg is 1,000 micrograms. To a smaller unit, multiply by 1,000. To a larger unit, divide by 1,000.',
      lav(s, T, f, v) {
        const mik = T('mikrogram', 'micrograms');
        const x = v(s ? [5, 10, 15, 25, 50, 75, 100, 125, 150, 200, 250, 300, 400, 500, 600, 750, 800, 1200, 1250, 1500, 2500] : [0.05, 0.1, 0.125, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.5, 0.6, 0.75, 0.8, 1.2, 1.25, 1.5, 1.75, 2, 2.5, 3]);
        const [fra, til, ned] = v(s ? [[mik, 'mg', 0], ['mg', 'g', 0], ['ml', 'l', 0]] : [['mg', mik, 1], ['g', 'mg', 1], ['l', 'ml', 1]]);
        const svar = ren(ned ? x * 1000 : x / 1000);
        return { q: T(`Lav ${f(x)} ${fra} om til ${til}.`, `Convert ${f(x)} ${fra} to ${til}.`), ved: [[T('Du har', 'You have'), `${f(x)} ${fra}`]], svar, enh: til === 'l' || til === 'ml' ? [til, fra] : [til, ...['g', 'mg', mik].filter(e => e !== til)],
          trin: [`1 ${ned ? fra : til} = ${f(1000)} ${ned ? til : fra}`, `${f(x)} ${ned ? '×' : '÷'} ${f(1000)} = ${f(svar)} ${til}`],
          tjek: ned ? T(`${til} er en mindre enhed, så tallet skal blive større.`, `${til} is a smaller unit, so the number must get larger.`) : T(`${til} er en større enhed, så tallet skal blive mindre.`, `${til} is a larger unit, so the number must get smaller.`),
          fejl: [[ned ? x / 1000 : x * 1000, 'retning']], fig: { k: 'trappe', trin: /l$/.test(til) && /l$/.test(fra) ? ['l', 'ml'] : ['g', 'mg', mik], fra, til, a: `${f(x)} ${fra}`, b: `${f(svar)} ${til}` } };
      } },
    { id: 'tablet', navn: 'Tabletter|Tablets', kort: 'Hvor mange skal patienten have?|How many does the patient need?',
      metode: 'Antal tabletter = det, patienten skal have ÷ det, der er i hver tablet.|Number of tablets = what the patient needs ÷ what is in each tablet.',
      lav(s, T, f, v) {
        const st = v(s ? [100, 200, 250, 300, 400, 500, 600, 750, 1000] : [2, 5, 10, 15, 20, 25, 30, 40, 50, 75, 80, 100, 150, 200, 250, 300, 400, 500]), a = v([0.5, 1.5, 2, 2.5, 3, 4]), d = ren(s ? a * st / 1000 : a * st);
        const mg = s ? d * 1000 : d, svar = ren(mg / st), de = s ? 'g' : 'mg', tab = T('tabletter', 'tablets');
        return { q: T(`Patienten skal have ${f(d)} ${de}. Hver tablet indeholder ${f(st)} mg${helt(svar) ? '' : ' og kan deles i to'}. Hvor mange tabletter skal patienten have?`, `The patient needs ${f(d)} ${de}. Each tablet contains ${f(st)} mg${helt(svar) ? '' : ' and can be split in two'}. How many tablets does the patient need?`),
          ved: [[T('Skal have', 'Needs'), `${f(d)} ${de}`], [T('I hver tablet', 'In each tablet'), `${f(st)} mg`]], svar, enh: [tab, 'mg', 'ml'],
          trin: [...(s ? [`${f(d)} g = ${f(mg)} mg`] : []), `${f(mg)} mg ÷ ${f(st)} mg = ${f(svar)} ${tab}`],
          tjek: T(`${f(svar)} × ${f(st)} mg = ${f(mg)} mg. Det er det, patienten skal have.`, `${f(svar)} × ${f(st)} mg = ${f(mg)} mg. That is what the patient needs.`),
          fejl: [...(s ? [[d / st, 'enhed'], [st / d, 'enhed']] : []), [st / mg, 'ombyt'], [st * mg, 'gange']], fig: { k: 'tab', n: svar, l: `${f(st)} mg` } };
      } },
    { id: 'flydende', navn: 'Flydende medicin|Liquid medicine', kort: 'Fra milligram til milliliter|From milligrams to millilitres',
      metode: 'Mængde i ml = dosis ÷ styrke. Styrken fortæller, hvor meget der er i hver milliliter.|Volume in ml = dose ÷ strength. The strength tells you how much is in each millilitre.',
      lav(s, T, f, v) {
        const mik = T('mikrogram', 'micrograms');
        const [d, st] = s ? find(() => { const a = v([0.1, 0.2, 0.25, 0.4, 0.5, 1, 2]); return [ren(a * v([0.5, 1.5, 2, 2.5, 3, 4, 5, 6]) * 1000), a]; }, ([d]) => helt(d)) : find(() => { const a = v([2, 4, 5, 8, 10, 15, 20, 25, 30, 40, 50, 60, 80, 100]); return [ren(a * v([0.5, 0.8, 1.5, 2, 2.5, 3, 4, 5, 6, 7.5, 8])), a]; }, ([d]) => dec(d, 1));
        const mg = s ? d / 1000 : d, svar = ren(mg / st), de = s ? mik : 'mg';
        return { q: T(`Patienten skal have ${f(d)} ${de} af et flydende lægemiddel. Styrken er ${f(st)} mg/ml. Hvor mange milliliter skal patienten have?`, `The patient needs ${f(d)} ${de} of a liquid medicine. The strength is ${f(st)} mg/ml. How many millilitres does the patient need?`),
          ved: [[T('Skal have', 'Needs'), `${f(d)} ${de}`], [T('Styrke', 'Strength'), `${f(st)} mg/ml`]], svar, enh: ['ml', 'mg', 'mg/ml'],
          trin: [...(s ? [`${f(d)} ${mik} = ${f(mg)} mg`] : []), `${f(mg)} mg ÷ ${f(st)} mg/ml = ${f(svar)} ml`],
          tjek: T(`I ${f(svar)} ml er der ${f(svar)} × ${f(st)} mg = ${f(mg)} mg.`, `In ${f(svar)} ml there are ${f(svar)} × ${f(st)} mg = ${f(mg)} mg.`),
          fejl: [...(s ? [[d / st, 'enhed'], [d * st, 'enhed']] : []), [st / mg, 'ombyt'], [st * mg, 'gange']], fig: { k: 'sproejte', n: svar } };
      } },
    { id: 'vaegt', navn: 'Dosis efter vægt|Dose by weight', kort: 'mg pr. kg, delt på flere doser|mg per kg, split into doses',
      metode: 'Gang med vægten først. Så har du dosis for hele døgnet. Del derefter med antal doser.|Multiply by the weight first. That gives the dose for the whole day. Then divide by the number of doses.',
      lav(s, T, f, v) {
        const st = s ? v([25, 50, 100]) : 0;
        const [a, kg, n] = find(() => [v([5, 10, 15, 20, 30, 50]), v([8, 12, 16, 20, 24, 30]), v([2, 3, 4])], ([a, kg, n]) => { const x = a * kg / n; return helt(x) && x <= 500 && (!s || (dec(x / st, 1) && x / st >= 0.5 && x / st <= 15)); });
        const dg = a * kg, d = dg / n, svar = ren(s ? d / st : d);
        return { q: T(`Et barn på ${kg} kg skal have ${a} mg/kg pr. døgn, fordelt på ${n} lige store doser. ${s ? `Styrken er ${st} mg/ml. Hvor mange milliliter` : 'Hvor mange milligram'} skal barnet have pr. dosis?`, `A child weighing ${kg} kg needs ${a} mg/kg per day, split into ${n} equal doses. ${s ? `The strength is ${st} mg/ml. How many millilitres` : 'How many milligrams'} does the child need per dose?`),
          ved: [[T('Vægt', 'Weight'), `${kg} kg`], [T('Pr. døgn', 'Per day'), `${a} mg/kg`], [T('Doser', 'Doses'), String(n)], ...(s ? [[T('Styrke', 'Strength'), `${st} mg/ml`]] : [])], svar, enh: s ? ['ml', 'mg', 'mg/kg'] : ['mg', 'mg/kg', 'ml'],
          trin: [T(`${a} mg/kg × ${kg} kg = ${f(dg)} mg pr. døgn`, `${a} mg/kg × ${kg} kg = ${f(dg)} mg per day`), T(`${f(dg)} mg ÷ ${n} = ${f(d)} mg pr. dosis`, `${f(dg)} mg ÷ ${n} = ${f(d)} mg per dose`), ...(s ? [`${f(d)} mg ÷ ${st} mg/ml = ${f(svar)} ml`] : [])],
          tjek: s ? T(`${f(svar)} ml × ${st} mg/ml = ${f(d)} mg pr. dosis.`, `${f(svar)} ml × ${st} mg/ml = ${f(d)} mg per dose.`) : T(`${n} doser på ${f(d)} mg giver ${f(dg)} mg på et døgn.`, `${n} doses of ${f(d)} mg give ${f(dg)} mg in a day.`),
          fejl: s ? [[dg / st, 'doser'], [d, 'halvvejs'], [a / n / st, 'vaegt'], [d * st, 'gange']] : [[dg, 'doser'], [a / n, 'vaegt'], [a, 'vaegt'], [dg * n, 'gange']], fig: { k: 'blok', n, l: `${f(d)} mg` } };
      } },
    { id: 'procent', navn: 'Procent|Percentages', kort: 'Hvad betyder 2 % i mg/ml?|What does 2% mean in mg/ml?',
      metode: '1 % er 1 g i 100 ml, og det er 10 mg/ml. Gang derfor procenten med 10 for at få mg/ml. Skal du den anden vej, deler du med 10.|1% is 1 g in 100 ml, which is 10 mg/ml. So multiply the percentage by 10 to get mg/ml. To go the other way, divide by 10.',
      lav(s, T, f, v) {
        const p = v([0.1, 0.2, 0.25, 0.3, 0.45, 0.5, 0.75, 0.9, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 7.5, 8, 10, 12, 15, 20, 25, 30, 40, 50]), V = v([5, 10, 20, 25, 50, 100, 200, 250]), st = ren(p * 10), svar = s ? ren(st * V) : st;
        if (!s && v([0, 1])) return { q: T(`Styrken er ${f(st)} mg/ml. Hvor mange procent er det?`, `The strength is ${f(st)} mg/ml. What percentage is that?`), ved: [[T('Styrke', 'Strength'), `${f(st)} mg/ml`]], svar: p, enh: ['%', 'mg/ml', 'g'],
          trin: [T(`10 mg/ml = 1 %`, `10 mg/ml = 1%`), `${f(st)} ÷ 10 = ${f(p)} %`], tjek: T('Styrken i mg/ml skal altid være ti gange så stor som procenten.', 'The strength in mg/ml must always be ten times the percentage.'), fejl: [[st, 'procent'], [st * 10, 'procent']], fig: glas(T, 100, `${f(p)} g`, `${f(st)} mg`) };
        return { q: s ? T(`En opløsning er på ${f(p)} %. Hvor mange milligram er der i ${V} ml?`, `A solution is ${f(p)}%. How many milligrams are there in ${V} ml?`) : T(`En opløsning er på ${f(p)} %. Hvad er styrken i mg/ml?`, `A solution is ${f(p)}%. What is the strength in mg/ml?`),
          ved: [[T('Opløsning', 'Solution'), `${f(p)} %`], ...(s ? [[T('Mængde', 'Volume'), `${V} ml`]] : [])], svar, enh: s ? ['mg', 'g', 'mg/ml'] : ['mg/ml', 'g/ml', 'mg'],
          trin: [T(`${f(p)} % = ${f(p)} g i 100 ml = ${f(p * 1000)} mg i 100 ml`, `${f(p)}% = ${f(p)} g in 100 ml = ${f(p * 1000)} mg in 100 ml`), `${f(p * 1000)} mg ÷ 100 ml = ${f(st)} mg/ml`, ...(s ? [`${f(st)} mg/ml × ${V} ml = ${f(svar)} mg`] : [])],
          tjek: s ? T(`${f(svar)} mg fordelt på ${V} ml er ${f(st)} mg i hver milliliter.`, `${f(svar)} mg spread over ${V} ml is ${f(st)} mg in each millilitre.`) : T('Styrken i mg/ml skal altid være ti gange så stor som procenten.', 'The strength in mg/ml must always be ten times the percentage.'),
          fejl: s ? [[st, 'halvvejs'], [p * V, 'procent'], [p * V / 100, 'enhed']] : [[p, 'procent'], [p / 10, 'procent']], fig: glas(T, 100, `${f(p)} g`, `${f(st)} mg`) };
      } },
    { id: 'fortynding', navn: 'Fortynding|Dilution', kort: 'Gør en opløsning svagere|Make a solution weaker',
      metode: 'Mængden af lægemiddel er den samme før og efter. Find først, hvor mange mg du har. Del så med den styrke, du vil have.|The amount of medicine is the same before and after. First find how many mg you have. Then divide by the strength you want.',
      lav(s, T, f, v) {
        const [S1, k, V1] = find(() => [v([5, 10, 20, 25, 40, 50, 80, 100, 200]), v([2, 4, 5, 8, 10]), v([1, 2, 3, 4, 5, 10])], ([S1, k]) => dec(S1 / k, 2)), S2 = ren(S1 / k), mg = S1 * V1, tot = V1 * k, svar = s ? tot - V1 : tot;
        return { q: T(`Du har ${V1} ml med styrken ${f(S1)} mg/ml. Den skal fortyndes til ${f(S2)} mg/ml. ${s ? 'Hvor mange milliliter væske skal du tilsætte?' : 'Hvor mange milliliter bliver det i alt?'}`, `You have ${V1} ml with a strength of ${f(S1)} mg/ml. It must be diluted to ${f(S2)} mg/ml. ${s ? 'How many millilitres of fluid must you add?' : 'How many millilitres will there be in total?'}`),
          ved: [[T('Du har', 'You have'), `${V1} ml · ${f(S1)} mg/ml`], [T('Ny styrke', 'New strength'), `${f(S2)} mg/ml`]], svar, enh: ['ml', 'mg', 'mg/ml'],
          trin: [`${V1} ml × ${f(S1)} mg/ml = ${f(mg)} mg`, T(`${f(mg)} mg ÷ ${f(S2)} mg/ml = ${f(tot)} ml i alt`, `${f(mg)} mg ÷ ${f(S2)} mg/ml = ${f(tot)} ml in total`), ...(s ? [T(`${f(tot)} ml − ${V1} ml = ${f(svar)} ml, som skal tilsættes`, `${f(tot)} ml − ${V1} ml = ${f(svar)} ml to add`)] : [])],
          tjek: T(`Styrken bliver ${k} gange mindre, så mængden bliver ${k} gange større.`, `The strength becomes ${k} times smaller, so the volume becomes ${k} times larger.`),
          fejl: [[s ? tot : tot - V1, 'ialt'], [mg, 'halvvejs'], [V1 / k, 'ombyt']], fig: { k: 'to', a: V1, b: tot, la: [`${f(V1)} ml`, `${f(S1)} mg/ml`], lb: [`${f(tot)} ml`, `${f(S2)} mg/ml`] } };
      } },
    { id: 'hastighed', navn: 'Infusion i ml pr. time|Infusion in ml per hour', kort: 'Hvor hurtigt skal det løbe?|How fast should it run?',
      metode: 'Hastighed = mængde ÷ tid. Skal svaret være pr. time, skal tiden også være i timer.|Rate = volume ÷ time. If the answer is per hour, the time must be in hours too.',
      lav(s, T, f, v) {
        const [V, t] = s ? find(() => [v([50, 60, 75, 80, 100, 120, 125, 150, 200, 250, 300]), v([10, 12, 15, 20, 25, 30, 40, 45, 50])], ([V, t]) => helt(V * 60 / t) && V * 60 / t <= 600) : find(() => [v(VOL), v([2, 3, 4, 5, 6, 8, 10, 12, 24])], ([V, t]) => dec(V / t, 1) && V / t <= 500), svar = ren(s ? V * 60 / t : V / t), e = T('ml/time', 'ml/hour');
        return { q: T(`${f(V)} ml skal løbe ind på ${t} ${s ? 'minutter' : 'timer'}. Hvad er hastigheden i ml pr. time?`, `${f(V)} ml must run in over ${t} ${s ? 'minutes' : 'hours'}. What is the rate in ml per hour?`),
          ved: [[T('Mængde', 'Volume'), `${f(V)} ml`], [T('Tid', 'Time'), `${t} ${s ? 'min' : T('timer', 'hours')}`]], svar, enh: [e, T('ml/min', 'ml/min'), 'ml'],
          trin: s ? [`${f(V)} ml ÷ ${t} min = ${f(V / t)} ml/min`, `${f(V)} ml × 60 ÷ ${t} = ${f(svar)} ${e}`] : [`${f(V)} ml ÷ ${t} ${T('timer', 'hours')} = ${f(svar)} ${e}`],
          tjek: s ? T(`${t} minutter er under en time, så tallet skal være større end ${f(V)}.`, `${t} minutes is less than an hour, so the number must be larger than ${f(V)}.`) : T(`${t} timer × ${f(svar)} ml = ${f(V)} ml.`, `${t} hours × ${f(svar)} ml = ${f(V)} ml.`),
          fejl: s ? [[V / t, 'tid'], [V * t / 60, 'gange'], [V * t, 'gange'], [t / V, 'ombyt']] : [[V / t / 60, 'tid'], [V * t, 'gange'], [t / V, 'ombyt']], fig: { k: 'drop', L: [`${f(V)} ml`, `${t} ${s ? 'min' : T('timer', 'hours')}`, `${f(svar)} ${e}`] } };
      } },
    { id: 'draaber', navn: 'Infusion i dråber|Infusion in drops', kort: 'Dråber pr. minut|Drops per minute',
      metode: 'Lav milliliter om til dråber: gang med 20. Lav tiden om til minutter. Del så dråberne med minutterne.|Convert millilitres to drops: multiply by 20. Convert the time to minutes. Then divide the drops by the minutes.',
      lav(s, T, f, v) {
        const [V, t] = s ? find(() => [v([50, 75, 100, 125, 150, 200, 250, 300, 350, 400, 450, 500]), v([15, 20, 25, 30, 35, 40, 45, 50, 70, 75, 80, 90, 100, 110, 120, 140, 150])], ([V, t]) => V * 20 / t >= 10 && V * 20 / t <= 120) : find(() => [v([...VOL, 210, 240, 360, 480, 540, 630, 720, 840, 960, 1080]), v([2, 3, 4, 5, 6, 7, 8, 9, 10, 12])], ([V, t]) => helt(V / 3 / t) && V / 3 / t >= 10 && V / 3 / t <= 120), min = s ? t : t * 60, x = V * 20 / min, svar = Math.round(x), e = T('dråber/min', 'drops/min');
        return { q: T(`${f(V)} ml skal løbe ind på ${t} ${s ? 'minutter' : 'timer'}. 1 ml er 20 dråber. Hvor mange dråber pr. minut er det? Svar med et helt tal.`, `${f(V)} ml must run in over ${t} ${s ? 'minutes' : 'hours'}. 1 ml is 20 drops. How many drops per minute is that? Answer with a whole number.`),
          ved: [[T('Mængde', 'Volume'), `${f(V)} ml`], [T('Tid', 'Time'), `${t} ${s ? 'min' : T('timer', 'hours')}`], [T('1 ml', '1 ml'), T('20 dråber', '20 drops')]], svar, enh: [e, T('dråber/time', 'drops/hour'), T('ml/min', 'ml/min')],
          trin: [`${f(V)} ml × 20 = ${f(V * 20)} ${T('dråber', 'drops')}`, ...(s ? [] : [`${t} × 60 = ${f(min)} ${T('minutter', 'minutes')}`]), `${f(V * 20)} ÷ ${f(min)} = ${helt(x) ? f(x) : `${f(Math.round(x * 10) / 10)} ≈ ${svar}`} ${e}`],
          tjek: T('Kunne du tælle så mange dråber på et minut? Et svar på flere tusinde kan ikke passe.', 'Could you count that many drops in a minute? An answer in the thousands cannot be right.'),
          fejl: [...(helt(x) ? [] : [[x, 'afrund'], [Math.floor(x), 'afrund'], [Math.ceil(x), 'afrund']]), [V / min, 'draaber'], ...(s ? [] : [[V * 20 / t, 'tid'], [V / t, 'draaber']]), [V * 20, 'halvvejs']], rund: !helt(x), fig: { k: 'drop', L: [`${f(V)} ml = ${f(V * 20)} ${T('dråber', 'drops')}`, `${f(min)} min`, `${svar} ${e}`] } };
      } },
    { id: 'tid', navn: 'Infusionstid|Infusion time', kort: 'Hvornår er posen tom?|When is the bag empty?',
      metode: 'Tid = mængde ÷ hastighed. Kender du dråber pr. minut, skal mængden også laves om til dråber.|Time = volume ÷ rate. If you know the drops per minute, convert the volume to drops too.',
      lav(s, T, f, v) {
        const [V, h] = s ? find(() => [v([50, ...VOL.slice(0, 13)]), v([20, 25, 30, 40, 50, 60, 80, 100])], ([V, h]) => helt(V * 20 / h) && V * 20 / h <= 600) : find(() => [v(VOL), v([25, 40, 50, 60, 75, 80, 100, 120, 125, 150, 200, 250])], ([V, h]) => dec(V / h, 1) && helt(V / h * 2) && V / h > 1 && V / h <= 24), svar = ren(s ? V * 20 / h : V / h), e = s ? T('minutter', 'minutes') : T('timer', 'hours');
        return { q: s ? T(`En pose med ${f(V)} ml løber med ${h} dråber pr. minut. 1 ml er 20 dråber. Hvor mange minutter varer det?`, `A bag with ${f(V)} ml runs at ${h} drops per minute. 1 ml is 20 drops. How many minutes will it take?`) : T(`En pose med ${f(V)} ml løber med ${h} ml pr. time. Hvor mange timer varer det?`, `A bag with ${f(V)} ml runs at ${h} ml per hour. How many hours will it take?`),
          ved: [[T('Mængde', 'Volume'), `${f(V)} ml`], [T('Hastighed', 'Rate'), s ? T(`${h} dråber/min`, `${h} drops/min`) : T(`${h} ml/time`, `${h} ml/hour`)], ...(s ? [['1 ml', T('20 dråber', '20 drops')]] : [])], svar, enh: [e, s ? T('timer', 'hours') : T('minutter', 'minutes'), 'ml'],
          trin: s ? [`${f(V)} ml × 20 = ${f(V * 20)} ${T('dråber', 'drops')}`, `${f(V * 20)} ÷ ${h} = ${f(svar)} ${e}`] : [`${f(V)} ml ÷ ${h} ${T('ml/time', 'ml/hour')} = ${f(svar)} ${e}`],
          tjek: s ? T(`${f(svar)} minutter × ${h} dråber = ${f(V * 20)} dråber.`, `${f(svar)} minutes × ${h} drops = ${f(V * 20)} drops.`) : T(`${f(svar)} timer × ${h} ml = ${f(V)} ml.`, `${f(svar)} hours × ${h} ml = ${f(V)} ml.`),
          fejl: s ? [[V / h, 'draaber'], [V * 20 / h / 60, 'tid'], [V * 20, 'halvvejs'], [h / V, 'ombyt']] : [[h / V, 'ombyt'], [V * h, 'gange'], [V / h * 60, 'tid']], fig: { k: 'drop', L: [`${f(V)} ml`, s ? T(`${h} dråber/min`, `${h} drops/min`) : T(`${h} ml/time`, `${h} ml/hour`), `${f(svar)} ${e}`] } };
      } },
    { id: 'stof', navn: 'Lægemiddel pr. time|Medicine per hour', kort: 'Fra mg pr. time til ml pr. time|From mg per hour to ml per hour',
      metode: 'ml pr. time = mg pr. time ÷ styrken i mg/ml. Er dosis pr. minut, så gang med 60 først.|ml per hour = mg per hour ÷ the strength in mg/ml. If the dose is per minute, multiply by 60 first.',
      lav(s, T, f, v) {
        const mik = T('mikrogram', 'micrograms'), e = T('ml/time', 'ml/hour');
        const [d, st] = s ? find(() => [v([20, 25, 30, 40, 50, 60, 75, 80, 100, 120, 150, 200, 250, 300, 400]), v([0.2, 0.4, 0.5, 1, 2, 4, 5])], ([d, st]) => dec(d * 0.06, 2) && dec(d * 0.06 / st, 1) && d * 0.06 / st >= 0.5 && d * 0.06 / st <= 60) : find(() => [v([1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), v([0.1, 0.2, 0.25, 0.4, 0.5, 0.8, 2, 2.5, 4, 5, 8, 10])], ([d, st]) => dec(d / st, 1) && d / st >= 0.5 && d / st <= 100), mgt = s ? ren(d * 60 / 1000) : d, svar = ren(mgt / st);
        return { q: s ? T(`Patienten skal have ${d} mikrogram pr. minut. Styrken er ${f(st)} mg/ml. Hvad er hastigheden i ml pr. time?`, `The patient needs ${d} micrograms per minute. The strength is ${f(st)} mg/ml. What is the rate in ml per hour?`) : T(`Patienten skal have ${d} mg pr. time. Styrken er ${f(st)} mg/ml. Hvad er hastigheden i ml pr. time?`, `The patient needs ${d} mg per hour. The strength is ${f(st)} mg/ml. What is the rate in ml per hour?`),
          ved: [[T('Skal have', 'Needs'), s ? `${d} ${mik}/min` : T(`${d} mg/time`, `${d} mg/hour`)], [T('Styrke', 'Strength'), `${f(st)} mg/ml`]], svar, enh: [e, T('mg/time', 'mg/hour'), 'ml/min'],
          trin: [...(s ? [T(`${d} × 60 = ${f(d * 60)} mikrogram pr. time`, `${d} × 60 = ${f(d * 60)} micrograms per hour`), T(`${f(d * 60)} mikrogram = ${f(mgt)} mg`, `${f(d * 60)} micrograms = ${f(mgt)} mg`)] : []), `${f(mgt)} ${T('mg/time', 'mg/hour')} ÷ ${f(st)} mg/ml = ${f(svar)} ${e}`],
          tjek: T(`${f(svar)} ml × ${f(st)} mg/ml = ${f(mgt)} mg pr. time.`, `${f(svar)} ml × ${f(st)} mg/ml = ${f(mgt)} mg per hour.`),
          fejl: s ? [[mgt, 'halvvejs'], [d * 60 / st, 'enhed'], [d / st, 'enhed'], [d / 1000 / st, 'tid'], [mgt * st, 'gange']] : [[d * st, 'gange'], [st / d, 'ombyt']], fig: { k: 'drop', L: [`${f(st)} mg/ml`, T(`${f(mgt)} mg/time`, `${f(mgt)} mg/hour`), `${f(svar)} ${e}`] } };
      } },
    { id: 'hoejst', navn: 'Højst tilladte styrke|Maximum strength', kort: 'Hvor meget væske skal der mindst til?|What is the least fluid you need?',
      metode: 'Jo mere væske, jo svagere bliver blandingen. Mindste mængde i ml = antal mg ÷ den højeste styrke, der er tilladt.|The more fluid, the weaker the mixture. Smallest volume in ml = number of mg ÷ the highest strength allowed.',
      lav(s, T, f, v) {
        const [V1, S1, X] = s ? find(() => [v([2, 4, 5, 10, 20]), v([10, 20, 25, 40, 50, 100]), v([0.5, 1, 2, 2.5, 4, 5, 8, 10])], ([V, S1, X]) => S1 >= 2 * X && helt(V * S1 / X) && V * S1 / X <= 1000) : find(() => [1, v([100, 150, 200, 250, 300, 400, 500, 600, 750, 800, 1000, 1200, 1500, 2000]), v([1, 2, 2.5, 4, 5, 6, 8, 10, 20, 25])], ([, m, X]) => helt(m / X) && m / X >= 10 && m / X <= 1000);
        const mg = V1 * S1, tot = ren(mg / X), svar = s ? tot - V1 : tot, g = !s && mg >= 500 && v([0, 1]), har = s ? `${V1} ml · ${f(S1)} mg/ml` : g ? `${f(mg / 1000)} g` : `${f(mg)} mg`;
        return { q: s ? T(`Du har ${V1} ml med styrken ${f(S1)} mg/ml. Blandingen må højst være ${f(X)} mg/ml. Hvor mange milliliter væske skal du mindst tilsætte?`, `You have ${V1} ml with a strength of ${f(S1)} mg/ml. The mixture must be no stronger than ${f(X)} mg/ml. What is the least number of millilitres you must add?`) : T(`${har} af et lægemiddel skal blandes op. Blandingen må højst være ${f(X)} mg/ml. Hvor mange milliliter skal der mindst være i alt?`, `${har} of a medicine must be mixed with fluid. The mixture must be no stronger than ${f(X)} mg/ml. What is the smallest total volume in millilitres?`),
          ved: [[T('Du har', 'You have'), har], [T('Højst', 'At most'), `${f(X)} mg/ml`]], svar, enh: ['ml', 'mg', 'mg/ml'],
          trin: [...(s ? [`${V1} ml × ${f(S1)} mg/ml = ${f(mg)} mg`] : g ? [`${f(mg / 1000)} g = ${f(mg)} mg`] : []), T(`${f(mg)} mg ÷ ${f(X)} mg/ml = ${f(tot)} ml i alt`, `${f(mg)} mg ÷ ${f(X)} mg/ml = ${f(tot)} ml in total`), ...(s ? [T(`${f(tot)} ml − ${V1} ml = ${f(svar)} ml, som skal tilsættes`, `${f(tot)} ml − ${V1} ml = ${f(svar)} ml to add`)] : [])],
          tjek: T(`Med mindre end ${f(tot)} ml i alt bliver blandingen for stærk. Med mere væske bliver den svagere, og det er i orden her.`, `With less than ${f(tot)} ml in total the mixture is too strong. With more fluid it gets weaker, and that is fine here.`),
          fejl: s ? [[tot, 'ialt'], [mg, 'halvvejs'], [mg * X, 'gange']] : [...(g ? [[mg / 1000 / X, 'enhed']] : []), [X / mg, 'ombyt'], [mg * X, 'gange']], fig: glas(T, tot, `${f(mg)} mg`, `${f(X)} mg`) };
      } },
    { id: 'nystyrke', navn: 'Samme dosis, ny styrke|Same dose, new strength', kort: 'Når afdelingen får en anden styrke hjem|When the ward gets a different strength',
      metode: 'Patienten skal have lige så mange mg som før. Find først antal mg. Del så med den nye styrke.|The patient needs the same number of mg as before. First find the number of mg. Then divide by the new strength.',
      lav(s, T, f, v) {
        const [V1, S1, S2] = find(() => [v([1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), v([1, 2, 4, 5, 10, 20, 25, 40, 50, 100]), v(s ? [5, 10, 15, 20, 25, 40, 50, 75, 100] : [1, 2, 4, 5, 8, 10, 20, 25, 40, 50, 100])], ([V, a, b]) => a !== b && dec(V * a / b, 1) && V * a / b >= 0.5 && V * a / b <= 40 && V * a / b !== V * a), mg = V1 * S1, svar = ren(mg / S2), ny = s ? `${f(S2 / 10)} %` : `${f(S2)} mg/ml`;
        return { q: T(`Patienten plejer at få ${f(V1)} ml med styrken ${f(S1)} mg/ml. Nu er styrken ${ny}. Hvor mange milliliter giver samme dosis?`, `The patient usually gets ${f(V1)} ml with a strength of ${f(S1)} mg/ml. Now the strength is ${ny}. How many millilitres give the same dose?`),
          ved: [[T('Før', 'Before'), `${f(V1)} ml · ${f(S1)} mg/ml`], [T('Ny styrke', 'New strength'), ny]], svar, enh: ['ml', 'mg', 'mg/ml'],
          trin: [`${f(V1)} ml × ${f(S1)} mg/ml = ${f(mg)} mg`, ...(s ? [`${ny} = ${f(S2)} mg/ml`] : []), `${f(mg)} mg ÷ ${f(S2)} mg/ml = ${f(svar)} ml`],
          tjek: S2 > S1 ? T('Den nye styrke er stærkere, så patienten skal have færre milliliter.', 'The new strength is stronger, so the patient needs fewer millilitres.') : T('Den nye styrke er svagere, så patienten skal have flere milliliter.', 'The new strength is weaker, so the patient needs more millilitres.'),
          fejl: [...(s ? [[mg / (S2 / 10), 'procent']] : []), [V1 * S2 / S1, 'ombyt'], [mg, 'halvvejs']], fig: { k: 'to', a: V1, b: svar, la: [`${f(V1)} ml`, `${f(S1)} mg/ml`], lb: [`${f(svar)} ml`, `${f(S2)} mg/ml`] } };
      } },
    { id: 'ie', navn: 'Internationale enheder (IE)|International units (IU)', kort: 'Når styrken ikke står i mg|When the strength is not in mg',
      metode: 'IE er en måleenhed for virkning. Du regner på samme måde som med mg: ml = antal enheder ÷ enheder i hver ml. Lav aldrig IE om til mg på egen hånd.|IU measures effect. You calculate just as with mg: ml = number of units ÷ units in each ml. Never convert IU to mg on your own.',
      lav(s, T, f, v) {
        const u = T('IE', 'IU'), e = T('ml/time', 'ml/hour');
        if (s) {
          const [N, V, h] = find(() => [v([20, 25, 40, 50, 100, 200]), v([40, 50, 100, 200, 250, 500]), v([1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12])], ([N, V, h]) => N !== V && dec(h * V / N, 1) && h * V / N <= 100 && h * V / N >= 1), st = ren(N / V), svar = ren(h * V / N);
          return { q: T(`En pose på ${V} ml indeholder ${N} ${u}. Patienten skal have ${f(h)} ${u} pr. time. Hvad er hastigheden i ml pr. time?`, `A bag of ${V} ml contains ${N} ${u}. The patient needs ${f(h)} ${u} per hour. What is the rate in ml per hour?`), ved: [[T('I posen', 'In the bag'), `${N} ${u} · ${V} ml`], [T('Skal have', 'Needs'), T(`${f(h)} IE/time`, `${f(h)} IU/hour`)]], svar, enh: [e, T('IE/time', 'IU/hour'), 'ml/min'],
            trin: [`${N} ${u} ÷ ${V} ml = ${f(st)} ${u}/ml`, `${f(h)} ${T('IE/time', 'IU/hour')} ÷ ${f(st)} ${u}/ml = ${f(svar)} ${e}`], tjek: T(`${f(svar)} ml × ${f(st)} ${u}/ml = ${f(h)} ${u} pr. time.`, `${f(svar)} ml × ${f(st)} ${u}/ml = ${f(h)} ${u} per hour.`),
            fejl: [[h * st, 'gange'], [st / h, 'ombyt'], [st, 'halvvejs']], fig: { k: 'drop', L: [`${f(st)} ${u}/ml`, T(`${f(h)} IE/time`, `${f(h)} IU/hour`), `${f(svar)} ${e}`] } };
        }
        const [d, st] = find(() => [v(Array.from({ length: 60 }, (_, i) => 2 * i + 2)), v([100, 200, 300])], ([d, st]) => dec(d / st, 2) && d / st <= 1), svar = ren(d / st);
        return { q: T(`Patienten skal have ${d} ${u}. Styrken er ${st} ${u}/ml. Hvor mange milliliter er det?`, `The patient needs ${d} ${u}. The strength is ${st} ${u}/ml. How many millilitres is that?`), ved: [[T('Skal have', 'Needs'), `${d} ${u}`], [T('Styrke', 'Strength'), `${st} ${u}/ml`]], svar, enh: ['ml', u, 'mg'],
          trin: [`${d} ${u} ÷ ${st} ${u}/ml = ${f(svar)} ml`], tjek: T(`Der er ${st} ${u} i 1 ml. ${d} ${u} er ${d === st ? 'lige så meget' : 'mindre'}, så svaret ${d === st ? 'er 1 ml' : 'skal være under 1 ml'}.`, `There are ${st} ${u} in 1 ml. ${d} ${u} is ${d === st ? 'the same' : 'less'}, so the answer ${d === st ? 'is 1 ml' : 'must be below 1 ml'}.`),
          fejl: [[st / d, 'ombyt'], [d * st, 'gange']], fig: { k: 'sproejte', n: svar } };
      } },
    { id: 'raekker', navn: 'Hvor længe rækker det?|How long will it last?', kort: 'Antal døgn i en flaske|Number of days in a bottle',
      metode: 'Find først, hvad der bruges på et døgn: én dosis × antal gange. Del så flaskens indhold med det.|First find what is used in a day: one dose × number of times. Then divide the contents of the bottle by that.',
      lav(s, T, f, v) {
        const [V, d, n, st] = find(() => [v([50, 60, 80, 100, 120, 150, 200, 240, 250, 300, 400, 500]), v([2, 2.5, 4, 5, 7.5, 8, 10, 12.5, 15, 20]), v([2, 3, 4]), v(s ? [2, 5, 10, 20, 25, 40, 50, 100] : [1])], ([V, d, n, st]) => helt(V / d / n) && V / d / n >= 2 && V / d / n <= 14 && helt(d * st)), dg = ren(d * n), svar = V / dg, mg = d * st, e = T('døgn', 'days'), g = s ? `${f(mg)} mg` : `${f(d)} ml`;
        return { q: T(`En flaske indeholder ${V} ml${s ? ` med styrken ${st} mg/ml` : ''}. Patienten skal have ${g} ${n} gange i døgnet. Hvor mange døgn rækker flasken?`, `A bottle contains ${V} ml${s ? ` with a strength of ${st} mg/ml` : ''}. The patient needs ${g} ${n} times a day. How many days will the bottle last?`),
          ved: [[T('Flaske', 'Bottle'), `${V} ml`], [T('Dosis', 'Dose'), `${n} × ${g}`], ...(s ? [[T('Styrke', 'Strength'), `${st} mg/ml`]] : [])], svar, enh: [e, 'ml', T('doser', 'doses')],
          trin: [...(s ? [`${f(mg)} mg ÷ ${st} mg/ml = ${f(d)} ml`] : []), T(`${f(d)} ml × ${n} = ${f(dg)} ml pr. døgn`, `${f(d)} ml × ${n} = ${f(dg)} ml per day`), `${V} ml ÷ ${f(dg)} ml = ${f(svar)} ${e}`],
          tjek: T(`${f(svar)} døgn × ${f(dg)} ml = ${V} ml.`, `${f(svar)} days × ${f(dg)} ml = ${V} ml.`), fejl: [[V / d, 'gentag'], [dg, 'halvvejs'], [dg / V, 'ombyt'], ...(s ? [[V / (mg * n), 'enhed']] : [])], fig: { k: 'blok', n: svar, l: `${f(dg)} ml` } };
      } }
    ,{ id: 'born', navn: 'Børnedosis pr. døgn|Child dose per day', kort: 'Fra mg/kg/døgn til ml pr. gang|From mg/kg/day to ml per dose',
      metode: 'Gang først med vægten for at få mg pr. døgn. Del med antal doser for at få mg pr. gang. Del til sidst med styrken for at få ml.|First multiply by the weight to get mg per day. Divide by the number of doses to get mg per dose. Finally divide by the strength to get ml.',
      lav(s, T, f, v) {
        const [W, D, n, S] = find(() => [v(s ? [7.5, 9, 12.5, 14, 17.5, 22.5] : [8, 10, 12, 15, 16, 20, 24, 25, 30]), v([20, 30, 40, 50, 60, 75, 100]), v(s ? [3, 4] : [2, 3, 4]), v([10, 20, 25, 40, 50, 100])], ([W, D, n, S]) => dec(W * D, 0) && dec(W * D / n, 0) && dec(W * D / n / S, 1) && W * D / n / S >= 0.5 && W * D / n / S <= 15), mgd = ren(W * D), mgp = ren(mgd / n), svar = ren(mgp / S);
        return { q: T(`Et barn vejer ${f(W)} kg. Ordinationen er ${f(D)} mg/kg/døgn fordelt på ${n} doser. Mixturen har styrken ${f(S)} mg/ml. Hvor mange milliliter er én dosis?`, `A child weighs ${f(W)} kg. The prescription is ${f(D)} mg/kg/day divided into ${n} doses. The liquid has a strength of ${f(S)} mg/ml. How many millilitres is one dose?`),
          ved: [[T('Vægt', 'Weight'), `${f(W)} kg`], [T('Ordination', 'Prescription'), `${f(D)} mg/kg/${T('døgn', 'day')}`], [T('Doser', 'Doses'), `${n}`], [T('Styrke', 'Strength'), `${f(S)} mg/ml`]], svar, enh: ['ml', 'mg', 'mg/ml'],
          trin: [`${f(W)} kg × ${f(D)} mg/kg = ${f(mgd)} mg ${T('pr. døgn', 'per day')}`, `${f(mgd)} mg ÷ ${n} = ${f(mgp)} mg ${T('pr. dosis', 'per dose')}`, `${f(mgp)} mg ÷ ${f(S)} mg/ml = ${f(svar)} ml`],
          tjek: T('Én dosis af en mixtur til et barn er sjældent mere end nogle få ml. Er dit svar meget større, så tjek igen.', 'One dose of a liquid for a child is rarely more than a few ml. If your answer is much larger, check again.'),
          fejl: [[ren(mgd / S), 'doser'], [ren(D / n / S), 'vaegt'], [mgp, 'halvvejs'], [ren(mgp * S), 'ombyt']], fig: { k: 'to', a: svar, b: svar, la: [`${f(mgp)} mg`, T('pr. dosis', 'per dose')], lb: [`${f(svar)} ml`, `${f(S)} mg/ml`] } };
      } },
    { id: 'blanding', navn: 'Pulver og væske|Powder and liquid', kort: 'Når medicinen skal blandes, før den gives|When the medicine must be mixed before use',
      metode: 'Find først styrken i den blandede væske: mg i hætteglasset ÷ ml væske. Del så den ordinerede dosis med styrken.|First find the strength of the mixed liquid: mg in the vial ÷ ml of liquid. Then divide the prescribed dose by the strength.',
      lav(s, T, f, v) {
        const [V, M, D] = find(() => [v([250, 500, 1000, 2000]), v(s ? [3, 4, 6, 8, 12] : [2.5, 5, 10, 20]), v([50, 75, 100, 125, 150, 200, 250, 300, 400, 500, 600, 750, 800, 1000, 1500])], ([V, M, D]) => D < V && dec(D * M / V, 1) && D * M / V >= 0.5 && V / M === Math.round(V / M * 10) / 10), st = ren(V / M), svar = ren(D / st);
        return { q: T(`Et hætteglas indeholder ${f(V)} mg pulver. Du blander det med ${f(M)} ml sterilt vand. Patienten skal have ${f(D)} mg. Hvor mange milliliter trækker du op?`, `A vial contains ${f(V)} mg of powder. You mix it with ${f(M)} ml of sterile water. The patient needs ${f(D)} mg. How many millilitres do you draw up?`),
          ved: [[T('Pulver', 'Powder'), `${f(V)} mg`], [T('Vand', 'Water'), `${f(M)} ml`], [T('Dosis', 'Dose'), `${f(D)} mg`]], svar, enh: ['ml', 'mg', 'mg/ml'],
          trin: [`${f(V)} mg ÷ ${f(M)} ml = ${f(st)} mg/ml`, `${f(D)} mg ÷ ${f(st)} mg/ml = ${f(svar)} ml`],
          tjek: T(`Dosis er mindre end hele hætteglasset (${f(V)} mg), så svaret må være mindre end ${f(M)} ml.`, `The dose is less than the whole vial (${f(V)} mg), so the answer must be less than ${f(M)} ml.`),
          fejl: [[st, 'halvvejs'], [ren(D * M), 'gange'], [ren(D / V), 'ombyt'], [ren(D / M), 'tal']], fig: { k: 'to', a: M, b: svar, la: [`${f(V)} mg`, `${f(M)} ml`], lb: [`${f(D)} mg`, `${f(svar)} ml`] } };
      } }
  ];
  // Passer det? Et færdigt svar, som enten er rigtigt eller har én bestemt fejl. Fejlen slås op med samme tjek som i træningen, så forklaringen altid passer til tallet.
  const NAER = { born: 'doser vaegt gange komma', blanding: 'ombyt gange komma tal', enhed: 'komma ombyt gange', tablet: 'enhed ombyt gange komma', flydende: 'enhed ombyt gange komma', vaegt: 'doser vaegt gange komma', procent: 'procent ombyt gange', fortynding: 'ialt ombyt gange komma', hastighed: 'tid gange ombyt komma', draaber: 'draaber tid komma ombyt', tid: 'tid ombyt gange draaber', stof: 'enhed ombyt gange komma', hoejst: 'ialt ombyt gange komma', nystyrke: 'ombyt gange komma', ie: 'ombyt gange komma', raekker: 'gentag ombyt komma gange' };
  OB.MEDPASSER = (o, forkert, f, id, tilf = Math.random) => {
    if (!forkert) return { tal: o.svar, k: '' };
    const vis = x => x > 0.01 && x < 1e6 && dec(x, 2), K = o.fejl.filter(([x, k]) => vis(x) && !['halvvejs', 'afrund'].includes(k));
    for (const x of [o.svar * 10, o.svar / 10]) if (vis(x) && OB.MEDTJEK(o, x, o.enh[0]) === 'komma') K.push([ren(x), 'komma']);
    const M = K.filter(([x, k]) => OB.MEDTJEK(o, x, o.enh[0]) === k); if (!M.length) return { tal: o.svar, k: '' };
    const [tal, k] = M[Math.floor(tilf() * M.length)];
    // Fejl, der også kan beskrive det samme tal, må ikke stå som forkerte valg.
    const slaegt = [['komma', 'enhed', 'retning', 'procent', 'tid'], ['ombyt', 'gange']].find(S => S.includes(k)) || [];
    const andre = [...new Set([...NAER[id].split(' '), ...o.fejl.map(y => y[1]).filter(x => !['halvvejs', 'afrund'].includes(x)), 'tid', 'enhed', 'komma', 'ombyt'])].filter(x => x !== k && !slaegt.includes(x) && !o.fejl.some(y => y[1] === x && taet(y[0], tal)));
    const to = []; while (to.length < 2) { to.push(andre.shift()); }
    return { tal, k, valg: [k, ...to] };
  };
  // Hurtige omregninger: { q, svar, valg: [fire tal], enh, trin, fig }
  OB.MEDHURTIG = (T, f, tilf = Math.random) => {
    const v = a => a[Math.floor(tilf() * a.length)], mik = T('mikrogram', 'micrograms'), k = v(['mg', 'mg', 'g', 'g', 'mik', 'mik', 'mgg', 'mgg', 'l', 'ml', 'pro', 'pro', 'tim', 'min']);
    const M = { mg: ['mg', mik, 1000], g: ['g', 'mg', 1000], mik: [mik, 'mg', .001], mgg: ['mg', 'g', .001], l: ['l', 'ml', 1000], ml: ['ml', 'l', .001], pro: ['%', 'mg/ml', 10], tim: [T('timer', 'hours'), T('minutter', 'minutes'), 60], min: [T('minutter', 'minutes'), T('timer', 'hours'), 1 / 60] }[k];
    const x = k === 'tim' ? v([0.5, 1.5, 2, 2.5, 3, 4]) : k === 'min' ? v([15, 30, 45, 90, 120, 150, 180]) : k === 'pro' ? v([0.2, 0.5, 0.9, 1, 2, 2.5, 4, 5, 10]) : M[2] > 1 ? v([0.05, 0.1, 0.125, 0.2, 0.25, 0.4, 0.5, 0.75, 1.5, 2, 2.5]) : v([25, 50, 75, 100, 125, 200, 250, 400, 500, 750, 1500, 2500]);
    const svar = ren(x * M[2]), W = k === 'tim' ? [x * 100, x * 6, x * 10] : k === 'min' ? [x / 100, x / 10, x / 6] : k === 'pro' ? [x, x * 100, x / 10] : [svar * 10, svar / 10, M[2] > 1 ? svar / 100 : svar * 100];
    return { q: `${f(x)} ${M[0]}`, til: M[1], svar, valg: [svar, ...[...new Set(W.map(ren))].filter(y => Math.abs(y - svar) > 1e-9).slice(0, 3)],
      hvor: { mg: T('Mindre enhed: gang med 1.000.', 'Smaller unit: multiply by 1,000.'), g: T('Mindre enhed: gang med 1.000.', 'Smaller unit: multiply by 1,000.'), l: T('Mindre enhed: gang med 1.000.', 'Smaller unit: multiply by 1,000.'), mik: T('Større enhed: del med 1.000.', 'Larger unit: divide by 1,000.'), mgg: T('Større enhed: del med 1.000.', 'Larger unit: divide by 1,000.'), ml: T('Større enhed: del med 1.000.', 'Larger unit: divide by 1,000.'), pro: T('Procent til mg/ml: gang med 10.', 'Percentage to mg/ml: multiply by 10.'), tim: T('Der er 60 minutter på en time: gang med 60.', 'There are 60 minutes in an hour: multiply by 60.'), min: T('Der er 60 minutter på en time: del med 60.', 'There are 60 minutes in an hour: divide by 60.') }[k],
      fig: ['pro', 'tim', 'min'].includes(k) ? null : { k: 'trappe', trin: /l$/.test(k) ? ['l', 'ml'] : ['g', 'mg', mik], fra: M[0], til: M[1], a: `${f(x)} ${M[0]}`, b: `${f(svar)} ${M[1]}` } };
  };
  // Samme tal, når der er plads til almindelig afrunding: 0,33 tæller som 0,3333, og 0,67 som 0,6667.
  const taet = (a, b) => { const d = Math.abs(a - b), m = Math.max(Math.abs(a), Math.abs(b)); return d <= Math.max(1e-9, m * 0.006) || (d <= 0.00501 && d <= m * 0.03); };
  // Fjerner fejlsvar, der er lig facit. Svarer nej, hvis to forskellige fejl giver samme tal, for så kunne forklaringen være den forkerte.
  OB.MEDRENS = o => { o.fejl = o.fejl.map(([x, k]) => [ren(x), k]).filter(([x]) => Math.abs(x - o.svar) > 1e-9); return !o.fejl.some(([x, k], n) => o.fejl.some(([y, l], m) => m > n && l !== k && taet(x, y))); };
  // Fejlsvar, der tilfældigvis er lig facit, må aldrig vises som fejl. Lavet her, så hver type ikke skal huske det.
  OB.MEDLAV = (type, svaer, T, f, tilf = Math.random) => {
    let o; for (let i = 0; i < 60; i++) {
      o = type.lav(svaer, T, f, a => a[Math.floor(tilf() * a.length)]);
      if (OB.MEDRENS(o)) break;
    }
    return o;
  };
  // Giver en opgave, man ikke har set for nylig. set: { type+niveau: [koder, ældste først] }. Tallene er opgavens fingeraftryk, så det virker på begge sprog.
  OB.MEDHUSK = 40; // så mange andre opgaver af samme type og niveau kommer der mindst imellem
  const kode = o => { const s = o.ved.map(x => x[1].replace(/[^\d.,%]/g, '').replace(/[.,]/g, '')).join('|') + '#' + o.svar + o.enh[0].slice(0, 2); let h = 5381; for (const c of s) h = (h * 33 ^ c.charCodeAt(0)) >>> 0; return h.toString(36); };
  OB.MEDNY = (type, svaer, T, f, set, tilf = Math.random) => {
    const L = Array.isArray(set[type.id + svaer]) ? set[type.id + svaer] : []; let o, k, bedst = null, plads = Infinity;
    for (let i = 0; i < 400; i++) { o = OB.MEDLAV(type, svaer, T, f, tilf); k = kode(o); const p = L.lastIndexOf(k); if (p < 0) { bedst = [o, k]; break; } if (p < plads) { plads = p; bedst = [o, k]; } }
    set[type.id + svaer] = [...L.filter(x => x !== bedst[1]), bedst[1]].slice(-OB.MEDHUSK); return bedst[0];
  };
  // Hvad gik galt? Først de kendte fejl, så et flyttet komma, ellers 'andet'.
  OB.MEDTJEK = (o, tal, enhed) => {
    if (Math.abs(tal - o.svar) <= Math.max(1e-9, Math.abs(o.svar) * 1e-6)) return enhed === o.enh[0] ? '' : 'enhedvalg';
    const k = o.fejl.find(([x]) => taet(tal, x)); if (k) return k[1];
    if (tal > 0) { const l = Math.log10(tal / o.svar); if (Math.abs(l) > 0.5 && Math.abs(l - Math.round(l)) < 1e-6) return 'komma'; }
    return 'andet';
  };
  // Læs et tal, som folk skriver det. Dansk: 1.250 er tusind, 1,25 er decimaler. Engelsk omvendt.
  OB.MEDTAL = (s, en) => {
    s = String(s).trim().replace(/[\s\u00a0]/g, ''); const tus = en ? ',' : '.', dm = en ? '.' : ',';
    if (new RegExp(`^[1-9]\\d{0,2}(\\${tus}\\d{3})+(\\${dm}\\d+)?$`).test(s)) s = s.split(tus).join('').replace(dm, '.'); else s = s.replace(',', '.');
    return /^\d+(\.\d+)?$/.test(s) ? parseFloat(s) : null;
  };
})();
