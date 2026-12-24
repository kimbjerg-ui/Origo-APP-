# Danske gloser til 3D-strukturernes engelske/latinske navne. Regelbaseret oversættelse (ord for ord) + faste navne.
# Bruges af gen/kropsog.py. Skal gennemlæses af en fagperson inden bred brug.
import re
FAST = {  # hele navne
 'Humerus':'Overarmsknogle (humerus)','Clavicle':'Kraveben (clavicula)','Scapula':'Skulderblad (scapula)','Radius':'Spoleben (radius)','Ulna':'Albueben (ulna)',
 'Femur':'Lårben (femur)','Tibia':'Skinneben (tibia)','Fibula':'Lægben (fibula)','Patella':'Knæskal (patella)','Calcaneus':'Hælben (calcaneus)','Talus':'Springben (talus)',
 'Cuboid bone':'Terningben (os cuboideum)','Navicular bone':'Båd­ben i foden (os naviculare)','Medial cuneiform bone':'Mediale kileben','Intermediate cuneiform bone':'Mellemste kileben','Lateral cuneiform bone':'Laterale kileben',
 'Capitate':'Hovedben (os capitatum)','Hamate':'Hageben (os hamatum)','Lunate bone':'Månebenet (os lunatum)','Pisiform':'Ærtebenet (os pisiforme)','Scaphoid':'Båd­benet i hånden (os scaphoideum)','Trapezium':'Store mangekantben (os trapezium)','Trapezoid':'Lille mangekantben (os trapezoideum)','Triquetrum':'Trekantbenet (os triquetrum)',
 'Sesamoid bones of hand':'Sesamknogler i hånden','Sesamoid bones of foot':'Sesamknogler i foden','Body of sternum':'Brystbenets krop (corpus sterni)','Manubrium of sternum':'Brystbenets håndtag (manubrium sterni)','Xiphoid process':'Sværdtap (processus xiphoideus)',
 'Labrum glenoidale':'Ledlæbe (labrum glenoidale)','Meniscus lateralis':'Lateral menisk','Meniscus medialis':'Medial menisk','Anterior horn of Lateral meniscus':'Lateral menisk, forhorn','Posterior horn of Lateral meniscus':'Lateral menisk, bagerste horn','Anterior horn of Medial meniscus':'Medial menisk, forhorn','Posterior horn of Medial meniscus':'Medial menisk, bagerste horn',
 'Lig. cruciatum anterius':'Forreste korsbånd (ACL)','Lig. cruciatum posterius':'Bageste korsbånd (PCL)','Lig. collaterale fibulare':'Laterale kollateralbånd (LCL)','Tractus iliotibialis':'IT-bånd (tractus iliotibialis)',
 'Calcaneal tendon':'Akillessene (tendo calcaneus)','Pes anserinus':'Gåsefod (pes anserinus)','Pes anserine bursa':'Gåsefodens slimsæk (bursa anserina)','Infrapatellar fat pad':'Hoffas fedtpude (infrapatellart fedtlegeme)',
 'Lig. talofibulare anterius':'Forreste talofibulare ledbånd','Lig. calcaneofibulare':'Calcaneofibulare ledbånd','Posterior talocalcaneal ligament':'Bageste talocalcaneare ledbånd',
 'Quadriceps common tendon and patellar ligament':'Quadricepssene og patellarsene (lig. patellae)','Transverse ligament of knee':'Tværgående knæligament (lig. transversum genus)',
 'Radial annular ligament':'Ringbåndet om radiushovedet (lig. anulare radii)','Quadrate ligament':'Firkantet ledbånd (lig. quadratum)','Interosseous membrane of forearm':'Interosseøs membran i underarmen',
 'Triangular fibro cartilage disc':'Trekantet fibrobruskskive (TFCC)','Flexor retinaculum':'Retinaculum flexorum (karpaltunnelens tag)','Extensor retinaculum of wrist':'Retinaculum extensorum ved håndleddet',
 'Subacromial bursa':'Subacromial slimsæk','Subdeltoid bursa':'Subdeltoid slimsæk','Subacromial-subdeltoid bursa':'Subacromial-subdeltoid slimsæk','Aponeurosis palmaris':'Håndfladens aponeurose (aponeurosis palmaris)',
 'Bicipital aponeurosis':'Bicepsaponeurosen (aponeurosis bicipitalis)','Deltoid muscle':'M. deltoideus','Rhomboid major muscle':'M. rhomboideus major','Rhomboid minor muscle':'M. rhomboideus minor',
 'Latissimus dorsi':'M. latissimus dorsi','Levator scapulae':'M. levator scapulae','Pectoralis major':'M. pectoralis major','Teres major muscle':'M. teres major','Teres minor muscle':'M. teres minor',
 'Coracobrachialis muscle':'M. coracobrachialis','Brachialis muscle':'M. brachialis','Anconeus muscle':'M. anconeus','Supinator':'M. supinator','Pronator quadratus':'M. pronator quadratus',
 'Capsula articularis (art. humeri)':'Skulderleddets ledkapsel','Capsula articularis (art. genus)':'Knæleddets ledkapsel','Capsule of talocrural joint':'Ankelledets ledkapsel (talocrural)',
 'Articular capsule of elbow joint':'Albueleddets ledkapsel','Intercarpal articulations':'Intercarpale led (mellem håndrodsknoglerne)','Medial marginal vein':'Medial randvene','Lateral marginal vein':'Lateral randvene',
}
W = {  # ord for ord (engelsk/latin -> dansk)
 'superior':'øvre','inferior':'nedre','medial':'mediale','lateral':'laterale','anterior':'forreste','posterior':'bageste','deep':'dybe','superficial':'overfladiske','dorsal':'dorsale','palmar':'palmare','plantar':'plantare','proximal':'proksimale','distal':'distale','common':'fælles','transverse':'tværgående','oblique':'skrå','interosseous':'interosseøse','interosseus':'interosseøse','interossei':'interossei','collateral':'kollaterale','articular':'artikulære','radial':'radiale','ulnar':'ulnare','fibular':'fibulare','tibial':'tibiale','intermediate':'mellemste','middle':'mellemste','long':'lange','short':'korte','thickened':'fortykkede','fibrous':'fibrøse','synovial':'synoviale','subcutaneous':'subkutane','subtendinous':'subtendinøse','intratendinous':'intratendinøse','prepatellar':'prepatellare','infrapatellar':'infrapatellare','suprapatellar':'suprapatellare','first':'1.','second':'2.','third':'3.','fourth':'4.','fifth':'5.','1st':'1.','2nd':'2.','2d':'2.','3rd':'3.','3d':'3.','4th':'4.','5th':'5.','radiate':'udstrålende','cruciform':'korsformede','annular':'ringformede','retinaculum':'retinaculum',
 'ligament':'ledbånd','ligaments':'ledbånd','lig.':'ledbånd','capsule':'ledkapsel','capsules':'ledkapsler','bursa':'slimsæk','bursae':'slimsække','sheath':'skede','sheaths':'skeder','tendon':'sene','tendons':'sener','muscle':'','muscles':'muskler','bone':'','bones':'knogler','nerve':'nerve','nerves':'nerver','artery':'arterie','arteries':'arterier','vein':'vene','veins':'vener','branch':'gren','branches':'grene','br':'gren','nn':'nerver','n':'nerve','root':'rod','roots':'rødder','head':'hoved','joint':'led','joints':'led','disc':'skive','cartilage':'brusk','cart':'brusk','art':'ledbrusk','carts':'brusk','arch':'bue','network':'net','network.':'net','fat':'fedt','pad':'pude','hood':'hætte','apparatus':'apparat','membrane':'membran','recess':'recessus','connections':'forbindelser','part':'del','of':'af','and':'og','the':'','on':'på','to':'til','or':'eller','tendinum':'sener','vaginae':'skeder','in':'i','end':'ende','divisions':'divisioner','digital':'digitale','digits':'fingre','digitorum':'digitorum','finger':'finger','fingers':'fingre','toe':'tå','toes':'tæer','foot':'fod','hand':'hånd','wrist':'håndled','elbow':'albue','knee':'knæ','ankle':'ankel','ankel':'ankel','phalanx':'falanks','phalanges':'falanger','phalangeal':'falangeale','metacarpal':'mellemhåndsknogle','metacarpals':'mellemhåndsknogler','metatarsal':'mellemfodsknogle','metatarsals':'mellemfodsknogler','vertebra':'hvirvel','rib':'ribben','cutaneous':'kutan','communicating':'forbindende','recurrent':'rekurrent','proper':'egentlige','princeps':'princeps','pollicis':'pollicis','thumb':'tommelfinger','cuneometatarsal':'cuneometatarsale','tarsometatarsal':'tarsometatarsale','tarsal':'tarsale','calcaneal':'calcaneale','carpal':'carpale','carpometacarpal':'carpometacarpale','intercarpal':'intercarpale','intercuneiform':'intercuneiforme','metacarpophalangeal':'metacarpophalangeale','metatarsophalangeal':'metatarsophalangeale','interphalangeal':'interphalangeale','radiocarpal':'radiocarpale','radioscaphocapitate':'radioscaphocapitate','radio-ulnar':'radioulnare','tibiofibular':'tibiofibulare','tibiotalar':'tibiotalare','talocalcaneal':'talocalcaneare','talofibular':'talofibulare','talonavicular':'talonaviculare','tibiocalcaneal':'tibiocalcaneare','tibionavicular':'tibionaviculare','calcaneocuboid':'calcaneocuboide','calcaneonavicular':'calcaneonaviculare','cuboideonavicular':'cuboideonaviculare','cuneocuboid':'cuneocuboide','cuneonavicular':'cuneonaviculare','genicular':'genikulære','saphenous':'saphenøs','sural':'sural','femoralis':'femoralis','lumbrical':'lumbrical','lumbricals':'lumbricales','interosseus':'interosseus','stage':'','humeral':'humerale','glenohumeral':'glenohumerale','acromioclavicular':'acromioclaviculære','sternoclavicular':'sternoclaviculære','costoclavicular':'costoclaviculære','coracoclavicular':'coracoclaviculære','scapular':'scapulære','conoid':'conoideum','trapezoid':'trapezoideum','subclavian':'subclavia','circumflex':'circumflexa','suprascapular':'suprascapulær','axillary':'axillaris','brachial':'brachiale','plexus':'plexus','truncus':'truncus','fasciculus':'fasciculus','lateralis':'lateralis','medialis':'medialis','posterior.':'bageste','cuboid':'terningben','navicular':'båd­ben','cuneiform':'kileben','hallucis':'hallucis','aponeurosis':'aponeurose','sesamoid':'sesam','intersesamoid':'intersesamoide','ulnotriquetral':'ulnotriquetrale','ulnopisiform':'ulnopisiforme','ulnocarpal':'ulnocarpale','pisohamate':'pisohamate','pisometacarpal':'pisometacarpale','pisotriquetral':'pisotriquetrale','capitohamate':'capitohamate','trapezoideocapitate':'trapezoideocapitate','trapeziotrapezoidal':'trapeziotrapezoidale','scapholunate':'scapholunare','scaphocapitate':'scaphocapitate','scaphotriquetral':'scaphotriquetrale','scaphotrapeziotrapezoidal':'scaphotrapeziotrapezoidale','lunotriquetral':'lunotriquetrale','triquetrocapitate':'triquetrocapitate','triquetrohamate':'triquetrohamate','bifurcatum':'bifurcatum','cervical':'cervikale','cord':'streng','syndesmosis':'syndesmose','radioulnar':'radioulnare','bicipitoradial':'bicipitoradial','cubital':'kubital','olecranon':'olecranon','coracobrachial':'coracobrachial','infraserratus':'infraserrat','supraserratus':'supraserrat','levator':'levator','semimembranosus':'semimembranosus','gastrocnemius':'gastrocnemius','popliteal':'poplitea','subpopliteal':'subpopliteal','biceps':'biceps','triceps':'triceps','femoris':'femoris','brachii':'brachii','digiti':'digiti','minimi':'minimi','tertius':'tertius','retinaculum':'retinaculum','mm.':'mm.','antebrachial':'antebrachiale','fascia':'fascie','fibularis':'fibularis','subscapularis':'subscapularis','infraspinatus':'infraspinatus','latissimus':'latissimus','trapezius':'trapezius','teres':'teres','major':'major','minor':'minor','ulnaris':'ulnaris','radialis':'radialis','carpi':'carpi','brevis':'brevis','longus':'longus','profundus':'profundus','pronator':'pronator','abductor':'abductor','adductor':'adductor','opponens':'opponens','pollicis':'pollicis','hallux':'hallux','ankel':'ankel','inferius':'inferior','inferius.':'inferior','extensorum':'extensorum','flexorum':'flexorum','cruris':'cruris','interossea':'interossea','membrana':'membran','mm':'mm.','fibularis.':'fibularis','tibialis':'tibialis','vastus':'vastus','rectus':'rectus','intermedius':'intermedius','popliteus':'popliteus','sartorius':'sartorius','gracilis':'gracilis','semitendinosus':'semitendinosus','articularis':'articularis','genus':'genus','quadriceps':'quadriceps','patellar':'patellare','ankle.':'ankel',
}
ADJ_AFTER = set()
def tr0(n):
    if n in FAST: return FAST[n]
    s = re.sub(r'\s+', ' ', n.strip())
    if s.startswith(('M. ', 'N. ', 'A. ', 'V. ')): return None
    out = []
    for tok in re.findall(r"[A-Z]\d+|[A-Za-zÆØÅæøå\-\.]+|\(|\)|,|\d+[a-z]*|[^\sA-Za-z0-9]", s):
        k = tok.lower()
        if k in W: v = W[k]
        elif re.fullmatch(r'\d+[a-z]*', k): v = W.get(k, k)
        else: v = tok
        if v != '': out.append(v)
    t = ' '.join(out).replace(' ,', ',').replace('( ', '(').replace(' )', ')')
    t = t.strip()
    return t[:1].upper() + t[1:] if t else None

