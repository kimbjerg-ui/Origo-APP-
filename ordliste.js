// Origo · Tutorens ordliste: hverdagsord og stavemåder -> fagord, som findes i lektionerne.
// Tilføj en linje: 'hverdagsord': 'fagord fagord'. Ord, der ikke findes i materialet, bruges ikke, så det er ufarligt at skrive for meget.
// Nøglen skal være ét ord (bindestreg som i 'p-værdi' er ok). Efter en ændring: hæv ?v= i ai.js og CACHE i sw.js.
export const SYN = {
  'forkølelse': 'luftvej infektion virus', 'forkølet': 'luftvej infektion virus', 'influenza': 'virus infektion', 'feber': 'temperatur infektion', 'betændelse': 'inflammation infektion',
  'hjerteanfald': 'infarkt iskæmi blodprop', 'blodprop': 'trombe koagulation', 'slagtilfælde': 'apopleksi blodprop hjerne', 'hjertestop': 'hlr genoplivning', 'genoplivning': 'hlr hjertestop',
  'hjertebanken': 'puls arytmi', 'hjerteslag': 'puls slagvolumen', 'blodtryksfald': 'blodtryk hypotension', 'forhøjet': 'hypertension blodtryk', 'sukkersyge': 'diabetes insulin blodsukker', 'blodsukker': 'glukose insulin',
  'væskemangel': 'dehydrering væske', 'tørst': 'væske dehydrering', 'urin': 'nyre væske', 'tisse': 'urin nyre', 'afføring': 'tarm fordøjelse', 'mave': 'fordøjelse mavesæk', 'tarm': 'fordøjelse',
  'knogleskørhed': 'osteoporose knogle', 'knoglebrud': 'fraktur knogle', 'forstuvning': 'ledbånd led', 'muskelømhed': 'muskel træning', 'træthed': 'søvn energi stofskifte', 'søvn': 'stress restitution',
  'vægttab': 'energi ernæring', 'overvægt': 'energi ernæring', 'kost': 'ernæring næringsstof', 'mad': 'ernæring næringsstof', 'vitamin': 'ernæring næringsstof', 'smerte': 'smertestillende nsaid', 'smertestillende': 'nsaid smerte',
  'penicillin': 'antibiotika', 'bakterie': 'mikroorganisme infektion', 'virus': 'mikroorganisme infektion', 'smitte': 'smittekæde hygiejne', 'håndvask': 'håndhygiejne', 'vaccine': 'vaccination immunforsvar',
  'allergi': 'immunforsvar', 'kræft': 'tumor celle', 'angst': 'stress psykologi', 'depression': 'psykologi', 'samtykke': 'patientrettigheder etik', 'tavshedspligt': 'patientrettigheder etik', 'journal': 'patientrettigheder dokumentation',
  'røntgen': 'stråling billeddiagnostik', 'mr': 'billeddiagnostik scanning', 'scanning': 'billeddiagnostik', 'ultralyd': 'billeddiagnostik', 'ekg': 'hjerte elektrisk', 'iltmætning': 'saturation puls', 'saturation': 'iltmætning',
  'vejrtrækning': 'respiration lunge', 'åndedræt': 'respiration lunge', 'åndenød': 'dyspnø lunge', 'mellemgulv': 'diafragma vejrtrækning', 'blodtryk': 'tryk kar', 'blodårer': 'kar arterie vene',
  'løfte': 'forflytning løft', 'rygskade': 'forflytning løft', 'p-værdi': 'signifikans statistik', 'signifikans': 'pværdi statistik', 'plagiat': 'kildekritik', 'studie': 'evidens forsøg', 'forskning': 'evidens forsøg',
  // Tilføjet: flere hverdagsord og stavemåder
  'hovedpine': 'smerte hjerne nervesystem', 'svimmel': 'blodtryk hypotension', 'besvimelse': 'blodtryk hypotension', 'kvalme': 'fordøjelse mave', 'opkast': 'fordøjelse mave', 'diarré': 'tarm fordøjelse væske',
  'forstoppelse': 'tarm fordøjelse', 'halsbrand': 'mavesyre fordøjelse', 'galdesten': 'galde fordøjelse', 'lever': 'fordøjelse stofskifte', 'bugspytkirtel': 'insulin fordøjelse', 'skjoldbruskkirtel': 'hormon stofskifte',
  'hormoner': 'hormon', 'stofskifte': 'energi metabolisme', 'kondital': 'iltoptagelse kondition', 'kondition': 'iltoptagelse hjerte', 'puls': 'hjerte slagvolumen', 'maxpuls': 'puls hjerte',
  'muskelkraft': 'muskel kraft', 'styrketræning': 'muskel træning', 'opvarmning': 'træning muskel', 'udstrækning': 'muskel led', 'ømme': 'muskel træning', 'krampe': 'muskel elektrolyt', 'seneskade': 'sene muskel',
  'led': 'ledbrusk ledkapsel', 'slidgigt': 'artrose ledbrusk', 'gigt': 'artrose inflammation', 'ryg': 'rygsøjle', 'nakke': 'rygsøjle', 'iskias': 'nerve rygsøjle', 'diskusprolaps': 'rygsøjle nerve',
  'nerve': 'nervesystem', 'refleks': 'nervesystem', 'hjerne': 'nervesystem', 'hukommelse': 'hjerne nervesystem', 'lammelse': 'nervesystem nerve', 'følelse': 'nerve nervesystem',
  'sår': 'sårheling inflammation', 'sårheling': 'inflammation væv', 'blødning': 'koagulation blodplader', 'blodplader': 'koagulation', 'blodtype': 'transfusion blodtyper', 'blodprøve': 'laboratorium prøve',
  'hæmoglobin': 'blod ilt', 'blodmangel': 'hæmoglobin blod', 'jern': 'hæmoglobin blod', 'ilt': 'respiration lunge', 'lunger': 'lunge respiration', 'astma': 'lunge luftvej', 'rygning': 'lunge kar',
  'iltmangel': 'ilt respiration', 'kuldioxid': 'respiration lunge', 'ph': 'syre base', 'syrebase': 'ph', 'natrium': 'elektrolyt', 'kalium': 'elektrolyt', 'salt': 'natrium elektrolyt', 'væske': 'væskebalance',
  'ødem': 'væske lymfe', 'hævelse': 'ødem inflammation', 'rødme': 'inflammation', 'varme': 'inflammation temperatur', 'infektion': 'mikroorganisme', 'antibiotika': 'infektion bakterie', 'resistens': 'antibiotika bakterie',
  'sprit': 'håndhygiejne', 'handsker': 'værnemidler hygiejne', 'mundbind': 'værnemidler hygiejne', 'isolation': 'smitte hygiejne', 'steril': 'hygiejne', 'mrsa': 'antibiotika resistens',
  'medicin': 'farmakologi lægemiddel', 'bivirkning': 'farmakologi lægemiddel', 'dosis': 'farmakologi', 'tablet': 'farmakologi lægemiddel', 'blodfortyndende': 'koagulation trombe', 'binyre': 'hormon', 'kortison': 'binyrebark hormon inflammation',
  'strålebehandling': 'stråling kræft', 'kemoterapi': 'kræft tumor', 'tumor': 'celle kræft', 'celledeling': 'celle dna', 'gener': 'dna genetik', 'arvelig': 'genetik gen', 'dna': 'gen genetik',
  'ct': 'billeddiagnostik stråling', 'blodsukkerfald': 'insulin blodsukker', 'hypoglykæmi': 'blodsukker insulin', 'førstehjælp': 'akut genoplivning', 'bevidstløs': 'akut hlr', 'stabilt': 'sideleje akut', 'sideleje': 'akut bevidstløs',
  'hjertestarter': 'hjertestop hlr', 'aed': 'hjertestarter hlr', 'brandsår': 'akut', 'forbrænding': 'akut', 'tryk': 'blodtryk', 'bmi': 'ernæring energi', 'protein': 'ernæring', 'kulhydrat': 'ernæring energi glukose',
  'fedt': 'ernæring energi', 'fibre': 'ernæring fordøjelse', 'alkohol': 'folkesundhed', 'rygestop': 'folkesundhed', 'motion': 'folkesundhed træning', 'anbefaling': 'folkesundhed', 'stress': 'psykologi', 'krise': 'psykologi',
  'kommunikation': 'samtale psykologi', 'samtale': 'kommunikation', 'lytte': 'samtale kommunikation', 'etik': 'patientrettigheder', 'lovgivning': 'sundhedsloven patientrettigheder', 'klage': 'patientrettigheder',
  'statistik': 'evidens', 'studiedesign': 'evidens forsøg', 'kilder': 'kildekritik evidens', 'pubmed': 'evidens', 'bias': 'skævhed evidens', 'placebo': 'forsøg evidens'
};
