// Part C of "Personal Development & Personality Mastery": modules 10-13.
// Written by hand from a retrieved-research brief (Dec 2026). Roman Punjabi.
// Har point utte likheya hai ki oh research hai, riwaaj hai, ja sirf tajurba (practice).

import type { GrowthLesson } from "./types";

export const LESSONS_C: GrowthLesson[] = [
  // ───────────────────── Module 10: Apna rang te personality ─────────────────────
  {
    id: "aura-big-five",
    module: "aura",
    title: "Aura nahi — Big Five: personality da asli naksha",
    minutes: 8,
    after: "Oh apni personality nu research wale dhang naal bayaan kar sakdi hai, te type-wale label chhadd dindi hai.",
    why: "Jado tak oh apne aap nu 'introvert type' samajhdi hai, oh har naven kamm ton pehlan hi haar maan laindi hai. Type koi cheez nahi hundi — paimaane (scales) hunde ne, te paimaane te jagah badaldi hai.",
    sections: [
      {
        h: "'Aura' da koi matlab nahi",
        body: [
          "Aura, energy, vibration, magnetism — ehna shabdan da science vich koi referent nahi. Matlab: eh koi aisi cheez nahi jis nu napeya ja sake, ja jisnu kise study ne labheya hove. Jado koi kehnda hai 'tuhadi energy changi nahi', oh asal vich apni pasand-napasand da gall kar riha hai, koi maap nahi dass riha.",
          "Is khaali jagah vich do cheezan rakho jinhan de piche saboot hai. Pehli: traits — yaani personality de oh hisse jo mahine te saal tak kaafi tike rehnde ne. Dooji: pehla asar — oh jo nave bande de saamne pehle second vich pad jaanda hai (module 13).",
          "Is lesson vich sirf pehli cheez: traits. Behaviour de tareeke module 09 te 13 vich ne — ethe sirf naksha samajhna hai.",
        ],
      },
      {
        h: "Big Five: paanch paimaane",
        body: [
          "Jo structure research vich sab ton vadh vartya gaya hai, oh Five-Factor Model hai — Big Five. Personality badalan wali saari vaddi literature inhan paanch domains de aas-paas banaai gayi hai.",
          "Paanch: Openness (navi gall te navi soch layi khulla-pan), Conscientiousness (jimmewari, kamm pura karna), Extraversion (bahar nu muhda, lokan vich urja), Agreeableness (narmi, saath dena), te Neuroticism / Emotional Stability (jazbaati utraa-chadhaav).",
          "Zaroori gall: eh dabbe nahi, lakeeran ne. Har bande di har paimaane te ik jagah hundi hai — ucchi, vichkaar, ja nivvi. 'Main introvert haan' ik dabba hai; 'Main extraversion te thalle paase haan' ik jagah hai, te jagah hil sakdi hai.",
        ],
      },
      {
        h: "MBTI: kyun isnu faisle layi na varto",
        body: [
          "MBTI (oh chaar-akhhar wala test — INFJ, ESTJ) nu Pittenger (2005) ne 'Cautionary Comments Regarding the Myers-Briggs Type Indicator' vich saaf thukraaya. Sab ton vadda nuktaa: chaar hafte baad dubara test karan te lagbhag 35% lokan da chaar-akhhar wala type hi badal gaya si.",
          "Doosra nuktaa technical par asaan hai: MBTI lagataar chalan wali lakeer nu do dabbeyan vich kat dinda hai (tusi 'E' ho ja 'I'). Lakeer nu kattan naal predictive power ghatdi hai — yaani is naal eh theek-theek nahi dassya ja sakda ki koi kamm vich kiven karega.",
          "Imaandari naal: ik chhapi hoyi safaai vi maujood hai jo kehndi hai MBTI baaki personality tests ton ghat valid ja reliable nahi. Par retest te type badal jaana — oh gall khadi rehndi hai. Is layi app da niyam ik hi hai: type label nu kade selection, hiring, ja apne aap nu rokan layi na varto.",
        ],
      },
      {
        h: "Nal hi tin hor mashhoor galtiyan",
        body: [
          "Learning styles ('main visual learner haan'): Pashler et al. (2008) ne labheya ki jo interaction is theory layi zaroori hai ohda lagbhag koi saboot nahi, te learning-styles assessments nu vartan da koi theek aadhaar nahi.",
          "NLP: Witkowski (2010) ne 315 article chhaane, ISI-listed journals vichon 63 rakhe; 33 empirical studies vichon sirf lagbhag 18% ne NLP de daave da saath ditta.",
          "Growth mindset: Sisk et al. (2018) — 273 studies / 3,65,915 lok correlation layi te 43 intervention studies / 57,155 lok — dohan vich asar kamzor nikleya. Matlab eh nahi ki mehnat bekaar hai; matlab eh hai ki 'mindset badlo te sab badal jaayega' ik vadda daava hai jo data support nahi karda.",
        ],
      },
    ],
    points: [
      { text: "Personality da research-wala naksha Big Five hai — paanch paimaane, dabbe nahi. Apne aap nu dasso: 'main is paimaane te ethe haan', na ki 'main eh type haan'.", ground: "evidence" },
      { text: "MBTI nu selection ja assessment da tool na banao: chaar hafte baad lagbhag 35% da type badal gaya, te lakeer nu do dabbeyan vich kattan naal prediction kamzor ho jandi hai.", ground: "evidence" },
      { text: "Kise vi online quiz de nateeje nu maap (measurement) na samjho — oh manoranjan hai, data nahi.", ground: "practice" },
      { text: "Learning styles, NLP te growth-mindset interventions nu pakki science vaang na dohrao — tinnan da evidence kamzor hai.", ground: "evidence" },
      { text: "Apne aap nu adjectives naal nahi, behaviours naal likho ('pichhle mahine main 3 vaari pehlan message kita') — behaviour verify ho sakda hai, adjective nahi.", ground: "practice" },
    ],
    example: {
      title: "'Tu introvert hai, tu sales nahi kar sakdi'",
      story:
        "Simran nu ghar vich te ik business group vich vaar-vaar kiha gaya ki oh 'introvert type' hai, is layi client-facing kamm ohde layi nahi. Ohne ik app te test vi ditta te chaar akhhar aa gaye — te oh akhhar ohdi laggi hoyi muhar ban gaye. Nave naksha naal gall badal jandi hai: extraversion ik lakeer hai, dabba nahi; Pittenger de kamm mutabik oh chaar akhhar chaar hafte baad badal vi sakde ne; te traits intervention naal napi ja sakan wali hadd tak badalde ne (agla lesson). So sawal 'ki main introvert haan?' nahi, sawal eh hai: 'is hafte main kehra ik client call karangi?' Simran ne test wala kaagaz phaad ke ik kaagaz te paanch lakeeran vaah leeyan te har lakeer te apne pichhle mahine de do-do kamm likhe. Pehli vaari ohnu lageya ki oh ik report nahi, ik insaan hai.",
    },
    myths: [
      "'Aura', 'energy field', 'vibration', 'personal magnetism' — koi scientific referent nahi; research vich ehna da koi maap maujood nahi. Ehna di jagah traits te pehla asar rakho.",
      "'Mera MBTI type dassda hai main ki kar sakdi haan' — chaar hafte baad lagbhag 35% da type badal gaya; type nu selection ja self-limiting tool banauna galat hai.",
      "'Main visual/auditory learner haan' — learning styles layi loindi interaction da lagbhag koi saboot nahi.",
      "NLP (anchoring, eye-accessing cues) — 33 empirical studies vichon sirf ~18% ne daave da saath ditta.",
      "'Sirf mindset badlo' — 273 correlational te 43 intervention studies vich asar kamzor nikleya.",
    ],
    mistakes: [
      "Test de nateeje nu koshish na karan da bahana bana lena.",
      "Phone wale quiz nu maap samajh lena.",
      "Learning styles, NLP ja mindset de daave nu 'science kehndi hai' keh ke aage dassna.",
    ],
    practice: {
      title: "Paanch lakeeran, adjectives nahi",
      minutes: 20,
      steps: [
        "Kaagaz de upron thalle paanch naam likho: Openness, Conscientiousness, Extraversion, Agreeableness, Emotional Stability.",
        "Har naam de thalle do kamm likho jo pichhle ik mahine vich tusi SACH vich kite te jo us paimaane te ucche paase ne. Kamm likho — 'mehnti haan' nahi, balki 'mangalvaar nu 3 vaje tak order pack kar ditta'.",
        "Phir har naam de thalle do kamm likho jo us paimaane te nivve paase ne. Imaandari naal — eh koi imtihaan nahi.",
        "Har paimaane de agge ik shabd likho: 'theek hai' ja 'badalna hai'. Sirf ik nu 'badalna hai' likhan di ijazat hai.",
        "Aakhir vich ik vaak likho te uchhi aawaaz vich do vaari parho: 'Main koi type nahi haan. Main paanch lakeeran te ik jagah haan, te jagah hil sakdi hai.'",
        "Je ghar vich koi purana personality-test da nateeja peya hai, ohnu kaagaz de hethan rakh dyo — aglay lesson ton baad faisla karna ki ohda ki karna hai.",
      ],
    },
    check: [
      {
        q: "Simran nu ik app ne 'INFJ' dasseya. Research de hisaab naal is nateeje nu kiven lena chahida hai?",
        options: [
          "Pakka maap hai — ohde mutabik kamm chuno",
          "Thodi jaankari hai par faisle layi bharosa-layak nahi: chaar hafte baad ~35% da type hi badal jaanda hai",
          "Bilkul jhooth hai, personality di koi cheez napi hi nahi ja sakdi",
          "Sirf aurtan layi galat hai",
        ],
        answer: 1,
        why: "Pittenger da sab ton saaf nuktaa retest instability hai — chaar hafte baad lagbhag 35% da chaar-akhhar wala type badal gaya. Naal hi lakeer nu dabbeyan vich kattan naal prediction kamzor hundi hai. Par personality khud napi ja sakdi hai — Big Five paimaane naal.",
      },
      {
        q: "Inhan vichon kehri gall da evidence sab ton pukhta hai?",
        options: [
          "Har bande da ik learning style hunda hai",
          "NLP de eye-accessing cues kamm karde ne",
          "Growth-mindset intervention naal nateeje kaafi badal jande ne",
          "Personality di structure paanch vaddi trait domains vich sab ton changi tarah baithdi hai",
        ],
        answer: 3,
        why: "Big Five structure te hi saari vaddi trait-change literature khadi hai. Baaki tin — learning styles, NLP te mindset interventions — teenan da evidence vadde data vich kamzor nikleya.",
      },
    ],
    sources: [
      { label: "Pittenger: Cautionary comments on the MBTI (critique PDF)", url: "https://www.indiana.edu/~jobtalk/Articles/develop/mbti.pdf" },
      { label: "ERE: Alphabet soup — a cautionary note about using Myers-Briggs", url: "https://ere.net/articles/alphabet-soup-a-cautionary-note-about-using-myers-briggs" },
      { label: "Psychology Today: In defense of the Myers-Briggs (counterpoint)", url: "https://www.psychologytoday.com/za/blog/my-brothers-keeper/202002/in-defense-the-myers-briggs" },
      { label: "Roberts et al. (2017): Personality trait change through intervention", url: "https://pubmed.ncbi.nlm.nih.gov/28054797/" },
      { label: "Pashler et al. (2008): Learning styles — concepts and evidence", url: "https://pubmed.ncbi.nlm.nih.gov/26162104/" },
      { label: "Witkowski (2010): 35 years of research on NLP", url: "https://journals.pan.pl//Content/99775/PDF/11.pdf" },
      { label: "Sisk et al. (2018): Growth mind-sets — two meta-analyses", url: "https://pubmed.ncbi.nlm.nih.gov/29505339/" },
    ],
  },
  {
    id: "aura-personality-change",
    module: "aura",
    title: "Swabhaav badal sakda hai — par kinna te kiven",
    minutes: 8,
    after: "Oh saboot de aadhaar te maan laindi hai ki oh badal sakdi hai, te ohnu pata hai ki badlaav asal vich kis cheez naal aunda hai.",
    why: "'Main taan hun aisi hi haan' — eh vaak sab ton mehnga vaak hai. Data kehnda hai badlaav hunda hai, par ohdi raftaar te ohdi keemat dono pata hoan taan hi koshish tikdi hai.",
    sections: [
      {
        h: "Kinna badlaav, kinne time vich",
        body: [
          "Roberts et al. (2017) ne 207 studies nu ikatthe kita — intervention naal trait vich napeya gaya badlaav ausatan d = .37 reha, lagbhag 24 hafteyan vich. Sab ton vadh emotional stability badli, phir extraversion.",
          "Eh badlaav experimental te non-experimental dohan designs vich dohraaya gaya, non-clinical interventions vich vi dikheya, te follow-up te tikeya vi reha. Yaani eh sirf 'us vele changa lageya' wali gall nahi si.",
          "Lekhak di apni hi hoshiari wali gall app nu dohrauni chahidi hai: 'We're not saying personality dramatically reorganizes itself. You're not taking an introvert and making them into an extravert.' Matlab: badlaav asli hai, par thoda-thoda te lamma.",
        ],
      },
      {
        h: "Chaahna kaafi nahi — pura karna lazmi hai",
        body: [
          "Hudson & Fraley (2015): jinhan lokan ne kise Big Five trait te vadhan da maqsad likheya, ohna vich trait te trait-wale rozana de behaviour vich asal vadhaara dikheya. Par imaandari naal: oh study 135 undergraduates te si, te ik baad wali study (Robinson et al.) vich saal bhar vich change goals ne trait growth predict nahi kiti.",
          "Jo gall sab ton saaf hai oh Hudson et al. (2019) ton aayi: badlaav da asli lever follow-through hai. Hafte-wale behavioural challenges nu mannan TE pura karna trait growth naal judeya si; sirf chaahna nahi. Te jo challenges adhoore rahe, ohna da asar ulta lageya.",
          "Is layi niyam saada hai: challenge ona hi vadda rakho jinna pura ho jaave. Chhota te pura hoya challenge, vadde te adhoore challenge naalon behtar hai — ehi data kehnda hai.",
        ],
      },
      {
        h: "Behaviour likho, bhavna nahi",
        body: [
          "'Main hor himmat waali banangi' — eh verify nahi ho sakda. 'Is hafte main ik client nu bina discount de rate dassangi' — eh ho gaya ja nahi hoya, do vichon ik.",
          "Changa challenge tin shartan pura karda hai: (i) oh behaviour hai, feeling nahi; (ii) ik vaari baith ke ho jaanda hai; (iii) hafte de ant te saaf pata lag jaanda hai ki hoya ja nahi.",
          "Te challenge apne hi kamm vichon chuno — market, client, supplier. Jo kamm ohdi kamai naal judeya hai, oh hafte baad vi yaad rehnda hai.",
        ],
      },
      {
        h: "24 hafte da matlab ki hai",
        body: [
          "Jadon dose lagbhag 24 hafte hai, taan 2 hafte baad apne aap nu 'nahi badli' kehna data de khilaaf hai. 24 hafte matlab lagbhag chhe mahine — ik calendar te 24 khaane.",
          "Chhe mahine lambe lagde ne, par ehi ik cheez hai jo ohne pichhle chhe mahine vi guzaare ne, bas bina plan de. Farak sirf plan da hai.",
        ],
      },
    ],
    points: [
      { text: "Intervention naal trait badlaav asli hai: 207 studies vich ausatan d = .37, lagbhag 24 hafteyan vich; emotional stability sab ton vadh badli.", ground: "evidence" },
      { text: "Badlaav da lever follow-through hai: hafte-wale behavioural challenges pura karna trait growth naal judeya; sirf chaahna nahi.", ground: "evidence" },
      { text: "Adhoore challenge ulta asar kar sakde ne — is layi challenge chhota rakho taan ki pura hove.", ground: "evidence" },
      { text: "Har challenge nu behaviour vaang likho, bhavna vaang nahi: hoya / nahi hoya, do vichon ik jawaab banna chahida hai.", ground: "practice" },
      { text: "Challenge apne kamm vichon chuno (client, rate, deadline) — jo kamai naal judeya hai oh tikda hai.", ground: "practice" },
      { text: "Badlaav di ummeed 'puri personality badal jaayegi' nahi rakhni — khud lekhak kehnde ne ki introvert nu extravert nahi banaya ja riha.", ground: "evidence" },
    ],
    example: {
      title: "Aath hafte, aath challenge",
      story:
        "Simran nu client calls vich apni gall rakhni si. Pehla version eh si: 'Main hor bold banangi.' Do hafte baad ohnu pata hi nahi lageya ki kuch hoya ja nahi. Doosra version ohne challenge vaang likheya: hafta 1 — ik client nu rate dassna te khud ton discount di gall na chhedni; hafta 2 — deadline haan kehan ton pehlan ik clarifying sawal puchhna; hafta 3 — ik unpaid extra ton na kehna; hafta 4 — advance 50% mangna. Har hafte da ikko khaana: tick ja cross. Hafta 2 vich cross aaya, par ohne challenge chhota kita (sawal pehlan likh ke rakheya) te hafta 3 vich tick lag gaya. Chhe mahine baad asar oh nahi si jo motivational video vaada karde ne — par rate dassan vele ohdi aawaaz vich oh 'sorry' wala shabd nahi reha. Data vi ehi kehnda hai: pura kite gaye challenge hi badlaav predict karde ne, te dose chhe mahine de aas-paas hai.",
    },
    myths: [
      "'Swabhaav kade nahi badalda' — 207 studies vich intervention naal napeya gaya badlaav ausatan d = .37 reha te follow-up te tikeya vi.",
      "'21 din vich nawa insaan' — trait badlaav di napi hoyi dose lagbhag 24 hafte hai, 3 hafte nahi.",
      "'Apne aap nu samajh lao taan badlaav apne aap ho jaayega' — sirf samajhna ja chaahna trait growth predict nahi karda; pura kite gaye behaviour karde ne.",
    ],
    mistakes: [
      "Hafteyan vich poori personality badlan di ummeed rakhni — dose lagbhag 24 hafte hai.",
      "Change goal likh ke behaviour pura na karna.",
      "Challenge ona vadda rakhna ki oh pura hi na hove — data vich adhoora challenge ulta pai gaya.",
    ],
    practice: {
      title: "Aath hafte da challenge card",
      minutes: 20,
      steps: [
        "Pichhle lesson wale kaagaz vichon oh ikko paimaana chuno jis de agge tusi 'badalna hai' likheya si.",
        "Ohde layi aath challenge likho, 1 ton 8 tak number laa ke. Har ik: behaviour hove, ik baithak vich ho jaave, te hafte de ant te 'hoya/nahi hoya' saaf hove.",
        "Har challenge nu uchhi aawaaz vich parho te puchho: 'ki eh is hafte sach vich ho jaayega?' Je shak hai, ohnu chhota kar dyo — adha kar dyo, par kato nahi.",
        "Kaagaz de piche aath khaane vaaho, te ohna de naal ik hor lakeer: 'hafte da din' — oh ik din jis din tusi tick lagaaogi.",
        "Hafta 1 di tareekh likho. Sirf tareekh — tick abhi koi nahi.",
        "Card nu uthe tango jithe tusi kamm karde ho, mirror te nahi. Eh yaad-dihaani nahi, hisaab hai.",
      ],
    },
    check: [
      {
        q: "Do bandeyan ne likheya ki oh hor assertive banna chahunde ne. Research de hisaab naal kehde bande vich asal badlaav aun di sab ton vadh ummeed hai?",
        options: [
          "Jisne apna maqsad doston nu dasseya",
          "Jisne assertiveness te tin kitaaban padhiyan",
          "Jisne har hafte ik chhota behaviour challenge rakheya te oh pura kita",
          "Jisne apne aap nu rozana keha 'main assertive haan'",
        ],
        answer: 2,
        why: "Hudson et al. (2019) vich trait growth ohna vich dikheya jinhan ne challenges mannay TE pure kite. Chaahna, padhna ja dohrauna kaafi nahi niklya — te adhoore challenge ulta pai gaye.",
      },
      {
        q: "Chaar hafte koshish karan baad Simran nu lagda hai 'kuch nahi badleya, main aisi hi haan'. Is nateeje vich ki galat hai?",
        options: [
          "Napeya gaya badlaav lagbhag 24 hafteyan da hai — chaar hafte nateeja kadhan layi bahut thodde ne",
          "Badlaav sirf 20 saal di umar tak hi hunda hai",
          "Chaar hafte vich taan badlaav pura ho jaana chahida si",
          "Badlaav sirf therapy naal hi hunda hai",
        ],
        answer: 0,
        why: "Roberts et al. vich d = .37 wala badlaav lagbhag 24 hafteyan te napeya gaya si, te oh gradual si. Chaar hafte vich 'kuch nahi badleya' kehna dose ton pehlan nateeja kadhna hai.",
      },
    ],
    sources: [
      { label: "Roberts et al. (2017): Personality trait change through intervention", url: "https://pubmed.ncbi.nlm.nih.gov/28054797/" },
      { label: "Illinois News Bureau: interventions change personality for the better", url: "https://news.illinois.edu/counseling-antidepressants-change-personality-for-the-better-team-reports/" },
      { label: "Hudson & Fraley (2015): Volitional personality trait change", url: "https://pubmed.ncbi.nlm.nih.gov/25822032/" },
      { label: "Hudson et al. (2019): You have to follow through", url: "https://typeset.io/pdf/you-have-to-follow-through-attaining-behavioral-change-goals-3oykpf2x4a.pdf" },
      { label: "BPS Digest: merely desiring to alter your personality is not enough", url: "https://bps.org.uk/research-digest/merely-desiring-alter-your-personality-not-enough-and-may-backfire-unless-you-take" },
    ],
  },
  {
    id: "aura-acting-extraverted",
    module: "aura",
    title: "Thodi der khulh ke raho — par apna hisaab rakh ke",
    minutes: 7,
    after: "Oh ik hafte da 'hor khulh ke milna' wala experiment chala sakdi hai, te nateeja apne data ton padh sakdi hai.",
    why: "'Bas confident ban ja' da imaandaar version ehi hai: thodi der oh behaviour karo jo banna chahunde ho, te phir apna hi hisaab dekho. Par is te evidence mileya-julia hai — te oh vi pata hona chahida hai.",
    sections: [
      {
        h: "Do studies, do vakh nateeje",
        body: [
          "Jacques-Hamilton, Sun & Smillie (2019) ne rozana di zindagi vich 'extravert vaang behave karo' da randomised controlled trial kita. Ausatan asar positive si — par introverts nu faida hunda nahi dikheya, te ho sakda hai ki ohna nu well-being di keemat vi payi hove.",
          "Margolis & Lyubomirsky (2020), n = 131, nu eh pakka saboot nahi mileya ki introverts nu nuksaan hunda hai. Do studies apas vich sehmat nahi — te app nu eh saaf kehna chahida hai.",
          "Dovein paase de lekhak vajahan dasde ne: ik hafte vich navi gall da apna hi mazaa hunda hai, te Lyubomirsky da apna khayaal hai ki mahine bhar baad introverts thakk vi sakde ne. Yaani choti muddat te lamba asar vakh ho sakda hai.",
        ],
      },
      {
        h: "Is layi eh prescription nahi, experiment hai",
        body: [
          "Jadon do changiyan studies apas vich na milan, taan imaandaar rasta ik hi hai: isnu apne te chalaya gaya ik chhota experiment samjho, na ki ilaaj.",
          "Experiment da matlab: ik hafta, roz ik hi chhoti cheez, te do cheezan di tracking — nateeja (ki mileya) TE keemat (kinni urja laggi). Sirf nateeja likho taan tuhanu keemat kade nahi dikhegi.",
          "Te experiment da matlab eh vi hai ki rokan di ijazat hai. Je hafte de ant te urja da hisaab nateeje naalon mehnga baith reha hai, taan band karna haar nahi — oh nateeja hai.",
        ],
      },
      {
        h: "'Fake it till you make it' da sachcha te jhootha version",
        body: [
          "Jhootha version: oh mehsoos karan da natak karo jo tusi mehsoos nahi kar rahe. Eh suppression hai, te suppression di keemat napi hoyi hai — bahar da expression ghat ho jaanda hai par andar di feeling ghat nahi hundi, te yaad-dasht te vi asar painda hai; habitual suppression kharab interpersonal functioning naal judeya hai.",
          "Sachcha version: oh behaviour karo jo tusi banna chahunde ho, te phir nateeja check karo. Ehi gall trait-change data naal milde hai — pura kite gaye behaviour challenges — te ehi 'acting extraverted' wale trials vich test hoyi si.",
          "Farak yaad rakhan da tareeka: ghabraahat nu chhupauna suppression hai; ghabraahat de bawajood pehla message bhejna behaviour hai.",
        ],
      },
    ],
    points: [
      { text: "'Extravert vaang behave karo' da asar ausatan positive mileya, par ik RCT vich introverts nu faida nahi dikheya te keemat vi pai sakdi hai — dooji study is naal sehmat nahi. Mileya-julia evidence.", ground: "evidence" },
      { text: "Is nu ik hafte da apna experiment banao, prescription nahi: roz ik chhoti shuruaat, te har shaam nateeja TE urja dono likho.", ground: "practice" },
      { text: "Sirf nateeja track karna galti hai — keemat (urja) na napo taan tuhanu pata hi nahi lagega ki eh tareeka tuhade layi chalda hai ja nahi.", ground: "evidence" },
      { text: "'Fake it till you make it' da defensible matlab: oh behaviour karo jo banna chahunde ho te nateeja parkho. Bhavna da natak karna suppression hai, te ohdi keemat napi hoyi hai.", ground: "evidence" },
      { text: "Hafte de ant te rokan di ijazat apne aap nu pehlan hi likh ke dyo — experiment da nateeja 'band kar ditta' vi ho sakda hai.", ground: "practice" },
    ],
    example: {
      title: "Satt din, satt lakeeran",
      story:
        "Simran ne ik hafte da experiment likheya: roz market vich ik gall-baat khud shuru karni — bas ik — te do follow-up sawal puchhne. Har shaam ohne tin cheezan likhiyan: main ki shuru kita, urja 10 vichon kinni bachi, te koi kamm di gall nikli ja nahi. Din 1 te 2 te urja 4 si te kuch nahi nikleya. Din 4 te ik dukaandaar ne ohnu doosri dukaan da naam dasseya — pehla asli nateeja. Din 6 te urja 7 si, te ohnu khud hairaani hoyi. Hafte de ant te ohne apna hi data padheya: 7 vichon 5 din thakaan reh gayi, par 2 kamm de contact nikle. Nateeja ohne eh kadheya — roz nahi, hafte vich do din. Eh guru da niyam nahi, ohda apna data hai. Te do studies de na milan da matlab vi ehi hai: ohnu apna jawaab khud kadhna si.",
    },
    myths: [
      "'Hor extravert ban jao, sab theek ho jaayega' — ik RCT vich introverts nu faida nahi dikheya te well-being di keemat pai sakdi hai; dooji study sehmat nahi. Eh prescription nahi, mileya-julia evidence hai.",
      "'Fake it till you make it' da natak-wala version — bhavna chhupauna suppression hai: bahar da expression ghatda hai, andar di feeling nahi, te yaad-dasht te asar painda hai.",
    ],
    mistakes: [
      "'Act extraverted' nu pakka ilaaj samajh lena.",
      "Sirf nateeje napne te urja di keemat na napni.",
      "Behaviour badalan (jo chalda hai) te bhavna da natak karan (jo mehnga hai) nu ik samajh lena.",
    ],
    practice: {
      title: "Satt din da tracking sheet",
      minutes: 20,
      steps: [
        "Kaagaz nu chaar kalaman vich vaaho: Din / Main ki shuru kita / Urja 10 vichon / Koi kamm di gall nikli?",
        "Satt kataaran banao, te upper hafte di shuru di tareekh likho.",
        "Ohdon ikko behaviour chuno jo roz dohraaya ja sake — jive 'ik banda, do follow-up sawal'. Ohnu sheet de upper likho.",
        "Sheet de thalle do lakeeran likho: 'Je urja lagataar 4 ton thalle rahi taan main eh hafte de ant te band karangi' te 'Band karna haar nahi, nateeja hai.'",
        "Aj da kataar hune bharo — je aj kuch nahi kita taan ohi likho, kataar khaali na chhaddo.",
        "Aakhir vich uchhi aawaaz vich ik vaak bolo: 'Main hafte de ant te apna data padhangi, kise guru da nahi.'",
      ],
    },
    check: [
      {
        q: "Simran satt din 'hor khulh ke milna' wala experiment chalaundi hai te sirf eh likhdi hai ki kinne contact bane. Is tracking vich sab ton vaddi kami ki hai?",
        options: [
          "Oh urja di keemat nahi napdi — te ehi oh cheez hai jis te do studies apas vich sehmat nahi",
          "Satt din bahut ghat ne, 24 hafte chahide ne",
          "Ohnu contact ginne hi nahi chahide",
          "Ohnu kise hor ton rating lainni chahidi si",
        ],
        answer: 0,
        why: "Ik RCT vich introverts nu faida nahi dikheya te well-being di keemat da shak uthheya; dooji study sehmat nahi hoyi. Jadon evidence mileya-julia hove, taan faisla apne data ton hunda hai — te us data vich nateeje de naal urja di keemat vi hona lazmi hai.",
      },
      {
        q: "'Fake it till you make it' da kehra roop evidence naal milda hai?",
        options: [
          "Ghabraahat nu chhupa ke confident mehsoos karan da natak karna",
          "Jo banna chahunde ho oh behaviour karna te phir nateeja parkhna",
          "Apne aap nu rozana dohrauna ki tusi badal gaye ho",
          "Mirror de saamne power pose karna",
        ],
        answer: 1,
        why: "Behaviour-pehlan wala roop hi oh hai jo trait-change te acting-extraverted dovein jagah test hoya. Bhavna da natak suppression hai: expression ghatda hai, feeling nahi, te yaad-dasht te asar painda hai.",
      },
    ],
    sources: [
      { label: "Jacques-Hamilton, Sun & Smillie (2019): costs and benefits of acting extraverted (RCT)", url: "https://bps.org.uk/research-digest/act-more-extravert-intervention-has-wholly-positive-benefits-many" },
      { label: "Margolis & Lyubomirsky (2020): manipulating extraverted and introverted behavior", url: "https://sonjalyubomirsky.com/wp-content/uploads/2024/03/Margolis-Lyubomirsky-2020.pdf" },
      { label: "Hudson et al. (2019): You have to follow through", url: "https://typeset.io/pdf/you-have-to-follow-through-attaining-behavioral-change-goals-3oykpf2x4a.pdf" },
      { label: "Gross (2002): Emotion regulation — affective, cognitive and social consequences", url: "https://www.psychiatry.wisc.edu/courses/Nitschke/seminar/gross_2002_psychophys.pdf" },
      { label: "Gross & John (2003): Individual differences in two emotion regulation processes", url: "https://pubmed.ncbi.nlm.nih.gov/12916575/" },
    ],
  },
  // ───────────────────────── Module 11: Social samajh ─────────────────────────
  {
    id: "social-asking-not-guessing",
    module: "social",
    title: "Samajhna puchh ke hunda hai, andaaze naal nahi",
    minutes: 8,
    after: "Oh kamm de rishteyan vich dooje da dimaag padhna chhadd ke jaankari ikatthi karna shuru kar dindi hai.",
    why: "Jo ghante oh eh sochan te lagaundi hai ki 'client ne aisa kyun kiha hovega', oh ghante ik sawal naal bach sakde ne — te sirf oh sawal hi sach vich accuracy vadhaunda hai.",
    sections: [
      {
        h: "Perspective taking te perspective getting",
        body: [
          "Eyal, Steffel & Epley (2018) ne 25 experiments kite. Jado lokan nu kiha gaya ki 'dooje di jagah apne aap nu rakh ke socho' (perspective taking), taan ohna di dooje baare accuracy bharose naal nahi vadhi — kai vaari ghat gayi, te naal hi ohna da apne jawaab te bharosa vadh gaya. Eh sab ton khatarnaak jorh hai: ghat sahi, vadh pakka.",
          "Jo cheez accuracy vadhaundi hai oh hai perspective getting — yaani sidha puchh lena. Eh gall ohni saadi hai ki ohnu mannan vich sharam aundi hai: aqalmandi dooje da dimaag padhan vich nahi, sawal puchhan vich hai.",
          "Ohde layi iska matlab eh hai: jado oh adhi raat tak soch rahi hove ki 'client naraz hai ja nahi', oh asal vich apna bharosa vadha rahi hai, apni jaankari nahi.",
        ],
      },
      {
        h: "Sawal jo sach vich kamm karda hai",
        body: [
          "Huang et al. (2017): sawal puchhna — khaaskar follow-up sawal — saamne wale di pasandeedgi vadhaunda hai, te lok eh ummeed hi nahi karde ki aisa hovega. Mechanism responsiveness hai: sawal dassda hai ki tusi sun rahe ho.",
          "Changa sawal oh hai jis da jawaab ik shabd vich na ho sake, te jo ohna di hune diti hoyi gall te banaya gaya hove. 'Tuhadi line kehdi hai?' nawa sawal hai; 'Oh badlaav tuhanu kiven pata lageya?' follow-up hai.",
          "Jado koi cheez poochhni ho jo thodi nazuk hai — paisa, deri, chuppi — taan sawal vich do mumkin wajahan khud naam lao. Eh ilzaam ton bachaunda hai te jawaab asaan kar dinda hai. (Eh tajurbe di gall hai, kise study da nateeja nahi.)",
        ],
      },
      {
        h: "Sunna: paraphrase te 'hor dasso'",
        body: [
          "Weger et al. (2014), 115 lok te trained confederates: active listening — yaani ohna di gall apne shabdan vich dohrauna TE hor bayaan mangna — naal lokan nu dooje tareekeyan (salah dena ja sirf 'haan-haan' kehna) naalon kaafi vadh mehsoos hoya ki ohna nu samjhya gaya.",
          "Par imaandari naal: us study vich satisfaction te social attractiveness te asar chhota reha te salah naalon behtar nahi si. Te oh ikko mulaqat si, undergraduates naal, te non-verbal behaviour badleya hi nahi gaya si.",
          "So daava sahi eh hai: paraphrase + 'hor dasso' naal banda samjhya hoya mehsoos karda hai. Eh apne aap vich bahut hai — samjhya hoya banda dubara gall karda hai.",
        ],
      },
      {
        h: "Salah da vela te sunan da vela",
        body: [
          "Sab ton aam galti: koi apni dikkat dassda hai te asi turant hal dassan lag painde haan. Hal dena galat nahi — par oh 'samjhya hoya' wala kamm nahi karda.",
          "Saada niyam: pehlan ohna di gall apne shabdan vich dohrao, phir ik vaari 'is baare hor dasso' kaho, te phir puchho ki ohna nu salah chahidi hai ja sirf gall. Teeja hissa riwaaj hai, research nahi — par eh galat salah dene ton bachaunda hai.",
        ],
      },
    ],
    points: [
      { text: "Dooje baare accuracy puchhan naal vadhdi hai, ohna di jagah apne aap nu rakh ke sochan naal nahi — 25 experiments vich perspective taking ne accuracy nahi vadhai par bharosa vadha ditta.", ground: "evidence" },
      { text: "Follow-up sawal (jo ohna de hune diye jawaab te bane hon) pasandeedgi vadhaunde ne, te lok eh ummeed hi nahi karde.", ground: "evidence" },
      { text: "Gall apne shabdan vich dohrauna te naal 'hor dasso' kehna — eh saamne wale nu samjhya hoya mehsoos karauna da sab ton pukhta tareeka hai; salah te 'haan-haan' is ton piche rahe.", ground: "evidence" },
      { text: "Nazuk sawal vich do mumkin wajahan khud naam lao ('meri taraf ton kuch ruka hai, ja timeline di dikkat hai?') — ilzaam ghat, jawaab asaan.", ground: "practice" },
      { text: "Salah den ton pehlan ik vaari puchh lao ki salah chahidi hai ja sirf gall — eh riwaaj hai, par galat salah ton bachaunda hai.", ground: "convention" },
    ],
    example: {
      title: "Chup ho gaya collaborator",
      story:
        "Ik banda jis naal Simran reels te kamm kar rahi si, adh-project vich jawaab dena band kar gaya. Pehle do din ohne apne dimaag vich pura script likh leya: 'ohnu mere rate mehnge lagde ne', 'ohnu meri quality pasand nahi aayi', 'shaid ohnu koi sasta mil gaya'. Eh teenon ohde andar bane si, te har ik naal ohda yakeen vadhda gaya — ohi galti jo 25 experiments vich dikhi: bharosa vadhda hai, sachchai nahi. Teeje din ohne ik message bhejeya: 'Main dekh rahi haan ke pichhle hafte ton jawaab nahi aaya — meri taraf ton koi cheez ruki hai, ja timeline di dikkat hai?' Ik sawal, do mumkin wajahan, koi ilzaam nahi. Jawaab aaya: ohde pita ji hospital vich si. Teen din di soch da jawaab ik line vich mil gaya — te oh jawaab ohde apne dimaag vich kade nahi si.",
    },
    myths: [
      "'Apne aap nu ohna di jagah rakh ke socho' nu accuracy da tool samajhna — 25 experiments vich eh accuracy bharose naal nahi vadhaunda, par apne jawaab te yakeen vadha dinda hai.",
    ],
    mistakes: [
      "Dooje de kaaran apne dimaag vich khud bana lena te phir ohna te amal karna.",
      "Machine vaang paraphrase karna ('matlab tusi eh keh rahe ho…') te naal 'hor dasso' na kehna.",
      "Salah den lag jaana jado saamne wale nu sirf samjhya hoya mehsoos karna si.",
    ],
    practice: {
      title: "Panj rishte, panj sawal",
      minutes: 20,
      steps: [
        "Kaagaz te apne 5 sab ton zaroori kamm de rishte likho — client, supplier, partner, ustaad, koi vi.",
        "Har ik de agge ik line likho: 'Main eh MANN KE chaldi haan ki ohna nu eh chahida hai…'. Eh tuhada andaaza hai, is nu andaaza hi likho.",
        "Hun har ik de agge oh ikko sawal likho jo us andaaze nu sach ja jhooth saabat kar deve. Sawal aisa hove jis da jawaab ik shabd vich na ho sake.",
        "Jithe gall nazuk hai (paisa, deri, chuppi), sawal nu dubara likho taan ki ohde vich do mumkin wajahan khud naam hon.",
        "Panjan vichon 3 te nishaan lao jo tusi agle 7 din vich sach vich puchh sakde ho, te har ik de agge din likho.",
        "Aakhir vich teenon sawal uchhi aawaaz vich do-do vaari bolo. Je koi sawal bolan vich sharam aave, taan ohnu chhota karo — kato nahi.",
      ],
    },
    check: [
      {
        q: "Client do din ton jawaab nahi de riha. Inhan vichon kehri gall accuracy sab ton vadh vadhaayegi?",
        options: [
          "Ohdi jagah apne aap nu rakh ke sochna ki oh kyun chup hai",
          "Kise dost ton puchhna ki oh ki soch riha hovega",
          "Ohnu sidha ik sawal bhejna jis vich do mumkin wajahan naam hon",
          "Intezaar karna te kuch na karna",
        ],
        answer: 2,
        why: "25 experiments vich perspective taking (ohdi jagah apne aap nu rakhna) ne accuracy nahi vadhai — balki apne jawaab te bharosa vadha ditta. Accuracy sirf perspective getting naal vadhi, yaani puchhan naal.",
      },
      {
        q: "Koi apni dikkat dass riha hai. Kehra jawaab ohnu sab ton vadh 'samjhya hoya' mehsoos karauga?",
        options: [
          "Ohdi gall apne shabdan vich dohrauna te naal kehna 'is baare hor dasso'",
          "Turant ik vadhia hal dassna",
          "'Haan, main samajhdi haan' keh dena",
          "Apni milti-julti kahani sunauna",
        ],
        answer: 0,
        why: "Weger et al. vich paraphrase + hor bayaan mangna naal lokan nu salah te sirf acknowledgement naalon kaafi vadh mehsoos hoya ki ohna nu samjhya gaya. Hor nateeje (satisfaction, attractiveness) chhote si — par 'samjhya hoya' wala asar saaf si.",
      },
    ],
    sources: [
      { label: "Eyal, Steffel & Epley (2018): Perspective mistaking", url: "https://static1.squarespace.com/static/55917f64e4b0cd3b4705b68c/t/5cbe54fb71c10bbdc16e0dbc/1555977471661/eyal.steffel.epley.2018.pdf" },
      { label: "Huang et al. (2017): It doesn't hurt to ask — question-asking increases liking", url: "https://www.hks.harvard.edu/centers/cpl/publications/it-doesnt-hurt-ask-question-asking-increases-liking" },
      { label: "Huang et al. (2019): It helps to ask — benefits of follow-up questions", url: "https://www.hks.harvard.edu/publications/it-helps-ask-cumulative-benefits-asking-follow-questions" },
      { label: "Weger et al. (2014): Effectiveness of active listening in initial interactions", url: "https://reachfamilies.umn.edu/sites/default/files/prtw/2021-09/Weger_2014__2021091010606.pdf" },
    ],
  },
  {
    id: "social-warmth-competence",
    module: "social",
    title: "Garmjoshi te kaabliyat: kise vi mahaul da naksha",
    minutes: 8,
    after: "Oh kise vi group nu do paimaaneyan te padh sakdi hai te ohde vich apni jagah soch ke chun sakdi hai.",
    why: "Har kamre vich lok ohnu do hi sawalan te tol rahe hunde ne: ki eh mera bhala chahundi hai, te ki eh kar sakdi hai. Je ik vi jawaab khaali reh jaave, baaki sab mehnat zaaya jandi hai.",
    sections: [
      {
        h: "Do paimaane jo har jagah chalde ne",
        body: [
          "Fiske, Cuddy, Glick & Xu (2002) ne dikhaaya ki social perception do vaddi dimensions te chaldi hai: warmth (garmjoshi — ki eh mera bhala chahunda hai?) te competence (kaabliyat — ki eh kar sakda hai?).",
          "Te ohna ne eh vi dikhaaya ki eh do kithon aundiyan ne: competence da andaaza lok bande de samjhe hoye status ton lagaunde ne, te warmth da andaaza is ton ki oh bande nu apna muqabla (competition) samajhde ne ja nahi.",
          "Fiske (2018) de review mutabik eh do dimensions vakh-vakh halaatan vich tikdiyan ne, te warmth nu buniyaadi kiha gaya hai kyunki niyat (intent) hi dassdi hai ki saamne wala karega ki.",
        ],
      },
      {
        h: "Ohde layi is da sidha matlab",
        body: [
          "Oh ik buyers' group vich sab ton chhoti umar di hai te apna kamm ghar ton karda hai. Status da andaaza nivaan lagda hai — te us ton competence da andaaza vi apne aap nivaan baith jaanda hai. Eh ohdi kamzori nahi, eh paimaane da chalna hai.",
          "Competence da jawaab ik cheez naal badalda hai: number. 'Main reels bana leni haan' andaaza hai; '14 brands, pichhle saal 40 reels' ik tathh hai. Tathh status de andaaze nu hila dinda hai.",
          "Warmth da jawaab ik hor cheez naal badalda hai: muqabla na dikhna. Jithe lok ohnu apna muqabla samajhde ne, warmth apne aap thalle aa jandi hai. Is layi kamre vich ik referral dena, ja kise de kamm da naam lena, warmth da sab ton sasta signal hai.",
        ],
      },
      {
        h: "Kamre da naksha banauna",
        body: [
          "Kise vi group vich do sawalan naal naksha ban jaanda hai: ethe kis nu status mileya hoya hai, te kaun kis nu apna muqabla samajhda hai. Jawaab dissde ne — kis di gall nu lok tokde nahi, kaun kis de naam te chup ho jaanda hai.",
          "Jado naksha samajh aa jaave, taan apni jagah chunni asaan hai: us bande naal muqabla na dikhao jis naal tuhada kamm overlap karda hai, te us bande naal saaf jorh banao jis da kamm tuhade kamm naal judda hai par ohde vich tusi ohda hissa nahi khaa rahe.",
          "Eh organisational nateejeyan tak vi jaanda hai — Cuddy, Glick & Beninger (2011) ne inhan judgments nu hiring te employee evaluation tak le gaye. Yaani eh sirf 'lok ki sochde ne' nahi, eh kamm milan ja na milan tak chalda hai.",
        ],
      },
      {
        h: "Ik imaandaar chetaavni",
        body: [
          "Jo gall aksar sunne nu milde hai — 'pehlan warmth, phir competence', yaani time de hisaab naal pehlan garmjoshi padhi jandi hai — ohda source kamzor hai. Jo paper aksar cite kita jaanda hai, ohde vich eh tarteeb dikhaun wala text nahi mileya.",
          "So app da daava eh hai: do paimaane dono cover karo. Tarteeb da pakka daava na karo. Dono cover karna apne aap vich kaafi hai, kyunki aam galti ikko ik nu cover karna hundi hai.",
        ],
      },
    ],
    points: [
      { text: "Lok dooje nu do paimaaneyan te tolde ne — warmth te competence; dono cover karo, ik te mehnat te dooja khaali chhaddna sab ton aam galti hai.", ground: "evidence" },
      { text: "Competence da andaaza samjhe hoye status ton banda hai — is layi kaabliyat nu adjective naal nahi, number naal dasso ('14 brands, 40 reels').", ground: "evidence" },
      { text: "Warmth da andaaza muqable ton banda hai: jithe lok tuhanu apna competitor samajhan, warmth apne aap thalle aa jandi hai.", ground: "evidence" },
      { text: "Muqable nu ghatan da sab ton sasta tareeka: kamre vich ik referral dena, ja kise de kamm da naam lena.", ground: "practice" },
      { text: "Kamre da naksha do sawalan naal bano: ethe status kis kol hai, te kaun kis nu muqabla samajhda hai.", ground: "practice" },
      { text: "'Warmth pehlan padhi jandi hai' wala tarteeb-wala daava kamzor source te khada hai — dono cover karo, tarteeb da daava na karo.", ground: "evidence" },
    ],
    example: {
      title: "Ludhiana da buyers' group",
      story:
        "Chaudan bandeyan de ik buyers' group vich Simran sab ton choti si te ikloti aurat. Pehli meeting vich ohne apni kaabliyat de baare bada vadhia bolya — 'main quality te compromise nahi karni' — te kise ne koi khaas gaur nahi kita, kyunki eh adjective si, tathh nahi. Dooji meeting vich ohne do cheezan badliyan. Ik: 'Pichhle saal 14 brands, 40 reels, te do clients 11 mahine ton naal ne.' Eh number si, te number status de andaaze nu hilaunde ne. Do: jado ik dukaandaar ne photography di gall kiti, ohne apna naam agge nahi kita — ohne ik hor bande da naam dass ditta jis da kamm behtar si. Us ik line naal oh kamre vich kise da muqabla nahi rahi — te ehi oh cheez hai jis ton warmth da andaaza banda hai. Teeji meeting vich do bande khud ohde kol aaye. Ohne apna kamm nahi badleya si; ohne sirf dono paimaane cover kite si.",
    },
    myths: [
      "'Pehlan warmth judge hundi hai, phir competence' — is tarteeb da source kamzor hai; jo paper cite kita jaanda hai ohde vich tarteeb dikhaun wala text nahi mileya. Do dimensions cover karo, tarteeb da daava na karo.",
      "'Vadhia kamm apne aap bolda hai' — competence da andaaza samjhe hoye status ton banda hai, apne aap nahi; is layi number dasna painda hai.",
    ],
    mistakes: [
      "Sirf kaabliyat dikhauna te thanda (cold) padh jaana.",
      "Sirf garmjoshi dikhauna te 'changi kudi hai par kamm kis nu daiye' wali jagah te reh jaana.",
      "Kamre vich har bande da muqabla ban ke baithna — ehi warmth nu sab ton vadh maarda hai.",
    ],
    practice: {
      title: "Chhe lakeeran: tin audience, do paimaane",
      minutes: 20,
      steps: [
        "Kaagaz nu tin hisseyan vich vaaho: CLIENT, SUPPLIER, PEERS (apne jahe kamm wale).",
        "Har hisse vich ik 'competence line' likho jis vich ghat ton ghat ik asli number hove — brands, mahine, order, delivery da time. Andaaze de shabd (vadhia, best, quality) kato.",
        "Har hisse vich ik 'warmth line' likho jis vich tusi kise da muqabla na dikho — jive kise da naam lena, ja ik referral dena, ja ohna da kamm naam laike sarahna.",
        "Chhe lakeeran nu uchhi aawaaz vich bolo. Jo line bolan vich bahut lambi lagge, ohnu chhota karo — dovein 12-15 shabdan vich aa jaan.",
        "Hun ik kamre da naksha banao: pichhli kise meeting ja group nu yaad karke do naam likho jinhan kol status hai, te do naam jinhan nu tusi apna muqabla samajhde ho.",
        "Aakhir vich likho: us muqable wale naam layi ik aisa vaak jo ohnu muqabla na dikhaave — te oh vaak uchhi aawaaz vich do vaari bolo.",
      ],
    },
    check: [
      {
        q: "Simran ik group vich kehndi hai: 'Main quality te compromise nahi karni, mera kamm sab ton vadhia hai.' Do paimaaneyan de hisaab naal is vich ki dikkat hai?",
        options: [
          "Eh bahut lambi gall hai",
          "Eh competence vi adjective naal daavdi hai te naal hi apne aap nu sabh da muqabla dikhaundi hai — warmth thalle aa jandi hai",
          "Eh sirf warmth dikhaundi hai",
          "Is vich koi dikkat nahi",
        ],
        answer: 1,
        why: "Competence da andaaza status ton banda hai, te status adjective naal nahi, number naal hildaa hai. Te 'mera kamm sab ton vadhia' har bande nu muqabla bana dinda hai — te warmth da andaaza ehi muqabla thalle le aunda hai.",
      },
      {
        q: "Kamre vich warmth da signal sab ton sasta kehra hai?",
        options: [
          "Kise hor de kamm da naam lena ja ik referral dena, taan ki tusi kise da muqabla na dikho",
          "Sab naal hass ke gall karna",
          "Apni keemat ghat dassna",
          "Chup reh ke sunde rehna",
        ],
        answer: 0,
        why: "Warmth da andaaza samjhe hoye muqable ton banda hai. Kise da naam lena ja referral dena saaf dassda hai ki tusi ohda hissa nahi khaa rahe — te eh rate ghat karan vaang koi keemat vi nahi mangda.",
      },
    ],
    sources: [
      { label: "Fiske, Cuddy, Glick & Xu (2002): competence and warmth follow from status and competition", url: "https://leeds-faculty.colorado.edu/dahe7472/Fiske-et-al-2002.pdf" },
      { label: "Fiske (2018): Stereotype content — warmth and competence endure", url: "https://journals.sagepub.com/doi/full/10.1177/0963721417738825" },
      { label: "Cuddy, Glick & Beninger (2011): warmth and competence judgments in organizations", url: "https://www.amycuddy.com/articles/journal-articles/category/2011" },
      { label: "Willis & Todorov (2006): first impressions after 100 ms", url: "https://pubmed.ncbi.nlm.nih.gov/16866745/" },
    ],
  },
  {
    id: "social-halo-and-first-read",
    module: "social",
    title: "Halo: tuhada apna andaaza vi galat ho sakda hai",
    minutes: 8,
    after: "Oh kise nu kamm, paisa ja bharosa den ton pehlan apne hi andaaze nu check kar laindi hai.",
    why: "Sab lesson eh sikhaunde ne ki lok ohnu kiven padhde ne. Eh lesson ohda ulta paasa hai — kyunki ik galat bharosa ohnu kai mahineyan da nuksaan de sakda hai.",
    sections: [
      {
        h: "Halo effect: ik khoobi baaki sab nu rang dindi hai",
        body: [
          "Nisbett & Wilson (1977) ne ik bande di garmjoshi ja thandapan badal ke dikhaaya ki lok us de aise gunaan de baare vi apna andaaza badal laende ne jinhan nu oh samajhde si ki oh vakhra ja azaad ho ke jaanch rahe ne.",
          "Te sab ton zaroori hissa: lokan nu is amal da pata hi nahi lagda. Puchhan te oh dasde ne ki ohna ne har cheez vakh-vakh dekhi — par data kuch hor kehnda hai.",
          "Ohde kamm vich eh is tarah dikhda hai: ik banda saaf-suthra te sohne tareeke naal gall karda hai, te ohde ton oh 'organised', 'imaandaar' te 'time da pabandh' vi maan laindi hai — jinhan tinnan da koi saboot ohde kol nahi.",
        ],
      },
      {
        h: "Pehli jaankari sab ton vadh bhaari hundi hai",
        body: [
          "Asch (1946): kise bande baare pehli jaankari ohda pura impression banaundi hai, te uske baad aun wali har jaankari nu ohi pehli jaankari rang ke padhaundi hai.",
          "Matlab: pehle paanch minute vich jo gall baith gayi, oh agle paanch mahine nu samjhaun da chashma ban jandi hai. Baad vich ulti jaankari aave vi, taan oh 'apvaad' lagdi hai.",
          "Willis & Todorov (2006): chehre ton trait da andaaza 100 millisecond vich ban jaanda hai te bina time-limit wale andaaze naal kaafi milda hai. Vadh time milan naal andaaza vadh pakka te vadh confident hunda hai — par ohdi accuracy nahi vadhdi.",
        ],
      },
      {
        h: "Vadh time = vadh bharosa, vadh accuracy nahi",
        body: [
          "Eh oh gall hai jo sab ton vadh dhoka dindi hai. Kise naal do mulaqatan baad ohnu lagega 'hun main ohnu samajh gayi haan'. Jo vadheya oh bharosa si, jaankari nahi.",
          "Is layi vadde faisle (paisa, chaabi, client da data, joint account) te niyam ikko hona chahida hai: andaaze te nahi, tathh te faisla. Te tathh da matlab hai ik concrete pichhla misaal, jo oh dass sakan te tusi check kar sako.",
        ],
      },
      {
        h: "Sudhaar da tareeka jis da saboot hai",
        body: [
          "Lord, Lepper & Preston (1984): apne aap nu 'nirpakh raho, insaaf naal socho' kehna ohna bias nu ghat nahi karda. Jo cheez kaafi vadh kamm kardi hai oh hai consider the opposite — yaani jaan-bujh ke eh likhna ki 'je mera andaaza galat hove, taan kehde tathh sach honge'.",
          "Is nu ohde kamm vich utaarna saada hai: jis bande te oh bharosa karan lagi hai, ohde layi do column likho — ik 'mera andaaza sahi hai' da saboot, te ik 'mera andaaza galat hai' da. Dooja column likhna tangi karda hai — ehi ohda kamm hai.",
        ],
      },
    ],
    points: [
      { text: "Halo asli hai: ik saaf dissan wali khoobi (ja kharaabi) un-judeya gunaan de andaaze nu vi badal dindi hai, te bande nu is da pata nahi lagda.", ground: "evidence" },
      { text: "Pehli jaankari pura impression banaundi hai te baad di saari jaankari nu rang dindi hai — is layi pehle paanch minute te apna faisla na bannan dyo.", ground: "evidence" },
      { text: "Kise naal vadh waqt bitaun naal tuhada bharosa vadhda hai, accuracy nahi — 100 ms wala andaaza bina time-limit wale andaaze naal kaafi milda hai.", ground: "evidence" },
      { text: "Bias ghatan da sab ton saabat-shuda tareeka 'insaaf naal socho' nahi, balki 'consider the opposite' hai — likho ki je andaaza galat hove taan kehde tathh sach honge.", ground: "evidence" },
      { text: "Bharosa den ton pehlan oh 3 gunaan likho jo sach vich chahide ne, te har ik layi concrete pichhla misaal mango — gunaan da naam nahi, misaal.", ground: "practice" },
    ],
    example: {
      title: "Sohne tareeke wali assistant",
      story:
        "Simran nu ik assistant chahidi si — order pack karna, messages sambhalna, hisaab likhna. Pehli kudi bahut saaf te sleek si, English vadhia bolli, te ik hi mulaqat vich Simran ne maan leya ki oh 'organised te bharose-wali' hai. Ohne ohnu pehle hi hafte orders te WhatsApp dono de ditte. Teen hafte baad tin orders galat pate te chale gaye. Pichhe dekho taan Simran ne kade koi saboot dekheya hi nahi si — ohne ik dissan wali khoobi (sohna bolna) ton tin un-judeyan gunaan da andaaza laa leya si, te ohnu pura yakeen si ki ohne har cheez vakh-vakh dekhi si. Dooji vaari ohne tareeka badleya: pehlan tin gunaan likhe jo sach vich chahide si (pata likhan vich dhyaan, raat tak reply, hisaab roz), te har ik layi ik hi sawal: 'pichhle kamm vich eh tusi kiven karde si, ik misaal dasso.' Te jaan-bujh ke ik lakeer likhi: 'je mera pehla impression galat hove, taan ki dikhega?' Tiji candidate ne jawaab vich apna purana register dikhaya. Oh hune tak naal hai.",
    },
    myths: [
      "'Main har cheez vakh-vakh jaanchdi haan' — halo wale experiments vich lokan nu is amal da pata hi nahi lagda si, bhaven oh yakeen naal kehnde si ki ohna ne azaad ho ke jaancheya.",
      "'Vadh waqt bitao taan banda samajh aa jaanda hai' — vadh waqt naal bharosa te pakkapan vadhda hai, accuracy nahi.",
      "'Apne aap nu insaaf naal sochan layi keh lao' — eh bias ghat nahi karda; 'consider the opposite' likhna karda hai.",
    ],
    mistakes: [
      "Eh maanna ki ohne har gunn alag-alag jaancheya hai.",
      "Pehle paanch minute nu pura rishta tai karan dena.",
      "Vadhde hoye bharose nu vadhdi hoyi samajh samajh lena.",
    ],
    practice: {
      title: "Ulte paase da column",
      minutes: 20,
      steps: [
        "Ik banda chuno jis nu tusi aun wale dinaan vich paisa, kamm ja apna data den wale ho.",
        "Kaagaz de upper oh tin gunn likho jo is kamm layi sach vich chahide ne. Gunn de naal eh vi likho ki oh kis tarah dikhega (jive 'raat 10 vaje tak reply' — na ki 'jimmewar').",
        "Har gunn de agge ik sawal likho jo ohna ton PICHHLA concrete misaal mangda hove: 'Pichhle kamm vich eh tusi kiven karde si? Ik misaal dasso.'",
        "Kaagaz nu palto. Upper likho: 'Mera abhi da impression galat hai.' Hun 5 lakeeran likho — je eh sach hove taan ki-ki dikhega, te main oh cheezan kade check kitiyan ne ja nahi.",
        "Dovein paase padho te ik faisla likho: 'main abhi haan kar deni haan' ja 'main pehlan eh tin misaalan mangangi'.",
        "Aakhir vich ik lakeer: 'Mere bharose da vadhna mere pata lagan da saboot nahi hai.' Ohnu uchhi aawaaz vich ik vaari bolo.",
      ],
    },
    check: [
      {
        q: "Simran do mulaqatan baad kehndi hai 'hun mainu is bande di pakki samajh aa gayi hai'. Research de hisaab naal pichhli do mulaqatan vich sab ton vadh ki vadheya?",
        options: [
          "Ohdi accuracy",
          "Ohdi yaad-dasht",
          "Ohda apne andaaze te bharosa — accuracy ohne hisaab naal nahi vadhi",
          "Ohdi pasandeedgi",
        ],
        answer: 2,
        why: "Willis & Todorov vich 100 ms wala andaaza bina time-limit wale andaaze naal kaafi milda si; vadh time naal andaaze vadh confident te vadh differentiated hoye, par correlation (accuracy) nahi vadhi.",
      },
      {
        q: "Apne galat impression nu theek karan da sab ton saabat-shuda tareeka kehra hai?",
        options: [
          "Apne aap nu kehna 'nirpakh ho ke socho'",
          "Thoda vadh time laina te phir faisla karna",
          "Pros te cons di list banauna",
          "Likhna ki je mera andaaza galat hove taan kehde tathh sach honge — te phir oh tathh check karna",
        ],
        answer: 3,
        why: "Lord, Lepper & Preston vich 'consider the opposite' ne bias nu 'be fair and unbiased' wale hukam naalon kaafi vadh ghat kita. Sirf vadh time laina accuracy nahi vadhaunda — oh sirf bharosa vadhaunda hai.",
      },
    ],
    sources: [
      { label: "Nisbett & Wilson (1977): The halo effect", url: "https://deepblue.lib.umich.edu/bitstream/handle/2027.42/92158/TheHaloEffect.pdf?sequence=1" },
      { label: "Asch (1946): Forming impressions of personality", url: "https://www.gwern.net/doc/psychology/personality/1946-asch.pdf" },
      { label: "Willis & Todorov (2006): first impressions after 100 ms", url: "https://pubmed.ncbi.nlm.nih.gov/16866745/" },
      { label: "Lord, Lepper & Preston (1984): Considering the opposite", url: "https://www.causeweb.org/cause/node/7638" },
    ],
  },
  // ──────────────────── Module 12: Professional personality ────────────────────
  {
    id: "professional-saying-no",
    module: "professional",
    title: "'Na' kehna — bina ladai de",
    minutes: 8,
    after: "Oh muft wale extra kamm ton ik vaak vich na keh sakdi hai, te ohde baad gall khatam kar sakdi hai.",
    why: "Har 'haan' jo andar ton 'na' si, oh agle kai dinaan tak gussa te thakaan ban ke baithdi hai. Te client nu pata vi nahi lagda — ohne sirf puchheya si.",
    sections: [
      {
        h: "Assertiveness training da evidence: asli par patla",
        body: [
          "Imaandari pehlan: assertiveness training da data chhota hai. Social anxiety layi RCTs di ik random-effects meta-analysis vich g = 1.21 reha, 95% CI [0.49, 1.92] — par eh sirf 6 trials te 298 lokan ton aaya, te ona chaudda confidence interval dassda hai ki number te bharosa ghat karna chahida hai.",
          "Ik chhoti college RCT vich assertiveness vadhan da asar d = 0.38 reha. Healthcare de assertiveness-communication programmes de ik systematic review ne evidence nu 'uncertain' kiha — par naal eh vi ki aamne-saamne, kai tareekeyan wale te leader de saath wale programme behtar chalde ne.",
          "Te ik CBT trial note kardi hai ki 1980s de shuru ton baad assertiveness te bahut ghat studies chhapiyan ne. Yaani: 'na kehna sikhiya ja sakda hai' wali gall asli hai, par eh koi pakki te vaddi science nahi. App nu ehi kehna chahida hai.",
        ],
      },
      {
        h: "DESC te 'I-statements': sachchai",
        body: [
          "DESC (Describe, Express, Specify, Consequences) te 'I-statements' har training vich sikhaye jande ne. Is research de dauraan ohna nu parakhan wala koi evidence nahi mileya — na haq vich, na khilaaf.",
          "So ohna nu is app vich ik drafting scaffold vaang vartiye: yaani vaak likhan da dhaancha, jis naal tusi lambi safaai chhadd ke chhoti gall te aa jande ho. Scaffold faida de sakda hai, par eh 'proven technique' nahi — te app nu eh saaf likhna chahida hai.",
          "Jo cheezan is de aas-paas sach vich saabat ne, oh eh ne: suppression (haan keh ke andar gussa rakhna) mehngi hai te reappraisal behtar; feelings nu naam dena madad karda hai; te jis social nuksaan da ohnu dar hai oh aksar ohde andaaze ton bahut chhota nikalda hai.",
        ],
      },
      {
        h: "Aurat hon di asli keemat — te ohda jawaab",
        body: [
          "Bowles, Babcock & Lai (2007) — 'Sometimes It Does Hurt to Ask' — ne dikhaaya ki negotiation vich assertive behaviour karan wali aurtan nu gender norms torhan da khamiaza bhugatna pai sakda hai. App nu eh natak nahi karna chahida ki keemat zero hai.",
          "Par is da nateeja 'chup reh' nahi hai. Nateeja eh hai ki vaak da roop maaine rakhda hai: pakka (firm) te naal hi gair-muqabla (non-competitive). Kyunki warmth da andaaza muqable ton banda hai, so jo 'na' muqable vaang na lagge, oh pakki hunde hoye vi thandi nahi padhdi.",
          "Amali roop: 'na' de naal ik rasta vi dyo. 'Eh main nahi kar sakdi' + 'eh main kar sakdi haan' — dono ikko vaak vich. Eh ladai nu rasta hi nahi dinda.",
        ],
      },
      {
        h: "Vaak da dhaancha: hadd + do raste + koi maafi nahi",
        body: [
          "Teen hisse: (1) hadd saaf — ki nahi hovega ja kis keemat te hovega; (2) do raste — dono asli, dono tuhade layi theek; (3) maafi de shabd zero — 'sorry', 'bas', 'sirf', 'thoda jeha' sab kaddo.",
          "Lamba ho jaana sab ton aam galti hai. Jinni lambi safaai, onna hi eh lagda hai ki gall te mol-tol ho sakda hai. 25 shabd kaafi ne.",
          "Te vaak ton baad chuppi rakho. Jawaab da intezaar karna hadd da hissa hai — vaak ton baad apne aap hi 'par je tusi kaho taan…' keh dena, saari gall ulta dindi hai.",
        ],
      },
    ],
    points: [
      { text: "Assertiveness sikhi ja sakdi hai, par evidence patla hai: 6 trials / 298 lok, g = 1.21 par CI [0.49, 1.92]; ik review ne evidence nu 'uncertain' kiha.", ground: "evidence" },
      { text: "DESC te I-statements nu sirf vaak likhan da dhaancha samjho — ohna nu parakhan wala koi evidence nahi mileya. Faida ho sakda hai, saabat nahi hoya.", ground: "practice" },
      { text: "Haan keh ke andar gussa rakhna suppression hai, te ohdi keemat napi hoyi hai — bahar da expression ghatda hai, andar di feeling nahi.", ground: "evidence" },
      { text: "Assertive aurtan nu norm torhan da khamiaza pai sakda hai — is layi vaak pakka te naal hi gair-muqabla rakho, kyunki warmth da andaaza muqable ton banda hai.", ground: "evidence" },
      { text: "'Na' de vaak da dhaancha: hadd + do asli raste + maafi de shabd zero, 25 shabdan de andar.", ground: "practice" },
      { text: "Vaak bolan baad chup raho — apne aap safaai dena hadd nu wapas khol dinda hai.", ground: "practice" },
    ],
    example: {
      title: "'Bas do extra reels, free vich'",
      story:
        "Client ne WhatsApp te likheya: 'Mam bas do extra reels free vich kar dyo, agli vaari vadda order dauangi.' Simran da purana tareeka: 'haan ji theek hai' — te phir tin din gussa, te oh gussa client nu dikhda vi nahi si. Eh suppression si: bahar muskaan, andar oh di oh gall, te kamm di yaad vi kharab. Nawa vaak ohne pehlan kaagaz te likheya si, 23 shabdan vich: 'Main eh kar sakdi haan — do reels da ₹2,000 hor lagega. Jaan main is month de package vich ik reel badal dindi haan, tuhadi marzi.' Hadd saaf, do raste, koi 'sorry' nahi, te koi ilzaam nahi — te sab ton zaroori, koi muqabla nahi. Bhejan ton baad ohne phone ulta rakh ditta te safaai nahi likhi. Jawaab aaya: 'theek hai, package wali gall kar lao.' Ik vaak ne tin din bacha ditte.",
    },
    myths: [
      "'DESC script te I-statements saabat-shuda technique ne' — is research vich ohna da koi evaluation nahi mileya; eh sirf vyapak taur te sikhaye jaanda dhaancha hai.",
      "'Assertiveness training da pakka te vadda evidence hai' — sirf 6 trials / 298 lok, te confidence interval bahut chaudda; ik systematic review ne evidence nu 'uncertain' kiha.",
      "'Haan keh ke andar gussa rakh lao, kise nu pata nahi lagega' — expression ghatda hai par feeling nahi, te yaad-dasht te vi asar painda hai.",
    ],
    mistakes: [
      "Haan keh dena te phir andar gussa rakhna — eh oh tareeka hai jis di keemat napi hoyi hai.",
      "Chaar paragraph di safaai likhni, keemat dassan di thaan.",
      "DESC ja I-statements nu 'science' keh ke apne aap nu daba lena.",
    ],
    practice: {
      title: "Chhe 'na' — pehlan kaagaz te",
      minutes: 20,
      steps: [
        "Oh 6 cheezan likho jinhan nu tusi aksar man maar ke haan keh dinde ho. Asli hon — naam na likho, bas kamm likho.",
        "Har ik de agge ik vaak likho, 25 shabdan ton ghat, jis vich: ik saaf hadd te ik asli dooja rasta hove.",
        "Hun har vaak vichon eh shabd kato: sorry, maaf karna, bas, sirf, thoda jeha, 'je tuhanu theek lagge'. Jo bache oh vaak hai.",
        "Har vaak nu dubara padho te puchho: 'ki is vich main kise da muqabla ban rahi haan?' Je haan, taan shabd badlo — hadd rakho, muqabla kaddo.",
        "Chhe de chhe vaak uchhi aawaaz vich do-do vaari bolo. Phone de voice recorder te record karo, ik vaari suno, te jithe aawaaz upper nu uthdi hai (sawal vaang) uthe nishaan lao te dubara bolo.",
        "Aakhir vich kaagaz de thalle ik lakeer: 'Vaak ton baad main chup rahangi.' Ohnu ik vaari uchhi aawaaz vich bolo.",
      ],
    },
    check: [
      {
        q: "Client muft extra kamm mangda hai. Inhan vichon kehra jawaab oh tareeka hai jis di keemat research vich napi hoyi hai?",
        options: [
          "Hadd dassna te naal ik dooja rasta dena",
          "Keemat dassna te chup rehna",
          "Haan keh dena te andar gussa rakhna",
          "Puchhna ki ohnu kado chahida hai",
        ],
        answer: 2,
        why: "Haan keh ke andar rakhna suppression hai: bahar da expression ghatda hai par andar di feeling ghat nahi hundi, yaad-dasht te asar painda hai, te habitual suppression kharab interpersonal functioning naal judeya hai.",
      },
      {
        q: "App vich DESC te 'I-statements' nu kiven pesh karna chahida hai?",
        options: [
          "Pakki saabat-shuda technique vaang",
          "Vaak likhan da dhaancha vaang, is saaf gall naal ki ohna da koi evaluation nahi mileya",
          "Bilkul chhadd dena chahida hai",
          "Sirf aurtan layi khatarnaak keh ke",
        ],
        answer: 1,
        why: "Is research vich DESC ja I-statements nu parakhan wali koi study nahi mili — na haq vich na khilaaf. So ohna nu drafting scaffold vaang sikhauna theek hai, par 'proven' kehna galat hai.",
      },
    ],
    sources: [
      { label: "Meta-analysis of RCTs: assertiveness training for social anxiety", url: "https://blog.une.edu.au/usingpsychology/2023/05/29/efficacy-of-assertiveness-training-for-social-anxiety-a-meta-analysis-of-randomized-controlled-trials" },
      { label: "Omura et al.: systematic review of assertiveness communication training", url: "https://opus.lib.uts.edu.au/bitstream/10453/123620/4/Accepted%20version%20Omura%20et%20al.%20%20manuscript.pdf" },
      { label: "Transdiagnostic CBT for assertiveness: a randomized controlled trial", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10235435/" },
      { label: "Bowles, Babcock & Lai (2007): Sometimes it does hurt to ask", url: "https://dash.harvard.edu/bitstream/handle/1/38437278/Bowles%20Babcock%20%26%20Lai%202007.pdf" },
      { label: "Gross & John (2003): reappraisal vs suppression", url: "https://pubmed.ncbi.nlm.nih.gov/12916575/" },
      { label: "Fiske, Cuddy, Glick & Xu (2002): warmth follows from perceived competition", url: "https://leeds-faculty.colorado.edu/dahe7472/Fiske-et-al-2002.pdf" },
    ],
  },
  {
    id: "professional-money-talk",
    module: "professional",
    title: "Paison di gall bina sikud ke: anchor, BATNA te likhe hoye number",
    minutes: 9,
    after: "Oh rate dass sakdi hai, ohnu rakh sakdi hai, te likhe hoye numbers ton negotiate kar sakdi hai.",
    why: "Paison di gall vich haar aksar call ton pehlan ho jandi hai — kaagaz te number na hon karke. Jo number likheya hoya hai, oh call vich hildaa nahi.",
    sections: [
      {
        h: "Pehla number anchor banda hai",
        body: [
          "Galinsky & Mussweiler (2001): negotiation vich pehli offer anchor da kamm kardi hai. Jinhan deals vich vechan wale ne pehlan number dasseya, ohna de settlements khareedan wale di pehli offer wale deals naalon kaafi ucche rahe. Eh asar aamne-saamne te email dono te chaleya.",
          "Ohde layi matlab: je client pehlan '₹3,000 mahine de reels' keh dinda hai, taan oh number gall da kendar ban jaanda hai — te ohde baad oh number ton upar jaana chadhai banda hai.",
          "So jithe mumkin hove, number pehlan dasso. 'Tuhada budget ki hai?' da jawaab aksar ehi hona chahida hai: 'Mera is kamm da rate eh hai…'",
        ],
      },
      {
        h: "Anchor nu kaun torda hai: BATNA te apna target",
        body: [
          "Ohi study da sab ton kamm da hissa: anchor da asar khatam ho gaya jado bande ne dhyaan apne alternatives te, saamne wale di reservation price te, ja apne khud de target te rakheya.",
          "Ehi BATNA da asli sabak hai, saboot naal: BATNA matlab 'je eh deal na hoyi taan mera agla sab ton changa rasta ki hai'. Jisde kol likheya hoya alternative hai, ohde te doosre da number kamm nahi karda.",
          "Te alternative ik mubhum ummeed nahi hona chahida. 'Koi hor mil jaayega' alternative nahi hai. 'Do maujooda client ne jinhan nu main is mahine upsell kar sakdi haan' alternative hai — kyunki ohde naam ne.",
        ],
      },
      {
        h: "Bahut ucchi offer da nuksaan",
        body: [
          "Ulta paasa vi hai: bahut aggressive anchoring per-deal value taan vadhaundi hai, par impasse (deal tootna) vi vadhaundi hai. Te jithe deal sirf keemat di nahi balki kai cheezan di hai (integrative), uthe aggressive anchoring se pura nateeja kharab vi ho sakda hai.",
          "Is layi number sochan da niyam: target ona rakho jo tusi uchhi aawaaz vich bina hassi de bol sako te jis layi ik jaayaz line dass sako. Jis number nu samjhaun layi tuhanu khud kahani ghadni pave, oh number tuhada nahi hai.",
          "Jithe rishta keemat naalon vadh zaroori hai — purana client, pind da jaan-pehchan wala, vadda referral source — uthe anchor tagda rakho par thoda, te scope badlo: paisa nahi hilda taan kamm hilda hai.",
        ],
      },
      {
        h: "Aurat hon di gall: imaandaar te bina dar de",
        body: [
          "Eh daava ki aurtan hamesha ghat negotiate kardiyan ne — data vich settled nahi hai. Mazei et al. (2015) te Kugler et al. da nateeja eh hai ki koi ikko overall gender difference nahi hai, kyunki asar halaatan te nirbhar karda hai; kai studies vich college graduates vich initiation da farak mileya hi nahi.",
          "Par Bowles et al. wala backlash da khatra documented hai. Dono galla ikatthe sach ne, te app nu dono dassniyan chahidiyan ne.",
          "Amali nateeja: numbers pehlan likho, jithe mumkin ho pehlan bolo, te framing gair-muqabla rakho. Eh teenon ikatthe ohnu dabde bina pakka rakhde ne.",
        ],
      },
      {
        h: "Call ton pehlan de 60 second",
        body: [
          "Jis vele chhaati bhari hundi hai, tin cheezan da evidence hai te teenon 60 second vich ho jandiyan ne.",
          "Ik: feelings nu naam dena — kaagaz te tin shabd likh dena ('ghabraahat, sharam, gussa'). Do: apne naam naal apne aap naal gall karni ('Simran, tu eh call pehlan vi kiti hai') — eh self-distancing hai te is naal objective raters de hisaab naal performance behtar te distress ghat hoyi. Tin: ghabraahat nu excitement da naam dena ('main excited haan') — eh 'shaant ho ja' naalon behtar nikleya.",
          "Eh teenon tool ne, personality nahi. Tool har vaari vartan layi hunde ne.",
        ],
      },
    ],
    points: [
      { text: "Pehli offer anchor bandi hai: vechan wale di pehli offer wale settlements kaafi ucche rahe, aamne-saamne te email dono te. So jithe mumkin ho, rate pehlan dasso.", ground: "evidence" },
      { text: "Anchor da asar tutt jaanda hai jado tuhada apna target te apna alternative (BATNA) pehlan ton likheya hoya hove — ehi BATNA da asli, saabat-shuda sabak hai.", ground: "evidence" },
      { text: "Alternative de naam hon zaroori ne: 'koi hor mil jaayega' alternative nahi, 'eh do maujooda client' alternative hai.", ground: "practice" },
      { text: "Bahut aggressive anchor per-deal value vadhaunda hai par deal tootan da khatra vi — te kai cheezan wali deal vich nateeja kharab vi kar sakda hai.", ground: "evidence" },
      { text: "'Aurtan hamesha ghat negotiate kardiyan ne' settled nahi hai — asar halaatan te nirbhar hai; par assertive aurtan layi backlash da khatra documented hai. Dono sach ne.", ground: "evidence" },
      { text: "Call ton pehlan 60 second: feelings nu naam dyo, apne naam naal apne aap naal gall karo, te ghabraahat nu 'excited' da naam dyo.", ground: "evidence" },
    ],
    example: {
      title: "₹45,000 da retainer, kaagaz te likheya hoya",
      story:
        "Ik brand naal mahine de retainer di gall si. Pichhli vaari Simran ne call te hi socheya si te client ne pehlan '₹25,000' keh ditta si — te us call de baad har number us 25 de aas-paas hi ghoomda reha. Is vaari ohne call ton pehlan kaagaz te chaar cheezan likhiyan: target ₹45,000; walk-away ₹32,000; alternative — do maujooda client jinhan nu is mahine upsell karna hai (dono de naam likhe hoye); te ik justification line: 'mahine de 12 reels, 2 din da shoot, te ik round di edits.' Call shuru hoyi te ohne pehlan bolya: ₹45,000, naal scope. Client ne ₹28,000 kiha. Eh number ohnu hila nahi sakeya, kyunki ohdi nazar saamne kaagaz te ₹32,000 likheya si. Gall ₹38,000 te ruki, scope vich ik round di edits ghat kar ke. Call ton pehlan ohne 60 second laye si: tin shabd likhe, phir uchhi aawaaz vich 'Simran, tu ready hain', te phir 'main excited haan'. Haath phir vi kambe si. Number phir vi bol diya gaya.",
    },
    myths: [
      "'Pehlan number na dasso, nuksaan ho jaayega' — data ulta hai: vechan wale di pehli offer wale settlements kaafi ucche rahe.",
      "'Aurtan negotiate hi nahi kar sakdiyan / hamesha ghat lendiyan ne' — meta-analyses vich koi ikko overall gender difference nahi; asar halaatan te nirbhar hai.",
      "'Ghabraahat nu shaant karo' — ghabraahat nu 'excitement' da naam dena karaoke, public speaking te maths tasks vich 'calm down' naalon behtar nikleya.",
    ],
    mistakes: [
      "Client da number pehlan bolan dena jado tusi khud pehlan bol sakde si.",
      "Aisa bahut uccha number rakhna ki jis rishte di tuhanu lod hai ohi deal tutt jaave.",
      "Bina likhe hoye alternative de gall karna — ehi oh halaat hai jis vich anchor sab ton vadh kamm karda hai.",
    ],
    practice: {
      title: "Ik safe da 'money card'",
      minutes: 20,
      steps: [
        "Kaagaz nu tin hisseyan vich vaaho — apne top 3 offers (jive reels package, product photos, consultation).",
        "Har hisse vich chaar cheezan likho: TARGET (rupaye), WALK-AWAY (rupaye), ALTERNATIVE (naam naal — kehde do maujooda ja pakke mauke tuhade kol ne), te ik JUSTIFICATION line (kamm da scope, number naal).",
        "Har hisse de thalle ik counter-line likho jo 'bahut mehnga hai' da jawaab hove. Jawaab vich rate na ghatao — scope ghatao. Jive: 'Is rate vich 12 reels ne; ₹X vich main 8 kar sakdi haan.'",
        "Hun har target price nu uchhi aawaaz vich 10 vaari bolo — seedha, bina 'sirf', bina 'bas', bina 'thoda jeha', te aawaaz aakhir te upper na uthe.",
        "Phone de voice recorder te ik vaari record karo te suno. Jithe aawaaz sawal vaang uthdi hai ja jithe maafi wala shabd nikleya hai, uthe nishaan lao te oh line dubara bolo.",
        "Card nu moddh ke purse ja pocket vich rakho. Agli money call vele eh kaagaz tuhade saamne khulla hona chahida hai — yaad te na chhaddo.",
      ],
    },
    check: [
      {
        q: "Client call te pehlan '₹25,000' keh dinda hai. Research de hisaab naal oh number ohnu hilaa kyun nahi sakda?",
        options: [
          "Kyunki oh number bahut ghat hai",
          "Kyunki ohne apna target te apna naam-wala alternative pehlan kaagaz te likh rakheya hai",
          "Kyunki oh bahut der tak chup rahegi",
          "Kyunki oh gussa nahi hundi",
        ],
        answer: 1,
        why: "Galinsky & Mussweiler vich pehli offer da anchor asar us vele khatam hoya jado negotiator da dhyaan apne alternatives, apne target ja saamne wale di reservation price te si. Kaagaz te likheya target te BATNA ehi kamm karda hai.",
      },
      {
        q: "Simran da purana client hai jis naal rishta ohde layi rate naalon vadh keemti hai. Kehra tareeka sab ton samajhdaar hai?",
        options: [
          "Bahut uccha anchor laa ke dekhna ki oh kinna dinda hai",
          "Pehlan ohda budget puchhna te ohde hisaab naal apna rate rakhna",
          "Target tagda par waajib rakhna, te 'mehnga hai' da jawaab rate ghatan naal nahi, scope ghatan naal dena",
          "Rate dassna hi nahi, kamm kar dena te baad vich gall karni",
        ],
        answer: 2,
        why: "Bahut aggressive anchor per-deal value taan vadhaunda hai par impasse da khatra vi, te kai-cheezan wali deal vich nateeja kharab kar sakda hai. Jithe rishta zaroori hai, uthe paisa nahi — scope hilaao.",
      },
    ],
    sources: [
      { label: "Galinsky & Mussweiler (2001): First offers as anchors", url: "https://www.kellogg.northwestern.edu/faculty/research/detail/2001/first-offers-as-anchors-the-role-of-perspective-taking" },
      { label: "Winning a battle but losing the war: drawbacks of the anchoring tactic", url: "https://dlab.sauder.ubc.ca/sjdm/journal/12/121025/jdm121025.html" },
      { label: "Mazei et al. (2015): meta-analysis on gender differences in negotiation", url: "https://typeset.io/pdf/a-meta-analysis-on-gender-differences-in-negotiation-1pbtjpk3kv.pdf" },
      { label: "Bowles, Babcock & Lai (2007): Sometimes it does hurt to ask", url: "https://dash.harvard.edu/bitstream/handle/1/38437278/Bowles%20Babcock%20%26%20Lai%202007.pdf" },
      { label: "Lieberman et al. (2007): Putting feelings into words", url: "https://sites.lifesci.ucla.edu/psych-sanlab/wp-content/uploads/sites/31/2016/03/Lieberman_2007_PsychScience.pdf" },
      { label: "Kross et al. (2014): Self-talk as a regulatory mechanism", url: "https://pubmed.ncbi.nlm.nih.gov/24467424/" },
      { label: "Brooks (2014): Get excited — reappraising anxiety as excitement", url: "https://pubmed.ncbi.nlm.nih.gov/24364682/" },
    ],
  },
  {
    id: "professional-time-and-followup",
    module: "professional",
    title: "Waqt, follow-up te likhat: oh cheezan jo tuhadi jagah bolldiyan ne",
    minutes: 8,
    after: "Oh time te pahunchdi hai, har gall da follow-up likhat vich bhejdi hai, te ohde message ohdi saakh nu nuksaan nahi karde.",
    why: "Ik late pahunchna ja ik latka hoya message ohde kamm de baare aise cheezan da andaaza badal dinda hai jinhan da time ja likhat naal koi taalluq hi nahi — te eh sab ohnu dasseya vi nahi jaanda.",
    sections: [
      {
        h: "Pehlan imaandaar gall: eh riwaaj hai, science nahi",
        body: [
          "Is research vich punctuality nu ik 'trainable' trait vaang parakhan wali koi study nahi mili. Na hi 'follow-up karna' ja professional email/WhatsApp de tareekeyan te koi research mili.",
          "So eh module ohna nu ohi kehnda hai jo oh ne: professional riwaaj. Riwaaj maanan layi theek ne — par app nu ohna nu 'research kehndi hai' keh ke nahi vechna chahida.",
          "Phir vi ehna riwaajan nu nibhaaun da tareeka research naal chalda hai — kyunki waqt te pahunchna ik planning di dikkat hai, te planning te data maujood hai.",
        ],
      },
      {
        h: "Kyun eh chhotiyan cheezan vaddiyan ban jandiyan ne",
        body: [
          "Halo: ik dissan wali cheez — late pahunchna, bina greeting wala message, likhat di galtiyan — un-judeye gunaan de andaaze nu vi badal dindi hai, te saamne wale nu is da pata nahi lagda. Oh samajhda hai ki oh sirf kamm nu jaanch riha hai.",
          "Te time di gall ton bachya nahi ja sakda: chehre ton pehla trait-andaaza 100 ms vich ban jaanda hai, te 5 minute ton ghat de 'thin slices' interpersonal nateejeyan nu ausatan r = .39 te predict karde ne — te vadh dekhan naal prediction behtar nahi hundi.",
          "Matlab: late, hafeyan hoyi, saah charhdi hoyi entry khud ik thin slice hai. Oh ohdi personality nahi dassdi, par oh padhi zaroor jandi hai.",
        ],
      },
      {
        h: "Time te pahunchan da mechanism: if-then",
        body: [
          "Gollwitzer & Sheeran (2006), 94 independent tests, 8,000+ lok: implementation intentions — 'jadon X hove, tadon main Y karangi' — goal attainment te d = .65 da asar paunde ne, te eh asar sirf goal rakhan ton upar wala asar hai.",
          "Is layi 'main agli vaari time te pahunchangi' plan nahi hai. Plan eh hai: 'Jadon niklan ton 45 minute pehlan alarm vajje, tadon main bag chuk ke darwaze kol rakh dinda haan.' Cue physical, kamm physical, do minute da.",
          "Naal hi situational design: halaat badlo, apni marzi nahi. Bag raat nu pack, pata raat nu confirm, alarm raat nu laga, chaabi te paise darwaze kol. Jo cheezan raat nu ho sakdiyan ne oh subah na chhaddo.",
        ],
      },
      {
        h: "Follow-up: 4 lakeeran, 24 ghante",
        body: [
          "Riwaaj (saaf taur te riwaaj): kise vi gall-baat ton baad 24 ghante de andar ik likhat wala follow-up — chaar lakeeran. Ik: shukriya. Do: ki tai hoya. Tin: main ki karangi te kado tak. Chaar: ik sawal.",
          "Chaar vicho teeja hissa sab ton zaroori hai, kyunki scope odhan hi khisakda hai jadon kise ne likhat vich likheya na hove ki kamm kehda hai. Zubaani haan mahine baad do vakh-vakh yaadan ban jandi hai.",
          "Chautha hissa — ik sawal — da support research vich hai: sawal te follow-up sawal pasandeedgi vadhaunde ne, te sawal naal thread zinda rehndi hai. Bina sawal wala message gall nu band kar dinda hai.",
        ],
      },
      {
        h: "Likhat: chhoti kyun rakhni hai",
        body: [
          "Mastroianni et al. (2021) ne 932 gall-baatan vich dikhaaya ki lok eh andaaza theek nahi laa sakde ki saamne wala kado rukna chahunda hai — te gall-baat lagbhag kade dono di marzi naal nahi mukkdi.",
          "Eh text te vi lagda hai: jis lambi explanation nu tusi 'pura jawaab' samajh rahe ho, oh saamne wale layi aksar lod ton vadh hai. Chhota message + ik saaf sawal — ohnu padhan vich asaan vi hai te jawaab den vich vi.",
          "Te har message vich dono paimaane cover karo: ik line jo kamm da tathh dasse (competence) te ik tareeka jo thanda na hove (warmth) — jive naam naal greeting te 'ji'. Eh akhri hissa Punjab da riwaaj hai, research nahi.",
        ],
      },
    ],
    points: [
      { text: "Punctuality, follow-up te message de tareeke professional riwaaj ne, research de nateeje nahi — app nu eh saaf kehna chahida hai.", ground: "convention" },
      { text: "Time te pahunchan da saabat-shuda tareeka if-then plan hai: 'jadon [physical cue], tadon main [2-minute da physical kamm]' — goal attainment te d = .65.", ground: "evidence" },
      { text: "Marzi te nahi, halaatan te bharosa karo: bag, pata, chaabi te alarm raat nu tayyar — jo raat nu ho sakda hai oh subah na chhaddo.", ground: "evidence" },
      { text: "Ik late entry ja ik latka message un-judeye gunaan de andaaze nu vi badal dinda hai (halo), te saamne wale nu pata vi nahi lagda.", ground: "evidence" },
      { text: "Har gall-baat da 24 ghante de andar 4-lakeeran wala likhat follow-up: shukriya / ki tai hoya / main ki kado tak karangi / ik sawal.", ground: "convention" },
      { text: "Message chhota rakho te ik saaf sawal naal mukaao — sawal pasandeedgi vadhaunda hai te thread zinda rakhda hai; lambi explanation aksar lod ton vadh hundi hai.", ground: "evidence" },
    ],
    example: {
      title: "45 minute wala alarm te chaar lakeeran",
      story:
        "Simran do vaari ik buyer kol 20 minute late pahunchi. Dono vaari ohne socheya 'agli vaari dhyaan rakhangi' — te eh plan nahi si, sirf ik irada si. Teeji vaari ton pehlan ohne if-then likheya: 'Jadon niklan ton 45 minute pehlan alarm vajje, tadon main bag chuk ke darwaze kol rakh dindi haan.' Cue alarm si, kamm do minute da si, te raat nu hi pata te chaabi vi darwaze kol rakhe gaye si. Oh 10 minute pehlan pahunchi te pehli vaari gall shuru hon ton pehlan ohda saah theek si. Dooja hissa us shaam da si. Pehlan oh meeting ton baad kuch nahi likhdi si — te do mahine baad scope te jhagda hunda si kyunki dono di yaad vakh si. Hun ohne chaar lakeeran bhejiyan: 'Sat Sri Akal, Sharma ji. Aj de time layi shukriya. Tai eh hoya: 12 reels, mahine de ₹38,000, ik round di edits. Main pehla draft 5 tareekh tak bhejangi. Delivery Friday theek rahegi ja Monday?' Shukriya, tathh, apna waada, te ik sawal. Us thread vich phir kade 'tusi taan kiha si' wali gall nahi hoyi.",
    },
    myths: [
      "'Client da message 5 minute de andar na mudeya taan tusi unprofessional lagde ho' — is daave da koi retrieved evidence nahi.",
      "'Punctuality character dassdi hai' — punctuality nu personality trait vaang parakhan wali koi study nahi mili; eh riwaaj hai, te ohdi keemat halo raahin padhdi hai.",
      "'Agli vaari dhyaan rakhangi' nu plan samajhna — irada te plan ik nahi; asar if-then wale plan da napeya gaya hai, irade da nahi.",
    ],
    mistakes: [
      "Irade te bharosa karna, cue-wale plan di thaan.",
      "Zubaani haan te kamm shuru kar dena, bina likhat de — scope ohdon hi khisakda hai.",
      "Punctuality de riwaaj nu 'research kehndi hai' keh ke sikhauna.",
    ],
    practice: {
      title: "Tin if-then te ik follow-up template",
      minutes: 20,
      steps: [
        "Tin halaat likho jithe tusi aksar late hunde ho — ghar jaake milna, call, te market trip.",
        "Har ik layi ik if-then likho is shakal vich: 'Jadon ___ (physical cue) hove, tadon main ___ (2 minute da physical kamm) karangi.' Cue koi aisi cheez hove jo apne aap hundi hi hai — alarm, chaah da vela, phone charge te lagna.",
        "Har plan de agge likho ki raat nu ki tayyar hovega: bag, pata, chaabi, paise. Je kuch raat nu ho sakda hai te tusi subah te chhadd rahe ho, ohnu raat vale paase likho.",
        "Hun kaagaz palto te apna follow-up template likho — pakkiyan chaar lakeeran: (1) greeting + naam + shukriya, (2) 'Tai eh hoya: …', (3) 'Main ___ ___ tareekh tak karangi', (4) ik sawal.",
        "Pichhle hafte di koi ik asli meeting chuno te us template nu us meeting layi bhar ke likho — asli number te asli tareekh naal. Bhejo nahi; sirf likho.",
        "Aakhir vich tinnon if-then uchhi aawaaz vich do-do vaari bolo, te tinnon kaagaz uthe laga dyo jithe oh cue hunda hai (alarm kol, darwaze kol, bag te).",
      ],
    },
    check: [
      {
        q: "Simran do vaari late hoyi te ohne socheya 'agli vaari dhyaan rakhangi'. Is vich kami ki hai?",
        options: [
          "Ohnu apne aap te gussa karna chahida si",
          "Eh sirf irada hai — asar us plan da napeya gaya hai jo ik physical cue naal ik chhote physical kamm nu jorhda hai",
          "Ohnu meeting hi nahi rakhni chahidi si",
          "Ohnu client ton maafi mangni chahidi si",
        ],
        answer: 1,
        why: "Implementation intentions ('jadon X, tadon Y') da asar goal attainment te d = .65 reha — te eh sirf goal rakhan ton upar wala asar hai. Irade da koi aisa napeya gaya asar nahi.",
      },
      {
        q: "Meeting ton baad da follow-up message kis naal mukana chahida hai?",
        options: [
          "Maafi naal",
          "Lambi explanation naal",
          "Kuch nahi, bas 'thanks'",
          "Ik saaf sawal naal",
        ],
        answer: 3,
        why: "Sawal te follow-up sawal pasandeedgi vadhaunde ne te thread nu zinda rakhde ne. Naal hi, lok eh andaaza galat lagaunde ne ki saamne wala kado rukna chahunda hai — so lambi explanation aksar lod ton vadh hundi hai.",
      },
    ],
    sources: [
      { label: "Gollwitzer & Sheeran (2006): Implementation intentions and goal achievement", url: "https://cancercontrol.cancer.gov/brp/constructs/implementation_intentions/goal_intent_attain.pdf" },
      { label: "Duckworth, Gendler & Gross (2016): Situational strategies for self-control", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4736542/" },
      { label: "Nisbett & Wilson (1977): The halo effect", url: "https://deepblue.lib.umich.edu/bitstream/handle/2027.42/92158/TheHaloEffect.pdf?sequence=1" },
      { label: "Ambady & Rosenthal (1992): Thin slices of expressive behavior", url: "https://business.columbia.edu/sites/default/files-efs/pubfiles/3102/slices.preprint.pdf" },
      { label: "Mastroianni et al. (2021): Do conversations end when people want them to?", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7958231" },
      { label: "Huang et al. (2017): question-asking increases liking", url: "https://www.hks.harvard.edu/centers/cpl/publications/it-doesnt-hurt-ask-question-asking-increases-liking" },
    ],
  },
  // ──────────────── Module 13: Mojoodgi te pehla asar ────────────────
  {
    id: "presence-first-impression-100ms",
    module: "presence",
    title: "Pehla asar: 100 millisecond vich ki tai ho jaanda hai",
    minutes: 8,
    after: "Ohnu pata hai ki bolan ton pehlan ki tai ho jaanda hai, oh kinna sahi hunda hai, te ohde vich oh ki kaaboo kar sakdi hai.",
    why: "Pehla asar ohnu dara ke rakhda hai. Jado ohnu pata lag jaave ki ohde vich kinna hissa ohde haath vich hai te kinna nahi, taan dar apni jagah te aa jaanda hai.",
    sections: [
      {
        h: "Jo napeya gaya hai",
        body: [
          "Willis & Todorov (2006), panj experiments: chehre nu sirf 100 millisecond dikhaun ton baad lokan de andaaze — khoobsurti, pasandeedgi, bharose-layak hona, kaabliyat, te aggressiveness — ohna andaazeyan naal kaafi milde si jo bina kise time-limit de lagaaye gaye si.",
          "Vadh time milan naal ki vadheya? Andaaze vadh negative hoye, vadh chheti bane, vadh confident hoye, te vadh vakh-vakh (differentiated) hoye. Jo nahi vadheya oh si correlation — yaani vadh time naal andaaza behtar nahi hoya.",
          "Ambady & Rosenthal (1992) ne 38 nateeje ikatthe kite jinhan vich 300 second ton ghat da observation si te saaf bahar da criterion si: ausat r = .39. Te lamba dekhan naal prediction behtar nahi hoyi.",
        ],
      },
      {
        h: "Is da matlab eh nahi ki pehla asar sahi hunda hai",
        body: [
          "r = .39 da matlab hai: thodi jaankari hai, pura jawaab nahi. Pehla asar tez hai te kuch hadd tak kamm da hai — par oh 'sahi' nahi hai.",
          "Te teen cheezan dassdiyan ne ki oh kinna dhokha de sakda hai: vadh time naal bharosa vadhda hai par accuracy nahi; halo un-judeye gunaan nu ikatthe hila dinda hai te pata vi nahi lagda; te jhooth padhan di accuracy sirf 54% de aas-paas hai, jithe 50% taan sikke naal vi aa jaanda hai.",
          "So do nateeje nikalde ne. Ik: ohde baare lok jaldi faisla kar lenge — eh sach hai. Do: ohde apne jaldi wale faisle vi ohnu bharose-layak nahi samajhne chahide — ehi doosra hissa hai jo lok bhull jande ne.",
        ],
      },
      {
        h: "Oh ki kaaboo kar sakdi hai, te ki nahi",
        body: [
          "Nahi kar sakdi: pehle 100 millisecond. Chehra, umar, kad — oh sawal hi band hai. Ohde te mehnat karna ik na-mukkan wali daud hai.",
          "Kar sakdi hai: pahunchan di haalat (time te, saah theek, haath vich phone nahi), pehla vaak (module 06 wala 20-second wala intro: ik warmth line, ik competence line, ik sawal), te oh ki oh kamre vich kis naal pehlan gall kardi hai.",
          "Te ehna tinnan nu plan vich badlan da tareeka research wala hai: jis cheez nu cue chahida hai ohnu if-then plan bana dyo ('jadon main gate te pahunchangi, tadon phone bag vich paa dangi').",
        ],
      },
      {
        h: "Jo ghadeya hoya hai",
        body: [
          "'Tuhade kol pehla asar banaun layi 7 second hunde ne' — is da koi source nahi labheya. Eh motivational speaker wali line hai. Je number chahida hai taan 100 ms wala finding hai te thin slices da r = .39 hai.",
          "'93% gall-baat non-verbal hundi hai' — eh galat hai, te eh module 09 vich poori tarah khol ke dasseya gaya hai. Ethe sirf itna: koi vi aisa number jo 'pehle 7 second' ja '93%' kehnda hai, ohnu dohrauna nahi.",
        ],
      },
    ],
    points: [
      { text: "Chehre ton trait-andaaza 100 ms vich ban jaanda hai te oh bina time-limit wale andaaze naal kaafi milda hai — bolan ton pehlan kaafi kuch padheya ja chukkeya hunda hai.", ground: "evidence" },
      { text: "Vadh time naal andaaza vadh confident te vadh negative hunda hai, par vadh sahi nahi — na dooje da tuhade baare, na tuhada dooje baare.", ground: "evidence" },
      { text: "5 minute ton ghat de thin slices nateejeyan nu ausatan r = .39 te predict karde ne — thodi jaankari, pura jawaab nahi; te lamba dekhan naal prediction behtar nahi hundi.", ground: "evidence" },
      { text: "Jo kaaboo vich hai oh chaar cheezan ne: pahunchan da time, darwaze te di haalat, pehla vaak, te phone kithe hai. Baaki te mehnat zaaya hai.", ground: "practice" },
      { text: "Jis cheez nu yaad rakhna painda hai, ohnu if-then plan bana dyo — 'jadon gate te pahunchangi, tadon phone bag vich'.", ground: "evidence" },
    ],
    example: {
      title: "Buyer de office da darwaza",
      story:
        "Simran pehli vaari ik vadde buyer de office gayi. Pure raste ohne socheya ki oh apne kamm nu kiven samjhayegi — te oh poora hissa ohne theek vi kita. Par oh office vich 12 minute late pahunchi, auto vichon utar ke saah charhda hoya, phone haath vich, te receptionist naal gall kardi hoyi phone te vi dekhdi rahi. Jis vele oh andar baithi, trust te competence da andaaza kaafi hadd tak ban chukkeya si — te oh ohde kamm de baare nahi si. Doosri vaari ohne oh chaar cheezan hi badliyan jo ohde haath vich si: 10 minute pehlan pahunchna (45-minute wala alarm wala if-then), gate te phone bag vich (dooja if-then), pehla vaak pehlan ton likheya hoya (ik warmth line, ik competence line jis vich number si, te ik sawal), te andar vaddan ton pehlan ik saah. Ohde kaam di quality dono vaari ikko jehi si. Nateeja ikko jeha nahi si. Te oh 100 millisecond — oh dono vaari ohde haath vich nahi si, te ohne dooji vaari ohna te time vi nahi zaaya kita.",
    },
    myths: [
      "'Tuhade kol 7 second hunde ne' — is daave da koi source nahi labheya. Jo numbers asli ne oh ne: 100 ms da finding, te thin slices da r = .39.",
      "'93% gall-baat non-verbal hundi hai' — galat; Mehrabian ne khud kiha ki ohdi equations sirf feelings te attitudes wali communication ton nikliyan si.",
      "'Pehla asar sahi hunda hai, pehli nazar dhokha nahi dindi' — vadh waqt naal bharosa vadhda hai accuracy nahi, halo un-judeye gunaan nu ikatthe hila dinda hai, te jhooth padhan di accuracy sirf ~54% hai.",
    ],
    mistakes: [
      "Eh samajhna ki oh pehle 10 second nu gall karke turant badal sakdi hai.",
      "Apne hi tez andaazeyan nu dooje bande baare sahi maan lena.",
      "'7 second' ja '93%' wale numbers kise nu dohrauna.",
    ],
    practice: {
      title: "Chaar cheezan jo mere haath vich ne",
      minutes: 20,
      steps: [
        "Kaagaz de upper likho: 'Jo anjaan banda mere baare pehle 5 second vich padh sakda hai.' Phir sirf chaar cheezan ton andaaza likho — pahunchan da time, darwaze te meri haalat, mera pehla vaak, te mere haath vich phone hai ja nahi.",
        "Har ik de agge likho ki abhi asal vich ki hunda hai — imaandari naal, pichhli asli mulaqat yaad karke.",
        "Hun har ik de agge ik theek karan wala kamm likho. Kamm aisa hove jo cheez badalda hove, bhavna nahi: 'bag darwaze kol raat nu', 'gate te phone bag vich'.",
        "Jinhan do nu yaad rakhna painda hai, ohna nu if-then vich badlo: 'Jadon ___ hove, tadon main ___ karangi.' Likh ke uchhi aawaaz vich bolo.",
        "Pehla vaak likho — tin hisse: ik warmth line, ik competence line jis vich ik asli number hove, te ik sawal. Phone de voice recorder te bolo te time dekho: 15 ton 25 second de vichkaar hona chahida hai.",
        "Aakhir vich kaagaz de thalle ik lakeer: 'Pehle 100 millisecond mere haath vich nahi ne. Baaki chaar cheezan ne.'",
      ],
    },
    check: [
      {
        q: "Ik meeting vich Simran ne kise bande naal 40 minute gall kiti te hun ohnu pakka yakeen hai ki banda bharose-layak hai. Research is yakeen baare ki kehndi hai?",
        options: [
          "40 minute kaafi ne, ohda yakeen theek hai",
          "Lambi mulaqat accuracy vadhaundi hai",
          "Vadh waqt naal yakeen te pakkapan vadhde ne, par prediction behtar nahi hundi",
          "Pehle 100 ms wala andaaza hamesha galat hunda hai",
        ],
        answer: 2,
        why: "Willis & Todorov vich vadh time naal andaaze vadh confident te vadh negative hoye par correlation nahi vadheya; Ambady & Rosenthal vich lamba observation prediction behtar nahi kar sakeya. Yaani vadheya oh bharosa si, jaankari nahi.",
      },
      {
        q: "Inhan vichon kehra number asli research ton aunda hai?",
        options: [
          "Thin slices (5 minute ton ghat) nateejeyan nu ausatan r = .39 te predict karde ne",
          "Pehla asar banaun layi 7 second hunde ne",
          "93% gall-baat non-verbal hundi hai",
          "Pehle 10 second vich 90% faisla ho jaanda hai",
        ],
        answer: 0,
        why: "r = .39 Ambady & Rosenthal di 38 nateejeyan wali meta-analysis ton hai. '7 second' da koi source nahi labheya te '93%' nu khud Mehrabian de apne note ne limit kar ditta si.",
      },
    ],
    sources: [
      { label: "Willis & Todorov (2006): First impressions after a 100-ms exposure to a face", url: "https://pubmed.ncbi.nlm.nih.gov/16866745/" },
      { label: "Princeton: snap judgments decide a face's character", url: "https://www.princeton.edu/news/2006/08/22/snap-judgments-decide-faces-character-psychologist-finds" },
      { label: "Ambady & Rosenthal (1992): Thin slices of expressive behavior", url: "https://business.columbia.edu/sites/default/files-efs/pubfiles/3102/slices.preprint.pdf" },
      { label: "Nisbett & Wilson (1977): The halo effect", url: "https://deepblue.lib.umich.edu/bitstream/handle/2027.42/92158/TheHaloEffect.pdf?sequence=1" },
      { label: "Bond & DePaulo (2006): Accuracy of deception judgments", url: "https://pubmed.ncbi.nlm.nih.gov/16859438/" },
      { label: "FEMA IS-242: the 7-38-55 figures are taken out of context", url: "https://emilms.fema.gov/is_0242c/media/206.pdf" },
      { label: "Gollwitzer & Sheeran (2006): Implementation intentions", url: "https://cancercontrol.cancer.gov/brp/constructs/implementation_intentions/goal_intent_attain.pdf" },
    ],
  },
  {
    id: "presence-entering-a-room",
    module: "presence",
    title: "Kamre vich kiven vaddna — te kharab asar kiven theek hunda hai",
    minutes: 9,
    after: "Oh kamre vich ja client call vich aise vadh sakdi hai ki pehle minute vich garmjoshi te kaabliyat dono pahunch jaan — te je pehlan kuch vigad gaya hove taan ohnu theek karan da sahi tareeka vart sakdi hai.",
    why: "Pehla minute baaki pure rishte nu padhan da chashma ban jaanda hai. Te je oh chashma galat ban gaya, taan ohnu badlan da ik hi tareeka hai jo data vich chaleya.",
    sections: [
      {
        h: "Pehla minute: dono paimaane",
        body: [
          "Module 11 vich naksha si — warmth te competence kis ton bande ne. Ethe sirf pehla minute hai: us minute vich jo bolya jaanda hai, ohde vich dono hon chahide ne.",
          "Competence pehle minute vich ik asli number naal pahunchda hai, adjective naal nahi. Warmth pehle minute vich is naal pahunchdi hai ki tusi kise da muqabla nahi dis rahe — mezbaan da naam laina, kise de kamm di tareef, ik referral.",
          "Tarteeb da daava na karo — 'pehlan warmth phir competence' wala source kamzor hai. Sirf eh pakka karo ki pehle minute vich dono maujood hon.",
        ],
      },
      {
        h: "Primacy: pehla minute dasvein minute ton vadh bhaari hai",
        body: [
          "Asch (1946): pehli jaankari pura impression banaundi hai te baad di har jaankari nu ohi rang ke padhaundi hai.",
          "Is layi pehle minute vich ki kiha jaave — eh ik strategy da faisla hai, koi natural cheez nahi. Oh vaak pehlan likheya hoya hona chahida hai.",
          "Te ehi vajah hai ki kamre vich sab ton pehlan kis naal gall kiti jaave, eh vi faisla hai. Mezbaan ja oh banda jis naal tuhada kamm sab ton judeya hai — oh pehlan, taan ki baaki kamra tuhanu ohde naal jurheya hoya padhe.",
        ],
      },
      {
        h: "Ki kharab pehla asar theek ho sakda hai?",
        body: [
          "Mann & Ferguson (2015): ha — implicit evaluations poori tarah ulat gayiyan. Par sirf ik shart te: jadon navi jaankari ne purane behaviour di dubara vyakhya (reinterpretation) karvaa ditti. Sirf changi jaankari jorhan naal nahi hoya. Khud lokan da 'mainu hun samajh aaya ki us vele asal vich ki hoya si' — ohi mediate karda si.",
          "Naal ik imaandaar chetaavni: Cornell wale related kamm vich highly diagnostic jaankari ne positive impression nu negative vich palatya, par negative nu palatan layi oh hamesha kaafi nahi si. Yaani asar vigadna sokha hai, bachauna aukha.",
          "So maafi te ahsaan da dher kamm nahi karda. Jo kamm karda hai oh hai: saamne wale nu us purani ghatna da nawa matlab dena, apne shabdan vich, saaf.",
        ],
      },
      {
        h: "Kapde, salika te riwaaj — imaandar labelling",
        body: [
          "Kapde te grooming baare jo pakka keha ja sakda hai oh sirf itna hai: dikhaava pehle 100 ms vich padhi jaan wali cheezan da hissa hai, te halo ohnu un-judeye gunaan tak faila dinda hai. Is ton agge jo kuch hai oh riwaaj hai.",
          "Punjab/India de riwaaj (riwaaj, research nahi): naam de naal 'ji' te honorific, jadon tak oh khud naam te na bulan; den-len te chhoohn layi sajja haath; jaffi sirf nere de rishtedaran ja ohi umar-gender de doston naal. Professional te urban mahaul vich handshake aam hai, te namaste ik qabool-shuda te sohna badal hai.",
          "Te jo folklore hai oh chhadd dyo: 'dress for the job you want', 'laal rang taaqat da rang hai', colour psychology, 'sab ton pehlan lok jutti vekhde ne' — kise da koi retrieved saboot nahi.",
        ],
      },
    ],
    points: [
      { text: "Pehle minute vich dono paimaane pahunchaao: ik asli number wali competence line te ik aisi warmth line jis vich tusi kise da muqabla na dikho.", ground: "evidence" },
      { text: "Pehla minute baaki sab nu rang dinda hai (primacy) — is layi pehla vaak pehlan ton likheya hoya hona chahida hai, mauke te socheya hoya nahi.", ground: "evidence" },
      { text: "Kamre vich sab ton pehlan mezbaan naal ja us bande naal gall karo jis naal tuhada kamm sab ton judeya hai — eh ik faisla hai, ittefaq nahi.", ground: "practice" },
      { text: "Kharab pehla asar sirf ohdon palatda hai jadon navi jaankari purani ghatna di DUBARA VYAKHYA karvaave — sirf changi jaankari jorhna kamm nahi karda.", ground: "evidence" },
      { text: "Asar vigadna sokha hai te bachauna aukha — diagnostic jaankari positive nu negative vich palat dindi hai, par ulta hamesha nahi hunda.", ground: "evidence" },
      { text: "Naam naal 'ji', den-len layi sajja haath, jaffi sirf nere wale rishteyan vich; professional mahaul vich handshake aam, namaste qabool-shuda badal.", ground: "convention" },
    ],
    example: {
      title: "Panj lakeeran da entry script — te ik repair message",
      story:
        "Simran ik buyers' meeting vich sab ton choti si. Ohne entry script pehlan likh leya si, panj lakeeran: (1) mezbaan nu naam naal te sahi tareeke naal greeting — 'Sat Sri Akal, Sharma ji'; (2) kinare wali kursi nahi, vichkaar wali; (3) warmth line — 'Tuhadi pichhli diwali wali range mainu bahut vadhia lagi si'; (4) competence line number naal — 'Main pichhle saal 14 brands layi 40 reels kite ne'; (5) ik sawal — 'Tuhadi is season di planning kis mahine shuru hundi hai?' Panj lakeeran, ik minute.\n\nDooja hissa mushkil si. Do mahine pehlan ohne ohi buyer naal ik delivery date confirm karan ton pehlan haan keh ditti si te phir date miss ho gayi si. Ohda pehla khayaal si ki ik muft shoot de ke theek kar deve — yaani ahsaan da dher, jo data vich kamm nahi karda. Ohne us di thaan us purani ghatna nu nawa matlab ditta: 'Us din main delivery date confirm karan ton pehlan haan keh gayi si — galti mere process di si, neeyat di nahi. Hun main har order written confirmation naal hi pakka karni haan.' Is naal saamne wale kol us purani ghatna nu padhan da nawa tareeka aa gaya — te ehi oh cheez hai jis ne studies vich impression palteya si, naa ki vadh ahsaan.",
    },
    myths: [
      "'Dress for the job you want', 'laal rang taaqat da rang hai', colour psychology, 'sab ton pehlan jutti vekhi jandi hai' — kise da koi retrieved saboot nahi; eh folklore hai.",
      "'Kharab asar ahsaan kar ke theek ho jaanda hai' — sirf changi jaankari jorhna kamm nahi karda; palatan layi purani ghatna di dubara vyakhya chahidi hai.",
      "'Ik vaari asar ban gaya taan kuch nahi ho sakda' — eh vi galat hai: implicit evaluations poori tarah palat gayiyan, par sirf reinterpretation naal.",
    ],
    mistakes: [
      "Sirf kaabliyat naal shuru karna te thanda padh jaana.",
      "Kharab asar nu ahsaan te muft kamm naal theek karan di koshish karni, dubara vyakhya di thaan.",
      "Colour psychology ja 'dress for the job you want' nu evidence samajh ke kharcha karna.",
    ],
    practice: {
      title: "Entry script te repair line",
      minutes: 20,
      steps: [
        "Kise ik asli aun wali mulaqat nu chuno. Kaagaz te panj lakeeran likho: (1) greeting — us khaas bande layi sahi roop, naam te 'ji' naal; (2) main kithe baithangi; (3) warmth line; (4) competence line jis vich ik asli number hove; (5) ik sawal.",
        "Lakeer 3 nu dubara padho te puchho: 'ki is vich main kise da muqabla ban rahi haan?' Je haan, taan ohnu badlo — kise de kamm da naam lao ja ik referral dyo.",
        "Pura script khade ho ke, ghar de kise darwaze kol, tin vaari bolo. Baithne di thaan vi asal vich chun ke dekho — kinara nahi.",
        "Hun kaagaz palto. Koi ik asli ghatna likho jithe tuhada asar vigaD gaya si — kise naal, kise kamm vich.",
        "Ohde layi do line likho: pehli line vich oh kamm likho jo tusi KARDE (muft kamm, maafi da dher) — te us te cross laa dyo. Dooji line vich us purani ghatna da nawa matlab likho: ki asal vich hoya si, te ohde layi tusi apne process vich ki pakka badleya hai.",
        "Dooji line nu uchhi aawaaz vich do vaari bolo. Oh 2 ton 3 lakeeran ton lambi na hove — lambi safaai dubara vyakhya nu daba dindi hai.",
      ],
    },
    check: [
      {
        q: "Simran ne do mahine pehlan ik buyer naal delivery miss kar ditti si. Kehra tareeka research de hisaab naal asar palat sakda hai?",
        options: [
          "Ohnu ik muft shoot de dena",
          "Vaar-vaar maafi mangni",
          "Kuch na kehna te waqt nu kamm karan dena",
          "Us purani ghatna da nawa matlab dena — ki asal vich hoya si te process vich ki badleya",
        ],
        answer: 3,
        why: "Mann & Ferguson vich implicit evaluations poori tarah palat gayiyan sirf ohdon jadon navi jaankari ne purane behaviour di dubara vyakhya karvaayi; sirf positive jaankari jorhna kaafi nahi si, te khud lokan di reinterpretation hi asar nu mediate kar rahi si.",
      },
      {
        q: "Kapdeyan te grooming baare pakke taur te ki keha ja sakda hai?",
        options: [
          "Sirf itna ki dikhaava pehle 100 ms vich padhi jaan wali cheezan da hissa hai te halo ohnu un-judeye gunaan tak faila dinda hai — baaki sab riwaaj hai",
          "Laal rang taaqat da asar paunda hai",
          "Jis kamm nu chahunde ho ohde hisaab naal kapde paao — eh saabat ho chukka hai",
          "Kapdeyan da koi asar nahi hunda",
        ],
        answer: 0,
        why: "Dikhaava 100 ms wale padhan vich shaamil hai te halo ohnu failaunda hai — bas ehi evidence hai. Colour psychology te 'dress for the job you want' da koi retrieved saboot nahi. Te 'koi asar nahi' vi galat hai.",
      },
    ],
    sources: [
      { label: "Fiske, Cuddy, Glick & Xu (2002): competence and warmth", url: "https://leeds-faculty.colorado.edu/dahe7472/Fiske-et-al-2002.pdf" },
      { label: "Fiske (2018): Warmth and competence endure", url: "https://journals.sagepub.com/doi/full/10.1177/0963721417738825" },
      { label: "Asch (1946): Forming impressions of personality", url: "https://www.gwern.net/doc/psychology/personality/1946-asch.pdf" },
      { label: "Mann & Ferguson (2015): Can we undo our first impressions?", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4437854/" },
      { label: "Cornell: can we undo our first impressions? (diagnosticity)", url: "https://news.cornell.edu/node/284461" },
      { label: "The Cultural Atlas: Indian culture — greetings", url: "https://theculturalatlas.org/indian-culture/indian-culture-greetings" },
      { label: "ITA: India country commercial guide — business travel", url: "https://www.trade.gov/country-commercial-guides/india-business-travel" },
      { label: "Nisbett & Wilson (1977): The halo effect", url: "https://deepblue.lib.umich.edu/bitstream/handle/2027.42/92158/TheHaloEffect.pdf?sequence=1" },
    ],
  },
  {
    id: "presence-attention-not-charisma",
    module: "presence",
    title: "Mojoodgi matlab dhyaan — charisma nahi",
    minutes: 9,
    after: "Oh us kamre vich vi apni jagah rakh sakdi hai jithe oh sab ton choti ja ikloti aurat hai — performance naal nahi, dhyaan naal.",
    why: "'Presence' nu lok koi jaadu samajhde ne jo kuch bandeyan kol hunda hai. Jo cheez asal vich napi hoyi hai oh jaadu nahi — oh eh hai ki tuhada dhyaan kithe hai te ki tusi apne vaak pure karde ho.",
    sections: [
      {
        h: "Mojoodgi da mechanism: dhyaan",
        body: [
          "Jo is pure vishe vich sab ton pukhta hai oh dhyaan hai. Weger et al. (2014): kise di gall apne shabdan vich dohrauna te hor bayaan mangna naal lokan nu salah ja sirf acknowledgement naalon kaafi vadh mehsoos hoya ki ohna nu samjhya gaya.",
          "Huang et al. (2017): sawal — khaaskar follow-up sawal — pasandeedgi vadhaunde ne, te lok eh ummeed hi nahi karde ki aisa hovega. Eyal et al. (2018): dooje baare sahi samajh puchhan ton aundi hai, sochan ton nahi.",
          "Teenon ikko paase ishara karde ne: 'mojoodgi' koi cheez nahi jo tusi kamre vich bhejde ho. Oh eh hai ki tuhada dhyaan saamne wale te hai, te oh ohnu mehsoos hunda hai.",
        ],
      },
      {
        h: "Ik second di chuppi — te eh kyun kamm kar sakdi hai",
        body: [
          "Jawaab den ton pehlan ruk jaana — is da koi sidha evidence nahi labheya. Jo labheya oh eh hai: Stivers et al. (2009) ne 10 bhashavan vich napeya ki do vaaryan de vichkaar ausat gap +208 millisecond hai te sab ton aam gap 0 hai.",
          "Matlab: ik pura second di chuppi aam gall-baat de hisaab naal bahut vaddi hai — te ehi vajah hai ki oh dhyaan khichdi hai te floor (bolan da haq) tuhade kol le aundi hai.",
          "So eh ik tactic hai jo turn-taking de data te khadi hai — koi saabat-shuda charisma technique nahi. App nu ehi kehna chahida hai. Te ohde layi faida eh hai: ik second vich jawaab socheya ja sakda hai, te ohdi aawaaz uthdi nahi.",
        ],
      },
      {
        h: "Jadon oh kamre vich sab ton choti ja ikloti aurat hai",
        body: [
          "Panj cheezan ne jinhan te bharosa kita ja sakda hai. Ik: oh andaaza lagaayegi ki kamre ne ohnu ghat pasand kita — te 'liking gap' sab ton vadda shy bandeyan vich hunda hai. Do: ohnu lagega ki ohdi har atkan sab ne vekhi — spotlight effect kehnda hai eh andaaza vadh-chadh ke hunda hai.",
          "Tin: paise di gall aun ton pehlan numbers te walk-away likhe hoye hon — ehi oh cheez hai jo anchor nu todhdi hai. Chaar: assertive aurtan nu norm torhan da khamiaza pai sakda hai, is layi 'pakka par gair-muqabla' wala roop ik asli hisaab hai, darpokpana nahi.",
          "Panj: vaddan ton pehlan apne naam naal apne aap naal gall karni — Kross et al. (2014) vich is self-distancing naal distress ghat hoyi te objective raters de hisaab naal performance behtar hoyi, te lok aun wale mushkil halaat nu khatre di thaan challenge vaang dekhan lagge.",
        ],
      },
      {
        h: "Jo mojoodgi NAHI hai",
        body: [
          "Aura, energy, vibration, 'commanding presence', 'charisma matlab magnetism', 'lok tuhada confidence mehsoos karde ne' — ehna da koi maap nahi, koi study nahi.",
          "Power posing nu physiology vaang vechna vi chhadd dyo: n = 200 wale replication vich na hormonal na behavioural asar mileya, p-curve vich koi evidential value nahi labhi, te asli paper di pehli lekhika ne khud is ton kinara kar leya. Is te vadh module 09 vich hai.",
          "Te '93% non-verbal' — Mehrabian ne khud kiha si ki ohdi equations sirf feelings te attitudes wali communication ton nikliyan si.",
          "App da vaak ikko hai: mojoodgi tuhade aas-paas koi field nahi hundi. Oh eh hai ki tuhada dhyaan kithe hai, te ki tusi apne vaak pure karde ho.",
        ],
      },
      {
        h: "Baad vich apne faisle te bharosa na karna",
        body: [
          "Meeting ton baad oh apne aap nu nateeja sunaa degi: 'bakwaas gayi'. Oh nateeja data de hisaab naal ik khaas paase jhukeya hoya hai — shy bande apne baare sab ton vadh ghat andaaza lagaunde ne.",
          "Is layi ik tabdeeli: nateeje di thaan observation likhni. 'Main ki asal vich vekheya?' — kinne bande ne jawaab ditta, kis ne naam puchheya, ki kise ne baad vich message kita. Eh cheezan dekhi jaa sakdiyan ne; 'kharab gayi' nahi.",
        ],
      },
    ],
    points: [
      { text: "Mojoodgi da napeya gaya mechanism dhyaan hai: paraphrase + hor bayaan mangna, follow-up sawal, te andaaze di thaan puchhna.", ground: "evidence" },
      { text: "Apne baare bolan ton pehlan saamne wale nu do follow-up sawal puchho — sawal pasandeedgi vadhaunde ne te lok is di ummeed hi nahi karde.", ground: "evidence" },
      { text: "Jawaab ton pehlan ik second di chuppi: eh turn-taking de data te khadi tactic hai (aam gap sirf ~208 ms hai, so ik second saaf dissda hai) — koi saabat-shuda charisma technique nahi.", ground: "practice" },
      { text: "Phone bag vich — is da koi retrieved evidence nahi; eh riwaaj hai, par halo te primacy de hisaab naal eh sasta bachaav hai.", ground: "convention" },
      { text: "Kamre vich vaddan ton pehlan apne naam naal apne aap naal gall karo — self-distancing naal distress ghat te objectively napi gayi performance behtar hoyi.", ground: "evidence" },
      { text: "Meeting ton baad nateeja na likho, observation likho — shy bande apne baare sab ton vadh ghat andaaza lagaunde ne, te apni atkan nu vadh-chadh ke noticed samajhde ne.", ground: "evidence" },
    ],
    example: {
      title: "Chaudan traders, ikko aurat",
      story:
        "Chaudan bandeyan di ik traders' meeting si te Simran ikloti aurat te sab ton choti si. Vaddan ton pehlan ohne 60 second laye: kaagaz de kone te tin shabd likhe — 'ghabraahat, sharam, kaahli'; phir hauli jahi apne aap nu kiha, 'Simran, tu eh pehlan vi kiti hai'; phir ik line, 'Main excited haan'. Andar jaan ton pehlan phone bag vich chaleya gaya (riwaaj, par sasta).\n\nKamre vich ohne pehli 10 minute apne baare kuch nahi kiha. Jo banda bol riha si, ohnu ohne do follow-up sawal puchhe — 'Oh badlaav tuhanu kado dikheya?' te 'Ohde baad tusi supplier kiven chuneya?' Jadon pehla sawal ohde te aaya, ohne ik second ruk ke jawaab ditta — bas ik second, par us kamre vich oh ik second kaafi vadda si, te ohdi aawaaz aakhir te upper nahi uthi. Jeb vich ohda money card si: target, walk-away, te do maujooda client de naam.\n\nGhar aake ohne nateeja nahi likheya. Ohne chaar observation likhiyan: do bandeyan ne naam puchheya, ik ne WhatsApp number mangeya, ik topic te kise ne ohdi gall nu kat-ke apni gall nahi kiti, te ohdi apni ik gall adhi reh gayi si. Ohda apna khayaal si ki 'bura gaya'. Ohne us khayaal nu kaagaz te 'khayaal' likh ke chhadd ditta — kyunki data kehnda hai ki eh khayaal ohde jahe bandeyan vich hamesha ik hi paase jhukda hai.",
    },
    myths: [
      "'Aura', 'energy', 'vibration', 'commanding presence', 'charisma matlab magnetism', 'lok tuhada confidence mehsoos karde ne' — kise da koi maap ja saboot nahi.",
      "'Power pose naal hormone badalde ne' — n = 200 wale replication vich na hormonal na behavioural asar mileya, p-curve vich evidential value nahi, te pehli lekhika ne khud is ton kinara kar leya.",
      "'93% gall-baat non-verbal hundi hai' — Mehrabian de apne note mutabik ohdi equations sirf feelings te attitudes wali communication ton si.",
      "'Jawaab ton pehlan ruk jaana ik saabat-shuda charisma trick hai' — is da koi sidha evidence nahi; eh sirf turn-taking de data te khadi tactic hai.",
    ],
    mistakes: [
      "Dhyaan dene di thaan 'presence' project karan di koshish karni.",
      "Meeting ton baad apne hi nateeje te yakeen kar lena.",
      "Jaadu wali shabdawali khareed laini — ohda koi referent hi nahi.",
    ],
    practice: {
      title: "Ik safe da 'room card'",
      minutes: 20,
      steps: [
        "Kaagaz de upper likho: 'ROOM CARD'. Hethan panj hisse banao.",
        "Hissa 1 — 60 second da pre-entry routine, tin lakeeran vich: (a) tin feelings de naam likhan di thaan, (b) apne naam naal apne aap naal bolan wala vaak (apna naam vart ke pura likho), (c) 'Main excited haan'.",
        "Hissa 2 — do follow-up sawal likho jo tusi apne baare kuch kehan ton PEHLAN puchhoge. Dono aise hon jo saamne wale di hune diti gall te ban sakan (jive 'Oh tuhanu kado dikheya?', 'Ohde baad tusi ki kita?').",
        "Hissa 3 — ik lakeer: 'Pehle sawal da jawaab den ton pehlan main ik second rukangi.' Hun ohnu asal vich karke dekho: uchhi aawaaz vich koi sawal apne aap nu puchho, ik second ruko, te jawaab dyo. Panj vaari.",
        "Hissa 4 — likho ki phone kithe jaayega te kis mauke te ('jadon main gate te pahunchangi, tadon phone bag vich').",
        "Hissa 5 — oh ikko sawal likho jo tusi meeting ton baad likhoge: 'Main ki asal vich vekheya?' Te ohde hethan chaar khaali lakeeran chhaddo. Nateeja likhan di jagah is card te koi nahi hai.",
        "Pura routine khade ho ke do vaari karo, te card nu ohi jagah rakho jithe tuhada bag rehnda hai.",
      ],
    },
    check: [
      {
        q: "'Presence' da oh kehra hissa hai jis de piche sach vich evidence hai?",
        options: [
          "Dhyaan — sunna, follow-up sawal, te andaaza lagaun di thaan puchhna",
          "Kamre vich apni energy bhejna",
          "Khadi hon da khaas tareeka (power pose)",
          "Bolan da khaas speed",
        ],
        answer: 0,
        why: "Weger et al., Huang et al. te Eyal et al. — teenon dhyaan wale paase ishara karde ne. 'Energy' da koi referent nahi, power posing da physiological daava replication vich khatam ho gaya, te bolan di speed da asar research vich mileya-julia hai.",
      },
      {
        q: "Meeting ton ghar aake Simran likhdi hai 'bahut bura gaya'. Is nu research de hisaab naal kiven lena chahida hai?",
        options: [
          "Eh sahi hai, ohnu apne aap te bharosa karna chahida hai",
          "Eh bilkul random hai, is da koi matlab nahi",
          "Eh ik hi paase jhukeya hoya khayaal hai — shy bande apne baare sab ton vadh ghat andaaza lagaunde ne — is layi nateeje di thaan observation likhni chahidi hai",
          "Eh sirf lambi meetingan baad hi galat hunda hai",
        ],
        answer: 2,
        why: "Liking gap wale data vich lok apne baare systematically ghat andaaza lagaunde ne te eh gap shy bandeyan vich sab ton vadda hai; spotlight effect dassda hai ki oh apni atkan nu vadh-chadh ke noticed samajhdi hai. Is layi 'nateeja' nahi, 'main ki vekheya' likhna chahida hai.",
      },
    ],
    sources: [
      { label: "Weger et al. (2014): active listening in initial interactions", url: "https://reachfamilies.umn.edu/sites/default/files/prtw/2021-09/Weger_2014__2021091010606.pdf" },
      { label: "Huang et al. (2017): question-asking increases liking", url: "https://www.hks.harvard.edu/centers/cpl/publications/it-doesnt-hurt-ask-question-asking-increases-liking" },
      { label: "Eyal, Steffel & Epley (2018): Perspective mistaking", url: "https://static1.squarespace.com/static/55917f64e4b0cd3b4705b68c/t/5cbe54fb71c10bbdc16e0dbc/1555977471661/eyal.steffel.epley.2018.pdf" },
      { label: "Stivers et al. (2009): universals and cultural variation in turn-taking", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2705608" },
      { label: "Boothby et al. (2018): The liking gap in conversations", url: "https://faculty.wharton.upenn.edu/wp-content/uploads/2020/05/The-Liking-Gap-in-Conversations.pdf" },
      { label: "Gilovich, Medvec & Savitsky (2000): The spotlight effect", url: "https://pubmed.ncbi.nlm.nih.gov/10707330/" },
      { label: "Kross et al. (2014): Self-talk as a regulatory mechanism", url: "https://pubmed.ncbi.nlm.nih.gov/24467424/" },
      { label: "Ranehill et al. (2015): Assessing the robustness of power posing", url: "https://www.zne.uzh.ch/dam/jcr:e5fc4c3c-d50e-4aa9-96ab-4389e426d20d/Psychological%20Science-2015-Ranehill-0956797614553946.pdf" },
      { label: "Simmons & Simonsohn (2017): Power posing — p-curving the evidence", url: "https://faculty.wharton.upenn.edu/wp-content/uploads/2017/05/Simmons-Simonsohn-2017.pdf" },
      { label: "Carney (2016): My position on power poses", url: "https://faculty.haas.berkeley.edu/dana_carney/pdf_my%20position%20on%20power%20poses.pdf" },
    ],
  },
];
