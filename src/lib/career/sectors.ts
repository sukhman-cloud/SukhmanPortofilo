import type { Sector } from "./types";

// Module 1 — the map.
//
// The point of this module is one idea: "airport te naukri" is not one thing. An airport
// holds six or seven different employers, and a hotel holds nine departments with nine
// different lives. Everything else in this section only makes sense after that.
//
// Every entry answers the same question first: where does the money come from? That is what
// explains why a role exists at all, and it is the thing career videos never mention.

const SRC = {
  aiCareers: { label: "Air India — careers", url: "https://www.airindia.com/in/en/about-us/careers.html" },
  indigoCareers: { label: "IndiGo — careers", url: "https://careers.goindigo.in/" },
  dgca: { label: "DGCA — Directorate General of Civil Aviation", url: "https://www.dgca.gov.in/" },
  aai: { label: "Airports Authority of India", url: "https://www.aai.aero/" },
  emirates: { label: "Emirates Group — careers", url: "https://www.emiratesgroupcareers.com/" },
  qatar: { label: "Qatar Airways — careers", url: "https://careers.qatarairways.com/" },
  crewHealth: {
    label: "Cabin crew health & fatigue — review of 27 studies (AviationFile summary)",
    url: "https://www.aviationfile.com/cabin-crew-health-physical-and-mental-challenges-occupational-risks-and-exercise-strategies/",
  },
  hotelStruct: { label: "Hotel organisational structure (Prostay)", url: "https://www.prostay.com/blog/hotel-organizational-structure/" },
  hotelOps: { label: "Hotel operations: departments & roles (GetListo)", url: "https://www.getlisto.io/explainers/hotel-operations-explained" },
  revMetrics: {
    label: "Hotel performance metrics — ADR, RevPAR, occupancy (HospitalityNet)",
    url: "https://www.hospitalitynet.org/news/4126420/how-to-calculate-and-improve-12-hotel-performance-metrics",
  },
  revRole: { label: "What a hotel revenue manager does (Cvent)", url: "https://cvent.com/uk/blog/hospitality/what-role-hotel-revenue-manager" },
  salesPath: { label: "Hotel sales & marketing career path (Frontlines Media)", url: "https://frontlinesmedia.in/sales-marketing-revenue-management/" },
  salesJob: { label: "Hotel sales manager — job description (Accor careers, India)", url: "https://careers.accor.com/heartists-opportunities/job/hotel-sales-manager-in-india-jid-90291" },
  miceJob: { label: "MICE manager — live job posting, India (Internshala)", url: "https://internshala.com/job/detail/mice-manager-job-in-maharashtra-at-boost-events-india1771319174" },
  banquetJob: { label: "Banquet sales manager — job posting, Delhi (beBee)", url: "https://bebee.com/in/jobs/banquet-sales-manager-catering-collective-delhi-india--appcast-15820_4448432792" },
  cruise: { label: "Cruise line careers & selection (SOEG Jobs)", url: "https://www.soegjobs.com/cruise-line-careers-salary-guide-selection-tips/" },
  cruiseGuest: { label: "Guest services on a cruise ship — the job", url: "https://www.adventourbegins.com/guest-services-representative-job-description/" },
  airlineDepts: { label: "Key departments in airline operations (Aviation Gurukul)", url: "https://en.aviation.gurukul.edu.bd/key-departments-in-airline-operations/" },
  airportMgr: { label: "Airport operations manager — role & route (CollegeDekho)", url: "https://www.collegedekho.com/careers/airport-operations-manager" },
};

