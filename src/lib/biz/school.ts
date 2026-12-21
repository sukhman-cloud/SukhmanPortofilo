// Business School: 9 modules x 3 lessons, Roman Punjabi.
// Written by hand from web research (Dec 2026). Every lesson lists its sources.
// Laws and tax rules change: lessons say "CA nu zaroor puchho" where it depends on her situation.

import type { Lesson, Module } from "./types";

export const MODULES: Module[] = [
  { id: "soch", title: "1. Business di soch", sub: "Paisa asal vich kive bannda hai: value, opportunity cost, chhote daav" },
  { id: "idea", title: "2. Idea te customer", sub: "Asli problem labhna, niche chunna, paisa lagaun ton pehlan parakhna" },
  { id: "paisa", title: "3. Paisa", sub: "Pricing, margin, break-even, cash flow te saade hisaab-kitaab" },
  { id: "brand", title: "4. Brand te marketing", sub: "Positioning, kahani, content te funnel" },
  { id: "selling", title: "5. Selling", sub: "Customer naal gall, WhatsApp te vikri, bharosa te follow-up" },
  { id: "growth", title: "6. Online growth", sub: "Audience, search (SEO), apni list te collaborations" },
  { id: "kanoon", title: "7. India: kanoon te tax", sub: "PAN, Udyam, GST, income tax, TDS, videshi payment, consumer rights" },
  { id: "future", title: "8. Future soch (2026-2030)", sub: "Creator economy, social te quick commerce, AI tools, regional language" },
  { id: "systems", title: "9. Systems te mindset", sub: "Time, hafte de numbers, kado chhaddna, vadhna, te scams ton bachna" },
];

