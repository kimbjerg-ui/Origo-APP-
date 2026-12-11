// Origo · Hvad der er klar og hvad der er på vej for hver faggruppe.
// `klar` er kapitel-id'er. Kun dem, der faktisk vises i den aktuelle variant, kommer med på forsiden.
// `kommer` er planlagt, ikke lovet. Ingen datoer. Nyt indhold skrives selv, og kilder noteres i RETTIGHEDER.md.
OB.FAG = {
  alle: [
    ['Histologi', 'Væv og celler, som man ser dem i mikroskop.'],
    ['Nervesystem og sanser', 'Fra nerve til smerte og reflekser.'],
    ['Fordøjelse, nyre, hormoner og åndedræt', 'Resten af fysiologien.'],
    ['Farmakologi, grundbegreber', 'Virkning og bivirkning. Doser skal komme fra autoriserede kilder.']
  ],
  fys: { navn: 'fysioterapi', klar: ['oevelser', 'klinfys', 'cellebiologi', 'fysiologi', 'kredslob', 'fordoejelse', 'patologi', 'biomekanik', 'biokemi', 'hygiejne', 'forflytning', 'mikrobiologi', 'bevaegelser', 'knogler', 'skulder', 'albue', 'hofte', 'fod', 'ryg'], kommer: [['Holdtræning med færdige forløb', 'Øvelser sat sammen til et pas med tidtager.']] },
  syg: { navn: 'sygepleje', klar: ['klinfys', 'cellebiologi', 'fysiologi', 'kredslob', 'fordoejelse', 'patologi', 'biomekanik', 'biokemi', 'hygiejne', 'forflytning', 'mikrobiologi'], kommer: [
    ['Vitale tegn og observation', 'Hvad der er normalt, og hvornår man reagerer.']
  ] },
  sosu: { navn: 'social- og sundhedsuddannelserne', klar: ['klinfys', 'cellebiologi', 'fysiologi', 'kredslob', 'fordoejelse', 'patologi', 'biomekanik', 'biokemi', 'hygiejne', 'forflytning', 'mikrobiologi'], kommer: [
    ['Ernæring og væske', 'Hvad kroppen har brug for, og hvad man ser efter.']
  ] },
  erg: { navn: 'ergoterapi', klar: ['klinfys', 'cellebiologi', 'fysiologi', 'kredslob', 'fordoejelse', 'patologi', 'biomekanik', 'biokemi', 'hygiejne', 'forflytning', 'mikrobiologi', 'skulder', 'albue', 'hofte', 'fod', 'ryg'], kommer: [
    ['Hånd og finmotorik', 'Anatomien bag greb og daglige aktiviteter.'],
    ['Ergonomi og arbejdsstillinger', 'Belastning og de gode stillinger.'],
    ['Aktivitetsanalyse', 'Hvilke strukturer en aktivitet bruger.']
  ] },
  med: { navn: 'medicin', klar: ['klinfys', 'cellebiologi', 'fysiologi', 'kredslob', 'fordoejelse', 'patologi', 'biomekanik', 'biokemi', 'hygiejne', 'forflytning', 'mikrobiologi', 'knogler'], kommer: [['Billeddiagnostik', 'Røntgen, CT og MR som anatomi i snit.']] },
  andre: { navn: 'dit fag', klar: ['klinfys', 'cellebiologi', 'fysiologi', 'kredslob', 'fordoejelse', 'patologi', 'biomekanik', 'biokemi', 'hygiejne', 'forflytning', 'mikrobiologi'], kommer: [] }
};
