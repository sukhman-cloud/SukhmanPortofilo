// Text for the Career section (Aviation, Airport & Hospitality).
// The content itself is Roman Punjabi in every language — only the shell translates.

const careerEn = {
  title: "Career research",
  sub: "Aviation, airport and hospitality — what the work actually is, written from research, not from reels.",
  eyebrow: "Career",
  modules: "Modules",
  roles: (n: number) => (n === 1 ? "1 role" : `${n} roles`),
  read: (a: number, b: number) => `${a} of ${b} read`,
  startHere: "Start here",
  continue: "Continue",
  markRead: "Mark as read",
  marked: "Read",
  sources: "Sources",
  notYet: "Not written yet",

  // the three chips at the top of every role card
  level: "Level",
  levels: {
    entry: "Entry",
    skilled: "Skilled",
    supervisory: "Supervisory",
    management: "Management",
    corporate: "Corporate",
  },
  levelHelp: {
    entry: "The first rung — learn the work by doing it.",
    skilled: "A trained specialist, still hands-on.",
    supervisory: "Runs a shift or a small team.",
    management: "Owns a department, its numbers and its people.",
    corporate: "A head-office desk — decides, rather than delivers.",
  },
  white: "White-collar",
  whiteYes: "White-collar professional role",
  whiteNo: "Hands-on operational role",
  whiteHelp: "This only describes the kind of work, never its worth. Every role here keeps a hotel or an airline running.",
  gate: "The one requirement that decides it",

  where: "Where you are",
  wheres: {
    air: "On the aircraft",
    airport: "At the airport",
    hotel: "Inside a hotel",
    office: "At a desk",
  },

  // role card sections
  what: "What this job actually is",
  day: "A normal day",
  owns: "What you are responsible for",
  qual: "What you need",
  degree: "Degree",
  degrees: {
    must: "A degree is required",
    usually: "A degree is usually asked for",
    no: "No degree required",
  },
  skills: "Skills that matter",
  fits: "Who this suits",
  money: "Money",
  moneyStart: "Starting",
  moneyMid: "3-5 years",
  moneySenior: "8-10 years",
  growth: "Where this leads",
  hours: "Hours",
  offs: "Weekly offs",
  load: "How hard it is on you",
  dress: "Dress and grooming",
  pros: "What is good about it",
  cons: "What is hard about it",
  abroad: "Going abroad",
  rare: "Few people know this job exists",

  // claim labels — the honesty key
  claims: {
    verified: "Confirmed",
    estimate: "Estimate",
    opinion: "My reading",
  },
  claimHelp: {
    verified: "An official source says this.",
    estimate: "Third-party figures, and they disagree with each other.",
    opinion: "My reading of the evidence — not a fact.",
  },
  payWarning:
    "No airline and no hotel publishes its pay scale. Every figure below is a third-party estimate, and different sources quote the same job many times apart. Treat these as a rough shape, never as a promise.",

  // module 1 / sector pages
  sectors: "The parts of this industry",
  howMoney: "How the money comes in",
  mixedUp: "People mix this up with",
  theDiff: "The difference",

  // module 8
  compare: "Side by side",
  compareSub: "The same options, scored on what actually differs between them.",
  compareNote: "These scores are my reading of the research, not measured data. They are here to make the trade-offs visible, not to pick for you.",
  roadmap: "Six months",
  myList: "Only you can answer these",
  myListSub: "None of these change what the jobs are. They change which doors are open to you.",

  noAi: "Every page here is hand-written from the sources listed at the bottom. Nothing in this app is generated, and nothing you read here is sent anywhere.",
  honest: "Where the research is thin or the sources fight each other, the page says so instead of sounding sure.",
  linkNote: "Source links are written out as text, not as buttons — nothing opens by itself, and the app never visits them for you.",
};

export type CareerDict = typeof careerEn;

