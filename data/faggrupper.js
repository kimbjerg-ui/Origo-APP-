// Origo · Hvad der er klar og hvad der er på vej for hver faggruppe.
// `klar` er kapitel-id'er. Kun dem, der faktisk vises i den aktuelle variant, kommer med på forsiden.
// `kommer` er planlagt, ikke lovet. Ingen datoer. Nyt indhold skrives selv, og kilder noteres i RETTIGHEDER.md.
OB.FAG = {
  alle: [
    ['Biokemi og metabolisme', 'Energi, enzymer og stofskifte. Alle uddannelser har det.'],
    ['Histologi', 'Væv og celler, som man ser dem i mikroskop.'],
    ['Mikrobiologi og infektion', 'Smitteveje, hygiejne og forsvar mod infektion.'],
    ['Nervesystem og sanser', 'Fra nerve til smerte og reflekser.'],
    ['Fordøjelse, nyre, hormoner og åndedræt', 'Resten af fysiologien.'],
    ['Farmakologi, grundbegreber', 'Virkning og bivirkning. Doser skal komme fra autoriserede kilder.']
  ],
  fys: { navn: 'fysioterapi', klar: ['oevelser', 'klinfys', 'cellebiologi', 'fysiologi', 'kredslob', 'fordoejelse', 'patologi', 'biomekanik', 'bevaegelser', 'knogler', 'skulder', 'albue', 'hofte', 'fod', 'ryg'], kommer: [['Holdtræning med færdige forløb', 'Øvelser sat sammen til et pas med tidtager.']] },
  syg: { navn: 'sygepleje', klar: ['klinfys', 'cellebiologi', 'fysiologi', 'kredslob', 'fordoejelse', 'patologi', 'biomekanik'], kommer: [
    ['Vitale tegn og observation', 'Hvad der er normalt, og hvornår man reagerer.'],
    ['Hygiejne og smitteforebyggelse', 'Håndhygiejne og barrierepleje.'],
    ['Forflytning og løft', 'Anatomien bag sikre løft.']
  ] },
  sosu: { navn: 'social- og sundhedsuddannelserne', klar: ['klinfys', 'cellebiologi', 'fysiologi', 'kredslob', 'fordoejelse', 'patologi', 'biomekanik'], kommer: [
    ['Forflytning og løft', 'Sådan skåner du ryggen, og sådan hjælper du sikkert.'],
    ['Hygiejne og smitteforebyggelse', 'Det vigtigste i hverdagen.'],
    ['Ernæring og væske', 'Hvad kroppen har brug for, og hvad man ser efter.']
  ] },
  erg: { navn: 'ergoterapi', klar: ['klinfys', 'cellebiologi', 'fysiologi', 'kredslob', 'fordoejelse', 'patologi', 'biomekanik', 'skulder', 'albue', 'hofte', 'fod', 'ryg'], kommer: [
    ['Hånd og finmotorik', 'Anatomien bag greb og daglige aktiviteter.'],
    ['Ergonomi og arbejdsstillinger', 'Belastning og de gode stillinger.'],
    ['Aktivitetsanalyse', 'Hvilke strukturer en aktivitet bruger.']
  ] },
  med: { navn: 'medicin', klar: ['klinfys', 'cellebiologi', 'fysiologi', 'kredslob', 'fordoejelse', 'patologi', 'biomekanik', 'knogler'], kommer: [['Billeddiagnostik', 'Røntgen, CT og MR som anatomi i snit.']] },
  andre: { navn: 'dit fag', klar: ['klinfys', 'cellebiologi', 'fysiologi', 'kredslob', 'fordoejelse', 'patologi', 'biomekanik'], kommer: [] }
};