export const SECTORS: Sector[] = [
  {
    id: "aviation",
    n: 1,
    name: "Aviation industry",
    oneLine: "Sab ton vaddi chhatri — jahaaz naal judya har kamm",
    what: [
      "Aviation poore dhande da naam hai: jahaaz banaun wale, udaan wale, airport chalaun wale, te sarkar jo niyam banaundi hai. Ehde andar bahut kuch aa jaanda hai jis da passenger naal koi vaasta hi nahin — cargo, maintenance, air traffic control, flying schools.",
      "Tuhade matlab da hissa ehde andar do jagah hai: **airline** (jo tickets vechdi hai) te **airport** (jo jagah chalaunda hai). Eh dove vakhriyan companian ne — eh gall agge vaar-vaar aau kyunki ehi sab ton vadda bharam hai.",
      "India vich is sab de upper **DGCA** hai — oh safety de niyam banaunda te laagu karda hai. Dhyaan rakho: DGCA airline nu regulate karda hai, **naukri layi tyar karan wale private institute nu nahin**.",
    ],
    money:
      "Aviation vich paisa teen jagah ton aanda hai: passenger, cargo, te airport di apni kamaai (dukaanan, parking, lounge). Jahaaz da kharcha ohna hi hunda hai chahe oh aadha khaali jaave — ehi karan hai ki is poore dhande da dabaao ik hi gall te hai: **seat bhar jaave, te changi keemat te bhare**.",
    confusedWith: ["airline", "airport-mgmt"],
    diff: "Aviation chhatri hai; airline te airport ohde heth do vakhre dhande ne.",
    sources: [SRC.dgca, SRC.aai],
  },
  {
    id: "airline",
    n: 2,
    name: "Airline industry",
    oneLine: "Oh company jo seat vechdi hai — te ohde char vakhre hisse",
    what: [
      "Airline de andar char duniyan ne, te charan di zindagi bilkul vakhri hai:",
      "**Cockpit** — pilot. **Cabin** — cabin crew, jo jahaaz de andar safety sambhalde ne. **Ground / Operations** — check-in, boarding, samaan, flight late hon te faisle. **Commercial te Corporate** — office, jithe tai hunda hai ki kithe udaana hai te ticket di keemat ki hovegi.",
      "Lok sochde ne 'airline di naukri' matlab uniform te jahaaz. Asal ch airline de **sab ton vadhiya tankhah wale te sab ton saaf kamm wale desk office vich** ne, jahaaz te nahin.",
    ],
    money:
      "Do dhaaran: ticket, te 'ancillary' — seat chunan, extra samaan, khaana, insurance. Hun ancillary kai airlines da vadda munaafa ban gya hai, ticket ton vadh. Ehi karan hai ki ehda apna vakhra department ban gya.",
    confusedWith: ["airport-mgmt", "ground-ops", "cabin-crew"],
    diff:
      "Airline jahaaz chalaundi hai. Airport jagah chalaunda hai. Ground handling company aam taur te teeji company hai jo airline da kamm theke te kardi hai. Teenon vakhre employer ne.",
    sources: [SRC.airlineDepts, SRC.aiCareers, SRC.indigoCareers],
  },
  {
    id: "airport-mgmt",
    n: 3,
    name: "Airport management",
    oneLine: "Airport di maalik company — airline nahin",
    what: [
      "Airport nu ik vakhri company chalaundi hai: ja taan **AAI** (sarkari), ja Adani / GMR / DIAL warga nijji operator. Airlines ohde kiraaedaar ne.",
      "Ik airport te ehna de ilaawa kamm karde ne: airlines, ground handling companian, **CISF te Customs te Immigration** (eh sarkar ne, airport nahin), te dukaanan-cafe walian companian. **Security check CISF karda hai, airport da staff nahin** — eh bahut lokan nu patta nahin hunda.",
      "Andar de role: Terminal Operations (andar di bheed, queue, announcement), Airside Operations (runway, parking stand, pakshi, mausam), Airport Duty Manager (us shift da poore airport da incharge), te Commercial / Retail Leasing.",
    ],
    money:
      "Do hisse: **aero** — jahaazan ton landing te parking di fees, te passenger fees. **Non-aero** — dukaanan te cafe da kiraya, parking, ad, lounge. Non-aero hissa bahut vadda hai te ohde te munaafa zyada hunda hai. Ehi karan hai ki airport vich 'retail leasing' naam da poora office da kamm hunda hai.",
    confusedWith: ["airline", "ground-ops"],
    diff: "Airport operator jagah da maalik hai. Ohnu passenger di flight late hon naal utna matlab nahin — oh airline di zimmewari hai.",
    sources: [SRC.aai, SRC.airportMgr],
  },
  {
    id: "ground-ops",
    n: 4,
    name: "Ground operations",
    oneLine: "Jahaaz zameen te jo kuch hunda hai — te eh aksar teeji company da kamm hai",
    what: [
      "Do vakhre hisse, te lok ehna nu ral-gadd kar dinde ne:",
      "**Passenger side** — check-in counter, boarding gate, samaan di shikaayat, special assistance. Eh lokan naal gall wala kamm hai.",
      "**Ramp side** — samaan chadhauna-utaarna, jahaaz nu dhakka dena (pushback), safai, paani. Eh bahari kamm hai, har mausam vich, shift vich.",
      "Zaroori gall: vadde hisse te eh kamm airline da apna staff nahin karda. **Ground handling companian** (AISATS, Celebi, Bird warge) airline da theka laindiyan ne. So 'IndiGo da ground staff' asal ch kise hor company da mulazim ho sakda hai — tankhah te taraqqi dove vakhriyan.",
    ],
    money:
      "Ground handler nu airline per-flight paisa dindi hai. Munaafa patla hunda hai te mukabla tez, is layi tankhah vi dabaao heth rehndi hai — eh gall imaandari naal dassni bandi hai.",
    confusedWith: ["airline", "airport-mgmt"],
    diff: "Naukri da naam airport te airline da hunda hai, par cheque aksar teeji company da aanda hai. Interview ton pehlan eh zaroor puchho ki mulazim kis da banoge.",
    sources: [SRC.airlineDepts],
  },
  {
    id: "cabin-crew",
    n: 5,
    name: "Cabin crew",
    oneLine: "Asal vich safety da kamm hai, service da nahin",
    what: [
      "Pehli gall jo sab ton ghatt dassi jaandi hai: **cabin crew di naukri safety di hai.** Tuhanu is layi rakhya jaanda hai ki emergency vich jahaaz vichon sab nu kadh sako, aag bujha sako, te koi beemar ho jaave taan sambhal sako. Chah-paani dena is ton baad di gall hai.",
      "Airline de kaagzan vich 'air hostess' lafz hun nahin varteya jaanda — naam **cabin crew** hai, te kai airlines (jive Air India) mard te aurat dove rakhdiyan ne. IndiGo de fresher cabin attendant role aurtan layi dasse gaye ne.",
      "Seedhi: Junior → Senior crew → **Purser / Cabin Supervisor** (jahaaz de andar di team da boss, Captain naal sidhi gall ehi karda hai) → Senior/Chief Purser → **In-flight Manager ja Trainer** — te eh aakhri do **zameen te office de kamm** ne. Matlab cabin crew da career aakhir vich office vich hi aa ke mudda hai.",
    ],
    money:
      "Cabin crew airline nu kamaai nahin karke dinda — oh kharcha hai jo kanoonan zaroori hai (har jahaaz te ginti de hisaab naal crew honi laazmi hai). Ehi karan hai ki tankhah ticket vechan walean jinni nahin vadhdi, te taraqqi khaali jagah te nirbhar kardi hai, saalan te nahin.",
    confusedWith: ["ground-ops", "guest-relations"],
    diff: "Cabin crew jahaaz te hunda hai te safety da zimmewar hai. Ground staff airport te hunda hai. Guest relations hotel vich hunda hai. Teenon nu 'customer service' keh dena galat hai.",
    sources: [SRC.aiCareers, SRC.indigoCareers, SRC.dgca, SRC.crewHealth, SRC.emirates, SRC.qatar],
  },
  {
    id: "hotel-mgmt",
    n: 6,
    name: "Hotel management",
    oneLine: "Ik hotel = nau department, nau vakhriyan zindagiyan",
    what: [
      "Sab ton upper **General Manager**. Ohde heth har department da head — ohnu 'Executive Committee' kehnde ne. Vadde group vich GM de upper vi Area ja Regional Director hunda hai.",
      "Department do kisman de ne, te eh vand samajhni zaroori hai: **kamaai karan wale** (Rooms Division = Front Office + Housekeeping; F&B; Banquets; Sales & Marketing; Revenue) te **sahaara den wale** (Finance, HR, Engineering, Security, IT, Purchase).",
      "Har department vich seedhi lagbhag ik jehi hai: Associate/Executive → Supervisor / Assistant Manager → Manager → Department Head → Director → GM.",
      "Chhote hotel vich eh sab sikud jaanda hai — ik banda kai kamm karda hai. Vadde hotel vich hi eh saare vakhre desk bande ne.",
    ],
    money:
      "Teen dhaaran: kamre, khaana-peena, te banquet/shaadiyan. India vich banquet da hissa bahut vadda hai. Ik gall jo poore dhande nu samjhaundi hai: **aaj da khaali kamra kal do vaar nahin vech sakde** — oh raat hamesha layi gayi. Ehi karan hai ki hotel vich Revenue Management naam da vakhra department hunda hai.",
    confusedWith: ["hospitality-mgmt", "luxury", "front-office"],
    diff: "Hotel management ik imaarat chalaun di gall hai. Hospitality ohton vaddi chhatri hai. Front office ohde andar da ik department hai.",
    sources: [SRC.hotelStruct, SRC.hotelOps],
  },
  {
    id: "luxury",
    n: 7,
    name: "Luxury hotel management",
    oneLine: "Ohi dhaancha — par mehmaan prati banda zyada, te galti di gunjaish ghatt",
    what: [
      "Luxury hotel da dhaancha 3-star naalo vakhra nahin hunda. Jo vakhra hunda hai oh eh hai: **ik mehmaan piche kinne mulazim ne**, te ohton ki ummeed kiti jaandi hai.",
      "Zyada staff matlab zyada vakhre, barik department — jive sirf Guest Relations layi apni team, apna Concierge, apna butler service. Chhote hotel vich eh sab ik hi banda karda hai.",
      "Naal hi: grooming de niyam sakht, English di maang vadhere, te galti te nazar zyada. Taraqqi kai vaar hauli hundi hai kyunki upper wale desk ghatt te lok zyada.",
    ],
    money:
      "Luxury vich kamra mehnga hai, par kharcha vi bahut zyada hai — staff, upkeep, service. Is layi munaafa apne aap zyada nahin hunda. Jo vadhda hai oh tankhah naalon vadh **tajurbe di keemat** hai: ik vadde brand da naam CV te zindagi bhar kamm aanda hai.",
    confusedWith: ["hotel-mgmt"],
    diff: "Kamm ohi hai, maiaar uchcha hai. 'Luxury' apne aap vadhiya naukri da matlab nahin — oh brand da matlab hai.",
    sources: [SRC.hotelStruct],
  },
  {
    id: "hospitality-mgmt",
    n: 8,
    name: "Hospitality management",
    oneLine: "Hotel ton vaddi chhatri — jithe vi lokan di mezbaani hundi hai",
    what: [
      "Hospitality sirf hotel nahin: restaurant, cafe, catering, hospital de guest services, airline lounge, corporate office de cafeteria te guest floor, club, banquet hall, cruise — sab ehde andar.",
      "Ehda matlab eh hai ki hotel de hunar hor bahut jagah chalde ne. Front office da banda airline lounge vich kamm kar sakda hai; banquet wala corporate events vich; F&B wala cloud kitchen vich.",
      "Eh gall faisle layi zaroori hai: 'hospitality' vich jaan da matlab umar bhar hotel vich rehna nahin.",
    ],
    money: "Har hisse da apna dhanda hai, par saariyan vich ik hi niyam chalda hai: jo aaj nahin vikya oh kal nahin vech sakde — kamra ja seat ja table.",
    confusedWith: ["hotel-mgmt", "travel-tourism"],
    diff: "Hospitality mezbaani hai (rehna, khaana, sambhal). Travel & tourism safar hai (jaana, ghumauna). Dove ral jaande ne par dhanda vakhra hai.",
    sources: [SRC.hotelOps],
  },
  {
    id: "resort",
    n: 9,
    name: "Resort management",
    oneLine: "Hotel jithe mehmaan sirf sauna nahin, poora din bitaunda hai",
    what: [
      "City hotel vich mehmaan raat nu aanda hai te subah chala jaanda hai. Resort vich oh **poora din othe hi hunda hai** — khaana, activity, spa, pool, shaadi, sab othe.",
      "Is naal kamm badal jaanda hai: F&B te activities da hissa bahut vadda ho jaanda hai, te 'season' sab kuch tai karda hai. Goa, Manali, Udaipur — season vich hotel bhareya, off-season vich khaali.",
      "Rehna vi aksar othe hi painda hai (staff accommodation), kyunki resort shehar ton door hunde ne. Ehda matlab kharcha bachda hai par zindagi kamm de naal hi judd jaandi hai.",
    ],
    money:
      "Kamra + khaana + activity + shaadiyan. Shaadi ik resort layi bahut vadda paisa hai — ik shaadi kai din de saare kamre te poora banquet bhar dindi hai. Is layi resort vich sales da zor shaadiyan te MICE te hunda hai.",
    confusedWith: ["hotel-mgmt"],
    diff: "Resort vich season te shaadiyan sab kuch tai kardiyan ne; city hotel vich corporate travel.",
    sources: [SRC.hotelOps],
  },
  {
    id: "guest-relations",
    n: 10,
    name: "Guest relations",
    oneLine: "Mehmaan de naal khadne wala — te shikaayat nu sambhalan wala",
    what: [
      "Guest Relations da kamm hai mehmaan nu pehchanna, yaad rakhna, te jad kuch galat ho jaave taan ohnu theek karna. Repeat mehmaan, VIP, te oh log jinna nu kuch khaas chahida — sab ehde heth.",
      "Roz da kamm: aaj kaun aa reha hai oh list dekhni, VIP de kamre vich kuch rakhwana, lobby vich milna, shikaayat sunni te ohda hal karna, te guest de review da jawab dena.",
      "Eh kamm bolan te sambhalan da hai — gussa hoye bande naal shaant reh ke gall karan da. Jehda eh nahin kar sakda, ohde layi eh kamm bahut thakaa dinda hai.",
    ],
    money:
      "Guest Relations sidha paisa nahin kamaunda, par **mehmaan nu wapas liaunda hai** — te nawan mehmaan labhan naalon purana wapas liauna bahut sasta painda hai. Ehi ohdi keemat hai.",
    confusedWith: ["front-office", "cx"],
    diff: "Front office check-in te kamre da hisaab karda hai. Guest Relations rishta sambhalda hai. CX poore safar nu design karda hai.",
    sources: [SRC.hotelOps, SRC.hotelStruct],
  },
  {
    id: "front-office",
    n: 11,
    name: "Front office management",
    oneLine: "Reception ton bahut zyada — kamre da poora hisaab",
    what: [
      "Front Office vich aa jaanda hai: reception, reservations, concierge, bell desk, te raat da auditor. Ehnu Housekeeping naal milaa ke **Rooms Division** kiha jaanda hai — hotel di sab ton vaddi kamaai wala hissa.",
      "Lok sochde ne eh sirf 'check-in karna' hai. Asal ch ehde zimme hai: kehda kamra kisnu, over-booking sambhalni, upgrade da faisla, bill, cash, te raat nu poore din da hisaab milauna.",
      "Seedhi: Front Office Associate → Senior/Shift Leader → Duty Manager → Front Office Manager → Rooms Division Manager → **GM**. Eh GM tak jaan wale do mukh raahan vichon ik hai.",
    ],
    money:
      "Kamre hotel di sab ton vaddi te sab ton saaf kamaai ne (kamre te munaafa khaane naalon kaafi vadh hunda hai). Front office ohi vechda hai, te upgrade te walk-in rate naal sidha RevPAR te asar paunda hai.",
    confusedWith: ["guest-relations", "hotel-mgmt"],
    diff: "Front office ik department hai, reception ohda ik counter. Rooms Division ohton vadda hai te Housekeeping vi naal aa jaandi hai.",
    sources: [SRC.hotelStruct, SRC.hotelOps],
  },
  {
    id: "hotel-sales",
    n: 12,
    name: "Hotel sales & marketing",
    oneLine: "Kamre nahin — contract vechan wala kamm",
    what: [
      "Hotel sales vich kamra ik-ik kar ke nahin vechya jaanda. **Contract** vechya jaanda hai: 'tuhadi company de bande jad vi saade shehar aaunge, ₹6,500 wala rate milega, saal bhar.'",
      "Sales te Marketing ik nahin: **Marketing** lokan nu hotel da naam dassda hai (ad, social, offer). **Sales** jaake ik-ik company naal baith ke deal kardi hai. Sales da number pakka hunda hai, marketing da nahin.",
      "Eh **office hours wala, target wala** kamm hai — uniform nahin, shift nahin. Ehi oh hissa hai jo 'white collar' di asli misaal hai.",
    ],
    money:
      "Ehi oh department hai jo hotel vich paisa **andar liaunda** hai. Baaki department kharcha sambhalde ne ja mehmaan sambhalde ne; sales nawan dhanda liaundi hai. Ehi karan hai ki Director of Sales ton **General Manager** banan da raah khulda hai.",
    confusedWith: ["corporate-sales", "revenue", "front-office"],
    diff:
      "Front office jo saamne aaya ohnu vechda hai. Sales oh labhdi hai jo hale aaya hi nahin. Revenue tai karda hai ki keemat ki hovegi. Teenon ik doojje bina adhoore ne.",
    sources: [SRC.salesPath, SRC.salesJob],
  },
  {
    id: "corporate-sales",
    n: 13,
    name: "Corporate sales",
    oneLine: "Companian naal saal bhar da rishta",
    what: [
      "Corporate sales da matlab hai companian nu vechna, ik-ik mehmaan nu nahin. Ik deal vich saal bhar de sau kamre aa sakde ne.",
      "Saal de aakhir vich **RFP season** aanda hai — companian apne hotel de rate dubara tai kardiyan ne te har hotel ton bid mangdiyan ne. Eh saal da sab ton bhaari waqt hunda hai.",
      "Roz da kamm: company de travel ja admin head naal meeting, site inspection (client nu hotel ghuma ke dikhauna), rate te gall, proposal, te CRM vich har lead da hisaab.",
      "Job posting di ik gall dhyaan naal padhan wali: kai Indian hotel corporate-sales postings vich likhya hunda hai *'graduate degree in any discipline, hospitality preferred'* — matlab **hotel management di degree zaroori nahin**. Asli shart 2-5 saal da B2B/corporate sales da tajurba hunda hai (senior layi 7-12 saal).",
    ],
    money:
      "Corporate contract hotel di sab ton pakki kamaai hai — oh season te nirbhar nahin karda. Is layi is desk te baithe bande di keemat zyada hundi hai, te incentive da hissa vi vadda hunda hai.",
    confusedWith: ["hotel-sales", "mice"],
    diff: "Corporate sales saal bhar de rooms layi hai. MICE ik-ik event layi. Dove ik hi team vich ho sakde ne par number vakhre hunde ne.",
    sources: [SRC.salesJob, SRC.salesPath],
  },
  {
    id: "revenue",
    n: 14,
    name: "Revenue management",
    oneLine: "Keemat tai karan wala desk — teen formula, te poora dhanda",
    what: [
      "Eh oh team hai jo tai kardi hai ki aaj kamra kinne da vikega. Ohi karan hai ki ohi flight ja ohi kamra kal ₹4,000 da si te aaj ₹9,000 — koi machine apne aap nahin kardi.",
      "**Teen formula, te poori industry di bhasha:**",
      "**Occupancy** = kinne kamre vike ÷ kinne see. **ADR** (Average Daily Rate) = kamrean di kamaai ÷ kinne kamre vike. **RevPAR** = ADR × Occupancy.",
      "RevPAR sab ton zaroori kyun hai: rate bahut uchcha rakho taan kamre khaali reh jaande ne; bahut sasta karo taan bhar jaande ne par kamaai nahin hundi. **RevPAR dovan de wich da sach dassda hai.**",
      "Naal hi hotel apne aap nu apne aas-paas de 4-6 mukable wale hotelan naal mapda hai — ohnu **comp set** kehnde ne, te ohda data **STR** naam di company dindi hai.",
      "Eh kamm lokan naalon **numbers naal** zyada hai. Jehnu Excel te data changa lagda hai, ohde layi eh is poori industry da sab ton kudrati desk hai — te sab ton ghatt lok ehde bare jaande ne.",
    ],
    money:
      "Revenue Management sidha hotel di sab ton vaddi lakeer te kamm karda hai: ohi tai karda hai ki ohi kamra kinne da vikega. Is layi ehda asar sab ton vadda hai, te ehi karan hai ki ehde senior role sab ton vadh paisa den wale manne jaande ne.",
    confusedWith: ["hotel-sales", "front-office"],
    diff: "Sales dhanda liaundi hai; Revenue tai karda hai ki ohnu kinne da vechna hai. Dove ik doojje de khilaaf vi khichde ne — sales zyada booking chahundi hai, revenue zyada rate.",
    sources: [SRC.revMetrics, SRC.revRole],
  },
  {
    id: "mice",
    n: 15,
    name: "Event management te MICE",
    oneLine: "MICE = Meetings, Incentives, Conferences, Exhibitions",
    what: [
      "MICE da matlab hai company de event: meeting, incentive trip, conference te exhibition. Hotel layi eh bahut vadda paisa hai — **ik event = 100 kamre + banquet hall + khaana**, ik hi deal vich.",
      "Do vakhre kamm ne, te ehna nu ral-gadd na karo: **MICE sales** (event da dhanda labhna, proposal banauna, rate te gall karna) te **MICE operations / banquets** (event nu asal ch chalauna — kamrean da block, hall da setup, catering, vendor).",
      "India vich **shaadiyan** vi ehi team sambhaldi hai, te oh kai hotelan layi saal da sab ton vadda dhanda hai.",
      "Live postings vich lagbhag 2-7 saal da tajurba mangya jaanda hai; senior role layi 7-12 saal.",
    ],
    money: "Ik event vich kamre, hall, khaana te drinks — sab ik saath vikde ne. Is layi per-deal keemat hotel de kise vi hor dhande naalon vaddi hundi hai.",
    confusedWith: ["corporate-sales", "fnb"],
    diff: "Corporate sales saal bhar de kamre layi hai; MICE ik-ik event layi. Banquets event nu chalaunda hai, vechda nahin.",
    sources: [SRC.miceJob, SRC.banquetJob],
  },
  {
    id: "travel-tourism",
    n: 16,
    name: "Travel & tourism",
    oneLine: "Safar da dhanda — hospitality da bhra, par vakhra",
    what: [
      "Ehde vich aa jaande ne: travel agency, tour operator, online travel sites (MakeMyTrip warge), corporate travel desk, destination management, te tourism board.",
      "Hospitality naal ehda farak eh hai: hospitality **rehan te khaan** da dhanda hai, travel **jaan** da. Dove ik doojje te nirbhar ne par kamm vakhra hai.",
      "Is paase da ik vadda hissa hun technology te chalda hai — booking system, GDS (Amadeus, Sabre warge, jinna naal travel agent booking karde ne), te OTA.",
    ],
    money:
      "Commission te service fee. Pehlan airline agent nu commission dindi si; hun oh bahut ghatt gya hai, is layi agency apni fee lagaundiyan ne te corporate travel (companian da poora travel sambhalna) vall mud gayiyan ne.",
    confusedWith: ["hospitality-mgmt", "mice"],
    diff: "Travel tuhanu othe pahuchaunda hai; hospitality othe sambhaldi hai.",
    sources: [SRC.hotelOps],
  },
  {
    id: "cruise",
    n: 17,
    name: "Cruise hospitality",
    oneLine: "Chalda-firda hotel — te contract wali zindagi",
    what: [
      "Cruise ship asal ch ik hotel hai jo paani te chalda hai: ohde vich vi front office (ohnu **Guest Services** kehnde ne), housekeeping, F&B, te entertainment hunde ne.",
      "Guest Services hi ship da reception te shikaayat-desk hai: check-in, bill, shore excursion, te mehmaan di har samasya.",
      "Zindagi da dhaancha bilkul vakhra hai: kamm **contract te** hunda hai — zyadatar 6 ton 9 mahine lagaatar, fir kuch hafte di bina-tankhah chhutti. Ohna mahineyan vich **chhutti da din nahin hunda**.",
      "Kai lines guest-facing role layi pehlan **1-2 saal da zameen de hotel da tajurba** mangdiyan ne. Bharti aksar 'manning agent' raahin hundi hai.",
    ],
    money:
      "Tankhah dollar vich, te naal **kamra, khaana te aksar flight** company dindi hai — is layi kharcha bahut ghatt hunda hai te bachat zyada. Guest services layi mahine da andaaza $1,200-$2,000 de aas-paas dassya jaanda hai, par source bahut vakh-vakh ne.",
    confusedWith: ["hotel-mgmt", "cabin-crew"],
    diff: "Hotel wang kamm, par cabin crew wang contract te ghar ton door. Dovan di sab ton aukhi gall ikatthi.",
    sources: [SRC.cruise, SRC.cruiseGuest],
  },
  {
    id: "corp-hospitality",
    n: 18,
    name: "Corporate hospitality",
    oneLine: "Hotel ton bahar — companian de andar mezbaani",
    what: [
      "Vaddiyan companian de apne guest floor, cafeteria, meeting centre te client lounge hunde ne. Ohna nu chalaun layi hospitality de bande chahide hunde ne — par **naukri hotel di nahin, company di hundi hai**.",
      "Ehde vich 'workplace experience', 'facilities' te 'corporate services' naam de role aande ne. Kai vaar eh Sodexo ja Compass warge vadde service providers raahin hunde ne.",
      "Eh raah bahut ghatt lok jaande ne, par ehde vich ik vadda faida hai: **office hours te hafte di chhutti** — hotel wala shift wala dhaancha nahin.",
    ],
    money: "Eh kamaai da nahin, kharche da hissa hai — company apne mulazim te client layi kharch kardi hai. Is layi tankhah hotel jehi hi hundi hai, par zindagi ghatt bikhri hundi hai.",
    confusedWith: ["hospitality-mgmt", "mice"],
    diff: "Hotel paise lai ke mezbaani kardi hai; corporate hospitality apne hi lokan te clientan layi kardi hai.",
    sources: [SRC.hotelOps],
  },
  {
    id: "cx",
    n: 19,
    name: "Customer experience management",
    oneLine: "Ik-ik mulaqat nahin — poora safar design karna",
    what: [
      "CX da kamm hai eh dekhna ki mehmaan da poora safar kiven mehsoos hunda hai: booking ton le ke bill tak, har mod te.",
      "Roz da kamm desk da hai: feedback te review da data dekhna, kithe sab ton zyada shikaayat aandi hai oh labhna, te process badalna. Eh lokan nu sambhalan wala kamm nahin — **process theek karan wala** hai.",
      "Airline te hotel dove vich eh hun vakhra department ban reha hai. Eh naya hai te India vich hale chhota hai, par vadh reha hai.",
    ],
    money:
      "CX sidha paisa nahin kamaunda. Ohda tarak eh hai ki shikaayat ghatt hon taan mehmaan wapas aande ne te review changa rehnda hai — te review te sidha rate te asar painda hai.",
    confusedWith: ["guest-relations", "revenue"],
    diff: "Guest Relations saamne khada ho ke ik mehmaan sambhaldi hai. CX ohi samasya dubara na hove, eh pakka karda hai.",
    sources: [SRC.hotelOps],
  },
  {
    id: "fnb",
    n: 20,
    name: "Food & beverage management",
    oneLine: "Hotel da doojja vadda dhanda — te sab ton bhaari kamm",
    what: [
      "F&B de do hisse ne: **Service** (restaurant, bar, room service, banquets) te **Kitchen** (chef da raaj — Commis → Chef de Partie → Sous Chef → Executive Chef).",
      "Eh hotel da sab ton bhaari kamm hai: khade reh ke, raat tak, tyohaaran te sab ton vadh. Naal hi eh sab ton zyada lokan nu sikhaunda hai — kyunki ethe har din kuch na kuch galat hunda hai te theek karna painda hai.",
      "GM banan de do mukh raahan vichon ik ehi hai (doojja Sales/Rooms). Kai hotel GM F&B ton aaye hunde ne.",
    ],
    money:
      "Khaane te munaafa kamre naalon bahut ghatt hunda hai (kacha maal, staff, waste). Ehi karan hai ki F&B vich 'cost control' te itna zor hunda hai — te banquet, jithe ik vaar vich bahut vikda hai, sab ton vadh munaafe wala hissa hunda hai.",
    confusedWith: ["mice", "hotel-mgmt"],
    diff: "F&B roz da restaurant te bar chalaunda hai; Banquets/MICE vadde event. Aksar ik hi head de heth hunde ne par kamm vakhra.",
    sources: [SRC.hotelOps, SRC.hotelStruct],
  },
  {
    id: "international",
    n: 21,
    name: "International hospitality",
    oneLine: "Bahar jaan da sach — te oh ik gall jo koi nahin dassda",
    what: [
      "Bahar de mukh bazaar: UAE (Dubai, Abu Dhabi), Qatar, Saudi, Singapore, te ohton baad UK te Australia.",
      "Gulf vich jaan da aam raah do ne: ja taan Gulf di airline/hotel sidha India vichon bharti kare, ja pehlan India vich 2-3 saal de ke fir apply karo. Pehla raah cabin crew layi aam hai, doojja hotel layi.",
      "Gulf carriers diyan apniyan shartan ne — Qatar Airways layi lagbhag 212 cm da arm reach te Doha vich reh paina; Emirates koi upper umar di hadd nahin dassdi par swim/float da test laindi hai te uniform vich dikhde tattoo nahin chaldi.",
      "**Te oh gall jo koi nahin dassda:** Gulf di tankhah 'tax-free' dassi jaandi hai, par **Indian income tax fir vi lagda hai** je tusi Indian resident ho. Bachan layi non-resident banna painda hai — matlab tax saal vich India vich 181 din ja ohton ghatt rehna. Eh gall lagbhag har blog chhaddd dinda hai.",
    ],
    money:
      "Bahar tankhah vadh hundi hai te kai vaar rehna vi company dindi hai — par oh is layi hai ki tusi ghar ton door ho te wapas jaan da haq nahin hunda. Oh tankhah da hissa hai, tohfa nahin.",
    confusedWith: ["cabin-crew", "cruise"],
    diff: "Bahar di naukri vich tankhah vadh par haq ghatt hunde ne — visa naukri naal judya hunda hai, te naukri gayi taan rehan da haq vi gya.",
    sources: [SRC.emirates, SRC.qatar],
  },
];

export const SECTOR_MAP = new Map(SECTORS.map((s) => [s.id, s]));
export const sectorOf = (id: string) => SECTOR_MAP.get(id);

/** The three families the 21 parts fall into, for the hub screen. */
export const FAMILIES: { id: string; title: string; sub: string; ids: string[] }[] = [
  {
    id: "sky",
    title: "Aasmaan da paasa",
    sub: "Jahaaz, airport te ohde aas-paas da sab kuch",
    ids: ["aviation", "airline", "airport-mgmt", "ground-ops", "cabin-crew"],
  },
  {
    id: "stay",
    title: "Rehan te mezbaani",
    sub: "Hotel, resort, cruise te mehmaan sambhalan wale kamm",
    ids: ["hotel-mgmt", "luxury", "hospitality-mgmt", "resort", "guest-relations", "front-office", "fnb", "cruise", "corp-hospitality"],
  },
  {
    id: "sell",
    title: "Vechan te kamaai",
    sub: "Oh hisse jithe paisa tai hunda hai — te jithe white-collar kamm hai",
    ids: ["hotel-sales", "corporate-sales", "revenue", "mice", "cx", "travel-tourism", "international"],
  },
];
