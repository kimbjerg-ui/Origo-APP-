// Origo · anatomiske navne på tre sprog. Latin er grundnavnet i data; her står dansk og engelsk til hver.
// Format: latin | dansk (tomt = latin bruges også på dansk) | engelsk (efter Terminologia Anatomica / gængs engelsk brug).
// Valget (latin, dansk, engelsk) gælder alle steder: tekster, kort, quiz, søgning og 3D-etiketter.
const RAEKKER = `
M. supraspinatus|Overrygradsmusklen|Supraspinatus
M. infraspinatus|Underrygradsmusklen|Infraspinatus
M. teres minor|Lille rundmuskel|Teres minor
M. subscapularis|Underskulderbladsmusklen|Subscapularis
M. deltoideus|Deltamusklen|Deltoid
M. pectoralis major|Store brystmuskel|Pectoralis major
M. latissimus dorsi|Brede rygmuskel|Latissimus dorsi
M. teres major|Store rundmuskel|Teres major
M. coracobrachialis|Ravnenæbs-overarmsmusklen|Coracobrachialis
M. trapezius|Kappemusklen|Trapezius
M. levator scapulae|Skulderbladsløfteren|Levator scapulae
Mm. rhomboidei|Rombemusklerne|Rhomboids
M. serratus anterior|Forreste savtakkede muskel|Serratus anterior
M. pectoralis minor|Lille brystmuskel|Pectoralis minor
M. subclavius|Underkravebensmusklen|Subclavius
M. biceps brachii|Overarmens tohovedede muskel|Biceps brachii
M. triceps brachii|Overarmens trehovedede muskel|Triceps brachii
M. brachialis|Overarmsmusklen|Brachialis
M. brachioradialis|Overarms-spolebensmusklen|Brachioradialis
M. anconeus|Albuemusklen|Anconeus
M. supinator|Supinatoren (udadvenderen)|Supinator
M. pronator teres|Runde indadvender|Pronator teres
M. pronator quadratus|Firkantede indadvender|Pronator quadratus
M. flexor carpi radialis|Radiale håndledsbøjer|Flexor carpi radialis
M. palmaris longus||Palmaris longus
M. flexor carpi ulnaris|Ulnare håndledsbøjer|Flexor carpi ulnaris
M. flexor digitorum superficialis|Overfladiske fingerbøjer|Flexor digitorum superficialis
M. flexor digitorum profundus|Dybe fingerbøjer|Flexor digitorum profundus
M. flexor pollicis longus|Lange tommelfingerbøjer|Flexor pollicis longus
M. extensor carpi radialis longus|Lange radiale håndledsstrækker|Extensor carpi radialis longus
M. extensor carpi radialis brevis|Korte radiale håndledsstrækker|Extensor carpi radialis brevis
M. extensor digitorum|Fællesstrækkeren til fingrene|Extensor digitorum
M. extensor carpi ulnaris|Ulnare håndledsstrækker|Extensor carpi ulnaris
M. abductor pollicis longus|Lange tommelfingerafspreder|Abductor pollicis longus
M. extensor pollicis brevis|Korte tommelfingerstrækker|Extensor pollicis brevis
M. extensor pollicis longus|Lange tommelfingerstrækker|Extensor pollicis longus
Thenarmusklerne||Thenar muscles
Hypothenarmusklerne||Hypothenar muscles
M. adductor pollicis|Tommelfingertrækkeren|Adductor pollicis
Mm. lumbricales|Ormemusklerne|Lumbricals
Mm. interossei|Mellemknoglemusklerne|nterossei
M. iliopsoas|Hoftebøjeren (iliopsoas)|Iliopsoas
M. gluteus maximus|Store sædemuskel|Gluteus maximus
M. gluteus medius|Mellemste sædemuskel|Gluteus medius
M. gluteus minimus|Lille sædemuskel|Gluteus minimus
M. tensor fasciae latae|Lårfascie-spænderen|Tensor fasciae latae
M. piriformis|Pæremusklen|Piriformis
Mm. gemelli|Tvillingemusklerne|emelli
M. obturatorius internus||Obturator internus
M. obturatorius externus||Obturator externus
M. quadratus femoris|Firkantede lårmuskel|uadratus femoris
M. pectineus|Kammusklen|Pectineus
M. adductor longus|Lange lårtrækker|Adductor longus
M. adductor brevis|Korte lårtrækker|Adductor brevis
M. adductor magnus|Store lårtrækker|Adductor magnus
M. gracilis|Slanke lårmuskel|Gracilis
M. sartorius|Skræddermusklen|Sartorius
M. rectus femoris|Lige lårmuskel|Rectus femoris
Mm. vasti||Vasti
M. biceps femoris|Lårets tohovedede muskel|Biceps femoris
M. semitendinosus|Halvsenemusklen|Semitendinosus
M. semimembranosus|Halvhindemusklen|Semimembranosus
M. popliteus|Knæhasemusklen|Popliteus
M. gastrocnemius|Lægmusklen|Gastrocnemius
M. soleus|Flyndemusklen|Soleus
M. tibialis anterior|Forreste skinnebensmuskel|Tibialis anterior
M. extensor digitorum longus|Lange tåstrækker|Extensor digitorum longus
M. extensor hallucis longus|Lange storetåsstrækker|Extensor hallucis longus
M. peroneus longus|Lange lægbensmuskel|Fibularis longus
M. peroneus brevis|Korte lægbensmuskel|Fibularis brevis
M. tibialis posterior|Bageste skinnebensmuskel|Tibialis posterior
M. flexor digitorum longus|Lange tåbøjer|Flexor digitorum longus
M. flexor hallucis longus|Lange storetåsbøjer|Flexor hallucis longus
M. flexor digitorum brevis|Korte tåbøjer|Flexor digitorum brevis
M. abductor hallucis|Storetåsafspreder|Abductor hallucis
M. abductor digiti minimi|Lilletåsafspreder|Abductor digiti minimi
Mm. interossei pedis|Mellemknoglemusklerne i foden|nterossei of the foot
Mm. lumbricales pedis|Ormemusklerne i foden|umbricals of the foot
M. erector spinae|Rygstrækkeren|Erector spinae
Mm. multifidi|Multifidus-musklerne|Multifidi
Mm. rotatores||Rotatores
M. quadratus lumborum|Firkantede lændemuskel|Quadratus lumborum
M. splenius capitis et cervicis|Remmemusklerne|plenius capitis and cervicis
Mm. suboccipitales||Suboccipitals
M. rectus abdominis|Rette mavemuskel|Rectus abdominis
M. obliquus externus abdominis|Ydre skrå bugmuskel|External oblique
M. obliquus internus abdominis|Indre skrå bugmuskel|Internal oblique
M. transversus abdominis|Tværgående bugmuskel|Transversus abdominis
M. sternocleidomastoideus|Kopnikkeren|Sternocleidomastoid
Mm. scaleni|Trappemusklerne|Scalenes
M. longus colli et capitis||Longus colli and longus capitis
N. suprascapularis|Overskulderbladsnerven|Suprascapular nerve
N. axillaris||Axillary nerve
N. thoracicus longus|Lange brystnerve|Long thoracic nerve
N. dorsalis scapulae||Dorsal scapular nerve
N. thoracodorsalis||Thoracodorsal nerve
Nn. subscapulares||Subscapular nerves
Nn. pectorales||Pectoral nerves
N. musculocutaneus||Musculocutaneous nerve
N. radialis|Spolenerven|Radial nerve
N. accessorius (CN XI)||Accessory nerve (CN XI)
N. medianus|Midternerven|edian nerve
N. ulnaris|Albuenerven|Ulnar nerve
N. femoralis|Lårnerven|Femoral nerve
N. obturatorius||Obturator nerve
N. cutaneus femoris lateralis||Lateral femoral cutaneous nerve
N. gluteus superior||Superior gluteal nerve
N. gluteus inferior||Inferior gluteal nerve
N. ischiadicus|Iskiasnerven|Sciatic nerve
N. tibialis|Skinnebensnerven|Tibial nerve
N. peroneus communis|Fælles lægbensnerve|Common fibular nerve
N. peroneus profundus|Dybe lægbensnerve|Deep fibular nerve
N. peroneus superficialis|Overfladiske lægbensnerve|Superficial fibular nerve
N. phrenicus|Mellemgulvsnerven|Phrenic nerve
Rami dorsales||Dorsal rami
Nn. intercostales|Mellemribbensnerverne|Intercostal nerves
Scapula|Skulderblad|Scapula (shoulder blade)
Clavicula|Kraveben|Clavicle (collarbone)
Humerus|Overarmsknogle|Humerus
Radius|Spoleben|Radius
Ulna|Albueben|Ulna
Ossa carpi|Håndrodsknogler|Carpal bones
Ossa metacarpi|Mellemhåndsknogler|Metacarpal bones
Phalanges (hånd)|Fingerknogler|Phalanges (hand)
Os coxae|Hofteben|Hip bone
Femur|Lårben|Femur (thigh bone)
Patella|Knæskal|Patella (kneecap)
Tibia|Skinneben|Tibia (shin bone)
Fibula|Lægben|Fibula
Talus|Springben|Talus
Calcaneus|Hælben|Calcaneus (heel bone)
Ossa tarsi|Fodrodsknogler|Tarsal bones
Ossa metatarsi|Mellemfodsknogler|Metatarsal bones
Phalanges (fod)|Tåknogler|Phalanges (foot)
Vertebrae cervicales|Halshvirvler|Cervical vertebrae
Vertebrae thoracicae|Brysthvirvler|Thoracic vertebrae
Vertebrae lumbales|Lændehvirvler|Lumbar vertebrae
Os sacrum|Korsben|Sacrum
Sternum|Brystben|Sternum (breastbone)
Costae|Ribben|Ribs
Cartilago costalis|Ribbensbrusk|Costal cartilage
Cranium|Kraniet|Skull
Os hyoideum|Tungeben|Hyoid bone
Processus coracoideus|Ravnenæbsudspring|Coracoid process
Spina scapulae|Skulderbladsrygraden|Spine of the scapula
Cavitas glenoidalis|Ledskålen|Glenoid cavity
Fossa supraspinata||Supraspinous fossa
Fossa infraspinata||Infraspinous fossa
Fossa subscapularis||Subscapular fossa
Angulus superior og inferior||Superior and inferior angle
Margo medialis og lateralis||Medial and lateral border
Tuberculum supra- og infraglenoidale||Supra- and infraglenoid tubercles
Extremitas sternalis||Sternal end
Extremitas acromialis||Acromial end
Tuberculum conoideum||Conoid tubercle
Linea trapezoidea||Trapezoid line
Caput humeri||Head of the humerus
Collum anatomicum||Anatomical neck
Collum chirurgicum||Surgical neck
Tuberculum majus||Greater tubercle
Tuberculum minus||Lesser tubercle
Sulcus intertubercularis||Intertubercular sulcus
Tuberositas deltoidea||Deltoid tuberosity
Sulcus nervi radialis||Radial groove
Epicondylus medialis og lateralis||Medial and lateral epicondyle
Trochlea humeri||Trochlea of the humerus
Capitulum humeri||Capitulum of the humerus
Fossa olecrani||Olecranon fossa
Sulcus nervi ulnaris||Ulnar groove
Caput radii||Head of the radius
Collum radii||Neck of the radius
Tuberositas radii||Radial tuberosity
Processus styloideus radii||Radial styloid process
Tuberculum dorsale (Listers tuberkel)||Dorsal tubercle (Lister's tubercle)
Incisura ulnaris||Ulnar notch
Olecranon||Olecranon
Processus coronoideus||Coronoid process
Incisura trochlearis||Trochlear notch
Incisura radialis||Radial notch
Tuberositas ulnae||Ulnar tuberosity
Caput ulnae||Head of the ulna
Processus styloideus ulnae||Ulnar styloid process
Hamulus ossis hamati||Hook of the hamate
Tuberculum ossis scaphoidei||Tubercle of the scaphoid
Crista iliaca||Iliac crest
Spina iliaca anterior superior (SIAS)||Anterior superior iliac spine (ASIS)
Spina iliaca anterior inferior (SIAI)||Anterior inferior iliac spine (AIIS)
Spina iliaca posterior superior (SIPS)||Posterior superior iliac spine (PSIS)
Acetabulum||Acetabulum
Tuber ischiadicum||Ischial tuberosity
Foramen obturatum||Obturator foramen
Symphysis pubica||Pubic symphysis
Tuberculum pubicum||Pubic tubercle
Caput femoris||Head of the femur
Collum femoris||Neck of the femur
Trochanter major||Greater trochanter
Trochanter minor||Lesser trochanter
Linea aspera||Linea aspera
Condylus medialis og lateralis||Medial and lateral condyle
Tuberculum adductorium||Adductor tubercle
Facies articularis||Articular surface
Tuberositas tibiae||Tibial tuberosity
Eminentia intercondylaris||Intercondylar eminence
Margo anterior (skinnebenskanten)||Anterior border (shin)
Malleolus medialis||Medial malleolus
Malleolus lateralis||Lateral malleolus
Caput fibulae||Head of the fibula
Collum fibulae||Neck of the fibula
Trochlea tali||Trochlea of the talus
Caput tali||Head of the talus
Collum tali||Neck of the talus
Tuber calcanei||Calcaneal tuberosity
Sustentaculum tali||Sustentaculum tali
Talus og calcaneus||Talus and calcaneus
Os naviculare med tuberositas||Navicular bone with tuberosity
Os cuboideum||Cuboid bone
Os cuneiforme mediale, intermedium og laterale||Medial, intermediate and lateral cuneiform bones
Foramen transversarium||Transverse foramen
Promontorium||Sacral promontory
Foramina sacralia||Sacral foramina
Facies auricularis (SI-leddet)||Auricular surface (sacroiliac joint)
Manubrium||Manubrium
Processus xiphoideus||Xiphoid process
Incisura jugularis||Jugular notch
Caput, collum og tuberculum costae||Head, neck and tubercle of the rib
`.trim().split('\n').map(l => l.split('|'));