export const LESSONS: Lesson[] = [
  // ───────────────────────── Module 1: Business di soch ─────────────────────────
  {
    id: "value-to-paisa",
    module: "soch",
    title: "Paisa kithon aunda hai: problem → customer → value → payment",
    minutes: 7,
    why: "Har business di jadh ikko gall hai: kisi di problem hal karo, te oh khushi naal paise dinda hai. Eh samajh gaye taan tusi koi vi idea khud parakh sakde ho.",
    sections: [
      {
        h: "Business asal vich ki hai?",
        body: [
          "Business da matlab vaddi dukaan ya company nahi. Business da matlab hai: kisi insaan di koi problem ya ichha, jisda tusi hal (solution) dinde ho, te badle vich oh paise dinda hai.",
          "Is chain nu yaad rakho: Problem → Customer → Value → Payment. Customer (graahak) oh insaan hai jo paise dinda hai — sirf 'like' karan wala ya tareef karan wala nahi.",
          "Value da matlab hai: customer nu jo faida milda hai, ohdi apni nazar vich. Je ohnu lagda hai ki faida keemat ton vadh hai, taan hi oh khareedega.",
        ],
      },
      {
        h: "Revenue, kharcha te profit",
        body: [
          "Revenue (aamdan) oh saare paise ne jo customer ton aaunde ne. Profit oh hai jo saare kharche kadh ke bachda hai. Margin (munafe da hissa) = profit ÷ vikri × 100.",
          "Misaal: tusi ₹500 di cheez vechi. Saman ₹250, packing ₹30, shipping ₹70, payment fee ₹10 — kul kharcha ₹360. Profit ₹140 hai, yaani 28% margin.",
          "Beginners aksar sirf vikri dekh ke khush ho jande ne: 'is mahine ₹20,000 di sale hoyi!' Par je kharcha ₹19,000 si, taan asal kamai sirf ₹1,000 hai.",
        ],
      },
      {
        h: "Value di 3 kisman",
        body: [
          "1) Time bachauna (jive ghar tak tiffin), 2) paisa bachauna (sasti par vadhia cheez), 3) bhavna te pehchaan (sohni handmade gift, vadhia dikhna). Har vikan wali cheez in vichon ghat to ghat ik zaroor dindi hai.",
          "Apne aap nu puchho: meri cheez kisda time, paisa ya mood behtar kardi hai? Je tuhanu jawab saaf nahi pata, taan customer nu vi saaf nahi lagega.",
        ],
      },
      {
        h: "Skill vi business hai",
        body: [
          "Har business vich saman zaroori nahi. Tuhadi skill — likhna, design, tuition, mehndi, silai, video editing — vi kisi di problem hal kardi hai. Service business aksar ghat paise naal shuru hunda hai kyunki stock nahi kharidna painda.",
          "Par service vich tuhada time hi tuhada maal hai. Is layi agge chal ke sochna painda hai ki kamai time ton bina kive vadhegi — eh assi Module 9 vich sikhange.",
        ],
      },
    ],
    example: {
      title: "Lijjat Papad: ₹80 ton shuru",
      story:
        "1959 vich Mumbai di ik building di chatt te 7 Gujarati auratan ne ₹80 udhaar lai ke papad banaune shuru kite — pehle din sirf 4 packet. Value saaf si: ghar baithiyan auratan nu izzat wali kamai, te gharan nu sasta te swaad papad. 1962 vich naam 'Lijjat' rakhia gaya. Reports mutabik eh hun hazaaran auratan di member-owned sanstha hai te ohda turnover ₹1,600 crore de aas-paas dassia gaya hai (2019-2022 diyan reports, figure thoda vakh-vakh). Sikhia: vaddi shuruaat nahi, saaf value te lagataar ikko jehi quality chahidi hai.",
    },
    numbers: [
      { label: "Profit", value: "Vikri − saare kharche" },
      { label: "Margin %", value: "Profit ÷ vikri × 100" },
      { label: "Misaal", value: "₹500 vikri, ₹360 kharcha → ₹140 profit (28%)" },
    ],
    mistakes: [
      "Revenue (vikri) nu hi kamai samajh lena.",
      "Apne time di keemat zero ginna.",
      "'Eh taan sab nu chahida' sochna — har koi customer nahi hunda.",
      "Doston te rishtedaran di tareef nu demand samajh lena.",
    ],
    doToday:
      "Ik kaagaz te 3 cheezan likho jo tusi kar sakde ho (skill ya saman). Har ik de agge likho: kisdi problem hal hundi hai, oh banda kithe milda hai, te oh kinne paise de sakda hai. (20 minute)",
    check: [
      {
        q: "Simran ne mahine vich ₹15,000 de suit veche. Kapra te silai ₹11,000, shipping ₹2,000, packing ₹500. Ohdi asal kamai kinni hai?",
        options: ["₹15,000", "₹4,000", "₹1,500", "₹2,500"],
        answer: 2,
        why: "15,000 − (11,000 + 2,000 + 500) = ₹1,500. Vikri ₹15,000 si, par profit sirf ₹1,500 — margin 10%.",
      },
      {
        q: "Kehri gall sab ton pakki nishani hai ki tuhade idea vich asli value hai?",
        options: [
          "Doston ne kiha 'kamaal da idea'",
          "Post te 200 likes aa gaye",
          "Anjaan bandeyan ne advance paise de ke order kita",
          "Tuhanu khud bahut pasand hai",
        ],
        answer: 2,
        why: "Paise dena sab ton sacchi vote hai. Likes te tareef muft ne; advance payment dassdi hai ki value keemat ton vadh lagi.",
      },
    ],
    sources: [
      { label: "Wikipedia: Shri Mahila Griha Udyog Lijjat Papad", url: "https://en.wikipedia.org/wiki/Shri_Mahila_Griha_Udyog_Lijjat_Papad" },
      { label: "The Better India: Rs 80 loan to Rs 1,600 crore (Lijjat)", url: "https://thebetterindia.com/232694/make-in-india-manufacturing-favourite-brands-90s-lijjat-papad-women-empowerment-history-inspiring-gop94" },
    ],
  },
  {
    id: "opportunity-cost",
    module: "soch",
    title: "Opportunity cost: har 'haan' kisi hor cheez nu 'na' hai",
    minutes: 6,
    why: "Tuhade kol time te paisa seemit ne. Changa businessman sirf eh nahi puchhda 'is ton kinna milega?', balki 'is layi main ki chhadd rahi haan?'",
    sections: [
      {
        h: "Opportunity cost ki hai?",
        body: [
          "Opportunity cost (mauke di keemat) oh faida hai jo tusi chhadd dinde ho jado koi hor raah chunde ho. Eh bill vich nahi dikhdi, par sab ton vaddi keemat hundi hai.",
          "Misaal: je tusi hafte de 10 ghante ik business te lagaunde ho jo ₹1,000 kamaunda hai, te ohi 10 ghante tuition naal ₹3,000 mil sakde si, taan us business di asal keemat ₹2,000 hor hai.",
        ],
      },
      {
        h: "Apne ghante di keemat kaddho",
        body: [
          "Ik saada tareeka: kamai ÷ ghante = per ghanta kamai. ₹6,000 mahina ÷ 40 ghante = ₹150 per ghanta.",
          "Shuru vich per ghanta kamai ghat hovegi — eh theek hai, kyunki tusi skill te customer bana rahe ho. Par har 2-3 mahine baad eh number dekho. Je eh vadh nahi reha, taan kuch badalna painda hai.",
        ],
      },
      {
        h: "Siyana faisla: sirf paisa nahi",
        body: [
          "Kai vaari ghat kamai wala kam vi theek hunda hai je oh skill, naam ya contacts dinda hai jo agge vaddi kamai banaunde ne. Isnu 'learning value' kehnde ne.",
          "Par imaandari naal puchho: kee main sach-much sikh rahi haan, ya bas vyast haan? Vyast rehna te tarakki karna ik cheez nahi.",
        ],
      },
      {
        h: "Faisle da chhota table",
        body: [
          "Har vadde faisle layi 3 kalam banao: 'Mainu ki milega', 'Main ki chhad rahi haan', 'Je galat nikleya taan ki nuksaan'. Is naal jazbaati faisle ghat hunde ne.",
        ],
      },
    ],
    example: {
      title: "Vineeta Singh (SUGAR Cosmetics) ne ₹1 crore di naukri chhaddi",
      story:
        "IIM Ahmedabad ton baad Vineeta Singh nu Deutsche Bank ton lagbhag ₹1 crore saalana di naukri di offer mili (reports mutabik 2006-07), par ohne apna business karan layi chhadd ditti. Ohda pehla idea (lingerie) funding na milan karke chal nahi sakeya, te kai saal sangharsh reha. 2015 vich ohne pati Kaushik Mukherjee naal SUGAR Cosmetics shuru kita. Ohne interviews vich mannia ki kai vaari pachtava vi hoya. Sikhia: opportunity cost asli hundi hai — ₹1 crore chhadna 'muft' nahi si. Ohne jaan-bujh ke lamba daav khedia. Tuhanu naukri chhaddan di lod nahi; pehlan side vich chhota shuru karo.",
    },
    numbers: [
      { label: "Per ghanta kamai", value: "Kul kamai ÷ kul ghante" },
      { label: "Misaal", value: "₹6,000 ÷ 40 ghante = ₹150/ghanta" },
    ],
    mistakes: [
      "Apne time nu 'muft' samajhna.",
      "Sirf is layi kam karde rehna kyunki 'shuru kar leya si' (sunk cost — jo kharch ho gaya oh wapas nahi aunda).",
      "Har mauke nu haan keh dena te kise vich vi doongha na jaana.",
    ],
    doToday:
      "Pichhle hafte da hisaab lao: kehre kam te kinne ghante gaye te kinne paise ya kinni sikhia mili. 3 kalam wala table banao. (30 minute)",
    check: [
      {
        q: "Harpreet hafte de 8 ghante Instagram reels te laundi hai (abhi ₹0 kamai). Ohnu ₹200/ghanta wali tuition di offer hai. Opportunity cost kinni hai?",
        options: ["₹0, kyunki reels muft ne", "₹1,600 hafta", "₹200", "Pata nahi lagaya ja sakda"],
        answer: 1,
        why: "8 × ₹200 = ₹1,600 hafta jo oh chhadd rahi hai. Reels phir vi theek ho sakdiyan je oh agge vaddi kamai banaun — par faisla eh number jaan ke karo.",
      },
      {
        q: "Kehra faisla opportunity cost di sab ton siyani samajh dikhaunda hai?",
        options: [
          "Naukri turant chhadd ke business vich sab kuch laa dena",
          "Pehlan side vich chhota test karna, jado tak kamai pakki na hove",
          "Koi faisla na karna",
          "Jo dost kar rahe ne ohi karna",
        ],
        answer: 1,
        why: "Chhota test karan naal tusi purani aamdan vi rakhde ho te navi raah vi parakhde ho — nuksaan seemit rehnda hai.",
      },
    ],
    sources: [
      { label: "Wikipedia: Vineeta Singh", url: "https://en.wikipedia.org/wiki/Vineeta_Singh" },
      { label: "India TV: why Vineeta chose ₹10,000 salary over ₹1 crore (2023)", url: "https://www.indiatvnews.com/entertainment/tv/vineeta-singh-shares-why-she-chose-a-monthly-salary-of-rs-10-000-over-rs-1-crore-offer-2023-04-12-853446" },
    ],
  },
  {
    id: "small-bets",
    module: "soch",
    title: "Chhote daav (small bets): ghat paise naal sikho, vadda nuksaan na karo",
    minutes: 6,
    why: "Shuruaat vich sab ton vaddi galti hai ikko vaari vaddi rakam laa dena. Chhote test tuhanu sasta sikhaunde ne te ghar da budget bachaunde ne.",
    sections: [
      {
        h: "Small bet ki hai?",
        body: [
          "Small bet ik chhota, sasta, jaldi khatam hon wala test hai — jisda nuksaan tusi khushi naal jhall sako. Misaal: 10 piece banake vechna, 1,000 nahi.",
          "Niyam: koi vi test jisda nuksaan tuhade ik mahine de bachat ton vadh hove, oh small bet nahi.",
        ],
      },
      {
        h: "Test kive design karna",
        body: [
          "1) Ik saaf sawaal: 'Kee lok ₹299 vich eh hair clip set lainge?' 2) Ik seema: 2 hafte, ₹1,500 tak. 3) Kamyabi di line pehlan likho: '2 hafte vich 10 order'.",
          "Test khatam hon te number dekho, jazbaat nahi. 10 di jagah 2 order aaye? Taan keemat, photo, ya customer badlo — ya idea chhaddo.",
        ],
      },
      {
        h: "Downside pehlan socho",
        body: [
          "Seasoned businessman pehlan puchhda hai 'je fail hoya taan ki gavaunga?', baad vich 'kinna kamaunga?'. Isnu downside (nuksaan wala paasa) sochna kehnde ne.",
          "Udhaar lai ke, gehne girvi rakh ke, ya ghar de zaroori paise naal business kade shuru na karo.",
        ],
      },
    ],
    example: {
      title: "Wow! Momo: ₹30,000 da kiosk",
      story:
        "2008 vich Kolkata de St. Xavier's College de do vidyarthiyan, Sagar Daryani te Binod Homagai, ne lagbhag ₹30,000 (maa-baap ton) naal ik chhota momo kiosk shuru kita. Customer khichan layi oh khud peeliyan t-shirts pa ke rahgiran nu muft sample dinde si. Reports mutabik 2015 tak 43 ton vadh store bane, bina karze ya VC funding de, te baad vich eh vaddi chain bani. Sikhia: chhota shuru karo, customer nu chakhaao, sikho, phir vadhao.",
    },
    numbers: [
      { label: "Small bet di seema", value: "Nuksaan ≤ ik mahine di bachat" },
      { label: "Test da time", value: "1-4 hafte, pehlan likhi kamyabi di line naal" },
    ],
    mistakes: [
      "Pehle din hi 500 piece da stock lai lena.",
      "Kamyabi di line pehlan na likhna — phir har nateeje nu 'theek' keh dena.",
      "Udhaar ya ghar de zaroori paise naal shuru karna.",
    ],
    doToday:
      "Apne ik idea layi ik 2-hafte da test likho: sawaal, budget (₹0-1,500), te kamyabi di line (kinne order/inquiries). (20 minute)",
    check: [
      {
        q: "Navneet kol ₹8,000 bachat hai te ohda ik mahine da bachat ₹2,000 hai. Kehra pehla kadam sab ton theek hai?",
        options: [
          "₹8,000 da poora stock lai lena",
          "₹1,500 naal 15 piece bana ke 2 hafte test karna",
          "₹20,000 udhaar lai ke dukaan",
          "Kuch na karna jado tak pakka plan na bane",
        ],
        answer: 1,
        why: "₹1,500 ohdi mahine di bachat ton ghat hai — nuksaan jhalla ja sakda. Test ton asli data milega.",
      },
      {
        q: "Test vich 10 order di line si, 3 aaye. Sab ton siyana agla kadam?",
        options: [
          "Idea nu turant maar dena",
          "Vadda stock lai lena taan ki lok dekhan",
          "Customer ton puchhna kyun nahi khareedeya, ik cheez badal ke dobara chhota test",
          "Nateeja bhull jaana",
        ],
        answer: 2,
        why: "Ghat nateeja jaankari hai. Ik variable (keemat, photo, customer group) badal ke dobara parakho — par phir vi chhota.",
      },
    ],
    sources: [
      { label: "YourStory: Wow! Momo started from a garage in Kolkata", url: "https://yourstory.com/2017/11/starting-garage-kolkata-wow-momo-130-outlets-9-cities/" },
      { label: "Wikipedia: Wow! Momo", url: "https://en.wikipedia.org/wiki/Wow!_Momo" },
    ],
  },
  // ───────────────────────── Module 2: Idea te customer ─────────────────────────
  {
    id: "real-problems",
    module: "idea",
    title: "Asli problem kive labhiye (idea ton pehlan dard)",
    minutes: 7,
    why: "Jo business kisi asli, baar-baar aun wali problem te khada hunda hai, ohnu vechna saukha hunda hai. 'Changa idea' kafi nahi — 'dukhdi rag' chahidi hai.",
    sections: [
      {
        h: "Idea nahi, problem ton shuru karo",
        body: [
          "Zyada lok pehlan product sochde ne, phir customer labhde ne. Ulta karo: pehlan kisi group di problem labho, phir hal banao.",
          "Changi problem di 3 nishaniyan: 1) baar-baar aundi hai, 2) lok pehlan hi isda koi jugaad kar rahe ne (matlab dard asli hai), 3) oh isde layi paise ya time kharch rahe ne.",
        ],
      },
      {
        h: "'Jobs to be done' di soch",
        body: [
          "Harvard de professor Clayton Christensen ne sikhaya ki lok product nahi kharidde, oh ik 'kam' (job) karvaun layi product nu 'hire' karde ne. Mashhoor misaal: savere commute karan wale lok milkshake is layi lainde si ki lambi bore drive vich peyt bhareya rahe te ik hath naal pee sakan.",
          "Tuhade layi sawaal: customer asal vich ki 'kam' karvauna chahunda hai? Misaal: maa 'tuition' nahi, 'bacche de number te apni chinta ghat' chahundi hai.",
        ],
      },
      {
        h: "Problem kithe labhiye",
        body: [
          "1) Apni zindagi: tusi kis cheez ton pareshan ho? 2) Aas-paas: auratan, vidyarthi, chhote dukandar kis gall di shikayat karde ne? 3) Online: Amazon/Meesho reviews vich 1-2 star wale comments, YouTube comments, Facebook groups vich sawaal.",
          "Har roz 'shikayat diary' rakho: jo vi shikayat suno, likh lo. 2 hafteyan vich pattern dikhan lagde ne.",
        ],
      },
    ],
    example: {
      title: "Mamaearth: maa di apni problem",
      story:
        "Ghazal Alagh de putt nu skin di samasya hoyi. Labels padh ke ohnu laggeya ki India vich bharose wale toxin-free baby products aasani naal nahi milde — parivar mehenge products bahar ton mangva reha si. December 2016 vich Ghazal te Varun Alagh ne 6 baby care products naal Mamaearth shuru kita. Phir maa-pyo ne apne layi vi aise products mangne shuru kite, taan brand personal care vich gaya. Sikhia: ohna ne apni dukhdi problem ton shuru kita, jo hazaaran hor maa-pyo di vi si — te lok pehlan hi mehenga jugaad (import) kar rahe si.",
    },
    mistakes: [
      "Pehlan product bana lena, phir customer labhna.",
      "Aisi problem chunna jo 'changi hovegi je hal ho jaye' — par koi paise nahi dinda.",
      "Sirf apni pasand nu poore bazaar di pasand samajhna.",
    ],
    doToday:
      "'Shikayat diary' shuru karo: aaj 10 shikayatan likho — 5 apne aas-paas ton, 5 online (Meesho/Amazon de 1-star reviews ya Facebook groups) ton. (30 minute)",
    check: [
      {
        q: "Kehri problem business layi sab ton changi lagdi hai?",
        options: [
          "Lok kehnde ne 'haan, eh hona chahida' par kuch nahi karde",
          "Lok pehlan hi WhatsApp te kise nu ₹300 de ke eh kam karva rahe ne, par oh late karda hai",
          "Sirf tuhanu eh problem hai",
          "Problem saal vich ik vaari aundi hai",
        ],
        answer: 1,
        why: "Lok pehlan hi paise de rahe ne — dard asli hai, te tusi behtar (time te) hal de ke customer jitt sakde ho.",
      },
      {
        q: "Ik mummy kehndi hai 'mainu bacche layi tuition chahidi'. 'Jobs to be done' soch naal asal 'kam' ki ho sakda hai?",
        options: [
          "Sirf ik ghanta padhai",
          "Bacche de number sudhrna te maa di chinta ghat hona",
          "Sasti tuition",
          "Notes di photocopy",
        ],
        answer: 1,
        why: "Asal job nateeja te sukoon hai. Je tusi progress report bhejo te number sudhro, taan tusi keemat naal nahi, nateeje naal jitto.",
      },
    ],
    sources: [
      { label: "The Better India: Ghazal Alagh's Mamaearth backstory", url: "https://thebetterindia.com/startup/toxin-free-baby-care-products-ghazal-alagh-mamaearth-backstory-11736672" },
      { label: "YourStory: The story of Mamaearth (2021)", url: "https://yourstory.com/2021/03/finding-right-solution-for-baby-mamaearth-personal-care-products" },
      { label: "HBS Working Knowledge: Clay Christensen's milkshake marketing", url: "https://www.library.hbs.edu/working-knowledge/clay-christensens-milkshake-marketing" },
    ],
  },
  {
    id: "choosing-niche",
    module: "idea",
    title: "Niche chunna: 'sab layi' nahi, 'kise khaas layi'",
    minutes: 6,
    why: "Jo sab nu vechna chahunda hai, oh kise nu nahi vech paunda. Chhota, saaf group chunan naal marketing sasti te gall saukhi ho jandi hai.",
    sections: [
      {
        h: "Niche ki hai?",
        body: [
          "Niche (khaas hissa) bazaar da ik chhota, saaf group hai jisdi khaas lod hai. 'Kapde' niche nahi. 'Punjab vich kam-kaaji auratan layi ready-to-wear cotton suits, ₹800-1,500' — eh niche hai.",
          "Niche = Kaun (customer) + Ki (problem/lod) + Kive (tuhada khaas tareeka, bhasha, keemat).",
        ],
      },
      {
        h: "Changa niche kive pehchaniye",
        body: [
          "1) Group nu labhna saukha hai (oh ikko jagah milde ne — group, page, college, mohalla). 2) Ohna kol paisa hai te oh kharch karde ne. 3) Vadde brand ohna te dhyan nahi dinde. 4) Tuhanu oh group samajh aunda hai.",
          "Bhasha vi niche hai: Punjabi ya Hindi vich samjhauna, jithe zyada content English vich hai, ik vaddi khoobi ban sakdi hai.",
        ],
      },
      {
        h: "Daro na: niche chhota nahi rakhda",
        body: [
          "Beginners nu dar hunda hai ki chhota group matlab ghat customer. Par shuru vich tuhanu 100 pakke customer chahide ne, 10 lakh nahi. Ik group vich mashhoor ho ke baad vich nal de group vich jaana saukha hai.",
        ],
      },
    ],
    example: {
      title: "Technical Guruji: tech, par Hindi vich",
      story:
        "Gaurav Chaudhary ne October 2015 vich YouTube channel 'Technical Guruji' shuru kita — phone te gadgets di jaankari, par Hindi vich. Us vele zyada tech review English vich si, te karodan Hindi bolan wale users nu saukhi bhasha vich samjhaun wala ghat si. Reports mutabik November 2018 vich oh 1 crore (10 million) subscribers paar karan wala pehla Indian tech YouTuber baneya. Sikhia: topic (tech) bhareya hoya si, par 'bhasha' ne niche bana ditta. Punjabi vich vi kai topics layi eh khaali jagah ho sakdi hai.",
    },
    numbers: [
      { label: "Niche formula", value: "Kaun + Ki lod + Kive (tuhada tareeka)" },
      { label: "Shuruaati target", value: "100 pakke customer, 10 lakh nahi" },
    ],
    mistakes: [
      "'Mera product sab layi hai' kehna.",
      "Aisa niche chunna jithe customer paise kharch nahi karde.",
      "Har mahine niche badal dena — ghat to ghat 3-6 mahine ik te tikko.",
    ],
    doToday:
      "Apne idea layi 3 vakh-vakh niche likho (Kaun + Ki + Kive). Har ik layi likho: eh lok online/offline kithe milde ne? Jis da jawab sab ton saaf hove, ohnu chuno. (25 minute)",
    check: [
      {
        q: "Inna vichon sab ton saaf niche kehra hai?",
        options: [
          "Handmade cheezan",
          "Gifts",
          "Punjab de NRI parivaran layi Punjabi naam wale custom wedding gift hampers",
          "Sab layi online store",
        ],
        answer: 2,
        why: "Is vich Kaun (NRI parivar), Ki (wedding gift) te Kive (Punjabi naam, custom) teeno saaf ne — marketing kithe karni hai vi pata hai.",
      },
      {
        q: "Ik niche bahut chhota lagda hai. Kehri gall sab ton zaroori hai?",
        options: [
          "Ki is group nu labhna saukha hai te oh paise kharch karde ne",
          "Ki Instagram te trend chal reha hai",
          "Ki dost pasand karde ne",
          "Ki koi hor nahi kar reha",
        ],
        answer: 0,
        why: "Pahunch (reach) te kharch karan di samarthya — eh do cheezan niche nu business banaundiyan ne.",
      },
    ],
    sources: [
      { label: "Wikipedia: Gaurav Chaudhary (Technical Guruji)", url: "https://en.wikipedia.org/wiki/Gaurav_Chaudhary" },
      { label: "Entrepreneur India: Gaurav Chaudhary profile", url: "https://india.entrepreneur.com/news-and-trends/gaurav-chaudhary-straight-from-the-heart/411964" },
    ],
  },
  {
    id: "validate-first",
    module: "idea",
    title: "Paisa lagaun ton pehlan parkho (validation)",
    minutes: 7,
    why: "Validation da matlab hai saboot ikattha karna ki lok sach-much khareedange — stock, website ya machine te paisa laun ton pehlan.",
    sections: [
      {
        h: "Validation ki hai?",
        body: [
          "Validation (parakh) matlab sasta te tez saboot ki demand hai. Sab ton pakka saboot paise ne: pre-order, advance, ya booking.",
          "Saboot di paudi (kamzor ton mazboot): like → 'haan vadhia' → phone number dena → waiting list → advance payment → doosri vaari khareedna.",
        ],
      },
      {
        h: "Gall-baat (customer interviews)",
        body: [
          "10-15 lokan naal gall karo jo tuhade niche vich ne. Ohna nu idea vecho na; ohna di zindagi baare puchho: 'Pichhli vaari jado eh problem aayi, tusi ki kita? Kinne paise lagge? Ki changa nahi lagga?'",
          "Bhavishya da sawaal ('kee tusi khareedoge?') na puchho — lok shishtachaar vich 'haan' keh dinde ne. Beete hoye da sawaal puchho — oh sach dassda hai.",
        ],
      },
      {
        h: "Pre-sale te saade test",
        body: [
          "Pre-sale: product di photo/sample dikhao, keemat dasso, te 20-50% advance naal order lao. Je 10 vichon 3 lok advance dinde ne, eh pakka ishara hai.",
          "Hor ₹0 test: WhatsApp status te 'pehle 10 order te launch keemat' post; ik Google Form waiting list; ik sample bana ke 5 lokan nu dena te feedback lena.",
          "Imaandari: pre-sale tad hi karo je tusi waade mutabik deliver kar sakde ho. Je nahi kar sake, taan pura paisa turant wapas.",
        ],
      },
    ],
    example: {
      title: "Zomato: scan kite menu ton shuruaat",
      story:
        "Deepinder Goyal Bain & Company vich kam karde si. Office vich lok takeout menu card labhan layi line laaunde si. Ohne saare menu scan karke office de intranet te paa ditte — te lok sach-much warton lagge. Is chhote test ne demand dikha ditti. 2008 vich ohne Pankaj Chaddah naal Foodiebay.com shuru kita, jithe Delhi NCR de restaurants de menu online si; shuru vich weekend project si te 2 saal bootstrapped (apne paise naal) chaleya. 2010 vich naam Zomato hoya. Sikhia: vaddi company ton pehlan ik saste test ne asli vartaun dikhaya.",
    },
    numbers: [
      { label: "Customer gall-baat", value: "10-15 interview ik niche vich" },
      { label: "Pakka ishara (thumb rule)", value: "10 vichon 2-3 advance den" },
    ],
    mistakes: [
      "Puchhna 'kee tusi khareedoge?' te 'haan' nu saboot man lena.",
      "Pehlan logo, website te stock te paisa laa dena.",
      "Sirf doston naal validate karna — ohna nu tuhadi bhavna di parvaah hai, product di nahi.",
      "Pre-sale lai ke deliver na karna — eh bharosa te kanoon dono todda hai.",
    ],
    doToday:
      "Apne niche de 3 lokan nu (WhatsApp te) eh sawaal bhejo: 'Pichhli vaari [problem] hoyi taan tusi ki kita te kinna kharcha hoya?' Jawab likho. (30-45 minute)",
    check: [
      {
        q: "Kehra saboot sab ton mazboot hai ki lok tuhadi cake class layi paise denge?",
        options: [
          "50 lokan ne poll vich 'haan' kiha",
          "8 lokan ne ₹200 advance de ke seat book kiti",
          "Ik vadde creator ne kiha 'vadhia idea'",
          "Google te 'cake class' bahut search hunda hai",
        ],
        answer: 1,
        why: "Advance paisa = asli faisla. Poll te tareef muft ne; search data madad karda hai par tuhade layi khaas saboot nahi.",
      },
      {
        q: "Customer interview vich kehra sawaal sab ton changa hai?",
        options: [
          "Kee tusi mera product khareedoge?",
          "Mera idea vadhia hai na?",
          "Pichhli vaari eh problem aayi taan tusi ki kita?",
          "Tusi kinne paise doge?",
        ],
        answer: 2,
        why: "Beete di asli vartaun sach dassdi hai; bhavishya bare 'haan' aksar shishtachaar hunda hai.",
      },
      {
        q: "Tusi pre-sale vich 12 order lai laye, par supplier ne dhokha de ditta. Theek kadam?",
        options: [
          "Chup reh ke intezaar karna",
          "Customer nu turant dassna te pura advance wapas karna ya ohna di marzi naal navi date",
          "Ghatiya maal bhej dena",
          "Account band kar dena",
        ],
        answer: 1,
        why: "Bharosa sab ton vadda asset hai. Imaandari naal refund/choice dena kanooni te business, dohan layi sahi hai.",
      },
    ],
    sources: [
      { label: "Entrepreneur India: From scanned menu cards to IPO — the Zomato story", url: "https://india.entrepreneur.com/news-and-trends/from-featuring-scanned-restaurant-menu-cards-to-ipo-the/377361" },
      { label: "Wikipedia: Deepinder Goyal", url: "https://en.wikipedia.org/wiki/Deepinder_Goyal" },
    ],
  },
  // ───────────────────────── Module 3: Paisa ─────────────────────────
  {
    id: "pricing",
    module: "paisa",
    title: "Pricing: keemat kive rakhiye (cost-plus vs value-based)",
    minutes: 8,
    why: "Keemat sab ton taakatwar lever hai: ₹50 vadh keemat aksar 50 vadh customer labhan ton saukhi hundi hai. Galat keemat chup-chaap business maar dindi hai.",
    sections: [
      {
        h: "Cost-plus pricing",
        body: [
          "Cost-plus da matlab: poora kharcha jodo, upar munafa paao. Misaal: ik hamper da kharcha ₹420 (saman ₹300 + packing ₹40 + shipping ₹70 + fee ₹10). 40% markup naal keemat ₹588 → ₹599 rakho.",
          "Eh tareeka 'farsh' (floor) dassda hai — is ton heth vechna matlab ghaata. Par eh nahi dassda ki customer kinna den nu tayaar hai.",
        ],
      },
      {
        h: "Value-based pricing",
        body: [
          "Value-based pricing da matlab: keemat customer nu milan wale faide te rakhna. Je tuhada wedding invitation video kise nu ₹10,000 de printed card bachaunda hai, taan ₹2,500 sasta lagda hai — bhaven tuhanu 3 ghante lagge.",
          "Sawaal puchho: is ton bina customer kinna kharch karda? Ohnu kinna time ya tension bachdi hai? Ohdi nazar vich doosra vikalp ki hai?",
        ],
      },
      {
        h: "Saste di daud ton bacho",
        body: [
          "Sab ton sasta hona vaddi company di khed hai (ohna kol scale hai). Chhote business layi: thodi vadh keemat + vadhia seva + saaf niche zyada tikau hai.",
          "3 packages rakho (jive ₹499 / ₹899 / ₹1,499). Zyada lok vichkaar wala chunde ne, te kuch premium vi lainde ne.",
          "Keemat vadhaun da test: agle 5 navein customer nu 15% vadh keemat dasso. Je ohna vichon zyada haan karde ne, taan tusi ghat keemat rakh rahe si.",
        ],
      },
    ],
    example: {
      title: "Zerodha: keemat hi strategy bani",
      story:
        "Zerodha ne India vich brokerage di keemat ulat ditti. Ajj (Dec 2026) ohdi website mutabik equity delivery te ₹0 brokerage hai, te intraday/F&O te flat ₹20 (ya 0.03%, jo ghat hove) per order. Purane brokers percentage lainde si. Nithin Kamath ne interviews vich dassya ki company ne advertising te paisa nahi lagaya — growth zyada referral te word-of-mouth naal hoyi, te company bootstrapped rahi. Sikhia: keemat sirf number nahi, positioning vi hai — par ehnu ohi chala sakda hai jisdi lagat ghat hove te jo volume sambhal sake. Chhote business layi sabak: apni keemat da 'kyun' saaf rakho.",
    },
    numbers: [
      { label: "Cost-plus", value: "Kul kharcha × (1 + markup%)" },
      { label: "Misaal", value: "₹420 × 1.4 = ₹588 → ₹599" },
      { label: "Keemat test", value: "Agle 5 customer nu 15% vadh dasso" },
    ],
    mistakes: [
      "Sirf saman di keemat jodna — packing, shipping, payment fee, return te apna time bhull jaana.",
      "Competitor ton ₹10 sasta rakhna bina apna hisaab dekhe.",
      "Discount di aadat paa dena — phir full price te koi nahi khareedda.",
      "Keemat dasan vele maafi mangna. Seedha, bharose naal dasso.",
    ],
    doToday:
      "Apne ik product/service da poora kharcha line-by-line likho (apne ghante vi ₹100/ghanta naal jodo). Phir cost-plus keemat te 'value' keemat dono kaddho. (30 minute)",
    check: [
      {
        q: "Rajveer da candle set ₹260 vich bannda hai, shipping ₹60, packing ₹20. Oh ₹349 vich vechda hai. Ohda margin lagbhag kinna hai?",
        options: ["25%", "2.6%", "10%", "50%"],
        answer: 1,
        why: "Kharcha ₹340, profit ₹9 → 9 ÷ 349 ≈ 2.6%. Ik return ya tutt-bhajj sara munafa kha jayegi. Keemat ya kharcha badalna painda hai.",
      },
      {
        q: "Tusi resume writing karde ho. Kehri keemat sochan da tareeka value-based hai?",
        options: [
          "Mainu 2 ghante lagde ne, is layi ₹200",
          "Competitor ₹300 lainda hai, main ₹250",
          "Changa resume ₹25,000/mahina di naukri dila sakda hai, is layi ₹999 sasti hai",
          "Jo customer kahe ohi",
        ],
        answer: 2,
        why: "Value-based pricing customer de faide (naukri) ton keemat jodda hai, tuhade time ton nahi.",
      },
    ],
    sources: [
      { label: "Zerodha: Charges (brokerage page)", url: "https://zerodha.com/charges" },
      { label: "YourStory: Nithin Kamath and Zerodha — playing the long game (2022)", url: "https://yourstory.com/2022/09/nithin-kamath-zerodha-fintech-playing-long-game" },
    ],
  },
  {
    id: "unit-economics",
    module: "paisa",
    title: "Unit economics te break-even: har order te kamai ya ghaata?",
    minutes: 8,
    why: "Je ik order te ghaata hai, taan zyada order matlab zyada ghaata. Vadhan ton pehlan pakka karo ki ik unit (ik order, ik customer) profitable hai.",
    sections: [
      {
        h: "Unit economics ki hai?",
        body: [
          "Unit economics da matlab: ik unit (ik order ya ik customer) te kinna aunda hai te kinna jaanda hai. Contribution margin = keemat − us order de variable kharche (saman, packing, shipping, fee, ad kharcha per order).",
          "Misaal: keemat ₹599. Saman ₹250, packing ₹30, shipping ₹70, payment fee ₹12, ads per order ₹80 → ₹442. Contribution ₹157 per order.",
        ],
      },
      {
        h: "Fixed kharcha te break-even",
        body: [
          "Fixed kharcha oh hai jo order hon ya na hon, dena painda hai: phone recharge, internet, app subscription, kiraya. Misaal: ₹1,570/mahina.",
          "Break-even (na nafa na nuksaan) = fixed kharcha ÷ contribution per order = 1,570 ÷ 157 = 10 order. 11ve order ton asal munafa shuru.",
        ],
      },
      {
        h: "Chupe kharche",
        body: [
          "Return te RTO (customer ne parcel na liya te wapas aaya — dohre shipping da kharcha), tutt-bhajj, discount, te marketplace commission. Eh order de 5-20% tak kha sakde ne.",
          "CAC (customer acquisition cost — ik navein customer nu laun da kharcha) te dhyan rakho. Je ik customer laun te ₹300 lagde ne te oh sirf ₹150 munafa dinda hai, taan oh doosri-teesri vaari khareede tad hi faida hai.",
        ],
      },
    ],
    example: {
      title: "Dunzo: vadhia service, par har order te ghaata",
      story:
        "Bengaluru di Dunzo quick delivery layi mashhoor si, te Google ate Reliance varge vadde investors si. Reports (Outlook Business, Inc42) mutabik ik vele Dunzo Daily nu har delivered order te lagbhag ₹230 da ghaata si. Company de filings mutabik FY23 vich ghaata lagbhag ₹1,800 crore si. 2023 ton salary te vendor payments late hon lagge, te January 2025 tak app band ho gaya. Sikhia: zyada orders ne problem hal nahi kiti, kyunki har order khud ghaate vich si. Chhote business layi: pehlan ik order nu profitable banao, phir vadhao.",
    },
    numbers: [
      { label: "Contribution", value: "Keemat − variable kharche (per order)" },
      { label: "Break-even orders", value: "Fixed kharcha ÷ contribution" },
      { label: "Misaal", value: "₹1,570 ÷ ₹157 = 10 order/mahina" },
    ],
    mistakes: [
      "Ads da kharcha per order na jodna.",
      "COD (cash on delivery) RTO nu bhull jaana.",
      "Socchna 'volume vadhega taan sab theek' jado ik order hi ghaate vich hai.",
    ],
    doToday:
      "Apne product da ik 'unit card' banao: keemat, har variable kharcha, contribution, fixed kharcha, break-even orders. Phone di notes app vich rakho. (30 minute)",
    check: [
      {
        q: "Keemat ₹400, variable kharcha ₹320, fixed kharcha ₹2,400/mahina. Break-even kinne order?",
        options: ["6", "30", "8", "24"],
        answer: 1,
        why: "Contribution ₹80. 2,400 ÷ 80 = 30 order. Je tusi mahine vich 30 nahi vech sakde, keemat ya kharcha badlo.",
      },
      {
        q: "Ik order te ₹40 ghaata hai. Ik dost kehnda hai 'ads vadha, zyada order aunge taan profit'. Sahi soch?",
        options: [
          "Haan, scale naal sab theek",
          "Nahi — zyada order matlab zyada ghaata; pehlan keemat/kharcha theek karo",
          "Ads band kar ke dukaan band",
          "Discount hor do",
        ],
        answer: 1,
        why: "Negative unit economics vich scale ghaate nu vadhaunda hai (Dunzo varga sabak). Pehlan har order profitable banao.",
      },
    ],
    sources: [
      { label: "Outlook Business: Dunzo's downfall explained", url: "https://www.outlookbusiness.com/amp/story/corporate/dunzos-downfall-explained-what-led-reliance-to-write-off-entire-200-million-stake-in-start-up" },
      { label: "The Statesman: Dunzo loss of Rs 1,800 cr in FY23", url: "https://www.thestatesman.com/business/dunzo-posts-loss-of-rs-1800-cr-revenue-at-rs-226-cr-in-fy23-1503238302.html" },
      { label: "Rest of World: Dunzo shutdown (2025)", url: "https://restofworld.org/2025/dunzo-shutdown-india-quick-commerce/" },
    ],
  },
  {
    id: "cash-flow",
    module: "paisa",
    title: "Cash flow te saade hisaab: profit kaagaz te, cash jeb vich",
    minutes: 8,
    why: "Business profit vich hon de bavjood band ho sakda hai je cash khatam ho jaye. Cash flow samjhna te har hafte hisaab rakhna business di saah hai.",
    sections: [
      {
        h: "Cash flow ki hai?",
        body: [
          "Cash flow da matlab hai: paisa kado aunda hai te kado jaanda hai. Profit dassda hai ki kamai hoyi; cash flow dassda hai ki aaj bank vich paise hain ya nahi.",
          "Misaal: tusi ₹10,000 da saman 1 tareekh nu kharideya, vikri 15 tareekh nu hoyi, par marketplace ne paisa 30 tareekh nu ditta. 29 din tak tuhada ₹10,000 'phasseya' reha — bhaven profit hoya.",
        ],
      },
      {
        h: "Cash bachaun de tareeke",
        body: [
          "1) Advance lao (custom orders te 50%). 2) Stock ghat rakho, order te banao. 3) Supplier ton udhaar de din lao, customer nu jaldi bill karo. 4) Ghat to ghat 2-3 mahine de fixed kharche da 'emergency fund' rakho.",
        ],
      },
      {
        h: "Saada hisaab-kitaab (bookkeeping)",
        body: [
          "Business layi alag bank account te alag UPI rakho — ghar te business da paisa na milao. Eh tax vele vi bahut kam aunda hai.",
          "Ik sheet ya register vich 5 kalam: Tareekh | Kis ton/kis nu | Kis layi | Aaya (₹) | Gaya (₹). Har raat 5 minute. Har bill di photo ik folder vich.",
          "Har hafte 3 number dekho: is hafte vikri, is hafte kharcha, bank vich cash. Mahine de ant te profit kaddho.",
        ],
      },
    ],
    example: {
      title: "BYJU'S: vaddi company, khaali jeb",
      story:
        "BYJU'S kade India di sab ton keemti edtech company si. Par December 2023 ton salary late hon diyan reports aaun lagiyan. 2024 vich Inc42, Business Today te Business Standard ne report kita ki company severe cash crunch vich si — Feb-March di salary late hoyi, offices chhadde gaye, te sales staff di salary hafte di vikri naal jodi gayi. Sikhia: vaddi valuation te vaddi vikri cash di guarantee nahi. Chhote business layi: har hafte cash dekho te fixed kharche (kiraya, staff) tad hi vadhao jado pakki aamdan hove.",
    },
    numbers: [
      { label: "Emergency fund", value: "2-3 mahine de fixed kharche" },
      { label: "Custom order advance", value: "Aam taur te 30-50%" },
      { label: "Hafte de 3 number", value: "Vikri, kharcha, bank cash" },
    ],
    mistakes: [
      "Ghar te business da paisa ikko account vich milauna.",
      "Saara paisa stock vich phasa dena.",
      "Bill/receipt na sambhalna.",
      "Profit nu turant kharch kar dena — tax te agle stock layi rakho.",
    ],
    doToday:
      "Ik Google Sheet ya copy vich 5-kalam wala register banao te pichhle 7 din de saare business len-den likho (bhaven ₹0 hon). (30 minute)",
    check: [
      {
        q: "Gurleen nu ₹30,000 da wedding order mileya. Saman ₹18,000 da lagna hai, delivery 20 din baad. Cash flow layi sab ton changa?",
        options: [
          "Apne paise naal saman lai ke delivery te poora paisa lena",
          "50% advance (₹15,000) lena, baaki delivery te",
          "Udhaar lai lena",
          "Order mana kar dena",
        ],
        answer: 1,
        why: "Advance naal saman da zyada hissa customer de paise naal aunda hai — tuhada cash nahi phasda te customer vi pakka rehnda hai.",
      },
      {
        q: "Kaagaz te mahine da profit ₹8,000 hai, par bank vich ₹500. Sab ton sambhav kaaran?",
        options: [
          "Hisaab galat hai",
          "Paisa stock vich ya marketplace de payment vich phaseya hai",
          "Profit da koi matlab nahi",
          "Bank di galti",
        ],
        answer: 1,
        why: "Profit te cash vakh-vakh cheezan ne. Stock ate late payments cash nu rok lainde ne — is layi cash flow alag dekho.",
      },
    ],
    sources: [
      { label: "Inc42: Embattled BYJU'S clears part employee salaries", url: "https://inc42.com/?p=453375" },
      { label: "Business Standard: Cash-strapped Byju's may pay salary for April (2024)", url: "https://business-standard.com/companies/news/cash-strapped-byju-s-may-pay-salary-to-employees-for-april-this-week-124050201181_1.html" },
    ],
  },
  // ───────────────────────── Module 4: Brand te marketing ─────────────────────────
  {
    id: "positioning",
    module: "brand",
    title: "Positioning: customer de mann vich tuhadi ik saaf jagah",
    minutes: 7,
    why: "Jado customer nu 10 options dikhde ne, oh ohnu chunda hai jo ohnu turant samajh aave ki 'eh mere layi hai'. Isnu positioning kehnde ne.",
    sections: [
      {
        h: "Brand te positioning ki hai?",
        body: [
          "Brand logo nahi — brand oh bhavna te yaad hai jo lok tuhade naam naal jodde ne. Positioning oh ik saaf gall hai jo tusi chahunde ho ki lok tuhade baare sochan.",
          "Positioning line da dhaancha: 'Main [kaun] layi [ki] karda/kardi haan, [kive vakhra], kyunki [saboot].'",
        ],
      },
      {
        h: "Ik cheez vich sab ton vadhia bano",
        body: [
          "Sab kuch vadhia nahi ho sakda. Chuno: sab ton tez? sab ton sohna design? sab ton bharose wala? Punjabi bhasha vich? Ik gall te jitto.",
          "Misaal: 'Ludhiana di kam-kaaji auratan layi 2 din vich stitched cotton suits — naap WhatsApp te, fitting di guarantee.'",
        ],
      },
      {
        h: "Positioning har jagah dikhe",
        body: [
          "Bio, product photos, keemat, packing, WhatsApp greeting — sab ikko kahani dasan. Premium kehnde ho par photo dhundli hai? Positioning tutt jandi hai.",
        ],
      },
    ],
    example: {
      title: "boAt: 'affordable te fashionable' audio",
      story:
        "Aman Gupta te Sameer Mehta ne 2016 vich boAt shuru kita. YourStory te boAt de apne blog mutabik brand da saaf target si: millennials (navein naujawan) layi sasti, tikau te fashionable audio. Us vele sasti smartphone naal earphones di demand vadh rahi si; vadde brand ya taan mehenge si ya fashion te dhyan nahi dinde si. boAt ne keemat (affordable) te style (lifestyle brand) dohan te ikko kahani rakhi. Sikhia: ik saaf customer + ik saaf vaada. (Note: boAt de apne blog promotional ne; vikri de daave independent source naal check karo.)",
    },
    mistakes: [
      "Logo te mahina laa dena, positioning te 5 minute vi nahi.",
      "Har kise nu khush karan di koshish.",
      "Premium keemat par sasti photo te packing.",
    ],
    doToday:
      "Apni positioning line likho (dhaancha upar wala), 3 vakh-vakh roop vich. Phir 3 lokan nu bhejo te puchho: 'Is ton tuhanu ki samajh aaya?' (25 minute)",
    check: [
      {
        q: "Kehri positioning line sab ton mazboot hai?",
        options: [
          "Best quality, best price, best service",
          "Har tarah de kapde, sab layi",
          "Punjab de school students layi Punjabi vich maths tuition — har hafte maa-pyo nu progress report",
          "Asi sab ton vadhia haan",
        ],
        answer: 2,
        why: "Kaun, ki, te ik saaf farak (progress report, Punjabi) — customer turant samajhda hai ki eh ohde layi hai ya nahi.",
      },
      {
        q: "Tuhadi positioning 'premium handmade gifts' hai. Kehri gall isnu sab ton zyada todegi?",
        options: [
          "Thodi vadh keemat",
          "Dhundli phone photo te plastic packing",
          "Ghat products",
          "WhatsApp te vechna",
        ],
        answer: 1,
        why: "Positioning har touchpoint te dikhni chahidi hai. Premium vaada te sasti dikh aapas vich takraunde ne.",
      },
    ],
    sources: [
      { label: "YourStory: boAt targets millennials (2018)", url: "https://yourstory.com/2018/05/boat-targets-millennials-looking-for-trendy-affordable-audio-products-and-accessories" },
      { label: "Business Today: what makes boAt a brand for India (2024)", url: "https://www.businesstoday.in/amp/magazine/deep-dive/story/heres-what-makes-boat-a-brand-for-india-and-by-indians-412060-2024-01-05" },
    ],
  },
  {
    id: "storytelling-content",
    module: "brand",
    title: "Kahani te content marketing: vechan ton pehlan dena",
    minutes: 7,
    why: "Lok ads ton bachde ne, par changi kahani te kam di jaankari aap labhde ne. Content marketing naal tusi bina vadde ad budget de bharosa bana sakde ho.",
    sections: [
      {
        h: "Content marketing ki hai?",
        body: [
          "Content marketing da matlab: aisi kam di, mazedaar ya dil chhoohan wali cheez banauna (post, reel, video, likhat) jo tuhade customer di madad kare — taan jo oh tuhanu yaad rakhan te bharosa karan.",
          "Niyam 80/20: 80% content madad/jaankari/kahani, 20% seedha vechna.",
        ],
      },
      {
        h: "Kahani da dhaancha",
        body: [
          "Saada dhaancha: Pehlan (problem) → Mod (ki hoya) → Hun (badlav). Misaal: 'Meri bhain di shaadi layi suit 3 hafte late aaya → main khud silai sikhi → hun main 5 din vich deliver kardi haan.'",
          "Asli customer di kahani (ohdi ijazat naal) sab ton taakatwar hai — before/after photo, voice note review.",
        ],
      },
      {
        h: "Content kive banaiye bina thakke",
        body: [
          "Content pillars chuno — 3-4 vishe jinna te tusi baar-baar bolo: (1) kive kariye (how-to), (2) parde de picche (kive bannda), (3) customer kahaniyan, (4) tuhadi raay/sikhia.",
          "Ik vaari ik vadda kam karo, kai tukde banao: ik 5-minute video → 3 reels → 1 WhatsApp status → 1 carousel post.",
        ],
      },
    ],
    example: {
      title: "Amul girl: 1966 ton chal rahi topical kahani",
      story:
        "1966 vich ad-man Sylvester daCunha di agency nu Amul butter da kam mileya. TV te print mehenge si, is layi ohna ne saste hoardings te ik chhoti kudi (Amul girl) naal us vele di khabar te mazedaar 'topical' ad banaune shuru kite — pehla ad Mumbai di ghudd-daud te si. Reports mutabik 4,000 ton vadh ad bann chuke ne; pehlan mahine vich ik, hun hafte vich kai. Sikhia: lagataar, ikko kirdar te ikko awaaz naal chhota-chhota content dahakeyan tak brand bana sakda hai — vadda budget zaroori nahi.",
    },
    numbers: [
      { label: "Content mix", value: "80% madad/kahani, 20% vechna" },
      { label: "Content pillars", value: "3-4 pakke vishe" },
    ],
    mistakes: [
      "Har post vich sirf 'khareedo' kehna.",
      "Trend di nakal karna jo tuhade customer naal judda hi nahi.",
      "Customer di photo/review bina ijazat paauna.",
      "Hafta joshi naal, phir 2 mahine chup.",
    ],
    doToday:
      "Apne 3-4 content pillars likho, te har ik layi 3 post de idea (kul 9-12). Ehi tuhada agle 2 hafte da plan hai. (30 minute)",
    check: [
      {
        q: "Tusi ghar ton achaar vechde ho. Kehra post content marketing di sab ton changi misaal hai?",
        options: [
          "'Achaar ₹250, DM karo' — roz",
          "'Ghar vich nimbu achaar 3 saal tak kharab kyun nahi hunda — 3 galtiyan' reel",
          "Kise hor brand di reel copy",
          "Sirf logo di photo",
        ],
        answer: 1,
        why: "Kam di jaankari bharosa banaundi hai te tuhanu expert dikhaundi hai; vikri baad vich saukhi hundi hai.",
      },
      {
        q: "Amul di kahani ton sab ton vaddi sikh?",
        options: [
          "Vadda TV budget zaroori hai",
          "Lagataar ikko awaaz te kirdar naal chhota content lambe samay vich brand banaunda hai",
          "Sirf mazaak karo",
          "Hoardings hi chalde ne",
        ],
        answer: 1,
        why: "Consistency te pehchaan wali awaaz asli taakat si — saste medium naal vi.",
      },
    ],
    sources: [
      { label: "ThePrint: How the Amul girl idea kicked off (1966)", url: "https://theprint.in/feature/brandma/mumbai-horse-racing-amul-girl-as-jockey-how-an-utterly-butterly-idea-kicked-off/234367" },
      { label: "Wikipedia: Sylvester da Cunha", url: "https://en.wikipedia.org/wiki/Sylvester_da_Cunha" },
      { label: "Amul: Topical story", url: "https://Amul.com/m/amul-topical-story" },
    ],
  },
  {
    id: "funnel",
    module: "brand",
    title: "Funnel: anjaan → follower → buyer → baar-baar buyer",
    minutes: 8,
    why: "Koi vi pehli vaari dekh ke nahi khareedda. Funnel samajh ke tusi jaan sakde ho ki kithe lok ruk rahe ne te ki theek karna hai.",
    sections: [
      {
        h: "Funnel ki hai?",
        body: [
          "Funnel (keep) da matlab: customer di yatra — upar bahut lok, heth ghat. 4 kadam: 1) Anjaan (tuhanu pehli vaari dekheya), 2) Follower (bharosa ban reha), 3) Buyer (pehli khareed), 4) Repeat (baar-baar te doosreyan nu dasan wala).",
          "Misaal number: 1,000 lok reel dekhde ne → 50 follow karde ne → 10 DM karde ne → 3 khareedde ne → 1 doosri vaari.",
        ],
      },
      {
        h: "Har kadam da kam",
        body: [
          "Anjaan → Follower: kam da ya mazedaar content, saaf bio. Follower → Buyer: saboot (reviews, before/after), saaf keemat, saukha order (WhatsApp link). Buyer → Repeat: vadhia packing, dhanvaad message, follow-up, loyalty offer.",
          "Repeat customer sab ton sasta customer hai — ohnu dobara laun da kharcha lagbhag zero.",
        ],
      },
      {
        h: "Funnel naapo",
        body: [
          "Conversion rate = agle kadam te gaye ÷ pichhle kadam wale × 100. Je 100 DM vichon 3 khareedde ne, conversion 3% hai.",
          "Sab ton kamzor kadam labho te pehlan ohnu theek karo. Je DM bahut ne par vikri nahi, problem keemat, bharosa ya jawab dena hai — zyada reels nahi.",
        ],
      },
    ],
    example: {
      title: "Nykaa: content ton commerce",
      story:
        "Falguni Nayar ne lagbhag 50 saal di umar vich April 2012 vich Nykaa shuru kita. EY profile mutabik ohna di strategy de teen 'C' si: curation, content, convenience. Shuru ton hi Nykaa ne beauty tutorials te salaah wala content banaya, beauty bloggers/vloggers naal kam kita, te baad vich Nykaa Network varga community banaya. Content ne anjaan lokan nu sikhaya te bharosa banaya (funnel da upar wala hissa), te website/app ne khareed saukhi kiti (heth wala hissa). Sikhia: pehlan sikhao, phir vecho.",
    },
    numbers: [
      { label: "Conversion rate", value: "Agla kadam ÷ pichhla kadam × 100" },
      { label: "Misaal funnel", value: "1,000 views → 50 follow → 10 DM → 3 buyer → 1 repeat" },
    ],
    mistakes: [
      "Sirf views/followers ginna, vikri nahi.",
      "Pehli khareed ton baad customer nu bhull jaana.",
      "Order karan da tareeka aukha rakhna (bio vich link nahi, keemat 'DM for price').",
    ],
    doToday:
      "Pichhle 30 din de apne (ya kise dost de) page de number likho: views, navein followers, DM, order, repeat order. Sab ton kamzor kadam te ik sudhaar likho. (30 minute)",
    check: [
      {
        q: "Kiranjeet nu 40 DM aaye, 1 order. Reels te views theek ne. Sab ton pehlan ki theek kare?",
        options: [
          "Hor reels banaye",
          "DM vich jawab, keemat te bharosa (reviews, saaf process) sudhaare",
          "Naya logo",
          "Page band",
        ],
        answer: 1,
        why: "Upar wala funnel chal reha hai; rukawat DM → order vich hai. Ohthe hi sudhaar karo.",
      },
      {
        q: "Repeat customer kyun keemti hai?",
        options: [
          "Oh zyada discount mangda hai",
          "Ohnu dobara laun da kharcha lagbhag zero hai te oh doosreyan nu dasda hai",
          "Oh hamesha mehengi cheez lainda hai",
          "Is da koi farak nahi",
        ],
        answer: 1,
        why: "CAC sirf pehli vaari lagda hai; har repeat order lagbhag poora contribution dinda hai.",
      },
    ],
    sources: [
      { label: "EY World Entrepreneur of the Year 2022: Falguni Nayar", url: "https://www.ey.com/en_gl/weoy/class-of-2022/india" },
      { label: "Social Samosa: Nykaa's social media strategy with Falguni Nayar (2016)", url: "https://www.socialsamosa.com/2016/04/interview-nykaa-falguni-nayar" },
      { label: "Business Insider India: Nykaa CEO on why content matters", url: "https://www.businessinsider.in/importance-of-content-as-per-Nykaa-CEO/articleshow/53597956.cms" },
    ],
  },
  // ───────────────────────── Module 5: Selling ─────────────────────────
  {
    id: "customer-conversations",
    module: "selling",
    title: "Customer naal gall: sun ke vecho, bol ke nahi",
    minutes: 7,
    why: "Vikri pressure nahi, madad hai. Jo customer di gall dhyan naal sunda hai, ohnu pata lagda hai ki ki vechna hai te kive.",
    sections: [
      {
        h: "70/30 da niyam",
        body: [
          "Gall-baat vich 70% customer bole, 30% tusi. Tuhada kam hai sawaal puchhna te samajhna, poori product list sunauna nahi.",
          "Changa sawaal: 'Eh kis mauke layi chahida?', 'Pehlan kithon lainde si? Ki changa nahi lagga?', 'Budget kinna soch rahe ho?'",
        ],
      },
      {
        h: "Lod nu hal naal jodo",
        body: [
          "Sun ke ohdi lod ohde shabdan vich doharao: 'Matlab tuhanu shaadi ton 5 din pehlan, halka te sohna suit chahida jo sara din aaram deh rahe?' Is naal customer nu lagda hai ki tusi samjhe.",
          "Phir sirf 1-2 vikalp dasso jo fit hunde ne. Zyada vikalp = uljhan = 'sochke dassangi'.",
        ],
      },
      {
        h: "Gall-baat ton business sikho",
        body: [
          "Har gall-baat ton baad 2 line likho: customer ne ki mangeya, kis gall te jhijhak hoyi. Eh notes tuhanu navein product, behtar keemat, te behtar posts de idea dinde ne.",
        ],
      },
    ],
    example: {
      title: "Meesho: ik dukandar di gall ne business badal ditta",
      story:
        "Vidit Aatrey te Sanjeev Barnwal ne 2015 vich Fashnear shuru kita — local fashion dukaanan layi hyperlocal delivery. Eh model nahi chaleya. Bengaluru de dukandaran naal gall karde hoye ik ne dassya ki ohdi 30-40% vikri WhatsApp group ton hundi hai. Team ne apne sab ton active users nu dekheya — zyada auratan si jo aap nu 'WhatsApp boutique' owner kehndiyan si. Vidit ne ohna nu WhatsApp te add kita te ohna de ghar ja ke samjheya. Is ton bane Meesho ne resellers nu catalog ditta jo oh WhatsApp/Facebook te share kar sakan. Sikhia: jawab customer kol si — bas dhyan naal sunna si.",
    },
    mistakes: [
      "Customer de bolan ton pehlan poora catalog bhej dena.",
      "Ohdi gall kat ke apni gall karna.",
      "'Na' sun ke gussa ya bahut zyada manaun di koshish.",
      "Gall-baat ton sikhia na likhna.",
    ],
    doToday:
      "5 sawaalan di list banao jo tusi har navein customer ton puchhoge. Phir ik dost naal 10 minute di practice karo jive oh customer hove. (25 minute)",
    check: [
      {
        q: "Customer likhda hai 'suit dikhao'. Sab ton changa pehla jawab?",
        options: [
          "50 photos ikko vaari bhej dena",
          "'Zaroor! Kis mauke layi chahida te budget kinna soch rahe ho?'",
          "Sirf keemat list",
          "'Sab vadhia ne, koi vi lai lo'",
        ],
        answer: 1,
        why: "Ik-do sawaal naal tusi sahi 2-3 vikalp dikha sakde ho — customer di uljhan ghat te vikri di sambhavna vadh.",
      },
      {
        q: "Meesho di kahani ton kehri gall sab ton zaroori sikhia hai?",
        options: [
          "WhatsApp hi ikko raasta hai",
          "Pehla idea fail hoye taan vi customer di asli vartaun (behavior) dekh ke sahi raah labh sakdi hai",
          "Vadde investor zaroori ne",
          "Fashion sab ton changa business hai",
        ],
        answer: 1,
        why: "Founders ne users di asli vartaun nu dhyan naal dekheya te ohna naal gall kiti — is ton nava model bannia.",
      },
    ],
    sources: [
      { label: "YourStory: How a conversation with a WhatsApp seller led Meesho to change its model", url: "https://yourstory.com/2020/03/turning-point-social-commerce-startup-meesho" },
      { label: "McKinsey: Meesho — making e-commerce everyone's business", url: "https://www.mckinsey.com/featured-insights/future-of-asia/meesho-making-e-commerce-everyones-business" },
    ],
  },
  {
    id: "whatsapp-selling",
    module: "selling",
    title: "WhatsApp Business naal vechna: dukaan tuhade phone vich",
    minutes: 8,
    why: "India vich zyada chhote business di vikri WhatsApp te hundi hai. Business app de muft tools naal tusi professional dikh sakde ho te time bacha sakde ho.",
    sections: [
      {
        h: "Setup (muft)",
        body: [
          "WhatsApp Business app muft hai (vaddi companiyan wala 'Business Platform/API' paid hai — tuhanu abhi lod nahi). Business profile vich naam, kam, timing, location/area te link bharo.",
          "Catalog: har product/service di photo, keemat, chhota vivran. Customer nu poori list ikko link vich.",
        ],
      },
      {
        h: "Time bachaun wale tools",
        body: [
          "Greeting message: navein customer nu aap-hi swagat. Away message: band time vich 'kal savere 10 vaje jawab devangi'. Quick replies: aam sawaalan de saved jawab ('/keemat', '/delivery').",
          "Labels: chats nu rangaan naal vando — 'Navan', 'Payment baaki', 'Order ho gaya', 'Repeat'. Har shaam 'Payment baaki' wale dekho.",
        ],
      },
      {
        h: "Order da saaf process",
        body: [
          "Ik pakka tareeka rakho: 1) product + size/rang confirm, 2) keemat + delivery charge + total likh ke, 3) payment (UPI) ya advance, 4) dispatch photo + tracking, 5) delivery ton baad dhanvaad + review di request.",
          "Broadcast list (sirf ohna nu jinna ne tuhada number save kita) naal navein stock di jaankari — par hafte vich 1-2 vaari ton vadh nahi, nahi taan lok block karde ne.",
        ],
      },
      {
        h: "Safety",
        body: [
          "Kade vi OTP, UPI PIN ya 'payment receive karan layi' QR scan na karo — paisa lain layi PIN di lod nahi hundi. Payment screenshot te nahi, bank/UPI app vich asli credit dekh ke hi dispatch karo.",
        ],
      },
    ],
    example: {
      title: "Unique Threads Sarees: ghar ton WhatsApp te business",
      story:
        "Meta (WhatsApp) de apne success story page mutabik, Shanmuga Priya ne 2014 vich parivar di dekhbhaal layi naukri chhaddi te family-friends nu WhatsApp groups te sarees vechniyan shuru kitiyan. 2018 vich oh WhatsApp Business app te aayi. Company ohna de daave mutabik hun 2,500 ton vadh resellers nu sarees vechdi hai te saara len-den WhatsApp te hon karke business ghar ton chalda hai. (Eh figures company/Meta de dasse hoye ne.) Sikhia: ik saada tool, pakka process te reseller network naal ghar baithe vadda kam ho sakda hai.",
    },
    numbers: [
      { label: "Broadcast", value: "Hafte vich 1-2 vaari ton vadh nahi" },
      { label: "Order kadam", value: "Confirm → total → payment → dispatch photo → review" },
    ],
    mistakes: [
      "Personal number te business milauna — profile, status sab ral-gad.",
      "Payment screenshot dekh ke maal bhej dena (nakli screenshot aam scam hai).",
      "Bina ijazat groups vich add karna ya roz spam.",
      "Keemat 'DM karo' kehna te phir ghante baad jawab.",
    ],
    doToday:
      "WhatsApp Business app vich profile poora karo, 5 product/service catalog vich paao, greeting + away message te 3 quick replies set karo. (45 minute)",
    check: [
      {
        q: "Customer ne payment da screenshot bhejeya. Tusi ki karoge?",
        options: [
          "Turant parcel bhej dena",
          "Apni bank/UPI app vich asli credit check karke hi dispatch",
          "Customer nu OTP bhejan layi kehna",
          "Screenshot nu zoom karke dekhna kafi hai",
        ],
        answer: 1,
        why: "Nakli screenshot aam dhokha hai. Sirf apne account vich aaya paisa hi saboot hai.",
      },
      {
        q: "Kehri broadcast aadat customer nu naal rakhdi hai?",
        options: [
          "Roz 5 messages",
          "Hafte vich 1-2 vaari kam di update (navan stock, offer) sirf ohna nu jo number save karde ne",
          "Saare contacts nu group vich add",
          "Kade vi update na",
        ],
        answer: 1,
        why: "Ijazat te sanjam naal bheje message padhe jande ne; spam naal block hunde ho.",
      },
    ],
    sources: [
      { label: "WhatsApp Business: business app features", url: "https://www.whatsappbusiness.com/products/business-app-features/" },
      { label: "WhatsApp Business success story: Unique Threads Sarees", url: "https://business.whatsapp.com/resources/success-stories/unique-threads-sarees" },
    ],
  },
  {
    id: "trust-objections",
    module: "selling",
    title: "Bharosa, reviews, objections te follow-up",
    minutes: 8,
    why: "Online customer tuhanu dekh nahi sakda — ohda sab ton vadda dar hai 'kite dhokha na ho jaye'. Bharosa banauna te shankaan da jawab dena hi asli selling hai.",
    sections: [
      {
        h: "Bharosa kive bannda hai",
        body: [
          "Social proof (doosreyan da saboot): asli reviews, customer photos/videos (ijazat naal), kinne order deliver hoye. Saaf jaankari: tuhada naam, shehar, return policy, delivery time.",
          "Risk ghatao: 'naap theek na hoye taan muft alteration', 'pehla order COD', 'sample pehlan'. Jinna dar ghat, onna faisla saukha.",
        ],
      },
      {
        h: "Objections (shankaan) da jawab",
        body: [
          "Objection matlab customer di 'par...'. Aam 4: keemat ('mehenga hai'), bharosa ('asli hai?'), lod ('hune lod nahi'), time ('sochke dassangi').",
          "Tareeka: 1) Mano ('bilkul theek sawaal'), 2) Puchho ('kis naal compare kar rahe ho?'), 3) Saboot ya vikalp do (review, chhota pack, EMI/advance split). Behas na karo.",
        ],
      },
      {
        h: "Follow-up: paisa follow-up vich hai",
        body: [
          "Zyada lok pehli vaari faisla nahi karde. Ik vinamar follow-up 2-3 din baad: 'Ji, tuhade layi blue wala abhi stock vich hai — kal tak rakh devan?' Do follow-up ton baad ruk jao.",
          "Delivery ton 3-5 din baad: 'Kive lagga? Ik chhota review / photo bhej sakde ho?' Eh reviews agli vikri banaunde ne.",
        ],
      },
    ],
    example: {
      title: "Flipkart di Cash on Delivery: dar khatam, vikri shuru",
      story:
        "2010 vich India vich online shopping te bharosa bahut ghat si te reports mutabik sirf lagbhag 0.5% lokan kol credit card si. Flipkart ne Cash on Delivery (COD) shuru kiti — pehlan maal dekho, phir paise do. Flipkart de apne site mutabik COD ne 'trust da pul' banaya. (Kujh reports kehndiyan ne ki COD Indiatimes vargiyan ne pehlan vi try kiti si, par Flipkart ne isnu vadde paimane te chalaya.) Sikhia: customer de sab ton vadde dar nu pehchano te ohnu khatam karo — par yaad rakho, chhote seller layi COD naal RTO da kharcha vi aunda hai, is layi chhota advance ik vichkaarla raah hai.",
    },
    numbers: [
      { label: "Follow-up", value: "2-3 din baad, vadh to vadh 2 vaari" },
      { label: "Review request", value: "Delivery ton 3-5 din baad" },
    ],
    mistakes: [
      "Nakli reviews paauna — eh bharosa te kanoon dono todda hai.",
      "Objection nu behas bana lena.",
      "Follow-up na karna, ya roz pichhe paina.",
      "Return/refund policy na likhna.",
    ],
    doToday:
      "Apni 4 sab ton aam objections likho te har ik da 2-line jawab (Mano → Puchho → Saboot) quick reply vich save karo. (30 minute)",
    check: [
      {
        q: "Customer kehnda hai 'bahut mehenga hai'. Sab ton changa jawab?",
        options: [
          "'Theek hai, 30% ghat kar dindi haan'",
          "'Sahi sawaal ji. Tusi kis naal compare kar rahe ho? Saade kapre di quality te muft alteration vi shaamil hai — chaho taan chhota size wala set vi hai ₹799 da.'",
          "'Mehenga nahi hai'",
          "Jawab na dena",
        ],
        answer: 1,
        why: "Mano, puchho, value dasso te vikalp do. Turant discount margin vi khaanda te keemat te bharosa vi todda hai.",
      },
      {
        q: "Customer ne kiha 'sochke dassangi', 3 din ho gaye. Kehra theek hai?",
        options: [
          "Roz 3 vaari message",
          "Ik vinamar follow-up stock/time di sachi jaankari naal, phir ik hor, phir ruk jaana",
          "Kade vi message na",
          "Gusse wala message",
        ],
        answer: 1,
        why: "Seemit, imaandar follow-up kai vikriyan bachaunda hai bina rishta khraab kite.",
      },
    ],
    sources: [
      { label: "Flipkart Stories: commercial impact (COD)", url: "https://stories.flipkart.com/about-us/commercial-impact" },
      { label: "Business Today: Cash on delivery impact", url: "https://www.businesstoday.in/story/cash-on-delivery-impact-on-e-commerce-companies-customers/1/202680.html" },
    ],
  },
  // ───────────────────────── Module 6: Online growth ─────────────────────────
  {
    id: "audience-building",
    module: "growth",
    title: "Audience banauna: consistency, sabar te sahi topic",
    minutes: 7,
    why: "Audience (tuhanu follow karan wale lok) ik asset hai jo har navein product nu saukha banaunda hai. Par eh mahineyan-saalan di lagataar mehnat naal bannda hai, ik viral reel naal nahi.",
    sections: [
      {
        h: "Audience ik bank account vangu",
        body: [
          "Har kam di post ik chhota jama hai (bharosa). Har seedhi 'khareedo' post ik nikaasi. Pehlan jama karo, phir kaddho.",
          "1,000 sacche followers jo tuhadi gall sunde ne, 1 lakh anjaan views ton vadh keemti ne.",
        ],
      },
      {
        h: "Consistency da system",
        body: [
          "Ik pakka schedule chuno jo tusi 6 mahine nibha sako — jive hafte vich 3 post, ik hi din te time. Ghat par lagataar, zyada par toota hoya ton behtar hai.",
          "Batch karo: ik din vich 4-6 post bana ke rakh lo. Is naal mood ya busy hafte naal kam nahi rukda.",
        ],
      },
      {
        h: "Data ton sikho",
        body: [
          "Har mahine dekho: kehri 3 post sab ton vadh save/share hoyiyan? Ohna varge hor banao. Likes ton zyada 'save' te 'share' dassde ne ki content kam da hai.",
          "Shuru de 50-100 post 'practice' samjho. Zyada creators di pehli kamyabi kai mahineyan baad aundi hai.",
        ],
      },
    ],
    example: {
      title: "Kabita's Kitchen: 89vi video ne raah kholeya",
      story:
        "Kabita Singh ne bank di naukri chhadd ke putt di dekhbhaal kiti, te jado oh school jaan lagga taan 2014 vich ghar ton cooking channel 'Kabita's Kitchen' shuru kita. The Better India mutabik channel nu pehchaan 89vi video (bread gulab jamun) naal mili — yaani 88 video tak lagataar kam bina vaddi kamyabi de. vidIQ di Nov 2026 snapshot mutabik channel de lagbhag 1.46 crore subscribers ne. Scroll naal interview vich ohne niche te content quality te dhyan nu growth da kaaran dassya. Sikhia: saral, kam da content + sabar + lagataar.",
    },
    numbers: [
      { label: "Pakka schedule", value: "Jo 6 mahine nibha sako (jive 3/hafta)" },
      { label: "Kam da signal", value: "Saves te shares > likes" },
    ],
    mistakes: [
      "Ik mahine vich nateeje na aaun te chhadd dena.",
      "Har trend pichhe bhajna, apna topic bhull jaana.",
      "Followers khareedna — eh engagement te bharosa dono maarda hai.",
      "Doojeyan naal tulna karke hausla haarna.",
    ],
    doToday:
      "Apna 4-hafte da posting calendar banao (din + topic). Phir aaj hi 2 post bana ke save karo. (45-60 minute)",
    check: [
      {
        q: "Jaspreet ne 6 hafte vich 30 reels paayiyan, followers sirf 120. Sab ton siyana kadam?",
        options: [
          "Channel band",
          "Followers khareedna",
          "Dekhna kehri reels sab ton vadh save/share hoyiyan, ohna vargiyan hor banauna te schedule jaari rakhna",
          "Roz topic badalna",
        ],
        answer: 2,
        why: "Shuruaat hauli hundi hai. Data ton sikh ke ohi kam vadhao jo chal reha hai — consistency naal.",
      },
      {
        q: "Kehra schedule sab ton behtar hai?",
        options: [
          "Pehle hafte 14 post, phir 1 mahina chup",
          "Hafte vich 3 post, 6 mahine lagataar",
          "Jado mood hove",
          "Sirf festivals te",
        ],
        answer: 1,
        why: "Algorithm te audience dono lagataar hazri nu inaam dinde ne.",
      },
    ],
    sources: [
      { label: "The Better India: Kabita Singh's journey", url: "https://thebetterindia.com/405788/kabita-singh-kitchen-journey-homemaker-cooking-videos-recipes-youtube-million-subscribers" },
      { label: "Scroll: Kabita Singh on niche and content", url: "https://scroll.in/article/1074256/youtube-chef-kabita-singh-reveals-how-creating-a-niche-and-focusing-on-content-made-her-channel-grow" },
      { label: "vidIQ: Kabita's Kitchen channel stats", url: "https://vidiq.com/youtube-stats/channel/@kabitaskitchen/" },
    ],
  },
  {
    id: "search-seo",
    module: "growth",
    title: "Search te SEO: jithe lok pehlan hi labh rahe ne",
    minutes: 7,
    why: "Social media te post 1-2 din chaldi hai; search wala content (YouTube, Google, Google Maps) saalan tak navein customer launda reh sakda hai.",
    sections: [
      {
        h: "SEO ki hai?",
        body: [
          "SEO (Search Engine Optimization) da matlab: apna content aisa banauna ki jado koi Google ya YouTube te kuch labhe, taan tuhada jawab dikhe.",
          "Google di apni guide kehndi hai ki koi 'secret trick' nahi: lokan layi madadgaar, bharose wala, 'people-first' content hi sab ton vadh asar karda hai.",
        ],
      },
      {
        h: "Lok ki labhde ne, kive pata kariye",
        body: [
          "YouTube/Google search box vich apna topic likho te jo suggestions aunde ne, oh asli searches ne. Misaal: 'suit design 2026', 'punjabi suit stitching ghar te'.",
          "Sawaal wale searches sab ton changa: 'kive', 'kinna', 'kehra behtar'. Har sawaal ik video/post da title ban sakda hai.",
        ],
      },
      {
        h: "Saade SEO kadam",
        body: [
          "1) Title vich oh shabd jo lok likhde ne. 2) Pehli 1-2 line vich saaf jawab. 3) Description vich detail te apna shehar/area. 4) Apni bhasha vich — Punjabi/Hindi searches vich muqabla aksar ghat hunda hai.",
          "Local business layi Google Business Profile (muft) banao — 'near me' searches vich Maps te dikhda hai. Reviews ithe bahut kam aunde ne.",
        ],
      },
    ],
    example: {
      title: "Nisha Madhulika: Hindi recipes, search te sabar",
      story:
        "Nisha Madhulika, ik purani teacher, ne 2007 vich Hindi vich vegetarian recipes da blog likhna shuru kita (pehlan naam 'Khana Banana' si), te 2011 vich YouTube channel. Reports mutabik ohne lagbhag 52 saal di umar vich YouTube shuru kita. Us vele Hindi vich ghar di recipes da saaf content ghat si, te karodan lok Hindi vich recipes search karde si. Sikhia: jithe lok search kar rahe ne par chaga jawab ghat hai, othe lagataar kam da content lambe samay tak customer/viewer launda hai — te umar rukawat nahi.",
    },
    mistakes: [
      "Title vich sirf 'Vlog #12' — koi search nahi karda.",
      "Clickbait title jo video vich poora nahi hunda — Google/YouTube te lok dono sazaa dinde ne.",
      "Google Business Profile na banauna (local kam layi).",
    ],
    doToday:
      "YouTube te Google search box vich apne topic de 3 shabd likho te 15 suggestions copy karo. Ohna vichon 5 nu agle 5 post/video de title bana ke likho. (30 minute)",
    check: [
      {
        q: "Kehra video title search layi sab ton changa hai?",
        options: [
          "My new video!!",
          "Ghar te Punjabi suit di kurti kive kattiye — beginners layi (step by step)",
          "Day 23",
          "Must watch 😱",
        ],
        answer: 1,
        why: "Is vich oh shabd ne jo lok asal vich search karde ne te saaf vaada ki ki milega.",
      },
      {
        q: "Tuhada Mohali vich ghar ton bakery da kam hai. Sab ton pehla muft search kadam?",
        options: [
          "Mehenga website",
          "Google Business Profile bana ke photos te reviews",
          "English blog",
          "Paid ads",
        ],
        answer: 1,
        why: "'Cake near me' varge local searches Google Maps te Business Profile dikhaunde ne — muft te seedha asar.",
      },
    ],
    sources: [
      { label: "Google Search Central: SEO Starter Guide", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" },
      { label: "Google: Creating helpful, reliable, people-first content", url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" },
      { label: "Wikipedia: Nisha Madhulika", url: "https://en.wikipedia.org/wiki/Nisha_Madhulika" },
      { label: "Social Samosa: Interview with Nisha Madhulika (2016)", url: "https://www.socialsamosa.com/2016/09/interview-nisha-madhulika" },
    ],
  },
  {
    id: "lists-collabs",
    module: "growth",
    title: "Apni list te collaborations: kiraye di zameen te apna ghar",
    minutes: 7,
    why: "Instagram/YouTube kiraye di zameen ne — algorithm badle taan reach ghatt sakdi hai. Customer di apni list (WhatsApp/email) tuhada apna ghar hai.",
    sections: [
      {
        h: "Owned vs rented audience",
        body: [
          "Rented (kiraye di) audience: followers jo platform de control vich ne. Owned (apni) audience: phone numbers (ijazat naal), email list, WhatsApp channel/community — jithe tusi seedha pahunch sakde ho.",
          "Har customer te follower nu hauli-hauli apni list vich lao: 'Navein stock di khabar layi WhatsApp list vich judo' ya muft cheez (PDF, size chart, recipe card) de badle email.",
        ],
      },
      {
        h: "List di sambhaal",
        body: [
          "Sirf ijazat naal jodo; 'unsubscribe/stop' da saukha raasta rakho. Hafte vich 1 kam di gall + kade-kade offer.",
          "Customer data (number, pata) surakhit rakho, kise naal share na karo — eh bharosa hai, te kise da data galat varatna kanooni musibat vi ban sakda hai.",
        ],
      },
      {
        h: "Collaborations",
        body: [
          "Collaboration (milke kam): apne varge size de creator ya business naal jo same customer nu vakhri cheez vechde ne. Misaal: mehndi artist + suit boutique; home baker + gift hamper wali.",
          "Saade roop: collab post/live, ik-doosre di cheez giveaway, combo offer, guest post. Pehlan ohna nu value do — ohna de kam di tareef, share — phir puchho.",
        ],
      },
    ],
    example: {
      title: "Ankur Warikoo: muft content → courses → membership (2026)",
      story:
        "Ankur Warikoo ne YouTube/Instagram te muft content naal vaddi audience banai te 2020 ton WebVeda naal paid courses veche. Business Today (May 2026) mutabik ohne dassya ki 5 saal vich 5 lakh students, ₹100 crore revenue te ₹25 crore profit hoya. (Startuptalky varge kujh analysis ne is ₹100 crore figure te sawaal vi uthaye.) May 2026 vich ohne course business band karke WebVeda nu subscription membership bana ditta te saare 5 lakh purane students nu muft upgrade ditta. Sikhia: ohna kol 5 lakh customers di apni list si — is karke oh poora model badal sake. Apni list tuhanu badlaav di azaadi dindi hai.",
    },
    numbers: [
      { label: "List message", value: "Hafte vich ~1 kam di gall" },
      { label: "Collab partner", value: "Same customer, vakhri cheez, milda-julda size" },
    ],
    mistakes: [
      "Saara business ikko platform te — account band hoya taan sab gaya.",
      "Bina ijazat numbers broadcast vich paa dena.",
      "Bahut vadde creator nu pehla message 'collab karoge?' — pehlan value do.",
    ],
    doToday:
      "Apne 3 possible collab partners di list banao (same customer, vakhri cheez). Har ik layi ik 3-line message likho jo pehlan ohnu value dinda hove. (30 minute)",
    check: [
      {
        q: "Tuhada Instagram account galti naal block ho gaya. Kehri cheez business nu bachayegi?",
        options: [
          "Hor followers",
          "Ijazat naal banayi WhatsApp/email customer list",
          "Mehenga logo",
          "Kuch nahi",
        ],
        answer: 1,
        why: "Owned list tuhade control vich hai — platform badle ya band hove, tusi customer tak pahunch sakde ho.",
      },
      {
        q: "Tusi bridal makeup karde ho. Kehra collab sab ton fit hai?",
        options: [
          "Ik hor makeup artist",
          "Bridal lehenga boutique",
          "Mobile repair shop",
          "Gaming creator",
        ],
        answer: 1,
        why: "Same customer (dulhan), vakhri cheez — muqabla nahi, ik-doosre nu customer de sakde ho.",
      },
    ],
    sources: [
      { label: "Business Today: Warikoo shuts down ₹100 crore courses business (May 2026)", url: "https://www.businesstoday.in/latest/trends/story/makes-no-sense-to-continue-ankur-warikoo-shuts-down-profitable-rs100-crore-courses-business-531869-2026-05-17" },
      { label: "Startuptalky: the real reason Warikoo shut his course business", url: "https://startuptalky.com/samajhdaar-ko-ishaara-the-real-reason-ankur-warikoo-shut-down-his-course-business/" },
    ],
  },
  // ───────────────────────── Module 7: India — kanoon te tax ─────────────────────────
  {
    id: "business-setup-india",
    module: "kanoon",
    title: "Shuruaati setup: PAN, bank, UPI, Udyam te customer de haq",
    minutes: 9,
    why: "Saaf setup naal paisa vakh rehnda hai, tax saukha hunda hai, te customer te platform tuhade te bharosa karde ne. Zyada cheezan muft ne.",
    sections: [
      {
        h: "PAN, bank te UPI",
        body: [
          "PAN (Permanent Account Number) tuhadi tax pehchaan hai — platform payouts, TDS te bank sab layi chahida hai. Business layi alag bank account kholo (shuru vich alag savings vi chal sakda hai; vaddi len-den te bank aksar current account kehnda hai).",
          "Business UPI/merchant QR (bank ya payment app ton) naal har payment da record aap-hi bannda hai. Ghar de kharche is account ton na karo.",
        ],
      },
      {
        h: "Udyam registration (MSME)",
        body: [
          "Udyam registration sarkar da MSME (chhote udyog) registration hai — sarkari portal (udyamregistration.gov.in) te muft hai, Aadhaar naal hunda hai, documents upload nahi karne painde (self-declaration), te eh lifetime layi valid hai.",
          "1 April 2025 ton micro enterprise di nayi paribhasha: plant/machinery/equipment vich nivesh ₹2.5 crore tak te turnover ₹10 crore tak.",
          "Faide: kujh sarkari schemes, bank loan vich tarjeeh, delayed payment di suraksha. Dhyan: kai nakli/private sites Udyam de naam te fees lainde ne — sirf .gov.in portal varto.",
        ],
      },
      {
        h: "Food da kam? FSSAI",
        body: [
          "Ghar ton khana, achaar, cake vechna hai taan FSSAI registration di lod hai (FoSCoS portal). Purani basic registration seema ₹12 lakh turnover si; 2026 diyan reports mutabik eh seema vadha ke ₹1.5 crore kiti gayi hai — apply karan ton pehlan FoSCoS te taaza seema check karo.",
        ],
      },
      {
        h: "Customer de haq (consumer basics)",
        body: [
          "Consumer Protection Act, 2019 te Consumer Protection (E-Commerce) Rules, 2020 online vikri te lagu ne. Online seller nu saaf jaankari deni chahidi hai: keemat, return/refund/exchange policy, delivery time, seller da naam-pata.",
          "Apni return policy likh ke rakho (misaal: 'damaged maal di unboxing video naal 48 ghante vich shikayat → replacement ya refund'). Customer kol National Consumer Helpline (1915) te online e-Daakhil/e-Jagriti vich shikayat da raasta hai — imaandar seller layi eh dar nahi, bharose di neenh hai.",
        ],
      },
    ],
    example: {
      title: "2025 di MSME paribhasha: chhote business layi vaddi chhatri",
      story:
        "Sarkar ne notification S.O. 1364(E) (21 March 2025) naal 1 April 2025 ton MSME diyan seemaan badliyan: micro enterprise layi nivesh ₹1 crore ton ₹2.5 crore te turnover ₹5 crore ton ₹10 crore. Is da matlab: ghar ton chalan wala lagbhag har chhota business 'micro' vich aunda hai te muft Udyam registration karke MSME faide lai sakda hai. Sikhia: sarkari setup aksar muft te saukha hai — bas sahi (.gov.in) portal varto te dalalan nu paise na deo.",
    },
    numbers: [
      { label: "Udyam fees", value: "₹0 (sarkari portal)" },
      { label: "Micro enterprise (1 Apr 2025 ton)", value: "Nivesh ≤ ₹2.5 cr, turnover ≤ ₹10 cr" },
      { label: "National Consumer Helpline", value: "1915" },
    ],
    mistakes: [
      "Udyam layi kise private site nu ₹1,000-2,000 de dena.",
      "Ghar te business ikko account vich.",
      "Return policy na likhna — phir har jhagre vich uljhan.",
      "Food vechna bina FSSAI registration.",
    ],
    doToday:
      "Ik checklist banao: PAN ✔/✘, alag bank account ✔/✘, business UPI ✔/✘, Udyam ✔/✘ (lod hai?), FSSAI (je food), return policy likhi ✔/✘. Apni 4-line return policy aaj likho. (30 minute)",
    check: [
      {
        q: "Ik website Udyam registration layi ₹1,499 mang rahi hai. Sahi gall?",
        options: [
          "Eh sarkari fees hai",
          "Sarkari portal udyamregistration.gov.in te registration muft hai — private site nu paise di lod nahi",
          "Bina fees de registration valid nahi",
          "Udyam layi CA zaroori hai",
        ],
        answer: 1,
        why: "Udyam sarkari portal te Aadhaar naal muft hai. Private sites sirf 'madad' de naam te fees lainde ne.",
      },
      {
        q: "Customer kehnda hai parcel tutta aaya. Tuhadi likhi policy 'unboxing video naal 48 ghante' hai te ohne video bheji. Theek kadam?",
        options: [
          "Customer nu block",
          "Policy mutabik replacement ya refund",
          "Kehna 'courier di galti, saadi nahi'",
          "Adha refund bina gall-baat",
        ],
        answer: 1,
        why: "Likhi policy di paalna bharosa te kanooni suraksha dono dindi hai. Courier ton claim tusi alag kar sakde ho.",
      },
    ],
    sources: [
      { label: "Udyam Registration portal (Govt of India)", url: "https://udyamregistration.gov.in" },
      { label: "Taxmann: revised MSME classification (S.O. 1364(E), 2025)", url: "https://www.taxmann.com/post/blog/govt-revises-investment-and-turnover-criteria-for-classifying-enterprises-as-msmes" },
      { label: "The Better India: FSSAI registration for home food business", url: "https://thebetterindia.com/informed-india/fssai-registration-home-food-business-explained-12003397" },
      { label: "IndiaLaw: summary of Consumer Protection (E-Commerce) Rules, 2020", url: "https://www.indialaw.in/blog/civil/consumer-protection-e-commerce-rules/" },
    ],
  },
  {
    id: "gst-basics",
    module: "kanoon",
    title: "GST: kado lod hai, kado nahi (Punjab, online, services)",
    minutes: 10,
    why: "GST registration da galat faisla ya taan bina lod de compliance da bojh paunda hai, ya platform te vechan ton rok sakda hai. Basic niyam samajh ke tusi CA naal sahi sawaal kar sakde ho.",
    sections: [
      {
        h: "GST ki hai te threshold",
        body: [
          "GST (Goods and Services Tax) vikri te lagan wala tax hai jo seller customer ton lai ke sarkar nu jama karda hai. Registration tad zaroori hunda hai jado saal di aggregate turnover (kul vikri) ik seema ton vadh jaye.",
          "Punjab (normal state) vich: sirf goods (saman) vechan wale layi ₹40 lakh; services ya goods + services layi ₹20 lakh. Kujh special category states vich seema ghat hai (₹10-20 lakh).",
        ],
      },
      {
        h: "Jithe seema ton ghat vi registration di lod hai",
        body: [
          "Goods di interstate (doosre state nu) supply: aam taur te registration zaroori (kujh handicraft/handmade goods nu chhoot hai).",
          "E-commerce operator (Amazon, Flipkart, Meesho varge) raahin goods: pehlan registration zaroori si. Par 1 October 2023 ton (Notification 34/2023-Central Tax) chhote unregistered seller PAN naal 'enrolment number' lai ke sirf apne state andar e-commerce raahin goods vech sakde ne — interstate nahi.",
          "Services: ₹20 lakh tak interstate services (Notification 10/2017-Integrated Tax) te e-commerce raahin services (Notification 65/2017-Central Tax) layi registration di chhoot hai.",
        ],
      },
      {
        h: "GST 2.0 te videshi client",
        body: [
          "22 September 2025 ton 'GST 2.0': zyada cheezan hun 2 mukh slabs vich — 5% te 18% (12% te 28% lagbhag khatam), te kujh luxury/sin goods te 40%.",
          "Videsh de client nu service (export of services) 'zero-rated' hai. Registered ho taan LUT (Letter of Undertaking) file karke bina IGST bill kar sakde ho. Videshi aamdan vi aggregate turnover vich gini jandi hai — ₹20 lakh nede ho taan CA naal gall karo.",
        ],
      },
      {
        h: "Siyani aadat",
        body: [
          "Har mahine apni kul vikri (saare platforms + UPI + cash) jodo. Jado ₹15 lakh (services) ya ₹30 lakh (goods) nede pahuncho, CA naal registration di planning karo — aakhri din te nahi.",
          "Eh lesson aam jaankari hai. Tuhadi kisam da kam, state te platform te niyam badal sakde ne — CA nu zaroor puchho.",
        ],
      },
    ],
    example: {
      title: "Notification 34/2023: chhote online sellers layi raah khulli",
      story:
        "Pehlan je koi chhota seller Amazon/Flipkart/Meesho te ₹1 da vi saman vechna chahunda si, ohnu GST registration chahidi si. GST Council de faisle ton baad Notification 34/2023-Central Tax (31 July 2023) aayi, jo 1 October 2023 ton lagu hoyi: unregistered seller GST portal te PAN validate karke enrolment number lai sakda hai te sirf apne state andar e-commerce raahin goods vech sakda hai. Sikhia: niyam badalde rehnde ne, te kai vaari chhote seller de haq vich. Hamesha taaza notification ya CA ton puchho.",
    },
    numbers: [
      { label: "Punjab: goods-only threshold", value: "₹40 lakh/saal" },
      { label: "Services threshold", value: "₹20 lakh/saal" },
      { label: "E-commerce enrolment (goods)", value: "1 Oct 2023 ton, sirf intra-state" },
      { label: "GST 2.0 (22 Sep 2025)", value: "Mukh slabs 5% te 18% (+40% kujh luxury/sin)" },
    ],
    mistakes: [
      "Sochna 'chhota haan taan kade GST nahi' — interstate goods te niyam vakhre ne.",
      "Bina registration de bill te GST likh ke paise lai lena — eh galat hai.",
      "Saare platforms di vikri jod ke na dekhna.",
      "YouTube video dekh ke registration da faisla — CA nu puchho.",
    ],
    doToday:
      "Ik sheet vich pichhle 12 mahine di kul vikri (har platform + UPI + cash) jodo. Note karo: goods/services? Apne state ton bahar vechde ho? Eh 3 jawab CA kol lai ke jao. (30 minute)",
    check: [
      {
        q: "Manpreet Punjab vich ghar ton handmade jhumke Meesho te sirf Punjab andar vechna chahundi hai, vikri ₹3 lakh/saal. 2023 de niyam mutabik ohde kol ki raah hai?",
        options: [
          "Kujh nahi, GST registration bina vech nahi sakdi",
          "PAN naal GST portal ton enrolment number lai ke intra-state vech sakdi hai (CA ton confirm kare)",
          "Saare India vich bina kujh vech sakdi hai",
          "Sirf cash vich vech sakdi hai",
        ],
        answer: 1,
        why: "Notification 34/2023 (1 Oct 2023 ton) chhote unregistered sellers nu enrolment naal intra-state e-commerce vikri di ijazat dindi hai — interstate nahi.",
      },
      {
        q: "Harleen USA de client layi graphic design kardi hai, saal di aamdan ₹6 lakh. Kehri gall sahi hai?",
        options: [
          "Videshi kamai te GST da koi sawaal hi nahi, kade vi",
          "Eh export of services hai (zero-rated); ₹20 lakh ton ghat ho taan aam taur te registration di lod nahi, par turnover vadhe taan LUT te registration bare CA naal gall",
          "Ohnu 18% GST client ton lena hi painda hai",
          "Ohnu turant registration chahidi hai",
        ],
        answer: 1,
        why: "Services di seema ₹20 lakh hai te export zero-rated hai. Registered hon te LUT naal bina IGST bill hunda hai. Haalat mutabik CA ton confirm karo.",
      },
    ],
    sources: [
      { label: "GST Council: Notification 34/2023-Central Tax", url: "https://gstcouncil.gov.in/sites/default/files/2024-05/gst-ct-34-2023.pdf" },
      { label: "GST Council: Notification 65/2017-Central Tax (services via e-commerce)", url: "https://gstcouncil.gov.in/sites/default/files/2024-05/notfctn-65-central-tax-english.pdf" },
      { label: "Taxmann: GST registration — scope (state-wise thresholds)", url: "https://www.taxmann.com/post/blog/understanding-gst-registration-scope-and-nature-for-businesses-individuals/" },
      { label: "Business Standard: GST 2.0 rollout (22 Sep 2025)", url: "https://www.business-standard.com/amp/economy/news/gst-reforms-new-rates-slab-reduction-tax-cuts-exemptions-september-22-125092200171_1.html" },
    ],
  },
  {
    id: "income-tax-freelancers",
    module: "kanoon",
    title: "Income tax, TDS te videshi payment (freelancer/creator layi)",
    minutes: 11,
    why: "Online kamai sarkar nu dikhdi hai (platform TDS kat ke report karde ne). Saaf ITR te sahi section chunan naal tax ghat te tension zero ho sakdi hai.",
    sections: [
      {
        h: "Nava Income-tax Act, 2025",
        body: [
          "1 April 2026 ton Income-tax Act, 2025 lagu hai (1961 wala Act purane saalan layi). 'Previous year/assessment year' di jagah hun ikko 'tax year' shabd hai. Section numbers badle ne, par zyada niyam ohi ne.",
          "Budget 2026 vich individual tax slabs nahi badle. New regime (default) vich: ₹4 lakh tak 0, phir 5%, 10%, 15%, 20%, 25% te ₹24 lakh ton upar 30%. Section 87A rebate naal ₹12 lakh tak di taxable aamdan te aam taur te tax zero (special-rate income jive capital gains di gall alag).",
        ],
      },
      {
        h: "Freelancer/creator di aamdan te presumptive tax",
        body: [
          "Freelancing, content, brand deals = 'business ya profession' di aamdan. Kharche (phone, internet, software) ghata ke profit te tax lagda hai — is layi bill sambhalo.",
          "Presumptive taxation (andaaze wala saukha tareeka): purane 44ADA (kujh khaas professionals) vich gross receipts da 50% profit man lao — seema ₹50 lakh, ya ₹75 lakh je cash receipts 5% ton ghat. 44AD (business) vich turnover da 6% (digital payment) / 8% (cash) — seema ₹3 crore (cash 5% ton ghat hon te). Nave Act vich eh sab section 58 vich ikattha hai.",
          "Presumptive wale advance tax ik vaari 15 March tak bhar sakde ne. Kehra section tuhade kam te lagu hunda hai (creator, designer, tutor sab vakh ho sakde) — CA nu zaroor puchho.",
        ],
      },
      {
        h: "TDS: platform pehlan hi kat lainde ne",
        body: [
          "TDS (Tax Deducted at Source) — payment karan wala tax kat ke sarkar nu jama karda hai; eh tuhada tax hi hai, ITR vich credit milda hai. Form 26AS/AIS (income tax portal) vich check karo.",
          "Aam misaalan (1961 Act de section naam, hun nave Act de section 393 de table vich): professional/technical fees (194J) — professional fees te 10%, ₹50,000/saal ton upar (1 April 2025 ton). E-commerce operator (194O) — 0.1%, individual layi ₹5 lakh/saal tak aam taur te chhoot. Business benefits/perquisites (194R) — jive brand ne muft product ditta te tusi rakh leya — 10%, ₹20,000/saal ton upar.",
        ],
      },
      {
        h: "ITR te videshi payment",
        body: [
          "ITR (Income Tax Return) har saal bharo bhaven tax zero hove — loan, visa te TDS refund layi kam aunda hai. AY 2026-27 layi bina-audit business/profession wale (ITR-3/ITR-4) di due date 31 August 2026 si (Budget 2026 da badlaav); salaried/ITR-1/2 layi 31 July.",
          "Videshi client: bank (SWIFT), PayPal, Wise varge raahin paisa aunda hai. Har payment da FIRA/e-FIRA (Foreign Inward Remittance Advice — saboot ki paisa videsh ton aaya) sambhalo; eh GST export te tax dono layi kam aunda hai. Platform fees te conversion rate dekh ke hi chuno.",
        ],
      },
    ],
    example: {
      title: "Budget 2025 + nava Act 2026: chhoti aamdan layi rahat",
      story:
        "Budget 2025 ne new regime vich ₹12 lakh tak di taxable aamdan te rebate naal tax lagbhag zero kar ditta (FY 2025-26 ton). Budget 2026 ne slabs nahi badle, par Income-tax Act, 2025 nu 1 April 2026 ton lagu kar ditta te bina-audit business/profession walean layi ITR di aakhri tareekh 31 July ton 31 August kar ditti. Sikhia: shuruaati kamai te aksar tax ghat ya zero hunda hai — par ITR bharna, TDS credit lena te record rakhna phir vi zaroori hai. Niyam har budget naal badal sakde ne, is layi har saal CA ton ik vaari check karo.",
    },
    numbers: [
      { label: "New regime zero-tax (rebate naal)", value: "Taxable aamdan ₹12 lakh tak" },
      { label: "44ADA (hun sec 58)", value: "50% profit; ₹50 lakh (₹75 lakh je cash ≤5%)" },
      { label: "44AD (hun sec 58)", value: "6% digital / 8% cash; ₹3 crore tak (cash ≤5%)" },
      { label: "TDS 194J professional", value: "10%, ₹50,000/saal ton upar" },
      { label: "TDS 194O e-commerce", value: "0.1%" },
      { label: "TDS 194R benefits", value: "10%, ₹20,000/saal ton upar" },
      { label: "ITR due (bina audit business, AY 2026-27)", value: "31 August 2026" },
    ],
    mistakes: [
      "Sochna 'tax nahi banda taan ITR di lod nahi' — TDS refund te record gavaa dende ho.",
      "Brand ton mile muft product nu aamdan na manna.",
      "Form 26AS/AIS kade check na karna.",
      "Videshi payment da FIRA na sambhalna.",
      "Internet video ton section chun lena — CA nu puchho.",
    ],
    doToday:
      "incometax.gov.in te login (ya PAN naal register) karo te AIS/Form 26AS kholo: dekho kise platform ne TDS kateya hai ya nahi. Ik 'Tax' folder banao jithe saare payout statements te bills rakhoge. (30-45 minute)",
    check: [
      {
        q: "Ik brand ne Jasleen nu saal vich ₹35,000 de products ditte jo ohne rakh laye. Kehri gall sahi hai?",
        options: [
          "Muft cheezan aamdan nahi hundiyan",
          "Eh business benefit hai — ₹20,000 ton upar hon karke brand 194R (hun sec 393) tahat TDS kat sakda hai te eh aamdan vich gini ja sakdi hai",
          "Sirf cash hi aamdan hai",
          "Eh GST da maamla hai, income tax da nahi",
        ],
        answer: 1,
        why: "Brand ton mile rakhe hoye products business benefit ne. TDS da credit ITR vich lao te CA naal treatment confirm karo.",
      },
      {
        q: "Simar di saal di taxable aamdan ₹5 lakh hai (new regime), platform ne ₹8,000 TDS kateya. Ohnu ki karna chahida?",
        options: [
          "Kujh nahi, tax ta banda hi nahi",
          "ITR bhar ke TDS credit claim kare — refund mil sakda hai",
          "Platform naal jhagda",
          "Agle saal dekhangi",
        ],
        answer: 1,
        why: "₹12 lakh tak rebate naal tax zero ho sakda hai; kateya TDS sirf ITR bharan te hi refund hunda hai.",
      },
      {
        q: "Presumptive scheme wala freelancer advance tax kado bhar sakda hai?",
        options: ["Har mahine", "Poora 15 March tak ik vaari", "ITR de naal hi, kade vi", "Kade nahi"],
        answer: 1,
        why: "Income Tax Department mutabik presumptive (44AD/44ADA) wale poora advance tax 15 March tak bhar sakde ne; ghat bharan te interest lagda hai.",
      },
    ],
    sources: [
      { label: "Income Tax Dept: Income-tax Act, 2025", url: "https://www.incometaxindia.gov.in/en/income-tax-act-2025" },
      { label: "Income Tax Dept: advance tax under 44ADA (FAQ)", url: "https://www.incometaxindia.gov.in/w/if-a-person-adopts-the-presumptive-taxation-scheme-of-section-44ada-then-is-he-liable-to-pay-advance-tax-in-respect-of-income-from-profession-covered-under-section-44ada-" },
      { label: "ClearTax: TDS and TCS changes from April 2025", url: "https://cleartax.in/s/tds-and-tcs-changes-from-april-2025" },
      { label: "Business Today: ITR calendar AY 2026-27 (June 2026)", url: "https://businesstoday.in/personal-finance/tax/story/income-tax-return-calendar-for-ay-2026-27-july-31-is-not-the-deadline-for-everyone-check-key-due-dates-537785-2026-06-18" },
    ],
  },
  // ───────────────────────── Module 8: Future soch ─────────────────────────
  {
    id: "creator-economy-regional",
    module: "future",
    title: "Creator economy, short video te apni bhasha (2026-2030)",
    minutes: 8,
    why: "Agle 5 saal vich bahut vikri creators di salaah te short video raahin hovegi, te navein internet users zyada apni bhasha vich ne. Is lehar nu samajhna tuhanu sahi jagah khada karda hai.",
    sections: [
      {
        h: "Creator economy kinni vaddi hai",
        body: [
          "BCG di 2025 report 'From Content to Commerce' mutabik India de creators har saal lagbhag $350-400 billion di consumer kharch nu prabhavit karde ne, te 2030 tak eh $1 trillion ton vadh ho sakda hai.",
          "Creators di seedhi kamai lagbhag $20-25 billion hai, 2030 tak $100-125 billion tak ja sakdi hai. Par aaj lagbhag 90% kamai brand deals/ads ton aundi hai, te reports mutabik sirf lagbhag 10% creators hi asli kamai kar paunde ne.",
        ],
      },
      {
        h: "Bhasha di taakat",
        body: [
          "IAMAI-Kantar 'Internet in India 2024' report (Jan 2025) mutabik India vich 88.6 crore active internet users si, jinna vichon 48.8 crore (55%) pind/rural ne, te lagbhag 98% Indic bhashavan vich content dekhde ne. Users vich 47% auratan ne.",
          "Matlab: Punjabi vich saaf, kam da content ik asli mauka hai — khaas kar ohna vishyan vich jithe hune zyada English ya Hindi content hai.",
        ],
      },
      {
        h: "Tuhade layi soch",
        body: [
          "Sirf brand deals te nirbhar na raho. BCG vi kehnda hai ki agla growth commerce (apna product), subscriptions, live commerce te community ton aavega. Audience + apna product/service = tikau kamai.",
          "'Creator middle class' — 10 hazaar ton 10 lakh followers wale, khaas niche wale creators — nu brand zyada labh rahe ne. Tuhanu celebrity nahi, ik bharose wali awaaz banna hai.",
        ],
      },
    ],
    example: {
      title: "BCG: asli engine 'creator middle class' hai",
      story:
        "May 2025 vich Mumbai de WAVES summit te BCG ne report jari kiti. PIB de mutabik brands agle saalan vich creator marketing te kharcha 1.5 ton 3 guna vadhaun di tiyari vich ne. Report ne kiha ki asli engine celebrities nahi, balki vichkaarle 'creator middle class' ne — khaas niche, sachi gall-baat. Sikhia: ik chhoti par bharose wali audience (misaal: Punjabi vich ghar di sehat, silai, kheti-baadi de products) vi brand deals te apne product dohan layi keemti hai.",
    },
    numbers: [
      { label: "Creator-influenced kharch (2025)", value: "$350-400 billion/saal (BCG)" },
      { label: "Creator seedhi kamai", value: "$20-25 bn → $100-125 bn (2030, BCG)" },
      { label: "Internet users (2024)", value: "88.6 crore; 55% rural; 47% auratan (IAMAI-Kantar)" },
    ],
    mistakes: [
      "Sochna 'sirf English vich hi paisa hai'.",
      "Sirf brand deals te poora business khada karna.",
      "Followers di ginti nu kamyabi samajhna, bharose nu nahi.",
    ],
    doToday:
      "YouTube/Instagram te apne topic nu Punjabi vich search karo. Likho: kinna content hai, kis quality da, kehre sawaal de jawab ghat ne? 3 'khaali jagahan' likho. (30 minute)",
    check: [
      {
        q: "BCG report mutabik creators di kamai bare kehri gall sahi hai?",
        options: [
          "Zyada kamai apne products ton aundi hai",
          "Aaj lagbhag 90% kamai brand-funded hai, par agla growth commerce te subscriptions ton aun di ummeed hai",
          "Sirf celebrities kamaunde ne",
          "Creator economy ghat rahi hai",
        ],
        answer: 1,
        why: "Brand deals hune mukh ne, par sirf ohna te nirbhar rehna risky hai — apna product/service jodo.",
      },
      {
        q: "IAMAI-Kantar data dekh ke Punjab di ik naujawan creator layi siyana faisla?",
        options: [
          "Sirf English vich content",
          "Apni bhasha (Punjabi) vich khaas niche da kam da content",
          "Sirf shehri audience layi",
          "Bina niche de sab kuch",
        ],
        answer: 1,
        why: "Lagbhag sabh users Indic bhashavan vich content dekhde ne; Punjabi vich changa niche content ghat muqable wali jagah ho sakdi hai.",
      },
    ],
    sources: [
      { label: "BCG: From Content to Commerce — Mapping India's Creator Economy (2025)", url: "https://www.bcg.com/publications/2025/india-from-content-to-commerce-mapping-indias-creator-economy" },
      { label: "PIB: WAVES 2025 — BCG creator economy report", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2126106" },
      { label: "Business Today: key insights from Kantar-IAMAI report (Jan 2025)", url: "https://www.businesstoday.in/technology/news/story/indias-internet-revolution-key-insights-from-kantar-and-iamai-report-461043-2025-01-16" },
      { label: "OneIndia: barely 10% of Indian influencers able to monetise (BCG)", url: "https://www.oneindia.com/business/barely-10-of-indian-influencers-able-to-monetise-content-bcg-report-4143055.html" },
    ],
  },
  {
    id: "commerce-shifts",
    module: "future",
    title: "Social commerce, quick commerce te D2C: vikri kithe ja rahi hai",
    minutes: 8,
    why: "Customer kithe te kive khareedda hai, eh badal reha hai. Jo seller samay naal raah badalda hai, oh bachda hai; jo purane raah te atkeya rehnda hai, ohdi vikri hauli-hauli khatam hundi hai.",
    sections: [
      {
        h: "3 shabd samjho",
        body: [
          "Social commerce: social media (Instagram, WhatsApp, YouTube) te dekh ke khareedna — creator, reel, chat raahin. D2C (Direct-to-Consumer): brand bina dukandar de seedha customer nu vechda hai (apni website/Instagram/marketplace). Quick commerce: 10-30 minute vich ghar tak saman (Blinkit, Zepto, Instamart).",
        ],
      },
      {
        h: "Quick commerce di raftaar",
        body: [
          "Redseer-Google di 'Think Quick Commerce' report (2026) mutabik India da quick commerce FY2026 vich lagbhag $13 billion hai te FY2031 tak $70-90 billion ho sakda hai. Infisum report mutabik market share: Blinkit lagbhag 44%, Zepto 25%, Instamart 20%.",
          "Chhote seller layi matlab: shehri customer di 'turant' di aadat vadh rahi hai. Ghar de chhote business layi quick commerce te seedha listing aukhi hai (brand, packaging, FSSAI, supply), par local delivery tez rakhna (same-day apne shehar vich) ik farak bana sakda hai.",
        ],
      },
      {
        h: "Tuhade layi raah",
        body: [
          "Shuruaat: social commerce (WhatsApp, Instagram, Meesho) — ghat kharcha. Agla kadam: D2C pehchaan (apna naam, packaging, repeat customers). Baad vich: marketplaces/quick commerce, jado margin te supply sambhal sako.",
          "Hamesha ik ton vadh channel rakho. Ikko platform te nirbhar business ohde niyam badalan te hil janda hai.",
        ],
      },
    ],
    example: {
      title: "Grofers → Blinkit: badalde customer naal model badleya",
      story:
        "Grofers ne kai saal grocery delivery kiti, te Business Insider mutabik kai saal pehlan 90-minute delivery ghaate karke chhaddi si. 2021 vich 10-minute delivery shuru kiti, te 13 December 2021 nu naam badal ke Blinkit rakh ditta — company da focus poora quick commerce te. 2022 vich Zomato ne Blinkit nu lagbhag $568 million de all-stock deal vich khareed leya, te ajj eh India di sab ton vaddi quick commerce company hai. Sikhia: customer di aadat badle taan model badlo — par Dunzo di kahani yaad rakho: tez delivery tad hi kamyab hai je har order di economics theek hove.",
    },
    numbers: [
      { label: "Quick commerce India", value: "~$13 bn (FY26) → $70-90 bn (FY31), Redseer-Google" },
      { label: "Market share (Infisum)", value: "Blinkit ~44%, Zepto ~25%, Instamart ~20%" },
    ],
    mistakes: [
      "Ikko platform te poora business.",
      "Har nave trend vich bina margin dekhe chhal maarna.",
      "Sochna ki vaddi company di strategy chhote business te seedhi lagu hundi hai.",
    ],
    doToday:
      "Apne niche de 5 customer ton puchho (ya socho): oh aaj kal eh cheez kithe khareedde ne — dukaan, Meesho, Instagram, Blinkit? Ik table banao te dekho tusi kithe gair-hazir ho. (30 minute)",
    check: [
      {
        q: "Tusi ghar ton 'ready-to-cook' saag packets shuru karna chahunde ho. Sab ton siyana pehla channel?",
        options: [
          "Pehle din Blinkit/Zepto te listing",
          "WhatsApp/Instagram te local customer naal test, FSSAI registration naal, phir vadhauna",
          "Mehengi website",
          "Doosre state vich distributor",
        ],
        answer: 1,
        why: "Ghat kharche wale social commerce naal demand, keemat te supply parkho; quick commerce layi brand, packing te pakki supply chahidi hai.",
      },
      {
        q: "Grofers → Blinkit ton sab ton vaddi sikh?",
        options: [
          "Naam badlan naal business theek ho janda hai",
          "Customer di badaldi aadat mutabik model badlo, par unit economics dhyan naal",
          "Tez delivery hamesha profit dindi hai",
          "Vadde investor hi sab kuch ne",
        ],
        answer: 1,
        why: "Badlaav zaroori hai, par har order da hisaab vi — Dunzo te Blinkit dohan di kahani is nu dassdi hai.",
      },
    ],
    sources: [
      { label: "YourStory: Google-Redseer — quick commerce set for $90B by 2031 (Oct 2026)", url: "https://yourstory.com/2026/10/india-quick-commerce-set-for-usd-90b-boom-by-2031-google-redseer-study" },
      { label: "Entrepreneur India: Infisum report — e-commerce to hit $345 bn by 2030", url: "https://india.entrepreneur.com/business-news/indias-e-commerce-market-to-hit-usd-345-bn-by-2030-infisum-report" },
      { label: "Inc42: Grofers rebrands to Blinkit (Dec 2021)", url: "https://inc42.com/buzz/grofers-rebrands-to-blinkit-as-part-of-quick-commerce-strategy" },
      { label: "TechCrunch: Zomato to acquire Blinkit (2022)", url: "https://techcrunch.com/2022/03/15/zomato-and-blinkit-reach-agreement-for-merger" },
    ],
  },
  {
    id: "ai-tools-business",
    module: "future",
    title: "AI tools: madadgaar, malik nahi",
    minutes: 7,
    why: "AI tools (likhan, translate, photo saaf karan wale) chhote business da time bacha sakde ne. Par andhaa bharosa galtiyan karvaunda hai. Siyani varton hi asli skill hai.",
    sections: [
      {
        h: "Research ki kehndi hai",
        body: [
          "Harvard Business School, BCG, Wharton te MIT de researchers ne 758 BCG consultants te study kiti. AI (GPT-4) naal kam karan walean ne lagbhag 12.2% vadh kam poore kite, te ohna de kam di quality 38-42.5% vadh aanki gayi.",
          "Par jo kam AI di samarthya ton bahar si, ohthe AI varatan walean de sahi jawab 84.5% ton ghat ke lagbhag 60% reh gaye. Researchers ne isnu 'jagged frontier' (tedhi-medhi seema) kiha: AI kai kam vich vadhia, kai vich chup-chaap galat.",
        ],
      },
      {
        h: "Chhote business vich siyani varton",
        body: [
          "Changa: caption/description da pehla draft, English-Punjabi translate da kachcha roop, customer FAQ di list, ideas di brainstorming, spelling theek karna.",
          "Dhyan: tax/kanoon de jawab, keemat, health claims, facts — hamesha asli (sarkari) source naal check karo. Customer di personal jaankari (number, pata, Aadhaar) kise tool vich na paao.",
        ],
      },
      {
        h: "Tuhadi asli value",
        body: [
          "Jado sab kol ikko jehe tools ne, farak tuhadi samajh, swaad (taste), customer naal rishta te bharosa banaunde ne. AI tuhada time bachaye; oh bacheya time customer naal gall te quality te lagao.",
        ],
      },
    ],
    example: {
      title: "'Jagged frontier' study (HBS + BCG)",
      story:
        "Is study (baad vich Organization Science journal vich chhapi) vich 758 consultants nu teen groupan vich vandeya: bina AI, AI naal, te AI + training naal. Jo kam AI di 'seema andar' si, ohthe AI walean ne zyada te behtar kam kita. Par ik aukhe kam vich, jithe AI galat jawab bharose naal dinda si, AI walean ne zyada galtiyan kitiyan. Sikhia: AI nu junior assistant samjho — draft banaye, par faisla te check tusi karo.",
    },
    numbers: [
      { label: "Vadh kam poore (AI naal)", value: "~12.2%" },
      { label: "Quality (AI naal)", value: "~38-42.5% vadh" },
      { label: "Frontier ton bahar sahi jawab", value: "84.5% → ~60%" },
    ],
    mistakes: [
      "AI de tax/kanoon jawab nu bina check man lena.",
      "Har post AI ton likhvauni — tuhadi awaaz gum ho jandi hai.",
      "Customer di personal jaankari tools vich paauni.",
      "AI ton nakli reviews ya nakli photos banauniyan — eh dhokha hai.",
    ],
    doToday:
      "Apne business de 10 roz de kam likho. Har ik agge likho: 'main khud' / 'tool madad kar sakda, main check karangi' / 'tool nahi'. (20 minute)",
    check: [
      {
        q: "Ik AI tool kehnda hai 'GST registration ₹50 lakh ton pehlan nahi chahidi'. Tusi ki karoge?",
        options: [
          "Man lavaangi",
          "Sarkari source (GST portal/notification) ja CA naal check karangi",
          "Dost nu forward",
          "Ignore karke kuch nahi",
        ],
        answer: 1,
        why: "Kanoon/tax AI di 'tedhi seema' de bahar aa sakda hai — galat jawab vi bharose naal mil sakda hai. Asli source zaroori.",
      },
      {
        q: "Study ton chhote business layi sab ton changi sikh?",
        options: [
          "AI hamesha sahi hai",
          "AI kade na varto",
          "AI naal draft te tezi, par check te faisla insaan da",
          "Sirf mehenge tools kam karde ne",
        ],
        answer: 2,
        why: "AI kai kam vich madad karda hai te kai vich chup-chaap galat — insaani check hi suraksha hai.",
      },
    ],
    sources: [
      { label: "MIT Sloan: Navigating the Jagged Technological Frontier (working paper)", url: "https://mitsloan.mit.edu/sites/default/files/2023-10/SSRN-id4573321.pdf" },
      { label: "HBS Working Knowledge: Humans vs machines — tasks AI can and can't handle", url: "https://www.library.hbs.edu/working-knowledge/humans-vs-machines-untangling-the-tasks-ai-can-and-cant-handle" },
    ],
  },
  // ───────────────────────── Module 9: Systems te mindset ─────────────────────────
  {
    id: "time-weekly-numbers",
    module: "systems",
    title: "Side business da system: time, hafte de numbers te lambi khed",
    minutes: 8,
    why: "Padhai, ghar ya naukri de naal business tad hi chalda hai jado ohda pakka system hove. Josh 2 hafte chalda hai; system 2 saal.",
    sections: [
      {
        h: "Time blocks",
        body: [
          "Hafte vich fix ghante chuno (jive roz 1 ghanta + Aitvaar 3 ghante = 10 ghante). Calendar vich likho jive class ya duty hove.",
          "Ghante vando: 40% banauna/deliver, 30% marketing/content, 20% customer naal gall, 10% hisaab te sikhna. Ikko vele ikko kam (batching) — saare post ikko din, saare dispatch ikko din.",
        ],
      },
      {
        h: "Hafte di 20-minute meeting apne naal",
        body: [
          "Har Aitvaar 5 number likho: 1) vikri, 2) kharcha, 3) bank vich cash, 4) navein inquiries/DM, 5) repeat customers. Ik line: is hafte ki kam kita, ki nahi.",
          "Agle hafte layi sirf 3 kam chuno. Zyada list = kujh nahi hunda.",
        ],
      },
      {
        h: "Consistency te thakaan",
        body: [
          "Hafte vich ik din poori chhutti rakho. Thakeya hoya banda galat faisle karda hai.",
          "Kamyabi nu 'lagataar hafte' vich naapo: '12 hafte lagataar 3 post te 5 customer gall-baat' — nateeje aksar is ton baad aunde ne.",
        ],
      },
    ],
    example: {
      title: "Zoho: 1996 ton bootstrapped, lambi khed",
      story:
        "Sridhar Vembu te saathiyan ne 1996 vich Chennai vich company shuru kiti jo baad vich Zoho bani. Reports mutabik 1999-2000 de aas-paas ohna ne VC di term sheet is layi thukra ditti ki ohde vich 8 saal vich 'exit' di shart si. Company ne apni kamai naal hi vadhna chuneya, te 100 million users de mauke te Vembu ne isnu 'bootstrapped company that has never raised external capital' kiha. Sikhia: jo business apni kamai naal chalda hai, ohnu har hafte numbers dekhne painde ne te dheeraj naal vadhna painda hai — par ohdi azaadi vi tuhadi rehndi hai.",
    },
    numbers: [
      { label: "Side business hafte de ghante", value: "Misaal: 10 (roz 1 + Aitvaar 3)" },
      { label: "Hafte de 5 number", value: "Vikri, kharcha, cash, inquiries, repeat" },
      { label: "Agle hafte de kam", value: "Sirf 3" },
    ],
    mistakes: [
      "'Jado time milega' — kade nahi milda; fix karo.",
      "Numbers sirf mahine de ant te ya kade nahi dekhne.",
      "Har roz navein kam shuru karna, koi poora nahi.",
      "Chhutti na laina — phir burnout te poora band.",
    ],
    doToday:
      "Agle 7 din de calendar vich business layi time blocks likho, te ik 'Aitvaar review' sheet banao 5 numberan naal. (30 minute)",
    check: [
      {
        q: "Amrit kol hafte de 8 ghante ne. Ohne 6 ghante logo te Instagram grid sajaun te laa ditte. Kehri gall galat hai?",
        options: [
          "Kujh vi nahi",
          "Time vandni customer/vikri wale kam ton door — banauna, marketing te customer gall nu tarjeeh chahidi si",
          "Ohnu 20 ghante chahide si",
          "Logo sab ton zaroori hai",
        ],
        answer: 1,
        why: "Shuru vich vikri te customer sikhia sab ton keemti ne; sajaavat baad vich.",
      },
      {
        q: "Hafte de review vich DM vadh rahe ne par vikri ghat. Pehla kadam?",
        options: [
          "Posting band",
          "DM de jawab, keemat te order process check karna (funnel da kamzor kadam)",
          "Hor platforms te account",
          "Kujh nahi",
        ],
        answer: 1,
        why: "Numbers dassde ne rukawat kithe hai — ohthe hi sudhaar karo.",
      },
    ],
    sources: [
      { label: "Entrepreneur India: how Zoho bootstrapped its way to success", url: "https://india.entrepreneur.com/technology/how-the-zoho-founder-became-the-badshah-of-bootstrapping/314023" },
      { label: "BusinessWorld: Zoho sets SaaS record, 100 mn users without external funding", url: "https://businessworld.in/article/sridhar-vembus-zoho-sets-saas-record-100-mn-users-without-external-funding-490088" },
    ],
  },
  {
    id: "pivot-scale-hire",
    module: "systems",
    title: "Kado chhaddiye, kado mod (pivot), kado vadhaiye te kise nu rakhiye",
    minutes: 9,
    why: "Har idea kamyab nahi hunda, te har kamyab idea nu vadhauna sahi nahi. Siyana businessman pehlan ton nishaniyan tay karda hai — jazbaat vich nahi, numbers naal faisla.",
    sections: [
      {
        h: "Kill criteria: pehlan likho",
        body: [
          "Shuru vich hi likho: 'Je 3 mahine vich [10 paying customers] ya [₹5,000/mahina profit] nahi, taan main ya taan badlaangi ya band karangi.' Isnu kill criteria kehnde ne.",
          "Sunk cost ton bacho: jo time/paisa laa chuke ho oh wapas nahi aunda — faisla agle 3 mahine de faide te karo, pichhle kharche te nahi.",
        ],
      },
      {
        h: "Pivot: poora nahi, ik cheez badlo",
        body: [
          "Pivot (mod) da matlab: jo sikheya ohde naal ik mukh cheez badalna — customer, product, keemat, ya channel. Misaal: saree vechan ton saree fall/pico service; sab layi ton sirf NRI parivaran layi.",
          "Nishani ki pivot di lod hai: lok tuhadi ik khaas cheez baar-baar mangde ne jo tusi side vich karde si.",
        ],
      },
      {
        h: "Kado vadhaiye (scale)",
        body: [
          "3 sharta: 1) har order profitable (unit economics theek), 2) demand lagataar 2-3 mahine tuhadi samarthya ton vadh, 3) process likheya hoya (koi hor vi kar sake).",
          "Scale da matlab hamesha zyada kharcha nahi: keemat vadhauna, premium package, ya repeat customer vadhauna vi scale hai.",
        ],
      },
      {
        h: "Pehli madad (hiring)",
        body: [
          "Pehlan kam likho (SOP — kam karan di step-by-step list), phir kise nu do. Shuru vich part-time/per-piece (jive packing ₹10/parcel) — fixed salary tad jado aamdan pakki.",
          "Likhti gall karo: kam, paisa, time, quality. Rishtedaran nu rakhna hai taan vi likhti.",
        ],
      },
    ],
    example: {
      title: "OYO: listing site ton apna hotel standard",
      story:
        "Ritesh Agarwal ne 2012 vich 18 saal di umar vich Oravel Stays shuru kiti — budget hotels di listing website. Contrary Research mutabik ohne India ghumde 100 ton vadh budget jagahan te reh ke dekheya ki problem saste kamreyan di ghaat nahi, balki quality te bharose di ghaat si. 2013 vich ohne model badal ke OYO Rooms banaya — hotels naal jud ke ikko jehe standard (saaf bistar, wifi, nashta). Sikhia: jo sikheya (customer di asli problem = bharosa) usde naal model badleya — idea chhaddeya nahi, mod ditta. (Baad vich OYO ne tez vadhaavan de nuksaan vi dekhe; vadhna vi dheeraj mangda hai.)",
    },
    numbers: [
      { label: "Kill criteria misaal", value: "3 mahine vich 10 paying customer" },
      { label: "Scale sharta", value: "Profitable unit + lagataar vadh demand + likheya process" },
    ],
    mistakes: [
      "Bina kill criteria de saalan tak ghaate wala kam ghasitna.",
      "Har mahine poora idea badalna (eh pivot nahi, bhatakna hai).",
      "Pehlan fixed staff rakh lena, phir kam labhna.",
      "Kam likhe bina kise nu dena te phir naraaz hona.",
    ],
    doToday:
      "Apne business/idea layi kill criteria (3 mahine), pivot de 2 vikalp, te ik kam di SOP (5-8 kadam, jive 'order packing') likho. (40 minute)",
    check: [
      {
        q: "Raman 5 mahine ton handmade bags vech rahi hai, ghaata. Par lok baar-baar puchhde ne 'saada purana bag repair/redesign kar doge?' Siyana kadam?",
        options: [
          "Hor bags banauna",
          "Repair/redesign service nu chhote test naal parkhna — eh pivot ho sakda hai",
          "Sab band",
          "Hor ads",
        ],
        answer: 1,
        why: "Customer baar-baar ik khaas cheez mang rahe ne — eh pivot di nishani hai. Chhota test karke dekho.",
      },
      {
        q: "Kehri haalat vich pehli part-time madad rakhna sab ton theek hai?",
        options: [
          "Jado pehla order aaya",
          "Jado 3 mahine ton demand samarthya ton vadh hai, har order profitable hai te packing di SOP likhi hai",
          "Jado dost kahe",
          "Business shuru karan ton pehlan",
        ],
        answer: 1,
        why: "Pakki demand, profitable unit te likheya process — tad madad paisa banaundi hai, khaandi nahi.",
      },
    ],
    sources: [
      { label: "Contrary Research: OYO business breakdown", url: "https://research.contrary.com/company/oyo" },
      { label: "The Better India: Ritesh Agarwal / OYO story", url: "https://thebetterindia.com/startup/ritesh-agarwal-oyo-rooms-startup-success-story-11173117" },
    ],
  },
  {
    id: "spot-scams",
    module: "systems",
    title: "Scams pehchano: MLM, task jobs, 'ameer banao' courses, nakli investment apps",
    minutes: 10,
    why: "Jo kamai sikhan nikalde ne, scammers ohna nu hi nishana banaunde ne — khaas kar naujawan, auratan te ghar baithe kam labhan walean nu. Ik scam saalan di bachat kha sakda hai.",
    sections: [
      {
        h: "Task-based 'part-time job' fraud",
        body: [
          "Tareeka: WhatsApp/Telegram te message — 'video like karo, hotel nu rating do, ₹50 per task'. Pehlan chhote paise sach-much dinde ne. Phir 'VIP task' layi tuhanu paise jama karne painde ne — vadi rakam jama hondi hi paisa 'freeze' ho janda hai.",
          "MHA (I4C) ne December 2023 vich dassya ki aise 100 ton vadh websites (videsh ton chalan wale) MeitY ne block kitiyan, te eh fraud khaas kar retired lokan, auratan te berozgar naujawan nu nishana banaunde ne.",
        ],
      },
      {
        h: "MLM / pyramid te 'ameer banao' courses",
        body: [
          "Pyramid scheme: kamai product vechan ton nahi, navein lok jodan ton. Consumer Protection (Direct Selling) Rules, 2021 (28 Dec 2021) pyramid te money circulation schemes nu promote karna ya ohna vich lok jodna mana karde ne.",
          "Nishaniyan: joining fee ya 'starter kit' laazmi; 'apne niche lok jodo'; mehengiyan gaddiyan/lifestyle de photo; 'job chhaddo, 6 mahine vich crorepati'. Course jo sirf 'course vechna' sikhaunda hai — asli kamai sirf upar wale di.",
        ],
      },
      {
        h: "Nakli trading/investment apps",
        body: [
          "SEBI ne baar-baar (2025 te Nov 2026 vich vi) chetaavni ditti hai: WhatsApp/Telegram de 'stock tips' groups, registered companiyan da roop dhaarke nakli apps. Niyam: sirf SEBI-registered intermediary (sebi.gov.in te check) di asli app varto; group vich dasse app/link te kade paisa na bhejo.",
          "'Pakka 3% roz' ya 'double paisa' koi asli investment nahi dinda. RBI da Sachet portal (sachet.rbi.org.in) te tusi check kar sakde ho ki koi entity registered hai, te gair-kanooni deposit schemes di shikayat kar sakde ho.",
        ],
      },
      {
        h: "Je dhokha ho jaye",
        body: [
          "Turant 1930 (National Cyber Crime Helpline) te call karo te cybercrime.gov.in te shikayat — jinni jaldi, paisa rokan di sambhavna onni vadh. Bank nu vi turant dasso.",
          "Sharam na karo. Screenshots, transaction ID, numbers sambhal ke rakho.",
        ],
      },
    ],
    example: {
      title: "MHA: 100+ task-fraud websites block (Dec 2023)",
      story:
        "6 December 2023 nu Ministry of Home Affairs (PIB release) ne dassya ki I4C di National Cybercrime Threat Analytics Unit ne 100 ton vadh websites di pehchaan kiti jo organized investment te task-based part-time job fraud kar rahiyan si, te MeitY ne IT Act tahat ehna nu block kita. Eh websites videsh ton chalaiyan jandiyan si, digital ads, chat apps te kiraye de (mule) bank accounts varatdiyan si, te paisa crypto, card networks te videshi ATM raahin bahar bhejeya janda si. Shikayatan 1930 helpline te cybercrime portal ton aayiyan si. Sikhia: 'ghar baithe asaan kamai' jithe pehlan tuhanu paise jama karne pain — oh kam nahi, jaal hai.",
    },
    numbers: [
      { label: "Cyber fraud helpline", value: "1930" },
      { label: "Shikayat portal", value: "cybercrime.gov.in" },
      { label: "Direct Selling Rules", value: "28 Dec 2021 — pyramid/money circulation mana" },
    ],
    mistakes: [
      "'Pehlan thode paise mile si' dekh ke vadda paisa jama karna.",
      "Kise 'mentor' de kehne te loan lai ke course/scheme vich paisa.",
      "OTP, UPI PIN ya screen-share kise naal share karna.",
      "Dhokhe ton baad sharam karke shikayat late karna.",
    ],
    doToday:
      "Phone vich 1930 'Cyber Helpline' naam naal save karo. Apne WhatsApp de 'job/earning' groups check karke shak wale group chhaddo. Ghar de ik member nu 'task scam' di nishaniyan samjhao. (20 minute)",
    check: [
      {
        q: "Telegram te 'hotel review karo, ₹150/task' — 3 task de ₹450 mil gaye. Hun 'VIP level layi ₹5,000 jama karo, ₹12,000 milange'. Ki karoge?",
        options: [
          "Jama kar dinde haan, pehlan paise mile si",
          "Ruk jaana — eh task-based fraud da pakka pattern hai; group chhaddo te 1930/cybercrime.gov.in te report",
          "₹1,000 naal test",
          "Doston nu vi jodna",
        ],
        answer: 1,
        why: "Pehlan chhota paisa dena bharosa banaun di chaal hai; jama kitta paisa 'freeze' hunda hai. MHA ne isi pattern di chetaavni ditti hai.",
      },
      {
        q: "Ik 'business opportunity' vich ₹15,000 da starter kit laazmi hai te kamai zyada navein lok jodan ton hai. Eh ki hai?",
        options: [
          "Changa franchise",
          "Pyramid/MLM di nishani — Direct Selling Rules 2021 pyramid schemes mana karde ne",
          "Sarkari scheme",
          "Normal job",
        ],
        answer: 1,
        why: "Jithe kamai product di asli vikri ton nahi, joining ton hove, oh pyramid hai.",
      },
      {
        q: "WhatsApp group vich 'SEBI registered expert' ik app da link dinda hai, 'pakka 5% hafta'. Pehla kadam?",
        options: [
          "Link ton app install",
          "sebi.gov.in te registration check, sirf asli registered broker di app; 'pakka return' wale nu chhaddo",
          "Thoda paisa laa ke dekho",
          "Group admin nu PAN bhejo",
        ],
        answer: 1,
        why: "SEBI di chetaavni mutabik nakli groups registered companiyan da roop dhaarde ne. Pakka return da vaada aap hi laal jhanda hai.",
      },
    ],
    sources: [
      { label: "PIB (MHA): 100+ websites blocked for task-based/investment frauds (6 Dec 2023)", url: "https://pib.gov.in/PressReleasePage.aspx?PRID=1982936" },
      { label: "PIB: Consumer Protection (Direct Selling) Rules, 2021 notified", url: "https://pib.gov.in/PressReleasePage.aspx?PRID=1785873" },
      { label: "Business Standard: SEBI warns on fake trading apps (2025)", url: "https://www.business-standard.com/finance/personal-finance/fake-mf-redemptions-fraudulent-trade-apps-sebi-s-big-warning-to-investors-125082500244_1.html" },
      { label: "RBI: Sachet portal press release", url: "https://www.rbi.org.in/SCRIPTs/BS_PressReleaseDisplay.aspx?prid=37689" },
    ],
  },
];
