// Origo · anatomiske navne på tre sprog. Latin er grundnavnet i data; her står dansk og engelsk til hver.
// Format: latin | dansk (tomt = latin bruges også på dansk) | engelsk (efter Terminologia Anatomica / gængs engelsk brug).
// Valget (latin, dansk, engelsk) gælder alle steder: tekster, kort, quiz, søgning og 3D-etiketter.
const RAEKKER = `
M. supraspinatus||Supraspinatus muscle
M. infraspinatus||Infraspinatus muscle
M. teres minor||Teres minor muscle
M. subscapularis||Subscapularis muscle
M. deltoideus|Deltamusklen|Deltoid muscle
M. pectoralis major|Store brystmuskel|Pectoralis major muscle
M. latissimus dorsi|Brede rygmuskel|Latissimus dorsi muscle
M. teres major||Teres major muscle
M. coracobrachialis||Coracobrachialis muscle
M. trapezius|Kappemusklen|Trapezius muscle
M. levator scapulae||Levator scapulae muscle
Mm. rhomboidei||Rhomboid muscles
M. serratus anterior||Serratus anterior muscle
M. pectoralis minor|Lille brystmuskel|Pectoralis minor muscle
M. subclavius||Subclavius muscle
M. biceps brachii|Overarmens tohovedede muskel|Biceps brachii muscle
M. triceps brachii|Overarmens trehovedede muskel|Triceps brachii muscle
M. brachialis||Brachialis muscle
M. brachioradialis||Brachioradialis muscle
M. anconeus||Anconeus muscle
M. supinator||Supinator muscle
M. pronator teres||Pronator teres muscle
M. pronator quadratus||Pronator quadratus muscle
M. flexor carpi radialis||Flexor carpi radialis muscle
M. palmaris longus||Palmaris longus muscle
M. flexor carpi ulnaris||Flexor carpi ulnaris muscle
M. flexor digitorum superficialis||Flexor digitorum superficialis muscle
M. flexor digitorum profundus||Flexor digitorum profundus muscle
M. flexor pollicis longus||Flexor pollicis longus muscle
M. extensor carpi radialis longus||Extensor carpi radialis longus muscle
M. extensor carpi radialis brevis||Extensor carpi radialis brevis muscle
M. extensor digitorum||Extensor digitorum muscle
M. extensor carpi ulnaris||Extensor carpi ulnaris muscle
M. abductor pollicis longus||Abductor pollicis longus muscle
M. extensor pollicis brevis||Extensor pollicis brevis muscle
M. extensor pollicis longus||Extensor pollicis longus muscle
Thenarmusklerne||Thenar muscles
Hypothenarmusklerne||Hypothenar muscles
M. adductor pollicis||Adductor pollicis muscle
Mm. lumbricales||Lumbrical muscles
Mm. interossei||Interosseous muscles
M. iliopsoas||Iliopsoas muscle
M. gluteus maximus|Store sædemuskel|Gluteus maximus muscle
M. gluteus medius|Mellemste sædemuskel|Gluteus medius muscle
M. gluteus minimus|Lille sædemuskel|Gluteus minimus muscle
M. tensor fasciae latae||Tensor fasciae latae muscle
M. piriformis||Piriformis muscle
Mm. gemelli||Gemellus muscles
M. obturatorius internus||Obturator internus muscle
M. obturatorius externus||Obturator externus muscle
M. quadratus femoris||Quadratus femoris muscle
M. pectineus||Pectineus muscle
M. adductor longus||Adductor longus muscle
M. adductor brevis||Adductor brevis muscle
M. adductor magnus||Adductor magnus muscle
M. gracilis||Gracilis muscle
M. sartorius|Skræddermusklen|Sartorius muscle
M. rectus femoris||Rectus femoris muscle
Mm. vasti||Vastus muscles
M. biceps femoris||Biceps femoris muscle
M. semitendinosus||Semitendinosus muscle
M. semimembranosus||Semimembranosus muscle
M. popliteus||Popliteus muscle
M. gastrocnemius|Lægmusklen|Gastrocnemius muscle
M. soleus||Soleus muscle
M. tibialis anterior||Tibialis anterior muscle
M. extensor digitorum longus||Extensor digitorum longus muscle
M. extensor hallucis longus||Extensor hallucis longus muscle
M. peroneus longus||Fibularis longus muscle
M. peroneus brevis||Fibularis brevis muscle
M. tibialis posterior||Tibialis posterior muscle
M. flexor digitorum longus||Flexor digitorum longus muscle
M. flexor hallucis longus||Flexor hallucis longus muscle
M. flexor digitorum brevis||Flexor digitorum brevis muscle
M. abductor hallucis||Abductor hallucis muscle
M. abductor digiti minimi||Abductor digiti minimi muscle
Mm. interossei pedis||Interosseous muscles of the foot
Mm. lumbricales pedis||Lumbrical muscles of the foot
M. erector spinae|Rygstrækkeren|Erector spinae muscle
Mm. multifidi||Multifidus muscles
Mm. rotatores||Rotator muscles
M. quadratus lumborum||Quadratus lumborum muscle
M. splenius capitis et cervicis||Splenius capitis and cervicis muscles
Mm. suboccipitales||Suboccipital muscles
M. rectus abdominis|Rette mavemuskel|Rectus abdominis muscle
M. obliquus externus abdominis||External oblique muscle
M. obliquus internus abdominis||Internal oblique muscle
M. transversus abdominis||Transversus abdominis muscle
M. sternocleidomastoideus||Sternocleidomastoid muscle
Mm. scaleni||Scalene muscles
M. longus colli et capitis||Longus colli and longus capitis muscles
N. suprascapularis||Suprascapular nerve
N. axillaris||Axillary nerve
N. thoracicus longus||Long thoracic nerve
N. dorsalis scapulae||Dorsal scapular nerve
N. thoracodorsalis||Thoracodorsal nerve
Nn. subscapulares||Subscapular nerves
Nn. pectorales||Pectoral nerves
N. musculocutaneus||Musculocutaneous nerve
N. radialis||Radial nerve
N. accessorius (CN XI)||Accessory nerve (CN XI)
N. medianus||Median nerve
N. ulnaris||Ulnar nerve
N. femoralis||Femoral nerve
N. obturatorius||Obturator nerve
N. cutaneus femoris lateralis||Lateral femoral cutaneous nerve
N. gluteus superior||Superior gluteal nerve
N. gluteus inferior||Inferior gluteal nerve
N. ischiadicus|Iskiasnerven|Sciatic nerve
N. tibialis||Tibial nerve
N. peroneus communis||Common fibular nerve
N. peroneus profundus||Deep fibular nerve
N. peroneus superficialis||Superficial fibular nerve
N. phrenicus||Phrenic nerve
Rami dorsales||Dorsal rami
Nn. intercostales||Intercostal nerves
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