ORD = {'1':'1.','2':'2.','3':'3.','4':'4.','5':'5.','1st':'1.','2nd':'2.','2d':'2.','3rd':'3.','3d':'3.','4th':'4.','5th':'5.','first':'1.','second':'2.','third':'3.','fourth':'4.','fifth':'5.','6th':'6.','7th':'7.'}
FING = {'1.':'tommelfinger','2.':'pegefinger','3.':'langfinger','4.':'ringfinger','5.':'lillefinger'}
TAA = {'1.':'storetå','2.':'2. tå','3.':'3. tå','4.':'4. tå','5.':'5. tå'}
CAP = {'long':'caput longum','short':'caput breve','lateral':'caput laterale','medial':'caput mediale','humeral':'caput humerale','ulnar':'caput ulnare','radial':'caput radiale','deep':'caput profundum','superficial':'caput superficiale','humero-ulnar':'caput humeroulnare'}
POS = {'distal':'Distale','middle':'Mellemste','proximal':'Proksimale'}
NERV = [('Median nerve','N. medianus'),('Ulnar nerve','N. ulnaris'),('Axillary nerve','N. axillaris'),('Radial nerve','N. radialis')]
def tr(n, typ=None):
    n = re.sub(r'\s+', ' ', n.strip())
    if n in FAST: return FAST[n]
    if n.startswith(('M. ', 'N. ', 'A. ', 'V. ')): return None
    m = re.match(r'^(Distal|Middle|Proximal) phalanx of (\w+) finger( of foot)?$', n)
    if m:
        o = ORD.get(m.group(2).lower(), m.group(2)); return f"{POS[m.group(1).lower()]} falanks, " + ((TAA.get(o, o)) if m.group(3) else f"{FING.get(o, o)} ({o} finger)")
    m = re.match(r'^(Thoracic|Cervical|Lumbar) vertebra \((\w+)\)$', n)
    if m: return {'Thoracic':'Brysthvirvel','Cervical':'Halshvirvel','Lumbar':'Lændehvirvel'}[m.group(1)] + f" ({m.group(2)})"
    m = re.match(r'^Rib \((\w+)\)$', n)
    if m: return f"{ORD.get(m.group(1).lower(), m.group(1))} ribben"
    m = re.match(r'^(\d\w*) (metacarpal|metatarsal) bone$', n) or re.match(r'^(\w+) (metacarpal|metatarsal) bone$', n)
    if m: o = ORD.get(m.group(1).lower(), m.group(1)); return f"{o} " + ('mellemhåndsknogle' if m.group(2) == 'metacarpal' else 'mellemfodsknogle')
    m = re.match(r'^(Long|Short|Lateral|Medial|Humeral|Ulnar|Radial|Deep|Superficial|Humero-ulnar) head of (.+?)( tendon sheath)?$', n, re.I)
    if m and not m.group(3):
        mus = m.group(2).strip(); mus = re.sub(r' muscle$', '', mus)
        return 'M. ' + mus[:1].lower() + mus[1:] + ', ' + CAP[m.group(1).lower()]
    m = re.match(r'^(.*?) (muscle )?tendon sheath$', n)
    if m and not re.search(r'head|common|-', n, re.I): return 'Seneskede for ' + m.group(1)[:1].lower() + m.group(1)[1:].replace(' muscle', '')
    m = re.match(r'^Common tendon of (.+)$', n)
    if m: return 'Fælles sene for ' + m.group(1)
    m = re.match(r'^Extensor hood of (\w+) finger$', n)
    if m: return f"Dorsalaponeurose (extensor hood), {ORD.get(m.group(1).lower(), m.group(1))} finger"
    m = re.match(r'^(\w+) (dorsal|palmar) interosse(us|i) (muscles? )?of (hand|foot)$', n, re.I) or re.match(r'^(\w+) (dorsal|palmar) interosse(us|i) muscles? of (hand|foot)$', n, re.I)
    if m: return f"M. interosseus {'dorsalis' if m.group(2).lower()=='dorsal' else 'palmaris'} {ORD.get(m.group(1).lower(), m.group(1))} ({'hånd' if m.group(5 if len(m.groups())>=5 else 4)=='hand' else 'fod'})"
    m = re.match(r'^(\w+) lumbrical of hand$', n)
    if m: return f"M. lumbricalis {ORD.get(m.group(1).lower(), m.group(1))} (hånd)"
    if typ in ('m', 'x'):
        n = n.replace(' muscle tendon', ' (sene)')
        t = re.sub(r' muscles?( of (hand|foot))?$', '', n); t = re.sub(r' of (hand|foot)$', lambda x: ' (' + ('hånd' if x.group(1)=='hand' else 'fod') + ')', t)
        return 'M. ' + t[:1].lower() + t[1:]
    return None