const careerPa: CareerDict = {
  ...careerEn,
  title: "Career di khoj",
  sub: "Aviation, airport te hospitality — kamm asal ch ki hai, research ton likhya, reel ton nahin.",
  eyebrow: "Career",
  modules: "Module",
  roles: (n: number) => (n === 1 ? "1 kamm" : `${n} kamm`),
  read: (a: number, b: number) => `${b} vichon ${a} parhe`,
  startHere: "Ethon shuru karo",
  continue: "Agge chalo",
  markRead: "Parh liya",
  marked: "Parh liya",
  sources: "Source",
  notYet: "Hale likhya nahin gya",

  level: "Darja",
  levels: {
    entry: "Shuruaat",
    skilled: "Hunarmand",
    supervisory: "Nigrani",
    management: "Management",
    corporate: "Corporate",
  },
  levelHelp: {
    entry: "Pehla danda — kamm kar ke hi sikhya jaanda hai.",
    skilled: "Sikhya hoya kaarigar, par hath naal kamm.",
    supervisory: "Ik shift ja chhoti team chalaunda hai.",
    management: "Poora department, ohde number te ohde lok — sab ohdi zimmewari.",
    corporate: "Head office da desk — faisle karda hai, kamm nahin.",
  },
  white: "White-collar",
  whiteYes: "White-collar professional kamm",
  whiteNo: "Hath naal karan wala kamm",
  whiteHelp: "Eh sirf kamm di kisam dassda hai, ohdi keemat nahin. Ethe har kamm hotel ja airline nu chalda rakhda hai.",
  gate: "Oh ik shart jis te sab nirbhar hai",

  where: "Tusi kithe hunde ho",
  wheres: {
    air: "Jahaaz te",
    airport: "Airport te",
    hotel: "Hotel de andar",
    office: "Desk te",
  },

  what: "Eh kamm asal ch ki hai",
  day: "Ik aam din",
  owns: "Tuhadi zimmewari ki hai",
  qual: "Ki chahida hai",
  degree: "Degree",
  degrees: {
    must: "Degree zaroori hai",
    usually: "Degree aam taur te mangi jaandi hai",
    no: "Degree di lod nahin",
  },
  skills: "Jehde hunar ginde ne",
  fits: "Eh kis nu suit karda hai",
  money: "Paisa",
  moneyStart: "Shuruaat",
  moneyMid: "3-5 saal",
  moneySenior: "8-10 saal",
  growth: "Eh raah kithe jaanda hai",
  hours: "Ghante",
  offs: "Hafte di chhutti",
  load: "Tuhade te kinna bhaar painda hai",
  dress: "Kapde te grooming",
  pros: "Es ch changa ki hai",
  cons: "Es ch aukha ki hai",
  abroad: "Bahar jaana",
  rare: "Eh kamm hunda hai, eh bahut ghatt lokan nu patta hai",

  claims: {
    verified: "Pakka",
    estimate: "Andaaza",
    opinion: "Meri samajh",
  },
  claimHelp: {
    verified: "Kise official source ne eh kiha hai.",
    estimate: "Bahar de numbers ne, te oh aapas ch nahin milde.",
    opinion: "Saboot nu dekh ke meri samajh — eh tath nahin.",
  },
  payWarning:
    "Koi vi airline ja hotel apni pay scale public nahin kardi. Heth dittiyan saariyan figures bahar da andaaza ne, te vakh-vakh source ohi kamm kai guna vakhra dassde ne. Ehnu sirf ik mota jeha khaaka samjho, vaada nahin.",

  sectors: "Is industry de hisse",
  howMoney: "Paisa kithon aanda hai",
  mixedUp: "Lok ehnu ehde naal ral-gadd kar dinde ne",
  theDiff: "Farak ki hai",

  compare: "Naal-naal rakh ke",
  compareSub: "Ohi raah, par sirf ohna gallan te tauliyan jo asal ch vakhriyan ne.",
  compareNote: "Eh number meri samajh ne, koi mapya hoya data nahin. Eh is layi ne ki farak saaf dis pave — tuhade layi chunan layi nahin.",
  roadmap: "Chhe mahine",
  myList: "Eh sirf tusi dass sakde ho",
  myListSub: "Ehna naal kamm nahin badalde. Ehna naal eh badalda hai ki tuhade layi kehda darwaza khulla hai.",

  noAi: "Ethe har page haath naal likhya gya hai, heth dittiyan source ton. Is app ch kuch vi machine ton nahin banya, te jo tusi ethe parhde ho oh kithe nahin jaanda.",
  honest: "Jithe research patli hai ja source aapas ch lad'de ne, othe page ohi kehnda hai — pakka hon da dikhava nahin karda.",
  linkNote: "Source de link text vang likhe hoye ne, button vang nahin — kuch apne aap nahin khulda, te app tuhade layi othe kadi nahin jaandi.",
};

