// Origo · Medicinregning: ti opgavetyper med opdigtede tal. Egne opgaver og egne tekster, dansk og engelsk skrevet samlet.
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
          fejl: [[ned ? x / 1000 : x * 1000, 'retning']] };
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
          trin: [T(`10 mg/ml = 1 %`, `10 mg/ml = 1%`), `${f(st)} ÷ 10 = ${f(p)} %`], tjek: T('Styrken i mg/ml skal altid være ti gange så stor som procenten.', 'The strength in mg/ml must always be ten times the percentage.'), fejl: [[st, 'procent'], [st * 10, 'procent']] };
        return { q: s ? T(`En opløsning er på ${f(p)} %. Hvor mange milligram er der i ${V} ml?`, `A solution is ${f(p)}%. How many milligrams are there in ${V} ml?`) : T(`En opløsning er på ${f(p)} %. Hvad er styrken i mg/ml?`, `A solution is ${f(p)}%. What is the strength in mg/ml?`),
          ved: [[T('Opløsning', 'Solution'), `${f(p)} %`], ...(s ? [[T('Mængde', 'Volume'), `${V} ml`]] : [])], svar, enh: s ? ['mg', 'g', 'mg/ml'] : ['mg/ml', 'g/ml', 'mg'],
          trin: [T(`${f(p)} % = ${f(p)} g i 100 ml = ${f(p * 1000)} mg i 100 ml`, `${f(p)}% = ${f(p)} g in 100 ml = ${f(p * 1000)} mg in 100 ml`), `${f(p * 1000)} mg ÷ 100 ml = ${f(st)} mg/ml`, ...(s ? [`${f(st)} mg/ml × ${V} ml = ${f(svar)} mg`] : [])],
          tjek: s ? T(`${f(svar)} mg fordelt på ${V} ml er ${f(st)} mg i hver milliliter.`, `${f(svar)} mg spread over ${V} ml is ${f(st)} mg in each millilitre.`) : T('Styrken i mg/ml skal altid være ti gange så stor som procenten.', 'The strength in mg/ml must always be ten times the percentage.'),
          fejl: s ? [[st, 'halvvejs'], [p * V, 'procent'], [p * V / 100, 'enhed']] : [[p, 'procent'], [p / 10, 'procent']] };
      } },
    { id: 'fortynding', navn: 'Fortynding|Dilution', kort: 'Gør en opløsning svagere|Make a solution weaker',
      metode: 'Mængden af lægemiddel er den samme før og efter. Find først, hvor mange mg du har. Del så med den styrke, du vil have.|The amount of medicine is the same before and after. First find how many mg you have. Then divide by the strength you want.',
      lav(s, T, f, v) {
        const [S1, k, V1] = find(() => [v([5, 10, 20, 25, 40, 50, 80, 100, 200]), v([2, 4, 5, 8, 10]), v([1, 2, 3, 4, 5, 10])], ([S1, k]) => dec(S1 / k, 2)), S2 = ren(S1 / k), mg = S1 * V1, tot = V1 * k, svar = s ? tot - V1 : tot;
        return { q: T(`Du har ${V1} ml med styrken ${f(S1)} mg/ml. Den skal fortyndes til ${f(S2)} mg/ml. ${s ? 'Hvor mange milliliter væske skal du tilsætte?' : 'Hvor mange milliliter bliver det i alt?'}`, `You have ${V1} ml with a strength of ${f(S1)} mg/ml. It must be diluted to ${f(S2)} mg/ml. ${s ? 'How many millilitres of fluid must you add?' : 'How many millilitres will there be in total?'}`),
          ved: [[T('Du har', 'You have'), `${V1} ml · ${f(S1)} mg/ml`], [T('Ny styrke', 'New strength'), `${f(S2)} mg/ml`]], svar, enh: ['ml', 'mg', 'mg/ml'],
          trin: [`${V1} ml × ${f(S1)} mg/ml = ${f(mg)} mg`, T(`${f(mg)} mg ÷ ${f(S2)} mg/ml = ${f(tot)} ml i alt`, `${f(mg)} mg ÷ ${f(S2)} mg/ml = ${f(tot)} ml in total`), ...(s ? [T(`${f(tot)} ml − ${V1} ml = ${f(svar)} ml, som skal tilsættes`, `${f(tot)} ml − ${V1} ml = ${f(svar)} ml to add`)] : [])],
          tjek: T(`Styrken bliver ${k} gange mindre, så mængden bliver ${k} gange større.`, `The strength becomes ${k} times smaller, so the volume becomes ${k} times larger.`),
          fejl: [[s ? tot : tot - V1, 'ialt'], [mg, 'halvvejs'], [V1 / k, 'ombyt']] };
      } },
    { id: 'hastighed', navn: 'Infusion i ml pr. time|Infusion in ml per hour', kort: 'Hvor hurtigt skal det løbe?|How fast should it run?',
      metode: 'Hastighed = mængde ÷ tid. Skal svaret være pr. time, skal tiden også være i timer.|Rate = volume ÷ time. If the answer is per hour, the time must be in hours too.',
      lav(s, T, f, v) {
        const [V, t] = s ? find(() => [v([50, 60, 75, 80, 100, 120, 125, 150, 200, 250, 300]), v([10, 12, 15, 20, 25, 30, 40, 45, 50])], ([V, t]) => helt(V * 60 / t) && V * 60 / t <= 600) : find(() => [v(VOL), v([2, 3, 4, 5, 6, 8, 10, 12, 24])], ([V, t]) => dec(V / t, 1) && V / t <= 500), svar = ren(s ? V * 60 / t : V / t), e = T('ml/time', 'ml/hour');
        return { q: T(`${f(V)} ml skal løbe ind på ${t} ${s ? 'minutter' : 'timer'}. Hvad er hastigheden i ml pr. time?`, `${f(V)} ml must run in over ${t} ${s ? 'minutes' : 'hours'}. What is the rate in ml per hour?`),
          ved: [[T('Mængde', 'Volume'), `${f(V)} ml`], [T('Tid', 'Time'), `${t} ${s ? 'min' : T('timer', 'hours')}`]], svar, enh: [e, T('ml/min', 'ml/min'), 'ml'],
          trin: s ? [`${f(V)} ml ÷ ${t} min = ${f(V / t)} ml/min`, `${f(V)} ml × 60 ÷ ${t} = ${f(svar)} ${e}`] : [`${f(V)} ml ÷ ${t} ${T('timer', 'hours')} = ${f(svar)} ${e}`],
          tjek: s ? T(`${t} minutter er under en time, så tallet skal være større end ${f(V)}.`, `${t} minutes is less than an hour, so the number must be larger than ${f(V)}.`) : T(`${t} timer × ${f(svar)} ml = ${f(V)} ml.`, `${t} hours × ${f(svar)} ml = ${f(V)} ml.`),
          fejl: s ? [[V / t, 'tid'], [V * t / 60, 'gange'], [V * t, 'gange'], [t / V, 'ombyt']] : [[V / t / 60, 'tid'], [V * t, 'gange'], [t / V, 'ombyt']], fig: s ? null : { k: 'blok', n: t, l: `${f(svar)}` } };
      } },
    { id: 'draaber', navn: 'Infusion i dråber|Infusion in drops', kort: 'Dråber pr. minut|Drops per minute',
      metode: 'Lav milliliter om til dråber: gang med 20. Lav tiden om til minutter. Del så dråberne med minutterne.|Convert millilitres to drops: multiply by 20. Convert the time to minutes. Then divide the drops by the minutes.',
      lav(s, T, f, v) {
        const [V, t] = s ? find(() => [v([50, 75, 100, 125, 150, 200, 250, 300, 350, 400, 450, 500]), v([15, 20, 25, 30, 35, 40, 45, 50, 70, 75, 80, 90, 100, 110, 120, 140, 150])], ([V, t]) => V * 20 / t >= 10 && V * 20 / t <= 120) : find(() => [v([...VOL, 210, 240, 360, 480, 540, 630, 720, 840, 960, 1080]), v([2, 3, 4, 5, 6, 7, 8, 9, 10, 12])], ([V, t]) => helt(V / 3 / t) && V / 3 / t >= 10 && V / 3 / t <= 120), min = s ? t : t * 60, x = V * 20 / min, svar = Math.round(x), e = T('dråber/min', 'drops/min');
        return { q: T(`${f(V)} ml skal løbe ind på ${t} ${s ? 'minutter' : 'timer'}. 1 ml er 20 dråber. Hvor mange dråber pr. minut er det? Svar med et helt tal.`, `${f(V)} ml must run in over ${t} ${s ? 'minutes' : 'hours'}. 1 ml is 20 drops. How many drops per minute is that? Answer with a whole number.`),
          ved: [[T('Mængde', 'Volume'), `${f(V)} ml`], [T('Tid', 'Time'), `${t} ${s ? 'min' : T('timer', 'hours')}`], [T('1 ml', '1 ml'), T('20 dråber', '20 drops')]], svar, enh: [e, T('dråber/time', 'drops/hour'), T('ml/min', 'ml/min')],
          trin: [`${f(V)} ml × 20 = ${f(V * 20)} ${T('dråber', 'drops')}`, ...(s ? [] : [`${t} × 60 = ${f(min)} ${T('minutter', 'minutes')}`]), `${f(V * 20)} ÷ ${f(min)} = ${helt(x) ? f(x) : `${f(Math.round(x * 10) / 10)} ≈ ${svar}`} ${e}`],
          tjek: T('Kunne du tælle så mange dråber på et minut? Et svar på flere tusinde kan ikke passe.', 'Could you count that many drops in a minute? An answer in the thousands cannot be right.'),
          fejl: [...(helt(x) ? [] : [[x, 'afrund'], [Math.floor(x), 'afrund'], [Math.ceil(x), 'afrund']]), [V / min, 'draaber'], ...(s ? [] : [[V * 20 / t, 'tid'], [V / t, 'draaber']]), [V * 20, 'halvvejs']], rund: !helt(x) };
      } },
    { id: 'tid', navn: 'Infusionstid|Infusion time', kort: 'Hvornår er posen tom?|When is the bag empty?',
      metode: 'Tid = mængde ÷ hastighed. Kender du dråber pr. minut, skal mængden også laves om til dråber.|Time = volume ÷ rate. If you know the drops per minute, convert the volume to drops too.',
      lav(s, T, f, v) {
        const [V, h] = s ? find(() => [v([50, ...VOL.slice(0, 13)]), v([20, 25, 30, 40, 50, 60, 80, 100])], ([V, h]) => helt(V * 20 / h) && V * 20 / h <= 600) : find(() => [v(VOL), v([25, 40, 50, 60, 75, 80, 100, 120, 125, 150, 200, 250])], ([V, h]) => dec(V / h, 1) && helt(V / h * 2) && V / h > 1 && V / h <= 24), svar = ren(s ? V * 20 / h : V / h), e = s ? T('minutter', 'minutes') : T('timer', 'hours');
        return { q: s ? T(`En pose med ${f(V)} ml løber med ${h} dråber pr. minut. 1 ml er 20 dråber. Hvor mange minutter varer det?`, `A bag with ${f(V)} ml runs at ${h} drops per minute. 1 ml is 20 drops. How many minutes will it take?`) : T(`En pose med ${f(V)} ml løber med ${h} ml pr. time. Hvor mange timer varer det?`, `A bag with ${f(V)} ml runs at ${h} ml per hour. How many hours will it take?`),
          ved: [[T('Mængde', 'Volume'), `${f(V)} ml`], [T('Hastighed', 'Rate'), s ? T(`${h} dråber/min`, `${h} drops/min`) : T(`${h} ml/time`, `${h} ml/hour`)], ...(s ? [['1 ml', T('20 dråber', '20 drops')]] : [])], svar, enh: [e, s ? T('timer', 'hours') : T('minutter', 'minutes'), 'ml'],
          trin: s ? [`${f(V)} ml × 20 = ${f(V * 20)} ${T('dråber', 'drops')}`, `${f(V * 20)} ÷ ${h} = ${f(svar)} ${e}`] : [`${f(V)} ml ÷ ${h} ${T('ml/time', 'ml/hour')} = ${f(svar)} ${e}`],
          tjek: s ? T(`${f(svar)} minutter × ${h} dråber = ${f(V * 20)} dråber.`, `${f(svar)} minutes × ${h} drops = ${f(V * 20)} drops.`) : T(`${f(svar)} timer × ${h} ml = ${f(V)} ml.`, `${f(svar)} hours × ${h} ml = ${f(V)} ml.`),
          fejl: s ? [[V / h, 'draaber'], [V * 20 / h / 60, 'tid'], [V * 20, 'halvvejs'], [h / V, 'ombyt']] : [[h / V, 'ombyt'], [V * h, 'gange'], [V / h * 60, 'tid']] };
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
          fejl: s ? [[mgt, 'halvvejs'], [d * 60 / st, 'enhed'], [d / st, 'enhed'], [d / 1000 / st, 'tid'], [mgt * st, 'gange']] : [[d * st, 'gange'], [st / d, 'ombyt']] };
      } }
  ];
  // Samme tal, når der er plads til almindelig afrunding: 0,33 tæller som 0,3333, og 0,67 som 0,6667.
  const taet = (a, b) => { const d = Math.abs(a - b), m = Math.max(Math.abs(a), Math.abs(b)); return d <= Math.max(1e-9, m * 0.006) || (d <= 0.00501 && d <= m * 0.03); };
  // Fejlsvar, der tilfældigvis er lig facit, må aldrig vises som fejl. Lavet her, så hver type ikke skal huske det.
  OB.MEDLAV = (type, svaer, T, f, tilf = Math.random) => {
    let o; for (let i = 0; i < 60; i++) {
      o = type.lav(svaer, T, f, a => a[Math.floor(tilf() * a.length)]);
      o.fejl = o.fejl.map(([x, k]) => [ren(x), k]).filter(([x]) => Math.abs(x - o.svar) > 1e-9);
      // To forskellige fejl må ikke give samme tal. Så kunne forklaringen være den forkerte.
      if (!o.fejl.some(([x, k], n) => o.fejl.some(([y, l], m) => m > n && l !== k && taet(x, y)))) break;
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