export const VALG = [['la', 'Latin'], ['da', 'Dansk'], ['en', 'English']];
const NOEGLE = 'origo-navne';
export const NAVNSPROG = (() => {
  try { const s = localStorage.getItem(NOEGLE); if (s === 'la' || s === 'da' || s === 'en') return s; } catch (e) { }
  try { if (localStorage.getItem('origo-sprog') === 'en') return 'en'; } catch (e) { }
  return 'la';
})();
export function saetNavne(v) { try { localStorage.setItem(NOEGLE, v); } catch (e) { } location.reload(); }

// Opslag: latinsk navn (og kernen uden M./N.-forstavelse) til dansk og engelsk.
const TIL = { da: new Map(), en: new Map() }, ALLE = new Map();
const kerne = s => s.replace(/^(Mm?|Nn?)\.\s+/, '');
const lille = s => s.charAt(0).toLowerCase() + s.slice(1);
for (const [la, da, en] of RAEKKER) {
  const d = da || la;
  for (const [nogle, dv, ev] of [[la, d, en]]) { TIL.da.set(nogle, dv); TIL.en.set(nogle, ev); ALLE.set(nogle, [la, d, en]); }
  const k = kerne(la);
  if (k !== la) {
    TIL.da.set(k, da ? d : k); TIL.en.set(k, en.replace(/ (muscles?|nerves?)$/, ''));
    ALLE.set(k, [la, d, en]);
  }
}
let RX = null;
if (NAVNSPROG !== 'la') {
  const nogler = [...TIL[NAVNSPROG].keys()].filter(k => TIL[NAVNSPROG].get(k) !== k).sort((a, b) => b.length - a.length);
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  RX = new RegExp('(?<![\\p{L}\\d])(' + nogler.map(esc).join('|') + ')(?![\\p{L}\\d])', 'giu');
}
// Oversæt latinske navne i en tekst til det valgte navnesprog.
export function N(s) {
  if (!RX || !s || typeof s !== 'string') return s;
  const m = TIL[NAVNSPROG];
  const hel = s.trim();
  return s.replace(RX, (x, k) => {
    let v = m.get(k) ?? m.get(x.charAt(0).toUpperCase() + x.slice(1)) ?? m.get(k.charAt(0).toUpperCase() + k.slice(1));
    if (!v) return x;
    if (hel !== x) v = v.replace(/ \([^)]*\)$/, '');
    return x.charAt(0) === x.charAt(0).toLowerCase() && x.charAt(0) !== x.charAt(0).toUpperCase() ? lille(v) : v;
  });
}
// Alle skrivemåder af et navn, så et svar på latin, dansk eller engelsk altid tæller i quizzer.
export function alleNavne(la) { const r = ALLE.get(la) || ALLE.get(kerne(la)); return r ? r.concat(r.map(kerne)).filter(Boolean) : []; }
