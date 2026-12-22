// Growth content, Part A: modules 01-05 (discipline, maturity, decisions, communication, etiquette).
// Written by hand from the retrieved research basis. Every point says how well grounded it is:
// "evidence" = published research, "convention" = cultural/professional norm, "practice" = sensible craft.
// Folklore is never taught as true; it sits in `myths` with the reason. Roman Punjabi, no AI in the app.

import type { GrowthLesson } from "./types";

export const LESSONS_A: GrowthLesson[] = [
  // ───────────────────── Module 01 — Discipline te khud te kaaboo ─────────────────────
  {
    id: "discipline-willpower-nahi-system",
    module: "discipline",
    title: "Willpower nahi, system",
    minutes: 8,
    after: "Kamm chhutt jaan te apne character nu dosh dena chhadd ke, oh halaat (situation) badalna shuru kar dindi hai.",
    why: "Jadon kamm chhutt jaanda hai, asi sochde haan 'main kamzor haan'. Research dassdi hai ki asal farak banda nahi, kamre da intezaam hunda hai. Eh ik gall samajh gayi, taan rozana di ladaai adhi reh jaandi hai.",
    sections: [
      {
        h: "Do tareeke de self-control",
        body: [
          "Duckworth, Gendler te Gross (2016) ne self-control nu is hisaab naal vandia ki oh kado kamm karda hai. Ik tareeka hai in-the-moment: lalach saamne hai te tusi apne aap nu rokde ho. Dooja hai situational: lalach aun ton pehlan hi halaat aise bana dene ki oh saamne hi na aave.",
          "Ohna da nateeja saaf hai: situational tareeka zyada chalda hai, par asi ohnu ghat keemat dinde haan, kyunki ohde vich mehnat mehsoos hi nahi hundi. Jo kamm mushkil na lagge, asi ohnu bahadari nahi maande.",
          "Yaani: desk, phone di jagah, te ghanta badlo. Apne aap nu bhaashan dena sab ton kamzor hathiyaar hai.",
        ],
      },
      {
        h: "Jinna ghat lalach, onna zyada kamm",
        body: [
          "Milyavskaya te Inzlicht (2017) ne lokan nu din vich kai vaari puchhia ki hun ki ho reha hai. Jinna ne apne target poore kite, ohna vich khaas gall eh nahi si ki ohna ne zyada zor lagaaya — khaas gall eh si ki ohna nu lalach ghat vaari mila.",
          "Eh pattern tado vi kayam reha jado trait self-control nu hisaab vich pa ditta gaya. Matlab: kudrati tor te 'strong' lok vi asal vich lalach ton bachde ne, usnu haraunde nahi.",
          "Tuhade layi iska matlab: je reel edit karn vaale ghante vich Instagram khulda hai, taan masla self-control da nahi, phone di jagah da hai.",
        ],
      },
      {
        h: "Willpower 'tank' vaali kahani",
        body: [
          "Bahut saalan ton keha janda si ki willpower petrol vaang mukk jaandi hai (ego depletion). Eh gall hun bahut kamzor hai: 23 labs ne pehlan ton registered test kita te asar d = 0.04 nikla, CI [-0.07, 0.15], jadki pehle meta-estimate d = 0.62 si.",
          "Baad vich ik hor multi-site test vi saaf jawab nahi de saki. Is layi assi ehnu 'mashhoor par kamzor' keh ke chhadde haan — ehde te apna poora din nahi banauna.",
          "Faida eh hai: je willpower tank hai hi nahi, taan 'aaj meri willpower mukk gayi' wala bahana vi khatam. Rehnda sirf intezaam.",
        ],
      },
      {
        h: "Teen cheezan badalo: time, kamra, cheez",
        body: [
          "Har vaari jado kamm collapse honda hai, teen cheezan vichon koi ik zimmedaar hundi hai: galat time, galat kamra, ya kamre vich payi galat cheez (phone, TV da remote, bistra).",
          "Changi gall eh hai ki teeno badalna muft hai. Phone kitchen vich charge karo. Tripod raat de khaane ton pehlan laga ke rakho. Mez te sirf script da panna hove.",
          "Eh choti-choti cheezan boring lagdiyan ne. Research da ishara ohi hai: jo boring lagge, ohi chalda hai.",
        ],
      },
    ],
    points: [
      { text: "Lalach saamne aun ton pehlan halaat badalna, lalach naal ladan naalon behtar chalda hai.", ground: "evidence" },
      { text: "Target poore karan vaale lok zyada zor nahi lagaunde — ohnu lalach ghat milda hai.", ground: "evidence" },
      { text: "'Willpower ik mukk jaan vaala tank hai', eh dawa 23-lab replication vich fail ho gayi (d = 0.04).", ground: "evidence" },
      { text: "Har collapse nu teen hisseyan vich likho: time, kamra, cheez. Phir ik-ik kar ke badlo.", ground: "practice" },
      { text: "Naya planner kharidna halaat nahi badalda; phone di jagah badalna badalda hai.", ground: "practice" },
    ],
    example: {
      title: "9 vaje di reel jo 1 vaje mukkdi hai",
      story:
        "Oh raat 9 vaje reels banaun baithdi hai. Phone chukkdi hai 'reference' dekhan layi, te scroll karde-karde 1 vaj jaanda hai. Har hafte ohi gall, te har hafte ohi nateeja: 'main disciplined nahi haan.' Situational fix ik raat vich: phone 8:45 vaje kitchen vich charge te lagg jaanda hai; tripod te ring light roti ton pehlan mez te lagg jaande ne; 9 vaje kamre vich sirf script da panna hunda hai. Character bare ik lafz vi nahi badlia gaya, sirf kamra badlia gaya.",
    },
    myths: [
      "'Willpower muscle vaang hai, vartan naal mukk jaandi hai' — 23 labs de preregistered test vich asar lagbhag zero (d = 0.04) nikla.",
      "'Discipline character di gall hai' — data dassda hai ki asar halaat da hai, na ki insaan de andar di kisi takat da.",
    ],
    mistakes: [
      "Ik din chhutt jaan nu apne character da saboot samajh lena.",
      "Lalach nu kamre vich hi rakh ke sochna ki 'aaj main usnu roak lavangi'.",
      "Ik physical cheez badalan di thaan naya planner ya naya app kharidna.",
    ],
    practice: {
      title: "Teen jagah jithe kamm tuttda hai",
      minutes: 20,
      steps: [
        "Kaagaz te 3 maukey likho jithe tuhada kamm sach-much collapse honda hai. Har ik layi teen cheezan likho: kehra time, kehra kamra, kehri cheez saamne si.",
        "Har ik de agge ik situation change likho jo aaj raat ho sakdi hai, sirf ohna cheezan naal jo tuhade kol pehlan hi ne. Koi kharcha nahi.",
        "Jo likhia hai, ohnu hun jaa ke kar ke aao — teeno. 20 minute mukkan ton pehlan.",
        "Panne de hethan ik line likho: 'Main kujh nahi badlia apne bare, main kamra badlia.' Panna kamre vich chipka do.",
      ],
    },
    check: [
      {
        q: "Simran da kamm har raat phone di wajah naal rukkda hai. Research de hisaab naal sab ton pehlan kehri gall karni chahidi hai?",
        options: [
          "Har raat apne aap nu yaad karauna ki goal kinna zaroori hai",
          "Kamm mukkan baad apne aap nu inaam dena",
          "Phone kamre vichon kaddh ke kisi hor kamre vich charge karna",
          "Phone nu mez te rakh ke zor naal usnu na chhoohan di koshish karni",
        ],
        answer: 2,
        why: "Situational strategies — lalach nu saamne ton hataun vaaliyan — in-the-moment resistance naalon behtar chalde ne. Baaki teeno ohi puraani 'zor lagao' vaali raah ne.",
      },
      {
        q: "Koi tuhanu kehnda hai: 'Shaam tak willpower mukk jaandi hai, is layi main kujh nahi kar sakda.' Sab ton imaandaar jawab?",
        options: [
          "Eh dawa 23-lab preregistered replication vich fail ho gayi, so bahana kamzor hai",
          "Theek hai, willpower sach vich petrol vaang mukkdi hai",
          "Eh gall sirf bachheyan te laagu hundi hai",
          "Eh gall kade test hi nahi hoyi",
        ],
        answer: 0,
        why: "Ego-depletion da asar 23 labs de test vich d = 0.04 nikla. Gall test hoyi si (so 'kade test nahi hoyi' galat hai), te sirf bachheyan vaali koi gall nahi.",
      },
    ],
    sources: [
      { label: "Duckworth, Gendler & Gross (2016), Situational Strategies for Self-Control", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4736542/" },
      { label: "Milyavskaya & Inzlicht (2017), What's So Great About Self-Control?", url: "https://carleton.ca/goallab/wp-content/uploads/What%E2%80%99s-So-Great-About-Self-Control_-Examining-the-Importance-of-Effortful-Self-Control-and-Temptation-in-Predicting-Real-Life-Depletion-and-Goal-Attainment.pdf" },
      { label: "Hagger et al. (2016), Multilab Preregistered Replication of Ego-Depletion", url: "https://nature.berkeley.edu/garbelottoat/wp-content/uploads/hagger-chatzisarantis-2016.pdf" },
    ],
  },
  {
    id: "discipline-jadon-tadon-plan",
    module: "discipline",
    title: "Jadon-tadon plan: irade nu kamm vich badalna",
    minutes: 7,
    after: "Oh 'main karangi' nu 'jadon X hovega, tadon main Y karangi' vich badal sakdi hai, te ohnu likh ke rakhdi hai.",
    why: "Irada te kamm do vakh cheezan ne. Research da sab ton pakka tareeka irade nu kamm vich badlan da ikko hai: cue te action pehlan hi likh dena. Eh muft hai te 10 minute lainda hai.",
    sections: [
      {
        h: "Implementation intention ki hai",
        body: [
          "Shakal saadi hai: 'Je/jadon haalat X aave, tadon main kamm Y karangi.' Bas ehi. Na motivation, na vaada, na affirmation.",
          "Gollwitzer te Sheeran (2006) di meta-analysis ne 94 vakhre test te 8,000 ton vadh lokan da data jodia. Nateeja: aise plans naal goal poora hon te d = .65 da asar milia, te eh asar sirf goal rakhan ton upper si, matlab vaadha ohton vadhoo.",
          "Ohi kamm de do hisse vi alag-alag napay gaye: shuru hi na kar sakan vaali problem te d = .61, te vichkaar patri ton lahan vaali problem te d = .77.",
        ],
      },
      {
        h: "Cue di chonn hi asal kamm hai",
        body: [
          "Plan da zor cue te hai, action te nahi. Cue aisi cheez honi chahidi hai jo rozana apne aap hundi hai te jisnu tusi miss nahi kar sakde: phone charge te launa, chaa da pehla cup, bachhe da school bag rakhna, raat di roti baad bartan.",
          "Je cue 'jado mera mann kare' hai, taan oh plan hai hi nahi. Mann ik cue nahi, mann mausam hai.",
          "Action vi chhota te saaf hove — 10 minute ton ghat, te aisa ki tuhanu pata hove ki oh mukk kado gaya. '3 captions likhne' saaf hai; 'marketing te kamm karna' saaf nahi.",
        ],
      },
      {
        h: "Habit kinne din vich banndi hai",
        body: [
          "Lally te saathiyan (2010) ne 96 lokan nu 84 din track kita. Automaticity tak pahunchan da median time lagbhag 66 din si, te range 18 ton 254 din tak si. Yaani 'kinne din' da ikko jawab hai hi nahi.",
          "Sab ton kamm di gall: ik din miss karan naal process nahi tutti. Eh ohna ne seedha napia.",
          "'21 din vich habit' vaala number habit research vichon nahi aaya. UCL ne ohnu ik plastic-surgery de doctor di purani anecdote tak trace kita hai. App vich assi ohnu sach nahi kehnde.",
        ],
      },
      {
        h: "Card, deewar, te awaaz",
        body: [
          "Plan dimaag vich rakhan naalon likh ke us jagah chipkauna behtar chalda hai jithe cue hunda hai, kyunki cue hi plan nu chalaunda hai. Eh research da naukarshahi hissa nahi, eh saada craft hai.",
          "Uchi padhna vi madad karda hai, khaas kar ohna layi jo likh ke bhull jande ne. Ehda koi study saade kol nahi, par nuksaan vi koi nahi.",
          "Panj ton vadh plans ikatthe na banao. Panj chaldeyan, taan hor vadhao.",
        ],
      },
    ],
    points: [
      { text: "'Jadon X, tadon Y' plans goal poora karan te d = .65 da asar dinde ne, goal rakhan ton upper.", ground: "evidence" },
      { text: "Shuru na kar paan te asar d = .61, te vichkaar chhadd dena rokan te d = .77.", ground: "evidence" },
      { text: "Habit automaticity da median ~66 din hai, range 18-254, te ik din miss karan naal process nahi tuttda.", ground: "evidence" },
      { text: "Cue aisi cheez chuno jo rozana apne aap hundi hai; 'jado mann kare' cue nahi hai.", ground: "practice" },
      { text: "Card nu us jagah chipkao jithe cue hunda hai, te plan uchi do vaari padho.", ground: "practice" },
    ],
    example: {
      title: "'Main zyada post karangi' ton 'Sunday raat' tak",
      story:
        "Pehlan oh likhdi si: 'Main zyada post karangi.' Eh irada hai, plan nahi, na cue, na action. Nava plan: 'Jadon main Sunday raat nu phone charge te laggan, tadon main agle hafte de 3 captions likh ke rakhangi.' Cue oh kamm hai jo oh pehlan hi har raat kardi hai — phone charge te launa. Action 10 minute da hai te saaf hai: teen captions. Card charger de kolo deewar te chipkia hoya hai. Agle hafte oh ik Sunday miss kar gayi. Data mutabik ik miss naal kujh nahi tuttda, so card ohi reha te oh agle Sunday fer shuru ho gayi.",
    },
    myths: [
      "'21 din vich habit bann jaandi hai', eh habit research vichon nahi aaya; UCL ehnu ik plastic-surgery anecdote tak trace karda hai. Asli data: median ~66 din, range 18-254.",
      "'Ik din miss kar ditta taan sab shuru ton karna painda hai' — Lally de data vich ik miss naal process nahi tutti.",
    ],
    mistakes: [
      "Goal likhna par cue na likhna — 'zyada post karangi' koi plan nahi.",
      "Aisa cue chunna jo pakka nahi hunda (jive 'jado time milia').",
      "Ik din chhutt jaan te poora plan chhadd dena, jadki data kehnda hai ik miss maayne nahi rakhda.",
    ],
    practice: {
      title: "Panj jadon-tadon card",
      minutes: 20,
      steps: [
        "Panj chhote card ya kaagaz de tukde kattho.",
        "Har card te ik rozana da pakka cue likho — aisa kamm jo tusi bina sochey karde ho (chaa, phone charge, bartan, bag, taala).",
        "Us cue de hethan ik kamm likho jo 10 minute ton ghat da hove te jisda mukkna saaf pata lagge. Vaad-vivaad vaale lafz na vartho.",
        "Har card nu us jagah chipkao jithe oh cue hunda hai — charger kolo, chulhe kolo, darwaze kolo.",
        "Har card nu uchi do vaari padho. Phir panna band. Aaj hor kujh nahi karna.",
      ],
    },
    check: [
      {
        q: "In vichon kehri ik asal implementation intention hai?",
        options: [
          "'Main is mahine fitness te dhyaan devangi.'",
          "'Jadon main raat nu bartan rakh ke kitchen di light bandh karangi, tadon main 10 minute agle din di list banavangi.'",
          "'Main pakka zyada mehnat karangi.'",
          "'Mera goal hai ki main har hafte 5 posts paavan.'",
        ],
        answer: 1,
        why: "Sirf is vich pakka cue (light bandh karna) te pakka chhota action (10 minute di list) dono ne. Baaki teeno goal ne, plan nahi.",
      },
      {
        q: "Hafte de teeje din oh ik din miss kar jaandi hai. Data de hisaab naal sahi kadam?",
        options: [
          "Poora plan khatam samajh ke naya banao",
          "21 din dubara ginne shuru karo",
          "Plan nu hor vadda kar do takeh nuksaan pura hove",
          "Ohi card, ohi cue — agle din ton fer ohi kamm",
        ],
        answer: 3,
        why: "Lally de data vich ik din miss karan naal automaticity da process nahi tuttia. Na dubara ginti di lod hai, na plan vadda karan di.",
      },
    ],
    sources: [
      { label: "Gollwitzer & Sheeran (2006), Implementation Intentions and Goal Achievement (NCI construct page)", url: "https://cancercontrol.cancer.gov/brp/research/constructs/implementation-intentions" },
      { label: "Lally et al. (2010), How Are Habits Formed", url: "https://core.ac.uk/download/70653523.pdf" },
      { label: "UCL Behaviour Change: busting the 21-days habit myth", url: "https://blogs.ucl.ac.uk/bsh/2012/06/29/busting-the-21-days-habit-formation-myth/" },
    ],
  },
  {
    id: "discipline-rozana-chhota-kaam",
    module: "discipline",
    title: "Rozana da chhota kaam: hafte da minimum",
    minutes: 7,
    after: "Oh apne business layi ik hafte da minimum bana ke ohnu 12 hafte tak tick kardi hai — bina apne aap nu saza ditte.",
    why: "Vaddi tabdeeli ik din vich nahi aundi, te motivation te nahi aundi. Research dassdi hai ki asal badlaav chhote hafte-vaar kamman nu poora karan naal aaunda hai, te sirf 'badalna chaahna' naal kujh nahi hunda.",
    sections: [
      {
        h: "Chaahna kaafi nahi, poora karna zaroori hai",
        body: [
          "Hudson te saathiyan (2019) ne lokan nu hafte-vaar chhote behavioural challenges ditte. Jinna ne challenge manzoor kar ke poora kite, ohna vich trait growth dikhi.",
          "Jinna ne sirf badalna 'chaahia' — challenge nahi poore kite, ohna vich koi khaas badlaav nahi aaya. Te sab ton zaroori gall: challenge lai ke poora na karna ulta nuksaan vaang dikhia.",
          "Is layi hafte da minimum chhota rakhna koi narmi nahi hai, oh research di shart hai. Vadda minimum jo fail ho jaave, oh koi minimum na hon naalon bhadda hai.",
        ],
      },
      {
        h: "Badlaav di asli raftaar",
        body: [
          "Roberts te saathiyan (2017) ne 207 studies nu ikattha kita. Interventions naal napia gaya personality change lagbhag d = .37 si, te oh lagbhag 24 hafte vich.",
          "Yaani: badlaav asli hai, par hauli hai. Na 7 din vaali kahani, na 'main hun bilkul naya insaan' vaali.",
          "24 hafte da matlab hai ki tuhada card 12 hafte baad adha hi hoya hunda hai. Ehnu failure na samjho, ehi dose size hai jo research napdi hai.",
        ],
      },
      {
        h: "Jazbaat nahi, kamm tick karo",
        body: [
          "Minimum te chaar ton vadh cheezan na paao, te har cheez 30 minute ton ghat di hove. Misaal: 2 posts, 1 client follow-up message, 1 ghanta hisaab-kitaab.",
          "Card de piche 12 khaali dabbe banao — 12 hafte. Hafte de ant vich sirf tick lagao. Kee mehsoos hoya, eh es card te nahi likhna.",
          "Kyun? Kyunki jazbaat likhan naal nazar kamm ton hatt ke mood te chali jaandi hai, te mood koi target nahi. Eh saada craft hai, ehda koi study saade kol nahi.",
        ],
      },
      {
        h: "Is nu pichhle do sabak naal jodo",
        body: [
          "Minimum nu chalaun layi jadon-tadon plan vartho: har cheez da ik pakka cue hove.",
          "Te jithe oh collapse hundi hai, othe situation badlo — naa ki apne aap nu samjhao.",
          "Teeno milke ik system bannde ne: minimum (ki karna), cue (kado karna), halaat (kithe karna). Motivation is list vich kithe vi nahi hai.",
        ],
      },
    ],
    points: [
      { text: "Hafte-vaar behavioural challenges poore karna trait growth naal judia; sirf badalna chaahna nahi judia.", ground: "evidence" },
      { text: "Challenge lai ke poora na karna, Hudson de data vich challenge na lain naalon vi bura dikhia.", ground: "evidence" },
      { text: "207 studies vich 24 hafteyan de intervention naal napia personality change ~d = .37 si — asli par hauli.", ground: "evidence" },
      { text: "Minimum vich chaar ton vadh cheezan na paao, har ik 30 minute ton ghat di.", ground: "practice" },
      { text: "Card te sirf tick lagao, jazbaat na likho — nazar kamm te rehndi hai.", ground: "practice" },
      { text: "Minimum nu cue (jadon-tadon) te halaat badlan naal jodo, motivation naal nahi.", ground: "practice" },
    ],
    example: {
      title: "Ik card, chaar line, baara dabbe",
      story:
        "Ohda pehla minimum si: rozana ik reel, rozana stories, hafte vich 2 blog, 10 nave clients nu message. Hafta do vich hi sab khatam. Hudson de data mutabik eh sirf fail nahi, nuksaan si, kyunki adhoora challenge ulta kamm karda hai. Nava card: hafte vich 2 posts, 1 client follow-up, 1 ghanta accounts. Bas. Piche 12 khaali dabbe. Hafte 5 te oh pehli vaari ik dabba khaali chhaddh gayi, par agle hafte fer tick laga ditta. 24 hafte baad oh ohi aurat hai, par ohda kamm apne aap chalan lagga, te research mutabik ehi oh dose hai jo badlaav paida karda hai.",
    },
    myths: [
      "'Badalna chaahna hi pehla kadam hai' — Hudson de data vich sirf chaahan naal koi trait change nahi aaya; poora karna hi gintia gaya.",
      "'Kujh hafteyan vich personality badal jaandi hai' — 207 studies da jorh ~d = .37 dassda hai, te oh vi ~24 hafteyan vich.",
    ],
    mistakes: [
      "Minimum enna vadda rakhna ki oh hafte do vich hi fail ho jaave.",
      "Kamm di thaan jazbaat track karna — mood koi target nahi.",
      "Challenge lai ke adhoora chhadd dena; data vich eh na lain naalon vi bura hai.",
    ],
    practice: {
      title: "Hafte da minimum card",
      minutes: 20,
      steps: [
        "Ik majboot card ya kaagaz lao. Uppar likho: 'Hafte da minimum'.",
        "Char ton vadh cheezan nahi. Har cheez 30 minute ton ghat di hove te saaf hove — ginti vaali, mood vaali nahi.",
        "Har cheez de agge chhote akhran vich ohda cue likho (jive 'Sunday raat, phone charge').",
        "Card palat ke 12 khaali dabbe banao — 12 hafte. Aaj koi tick nahi lagauna.",
        "Card nu us jagah rakho jithe nazar rozana paindi hai. Hun 5 minute baith ke sochho: kee eh minimum hafta 6 te vi ho sakega? Je shak hai, ik cheez kattho.",
      ],
    },
    check: [
      {
        q: "Hudson et al. de hisaab naal, do vichon kehra banda khatre vich hai?",
        options: [
          "Jisne koi challenge rakhia hi nahi",
          "Jisne har hafte chhota challenge rakhia te poora kita",
          "Jisne vadda challenge rakhia te adhoora chhadd ditta",
          "Jisne challenge kisi nu dassia nahi",
        ],
        answer: 2,
        why: "Ohna de data vich challenge lai ke poora na karna ulta asar vaang dikhia — challenge na lain naalon vi bura. Dassna ya na dassna ohna ne napia hi nahi.",
      },
      {
        q: "12 hafte baad oh keh rahi hai 'main taan utni nahi badli'. Research de hisaab naal sahi padh?",
        options: [
          "24 hafteyan de interventions da napia asar ~d = .37 hai — badlaav asli par hauli hai, so 12 hafte adha raah ne",
          "Matlab system galat hai, badalna chahida",
          "Matlab personality badal hi nahi sakdi",
          "Matlab ohnu hor vadda minimum chahida",
        ],
        answer: 0,
        why: "Roberts et al. (207 studies) vich asar d ≈ .37 si, ~24 hafteyan te. Chhota te hauli hona ummeed de andar hai, failure nahi.",
      },
    ],
    sources: [
      { label: "Hudson, Briley, Chopik & Derringer (2019), You Have to Follow Through", url: "https://typeset.io/pdf/you-have-to-follow-through-attaining-behavioral-change-goals-3oykpf2x4a.pdf" },
      { label: "Roberts et al. (2017), Systematic Review of Personality Trait Change Through Intervention", url: "https://pubmed.ncbi.nlm.nih.gov/28054797/" },
      { label: "Gollwitzer & Sheeran (2006), Implementation Intentions (NCI construct page)", url: "https://cancercontrol.cancer.gov/brp/research/constructs/implementation-intentions" },
    ],
  },

  // ───────────────── Module 02 — Samajhdari te emotional intelligence ─────────────────
  {
    id: "maturity-eq-asal-vich-ki-hai",
    module: "maturity",
    title: "EQ asal vich ki hai",
    minutes: 8,
    after: "Oh asli emotional ability te self-help vaale 'EQ' vich farak kar sakdi hai, te online EQ score nu faisla nahi maandi.",
    why: "'EQ' naam te bahut kujh vechia janda hai. Asal vich ik hissa aisa hai jo ability vaang napia ja sakda hai te sikhia ja sakda hai. Us hisse te mehnat karni faida dindi hai, baaki te nahi.",
    sections: [
      {
        h: "Do vakhri cheezan, ikko naam",
        body: [
          "Mayer, Salovey te Caruso (2008) ne saaf keha: ik paase hai ability EI — jazbaat nu pehchanna, vartna, samajhna te sambhalna. Eh chaar cheezan ne te eh kaabliyat vaang napiyan ja sakdiyan ne.",
          "Dooje paase hai oh 'EI' jo khushi, umeed, confidence te hor changiyan khasiyatan da mishran hai. Ohna de hisaab naal sirf pehli vaali shakal hi aisa kujh dassdi hai jo personality te buddhi ton upper kamm da hove.",
          "Is layi jado koi 'EQ badhao' kehnda hai, pehla sawaal eh hai: kehra EQ?",
        ],
      },
      {
        h: "Self-report EQ scores da masla",
        body: [
          "Khud-bharan vaale (mixed) EI test kamm te performance naal judde zaroor ne, par bahut hissa is layi ki oh personality te buddhi naal overlap karde ne.",
          "Jado performance supervisor ton napia jaave, taan andaaza bahut ghat ho janda hai: ρ ≈ .29, jadki self-report performance naal ρ ≈ .47. Yaani adha asar 'main apne bare changa sochdi haan' vichon aa reha si.",
          "Nateeja: online quiz da score tuhade bare koi faisla nahi hai. Oh ik questionnaire hai, report card nahi.",
        ],
      },
      {
        h: "Chaar abilities, ik-ik kar ke",
        body: [
          "Pehchanna (perceive): tone, delay, lafzan di chonn, sirf dekhna, nateeja nahi kaddhna. Vartna (use): us jaankari naal apna kamm sambhalna, jive mushkil call layi sahi waqt chunna.",
          "Samajhna (understand): kehra pattern aam tor te kis cheez da ishara hunda hai, jive chup ho jana aksar paise ya bharose di gall hundi hai, gusse di nahi. Sambhalna (manage): apna te agle da reaction behtar paase le jana.",
          "Eh chaar hi sikhan vaaliyan ne. Ehna te mehnat karo, score te nahi.",
        ],
      },
      {
        h: "Par andaza lagaake us te kamm na karo",
        body: [
          "Chauthi ability tak pahunchan ton pehlan ik khatra hai: asi agle de mann da andaza laga ke usnu sach maan lainde haan. Agle sabak vich assi dekhange ki 25 experiments is bare ki kehnde ne — chhota jawab: puchhna hi ikko bharosemand tareeka hai.",
          "Is layi 'perceive → understand' ton baad ik sawaal aunda hai, nateeja nahi. Eh is poore module di reedh di haddi hai.",
        ],
      },
    ],
    points: [
      { text: "Ability EI (pehchanna, vartna, samajhna, sambhalna) hi oh shakal hai jisde kol personality te buddhi ton upper asar da saboot hai.", ground: "evidence" },
      { text: "Self-report 'mixed' EI da asar bahut ghat ho janda hai jado performance supervisor napde ne (ρ ≈ .29 vs ρ ≈ .47 self-report).", ground: "evidence" },
      { text: "Online EQ quiz da score ik questionnaire hai, tuhade bare faisla nahi.", ground: "evidence" },
      { text: "Chaar abilities te alag-alag mehnat karo: ik hafta sirf 'pehchanna', phir 'samajhna'.", ground: "practice" },
      { text: "Perceive te understand ton baad sawaal aunda hai, nateeja nahi.", ground: "practice" },
    ],
    example: {
      title: "'Theek hai, dekh lainde haan'",
      story:
        "Client kehnda hai 'theek hai ji, dekh lainde haan' te fer jawab dena band kar dinda hai. Ohda pehla reaction: 'mere vich EQ di kami hai, main gall vigaad ditti.' Ability-EI vaala padh vakhra hai. Perceive: tone flat si, jawab vich do din di deri. Understand: eh pattern aam tor te do cheezan vichon ik hunda hai — price ya bharosa. Gussa aksar hor shakal vich aunda hai. Manage: ik neutral message jo do vichon ik chunan nu kehnda hai — 'Sharma ji, package de rate te sawaal hai ja timeline te? Jo vi hai, main saaf kar dinda haan.' Koi self-diagnosis nahi, ik sawaal.",
    },
    myths: [
      "'EQ ik number hai jo online test dass dinda hai' — self-report EI de andaaze supervisor-rated performance naal bahut hetan aa jande ne (ρ ≈ .29).",
      "'Changa te mitha banna hi EQ hai' — Mayer et al. ehnu 'eclectic traits' kehnde ne, ability EI nahi.",
    ],
    mistakes: [
      "Online EQ quiz de score nu apne bare sach maan lena.",
      "'Changa banna' te 'emotional intelligence' nu ikko samajh lena.",
      "Agle de jazbaat da andaza laga ke, bina puchhe, us andaze te kamm kar dena.",
    ],
    practice: {
      title: "Teen gallan, chaar line",
      minutes: 20,
      steps: [
        "Pichhle hafte de 3 asli message ya gall-baat chuno jithe kujh ajeeb laggia si. Phone vichon padh lao, par jawab abhi koi nahi dena.",
        "Har ik layi chaar line likho, sirf chaar: (1) main ki noticed kita (tone, deri, lafz), (2) mainu lagda hai ohda matlab ki si, (3) hor ki matlab ho sakda si, (4) kehra ik sawaal is nu saaf kar deve.",
        "Teeno de 'hor ki matlab ho sakda si' vaale jawab uchi padho. Je kisi vich tusi sirf ikko matlab likh sakhe, othe tara lagao — othe tuhadi perceive ability atak rahi hai.",
        "Panna sambhal ke rakho. Aaj koi message nahi bhejna, eh kal da kamm hai.",
      ],
    },
    check: [
      {
        q: "Kehri shakal de EI kol personality te buddhi ton upper outcomes dassan da saboot hai?",
        options: [
          "Ability EI — jazbaat pehchanna, vartna, samajhna, sambhalna",
          "Self-report mixed EI",
          "Online EQ quiz",
          "Dono barabar",
        ],
        answer: 0,
        why: "Mayer, Salovey & Caruso (2008) da pura nukta ehi si: sirf ability vaali shakal incremental validity dikhaundi hai.",
      },
      {
        q: "Self-report EI da asar supervisor-rated performance te ghat kyun ho janda hai?",
        options: [
          "Kyunki supervisors galat napde ne",
          "Kyunki test chhote hunde ne",
          "Kyunki self-report da bahut hissa personality te apne bare changi raay naal overlap karda hai",
          "Kyunki EI da koi asar hunda hi nahi",
        ],
        answer: 2,
        why: "ρ ≈ .47 (self-rated) ton gir ke ρ ≈ .29 (supervisor-rated) hona ehi dassda hai ki asar da ik hissa apne bare di raay si, na ki kamm.",
      },
    ],
    sources: [
      { label: "Mayer, Salovey & Caruso (2008), Emotional Intelligence: New Ability or Eclectic Traits?", url: "https://cdn2.psychologytoday.com/assets/attachments/1575/rp2008-mayersaloveycarusob.pdf" },
      { label: "Why does self-reported EI predict job performance? (meta-analytic estimates)", url: "https://experts.illinois.edu/en/publications/why-does-self-reported-emotional-intelligence-predict-job-perform/" },
      { label: "Eyal, Steffel & Epley (2018), Perspective Mistaking", url: "https://static1.squarespace.com/static/55917f64e4b0cd3b4705b68c/t/5cbe54fb71c10bbdc16e0dbc/1555977471661/eyal.steffel.epley.2018.pdf" },
    ],
  },
  {
    id: "maturity-dimaag-na-padho-puchho",
    module: "maturity",
    title: "Dooje da dimaag na padho — puchho",
    minutes: 8,
    after: "Oh 'ohna ne mere bare ki sochia' vaala andaza chhadd ke, sawaal puchhan vaala tareeka vartdi hai.",
    why: "Shy lokan da sab ton vadda bojh ehi hunda hai: 'mainu pata hai ohna nu main boring laggi.' Research dassdi hai ki eh andaza galat paase jhukda hai, te us nu theek karan da ikko tareeka hai, puchhna.",
    sections: [
      {
        h: "Agle di jagah apne aap nu rakhna kamm nahi karda",
        body: [
          "Eyal, Steffel te Epley (2018) ne 25 experiments kite. Lokan nu kiha gaya ki agle de nazariye ton sochho — perspective taking. Accuracy vadhi nahi. Kai thaan oh ghat ho gayi.",
          "Te sab ton khatarnaak hissa: confidence vadh gaya. Yaani banda zyada pakka ho gaya ki ohnu pata hai, jadki ohnu pehlan naalon ghat pata si.",
          "Jo chalia, oh si perspective getting — seedha puchh lena. Eh ohna de data vich accuracy vadhaunda si. Chhota jawab: dimaag padhan di thaan, muh khol ke puchho.",
        ],
      },
      {
        h: "Liking gap: tusi aapne aap nu ghat gintde ho",
        body: [
          "Boothby, Cooney, Sandstrom te Clark (2018) ne isnu liking gap kiha. Gall-baat ton baad lok pakke tor te eh ghat gintde ne ki agle nu oh kinne pasand aaye te us nu gall kinni changi laggi.",
          "Eh gap 2 minute di gall-baat ton lai ke 45 minute diyan gallan tak dikhia, te hostel de naveyan rishteyan vich kai mahine tak kayam reha.",
          "Te khaas gall tuhade layi: jinna banda zyada shy hunda hai, gap onna hi vadda hunda hai. Matlab tuhada andaza sirf galat nahi, oh pakke tor te ikko paase galat hai.",
        ],
      },
      {
        h: "Spotlight effect",
        body: [
          "Gilovich, Medvec te Savitsky (2000): lok eh zyada gintde ne ki ohna diyan harkatan te shakal kinni notice kitti gayi.",
          "Mehfil vich jo tuhanu apni awaaz da kambna ya galat lafz vadda laggia, oh baakiyan layi lagbhag ik gair-hazir cheez si.",
          "Eh teeno milke ik gall kehnde ne: tuhada androoni camera tuhade te zoom kitta hoya hai. Baaki de camere nahi.",
        ],
      },
      {
        h: "E te G: evidence ya guess",
        body: [
          "Jadon dimaag kehnda hai 'ohna nu main pasand nahi aayi', us vaak de agge do akhar likho: E je ohna ne sach vich kuch kiha ya likhia hai, te G je eh andaza hai.",
          "Har G de saamne oh ik sawaal likho jo us gall nu settle kar deve. Sawaal chhota te kamm da hove — 'Pricing saaf si ja tod ke dassan?', na ki 'kee main tuhanu pasand aayi?'",
          "Eh mehnat aasaan lagdi hai par asal vich sab ton bhaari hai, kyunki zyadatar list G hi nikaldi hai.",
        ],
      },
    ],
    points: [
      { text: "25 experiments vich 'agle de nazariye ton sochna' accuracy nahi vadhaunda; kai thaan ghataunda hai te confidence vadhaunda hai.", ground: "evidence" },
      { text: "Seedha puchhna (perspective getting) ohi tareeka hai jo accuracy vadhaunda dikhia.", ground: "evidence" },
      { text: "Liking gap: lok eh ghat gintde ne ki agle nu oh kinne pasand aaye, te shy lokan vich gap sab ton vadda hai.", ground: "evidence" },
      { text: "Spotlight effect: apni harkatan te shakal da notice hona asi zyada gintde haan.", ground: "evidence" },
      { text: "Har soch de agge E (evidence) ja G (guess) likho, te har G layi ik saaf sawaal taiyaar karo.", ground: "practice" },
      { text: "Sawaal kamm bare hove, apni keemat bare nahi — 'pricing saaf si?' na ki 'main pasand aayi?'", ground: "practice" },
    ],
    example: {
      title: "Call ton baad da faisla",
      story:
        "Client call mukkan te oh phone rakh ke faisla sunaa dindi hai: 'ohnu main boring laggi.' Research de hisaab naal eh faisla do taran naal kharab hai. Pehla: liking gap kehnda hai ki oh is paase pakke tor te galat jhukdi hai, te shy hon karke hor vi zyada. Dooja: client di jagah baith ke sochan naal gall sudhregi nahi — 25 experiments vich oh accuracy nahi vadhaunda, sirf yakeen vadhaunda hai. Jo bachda hai oh ik message hai: 'Sharma ji, pricing di gall saaf si ja main tod ke dassan?' Eh perspective lena nahi, perspective maangna hai. Jawab jo vi aaye, oh andaze naalon behtar hoyega.",
    },
    myths: [
      "'Agle di jagah apne aap nu rakh ke sochho, samajh aa jaayegi' — 25 experiments vich accuracy nahi vadhi, par confidence vadh gaya.",
      "'Jadon koi chup reha, matlab ohnu main changi nahi laggi' — liking gap dassda hai ki andaza ikko paase galat hunda hai, te shy lokan vich sab ton vadh.",
    ],
    mistakes: [
      "Agle de mann da andaza laga ke us te kamm kar dena.",
      "Chup jaa thakke hoye agle nu 'naraaz' ja 'bored' padh lena.",
      "Agle di jagah baith ke sochan ton baad apne andaze te hor zyada pakka ho jana, ohi galti jo research vich dikhi.",
    ],
    practice: {
      title: "E ja G",
      minutes: 20,
      steps: [
        "Panj line likho, har ik vich ik khaas banda te oh gall jo tuhanu lagda hai ki oh tuhade bare hun sochda hai. Naam saaf likho, 'lok' nahi.",
        "Har line de agge E likho je us bande ne oh gall sach vich kahi ja likhi hai, te G je oh tuhada andaza hai. Imaandari naal.",
        "Har G layi ik sawaal likho jo us gall nu settle kar deve. Sawaal kamm bare hove, apni keemat bare nahi. 10-12 lafz ton vadh nahi.",
        "Panj sawaal uchi padho. Jehre sawaal sun ke tuhanu sharam aundi hai, ohna de agge tara lagao, oh asal vich keemat vaale sawaal ne, kamm vaale nahi; ohna nu dubara likho.",
        "Panna rakh do. Aaj kisi nu kujh nahi bhejna. Bhejna kal da kamm hai, te sirf ik.",
      ],
    },
    check: [
      {
        q: "Oh pakka karna chahundi hai ki client naraaz hai ja nahi. Research de hisaab naal kehra tareeka asal vich kamm karda hai?",
        options: [
          "Ohda nazaria apne dimaag vich banake dekhna",
          "Ohdiyan puraniyan messages dubara padhna",
          "Ohnu ik saaf sawaal puchh lena",
          "Kisi dost nu puchhna ki oh ki sochda hovega",
        ],
        answer: 2,
        why: "Eyal et al. vich perspective taking (agle di jagah sochna) accuracy nahi vadhaunda si; perspective getting — puchhna — vadhaunda si.",
      },
      {
        q: "Liking gap kinna vich sab ton vadda hunda hai?",
        options: [
          "Buzurgan vich",
          "Shy lokan vich",
          "Extraverts vich",
          "Sirf anjaan lokan naal",
        ],
        answer: 1,
        why: "Boothby et al. de data vich jinna banda zyada shy si, gap onna hi vadda si, te gap chhoti te lambi dono gallan-baatan vich dikhia, sirf anjaanan naal nahi.",
      },
    ],
    sources: [
      { label: "Eyal, Steffel & Epley (2018), Perspective Mistaking", url: "https://static1.squarespace.com/static/55917f64e4b0cd3b4705b68c/t/5cbe54fb71c10bbdc16e0dbc/1555977471661/eyal.steffel.epley.2018.pdf" },
      { label: "Boothby, Cooney, Sandstrom & Clark (2018), The Liking Gap in Conversations", url: "https://faculty.wharton.upenn.edu/wp-content/uploads/2020/05/The-Liking-Gap-in-Conversations.pdf" },
      { label: "Gilovich, Medvec & Savitsky (2000), The Spotlight Effect in Social Judgment", url: "https://pubmed.ncbi.nlm.nih.gov/10707330/" },
    ],
  },
  {
    id: "maturity-sochan-da-ulta-paasa",
    module: "maturity",
    title: "Sochan da ulta paasa",
    minutes: 7,
    after: "Oh apne pehle reaction nu, us te kamm karan ton pehlan, ik likhat check vichon langhaa sakdi hai.",
    why: "Pehla reaction tez hunda hai te aksar ikko paase jhukia hunda hai. 'Main nirpakh rahangi' kehna kamm nahi karda. Jo kamm karda hai oh hai: ulta paasa likhna.",
    sections: [
      {
        h: "'Nirpakh raho' kyun fail hunda hai",
        body: [
          "Lord, Lepper te Preston (1984) ne do hidayatan nu aamne-saamne rakhia. Ik: 'jinna ho sake nirpakh te insaaf vaale raho.' Dooji: 'ulte paase bare socho — je gall ulti hundi taan ki?'",
          "Pehli hidayat naal bias vich khaas farak nahi paya. Dooji naal paya — biased assimilation te biased hypothesis-testing dono ghat hoye.",
          "Kyun? Kyunki 'nirpakh raho' koi kamm nahi dassda. 'Ulta paasa likho' ik kamm hai jisda nateeja kaagaz te dikhda hai.",
        ],
      },
      {
        h: "Pehli jaankari poori file rang dindi hai",
        body: [
          "Asch (1946): kisi insaan bare jo jaankari pehlan aundi hai, oh poori impression nu zyada aakaar dindi hai, te us ton baad aayi jaankari nu vi apne rang vich padhaundi hai.",
          "Matlab: pehli mulaqat vich oh 20 minute late aaya, taan us ton baad di har gall 'late aan vaale bande' di gall ban jaandi hai.",
          "Isi layi pehle reaction nu ik saaf counter-check chahida hai. Time apne aap ehnu theek nahi karda; time sirf hor saboot ohi rang vich jodda hai.",
        ],
      },
      {
        h: "Halo: ik gall baaki sab te phail jaandi hai",
        body: [
          "Nisbett te Wilson (1977): ik numaaya khasiyat (narm bolna, changi shakal, thandi tone) ohna cheezan de faisle nu vi badal dindi hai jinnu asi alag-alag napan da daava karde haan.",
          "Te sab ton ajeeb hissa: lokan nu ehda pata hi nahi lagda. Puchhan te oh koi hor wajah dass dinde ne.",
          "Is layi 'mainu pata hai main kyun aisa sochia' te bharosa na karo. Apne hi dimaag di report sach nahi hundi.",
        ],
      },
      {
        h: "Panj te panj",
        body: [
          "Tareeka saada hai: panj line us gall de haq vich likho jo tusi maan chuke ho. Phir zabardasti panj line ohnu likho jo sach hundiyan je ulta paasa theek hunda.",
          "Dooji list likhan vich takleef hundi hai. Ohi takleef nishani hai ki kamm ho reha hai.",
          "Ant vich ik hor line: 'Je sirf dooji list hundi, taan main ki faisla kardi?' Aksar faisla 'kaddh do' ton 'ik saaf boundary' te aa janda hai.",
        ],
      },
    ],
    points: [
      { text: "'Ulte paase bare socho' ne bias 'nirpakh raho' naalon zyada ghataaya (Lord, Lepper & Preston 1984).", ground: "evidence" },
      { text: "Pehlan aayi jaankari impression nu zyada aakaar dindi hai te baad di jaankari nu vi ohi rang dindi hai (Asch 1946).", ground: "evidence" },
      { text: "Halo: ik numaaya khasiyat gair-mutaliq faisleyan nu vi badal dindi hai, te banda is amal ton bekhabar rehnda hai.", ground: "evidence" },
      { text: "Apni introspection te bharosa na karo: 'main kyun aisa sochia' da jawab aksar banaya hoya hunda hai.", ground: "evidence" },
      { text: "Panj line haq vich, panj line ulte paase, te faisla dooji list ton likho.", ground: "practice" },
    ],
    example: {
      title: "Supplier 20 minute late",
      story:
        "Supplier call te 20 minute late aaya. Ohda faisla turant: 'unprofessional, is naal kamm nahi karna.' Ulte paase vaala check: je eh banda asal vich bharosemand hai, taan kehriyan gallan sach hondiyan? Oh likhdi hai, do vaari maal time te aaya, pichhli vaari khud message kar ke dassia si, baaki calls te time te si, te aaj ohne aa ke maafi maangi. Panj line poori hondiyan ne te faisla badal janda hai: kaddhan di thaan ik saaf boundary — 'ji, agli vaari 10 minute ton vadh deri hove taan pehlan message kar dena, main din da baaki kamm us hisaab naal rakhangi.' Pehla reaction nahi badlia gaya; us te amal rok ke check laga ditta gaya.",
    },
    myths: [
      "'Main nirpakh rehn di koshish kardi haan, so mera faisla theek hai' — Lord et al. vich 'nirpakh raho' vaali hidayat bias ghatan vich kamzor rahi.",
      "'Mainu pata hai main kisi bare aisa kyun sochdi haan' — halo research dassdi hai ki lok is amal ton bekhabar rehnde ne te wajah baad vich banaunde ne.",
    ],
    mistakes: [
      "Apne aap nu 'objective raho' kehna te sochna ki kamm ho gaya.",
      "Ik pakki pehli impression nu poori file bana dena.",
      "Eh maan lena ki oh apne faisle di asli wajah khud dass sakdi hai.",
    ],
    practice: {
      title: "Panj te panj",
      minutes: 20,
      steps: [
        "Ik faisla chuno jo tusi is hafte kisi bande bare kita, ik line vich likho, jive 'X bharosemand nahi hai'.",
        "Panj line likho jo tuhadi gall de haq vich ne. Khul ke likho, rok nahi.",
        "Hun panna palat ke panj line likho jo sach hondiyan je ulta paasa theek hunda. Panj ton ghat te na rukko, bhaave mushkil lagge.",
        "Hethan likho: 'Je sirf dooji list hundi, taan main eh faisla kardi: ___'. Puri line likho.",
        "Dono faisle uchi padho. Jo vi chunno, likh ke tareekh paao — takeh agle mahine pata lagge ki kehra sahi nikla.",
      ],
    },
    check: [
      {
        q: "Lord, Lepper & Preston de hisaab naal, bias ghatan layi kehri hidayat zyada chali?",
        options: [
          "'Zyada time lao'",
          "'Pros te cons di list banao'",
          "'Jinna ho sake insaaf te nirpakhta naal socho'",
          "'Ulte paase bare socho — je gall ulti hundi taan ki?'",
        ],
        answer: 3,
        why: "Consider-the-opposite ne biased assimilation te biased hypothesis-testing dono 'be fair and unbiased' vaali hidayat naalon zyada ghataaye.",
      },
      {
        q: "Asch de primacy nateeje da tuhade layi asal matlab ki hai?",
        options: [
          "Order naal koi farak nahi painda",
          "Baad vich aayi jaankari zyada bhaari hundi hai",
          "Pehli jaankari baad di jaankari nu padhan da tareeka vi badal dindi hai",
          "Impressions bilkul random hundiyan ne",
        ],
        answer: 2,
        why: "Asch da nukta sirf 'pehli gall yaad rehndi hai' nahi — pehli gall baad de saare saboot nu apne rang vich padhaundi hai. Isi layi likhat counter-check chahida.",
      },
    ],
    sources: [
      { label: "Lord, Lepper & Preston (1984), Considering the Opposite", url: "https://www.causeweb.org/cause/node/7638" },
      { label: "Asch (1946), Forming Impressions of Personality", url: "https://www.gwern.net/doc/psychology/personality/1946-asch.pdf" },
      { label: "Nisbett & Wilson (1977), The Halo Effect", url: "https://deepblue.lib.umich.edu/bitstream/handle/2027.42/92158/TheHaloEffect.pdf?sequence=1" },
    ],
  },

  // ───────────────────────── Module 03 — Faisle lena ─────────────────────────
  {
    id: "decisions-premortem",
    module: "decisions",
    title: "Faisle ton pehlan: premortem",
    minutes: 8,
    after: "Oh paisa lagaun ton pehlan 15-20 minute vich apne business faisle nu tod ke dekh sakdi hai.",
    why: "Faisle ton baad asi wajah labhde haan ki kyun fail hoya. Premortem ohi kamm pehlan karaunda hai, jadon tabdeeli abhi muft hai.",
    sections: [
      {
        h: "Premortem ki hai",
        body: [
          "Klein (2007) ne Harvard Business Review vich eh likhia. Ulta postmortem: faisla lagoo karan ton pehlan maan lao ki oh fail ho chukka hai, te piche nu chal ke wajahan likho.",
          "Asli chaal lafzan vich hai. 'Ki galat ho sakda hai?' puchhan te lok narmi naal do-teen cheezan kehnde ne. 'Eh fail ho chukka hai, dasso kyun?' puchhan te asli shak bahar aunda hai.",
          "Klein da nukta eh vi si ki ehde naal shak nu ik mahfooz raasta mil janda hai — banda chup nahi rehnda, kyunki hun shak jatauna hi kamm hai.",
        ],
      },
      {
        h: "Ohda '30%' vaala number — imaandari naal",
        body: [
          "HBR vaali guide eh technique nu prospective hindsight naal jodidi hai te Mitchell, Russo te Pennington (1989) de hawale naal kehndi hai ki aise sochan naal aun vaale nateejeyan diyan wajahan sahi dassan di kaabliyat lagbhag 30% vadh jaandi hai.",
          "Assi 1989 vaala asli paper nahi padh sake, te hor secondary hawale us 30% nu vakhre lafzan vich likhde ne, koi kehnda hai 'zyada wajahan likhiyan', koi kehnda hai 'behtar pehchania'.",
          "Is layi: technique vartho, par us number nu 'reported, unverified' samjho. Ehnu app vich saboot vaang nahi dikhaya janda.",
        ],
      },
      {
        h: "Nal vich ulta paasa vi laao",
        body: [
          "Premortem da dhaancha practitioner da hai. Par ohde andar jo soch hai — 'ulta nateeja maan ke wajahan likho' — ohde layi seedha experimental support maujood hai: consider-the-opposite.",
          "Is layi dono nu ikatthe vartho: premortem list banaunda hai, consider-the-opposite us list nu imaandaar rakhda hai.",
          "Chhota niyam: jinna vadda paisa, onna lamba likhia hoya panna.",
        ],
      },
      {
        h: "Wajah nu kamm vich badlo",
        body: [
          "List banake chhadd dena sab ton aam galti hai. Har wajah de saamne ik asli kadam likho jo tusi is hafte kar sakde ho.",
          "Je kisi wajah da koi kadam nahi labhda, taan oh wajah tuhade faisle di shart ban jaandi hai — 'je eh na hoya, taan main eh faisla nahi lavangi.'",
          "Teen sab ton zyada sambhav wajahan te hi rukko. Dus wajahan de dus kadam kade nahi hunde.",
        ],
      },
    ],
    points: [
      { text: "Premortem: faisle nu 'fail ho chukka' maan ke piche nu chal ke wajahan likhna; shak nu safe raasta milda hai (Klein 2007).", ground: "evidence" },
      { text: "HBR guide ohnu prospective hindsight naal jodda hai te ~30% da sudhaar dassda hai, par asli 1989 paper na milan karke eh number 'reported, unverified' hai.", ground: "evidence" },
      { text: "Premortem de andar vaali soch — ulta nateeja maan ke wajahan likhna — consider-the-opposite naal milendi hai, jisda seedha experimental support hai.", ground: "evidence" },
      { text: "Har wajah de saamne ik asli kadam likho, ja ohnu faisle di shart bana do.", ground: "practice" },
      { text: "Teen sab ton sambhav wajahan te rukko; dus kadam kade nahi hunde.", ground: "practice" },
    ],
    example: {
      title: "Festival order layi ₹25,000 da stock",
      story:
        "Diwali layi ohnu ik vadda order milia te oh ₹25,000 da stock kharidan vaali si. Paisa dena ton pehlan oh panne de uppar likhdi hai: 'Hun February hai te eh poora kamm fail ho chukka hai. Kyun?' Wajahan apne aap nikalan lagiyan — buyer ne ik rupya advance nahi ditta; order sirf zubaani si; saara maal ikko supplier ton aana si; te festival di tareekh ghar de viyah naal takra rahi si. Teen wajahan te tick lagga. Teen kadam: 50% advance pehlan, order WhatsApp te likhat vich confirm, te dooja supplier pehlan ton labh ke rakhna. ₹25,000 ohi ne, par hun ohna de piche teen shartan ne.",
    },
    myths: [
      "'Premortem da 30% faida saabit ho chukka hai' — asli 1989 paper na milan karke, te secondary hawaliyan de vakhre lafzan karke, assi ohnu saboot nahi maande.",
    ],
    mistakes: [
      "Paisa de ke ya vaada kar ke premortem karna, us waqt tabdeeli muft nahi rehndi.",
      "Dhundliyan wajahan likhna jive 'gall bann hi nahi saki'.",
      "Har wajah nu ik asli kadam vich na badalna.",
    ],
    practice: {
      title: "Ik panna, dus wajahan",
      minutes: 20,
      steps: [
        "Ik asli faisla chuno jo abhi tuhade saamne khadda hai te jisde naal paisa ja do hafte da time judia hai.",
        "Panne de uppar poori line likho: 'Aaj ton chhe mahine baad di gall hai, te eh faisla buri tarah fail ho chukka hai.'",
        "Hun kam ton kam 10 wajahan likho. Har wajah vich ik cheez saaf hove — kaun, kee, kado. 'Theek nahi reha' vaaliyan lineaan katt do.",
        "Teen sab ton zyada sambhav wajahan te gola lagao.",
        "Har gole vaali wajah de saamne ik kadam likho jo tusi is hafte kar sakde ho. Je kadam nahi labhda, taan likho: 'Shart: je ___ na hoya, main eh faisla nahi lavangi.'",
      ],
    },
    check: [
      {
        q: "Premortem kado kitta janda hai?",
        options: [
          "Kamm fail hon ton baad, taan ki sabak milan",
          "Paisa ya vaada dene ton pehlan, fail hon nu maan ke",
          "Sirf tado jado tanaa-baana vigad jaave",
          "Saal de ant vich, review vaang",
        ],
        answer: 1,
        why: "Poora faida ehi hai ki tabdeeli abhi muft hai. Baad vich kitta gaya kamm postmortem hai, premortem nahi.",
      },
      {
        q: "Premortem bare app sach kyun kehnda hai ki ohda '30%' number saboot nahi?",
        options: [
          "Kyunki technique hi galat hai",
          "Kyunki Klein ne kade aisa likhia hi nahi",
          "Kyunki oh number sirf vadiyan companies te laagu hai",
          "Kyunki jis 1989 paper da hawala hai oh retrieve nahi ho sakia te secondary hawale ohnu vakhre tareeke naal likhde ne",
        ],
        answer: 3,
        why: "Technique theek hai te Klein de HBR lekh vich hai. Masla sirf us ikko number de hawale da hai, is layi oh 'reported, unverified' likhia janda hai.",
      },
    ],
    sources: [
      { label: "Klein (2007), Performing a Project Premortem (HBR)", url: "https://wiki.duraspace.org/download/attachments/104563925/ProjectPremortem.pdf?api=v2" },
      { label: "Lord, Lepper & Preston (1984), Considering the Opposite", url: "https://www.causeweb.org/cause/node/7638" },
    ],
  },
  {
    id: "decisions-paise-da-faisla-number-pehlan",
    module: "decisions",
    title: "Paise da faisla: number pehlan",
    minutes: 8,
    after: "Oh pricing te kharche de faisle likhe hoye numbers ton laindi hai, na ki call kinni changi laggi us ton.",
    why: "Client da pehla number tuhade dimaag vich tikk janda hai te baaki saari gall us de aas-paas ghumdi hai. Ehda ik hi ilaaj hai, te oh call ton pehlan kaagaz te likhia janda hai.",
    sections: [
      {
        h: "Pehla offer anchor bann janda hai",
        body: [
          "Galinsky te Mussweiler (2001): jinna sauda vich vechan vaale ne pehla offer ditta, othe settlement unchi rahi; jithe kharidan vaale ne pehlan bolia, othe nivvi. Eh aamne-saamne te email dono vich dikhia.",
          "Matlab eh nahi ki jo pehlan bolda hai oh jeet janda hai. Matlab eh hai ki pehla number reference point bann janda hai, te dimaag us ton door nahi hatda.",
          "Shy bande layi eh do taran naal khatarnaak hai: pehla number aksar agla hi boldaa hai, te oh number aksar bahut hetan hunda hai.",
        ],
      },
      {
        h: "Anchor di pakadh kiven tuttdi hai",
        body: [
          "Ohi research is da ilaaj vi dassdi hai. Jinna de kol apna target, apni walk-away keemat, ja ik saaf alternative pehlan ton likhia hoya si, ohna te pehle offer da asar khatam ho gaya.",
          "Dhyaan dyo: dimaag vich rakhan di gall nahi, pehlan ton tai hon di gall hai. Call de vich bana hoya number anchor da hissa hi hunda hai.",
          "Teen numbers, ik panna, call ton pehlan: target, walk-away, te 'je eh sauda mukk gaya taan main ki karangi'.",
        ],
      },
      {
        h: "Bahut uncha offer vi ik jaal hai",
        body: [
          "Dooji taraf vi khatra hai. Research dassdi hai ki bahut aggressive pehla offer per-deal keemat taan vadha dinda hai, par impasse — sauda tutt jana — vi vadha dinda hai.",
          "Te jithe gall sirf keemat di nahi hundi (scope, time, agle kamm da vaada), othe hadon vadh anchoring naal kul nateeja bura ho sakda hai.",
          "Is layi target uncha par wajah vaala rakho, te wajah ik line vich likh ke rakho. Number nu scope naal bannho.",
        ],
      },
      {
        h: "Keemat bolan di practice",
        body: [
          "Sab ton aam galti number bolan de tareeke vich hai: 'ji bas... lagbhag... je zyada lagge taan dass dyo.' Maafi vaale lafz number nu apne aap ghataa dinde ne.",
          "Keemat ik jaankari hai, maafi nahi. Ohnu saade vaak vich bolo te chup ho jao.",
          "Eh craft hai, research nahi, par eh sab ton saste sudhaar vichon ik hai, te ghar vich akeli practice ho sakdi hai.",
        ],
      },
    ],
    points: [
      { text: "Pehla offer anchor bann janda hai: seller-first offers naal settlements unchiyan rahiyan, buyer-first naal nivviyan (aamne-saamne te email dono).", ground: "evidence" },
      { text: "Pehlan ton likhia hoya target, walk-away ja saaf alternative pehle offer da asar khatam kar dinda hai.", ground: "evidence" },
      { text: "Bahut aggressive pehla offer per-deal keemat vadhaunda hai par sauda tuttan de mauke vi vadhaunda hai.", ground: "evidence" },
      { text: "Jithe sirf keemat nahi, poora rishta te scope vi daav te hai, othe hadon vadh anchoring ulta pai sakda hai.", ground: "evidence" },
      { text: "Teen numbers call ton pehlan likho: target, walk-away, te sauda tuttan te agla raasta.", ground: "practice" },
      { text: "Keemat bina maafi vaale lafzan de, saade vaak vich bolo te chup ho jao.", ground: "practice" },
    ],
    example: {
      title: "'Poore mahine de reels ₹3,000 vich'",
      story:
        "Client call shuru hundi hai: 'Poore mahine de reels ₹3,000 vich kar devoge?' Pehlan jado aisa hunda si, oh ₹3,000 ton upar-hethan sochdi rehndi si — ₹3,500, ₹4,000, 'mainu kujh kar dyo ji'. Is vaari call ton pehlan ohne panne te likhia si: target ₹9,000, walk-away ₹6,500, te alternative, ik purana chhota client jo scope vadhauna chahunda hai. Jadon ₹3,000 aaya, oh reference point nahi banya kyunki reference point pehlan ton kaagaz te si. Oh kehndi hai: '₹9,000 — ohde vich 8 reels, scripting te 2 revisions aa jaande ne.' Phir chup. Sauda ₹7,500 te mukkda hai — walk-away ton upar, te maafi de bina.",
    },
    myths: [
      "'Hamesha pehla number bolan vaala jeet janda hai' — data kehnda hai aggressive pehla offer per-deal keemat vadhaunda hai par sauda tuttan de mauke vi, te integrative sauday vich kul nateeja bura ho sakda hai.",
    ],
    mistakes: [
      "Paise vaali gall vich bina likhe walk-away number de vadna.",
      "Client de number nu shuruaat maan lena te usi de aas-paas sochna.",
      "Enna uncha number rakhna ki sauda tutt jaave, jadki rishta keemat naalon zyada keemti si.",
    ],
    practice: {
      title: "Teen service, teen number",
      minutes: 20,
      steps: [
        "Apni top 3 services ik panne te likho, ik-ik kar ke.",
        "Har service de hethan chaar line: (i) target keemat, (ii) walk-away keemat, (iii) je eh sauda mukk gaya taan asal vich main ki karangi, (iv) target de haq vich ik line wajah — scope naal bannhi hoyi.",
        "Walk-away nu dubara dekho. Je oh number aisa hai jo tuhanu ghate vich paunda hai, oh walk-away nahi, dar hai. Theek karo.",
        "Har target keemat nu uchi 5 vaari bolo — saada vaak, koi maafi vaala lafz nahi. 'Bas', 'lagbhag', 'je zyada lagge', eh teeno band.",
        "Panna phone de kol rakho. Agli paise vaali call ton pehlan ohnu saamne rakhna hai, call de vich nahi sochna.",
      ],
    },
    check: [
      {
        q: "Client ne pehlan bahut nivvi keemat bol ditti. Research de hisaab naal ohda asar kehri cheez khatam kardi hai?",
        options: [
          "Pehlan ton likhia hoya apna target te walk-away number",
          "Chup rehna te ohnu hor bolan dena",
          "Narmi naal gall karna",
          "Aamne-saamne milna, phone di thaan",
        ],
        answer: 0,
        why: "Galinsky & Mussweiler vich anchor da asar ohna te khatam ho gaya jinna de kol apna target, reservation price ja saaf alternative pehlan ton si. Email te aamne-saamne dono vich anchoring dikhi si, so milan naal kujh nahi badalda.",
      },
      {
        q: "Bahut uncha pehla offer dene da sach ki hai?",
        options: [
          "Oh hamesha sab ton vadhia nateeja dinda hai",
          "Oh per-deal keemat vadhaunda hai par sauda tuttan de mauke vi vadhaunda hai",
          "Ohda koi asar nahi hunda",
          "Oh sirf mardan layi kamm karda hai",
        ],
        answer: 1,
        why: "Dono gallan ikatthe sachiyan ne: keemat upar, impasse vi upar. Te jithe sirf price nahi, scope te rishta vi hai, othe kul nateeja bura ho sakda hai.",
      },
    ],
    sources: [
      { label: "Galinsky & Mussweiler (2001), First Offers as Anchors", url: "https://www.kellogg.northwestern.edu/faculty/research/detail/2001/first-offers-as-anchors-the-role-of-perspective-taking" },
      { label: "Winning a Battle but Losing the War: Drawbacks of the Anchoring Tactic (Judgment and Decision Making)", url: "https://dlab.sauder.ubc.ca/sjdm/journal/12/121025/jdm121025.html" },
    ],
  },
  {
    id: "decisions-chhote-te-vadde-faisle",
    module: "decisions",
    title: "Chhote faisle jaldi, vadde faisle likh ke",
    minutes: 7,
    after: "Oh faisleyan nu 'palat sakdi haan' te 'nahi palat sakdi' vich vand ke, sasteyan te din nahi gavaundi.",
    why: "Zyadatar thakavat vadde faisleyan ton nahi aundi, oh chhote faisleyan te barabar mehnat lagaun ton aundi hai. Vandna pehla kamm hai, sochna dooja.",
    sections: [
      {
        h: "R te I",
        body: [
          "Har khulla faisla do vichon ik hai. R: hafte vich palatia ja sakda hai te sasta hai. I: palatna mushkil ja mehnga hai.",
          "R faisle hun lao, ohna te 2 minute ton vadh na lagao. 'Kehra thumbnail?', 'kehra caption pehlan?', 'is client nu aaj message karan ja kal', eh saare R ne.",
          "I faisle likhat process mangde ne: ₹1,00,000 da loan, naukri chhadd dena, ik hi vadde client naal exclusivity, ghar de kamre nu studio bana dena.",
        ],
      },
      {
        h: "Vadde faisle feeling te kyun nahi lae jaande",
        body: [
          "Do cheezan dimaag nu khaamosh tor te mod dindiyan ne. Pehli: pehli jaankari poori file nu rang dindi hai (primacy), te baad de saboot nu vi ohi rang vich padhaundi hai.",
          "Dooji: halo, ik numaaya khasiyat gair-mutaliq faisleyan nu vi badal dindi hai, te banda is amal ton bekhabar rehnda hai.",
          "Is layi vadde faisle layi 'mainu theek lagda hai' kaafi nahi. Likhat process ehna dono nu kaagaz te nanga kar dindi hai.",
        ],
      },
      {
        h: "Do auzaar, bas",
        body: [
          "Vadde faisle layi saade kol sirf do cheezan ne jinna de piche kujh hai: consider-the-opposite (seedha experimental support) te premortem (practitioner dhaancha, par ohi soch).",
          "Dono ikatthe 30-40 minute lainde ne te ik panna bhar dinde ne. Us panne te tareekh paao.",
          "Vadda faisla us phone call de andar na lao jis vich oh uthia si. Tareekh likho, do din baad, te us din panna padh ke faisla karo.",
        ],
      },
      {
        h: "Mashhoor frameworks bare imaandari",
        body: [
          "WRAP, '10/10/10', Eisenhower matrix, eh branded frameworks ne. Saade kol inna layi koi retrieved evidence base nahi hai.",
          "Iska matlab eh nahi ki oh bekaar ne. Iska matlab eh hai ki oh kisi practitioner da tajurba ne, research da nateeja nahi, te app ohna nu ohi keh ke dassda hai.",
          "Je koi inna nu 'science' keh ke veche, oh ik nishani hai ki baaki gall vi check karni chahidi hai.",
        ],
      },
    ],
    points: [
      { text: "Pehli jaankari poore faisle nu rang dindi hai (primacy), is layi vadda faisla likhat process mangda hai.", ground: "evidence" },
      { text: "Halo ik khasiyat nu gair-mutaliq faisleyan te phailaa dinda hai, te banda ohnu mehsoos nahi karda.", ground: "evidence" },
      { text: "Consider-the-opposite kol seedha experimental support hai; vadde faisle layi ohi pehla auzaar hai.", ground: "evidence" },
      { text: "Premortem project vaaste ohi soch da dhaancha hai — technique vartho, ohda number nahi.", ground: "evidence" },
      { text: "Har khulla faisla R (palat sakda, sasta) ja I (nahi palat sakda, mehnga) vich vando; R hun, I tareekh paa ke.", ground: "practice" },
      { text: "WRAP, 10/10/10, Eisenhower matrix practitioner heuristics ne — saade kol ohna da evidence base nahi hai.", ground: "convention" },
    ],
    example: {
      title: "Thumbnail te loan ikko din te",
      story:
        "Ikko din te do faisle aaye. Pehla: do thumbnails vichon kehra? Oh ik te dus minute lagaun di aadi si — compare, puchhna, fer badalna. Hun eh R hai: palat sakdi hai, sasta hai, so 2 minute vich chunia te post ho gayi. Dooja: inventory layi ₹1,00,000 da loan? Eh I hai. Oh us phone call de andar jawab nahi dindi. Oh kehndi hai 'main parson tak dass dinda haan', panne te premortem likhdi hai, ulte paase diyan panj line likhdi hai, te apne numbers likhdi hai. Parson oh panna padh ke faisla kardi hai. Donon faisleyan vich kul milake 25 minute lagge, par ohna di vand sahi si.",
    },
    myths: [
      "'Eisenhower matrix / 10/10/10 / WRAP research-backed ne' — saade kol inna layi koi retrieved evidence base nahi hai; eh practitioner heuristics ne.",
      "'Vadda faisla hai, so turant lena chahida' — primacy te halo dono dassde ne ki turant liya faisla pehli jaankari da rang hi hunda hai.",
    ],
    mistakes: [
      "Palat sakan vaale te na palat sakan vaale faisleyan te barabar time lagauna.",
      "Vadda faisla usi phone call de andar kar dena jis vich oh uthia.",
      "Kisi branded framework nu science keh ke pesh karna.",
    ],
    practice: {
      title: "R te I di list",
      minutes: 20,
      steps: [
        "Panne te har khulla faisla likho jo abhi tuhade sir te hai — chhote vi, jive 'kehri photo pehlan'. Ginti di fikar na karo.",
        "Har ik de agge R ja I likho. R = hafte vich palat sakdi haan te kharcha ghat. I = palatna mushkil ja mehnga.",
        "Hun har R da faisla ethe hi kar lo, ik-ik kar ke, 2 minute ton vadh kisi te nahi. Faisla panne te likho te oh line katt do.",
        "Har I de agge sirf do cheezan likho: oh tareekh jadon tusi faisla karoge, te kehra auzaar varatoge — premortem ja panj-te-panj.",
        "Panna rakh do. Aaj kisi vi I te kamm nahi karna, ohi es exercise da poora maqsad hai.",
      ],
    },
    check: [
      {
        q: "Kehri cheez is gall da sab ton changa test hai ki faisla R hai ja I?",
        options: [
          "Kinna paisa lagda hai",
          "Kinna time lagda hai",
          "Hafte vich sasta palatia ja sakda hai ja nahi",
          "Kinne lok shaamil ne",
        ],
        answer: 2,
        why: "Vand reversibility te kharche di hai, sirf raqam ja time di nahi. Chhoti raqam vi I ho sakdi hai je ohnu palatna mushkil hai.",
      },
      {
        q: "'Eisenhower matrix' bare app ki kehnda hai?",
        options: [
          "Eh ik practitioner heuristic hai; saade kol ohda koi retrieved evidence base nahi",
          "Eh ik validated research finding hai",
          "Eh Asch (1946) vichon aaya hai",
          "Eh Indian business convention hai",
        ],
        answer: 0,
        why: "Vartni hai taan vartho, par ohnu convention/heuristic keh ke — research da nateeja keh ke nahi.",
      },
    ],
    sources: [
      { label: "Asch (1946), Forming Impressions of Personality", url: "https://www.gwern.net/doc/psychology/personality/1946-asch.pdf" },
      { label: "Nisbett & Wilson (1977), The Halo Effect", url: "https://deepblue.lib.umich.edu/bitstream/handle/2027.42/92158/TheHaloEffect.pdf?sequence=1" },
      { label: "Lord, Lepper & Preston (1984), Considering the Opposite", url: "https://www.causeweb.org/cause/node/7638" },
      { label: "Klein (2007), Performing a Project Premortem (HBR)", url: "https://wiki.duraspace.org/download/attachments/104563925/ProjectPremortem.pdf?api=v2" },
    ],
  },

  // ───────────────────── Module 04 — Gall-baat di kala ─────────────────────
  {
    id: "communication-sawal-puchho",
    module: "communication",
    title: "Sawaal puchho, performance na karo",
    minutes: 8,
    after: "Oh kisi anjaan bande naal gall chala sakdi hai bina kujh 'impressive' kahe, sirf sawaalan naal.",
    why: "Shy banda sochda hai ki gall-baat da bojh ohde te hai: kujh changa kehna painda hai. Research ulta kehndi hai — sawaal puchhan vaale lok zyada pasand kite jaande ne, te ehda kisi nu andaza nahi hunda.",
    sections: [
      {
        h: "Sawaal pasand vadhaunde ne",
        body: [
          "Huang, Yeomans, Brooks, Minson te Gino (2017, JPSP 113(3):430-452) ne kai studies vich dekhia ki zyada sawaal puchhan naal — khaas kar follow-up sawaal — agla banda tuhanu zyada pasand karda hai.",
          "Speed-dating vaale data vich sawaal puchhan vaaleyan nu dooji date vaaste 'haan' zyada mili. Te sab ton kamm di gall: lokan nu is asar da andaza hi nahi si, oh samajhde si ki sawaal puchhan naal kujh nahi hunda.",
          "Imaandari: is te ik published critique (Kluger te Malloy) vi hai te lekhakan da jawab vi. Lekhak apne nateeje te kayam ne. Assi ehnu 'contested-but-supported' keh ke dassde haan.",
        ],
      },
      {
        h: "Follow-up hi asal cheez hai",
        body: [
          "Sawaal do kisam de hunde ne. Naya sawaal: tusi topic badal dinde ho. Follow-up sawaal: tusi ohi jawab chukk ke agge puchde ho.",
          "Asar follow-up vich hai. Wajah jo research dassdi hai: responsiveness — agle nu lagda hai ki tusi sach vich sunia te hor jaanna chaahunde ho.",
          "Te dhyaan: asar us bande te hunda hai jisnal tusi gall kar rahe ho, bahar baithe dekhan vaaleyan te nahi. Yaani eh stage performance nahi, do bandiyan di gall hai.",
        ],
      },
      {
        h: "Salah dene da dhokha",
        body: [
          "Weger te saathiyan (2014) ne 115 lokan naal trained confederates varte. Active listening — jo sunia oh apne lafzan vich dohraa ke hor puchhna — naal lokan nu 'samjhia gaya' bahut zyada mehsoos hoya, salah dene ja sirf 'haan-haan' kehn naalon.",
          "Par imaandari naal: satisfaction te social attractiveness te asar chhote si, te oh salah naalon behtar nahi nikle.",
          "So dawa chhoti par saaf hai: samjhia jaan vaali feeling layi paraphrase + hor puchhna behtar hai. Salah ohnu paida nahi kardi.",
        ],
      },
      {
        h: "Punjab de mahaul vich",
        body: [
          "Meetup ja market vich tuhanu lambi gall nahi karni, tuhanu teen follow-up karne ne. Pehla sawaal sirf darwaza khol-da hai.",
          "Chhoti list ghar vich taiyaar ho sakdi hai: 'kinne saal ton?', 'ohdon ton hun tak sabh ton vadda badlaav?', 'oh tuhanu kiven pata laggia?'",
          "Ik-lafz vaale jawab vaale sawaal katt do. 'Kamm theek chal reha?' da jawab 'haan ji' hai te gall mukk gayi.",
        ],
      },
    ],
    points: [
      { text: "Zyada sawaal — khaas kar follow-up sawaal — puchhan naal agla banda tuhanu zyada pasand karda hai (Huang et al. 2017); speed-dating vich zyada 'haan' mili.", ground: "evidence" },
      { text: "Lok is asar da andaza nahi lagaunde, ehi wajah hai ki asi sawaalan di thaan 'impressive' gallan taiyaar karde haan.", ground: "evidence" },
      { text: "Asar us bande te hunda hai jisnal gall ho rahi hai, dekhan vaaleyan te nahi.", ground: "evidence" },
      { text: "Active listening (paraphrase + hor puchhna) naal 'samjhia gaya' mehsoos hona kaafi vadhia, par satisfaction vaale asar chhote rahe te salah naalon behtar nahi nikle.", ground: "evidence" },
      { text: "Ik-lafz vaale jawab vaale sawaal pehlan hi katt do; har sawaal de do sambhav follow-up taiyaar rakho.", ground: "practice" },
    ],
    example: {
      title: "Ludhiana de boutique meetup vich chaar vaak",
      story:
        "Meetup vich oh pehlan ton dari hoyi si — 'main ki dassangi apne bare?' Is vaari ohne apne bare kujh nahi dassia. Chaar vaak bole: 'Tuhada shop kinne saal ton hai?' — jawab — 'Ohdon ton hun tak sabh ton vadda badlaav ki aaya?' — jawab — 'Oh tuhanu kiven pata laggia?' Chaar vichon teen follow-up si. Ohne ik vaari vi apni service da zikar nahi kita. Gall mukkan te saamne vaali ne khud puchhia ki oh ki kardi hai. Research de hisaab naal ehi hona si, te ehi oh asar hai jisda kisi nu andaza nahi hunda.",
    },
    myths: [
      "'FORD (Family, Occupation, Recreation, Dreams) ik proven small-talk technique hai' — saade kol ehde layi koi research evidence nahi milia. Ehnu sirf topic yaad rakhan di taranb vaang vartho; saboot follow-up sawaalan de piche hai, topic categories de piche nahi.",
      "'Salah dene naal agle nu lagda hai ki tusi samjh gaye' — Weger et al. vich samjhia jaan vaali feeling paraphrase + hor puchhan naal aayi, salah naal nahi.",
    ],
    mistakes: [
      "Sawaalan di thaan 'impressive' gallan taiyaar karna.",
      "Har vaari naya sawaal puchhna — asar follow-up vich hai, nave topic vich nahi.",
      "Jawab sun ke turant salah de dena.",
    ],
    practice: {
      title: "Das sawaal, vees follow-up",
      minutes: 20,
      steps: [
        "Das khulle sawaal likho jo tusi kisi vi business karan vaale bande nu puchh sakde ho.",
        "Hun har sawaal nu test karo: kee ehda jawab ik lafz vich ho sakda hai? Je haan, us line te laqeer maar do. Aksar adhe katt jaande ne.",
        "Jo bache, ohna vichon har ik de hethan do sambhav follow-up likho — 'oh kiven hoya?', 'ohdon ki badlia?' vaang, par us sawaal de hisaab naal.",
        "Sab ton change 5 sawaal chuno te ohna nu Punjabi vich uchi, sheeshe de saamne bolo. Awaaz di awaz nahi, lafzan di saadgi dekhni hai.",
        "Panne nu motha kar ke phone de piche ja purse vich rakho. Agle meetup ton pehlan ik vaari padhna hai, bas.",
      ],
    },
    check: [
      {
        q: "Huang et al. de hisaab naal, agle bande da pasand vadhaun layi sab ton zyada ki chalda hai?",
        options: [
          "Apne bare dilchasp gallan dassna",
          "Tareef karna",
          "Jawab chukk ke follow-up sawaal puchhna",
          "Kamm di salah dena",
        ],
        answer: 2,
        why: "Asar khaas kar follow-up sawaalan vich si — responsiveness. Salah te Weger et al. vich 'samjhia gaya' mehsoos nahi karaundi si.",
      },
      {
        q: "FORD frame bare app sach ki dassda hai?",
        options: [
          "Eh Huang et al. vichon aaya hai",
          "Eh speed-dating vich saabit ho chukka hai",
          "Eh ik validated technique hai",
          "Eh ik folk technique hai jisda koi retrieved evidence nahi, sirf topic yaad rakhan vaaste",
        ],
        answer: 3,
        why: "FORD layi koi research nahi milia. Evidence follow-up sawaalan da hai, topic categories da nahi.",
      },
    ],
    sources: [
      { label: "Huang, Yeomans, Brooks, Minson & Gino (2017), It Doesn't Hurt to Ask: Question-Asking Increases Liking", url: "https://www.hks.harvard.edu/centers/cpl/publications/it-doesnt-hurt-ask-question-asking-increases-liking" },
      { label: "Huang et al. (2019), It Helps to Ask: Cumulative Benefits of Follow-Up Questions", url: "https://www.hks.harvard.edu/publications/it-helps-ask-cumulative-benefits-asking-follow-questions" },
      { label: "Weger, Bell, Minei & Robinson (2014), Relative Effectiveness of Active Listening", url: "https://reachfamilies.umn.edu/sites/default/files/prtw/2021-09/Weger_2014__2021091010606.pdf" },
    ],
  },
  {
    id: "communication-vaari-len-den",
    module: "communication",
    title: "Vaari len-den: chup te vich bolna",
    minutes: 7,
    after: "Oh chup vich jam-m nahi jaandi, te gall de vich kattan vaaleyan de baavjood apni vaari lai laindi hai.",
    why: "Shy banda lambe, 'izzat vaale' gap da intezaar karda hai jo asal gall-baat vich kade nahi aunda. Data dassda hai ki oh gap kinna chhota hunda hai, te jadon ohnu pata lagda hai, dar da hissa apne aap ghat janda hai.",
    sections: [
      {
        h: "Do sau millisecond",
        body: [
          "Stivers te saathiyan (2009, PNAS) ne 10 zabaanan vich vaari badalan da waqt napia. Har zabaan vich ikko pattern: overlap ton bachia janda hai te chup nu ghat ton ghat kitta janda hai.",
          "Zabaanan de aar-paar aukat gap +208 millisecond si. Sab ton aam value 0 ms si. Zabaanan de apne-apne average +7 ms (Japani) ton +469 ms (Danish) tak si.",
          "Yaani ik-do second di chup pehlan hi normal ton bahut bahar hai. Ehi wajah hai ki oh tuhanu pahaad vaang lagdi hai.",
        ],
      },
      {
        h: "Cultural farak asli par chhota",
        body: [
          "Zabaanan vich farak si, par bandhia hoya: saare average cross-language mean de lagbhag 250 ms de andar baithe.",
          "Matlab 'saade ethe lok vakhre hunde ne' vaali gall is pattern nu nahi todi. Vaari lena insaani hai, kisi ik mulak di cheez nahi.",
          "Is layi tuhada kamm awaaz uchi karna nahi hai. Tuhada kamm us 200 ms vaali khidki nu pehchanna hai.",
        ],
      },
      {
        h: "Khidki kithe hundi hai",
        body: [
          "Agle da vaak mukkan vaala hai — tone hethan aundi hai, ja oh ik poora khayal mukka reha hai. Saah uthe lena hai, ohde vaak de vich nahi.",
          "Phir teen lafz naal shuru karo jo saaf dasse ki tusi floor lai rahe ho: 'Ik gall hai...' Teen lafz baad baaki vaak apne aap chalda hai.",
          "Te ulta vi sach hai: jado tusi floor rakhna chahunde ho, jaan ke thodi der rukk jana ik auzaar hai, kyunki normal gap enna chhota hai ki rukna dhyaan khichda hai.",
        ],
      },
      {
        h: "Te us ik chup di yaad",
        body: [
          "Meeting ton baad dimaag ik awkward chup nu poore din da khulasa bana dinda hai. Spotlight effect dassda hai ki tusi apni harkatan da notice hona zyada gintde ho.",
          "Te liking gap dassda hai ki tusi eh vi ghat gintde ho ki agle nu gall kinni changi laggi.",
          "Do milake: oh chup tuhade camere vich si, kamre vich nahi.",
        ],
      },
    ],
    points: [
      { text: "10 zabaanan vich vaari badalan da aukat gap +208 ms, sab ton aam 0 ms — chup ton bachia janda hai (Stivers et al. 2009).", ground: "evidence" },
      { text: "Zabaanan de average +7 ms (Japani) ton +469 ms (Danish) tak si, par sab cross-language mean de ~250 ms de andar.", ground: "evidence" },
      { text: "Ik-do second di chup pehlan hi normal ton bahut bahar hai, ehi wajah hai ki oh vaddi mehsoos hundi hai.", ground: "evidence" },
      { text: "Ik awkward chup di yaad nu spotlight effect te liking gap dono vadha-chadha ke dikhaunde ne.", ground: "evidence" },
      { text: "Saah agle de vaak de ant te lo, vich nahi; phir teen lafz naal floor lao ('Ik gall hai...').", ground: "practice" },
      { text: "Apna vaak poora karo — trail off na karo; adhoora vaak sab ton saaf nimantran hai kattan da.", ground: "practice" },
    ],
    example: {
      title: "Ghar de business di gall vich do vaari kattia jana",
      story:
        "Ghar de business di gall ho rahi hai te ohnu do vaari vich hi kattia janda hai. Pehlan oh awaaz uchi karan di koshish kardi si, jo hor bhadda lagda si. Hun oh teen cheezan kardi hai. Ik: apna vaak poora kardi hai, trail off nahi kardi. Do: saah tadon laindi hai jado agle da vaak mukkan vaala hai — tone hethan aundi hai — ohde vich nahi. Teen: teen lafz naal shuru kardi hai: 'Ik gall hai...' te fer agge chaldi hai. Awaaz ohi hai, volume ohi hai. Farak sirf us 200 ms vaali khidki da hai jo data dassda hai.",
    },
    myths: [
      "'Bolan ton pehlan 2-3 second da izzat vaala gap chahida hunda hai' — napia gaya gap +208 ms hai, te sab ton aam value 0 ms. Aisa gap normal gall-baat vich kade nahi aunda.",
      "'Saade sabhyachar vich lok vakhre tareeke naal vaari lainde ne' — farak asli hai par bandhia hoya: zabaanan de average cross-language mean de ~250 ms de andar si.",
    ],
    mistakes: [
      "Us lambe, 'polite' gap da intezaar karna jo normal gall-baat vich hunda hi nahi.",
      "Agle de vaak de vichkaar shuru karna te fer maafi maangna.",
      "Ik awkward chup nu poori meeting da faisla samajh lena.",
    ],
    practice: {
      title: "Teen minute, do vaari",
      minutes: 20,
      steps: [
        "Phone de built-in voice recorder te apne aap nu 3 minute record karo. Topic koi vi — aaj da kamm, ik client di gall, kal da plan. Script nahi banana.",
        "Playback suno te kaagaz te har us jagah te ik nishan lagao jithe tusi vaak adhoora chhaddia — 'te... fer... pata nahi ji'. Sirf ginti karo, apne aap nu kujh na kaho.",
        "Ohi 3 minute dubara record karo, ikko shart naal: har vaak poora karna hai. Chup laggi taan laggi, par vaak poora.",
        "Dono recordings vich nishaanan di ginti compare karo. Panne te dono numbers likho te tareekh paao.",
        "Ant vich uchi 5 vaari bolo: 'Ik gall hai...', har vaari us ton baad ik asli vaak jodo. Eh teen lafz agli meeting vaaste tuhada darwaza ne.",
      ],
    },
    check: [
      {
        q: "Gall-baat vich vaari badalan da aukat gap, 10 zabaanan de aar-paar, lagbhag kinna hai?",
        options: [
          "Lagbhag 208 millisecond",
          "Lagbhag 1 second",
          "Lagbhag 2 second",
          "Har zabaan vich bilkul zero",
        ],
        answer: 0,
        why: "Mean +208 ms si. Sab ton aam value 0 ms si, par har zabaan vich zero nahi — Japani +7 ms, Danish +469 ms.",
      },
      {
        q: "Ehda tuhade layi sab ton kamm da matlab ki hai?",
        options: [
          "Oh lamba 'polite' gap jisda tusi intezaar karde ho, normal gall-baat vich hunda hi nahi",
          "Tuhanu awaaz uchi karni chahidi hai",
          "India vich lambi chup zaroori hai",
          "Japan vich lok hamesha der naal bolde ne",
        ],
        answer: 0,
        why: "Jadon gap 208 ms hai, taan 2-second de gap da intezaar matlab kade na bolna. Awaaz uchi karna is data vichon nahi nikalda, te Japani average sab ton chhota (+7 ms) si.",
      },
    ],
    sources: [
      { label: "Stivers et al. (2009), Universals and Cultural Variation in Turn-Taking in Conversation (PNAS)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2705608" },
      { label: "Gilovich, Medvec & Savitsky (2000), The Spotlight Effect in Social Judgment", url: "https://pubmed.ncbi.nlm.nih.gov/10707330/" },
      { label: "Boothby, Cooney, Sandstrom & Clark (2018), The Liking Gap in Conversations", url: "https://faculty.wharton.upenn.edu/wp-content/uploads/2020/05/The-Liking-Gap-in-Conversations.pdf" },
    ],
  },
  {
    id: "communication-gall-kiven-mukaaiye",
    module: "communication",
    title: "Gall kiven mukaaiye",
    minutes: 7,
    after: "Oh gall-baat saaf tareeke naal mukaa sakdi hai, bina sharminda hoye te bina maafi maange.",
    why: "Gall mukaun ton rukkan di wajah ikko hundi hai: 'agle nu bura lagega.' Data dassda hai ki agla banda aksar pehlan hi rukna chahunda si, te eh ik gall poora bojh laah dindi hai.",
    sections: [
      {
        h: "Gall kade vi dono di marzi naal nahi mukkdi",
        body: [
          "Mastroianni, Gilbert, Cooney te Wilson (2021, PNAS) ne 932 gallan-baatan da data dekhia. Jinniyan gallan vich dono lok ikko waqt mukauna chahunde si — lagbhag 2%.",
          "Lagbhag 30% vich ghat ton ghat ik banda mukauna chahunda si. Te lok eh andaza lagaun vich kamzor si ki agla banda kado mukauna chahunda si.",
          "So oh dar jisde karke tusi phone nahi rakhde — 'ohnu bura lagega', aksar ulta hunda hai. Agla banda shayad pehlan hi intezaar kar reha si.",
        ],
      },
      {
        h: "Is naal liking gap vi jodo",
        body: [
          "Pichhle sabak di gall: gall-baat ton baad lok eh ghat gintde ne ki agle nu oh kinne pasand aaye te gall kinni changi laggi.",
          "Do milake: tusi (a) eh zyada gintde ho ki mukauna bura lagega, te (b) eh ghat gintde ho ki gall changi laggi.",
          "Matlab saaf ending oh khatra hai hi nahi jo tuhanu lagda hai.",
        ],
      },
      {
        h: "Ending di shakal, eh convention hai",
        body: [
          "Dhyaan naal: upar vaala saboot hai, par ending de lafz convention ne. Research eh nahi dassdi ki kehri line bolni hai; eh tehzeeb hai, science nahi. App ehnu ohi keh ke dassda hai.",
          "Jo shakal chaldi hai: ik wajah, ik agla kadam, te maafi vaala koi lafz nahi. 'Main tuhada time hor nahi laindi' ik wajah hai; 'agle hafte main follow up karangi' agla kadam hai.",
          "Maafi vaali shuruaat — 'sorry ji, main bahut bol gayi' — agle nu eh dassdi hai ki kujh galat hoya hai, jadki kujh galat hoya hi nahi si.",
        ],
      },
      {
        h: "Teen tarah de ending",
        body: [
          "Client naal: wajah + agla kadam + tareekh. 'Baaki main Friday tak bhej dinda haan.'",
          "Rishtedaar naal: wajah + narmi + agli mulaqat. Ethe ending de lafz zyada narm hunde ne, par dhaancha ohi hai.",
          "Event te anjaan naal: wajah + ik asli agla kadam ja saaf ikhtitaam. Jhoothi agli mulaqat da vaada na karo, oh baad vich bojh ban janda hai.",
        ],
      },
    ],
    points: [
      { text: "932 gallan-baatan vich sirf ~2% othe mukkiyan jithe dono mukauna chahunde si; ~30% vich ghat ton ghat ik chahunda si (Mastroianni et al. 2021).", ground: "evidence" },
      { text: "Lok eh andaza lagaun vich kamzor ne ki agla banda kado mukauna chahunda hai.", ground: "evidence" },
      { text: "Liking gap naal mila ke: tusi ending da nuksaan zyada te gall da maza ghat gintde ho.", ground: "evidence" },
      { text: "Ending di shakal — wajah + agla kadam, maafi de bina — tehzeeb hai, research da nateeja nahi.", ground: "convention" },
      { text: "Jhoothi agli mulaqat da vaada na karo; agla kadam asli te chhota hove.", ground: "practice" },
    ],
    example: {
      title: "40 minute vaali networking call",
      story:
        "Networking vaali WhatsApp call 40 minute chal chuki hai. Ohnu pata hai ki hun kamm da waqt ja reha hai, par oh phone nahi rakhdi — 'bura lagega'. Research de hisaab naal eh dar ulta hai: 932 gallan vich sirf 2% aisiyan si jithe dono ikko waqt mukauna chahunde si, te agla banda aksar pehlan hi tayyar hunda hai. Ohda close: 'Main tuhada time hor nahi laindi, ik cheez clear kar dyo, phir main agle hafte follow up karangi.' Wajah, agla kadam, te maafi da ik vi lafz nahi. Agle paase ton jawab aaya: 'Haanji, mainu vi nikalna si.'",
    },
    myths: [
      "'Je main pehlan gall mukaavan taan agle nu rejection mehsoos hovega' — PNAS data vich ~30% gallan vich ghat ton ghat ik banda pehlan hi mukauna chahunda si, te sirf ~2% dono di marzi naal mukkiyan.",
      "'Mainu pata lagg janda hai ki agla kado mukauna chahunda hai', ohi study dassdi hai ki lok eh andaza lagaun vich kamzor ne.",
    ],
    mistakes: [
      "Eh maan lena ki agla banda gall jaari rakhna chahunda hai.",
      "Maafi naal ending karna, agle kadam naal nahi.",
      "Call nu khisakdi rehn dena jadon tak rishta hi thakaa dene vaala na lagan lagge.",
    ],
    practice: {
      title: "Chhe closing line",
      minutes: 20,
      steps: [
        "Panne nu teen hisseyan vich vando: Client, Rishtedaar, Anjaan (event te).",
        "Har hisse vich 2 closing line likho — Punjabi vich, jive tusi sach vich boldi ho.",
        "Har line vich teen cheezan check karo: ik wajah hai? ik agla kadam hai? te koi maafi vaala lafz taan nahi? Je maafi hai, katt ke dubara likho.",
        "Chheyan lineaan nu do vaari uchi bolo. Dooji vaari bolan ton baad turant chup ho jao te teen tak ginto — ending ton baad chup rehna vi practice hai.",
        "Ik line chuno jo tusi agle 48 ghante vich sach vich vartoge, te ohde agge tareekh likho.",
      ],
    },
    check: [
      {
        q: "PNAS de data mutabik, gallan-baatan kinniyan vaari othe mukkiyan jithe dono lok mukauna chahunde si?",
        options: [
          "Hamesha",
          "Lagbhag 80%",
          "Lagbhag 50%",
          "Lagbhag 2%",
        ],
        answer: 3,
        why: "932 gallan vich sirf ~2%. Lagbhag 30% vich ghat ton ghat ik banda mukauna chahunda si — yaani mukauna aksar dono di marzi de nede hunda hai, na ki rudeness.",
      },
      {
        q: "Is sabak vich kehri gall saboot hai te kehri sirf tehzeeb?",
        options: [
          "Saboot: lok ending da waqt galat andaza lagaunde ne. Tehzeeb: closing line di shakal",
          "Dono saboot ne",
          "Dono tehzeeb hai",
          "Saboot: closing line di shakal. Tehzeeb: ending da waqt",
        ],
        answer: 0,
        why: "Research ne napia ki gallan kado mukkdiyan ne te lok andaza kinna galat lagaunde ne. Kehre lafz bolne, eh kisi study da nateeja nahi, eh local tehzeeb hai.",
      },
    ],
    sources: [
      { label: "Mastroianni, Gilbert, Cooney & Wilson (2021), Do Conversations End When People Want Them To? (PNAS)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7958231" },
      { label: "Boothby, Cooney, Sandstrom & Clark (2018), The Liking Gap in Conversations", url: "https://faculty.wharton.upenn.edu/wp-content/uploads/2020/05/The-Liking-Gap-in-Conversations.pdf" },
    ],
  },

  // ───────────────────── Module 05 — Tehzeeb te tareeke ─────────────────────
  {
    id: "etiquette-tameez-kithe-saboot",
    module: "etiquette",
    title: "Tameez: kehde hisse vich saboot hai",
    minutes: 8,
    after: "Oh dass sakdi hai ki kehri tameez asal vich nateeje badaldi hai, te kehri sirf riwaaj hai jo oh chahe taan maane.",
    why: "Tameez bare saade kol sab ton ghat research hai, te app tuhanu eh saaf dassega. Jo thoda saboot hai, oh keemti hai — baaki riwaaj hai, te riwaaj maanan layi ohnu science kehn di lod nahi.",
    sections: [
      {
        h: "Pehlan imaandari: eh module patla hai",
        body: [
          "Is poore module vich sirf do cheezan saboot ne: ki pehla asar bahut tez banda hai, te ki ik numaaya khasiyat baaki gair-mutaliq faisleyan te vi phail jaandi hai (halo).",
          "Baaki sab — kehri tameez, kehra lafz, kehra haath — local riwaaj hai. Riwaaj galat nahi hunda. Par ohnu psychology keh ke vechna galat hunda hai.",
          "So is sabak da maqsad tuhanu tameez sikhauna nahi — tuhanu eh sikhauna hai ki kehri gall nu kinna weight dena hai.",
        ],
      },
      {
        h: "Jo tez hunda hai, oh tuhade bolan ton pehlan hunda hai",
        body: [
          "Willis te Todorov (2006): shakal ton trait judgments lagbhag 100 ms vich bann jaande ne, te zyada time milan naal aksar sirf yakeen vadhda hai, sahi hona nahi.",
          "Ambady te Rosenthal (1992) di meta-analysis: 5 minute ton chhote 'thin slices' interpersonal nateeje lagbhag r = .39 te dassde ne, te zyada der dekhan naal andaza behtar nahi hoya.",
          "Matlab: grooming, chehre da bhav, haath da tareeka, eh sab tuhade pehle vaak ton pehlan padh lia janda hai. Eh koi insaaf di gall nahi, eh ik haqeeqat hai.",
        ],
      },
      {
        h: "Halo: ik thandi tone poori file nu thanda kar dindi hai",
        body: [
          "Nisbett te Wilson (1977): ik numaaya khasiyat, jive narm ja thandi tone, ohna cheezan de faisle vi badal dindi hai jinnu lok alag-alag napan da daava karde ne. Te banda is amal ton bekhabar rehnda hai.",
          "Tuhade kamm vich iska matlab eh hai: thandi pehli mulaqat baad vich tuhadi keemat te bharose de faisle nu vi rangdi hai — bhaave oh buyer sach-much samajhda hove ki oh sirf rate dekh reha hai.",
          "Is layi sasti signal-galtiyan theek karna faida dinda hai. Par ohda matlab eh nahi ki tameez tuhada character dassdi hai.",
        ],
      },
      {
        h: "India/Punjab vaale riwaaj (CONVENTION)",
        body: [
          "Dena, laina te chhoona sajje haath naal — khabba haath kai thaan na-paak maania janda hai. Eh riwaaj hai, saboot nahi.",
          "Titles te honorifics: 'ji' lagauna, surname naal bulauna, jadon tak agla khud pehle naam te na bulaave. Jhappi sirf nede de parivaar te doston layi, ohi umar te ohi gender vich zyada aam.",
          "Eh gallan Punjab de har ghar vich ikko jehiyan nahi. Apne trade vich kehriyan asal vich maayne rakhdiyan ne, oh tuhanu khud chunna painda hai.",
        ],
      },
    ],
    points: [
      { text: "Shakal ton trait judgments ~100 ms vich bann jaande ne; zyada time aksar sirf yakeen vadhaunda hai, accuracy nahi.", ground: "evidence" },
      { text: "5 minute ton chhote thin slices interpersonal nateeje ~r = .39 te dassde ne, te lambi nigrani ne behtar nahi dassia.", ground: "evidence" },
      { text: "Halo: ik numaaya khasiyat gair-mutaliq faisleyan nu badal dindi hai, te banda ohnu mehsoos nahi karda.", ground: "evidence" },
      { text: "Dena, laina te chhoona sajje haath naal; 'ji' te surname jadon tak pehle naam di ijaazat na mile.", ground: "convention" },
      { text: "Jhappi sirf nede de parivaar/doston layi, aam tor te ohi umar te gender vich.", ground: "convention" },
      { text: "Apne trade layi teen asal tameezan chuno te baaki nu riwaaj maan ke chhadd do.", ground: "practice" },
    ],
    example: {
      title: "Fabric sample, sajja haath, te 'Sharma ji'",
      story:
        "Oh ik vadde umar de buyer nu kapde da sample dindi hai — sajje haath naal. Bulaundi hai 'Sharma ji', te jhappi nahi paundi. Hun imaandari naal: is vichon kisi cheez ne eh nahi saabit kita ki oh changi insaan hai ja ohda kamm vadhia hai. Jo hoya oh sirf enna hai ki ik thandi padhat bani hi nahi, te halo research mutabik ohi thandi padhat baad vich ohde rate te delivery te vi lagg jaandi. Ohne apna character nahi dikhaya; ohne ik sasti galti nahi kitti.",
    },
    myths: [
      "'Tameez banda de sanskaar ja character dassdi hai' — ehde layi koi retrieved saboot nahi. Tameez signal hai, character da saboot nahi.",
      "'Majboot handshake majboot dimaag di nishani hai', eh folklore hai; saade kol kise vi aisi dawe da saboot nahi.",
      "'Pehla asar banan vich 7 second lagde ne' — napia gaya data 100 ms da hai, te oh second vaala number kisi retrieved research vichon nahi aaya.",
    ],
    mistakes: [
      "Tameez nu psychology da libaas pehna ke pesh karna.",
      "Apne ghar de riwaaj nu poore Punjab da riwaaj maan lena.",
      "'Jadon confident ho javangi tadon theek karangi', jadki eh sasti galtiyan 100 ms vich tai ho jaandiyan ne.",
    ],
    practice: {
      title: "RIWAAJ te SABOOT, do column",
      minutes: 20,
      steps: [
        "Panne te do column banao: RIWAAJ te SABOOT.",
        "Bachpan ton sikhiyan 12 tameezan likho — jo vi yaad aundiyan ne, chhotiyan vi. Har ik nu imaandari naal ikko column vich paao. (Ishara: zyadatar RIWAAJ vich jaanniyan ne, te eh theek hai.)",
        "RIWAAJ column vichon oh 3 chuno jo tuhade apne kamm vich sach vich farak paundiyan ne — buyer, supplier ja ustad naal.",
        "Un 3 layi ik-ik line vich oh asal harkat likho jo karni hai: kehra haath, kehra lafz, kado. Dhundla nahi — 'sajje haath naal, dono haathan naal nahi'.",
        "Panne de hethan ik line: 'Eh riwaaj hai, mera character nahi.' Panna almaari vich rakh do.",
      ],
    },
    check: [
      {
        q: "Thin slices (5 minute ton ghat) di aukat predictive accuracy lagbhag kinni hai, te zyada der dekhan naal ki hunda hai?",
        options: [
          "r ≈ .90, te zyada der naal behtar hundi hai",
          "Bilkul zero",
          "Sirf teacher-student te laagu hundi hai",
          "r ≈ .39, te zyada der dekhan naal behtar nahi hoyi",
        ],
        answer: 3,
        why: "Ambady & Rosenthal di meta-analysis vich aukat r ≈ .39 si, te lambi nigrani ne behtar nahi dassia. Eh asar sirf teachers tak seemit nahi si.",
      },
      {
        q: "'Majboot handshake majboot character di nishani hai', eh gall kehde khaane vich paindi hai?",
        options: [
          "Saboot",
          "Folklore — saade kol ehda koi retrieved saboot nahi",
          "Indian convention",
          "Halo research da nateeja",
        ],
        answer: 1,
        why: "Eh na saboot hai te na koi Indian riwaaj. Eh ik mashhoor kahani hai jisda koi research base saade kol nahi.",
      },
    ],
    sources: [
      { label: "Willis & Todorov (2006), First Impressions: Making Up Your Mind After a 100-Ms Exposure to a Face", url: "https://pubmed.ncbi.nlm.nih.gov/16866745/" },
      { label: "Ambady & Rosenthal (1992), Thin Slices of Expressive Behavior (meta-analysis)", url: "https://typeset.io/pdf/thin-slices-of-expressive-behavior-as-predictors-of-3cie3zu256.pdf" },
      { label: "Nisbett & Wilson (1977), The Halo Effect", url: "https://deepblue.lib.umich.edu/bitstream/handle/2027.42/92158/TheHaloEffect.pdf?sequence=1" },
      { label: "The Cultural Atlas (SBS), Indian Culture — Greetings", url: "https://theculturalatlas.org/indian-culture/indian-culture-greetings" },
    ],
  },
  {
    id: "etiquette-mehmaan-te-mez",
    module: "etiquette",
    title: "Mehmaan te mez",
    minutes: 7,
    after: "Oh client ja supplier nu ghar ja café vich bitha sakdi hai bina eh sochey ki 'main theek kar rahi haan ja nahi'.",
    why: "India vich kamm da rishta mehmaan-nawaazi ton shuru hunda hai, te eh tuhade kol pehlan hi hai. Ohnu sahi tareeke naal vartna sab ton sasta warmth signal hai.",
    sections: [
      {
        h: "Mehmaan-nawaazi ik riwaaj hai, te uchi darje da",
        body: [
          "Punjab te baaki India vich mehmaan di sewa uchi darje da vivhaar maania janda hai. Chaa ja khaana bilkul mana kar dena aksar 'doori' vaang padhia janda hai.",
          "Dena te laina sajje haath naal. Vadde umar vaaleyan nu honorific te 'ji' naal bulauna.",
          "Eh saara hissa riwaaj hai. Koi study eh nahi dassdi ki chaa naal sauda hunda hai. Par eh tuhade bazaar di zabaan hai, te zabaan na bolan da apna kharcha hunda hai.",
        ],
      },
      {
        h: "Business khaana: kamm da hissa",
        body: [
          "India layi business culture guides eh dassde ne ki business khaana aam hai te rishta banan di gall sauda hon ton pehlan aundi hai.",
          "Ohi guides handshake nu professional mahaul vich aam dassde ne, te namaste nu ik qubool te barabar da badal dassde ne.",
          "Dubara: eh guides ne, studies nahi. Ohna nu local riwaaj vaang padho, qanoon vaang nahi.",
        ],
      },
      {
        h: "Is module da ikko saboot: warmth",
        body: [
          "Fiske, Cuddy, Glick te Xu (2002): lok dooje nu do mukh dimension te sort karde ne — warmth te competence. Competence maani hoyi status naal chaldi hai, te warmth maani hoyi (gair-)mukabla naal.",
          "Fiske (2018) da nukta: warmth bunyadi hai kyunki niyat (intent) hi dassdi hai ki agla banda ki karega.",
          "Mehmaan-nawaazi sab ton sasta warmth signal hai jo tuhade kol pehlan hi maujood hai. Ehi wajah hai ki chaa pehlan te rate baad vich.",
        ],
      },
      {
        h: "Par mehmaan-nawaazi vich kamm na doobo",
        body: [
          "Dooja khatra ulta hai: enni der tak sewa chaldi rehndi hai ki asal gall kitte reh hi jaandi hai.",
          "Chhota niyam: pehla cup sewa da, dooja cup kamm da. Pehlan hi tai kar lo ki kehra vaak kamm shuru karega.",
          "Te ending da sabak yaad rakho: agla banda aksar mukaun layi tuhade naalon pehlan tayyar hunda hai.",
        ],
      },
    ],
    points: [
      { text: "Warmth te competence do mukh dimension ne jinna te lok dooje nu sort karde ne; warmth bunyadi hai kyunki niyat behaviour dassdi hai.", ground: "evidence" },
      { text: "Punjab/India vich mehmaan di sewa uchi darje da vivhaar hai; chaa ja khaana bilkul mana karna doori vaang padhia janda hai.", ground: "convention" },
      { text: "Dena te laina sajje haath naal; vadde umar vaaleyan nu honorific te 'ji'.", ground: "convention" },
      { text: "India layi business guides dassde ne ki business khaana aam hai, te rishta sauday ton pehlan aunda hai; handshake aam te namaste qubool badal.", ground: "convention" },
      { text: "Pehla cup sewa da, dooja cup kamm da — pehlan tai kar lo kehra vaak kamm shuru karega.", ground: "practice" },
    ],
    example: {
      title: "Amritsar ton supplier ghar aaya",
      story:
        "Supplier Amritsar ton aaya hai te oh pehlan rate di gall karan lag payi si — ohnu lagda si ki 'professional' ehi hunda hai. Is vaari oh pehlan chaa poochdi hai, sajje haath naal dindi hai, 'ji' naal gall kardi hai, te pehle cup tak sauday da zikar nahi kardi. Dooja cup aunde hi oh ohi vaak boldi hai jo pehlan ton tai si: 'Hun order di gall kar laiye?' Research sirf enna dassdi hai ki warmth ik mukh dimension hai te oh bhaari weight rakhdi hai — baaki sab riwaaj hai. Par gall shuru thandi padhat ton nahi, narm padhat ton hoyi.",
    },
    myths: [
      "'Western dining etiquette (fork da order, napkin folding) professionalism di nishani hai' — ehde layi koi retrieved saboot nahi, te tuhade bazaar vich ohda koi kamm vi nahi.",
      "'Pehlan kamm, baad vich chaa, ehi professional hai' — India layi business guides ulta dassde ne: rishta sauday ton pehlan aunda hai. (Eh riwaaj hai, saboot nahi.)",
    ],
    mistakes: [
      "Kisi vi mehmaan-nawaazi ton pehlan rate di gall shuru kar dena.",
      "Western dining rules import kar ke ohnu professionalism da naam dena.",
      "Enni der sewa karna ki kamm di gall hi reh jaave.",
    ],
    practice: {
      title: "Darwaze ton kamm tak: 8 kadam",
      minutes: 20,
      steps: [
        "Panne te 1 ton 8 tak ginti likho. Eh tuhada 'client ghar aaya' da standard sequence hai — darwaze ton lai ke kamm di pehli gall tak.",
        "Har number de agge oh asal Punjabi vaak likho jo tusi bologe. Vichaar nahi, vaak. Jive '1. Sat Sri Akal ji, andar aao.'",
        "Kadam 7 ja 8 te oh vaak likho jo kamm shuru karda hai — ohnu gol ghero. Ehi oh vaak hai jo aksar reh janda hai.",
        "Kadam 1 ton 4 tak asli darwaze kol khade ho ke uchi bolo. Do vaari. (Ghar vich koi hor hai taan vi theek — tusi sirf apne vaak bol rahe ho.)",
        "Panne nu modh ke us jagah rakho jithe tusi mehmaan nu bithaunde ho. Agli vaari ohnu padhan di lod nahi paini chahidi, par pehli do vaari paindi hai.",
      ],
    },
    check: [
      {
        q: "Mehmaan-nawaazi sab ton pehlan kehra signal dindi hai?",
        options: [
          "Warmth",
          "Competence",
          "Ameeri",
          "Kujh nahi",
        ],
        answer: 0,
        why: "Fiske et al. de do dimensions vich eh warmth vaali hai — niyat da signal. Competence status naal chaldi hai, te oh vakhre tareeke naal dikhani paindi hai.",
      },
      {
        q: "Is sabak vich kehri gall riwaaj hai te kehri saboot?",
        options: [
          "Dono saboot ne",
          "Riwaaj: warmth/competence. Saboot: sajja haath",
          "Dono riwaaj ne, koi saboot nahi",
          "Riwaaj: sajja haath, chaa, 'ji'. Saboot: warmth te competence do mukh dimension hona",
        ],
        answer: 3,
        why: "Fiske et al. da warmth/competence model research hai. Sajja haath, chaa te 'ji' local riwaaj ne — maanan laayak, par studies da nateeja nahi.",
      },
    ],
    sources: [
      { label: "Fiske, Cuddy, Glick & Xu (2002), A Model of (Often Mixed) Stereotype Content", url: "https://leeds-faculty.colorado.edu/dahe7472/Fiske-et-al-2002.pdf" },
      { label: "Fiske (2018), Stereotype Content: Warmth and Competence Endure", url: "https://journals.sagepub.com/doi/full/10.1177/0963721417738825" },
      { label: "The Cultural Atlas (SBS), Indian Culture — Greetings", url: "https://theculturalatlas.org/indian-culture/indian-culture-greetings" },
      { label: "U.S. International Trade Administration, India Country Commercial Guide — Business Travel", url: "https://www.trade.gov/country-commercial-guides/india-business-travel" },
      { label: "West Yorkshire Combined Authority, Understanding Business Culture in India", url: "https://www.westyorks-ca.gov.uk/resources/understanding-business-culture-in-india" },
    ],
  },
  {
    id: "etiquette-phone-te-whatsapp",
    module: "etiquette",
    title: "Phone te WhatsApp di tameez",
    minutes: 7,
    after: "Oh client nu aise message likhdi hai jo professional lagde ne par akkad vaale nahi.",
    why: "Tuhada zyadatar business ik screen te chalda hai. Ik message di shakal baad vich tuhade rate te bharose de faisle nu vi rangdi hai, te eh theek karna muft hai.",
    sections: [
      {
        h: "Text vich vi ohi do niyam chalde ne",
        body: [
          "Gall mukaun vaali research dassdi hai ki lok andaza nahi laga sakde ki agla kado rukna chahunda hai. Text vich iska matlab: lamba monologue bhejan naalon ik saaf sawaal naal mukauna behtar hai.",
          "Sawaalan vaali research dassdi hai ki follow-up sawaal pasand vadhaunde ne. Text vich iska matlab: har message da ant ik sawaal te hove, takeh thread zinda rahe te agle nu jawab dena aasaan hove.",
          "Do niyam, bas: chhota rakho, te sawaal te mukaao.",
        ],
      },
      {
        h: "Halo screen te vi chalda hai",
        body: [
          "Nisbett te Wilson da nateeja ethe vi laagu hai: ik numaaya kharab signal baaki gair-mutaliq faisleyan nu vi badal dinda hai.",
          "Message vich oh signal kee hunda hai? Koi salaam nahi, naam nahi, te ik lambi deewar vaang text. Agla banda ohnu 'jaldi vich' ja 'laaparvah' padhda hai.",
          "Te fer ohi padhat tuhadi delivery te rate te vi lagg jaandi hai — bina agle nu pata laggey ki oh aisa kar reha hai.",
        ],
      },
      {
        h: "Chaar line da template",
        body: [
          "Pehli line: salaam te naam. 'Sat Sri Akal, Sharma ji.' Dooji: ki ho chukka hai. Teeji: tuhanu agle ton ki chahida. Chauthi: ik sawaal jisda jawab chhota hai.",
          "Char lineaan ton vadh na jao. Je zyada dassna hai, photo ja file bhejo — text nu lamba na karo.",
          "Char message bhejan di thaan ik bhejo. Har notification ik vaddhvaan kharcha hai jo agla tuhade khaate vich likhda hai.",
        ],
      },
      {
        h: "Riwaaj te jo riwaaj vi nahi",
        body: [
          "Riwaaj: 'ji' lagauna, surname naal bulauna jadon tak pehle naam di ijaazat na mile. Voice note vadde umar vaaleyan te clients nu Punjab vich kaafi qubool ne, par ehde bare koi research saade kol nahi, so ehnu riwaaj hi samjho.",
          "Te kujh gallan na riwaaj ne na saboot, oh sirf internet di kahaniyan ne. Ohna nu agle hisse vich naam lai ke chhaddia gaya hai.",
          "Jo tuhade khaas clients naal chalda hai, ohnu dekho te likh lo. Tuhada apna record kise blog naalon behtar guide hai.",
        ],
      },
    ],
    points: [
      { text: "Lok andaza nahi laga sakde ki agla kado rukna chahunda hai, so text chhota rakho te sawaal te mukaao.", ground: "evidence" },
      { text: "Follow-up sawaal pasand vadhaunde ne; message da ant ik saaf sawaal te hona thread nu zinda rakhda hai.", ground: "evidence" },
      { text: "Halo: ik numaaya kharab signal (salaam nahi, naam nahi, text di deewar) gair-mutaliq faisleyan nu vi rang dinda hai.", ground: "evidence" },
      { text: "'Ji' te surname jadon tak pehle naam di ijaazat na mile; voice notes Punjab vich qubool ne par ohda koi evidence base nahi.", ground: "convention" },
      { text: "Chaar line da template: salaam + naam / ki ho chukka / ki chahida / ik sawaal.", ground: "practice" },
      { text: "Chaar message di thaan ik bhejo; zyada jaankari photo ja file vich paao.", ground: "practice" },
    ],
    example: {
      title: "Ik message, do shaklan",
      story:
        "Pehli shakal: 'Hello mam work ready plz check.' Na salaam, na naam, na eh pata ki kee ready hai, na koi sawaal. Agle nu jawab dena painda hai ki 'kehra kamm?', te halo research mutabik oh laaparvahi di padhat ohde rate te bharose te vi laggdi hai. Dooji shakal: 'Sat Sri Akal, Sharma ji. Tuhada order ready hai — 3 photos attach kitte ne. Delivery Friday ja Monday, kehra theek rahega?' Salaam te naam, ki ho chukka, ki attach hai, te ik sawaal jisda jawab ik lafz vich hai. Ohi kamm, ohi waqt, ohi banda, sirf shakal badli.",
    },
    myths: [
      "'5 minute vich reply na kito taan unprofessional lagoge' — ehde layi koi retrieved saboot nahi.",
      "'Clients naal kade emoji na vartho' — ehde layi vi koi retrieved saboot nahi; eh sirf internet di raay hai.",
      "'Dobara message karna desperate lagda hai' — ehda vi koi evidence base saade kol nahi.",
    ],
    mistakes: [
      "Na salaam, na naam — seedha kamm di gall.",
      "Chaar message bhejna jithe ik kaafi si.",
      "Bina sawaal de mukauna, jisde naal thread othe hi mar janda hai.",
    ],
    practice: {
      title: "Pichhle panj message, naviyan chaar line",
      minutes: 20,
      steps: [
        "Phone kholo te apne pichhle 5 bheje hoye client message padho. Kujh badalna nahi, sirf padhna.",
        "Kaagaz te har ik nu dubara likho, chaar line de template vich: (1) salaam + naam, (2) ki ho chukka hai, (3) mainu ki chahida, (4) ik sawaal jisda jawab chhota hove.",
        "Har naye message nu check karo: kee koi line kattki ja sakdi hai? Je haan, katt do. Chhota behtar hai.",
        "Khaali panne te sirf template di chaar line likho, bina kisi client de naam de. Ehi oh panna hai jo rakhna hai.",
        "Panna phone de cover vich ja mez te rakho. Agle 5 message is template ton likhne ne, fer eh yaad ho jaayega.",
      ],
    },
    check: [
      {
        q: "Client nu message da ant kis te hona chahida?",
        options: [
          "Maafi te",
          "Ik saaf sawaal te",
          "Kujh vi nahi, bas jaankari",
          "Ik lambi wajah te",
        ],
        answer: 1,
        why: "Sawaal thread nu zinda rakhda hai te agle layi jawab dena aasaan banaunda hai, ohi asar jo follow-up sawaalan vich dikhia si.",
      },
      {
        q: "'Clients naal kade emoji na vartho', eh gall kithe baithdi hai?",
        options: [
          "Eh evidence-based hai",
          "Eh Indian riwaaj hai",
          "Eh folklore hai — saade kol ehda koi retrieved saboot nahi",
          "Eh Fiske et al. vichon aayi hai",
        ],
        answer: 2,
        why: "Na eh koi study hai, na koi local riwaaj. Jo research hai oh message di lambai te sawaal bare hai, emoji bare nahi.",
      },
    ],
    sources: [
      { label: "Mastroianni, Gilbert, Cooney & Wilson (2021), Do Conversations End When People Want Them To? (PNAS)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7958231" },
      { label: "Huang, Yeomans, Brooks, Minson & Gino (2017), Question-Asking Increases Liking", url: "https://www.hks.harvard.edu/centers/cpl/publications/it-doesnt-hurt-ask-question-asking-increases-liking" },
      { label: "Nisbett & Wilson (1977), The Halo Effect", url: "https://deepblue.lib.umich.edu/bitstream/handle/2027.42/92158/TheHaloEffect.pdf?sequence=1" },
      { label: "The Cultural Atlas (SBS), Indian Culture — Greetings", url: "https://theculturalatlas.org/indian-culture/indian-culture-greetings" },
    ],
  },
];