const careerHi: CareerDict = {
  ...careerPa,
  title: "Career ki khoj",
  sub: "Aviation, airport aur hospitality — kaam asal mein kya hai, research se likha gaya, reel se nahin.",
  roles: (n: number) => (n === 1 ? "1 kaam" : `${n} kaam`),
  read: (a: number, b: number) => `${b} mein se ${a} padhe`,
  startHere: "Yahan se shuru karein",
  continue: "Aage chalein",
  markRead: "Padh liya",
  marked: "Padh liya",
  notYet: "Abhi likha nahin gaya",

  level: "Darja",
  levels: {
    entry: "Shuruaat",
    skilled: "Hunarmand",
    supervisory: "Nigrani",
    management: "Management",
    corporate: "Corporate",
  },
  levelHelp: {
    entry: "Pehla paaydaan — kaam karke hi seekha jaata hai.",
    skilled: "Seekha hua kaarigar, par haath se kaam.",
    supervisory: "Ek shift ya chhoti team chalata hai.",
    management: "Poora department, uske number aur uske log — sab uski zimmedari.",
    corporate: "Head office ka desk — faisle karta hai, kaam nahin.",
  },
  whiteYes: "White-collar professional kaam",
  whiteNo: "Haath se karne waala kaam",
  whiteHelp: "Yeh sirf kaam ki kism batata hai, uski keemat nahin. Yahan har kaam hotel ya airline ko chalta rakhta hai.",
  gate: "Woh ek shart jis par sab nirbhar hai",

  where: "Aap kahan hote hain",
  wheres: {
    air: "Jahaaz par",
    airport: "Airport par",
    hotel: "Hotel ke andar",
    office: "Desk par",
  },

  what: "Yeh kaam asal mein kya hai",
  day: "Ek aam din",
  owns: "Aapki zimmedari kya hai",
  qual: "Kya chahiye",
  degrees: {
    must: "Degree zaroori hai",
    usually: "Degree aam taur par maangi jaati hai",
    no: "Degree ki zaroorat nahin",
  },
  skills: "Jo hunar ginte hain",
  fits: "Yeh kise suit karta hai",
  money: "Paisa",
  moneyMid: "3-5 saal",
  moneySenior: "8-10 saal",
  growth: "Yeh raasta kahan jaata hai",
  hours: "Ghante",
  offs: "Hafte ki chhutti",
  load: "Aap par kitna bojh padta hai",
  dress: "Kapde aur grooming",
  pros: "Isme accha kya hai",
  cons: "Isme mushkil kya hai",
  abroad: "Bahar jaana",
  rare: "Yeh kaam hota hai, yeh bahut kam logon ko pata hai",

  claims: {
    verified: "Pakka",
    estimate: "Andaaza",
    opinion: "Meri samajh",
  },
  claimHelp: {
    verified: "Kisi official source ne yeh kaha hai.",
    estimate: "Bahar ke number hain, aur woh aapas mein nahin milte.",
    opinion: "Saboot dekh kar meri samajh — yeh tathya nahin.",
  },
  payWarning:
    "Koi bhi airline ya hotel apni pay scale public nahin karti. Neeche di gayi saari figures bahar ka andaaza hain, aur alag-alag source wahi kaam kai guna alag batate hain. Ise sirf ek mota khaaka samjhein, vaada nahin.",

  sectors: "Is industry ke hisse",
  howMoney: "Paisa kahan se aata hai",
  mixedUp: "Log ise isse mila dete hain",
  theDiff: "Farak kya hai",

  compare: "Saath-saath rakh kar",
  compareSub: "Wahi raaste, par sirf un baaton par tole gaye jo asal mein alag hain.",
  compareNote: "Yeh number meri samajh hain, koi maapa hua data nahin. Yeh isliye hain ki farak saaf dikhe — aapke liye chunne ke liye nahin.",
  roadmap: "Chhe mahine",
  myList: "Yeh sirf aap bata sakte hain",
  myListSub: "Inse kaam nahin badalte. Inse yeh badalta hai ki aapke liye kaun sa darwaza khula hai.",

  noAi: "Yahan har page haath se likha gaya hai, neeche di gayi source se. Is app mein kuch bhi machine se nahin bana, aur jo aap yahan padhte hain woh kahin nahin jaata.",
  honest: "Jahan research patli hai ya source aapas mein ladte hain, wahan page wahi kehta hai — pakka hone ka dikhaava nahin karta.",
  linkNote: "Source ke link text ki tarah likhe hain, button ki tarah nahin — kuch apne aap nahin khulta, aur app aapke liye wahan kabhi nahin jaati.",
};

export { careerEn, careerPa, careerHi };
