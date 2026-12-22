// Growth Part B — modules 06 Greetings, 07 Emotional Regulation, 08 Confidence, 09 Body Language.
// Written by hand from the retrieved research report. Every point says how solid it is,
// every source URL is one that was actually retrieved. Nothing here diagnoses or treats anything.

import type { GrowthLesson } from "./types";

export const LESSONS_B: GrowthLesson[] = [
  // ───────────────────── Module 06: Milna te apni jaan-pehchaan ─────────────────────
  {
    id: "greetings-sat-sri-akal-namaste-handshake",
    module: "greetings",
    title: "Sat Sri Akal, Namaste, te haath milauna",
    minutes: 7,
    after: "Tusi Punjab vich kise nu vi — vadde, client, anjaan, bahar de bande nu — bina atke mil sakde ho.",
    why: "Pehli mulaqat de pehle 5 second vich hi fasla tay ho janda hai ki tusi apne lagde ho ja paraye. Te eh hissa sikhan vich sab ton sasta hai.",
    sections: [
      {
        h: "Punjab vich: Sat Sri Akal te Fateh",
        body: [
          "Punjabi Sikhan vich rozana da greeting 'Sat Sri Akal' hai, haath jod ke. Par Sikh Rehat Maryada ik Sikh nu doojhe Sikh nu milan vele 'Waheguru ji ka Khalsa, Waheguru ji ki Fateh' kehan layi kehndi hai — te jawab vich vi ohi lafz.",
          "Amritdhari Sikh aksar Sat Sri Akal nu sabhiyacharak (cultural) mandde ne, maryada da hukam nahi. Matlab: dove galat nahi, par Fateh zyada rasmi te maryada-mutabik hai.",
          "Eh gall dhyan rakho ki eh sab convention hai — reet hai, research nahi. Kise nu ghalat kehan di lod nahi; tuhanu bas pata hona chahida ki kadon kehri gall thik baithdi hai.",
        ],
      },
      {
        h: "India vich aam tor te: Namaste te handshake",
        body: [
          "Namaste (aam) ja Namaskar (rasmi) — hatheliyan jod ke, thoda sir jhukaa ke. Shehran vich te professional thaanvan te handshake aam hai.",
          "Aurat hon de naate sab ton safe rule: saamne wale nu pehal karan dyo. Je oh haath vadhaunda hai taan mila lo; je nahi vadhaunda, taan namaste kar dyo. Kai mard te kai auratan dooje gender nu chhuhna pasand nahi karde, te eh na-pasand kise di beizzati nahi hundi.",
          "Guides is gall te poori tarah ik-mat nahi ne ki aurat te mard vich pehal kaun kare. Isse layi 'dooje nu pehal karan dyo, warna namaste' sab ton vadhia default hai — eh dove suratan vich sahi rehnda hai.",
        ],
      },
      {
        h: "Vaddeyan naal: charan sparsh",
        body: [
          "Vaddeyan ja guru de saamne pairan nu ja dharti nu hath laana (charan sparsh) ik rasmi satkaar da tareeka hai. Jawab aksar sir te hath rakh ke asees de roop vich aunda hai.",
          "Eh har kise naal nahi — pariwaar, bahut nere de vadde, ja dharmik hasti naal. Client naal nahi.",
        ],
      },
      {
        h: "Handshake bare research ki kehndi hai",
        body: [
          "Ik chhoti fMRI study (Dolcos te sathi, 2012) vich 18 bandeyan nu animated meeting videos dikhaayiyan gayiyan. Jithe milan ton pehlan handshake si, othe nucleus accumbens vich zyada activity dikhi, te lekhakan da kehna si ki handshake change asar nu vadhaunda te maade asar nu naram kar dinda hai.",
          "Par imaandari naal: 18 bande, animated videos, te dekhan wale — karan wale nahi. Eh ishara hai, saboot nahi. Handshake nu 'deal jitan da tareeka' keh ke vechan wali gall galat hai.",
        ],
      },
    ],
    points: [
      { text: "Punjabi Sikh sangat vich rozana 'Sat Sri Akal', haath jod ke; rasmi te maryada-mutabik 'Waheguru ji ka Khalsa, Waheguru ji ki Fateh'.", ground: "convention" },
      { text: "Shehri te professional mahaul vich Namaste/Namaskar har thaan safe hai — koi chhoohna nahi, koi gender da sawaal nahi.", ground: "convention" },
      { text: "Handshake vich pehal dooje nu karan dyo; haath na vadhe taan namaste kar dyo.", ground: "convention" },
      { text: "Vaddeyan te dharmik hastiyan naal charan sparsh satkaar da rasmi tareeka hai; client naal nahi.", ground: "convention" },
      { text: "Handshake dekhan naal dimaag de reward hisse vich activity vadhi — par study chhoti si (n=18, animated videos), is layi ishara samjho, pakka saboot nahi.", ground: "evidence" },
      { text: "Jis bande naal roz milna hai, ohda greeting pehlan ton tay kar ke rakho — mauke te socha nahi janda.", ground: "practice" },
    ],
    example: {
      title: "Jalandhar de kapde bazaar vich ik din",
      story:
        "Simran teen bandeyan nu milli. Vadde Sikh dukandaar nu: haath jod ke 'Sat Sri Akal, ji'. Delhi ton aaye naujawaan buyer nu, blazer vich: 'Namaste' — te haath othe hi vadhaaya jad ohne pehlan vadhaaya. Shaam nu ghar apni naani nu: charan sparsh. Ik din, teen alag-alag sahi greeting. Kise vich koi confusion nahi si, kyunki ohne pehlan ton soch rakhia si ki kis naal ki karna hai — mauke te nahi socheya.",
    },
    myths: [
      "'Strong handshake ton banda da character pata lagda hai' — koi saboot nahi, nira kissa hai. Handshake sirf ik rasam hai.",
      "'Sat Sri Akal Sikh dharam da hukam hai' — Rehat Maryada asal vich Fateh kehan layi kehndi hai; Sat Sri Akal rozana da sabhiyacharak greeting hai.",
      "'Handshake naal deal pakki hundi hai' — jis study da hawala dita janda hai ohde vich sirf 18 bande si te oh animated video dekh rahe si. Ishara hai, saboot nahi.",
    ],
    mistakes: [
      "Vadde mard nu pehlan haath vadhaa dena, jo shayad dooje gender nu chhuhna pasand na karda hove.",
      "Apne pariwaar de tareeke nu saare Punjab da niyam samajh lena.",
      "Handshake wali fMRI study nu 'science' keh ke doojeyan nu sikhaauna.",
    ],
    practice: {
      title: "Chhe greeting, mirror de saamne",
      minutes: 20,
      steps: [
        "Kaagaz te 6 kataaran banao: vadda Sikh mard, vaddi aurat, naujawaan shehri client, bahar da (foreign) client, dharmik hasti, apni umar da saathi.",
        "Har kataar de saamne do column: (1) exact lafz jo tusi bologe, (2) hath/sir di position (jode hath, vadhaaya hath, charan sparsh).",
        "Hun mirror de saamne khade ho ke chhe de chhe bolo — lafz te hath, dove ikatthe. Har ik do vaari.",
        "Jehde do tuhanu sab ton ajeeb lagge, ohna nu 5-5 vaari hor bolo.",
        "Aakhri 3 minute: kaagaz palat ke likho ki agle hafte tusi asal vich kis-kis nu milan wale ho, te har ik de agge ohdi kataar da number likho.",
      ],
    },
    check: [
      {
        q: "Tuhanu ik meeting vich ik vadda mard milda hai te oh haath nahi vadhaunda. Sab ton theek ki hai?",
        options: [
          "Khud haath vadhaa dena, nahi taan kamzor lagoge",
          "Kuch na karna te chup khade rehna",
          "Haath jod ke namaste/Sat Sri Akal keh dena",
          "Ohde pairan nu hath laana",
        ],
        answer: 2,
        why: "Dooje nu pehal karan dena safe default hai. Haath na vadhe taan namaste har thaan sahi baithda hai — na chhoohna, na koi gender da sawaal. Charan sparsh pariwaar/dharmik hastiyan layi hai, client ja business meeting layi nahi.",
      },
      {
        q: "Handshake wali fMRI study nu lesson vich kiven pesh karna chahida hai?",
        options: [
          "Ishare vang — chhoti study, dekhan waleyan te animated video, is layi pakka saboot nahi",
          "Pakke saboot vang ki handshake deal pakki kardi hai",
          "Jhooth vang — ohnu bilkul chhadd dena chahida hai",
          "Reet vang, jive Sat Sri Akal",
        ],
        answer: 0,
        why: "Study asal vich hoyi si te natija dikhia si, par 18 bande, animated videos, te participants nahi balki dekhan wale. Matlab eh ishara hai — na ohnu jhooth kehna theek hai, na ohnu 'proof' keh ke vechna.",
      },
    ],
    sources: [
      { label: "Sikh Coalition FAQ: about Sikhs", url: "https://www.sikhcoalition.org/about-sikhs/faq/" },
      { label: "SikhiWiki: Sat Sri Akal", url: "https://www.sikhiwiki.org/index.php/Sat_Sri_Akal" },
      { label: "The Cultural Atlas (SBS): Indian Culture — Greetings", url: "https://theculturalatlas.org/indian-culture/indian-culture-greetings" },
      { label: "International Trade Administration: India Country Commercial Guide — Business Travel", url: "https://www.trade.gov/country-commercial-guides/india-business-travel" },
      { label: "West Yorkshire Combined Authority: Understanding Business Culture in India", url: "https://www.westyorks-ca.gov.uk/resources/understanding-business-culture-in-india" },
      { label: "Dolcos et al. (2012): The Power of a Handshake (Beckman Institute)", url: "https://beckman.illinois.edu/news/article/2012/10/19/833c5312-07dc-499e-b192-941f95db727b" },
    ],
  },
  {
    id: "greetings-warmth-competence-intro",
    module: "greetings",
    title: "Apni pehchaan 20 second vich: apnapan te kaabliyat, dove",
    minutes: 7,
    after: "Tusi apna te apne kamm da intro 20 second vich de sakde ho — apnapan pehlan, kaabliyat naal, te aakhir vich ik sawaal.",
    why: "Anjaan bandeyan naal tuhada intro tuhadi keemat tay karda hai. Zyadatar log sirf kaabliyat dasde ne te apnapan bhul jande ne — ja maafi mangan lag painde ne.",
    sections: [
      {
        h: "Log tuhanu do paimaneyan te taulde ne",
        body: [
          "Fiske te sathiyan (2002) di research mutabik samajik soch de do mukh paimane ne: warmth (apnapan — eh banda mere naal hai ja khilaaf?) te competence (kaabliyat — eh kuch kar vi sakda hai?).",
          "Fiske (2018) da kehna hai ki warmth bunyaadi hai, kyunki iraada hi dasda hai ki saamne wala karega ki. Pehlan oh jaanna chahunde ne ki tusi khatra ho ja saath, phir eh ki tusi kamm kar sakde ho.",
          "Dhyan rakho: 'warmth pehlan judge hundi hai' wali mashhoor gall kamzor sourced hai. Research eh pakka kehndi hai ki eh do paimane ne — eh nahi ki ik pehlan te dooja baad vich. Is layi assi ohna nu 'dove cover karo' keh ke sikhaunde haan, 'pehlan eh phir oh' keh ke nahi.",
        ],
      },
      {
        h: "Intro kinna chhota chahida hai",
        body: [
          "Willis te Todorov (2006): chehre ton banne wale impression 100 millisecond vich tay ho jande ne; zyada time dene naal faisla badalda nahi, bas bharosa vadhda hai ki faisla sahi hai.",
          "Ambady te Rosenthal (1992) de meta-analysis mutabik 5 minute ton ghat de 'thin slices' ton interpersonal natije ausatan r ≈ .39 te predict ho jande ne — te zyada der dekhan naal prediction behtar nahi hoyi.",
          "Natija: tuhadi lambi safai koi nahi sun reha. Tuhada kamm hai 20 second vich teen cheezan rakh dena, phir chup ho jana.",
        ],
      },
      {
        h: "Teen jumle da dhancha",
        body: [
          "Jumla 1 — apnapan: kithon ho, kiven kamm karde ho, aam zubaan vich. Jumla 2 — kaabliyat: ik thos number ja ik thos cheez (kinne client, kinne saal, ki banaya). Jumla 3 — sawaal: floor saamne wale nu de dyo.",
          "Sawaal naal khatam karan da faida: Huang te sathiyan (2017) di research mutabik sawaal puchhan naal — khaas kar follow-up sawaal — saamne wala tuhanu zyada pasand karda hai. Te tuhanu performance karni vi band ho jandi hai.",
          "Maafi de lafz kadh dyo: 'bas chhota jeha kamm', 'vaise taan main pro nahi', 'sorry main zyada bol gayi'. Eh warmth nahi vadhaunde — kaabliyat ghataunde ne.",
        ],
      },
    ],
    points: [
      { text: "Samajik soch de do mukh paimane warmth (apnapan) te competence (kaabliyat) ne — intro vich dove cover karo.", ground: "evidence" },
      { text: "'Warmth hamesha pehlan judge hundi hai' — eh kamzor sourced hai; dove paimane cover karna kaafi hai, tarteeb te lado nahi.", ground: "evidence" },
      { text: "Chehre ton trait da impression ~100 ms vich ban janda hai; 5 minute ton ghat de thin slices ausatan r ≈ .39 te natije predict karde ne.", ground: "evidence" },
      { text: "Intro nu teen jumleyan vich rakho: apnapan, ik thos number, ik sawaal — 15 ton 25 second.", ground: "practice" },
      { text: "Sawaal naal khatam karo: sawaal te follow-up puchhan naal saamne wale di pasand vadhdi hai.", ground: "evidence" },
      { text: "Maafi de lafz ('bas chhota jeha kamm') intro vichon kadh dyo — eh professional mahaul di aam samajh hai.", ground: "convention" },
    ],
    example: {
      title: "Ludhiana de boutique-owners de meetup vich",
      story:
        "Simran da purana intro: 'Ji main... main bas ghar ton thoda bahut reels da kamm kardi haan, vadda kuch nahi.' Naya intro: 'Sat Sri Akal, main Simran. Main Ludhiana ton haan — ghar ton kamm kardi haan. Main chhote brands layi reels te product photos banaundi haan, pichhle saal 14 brands naal kamm kita. Tuhada kamm kehdi line vich hai?' Pehla jumla apnapan dinda hai, dooja thos kaabliyat (14 brands), teeja gall saamne wale nu de dinda hai. Aakhri vaari ohne maafi da ik vi lafz nahi vartya — te gall aage chal payi.",
    },
    myths: [
      "'Pehlan apni saari qualification dasso' — eh sirf competence cover karda hai te warmth chhadd dinda hai; log dove dekhde ne.",
      "'Pehla impression badalan layi time chahida hai, is layi lamba intro dyo' — chehre da faisla ~100 ms vich ho janda hai te zyada time sirf bharosa vadhaunda hai, faisla nahi badalda.",
    ],
    mistakes: [
      "Sirf credentials ginaana — kaabliyat cover ho gayi, apnapan reh gaya.",
      "Maafi naal shuru karna ('main bas chhota jeha kamm kardi haan').",
      "Sawaal naal khatam na karna, jis karke tuhanu hi bolde rehna painda hai.",
    ],
    practice: {
      title: "Teen jumle, recorder te mirror",
      minutes: 20,
      steps: [
        "Kaagaz te teen lakeeran khicho te upar likho: 1-apnapan, 2-kaabliyat (thos number), 3-sawaal.",
        "Har lakeer te ik jumla likho. Jumla 2 vich ik asli number zaroor hove — kinne client, kinne saal, kinne order.",
        "Phone de recorder te intro record karo. Time dekho: 15 ton 25 second de vich hona chahida hai. Lamba hai taan kato.",
        "Ik vaari sun ke kaagaz te har maafi wala lafz round karo ('bas', 'thoda bahut', 'vaise', 'sorry').",
        "Oh saare lafz kaadh ke dobara record karo. Dove recording ik-ik vaari sun ke faisla likho: kehri vadhia si te kyun.",
        "Aakhir vich ohi intro mirror de saamne khade ho ke teen vaari bolo, bina kaagaz dekhe.",
      ],
    },
    check: [
      {
        q: "Simran da intro: 'Main Simran, B.Com kita, phir 2 saal digital marketing agency vich kamm kita, hun freelance kardi haan.' Is vich ki ghatt hai?",
        options: [
          "Kaabliyat — ohne apni padhai te kamm nahi dassya",
          "Apnapan te sawaal — saara intro sirf qualification hai te gall othe hi ruk jandi hai",
          "Kuch vi nahi, eh poora intro hai",
          "Lambai — eh 20 second ton bahut ghatt hai",
        ],
        answer: 1,
        why: "Kaabliyat taan poori tarah cover hai. Par apnapan (kithon hai, kiven kamm kardi hai, aam zubaan) te aakhri sawaal dove ghaayab ne — is layi floor ohde kol hi reh janda hai te ohnu performance jaari rakhni paindi hai.",
      },
      {
        q: "Pehle impression bare research da sab ton kamm da natija ki hai?",
        options: [
          "Tuhanu intro lamba te detail-wala karna chahida hai",
          "Pehla impression kadi nahi badalda",
          "Sirf kapde matter karde ne",
          "Faisla bahut jaldi ban janda hai, te vaddha time ohnu badalda nahi — sirf bharosa vadhaunda hai",
        ],
        answer: 3,
        why: "Chehre ton trait da faisla ~100 ms vich ban janda hai te zyada dekhan naal sirf confidence vadhdi hai, accuracy nahi. 5 minute ton ghat de thin slices vi r ≈ .39 te natije predict karde ne. Is layi chhota, tay-shuda intro behtar hai — lamba nahi.",
      },
    ],
    sources: [
      { label: "Fiske, Cuddy, Glick & Xu (2002): A Model of (Often Mixed) Stereotype Content", url: "https://leeds-faculty.colorado.edu/dahe7472/Fiske-et-al-2002.pdf" },
      { label: "Fiske (2018): Stereotype Content — Warmth and Competence Endure", url: "https://journals.sagepub.com/doi/full/10.1177/0963721417738825" },
      { label: "Cuddy, Glick & Beninger (2011): The Dynamics of Warmth and Competence Judgments", url: "https://www.amycuddy.com/articles/journal-articles/category/2011" },
      { label: "Willis & Todorov (2006): First Impressions After a 100-Ms Exposure to a Face", url: "https://pubmed.ncbi.nlm.nih.gov/16866745/" },
      { label: "Ambady & Rosenthal (1992): Thin Slices of Expressive Behavior (meta-analysis)", url: "https://business.columbia.edu/sites/default/files-efs/pubfiles/3102/slices.preprint.pdf" },
      { label: "Huang, Yeomans, Brooks, Minson & Gino (2017): Question-Asking Increases Liking", url: "https://www.hks.harvard.edu/centers/cpl/publications/it-doesnt-hurt-ask-question-asking-increases-liking" },
    ],
  },
  {
    id: "greetings-remembering-names",
    module: "greetings",
    title: "Naam yaad rakhna: dobara yaad karo, dobara na padho",
    minutes: 6,
    after: "Tusi naye bande da naam hafte baad vi yaad rakh sakde ho — retrieval practice naal, kise trick naal nahi.",
    why: "Naam bhul jaana sab ton aam te sab ton mehnga chhota nuksaan hai. Te ohda hal mehnat nahi — tareeka hai.",
    sections: [
      {
        h: "Yaad karna, padhna nahi",
        body: [
          "Landauer te Bjork (1978) ne naam de joreyan te kamm kita te paaya ki vadhde (expanding) waqfeyan naal dobara yaad karan di practice ton recall sab ton vadhia rehnda hai.",
          "Carpenter te DeLosh (2005) ne chehra-naam de jore sidhe test kite — chaar experiment, testing te spacing de asar te — te ohna hi usoolan te bani naam-yaad karan diyan techniques bare gall kiti.",
          "Asal farq eh hai: list nu dobara padhna retrieval practice nahi hai. Retrieval practice da matlab hai khaali kaagaz ton naam yaad karna, te phir note check karna. Pehlan yaad karo, phir dekho — ulta nahi.",
        ],
      },
      {
        h: "Waqfeyan di tarteeb pakki nahi hai",
        body: [
          "Kang, Lindsey, Mozer te Pashler (2014) ne dikhaya ki lamme arse de baad yaad rakhan layi barabar (equal-interval) waqfe expanding waqfeyan ton behtar vi ho sakde ne.",
          "Matlab: pakki gall eh hai ki dobara yaad karna kamm karda hai. Kehri tarteeb sab ton vadhia hai — eh abhi tay nahi hoya.",
          "Praktikal faisla: tarteeb te time na khapaao. Bas eh pakka karo ki tusi us din 3-4 vaari, vadh-de waqfeyan te, kaagaz ton nahi — dimaag ton naam kadhe ne.",
        ],
      },
      {
        h: "Kinne naam, te kis bare jhooth bolya janda hai",
        body: [
          "20 bandeyan de meetup vich 20 naam yaad karan di koshish asal vich 20 de 20 bhula dindi hai. 5 naam pakke yaad hona 20 naam dhundle hon ton bahut behtar hai. Pehlan oh chuno jina naal dobara kamm pena hai.",
          "Mashhoor mnemonic trick — naam nu kise cheez naal rhyme karna, naam nu ohde matthe te likhya hoya socha — ohna layi koi research nahi labhdi. Na matlab eh ki oh nuksaan karde ne; matlab eh ki ohnu 'proven' kehna jhooth hai. Jis cheez da saboot hai oh retrieval practice hai.",
        ],
      },
    ],
    points: [
      { text: "Naam de joreyan te vadh-de waqfeyan naal dobara yaad karan di practice ton recall sab ton vadhia rehya (Landauer & Bjork).", ground: "evidence" },
      { text: "Chehra-naam de joreyan te testing te spacing de asar sidhe test kite gaye ne (Carpenter & DeLosh) — matlab eh sirf list-yaad karan di gall nahi.", ground: "evidence" },
      { text: "List dobara padhna retrieval practice nahi hai; khaali kaagaz ton yaad karna hai, te check baad vich.", ground: "evidence" },
      { text: "Sab ton vadhia waqfa-tarteeb tay nahi hoyi — lamme arse layi barabar waqfe expanding ton behtar vi ho sakde ne.", ground: "evidence" },
      { text: "Ik meetup vichon 5 naam pakke karo, 20 nahi — jina naal dobara kamm pena hai, pehlan oh.", ground: "practice" },
    ],
    example: {
      title: "20 bandeyan da meetup, 6 naam",
      story:
        "Simran ne 20 bandeyan de meetup vichon sirf 6 naam chune — oh 6 jina naal ohda kamm pena si. Phir ohne us shaam ohna nu vadh-de waqfeyan te yaad kita: bahar nikaldeyan hi (dimaag ton), 10 minute baad, ik ghante baad, agli savair, te do din baad. Har vaari pehlan yaad kita, phir phone de note naal check kita — kadi ulta nahi. Agle hafte call te ohne teenan client nu naam naal bulaya. Ohne koi mnemonic trick nahi varti; ohne sirf dimaag ton kadhia, kaagaz ton nahi.",
    },
    myths: [
      "'Naam nu kise cheez naal rhyme karo ja ohde matthe te likhya hoya socho' — in tricks layi koi retrieved saboot nahi hai. Ohnu 'proven' kehna galat hai; jis cheez da saboot hai oh dobara yaad karna hai.",
      "'Naam list dobara padh lo, yaad ho jaanda hai' — dobara padhna retrieval practice nahi; asar yaad karan naal aunda hai, dekhan naal nahi.",
    ],
    mistakes: [
      "List dobara padhna te samajhna ki practice ho gayi.",
      "20 naam yaad karan di koshish — 5 pakke 20 dhundleyan ton vadhia ne.",
      "Kise mnemonic trick nu research-based samajh lena.",
    ],
    practice: {
      title: "Khaali kaagaz ton 8 naam",
      minutes: 20,
      steps: [
        "Khaali kaagaz te pichhle mahine mille 8 bandeyan de naam likho — sirf dimaag ton, koi phone ja note nahi dekhna. Jithe naam nahi aunda, othe chehra ja thaan likh dyo.",
        "Hun phone de notes/contacts kholo te mark karo: kehde sahi si, kehde galat, kehde bilkul nahi aaye.",
        "Kaagaz palat dyo. 10ve minute te dobara saare 8 naam khaali kaagaz ton likho — phir ton bina dekhe.",
        "Phir check karo te farq note karo: kinne vadh sahi aaye.",
        "19ve minute te teeji vaari khaali kaagaz ton likho. Eh teen vaari vadh-de waqfeyan te yaad karna hi asal drill hai.",
        "Aakhri minute: ohna 3 naavan de agge tick lagao jina naal agle hafte asal vich kamm pena hai — agli vaari sirf ohi 3 dohraana hai.",
      ],
    },
    check: [
      {
        q: "Simran meetup ton ghar aa ke 10 naavan di list banaundi hai te ohnu roz savere padhdi hai. Hafte baad ohnu zyadatar naam yaad nahi. Asal galti ki hai?",
        options: [
          "Ohne 10 naam likhe, 5 likhne chahide si",
          "Ohne list dobara padhi — yaad karan di jagah dekhan di practice kiti",
          "Ohne savere padhya, raat nu padhna chahida si",
          "Ohne kaagaz varteya, phone varatna chahida si",
        ],
        answer: 1,
        why: "Padhna retrieval practice nahi. Asar dimaag ton kadhan naal aunda hai: pehlan khaali kaagaz ton yaad karo, phir list naal check karo. (10 di jagah 5 chunna vi madad karda, par asal galti padhan wali hai.)",
      },
      {
        q: "Waqfeyan di tarteeb bare lesson ki kehnda hai?",
        options: [
          "Hamesha vadh-de waqfe hi sahi ne, eh tay ho chukka hai",
          "Waqfeyan da koi matlab nahi, sirf gintee matter kardi hai",
          "Dobara yaad karna pakki gall hai; sab ton vadhia tarteeb abhi tay nahi hoyi",
          "Roz ikko waqfa hi ikko tareeka hai",
        ],
        answer: 2,
        why: "Landauer & Bjork vich expanding schedule vadhia rahya, par Kang te sathiyan mutabik lamme arse layi barabar waqfe vadh sakde ne. Is layi sikhaun wali gall retrieval practice hai — schedule bare pakka dawa karna imaandari nahi hovega.",
      },
    ],
    sources: [
      { label: "Landauer & Bjork (1978): Optimum Rehearsal Patterns and Name Learning", url: "https://bjorklab.psych.ucla.edu/wp-content/uploads/sites/13/2016/07/Landauer.Bjork_.1978.pdf" },
      { label: "Carpenter & DeLosh (2005): face–name testing and spacing effects", url: "https://www.gwern.net/docs/spaced-repetition/2005-carpenter.pdf" },
      { label: "Kang, Lindsey, Mozer & Pashler (2014): retention interval and practice schedule", url: "https://home.cs.colorado.edu/~mozer/Research/Selected%20Publications/reprints/KangLindseyMozerPashler2014.pdf" },
    ],
  },

  // ───────────────────── Module 07: Jazbaat sambhalna ─────────────────────
  {
    id: "emotions-gross-five-points",
    module: "emotions",
    title: "Gross da paanch-point model: jazbaat kithe rok sakde ho",
    minutes: 7,
    after: "Tusi oh paanch thaanvan naam le ke dass sakde ho jithe jazbaat badlya ja sakda hai, te sab ton pehla available point chun sakde ho.",
    why: "Zyadatar log jazbaat nu sirf aakhri mauke te rokan di koshish karde ne — jad gussa chadh chukka hunda hai. Othe hi oh sab ton mehnga hunda hai.",
    sections: [
      {
        h: "Paanch point",
        body: [
          "Gross (1998) de model mutabik jazbaat paanch thaanvan te badlya ja sakda hai: situation selection (kehra mahaul chunna), situation modification (mahaul nu badalna), attentional deployment (dhyan kithe rakhna), cognitive change (us gall nu kiven padhna), te response modulation (jo andar aa chukka hai ohnu bahar aun ton rokna).",
          "Eh tarteeb vich ne — pehla point vaqt vich sab ton pehlan aunda hai, aakhri sab ton baad. Jina pehlan tusi haath paao, ona sasta.",
          "Situation selection matlab: kehde kamm, kehde log, kehdi thaan — un de sambhaavit jazbaati asar nu dekh ke chunna. Cognitive change (reappraisal) matlab: us hi gall nu hor tareeke naal padhna, taan ki ohda asar ghat hove.",
        ],
      },
      {
        h: "Pehla te aakhri point ik barabar nahi",
        body: [
          "Pehlan kamm karan waliyan strategies da asar-profile aakhir vich kamm karan waliyan ton vakhra hai. Aakhri point (response modulation / dabaauna) jazbaat nu bahar aun ton rokda hai, par andar oh ohi da ohi rehnda hai — eh agli lesson da poora vishay hai.",
          "Eh ohi logic hai jo discipline wale module vich si: mahaul pehlan badlo, mauke te lado nahi. Sab ton pehla haath sab ton sasta painda hai.",
        ],
      },
      {
        h: "Par 'bachna' har gall da jawab nahi",
        body: [
          "Situation selection da galat istemaal: har oh cheez chhadd dena jis vich dar lagda hai. Je tusi har client call, har meeting, har bazaar ton bachoge, taan jazbaat taan sambhal gaya par kamai ruk gayi.",
          "Niyam eh hai: jis cheez da tuhade kamm naal lena-dena nahi, othe selection varto. Jis cheez ton kamai aundi hai, othe modification, attention te reappraisal varto — bachna nahi.",
        ],
      },
    ],
    points: [
      { text: "Jazbaat paanch thaanvan te badlya ja sakda hai: situation selection, situation modification, attentional deployment, cognitive change, response modulation.", ground: "evidence" },
      { text: "Pehlan kamm karan waliyan strategies da asar-profile baad vich kamm karan waliyan ton vakhra hai — is layi sab ton pehla available point chuno.", ground: "evidence" },
      { text: "Reappraisal (cognitive change) matlab us hi gall nu hor tareeke naal padhna, taan ki ohda jazbaati asar ghat hove.", ground: "evidence" },
      { text: "Kamai wale mauke te situation selection (bachna) na varto — othe modification te reappraisal varto.", ground: "practice" },
      { text: "Har recurring jazbaati halaat layi paanchon box pehlan ton bhar ke rakho — mauke te model yaad nahi aunda.", ground: "practice" },
    ],
    example: {
      title: "Sunday di roti te taana",
      story:
        "Simran da ik rishtedaar har Sunday di roti te ohde business bare taana maarda hai: 'eh kamm kuch nahi, viah kar lai.' Paanch option: na jaana (selection); door wali kursi te bethna te 2 vaje tak nikal jaana (modification); dhyan apni bhaanji de bachheyan te rakhna (attentional); ohde taane nu paise bare ohdi apni fikar vang padhna, apne upar faisle vang nahi (reappraisal); ja mez te gussa pee jaana (response modulation — sab ton mehnga). Ohne modification te reappraisal dove chune — pariwaar vi nahi chhadya, te shaam kharab vi nahi hoyi.",
    },
    myths: [
      "'Jazbaat te kaaboo da matlab hai mauke te khud nu rokna' — model mutabik mauke te rokna aakhri te sab ton mehnga point hai; pehle chaar point us ton pehlan aa jande ne.",
      "'Har reframe positive thinking hai' — reappraisal da matlab masla jhutlaauna nahi, ohnu dobara theek padhna hai.",
    ],
    mistakes: [
      "Hamesha aakhri point (dabaauna) chunna, kyunki pehle point 'bhajan' lagde ne.",
      "Har reappraisal nu 'positive thinking' keh ke rad kar dena.",
      "Situation selection naal har oh cheez chhadd dena jithon kamai aundi hai.",
    ],
    practice: {
      title: "Paanch box, ik asli halaat",
      minutes: 20,
      steps: [
        "Ik aisa halaat chuno jo vaar-vaar aunda hai te har vaari tuhanu kharab karda hai. Ohnu ik line vich likho — thaan, bande te vela naal.",
        "Kaagaz te paanch box banao te naam likho: mahaul chunna, mahaul badalna, dhyan, dobara padhna, andar rokna.",
        "Har box vich ik thos option likho — 'main shaant rahangi' nahi, balki 'main door wali kursi te bethangi te 2 vaje nikal jaavangi'.",
        "Hun paanchon nu number dyo: kehra sab ton pehlan aunda hai vaqt vich (1 ton 5).",
        "Jehra sab ton pehla option tusi is hafte asal vich kar sakde ho, ohde duaale ghera lagao te naal tareekh likho.",
        "Aakhri 5 minute: ohi kaagaz palat ke likho ki je tusi sirf aakhri box (andar rokna) varteya taan agle hafte tuhanu ki keemat deni paini si.",
      ],
    },
    check: [
      {
        q: "Ik client har call te bhaa ghattaun di gall kar ke Simran nu khijaa dinda hai, par ohton changi kamai hundi hai. Model mutabik ki karna behtar hai?",
        options: [
          "Ohda call hi na chukna (situation selection)",
          "Call te gussa andar pee jaana (response modulation)",
          "Call ton pehlan rate likh ke saamne rakhna te ohdi gall nu ohdi apni budget-tension vang padhna",
          "Ohnu bhaa de dena te gall mukaauna",
        ],
        answer: 2,
        why: "Jithon kamai aundi hai, othe bachna (selection) nuksaan karda hai te andar rokna sab ton mehnga point hai. Rate saamne rakhna mahaul badalna hai te ohdi gall nu dobara padhna reappraisal — dove pehle point ne te dove kamm bachaunde ne.",
      },
      {
        q: "Model vich paanch point tarteeb vich kyun rakhe gaye ne?",
        options: [
          "Kyunki pehlan kamm karan waliyan te baad vich kamm karan waliyan strategies da asar-profile vakhra hunda hai",
          "Kyunki paanch yaad karna sokha hai",
          "Kyunki aakhri point sab ton taqatwar hai",
          "Kyunki har bande layi sirf ik point kamm karda hai",
        ],
        answer: 0,
        why: "Tarteeb da matlab vaqt hai: jazbaat de banan di process vich har point ik alag mauke te aunda hai, te pehlan kamm karan waliyan strategies de natije baad walian ton vakhre ne. Aakhri point sab ton taqatwar nahi — oh sab ton mehnga hai.",
      },
    ],
    sources: [
      { label: "Gross (1998): The Emerging Field of Emotion Regulation", url: "https://static1.squarespace.com/static/55917f64e4b0cd3b4705b68c/t/5c47fda9758d46280be433e9/1548221901394/Gross+%281998%29.pdf" },
      { label: "Gross (2002): Emotion Regulation — Affective, Cognitive, and Social Consequences", url: "https://www.psychiatry.wisc.edu/courses/Nitschke/seminar/gross_2002_psychophys.pdf" },
      { label: "Duckworth, Gendler & Gross (2016): Situational Strategies for Self-Control", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4736542/" },
    ],
  },
  {
    id: "emotions-suppression-is-expensive",
    module: "emotions",
    title: "Dabaauna sab ton mehnga painda hai",
    minutes: 7,
    after: "Tusi 'muskura ke chup reh jaana' nu apna default chhadd sakde ho, te ohdi jagah reappraisal rakh sakde ho.",
    why: "Auratan nu aksar sikhaya janda hai ki chup reh jaana hi tehzeeb hai. Research kehndi hai ki chehra sambhalna te jazbaat sambhalna ik gall nahi — te doojha hoya hi nahi hunda.",
    sections: [
      {
        h: "Dabaaun naal ki hunda hai",
        body: [
          "Gross (2002): suppression — yaani jazbaat nu bahar aun ton rokna — expression ghatt kar dinda hai, par jazbaat da ahsaas ghatt nahi karda. Naal hi oh yaad-daasht te asar paunda hai: us gall-baat di yaad kamzor ho jandi hai.",
          "Matlab praktikal rup vich: tusi call te 'koi gall nahi ji' keh ke muskura dinde ho, andar ohi da ohi gussa rehnda hai, te do hafte baad tuhanu eh vi theek yaad nahi ki ohne kiha ki si. Eh business vich mehnga hai — kyunki tuhanu detail yaad chahidi hundi hai.",
        ],
      },
      {
        h: "Aadat de tor te: reappraisal vs suppression",
        body: [
          "Gross te John (2003) ne aadat de tor te dove strategies dekhiyan. Jehde log aam tor te reappraisal varatde ne, ohna da interpersonal functioning te well-being behtar hai. Jehde aam tor te suppression varatde ne, ohna da dove maade ne.",
          "Dhyan rakho: eh aadat de tor te ik jore wala rishta hai — matlab eh nahi ki ik vaari chup rehan naal nuksaan ho janda hai. Masla default banan vich hai.",
          "Te eh akhlaaq di gall nahi hai. Reappraisal is layi sikhaya janda hai ki ohda natija behtar hai, is layi nahi ki dabaauna 'bura' hai.",
        ],
      },
      {
        h: "Composure te suppression vich farq",
        body: [
          "Composure (sanjam) da matlab hai: chehra te awaaz sambhal ke rakhna kyunki eh thaan ja eh vela bolan da nahi. Eh poori tarah theek hai te kai vaari zaroori hai.",
          "Suppression us ton agge di cheez hai: jazbaat nu andar hi band kar dena te ohnu kade na nipatna. Farq eh hai ki baad vich tusi ohda ki karde ho.",
          "Niyam: mez te sanjam rakho, par us hi shaam ohnu likh ke nipta lo — do line reappraisal, ja ik saaf message jo bheja jaana chahida hai.",
        ],
      },
      {
        h: "Reappraisal da imaandar rup",
        body: [
          "Reappraisal da matlab eh nahi ki 'sab theek hai' keh dena. Je client ne sach vich kamm vich kami kadhi hai te kami si, taan reappraisal nahi — sudhaar chahida.",
          "Imaandar reappraisal oh hai jo sach hove: 'ohnu delivery di tension hai te oh der te react kar reha hai, meri skill te nahi.' Je eh sach nahi, taan eh reappraisal nahi — eh jhooth hai te oh kamm nahi karda.",
        ],
      },
    ],
    points: [
      { text: "Suppression bahar di expression ghatt kardi hai, par mehsoos hon wala jazbaat ghatt nahi karda — te yaad-daasht te asar paundi hai.", ground: "evidence" },
      { text: "Aadat de tor te reappraisal behtar interpersonal functioning te well-being naal judya hai; suppression maade naal.", ground: "evidence" },
      { text: "Reappraisal isi layi sikhaya janda hai ki ohda natija behtar hai — akhlaaq ja 'changi kudi' wali gall nahi.", ground: "evidence" },
      { text: "Composure (mez te sanjam) te suppression ik gall nahi — farq eh hai ki baad vich tusi us jazbaat da ki karde ho.", ground: "practice" },
      { text: "Reappraisal sirf tad kamm karda hai jad oh sach hove; masle nu jhutlaauna reappraisal nahi.", ground: "practice" },
    ],
    example: {
      title: "WhatsApp voice note te client di nukta-cheeni",
      story:
        "Client ne voice note bhejya te kamm nu 'theek-thaak' keh ke bhaa ghattaun di gall kar diti. Suppression wala raasta: 'koi gall nahi ji' likh dena, muskurana, te teen din andaron sadna — bahar kuch nahi dikhya, andar ohi da ohi, te do hafte baad ohnu eh vi yaad nahi ki client ne exact ki kiha si. Reappraisal wala raasta: ik vaari likhna — 'ohnu apne buyer ton delivery di tension hai te oh der te react kar reha hai, mere kamm di quality te nahi' — te phir ik saaf, thos jawab bhejna jis vich kamm di list te tareekh hove. Bahar ton dove jawab barabar tehzeeb wale ne. Andaron keemat bilkul vakhri hai.",
    },
    myths: [
      "'Chup reh jaao, jazbaat apne aap chhota ho jaanda hai' — suppression bahar di expression ghattaundi hai, andar da ahsaas nahi; naal yaad-daasht vi kamzor hundi hai.",
      "'Dabaauna buri gall hai' — lesson akhlaaq di nahi, keemat di hai: suppression da natija maada hai, is layi reappraisal behtar hai.",
    ],
    mistakes: [
      "Composure (sanjam) te suppression nu ikko cheez samajh lena.",
      "Eh samajhna ki chup rehan naal jazbaat chhota ho jaanda hai — eh nahi hunda.",
      "Aisi reappraisal karna jo asal masle nu jhutlaa dinde hai, bajaaye ohnu theek padhan de.",
    ],
    practice: {
      title: "Pichhli paanch vaari jad tusi 'muskura ke chup' reh gaye",
      minutes: 20,
      steps: [
        "Kaagaz te paanch kataaran banao: pichhli paanch vaari jad tusi kuch nahi kiha te sirf muskura ditta. Har ik: kaun, kithe, ki hoya si.",
        "Har kataar de agge teen column banao: (1) main asal vich ki mehsoos kita si, (2) agle hafte is da ki kharcha paya (neend, dubara call, bhaa, mood), (3) ik aisa jumla jo us vele sach vi si te madad vi kar sakda si.",
        "Column 3 likhan vele niyam: oh jumla sach hona chahida hai. 'Sab theek si' tad hi likhna jad sach vich theek si.",
        "Hun ohna paanchan vichon oh ik chuno jis da kharcha sab ton vadda si. Ohdi reappraisal line nu uchi awaaz vich do vaari bolo.",
        "Us ik maamle layi ik chhota jawab likho — teen line, maafi de lafzan bina — jo tusi us vele bhej sakde si.",
        "Kaagaz sambhaal ke rakho. Agli vaari jad dubara 'muskura ke chup' rehan nu dil kare, pehlan eh kaagaz kholo.",
      ],
    },
    check: [
      {
        q: "Simran meeting vich sanjam naal chup rehndi hai, te us hi shaam kaagaz te likhdi hai ki ohnu ki laggya te ki jawab bhejna hai. Eh ki hai?",
        options: [
          "Suppression, kyunki ohne mauke te kuch nahi kiha",
          "Composure — kyunki jazbaat band nahi kita gaya, bas vela chunya gaya te baad vich nipta gaya",
          "Reappraisal di galat shakal",
          "Situation selection",
        ],
        answer: 1,
        why: "Farq mauke di chuppi vich nahi, baad vich kiti gayi karwai vich hai. Jazbaat nu band kar ke chhadd dena suppression hai; vela chun ke baad vich nipta lena composure hai — te eh poori tarah theek hai.",
      },
      {
        q: "Suppression bare sab ton sahi gall kehri hai?",
        options: [
          "Oh rishte behtar bana dindi hai",
          "Ohda koi kharcha nahi hunda",
          "Oh mehsoos hon wala jazbaat ghatt kar dindi hai",
          "Oh bahar di expression ghattaundi hai par ahsaas nahi, te yaad-daasht te asar paundi hai",
        ],
        answer: 3,
        why: "Ehi Gross da natija hai: expression hethan, ahsaas othe da othe, te us gall-baat di yaad kamzor. Aadat de tor te suppression maade interpersonal functioning naal judi hai, behtar naal nahi.",
      },
    ],
    sources: [
      { label: "Gross & John (2003): Individual Differences in Two Emotion Regulation Processes", url: "https://pubmed.ncbi.nlm.nih.gov/12916575/" },
      { label: "Gross (2002): Emotion Regulation — Affective, Cognitive, and Social Consequences", url: "https://www.psychiatry.wisc.edu/courses/Nitschke/seminar/gross_2002_psychophys.pdf" },
      { label: "Gross (1998): The Emerging Field of Emotion Regulation", url: "https://static1.squarespace.com/static/55917f64e4b0cd3b4705b68c/t/5c47fda9758d46280be433e9/1548221901394/Gross+%281998%29.pdf" },
    ],
  },
  {
    id: "emotions-affect-labelling-self-talk",
    module: "emotions",
    title: "Naam dyo — te apne naam naal gall karo",
    minutes: 7,
    after: "Tuhade kol 60 second de do tools ne us pal layi jad call ton pehlan chhaati kasdi hai.",
    why: "Call ton do minute pehlan koi lamba exercise nahi ho sakda. Jehdi cheez us pal kamm aandi hai, oh chhoti te likhi hoyi honi chahidi hai.",
    sections: [
      {
        h: "Pehla tool: jazbaat nu naam dyo",
        body: [
          "Lieberman te sathiyan (2007) ne dikhaya ki jad log maade images nu lafzan vich naam dinde ne, taan amygdala te limbic response ghatt hundi hai te right ventrolateral PFC di activity vadhdi hai — te eh dove ulte rishte vich si, medial PFC de zariye.",
          "Torre te Lieberman (2018) is nu 'implicit' regulation kehnde ne: karan vele eh regulation vang mehsoos hi nahi hunda. Is layi tuhanu laggega ki kuch nahi hoya — par eh ohda kamm karan da tareeka hai.",
          "2011 di ik study vich affect labelling da khud-dassi takleef te asar reappraisal te distraction de barabar si. Matlab eh sasta tool hai, kamzor nahi.",
          "Kamm di gall: kahani na likho, jazbaat da naam likho. 'Oh bhaa ghatta dega' kahani hai. 'Ghabrahat, sharam, gussa' naam ne.",
        ],
      },
      {
        h: "Dooja tool: apne naam naal gall karo",
        body: [
          "Kross te sathiyan (2014): introspection vele apna naam te non-first-person pronoun varatna ik self-distancing hai. Natija: objective raters mutabik behtar performance, ghatt takleef, te baad vich us gall nu vaar-vaar chabaun di aadat ghatt.",
          "Naal hi, aise log aun wale stress nu 'challenge' vang padhan lagde ne, 'khatra' vang nahi.",
          "Matlab: 'main nahi kar sakdi' di jagah 'Simran, tu eh call pehlan vi kiti hai. Tu ready hain.' Farq sirf pronoun da hai, te ohi farq research vich asar karda hai.",
        ],
      },
      {
        h: "Teeja: shaant hon di koshish na karo",
        body: [
          "Brooks (2014) ne performance ton pehlan di ghabrahat nu 'excitement' keh ke dobara padhan nu test kita — karaoke, public speaking te maths de kamm vich. 'Main excited haan' kehna 'shaant ho ja' kehan ton behtar rahya.",
          "Logic saaf hai: dil di dhadkan tez hai te eh badalni mushkil hai. Jo badal sakda hai oh hai ohda matlab — ghabrahat ja josh, dove di body ikko jehi hundi hai.",
        ],
      },
      {
        h: "Eh education hai, ilaaj nahi",
        body: [
          "Eh lesson padhai hai, ilaaj nahi, te koi app kise cheez di tashkhees (diagnosis) nahi kar sakdi. Je ghabrahat kamm, padhai ja kamai rokan lag pai hai, ja 6 mahine ton vadh chal rahi hai, ja neend te mood lagataar kharab ne, taan kise mahir (qualified mental-health professional) nu zaroor milo.",
          "Je apne aap nu nuksaan pahunchaun de khayal aunde ne taan turant — baad vich nahi.",
        ],
      },
    ],
    points: [
      { text: "Jazbaat nu lafzan vich naam dena amygdala/limbic response ghattaunda hai te right ventrolateral PFC di activity vadhaunda hai.", ground: "evidence" },
      { text: "Affect labelling karan vele regulation vang mehsoos nahi hunda (implicit hai) — is layi 'kuch nahi hoya' wala ahsaas ohnu rad karan di vajah nahi.", ground: "evidence" },
      { text: "Kahani nahi, naam likho: 'ghabrahat, sharam, gussa' — na ki 'oh bhaa ghatta dega'.", ground: "practice" },
      { text: "Apna naam te non-first-person pronoun varat ke khud naal gall karan naal performance behtar te takleef ghatt hoyi (Kross et al.).", ground: "evidence" },
      { text: "Performance ton pehlan 'main excited haan' kehna 'shaant ho ja' ton behtar rahya (Brooks).", ground: "evidence" },
      { text: "Eh tools 60 second de ne te pehlan ton likhe hone chahide ne — mauke te naviyan lines nahi banniyan.", ground: "practice" },
    ],
    example: {
      title: "Pricing call ton do minute pehlan",
      story:
        "Simran de haath kambde ne. Oh card chukkdi hai jo ohne pehlan likhya si. Pehli lakeer te oh teen lafz likhdi hai: 'ghabrahat, sharam, gussa' — kahani nahi, naam. Phir uchi awaaz vich do jumle bolidi hai: 'Simran, tu eh call pehlan vi kiti hai. Simran, tu ready hain.' Phir ik line: 'Main excited haan.' Kul 60 second. Call vich ohdi awaaz abhi vi thodi kambdi hai — par ohne rate bol ditta, te maafi da ik lafz nahi vartya. Dhyan rakho: ohne shaant hon di koshish nahi kiti, kyunki ohi gall research vich kamm nahi kardi.",
    },
    myths: [
      "'Call ton pehlan shaant ho jaao' — Brooks di research vich 'main excited haan' kehna shaant hon di koshish ton behtar rahya.",
      "'Jazbaat likhan naal kuch nahi hunda, mainu farq mehsoos hi nahi hoya' — affect labelling implicit regulation hai; karan vele farq mehsoos na hona ohda normal hissa hai.",
      "'Khud naal gall karan vele 'main' hi kehna chahida' — asar naam te non-first-person pronoun ton aunda hai, 'main' ton nahi.",
    ],
    mistakes: [
      "Jazbaat da naam likhan di jagah kahani likhna ('oh mainu reject kar dega').",
      "Shaant hon di koshish karna, jo relabelling ton kamzor rahi.",
      "Khud naal gall karan vele 'main' varatna, jad asar naam/non-first-person ton hai.",
    ],
    practice: {
      title: "Pre-call card banao te 3 vaari chalao",
      minutes: 20,
      steps: [
        "Ik kaagaz nu aadha mod ke card banao. Upar likho: 'Call ton pehlan — 60 second'.",
        "Pehle hisse vich teen khaali lakeeran khicho te upar chhoti likhai vich likho: 'sirf jazbaat de naam, kahani nahi'.",
        "Dooje hisse vich apne naam naal do jumle likho, Punjabi vich, non-first-person vich: '[Naam], tu...' — ik jumla us kamm bare jo tusi pehlan kar chukke ho, ik tyaari bare.",
        "Teeje hisse vich ik line: 'Main excited haan.'",
        "Hun khade ho ke poora 60-second routine teen vaari uchi awaaz vich chalao — har vaari teen naam bolo, phir do jumle, phir aakhri line.",
        "Aakhri 5 minute: card nu us thaan te rakho jithe tusi asal vich call karde ho (mez, almari da handle, phone de hethan), te kaagaz te likho ki agla aisa call kadon hai.",
      ],
    },
    check: [
      {
        q: "Call ton pehlan Simran likhdi hai: 'Eh banda bhaa ghattaayega te mainu na kehni paini.' Is vich ki galat hai?",
        options: [
          "Eh affect labelling nahi — eh kahani hai, jazbaat da naam nahi",
          "Kuch galat nahi, eh labelling hi hai",
          "Ohnu eh non-first-person vich likhna chahida si",
          "Ohnu eh uchi awaaz vich bolna chahida si",
        ],
        answer: 0,
        why: "Labelling da matlab jazbaat nu lafzan vich naam dena hai — ghabrahat, sharam, gussa. Aun wale haalaat di peshangoi kahani hai, naam nahi, te research da asar naam dene naal juda hai.",
      },
      {
        q: "Khud naal gall karde vele asar kithon aunda hai?",
        options: [
          "Uchi awaaz vich bolan ton",
          "Apna naam te non-first-person pronoun varatan ton — eh apne aap ton thoda fasla banaunda hai",
          "Jumle nu vaar-vaar dohraaun ton",
          "Mirror de saamne bolan ton",
        ],
        answer: 1,
        why: "Kross te sathiyan mutabik self-distancing da asar pronoun te naam ton aunda hai: 'Simran, tu ready hain' da natija 'main ready haan' ton vakhra rahya — behtar performance, ghatt takleef, te baad vich ghatt chabauna.",
      },
    ],
    sources: [
      { label: "Lieberman et al. (2007): Putting Feelings Into Words", url: "https://sites.lifesci.ucla.edu/psych-sanlab/wp-content/uploads/sites/31/2016/03/Lieberman_2007_PsychScience.pdf" },
      { label: "Torre & Lieberman (2018): Affect Labeling as Implicit Emotion Regulation", url: "https://journals.sagepub.com/doi/10.1177/1754073917742706" },
      { label: "Lieberman et al. (2011): Subjective Responses During Labeling, Reappraisal and Distraction", url: "https://pubmed.ncbi.nlm.nih.gov/21534661/" },
      { label: "Kross et al. (2014): Self-Talk as a Regulatory Mechanism — How You Do It Matters", url: "https://pubmed.ncbi.nlm.nih.gov/24467424/" },
      { label: "Brooks (2014): Get Excited — Reappraising Pre-Performance Anxiety as Excitement", url: "https://pubmed.ncbi.nlm.nih.gov/24364682/" },
    ],
  },

  // ───────────────────── Module 08: Himmat te apni izzat ─────────────────────
  {
    id: "confidence-bandura-four-sources",
    module: "confidence",
    title: "Bharosa kithon aunda hai — Bandura de chaar source",
    minutes: 7,
    after: "Tusi chhote poore kite kamman nu jamaa kar ke bharosa banaa sakde ho, 'ready' mehsoos hon da intezaar kite bina.",
    why: "Motivational videos dekh ke bharosa nahi aunda — te eh tuhadi kami nahi. Research mutabik oh us source ton aunda hai jo sab ton kamzor hai.",
    sections: [
      {
        h: "Chaar source",
        body: [
          "Bandura (1977) mutabik self-efficacy — yaani 'main eh kar sakdi haan' wala yaqeen — chaar thaanvan ton banda hai: performance accomplishments (khud kar ke dikhaauna), vicarious experience (apne jehe kise nu karde dekhna), verbal persuasion (kise da samjhaauna ja hausla dena), te physiological states (sareer di haalat).",
          "Source jinna 'experiential' hai — yaani jinna khud de tajurbe te aadharit — ona hi zyada oh yaqeen nu badalda hai.",
          "Is layi pehla source sab ton taqatwar hai: kuch kar ke dikha dena.",
        ],
      },
      {
        h: "Verbal persuasion sab ton kamzor kyun hai",
        body: [
          "Bandura da apna natija: sirf gall-baat naal uchcha efficacy banaauna mushkil hai — par ohi gall-baat naal ohnu girauna sokha hai.",
          "Matlab motivational content sirf 'kaafi nahi' nahi hai — oh asymmetric hai. Tareef naal thoda banda hai, tanz naal bahut dhahinda hai.",
          "Praktikal faisla: hausla-afzai nu bonus samjho, buniyaad nahi. Buniyaad kite hoye kamm hunde ne.",
        ],
      },
      {
        h: "Vicarious: model apne jeha hona chahida",
        body: [
          "Bandura mutabik apne jehe bandeyan nu lagataar mehnat naal kaamyaab hunde dekhan naal yaqeen vadhda hai. 'Apne jehe' wali shart aside nahi kiti ja sakdi.",
          "Tuhade layi iskaa matlab hai: role model Ludhiana ja Patiala di koi hor aurat hove jo ghar ton kamm kar ke kamai kardi hai — koi billionaire founder nahi. Billionaire wali kahani ton yaqeen nahi vadhda, kyunki dimaag ohnu apne naal jodda hi nahi.",
        ],
      },
      {
        h: "Sareer di haalat nu saboot na samjho",
        body: [
          "Chautha source eh hai ki log apne sareer di haalat nu apni kaabliyat da saboot samajh lainde ne: dil tez dhadak reha hai, matlab main ready nahi.",
          "Eh galat padhai hai. Dhadkan arousal hai, faisla nahi — te ohnu dobara padhan wala tool pichhli lesson vich si ('main excited haan').",
        ],
      },
    ],
    points: [
      { text: "Self-efficacy de chaar source: khud kar ke dikhaauna (mastery), apne jeha kise nu karde dekhna, zubaani hausla, te sareer di haalat.", ground: "evidence" },
      { text: "Mastery sab ton taqatwar source hai; jinna source tajurbe te aadharit hai ona zyada asar.", ground: "evidence" },
      { text: "Verbal persuasion sab ton kamzor hai — gall naal yaqeen banaauna mushkil, par girauna sokha.", ground: "evidence" },
      { text: "Vicarious asar tad kamm karda hai jad model tuhade jeha hove — is layi role model apne haalaat wali aurat chuno.", ground: "evidence" },
      { text: "Tez dhadkan nu 'main ready nahi' da saboot na samjho — sareer di haalat sirf ik source hai, faisla nahi.", ground: "evidence" },
      { text: "Mastery ladder banao: 5 danda, pehla danda ajj, ikalle, 10 minute ton ghatt vich.", ground: "practice" },
    ],
    example: {
      title: "Pitch di paudi",
      story:
        "Simran nu vadde client nu pitch karni si te ohnu lagda si ki pehlan 'confident mehsoos' karna paina. Ohne is di jagah 5 danda di paudi banayi: (1) 60 second di pitch ikalli record karni, (2) ik jaanne-pehchaanne bande nu likhit pitch bhejni, (3) ik narm client nu voice note bhejni, (4) ik chhote client naal live call, (5) vadde client naal live call. Ohne danda 1 us hi raat kar ditta. Char hafte baad jad danda 5 aaya, oh tad vi ghabrayi hoyi si — par ohde kol chaar poore kite hoye kamm si, te ohi Bandura da sab ton taqatwar source hai. Ohne koi quote nahi padhya si.",
    },
    myths: [
      "'Pehlan confidence aaye, phir kamm karo' — mastery sab ton taqatwar source hai, matlab kamm pehlan aunda hai te yaqeen baad vich.",
      "'Motivational content dekhna confidence da kamm hai' — verbal persuasion sab ton kamzor source hai, te oh yaqeen banaaun naal zyada ohnu girauan vich taqatwar hai.",
      "'Dil tez dhadak reha hai matlab main tyaar nahi' — sareer di haalat sirf ik source hai, te ohnu dobara padhya ja sakda hai.",
    ],
    mistakes: [
      "Motivational content dekh ke samajhna ki confidence te kamm ho gaya.",
      "Aise role model chunna jo tuhade haalaat ton bahut door ne, jis naal vicarious asar kamm hi nahi karda.",
      "Pehla danda ona vadda rakhna ki oh us hafte ho hi na sake.",
    ],
    practice: {
      title: "Paanch danda di paudi — te pehla danda ajj",
      minutes: 20,
      steps: [
        "Ik aisa kamm chuno jis ton tuhanu dar lagda hai te jis naal kamai judi hai. Ohnu ik line vich likho.",
        "Kaagaz te paanch danda khicho, hethon upar. Danda 5 oh dar wala kamm hai.",
        "Danda 1 aisa likho jo ajj, ikalle, 10 minute ton ghatt vich ho sake — jive '60 second di pitch phone te record karni'.",
        "Danda 2, 3, 4 vich har vaari sirf ik cheez vadhao: ja sunan wala banda, ja asliyat, ja risk. Dove ikatthe na vadhao.",
        "Hun danda 1 asal vich karo — is hi 20 minute de andar — te ohde agge tick lagao te tareekh likho.",
        "Aakhri 3 minute: paudi de naal ik naam likho — apne jehi ik aurat jo eh kamm kar rahi hai (jaan-pehchaan vichon ja online dekhi hoyi). Billionaire nahi.",
      ],
    },
    check: [
      {
        q: "Simran do hafte ton roz motivational reels dekhdi hai par pitch call abhi vi nahi laaya. Bandura de model mutabik asal masla ki hai?",
        options: [
          "Ohnu hor zyada reels dekhniyan chahidiyan ne",
          "Ohdi niyat vich kami hai",
          "Oh sab ton kamzor source (zubaani hausla) te time laga rahi hai, sab ton taqatwar (khud kar ke dikhaauna) te nahi",
          "Ohnu pehlan sareer di haalat theek karni chahidi hai",
        ],
        answer: 2,
        why: "Verbal persuasion sab ton kamzor source hai; ohde naal uchcha yaqeen banaauna mushkil hai. Mastery — chhota kamm poora kar lena — sab ton taqatwar hai. Masla niyat da nahi, source di chon da hai.",
      },
      {
        q: "Vicarious experience ton sab ton zyada faida kadon hunda hai?",
        options: [
          "Jad model tuhade jeha hove te lagataar mehnat naal kaamyaab hoya hove",
          "Jad model bahut mashhoor hove",
          "Jad model tuhade ton vadda hove",
          "Jad model bina mehnat de kaamyaab hoya hove",
        ],
        answer: 0,
        why: "Bandura di shart 'similar to oneself' hai, naal hi lagataar mehnat naal kaamyaabi. Bahut vadda ja bahut door da model dimaag apne naal jodda nahi, is layi yaqeen te asar nahi painda.",
      },
    ],
    sources: [
      { label: "Bandura (1977): Self-efficacy — Toward a Unifying Theory of Behavioral Change", url: "https://longevity.stanford.edu/self-efficacy-toward-a-unifying-theory-of-behavior-change/" },
      { label: "Simply Psychology: Bandura's self-efficacy — the four sources", url: "https://www.simplypsychology.org/self-efficacy.html" },
      { label: "Brooks (2014): Get Excited — Reappraising Pre-Performance Anxiety as Excitement", url: "https://pubmed.ncbi.nlm.nih.gov/24364682/" },
    ],
  },
  {
    id: "confidence-public-speaking-solo-practice",
    module: "confidence",
    title: "Stage te bolna — ikalli abhyaas naal",
    minutes: 8,
    after: "Tusi 3 minute di gall tyaar kar ke bol sakde ho, te bolan da dar graded abhyaas naal ghatta sakde ho.",
    why: "Bolan da dar hatayea nahi janda, ghatayea janda hai — te oh ghattaun wala kamm zyadatar ikalle, ghar vich hi hunda hai.",
    sections: [
      {
        h: "Eh dar ghatt hunda hai — numbers naal",
        body: [
          "Ebrahimi te sathiyan (2019) ne 30 RCT te 1,355 bandeyan da meta-analysis kita: public speaking de dar layi psychological interventions da asar Hedges g = 0.74 (95% CI 0.61–0.87), te follow-up te asar vadda si (g = 1.11, CI 0.90–1.31). Lekhakan ne eh vi likhya ki publication bias de ishare si.",
          "2025 de ik systematic review ne 2000–2023 de 42 interventions dekhe — exposure, cognitive modification, mila ke, te hor — te g = 1.17 (CI 0.88–1.45) paya, par heterogeneity uchchi si.",
          "Do alag reviews, dove vadda asar. Matlab eh dar badalan wali cheez hai, swabhaav da pakka hissa nahi.",
        ],
      },
      {
        h: "Kamm karan wala hissa: vaar-vaar, thoda-thoda",
        body: [
          "Jo asar paida karda hai oh hai dohraya hoya, step-by-step saamhna (graded exposure): ohi kamm vaar-vaar, har vaari thoda mushkil.",
          "Imaandari naal: rehearsal te ratta (memorisation) vich kehra behtar hai — is da koi retrieved saboot nahi labhya. Is layi assi eh dawa nahi karde. Jis gall da saboot hai oh dohraya hoya graded abhyaas hai.",
          "Praktikal shakal: ik hafta, paanch din, har din thoda vadh asli — deewaar, mirror, kapde paa ke, pariwaar da ik banda, phir asal meeting.",
        ],
      },
      {
        h: "Shuruaat te ant: sambhal ke, par dawe bina",
        body: [
          "'Shuruaat te ant mazboot rakho' wali salaah serial position effect ton aayi hai — par oh research lafzan di list yaad karan bare si: primacy pehle 3-4 cheezan baad lagbhag flat ho jandi hai, te recency aakhri 8 ku nu cover kardi hai.",
          "Speech de content te eh laguu hundi hai — is da koi retrieved saboot nahi hai. Is layi assi ohnu samajhdaari wali craft keh ke sikhaunde haan, saboot keh ke nahi.",
          "Phir vi kamm di gall hai: pehli line te aakhri line likh ke yaad kar lo. Baaki 5 bullet point ton bolo. Eh ratta nahi hai — eh sirf do siriyan pakkiyan karna hai.",
        ],
      },
      {
        h: "Bolan ton pehlan de 10 second",
        body: [
          "Brooks (2014) mutabik 'main excited haan' kehna 'shaant ho ja' ton behtar rahya — public speaking, karaoke te maths, teenan vich.",
          "Is layi stage te charhan ton pehlan shaant hon di koshish na karo. Dhadkan nu josh da naam dyo te shuru ho jao.",
          "Te ik imaandar line: eh padhai hai, ilaaj nahi. Je bolan da dar kamm, padhai ja kamai rokan lag pya hai, ja 6 mahine ton vadh chal reha hai, taan kise qualified mental-health professional nu milo. App kise cheez di tashkhees nahi kar sakdi.",
        ],
      },
    ],
    points: [
      { text: "Public speaking de dar layi psychological interventions da pooled asar g = 0.74 (30 RCT, 1,355 bande), te follow-up te g = 1.11.", ground: "evidence" },
      { text: "2025 de systematic review (42 interventions) vich g = 1.17, par heterogeneity uchchi — asar vadda hai, par studies vich farq vi vadda.", ground: "evidence" },
      { text: "Asar dohraye hoye, graded saamhne (exposure) ton aunda hai — ikk vaari di tyaari ton nahi.", ground: "evidence" },
      { text: "Rehearsal te ratte da aapas vich muqabla kise retrieved study vich nahi mileya — is layi assi ohda dawa nahi karde.", ground: "practice" },
      { text: "'Shuruaat te ant mazboot rakho' lafz-list wali memory research ton khichya gaya hai; speech layi eh samajhdaari hai, saboot nahi.", ground: "practice" },
      { text: "Bolan ton pehlan 'main excited haan' kehna shaant hon di koshish ton behtar rahya.", ground: "evidence" },
    ],
    example: {
      title: "Self-help group di meeting vich 3 minute",
      story:
        "Simran nu pind de Women's SHG di meeting vich 3 minute bolna si. Ohne hafte da plan banaya: Din 1 — 3 minute deewaar vall mooh kar ke, ikalli, record. Din 2 — khade ho ke mirror de saamne. Din 3 — ohi kapde paa ke jo meeting vich paune ne. Din 4 — pariwaar de ik bande saamne. Din 5 — asal meeting. Har delivery ik exposure trial si, te har ik ton pehlan ohne 'main excited haan' kiha. Ohne poora bhashan ratta nahi maarya — sirf pehli line te aakhri line yaad kiti si, te vich de 5 bullet point. Jad ik bullet nikal gaya, oh atki nahi, kyunki othe ratte wale lafz si hi nahi.",
    },
    myths: [
      "'Ratta maar ke bolo' — ratte te rehearsal da muqabla kise retrieved research vich nahi hoya; jo pakka hai oh graded dohraaya abhyaas hai. Te ratte da nuksaan eh hai ki ik lafz nikaldeyan hi sab ruk janda hai.",
      "'Strong opening te closing speech-research ton siddh hai' — oh asal vich lafzan di list yaad karan wali research hai; speech content te ohda koi retrieved saboot nahi.",
      "'Bolan ton pehlan shaant ho jaao' — 'main excited haan' kehna behtar rahya.",
    ],
    mistakes: [
      "Lafz-ba-lafz ratta maarna te phir ik lafz bhuldeyan hi atak jaana.",
      "Ik vaari tyaari kar lena — asar dohraye hoye graded abhyaas vich hai.",
      "Shaant mehsoos karan di koshish karna, bajaaye arousal nu naya naam dene de.",
    ],
    practice: {
      title: "Chaar delivery, ik baithak vich",
      minutes: 20,
      steps: [
        "3 minute di gall sirf 5 bullet point vich likho. Poore jumle bilkul nahi — sirf 5 shabd-jore.",
        "Alag ton do line likho: pehli line te aakhri line. Sirf eh do yaad karniyan ne.",
        "Hun ohi gall chaar vaari bolo, khade ho ke: (1) deewaar vall, (2) mirror de saamne, (3) record karke, (4) record karke par phone 3 meter door rakh ke.",
        "Har delivery ton pehlan uchi awaaz vich kaho: 'Main excited haan.'",
        "Sirf aakhri recording suno — pehliyan nu na suno. Kaagaz te sirf do cheezan likho: kithe awaaz dubb gayi, te kithe jumla poora nahi kita.",
        "Aakhri 2 minute: agle chaar dinan di tareekhan likho te har ik de agge ohdi delivery da level (kapde paa ke, kise bande saamne, asal meeting).",
      ],
    },
    check: [
      {
        q: "Simran poora 3 minute da bhashan lafz-ba-lafz yaad kar laindi hai te ik vaari rehearse kardi hai. Research mutabik asal kami ki hai?",
        options: [
          "Bhashan bahut chhota hai",
          "Ohnu shaant hon di koshish karni chahidi si",
          "Ohnu bullet point di jagah poore jumle likhne chahide si",
          "Ik vaari di tyaari — asar dohraye hoye graded abhyaas ton aunda hai, te ratta ik lafz nikaldeyan hi dhah janda hai",
        ],
        answer: 3,
        why: "Meta-analysis vich asar interventions de dohraye hoye, step-by-step saamhne ton aaya si. Ik rehearsal oh dose nahi dinda. Ratte bare koi saboot nahi ki oh behtar hai — te ohda khatra eh hai ki ik lafz bhuldeyan poora dhancha ruk janda hai.",
      },
      {
        q: "'Shuruaat te ant mazboot rakho' wali salaah nu lesson kiven pesh karda hai?",
        options: [
          "Speech research ton siddh gall vang",
          "Lafz-list wali memory research ton khichi gayi samajhdaari vang — kamm di, par siddh nahi",
          "Jhooth vang",
          "Bandura de model da hissa vang",
        ],
        answer: 1,
        why: "Serial position effect lafzan di list de free recall ton aaya hai; speech de content te ohnu test karan wala koi retrieved saboot nahi. Is layi lesson ohnu sikhaunda taan hai, par 'practice' keh ke — 'evidence' keh ke nahi.",
      },
    ],
    sources: [
      { label: "Ebrahimi et al. (2019): Psychological Interventions for the Fear of Public Speaking — a meta-analysis", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6428748/" },
      { label: "Review and Analysis of Successful PSA Interventions: An Applied Perspective (2025)", url: "https://pubmed.ncbi.nlm.nih.gov/39970240/" },
      { label: "Brooks (2014): Get Excited — Reappraising Pre-Performance Anxiety as Excitement", url: "https://pubmed.ncbi.nlm.nih.gov/24364682/" },
      { label: "Simply Psychology: primacy and recency (serial position effect)", url: "https://www.simplypsychology.org/primacy-recency.html" },
    ],
  },
  {
    id: "confidence-shyness-behavioural-experiments",
    module: "confidence",
    title: "Sharam, social anxiety, te kadon mahir kol jaana hai",
    minutes: 8,
    after: "Tusi apne ik dar te khud behavioural experiment chala sakde ho, te tuhanu oh lakeer vi pata hai jithon baad mahir di lod hundi hai.",
    why: "Sharam tuhada swabhaav nahi, ik anumaan hai — te anumaan parakhya ja sakda hai. Par kai vaari gall padhai ton agge langh jandi hai, te oh vi saaf pata hona chahida.",
    sections: [
      {
        h: "Pehlan: tuhada anumaan systematically ghalat hai",
        body: [
          "Gilovich, Medvec te Savitsky (2000) — spotlight effect: log bahut zyada andaza lagaunde ne ki ohna diyan harkatan te dikh nu kinna noti kita gaya. T-shirt wali studies vich participants nu lagda si ki kamre de lagbhag aadhe log noti karanges, te asal gintee 20% de kareeb si — te eh asar us shirt layi vi rehya jo ohnu khud pasand si.",
          "Boothby te sathiyan (2018) — liking gap: gall-baat ton baad log is gall nu ghatt ke aankde ne ki saamne wale nu oh kinne pasand aaye. Te eh gap jinna banda sharmeela, ona vadda. Kaaran: oh apni hi fikar vich ona rujhya hunda hai ki pasand kite jaan de ishare padh hi nahi sakda — jadki bahar da dekhan wala oh ishare saaf padh lainda hai.",
          "Dohan da matlab ikko hai: tuhadi andar wali report ik tay-shuda direction vich galat hai. Is layi ohnu saboot na samjho — ohnu test karo.",
        ],
      },
      {
        h: "Eh chalda kiven rehnda hai: Clark te Wells da model",
        body: [
          "Clark te Wells (1995) de model mutabik social anxiety nu teen cheezan chaloondiyan ne: apne aap te dhyan (self-focused attention), safety behaviours, te apne bare maadi tasveer.",
          "Safety behaviour oh har cheez hai jo tusi is layi karde ho — ja nahi karde — taan ki jis cheez da dar hai oh na hove: mooh te hath, awaaz heeli rakhni, 'sorry' naal shuru karna, phone vall dekhde rehna, pehlan hi nikal jaana.",
          "Is model te bani individual cognitive therapy NICE di guidance vich first-line ilaaj hai. Matlab eh model theek-thaak khadda hai — par ilaaj mahir karda hai, app nahi.",
        ],
      },
      {
        h: "Behavioural experiment: anumaan nu parakhna",
        body: [
          "Behavioural experiment da matlab hai: ik khaas anumaan likh ke, safety behaviours chhadd ke, te dhyan bahar kar ke, oh kamm kar ke dekhna — ja fer jis nishaani ton dar lagda hai ohnu jaan ke dikhaauna.",
          "Teen shartan: (1) anumaan pehlan likhya hoya te number vich, (2) kehdi safety behaviour chhadni hai eh naam le ke likhi hoyi, (3) baad vich jo asal vich hoya oh likhya hoya.",
          "Imaandar flag: 'behavioural experiments cognitive restructuring ton behtar ne' — is dawe layi koi theek source nahi labhya. Experiment nu is layi varto ki oh tuhade anumaan nu parakhda hai, is layi nahi ki oh kise hor cheez nu harauna hai.",
          "Khud-madad da asar asli par maapia hoya hai: bina guide de internet interventions da asar passive controls de muqable g ≈ 0.78 rehya, par active conditions de muqable sirf g ≈ 0.19. Guided support kai natijeyan te madad karda hai, par taaza sidhe muqableyan vich har vaari nahi.",
        ],
      },
      {
        h: "Kadon mahir kol jaana hai",
        body: [
          "Eh module padhai hai, ilaaj nahi, te eh kise cheez di tashkhees (diagnosis) nahi kar sakda. App kuch vi theek nahi kar sakdi.",
          "Kise qualified mental-health professional nu zaroor milo je: samajik haalaat da dar tuhanu kamm, padhai ja kamai de mauke chhadan te majboor kar reha hai; je eh chhe mahine ja ohton vadh chal reha hai; je tusi samajik haalaat jhelan layi sharaab ja kise hor cheez da sahara lai rahe ho; je panic, lagataar udaasi ja na-ummeedi hai.",
          "Je apne aap nu nuksaan pahunchaun de khayal aunde ne — taan turant, baad vich nahi.",
          "Khud-madad mahir di dekh-bhaal de naal chaldi hai, ohdi jagah kade nahi.",
        ],
      },
    ],
    points: [
      { text: "Spotlight effect: log bahut zyada andaza lagaunde ne ki ohna nu noti kita gaya — t-shirt studies vich andaza ~aadha kamra si, asal ~20%.", ground: "evidence" },
      { text: "Liking gap: gall-baat ton baad log ghatt ke aankde ne ki oh kinne pasand aaye, te gap sharmeele bandeyan vich sab ton vadda hai.", ground: "evidence" },
      { text: "Social anxiety nu apne te dhyan, safety behaviours te maadi self-image chaloondiyan ne (Clark & Wells); is model te bani cognitive therapy NICE vich first-line hai.", ground: "evidence" },
      { text: "Behavioural experiment layi teen cheezan chahidiyan ne: number wala likhya anumaan, naam le ke chhaddiyan safety behaviours, te likhya hoya asal natija.", ground: "evidence" },
      { text: "'Behavioural experiments cognitive restructuring ton behtar ne' — is layi koi theek source nahi mileya; eh dawa na karo.", ground: "practice" },
      { text: "Bina guide de online self-help da asar passive controls de muqable g ≈ 0.78, par active conditions de muqable sirf g ≈ 0.19 — madad hai, ilaaj nahi.", ground: "evidence" },
    ],
    example: {
      title: "Market committee di meeting vich 60 second",
      story:
        "Simran da dar: 'Je main market committee di meeting vich boli, taan sareyan nu meri awaaz kambdi sunegi te oh mainu bachhi samjhanges.' Ohne anumaan number vich likhya: '10 vichon 8 bande noti karanges te kuch kehnges.' Phir safety behaviours naam le ke likhiyan: mooh te hath nahi rakhna, 'sorry' naal shuru nahi karna, phone vall nahi dekhna. Phir 60 second boli. Baad vich ohne likhya ki asal vich ki hoya: kise ne kuch nahi kiha, te ik bande ne baad vich ohdi gall nu aage vadhaya. Spotlight te liking-gap de aankde pehlan hi dass rahe si ki ohda '8 vichon 10' bahut uchcha si. Jo cheez asar kardi hai oh anumaan pehlan likhya hona hai — nahi taan yaad baad vich kahani badal dinda hai.",
    },
    myths: [
      "'Sab mainu dekh rahe ne te yaad rakhanges' — spotlight effect: log jinna tusi sochde ho ohton bahut ghatt noti karde ne.",
      "'Oh mulaqat theek nahi gayi, mainu pata lag gaya si' — liking gap dasda hai ki tuhadi apni report ik tay direction vich galat hai, te sharmeele bandeyan vich sab ton zyada galat.",
      "'App ja koi course social anxiety theek kar dinda hai' — nahi. Eh padhai hai; khud-madad da asar maapia te seemit hai, te mahir di jagah kade nahi laindi.",
    ],
    mistakes: [
      "Dar wala kamm kar lena par saariyan safety behaviours naal — fer yaqeen parakhya hi nahi gaya.",
      "Anumaan pehlan na likhna, jis naal yaad baad vich kahani badal dinda hai.",
      "Jad upar waliyan nishaaniyan maujood hon, tad vi khud-madad nu mahir di dekh-bhaal da badal samajhna.",
    ],
    practice: {
      title: "Ik experiment likho te kaagaz band kar dyo",
      minutes: 20,
      steps: [
        "Ik samajik dar chuno jo tuhade kamm naal juda hai. Ohnu ik line vich likho — thaan te bande naal.",
        "Anumaan likho, number vich: 'X vichon Y bande eh karanges.' 'Sab' ja 'koi nahi' nahi chalda — gintee chahidi hai.",
        "Hethan likho: oh 3 safety behaviours jo tusi chhaddoge. Har ik asal harkat hove (mooh te hath, 'sorry' naal shuru, phone vall dekhna) — 'ghabrahat' nahi.",
        "Oh kamm likho jo tusi karoge, 60 second da, te tareekh — 7 din de andar. Kamm chhota hona chahida: ik sawaal, ik raaye, ik jaan-pehchaan.",
        "Hun do line hor likho: tuhanu ki mehsoos hon di ummeed hai, te doojeyan ton ki karan di ummeed hai.",
        "Kaagaz nu mod ke band kar dyo te likho: 'kamm karan ton baad hi kholna'. Us din de baad hethan likhna ki asal vich ki hoya. (Yojna banaun layi kise di lod nahi; kamm khud tuhade chune hoye asal mahaul vich hovega.)",
      ],
    },
    check: [
      {
        q: "Simran meeting vich boli — par mooh te hath rakh ke, 'sorry mainu zyada nahi pata' naal shuru kar ke, te hethan dekhde hoye. Baad vich ohnu laggya ki ohda dar sahi si. Masla ki hai?",
        options: [
          "Ohdi awaaz bahut heeli si",
          "Ohne saariyan safety behaviours naal kamm kita, is layi ohda asal anumaan kade parakhya hi nahi gaya",
          "Ohnu lambi gall karni chahidi si",
          "Ohnu pehlan shaant hona chahida si",
        ],
        answer: 1,
        why: "Clark te Wells de model vich safety behaviours hi oh cheez ne jo yaqeen nu bachaa ke rakhdiyan ne: kuch bura na hoya taan dimaag kehnda hai 'kyunki main bach ke boli'. Experiment da asal kamm hi ohna nu naam le ke chhadna hai, taan ki anumaan nanga ho ke test hove.",
      },
      {
        q: "Online/kitabi khud-madad bare sab ton imaandar gall kehri hai?",
        options: [
          "Ohda asar hai, par maapia te seemit — active conditions de muqable kaafi chhota — te oh mahir di dekh-bhaal de naal chaldi hai, ohdi jagah nahi",
          "Oh therapy jinni hi asardaar hai",
          "Ohda koi faida nahi",
          "Oh sirf tad kamm kardi hai jad koi guide kare",
        ],
        answer: 0,
        why: "Bina guide de interventions da asar passive controls de muqable g ≈ 0.78 si par active conditions de muqable sirf g ≈ 0.19; guided support har natije te lagataar behtar nahi nikalya. Is layi: faida hai, par eh ilaaj da badal nahi.",
      },
    ],
    sources: [
      { label: "Gilovich, Medvec & Savitsky (2000): The Spotlight Effect in Social Judgment", url: "https://pubmed.ncbi.nlm.nih.gov/10707330/" },
      { label: "Boothby, Cooney, Sandstrom & Clark (2018): The Liking Gap in Conversations", url: "https://faculty.wharton.upenn.edu/wp-content/uploads/2020/05/The-Liking-Gap-in-Conversations.pdf" },
      { label: "Psychology Tools: Clark & Wells (1995) cognitive model of social phobia", url: "https://www.psychologytools.com/resource/cognitive-behavioral-model-of-social-phobia-clark-wells-1995" },
      { label: "Driving cognitive change: a guide to behavioural experiments (Cardiff University repository)", url: "https://orca.cardiff.ac.uk/id/eprint/179644/2/Driving%20cognitive%20change%20a%20guide%20to%20behavioural%20experiments%20in%20cognitive%20therapy%20for%20anxiety%20disorders%20and%20PTSD.pdf" },
      { label: "Digital and self-help interventions for social anxiety (npj Mental Health Research)", url: "https://www.nature.com/articles/s44184-024-00063-0.pdf" },
    ],
  },

  // ───────────────────── Module 09: Body language te mojoodgi ─────────────────────
  {
    id: "body-93-percent-myth",
    module: "body",
    title: "93% waali jhooth — te jo asal vich saboot hai",
    minutes: 8,
    after: "Tusi body-language di mashhoor mythology chhadd sakde ho, te sirf oh signals varat sakde ho jina da saboot hai.",
    why: "Internet te sab ton vadh dohraya jaan wala 'fact' — '93% communication non-verbal hai' — galat hai. Te us te bharosa karke tusi galat cheezan te mehnat karde ho.",
    sections: [
      {
        h: "7-38-55 asal vich ki si",
        body: [
          "Mehrabian de apne lafz eh ne ki ohde equations (7% lafz / 38% awaaz / 55% chehra) 'communications of feelings and attitudes' de experiments ton nikle si, te oh us vele tak laguu nahi hunde jad tak bolan wala apni bhaavna ja raaye bare gall nahi kar reha.",
          "Te 1967 diyan oh studies ikahre bole hoye shabdan te si — poori gall-baat te nahi. FEMA di ik training document is mashhoor gintee nu saaf jhoothi te sandarbh ton bahar kadhi hoyi kehndi hai.",
          "Matlab: jad tusi client nu bhaa dasde ho, scope samjhaunde ho, ja delivery di tareekh dinde ho — lafz 7% nahi ne. Lafz hi gall hai.",
        ],
      },
      {
        h: "Dooja mashhoor jhooth: jhooth pakadna",
        body: [
          "Bond te DePaulo (2006) ne 206 documents te 24,483 judges da hisaab kita: jhooth pakadan di ausat accuracy 54% ton thoda ghatt si, jadki ittefaq naal vi 50% banda hai. Naal ik truth bias vi si.",
          "Te jina nu 'expert' samjhya janda hai, oh aam bandeyan ton behtar nahi nikle.",
          "Hartwig te Bond (2011) mutabik kharabi khud cues vich hai — ishare hi kamzor ne. Ohna nu eh vi mileya ki eye contact jhooth de faisle naal vi sirf kamzor jehi juri hai.",
          "Business layi iska matlab saaf hai: buyer de hath, ohdi nazar ja ohda baithna dekh ke eh na tay karo ki oh sach bol reha hai. Advance, likhit order te delivery di shart — ohi tuhadi hifaazat ne.",
        ],
      },
      {
        h: "Jis da saboot hai: nazar da aaram wala window",
        body: [
          "Binetti te sathiyan (2016) mutabik pasandida aapsi nazar (mutual gaze) di ausat 3 second ton thoda vadh si, te zyadatar log 2–5 second pasand karde ne.",
          "2024 di ik Scientific Reports di study: aam gall-baat vich seedhi nazar sab ton bharosemand te hamdard laggi, par jazbaati tor te bhaari pal vich thodi der layi hethan vekhna kabool-yog si — te kai vaari ohnu zyada changa vi aankya gaya.",
          "Praktikal rup: lagbhag 3 second nazar, phir chhaddo, phir vaapas. Te jad client koi aukhi gall dasda hai, hethan ik pal vekhna galti nahi — kai vaari oh behtar padhya janda hai.",
        ],
      },
      {
        h: "Awaaz: asar hai, par speed da target nahi",
        body: [
          "Paralinguistic features — awaaz de oh hisse jo lafzan ton bahar ne — confidence de andaaze te hor evaluative judgments te asar paunde ne. Ethe tak saboot hai.",
          "Par speech rate (bolan di raftaar) de natije sach much mile-jule ne: tez bolna kite madad karda dikhya hai, kite nuksaan. Is layi assi koi target speed nahi sikhaunde.",
          "Jo karna hai oh hai: jumla poora karna te awaaz nu aakhir tak na dubban dena. Raftaar nu chhaddo.",
        ],
      },
    ],
    points: [
      { text: "Mehrabian de apne mutabik 7-38-55 sirf bhaavna te raaye dasan wale communication te laguu hunda hai, har gall te nahi; studies ikahre shabdan te si.", ground: "evidence" },
      { text: "Jhooth pakadan di ausat accuracy 54% ton thoda ghatt hai (206 documents, 24,483 judges), te 'expert' aam bandeyan ton behtar nahi.", ground: "evidence" },
      { text: "Jhooth de behavioural cues khud kamzor ne; eye contact jhooth de faisle naal vi sirf kamzor juri hai.", ground: "evidence" },
      { text: "Pasandida mutual gaze ausatan 3 second ton thoda vadh si; zyadatar log 2–5 second pasand karde ne — nazar rakho, chhaddo, vaapas lyao.", ground: "evidence" },
      { text: "Jazbaati tor te aukhe pal vich thodi der layi hethan vekhna kabool-yog hai te kai vaari behtar aankya gaya.", ground: "evidence" },
      { text: "Awaaz de paralinguistic hisse confidence de andaaze te asar paunde ne, par bolan di raftaar de natije dove pase ne — koi target speed na rakho.", ground: "evidence" },
    ],
    example: {
      title: "'Nazar na hatao' wali salaah",
      story:
        "Simran nu kise ne sikhaya si: 'client naal gall karde vele nazar bilkul na hatao, nahi taan kamzor lagoge.' Natija: client asehaj ho janda si te oh khud thak jandi si. Theek tareeka: lagbhag 3 second nazar, phir sehaj nazar hatana, phir vaapas. Te jad client ne dassya ki ohda apna buyer paise rok reha hai — us pal ohne ik pal hethan vekhya, te oh galti nahi si. Naal hi ohne ik purani aadat chhadd ditti: buyer de hath te chehra dekh ke eh andaza lagaauna ki oh sach bol reha hai ja nahi. Ohdi jagah hun 50% advance te likhit scope hai.",
    },
    myths: [
      "'93% communication non-verbal hai' — Mehrabian de apne mutabik oh equations sirf bhaavna te raaye wale communication te laguu ne, te asal studies ikahre bole shabdan te si. Jad tusi bhaa ja scope dass rahe ho, lafz hi gall ne.",
      "'Body language ton pata lag janda hai ki banda jhooth bol reha hai' — ausat accuracy 54% ton thoda ghatt, te so-called experts behtar nahi. Ishare khud kamzor ne.",
      "'Nazar kadi na hatao' — pasandida mutual gaze 2–5 second de aas-paas hai; lagataar ghoorna us window ton bahar hai.",
      "'Confident log tez/hauli bolde ne' — speech rate de natije dove pase ne; koi target speed saboot naal nahi juri.",
    ],
    mistakes: [
      "93% wali gintee dohraauna — apne aap nu ja kise hor nu.",
      "Bina chhadde lagataar ghoorna.",
      "Imaandari da faisla body language ton karna, jadki accuracy 54% de aas-paas hai.",
    ],
    practice: {
      title: "SUPPORTED / NOT SUPPORTED wala reference page",
      minutes: 20,
      steps: [
        "Kaagaz de upar vadde akkharan vich likho: '93% non-verbal'. Hethan apne lafzan vich Mehrabian di apni shart likho — kis cheez te laguu hundi hai te kis te nahi.",
        "Hun page nu do column vich vando: SUPPORTED te NOT SUPPORTED.",
        "Oh 4-6 body-language 'niyam' likho jo tuhanu kise ne sikhaye ne — jive 'nazar na hatao', 'strong handshake', 'hath ton jhooth pata lagda hai', 'tez bolo'.",
        "Har ik nu sahi column vich rakho. Jina de agge tuhanu vajah pata hai, othe ik line vajah vi likho.",
        "Mirror de saamne khade ho ke 3-second nazar wala window practice karo: apne aap vall 3 second vekho, phir nazar hatao, phir vaapas. Das vaari.",
        "Aakhri 3 minute: page nu ohdi thaan te rakho jithe tusi call karde ho, te hethan ik line likho — 'imaandari advance te likhit scope ton pata lagdi hai, hath-pair ton nahi'.",
      ],
    },
    check: [
      {
        q: "Simran client nu delivery di tareekh te bhaa dass rahi hai. Is gall-baat vich 7-38-55 wala formula kiven laguu hunda hai?",
        options: [
          "Poori tarah — lafz sirf 7% ne",
          "Aadha — lafz te awaaz barabar ne",
          "Bilkul nahi — oh equations bhaavna te raaye dasan wale communication layi si, te ethe lafz hi asal gall ne",
          "Sirf phone te laguu hunda hai",
        ],
        answer: 2,
        why: "Mehrabian di apni shart eh hai ki equations 'feelings and attitudes' wale communication ton nikle si te us ton bahar laguu nahi hunde; asal studies ikahre bole shabdan te si. Tareekh te bhaa saaf lafzan di gall hai.",
      },
      {
        q: "Buyer di gall te bharosa karan da sab ton pukhta tareeka ki hai?",
        options: [
          "Ohde hathan te nazar dekh ke andaza lagaauna",
          "Ohdi awaaz di raftaar dekhna",
          "Kise tajurbekaar bande ton ohnu 'padhvaauna'",
          "Advance, likhit scope te tareekh — kyunki jhooth pakadan di accuracy 54% de aas-paas hai",
        ],
        answer: 3,
        why: "206 documents te 24,483 judges da hisaab 54% ton thoda ghatt dinda hai, te 'expert' vi behtar nahi nikle — ishare khud kamzor ne. Is layi hifaazat behaviour padhan vich nahi, shartan vich hai.",
      },
    ],
    sources: [
      { label: "Wikipedia: Albert Mehrabian (the 7-38-55 figures and his own caveat)", url: "https://en.wikipedia.org/wiki/Albert_Mehrabian" },
      { label: "FEMA IS-242 training material (on the misused percentages)", url: "https://emilms.fema.gov/is_0242c/media/206.pdf" },
      { label: "Bond & DePaulo (2006): Accuracy of Deception Judgments", url: "https://pubmed.ncbi.nlm.nih.gov/16859438/" },
      { label: "Hartwig & Bond (2011): Why Do Lie-Catchers Fail? A Lens Model Meta-Analysis", url: "https://assets.aclu.org/live/uploads/document/foia/2011-07-Psychological-Bulletin-Why-Do-Lie-Catchers-Fail.pdf" },
      { label: "BPS Research Digest on Binetti et al. (2016): preferred mutual gaze duration", url: "https://www.bps.org.uk/research-digest/psychologists-have-identified-length-eye-contact-people-find-most-comfortable" },
      { label: "Gaze, trust and context (2024), Scientific Reports", url: "https://www.nature.com/articles/s41598-024-51331-0" },
      { label: "Guyer et al.: Paralinguistic Features Communicated Through Voice", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8553728/" },
    ],
  },
  {
    id: "body-power-pose-truth",
    module: "body",
    title: "Power pose da sach: ki bachya, ki dhah gaya",
    minutes: 7,
    after: "Tusi posture de tricks te bharosa chhadd sakde ho, te sirf oh varat sakde ho jo replication vichon bach ke nikalya.",
    why: "Power posing duniya di sab ton mashhoor 'confidence hack' hai. Ohda ik hissa sach nikalya te baaki dhah gaya — te kehra kehra, eh pata hona zaroori hai.",
    sections: [
      {
        h: "Jo dhah gaya",
        body: [
          "Ranehill te sathiyan (2015) ne asal study nu dobara kita, 42 di jagah 200 bandeyan naal. Natija: pose karan naal taqat da apna mehsoos hona (self-reported feelings of power) vadhya — par testosterone, cortisol, te teenan behavioural tasks te koi asar nahi, jina vich paise naal juda risk-taking vi si.",
          "Simmons te Simonsohn (2017) ne poori power-posing literature da p-curve kita te natija kadhya ki saboot asal asar nu support nahi karda.",
          "Te asal paper di pehli lekhika ne khud jaahir tor te kiha ki hun oh in asran nu asli nahi mandi.",
          "Matlab: 'do minute pose karo te hormone badal jaanges' — eh dawa khatam ho chukka hai. Eh dohraauna galat hai.",
        ],
      },
      {
        h: "Jo bach gaya",
        body: [
          "Jo replicate hoya oh hai: taqat da mehsoos hona. Yaani andar da ahsaas badalya, bahar de natije nahi.",
          "Te eh bekaar nahi hai — Bandura de chaar sourcean vich 'physiological states' ik source hai. Yaani sareer di haalat yaqeen te asar paundi hai.",
          "Is layi imaandar jumla eh hai: posture badal sakda hai ki tusi kiven mehsoos karde ho. Oh eh nahi badalda ki tuhade hormone ki karde ne, ja tuhade faisle ki hunde ne, ja saamne wala ki karega.",
        ],
      },
      {
        h: "Taan ki karna hai?",
        body: [
          "Je bathroom vich do minute hath kamar te rakh ke khade hona tuhanu thoda sanjamya mehsoos karauanda hai — karo. Koi nuksaan nahi te mehsoos hon wala asar replicate hoya hai.",
          "Par pitch nu asal vich jo badalda hai oh eh hai ki tusi oh pitch pehlan chaar vaari de chukke ho. Ohi mastery hai, te ohi sab ton taqatwar source hai — naal arousal nu naya naam dena te graded abhyaas.",
          "Dove jumle ikatthe bolne chahide ne, warna lesson adhoora hai: pose madad kar sakdi hai mehsoos karan vich; tyaari madad kardi hai kamm vich.",
        ],
      },
    ],
    points: [
      { text: "Ranehill et al. (n=200) vich pose karan naal taqat da apna mehsoos hona vadhya — par testosterone, cortisol te teen behavioural tasks te koi asar nahi.", ground: "evidence" },
      { text: "Simmons & Simonsohn de p-curve da natija: power-posing literature da saboot asal asar nu support nahi karda.", ground: "evidence" },
      { text: "Asal paper di pehli lekhika ne jaahir tor te kiha ki oh hun in asran nu asli nahi mandi.", ground: "evidence" },
      { text: "Posture nu poori tarah rad vi na karo — mehsoos hon wala hissa replicate hoya si, te sareer di haalat yaqeen de chaar sourcean vichon ik hai.", ground: "evidence" },
      { text: "Pose nu tyaari da badal na banao: pitch nu mastery ladder, arousal relabelling te graded abhyaas badalde ne.", ground: "practice" },
    ],
    example: {
      title: "Bathroom de do minute",
      story:
        "Pitch ton pehlan Simran bathroom vich do minute hath kamar te rakh ke khadi hundi hai. Eh nuksaan-rahit hai te shayad ohnu thoda sanjamya mehsoos karanda hai — ehi hissa replicate hoya si. Par jis cheez ne us pitch nu asal vich badlya, oh eh si ki oh pitch pehlan chaar vaari de chukki si: ik vaari recorder te, ik vaari mirror saamne, ik voice note, ik chhote client naal. App nu dove jumle bolne chahide ne, ikk vi nahi chhadna: pose shayad ahsaas badal de; tyaari natija badaldi hai.",
    },
    myths: [
      "'Do minute power pose naal testosterone vadhda te cortisol ghattda hai' — 200 bandeyan wali replication vich hormone te koi asar nahi mileya, te p-curve mutabik poore saboot ne asal asar nu support nahi kita.",
      "'Power posing jhooth hai, posture da koi matlab nahi' — eh vi galat hai: taqat da apna mehsoos hona replicate hoya si. Bas oh ahsaas hai, hormone ja faisla nahi.",
      "'Pose kar lyo, tyaari di lod nahi' — pose kise rung di tyaari da badal nahi; asar mastery te graded abhyaas ton aunda hai.",
    ],
    mistakes: [
      "Power posing nu hormone wali science keh ke sikhaauna.",
      "Posture nu poori tarah rad kar dena — mehsoos hon wala asar replicate hoya si.",
      "Do minute de pose nu tyaari di jagah rakh dena.",
    ],
    practice: {
      title: "Do column, te phir paudi da ik danda",
      minutes: 20,
      steps: [
        "Kaagaz nu do column vich vando: 'Posture ki kar sakdi hai' te 'Posture ki nahi kar sakdi'.",
        "Pehle column vich Ranehill de natije vichon oh likho jo bachya: taqat da apna mehsoos hona.",
        "Dooje column vich oh likho jo nahi bachya: testosterone, cortisol, te behavioural tasks (paise wala risk-taking vi).",
        "Hethan ik line likho jo tusi kise hor nu dass sakde ho: 'posture ahsaas badal sakdi hai, natija nahi.'",
        "Hun kaagaz pase rakho. Bache hoye time vich apni mastery ladder (Bandura wali lesson) da agla danda karo — ik recording, ik voice note, ik likhit pitch. Jo vi agla si.",
        "Danda poora karke ohde agge tick te tareekh lagao. Lesson da asal kamm ehi hai.",
      ],
    },
    check: [
      {
        q: "200 bandeyan wali replication vich power posing da ki asar bachya?",
        options: [
          "Testosterone vich badlaav",
          "Risk-taking vich badlaav",
          "Taqat da apna mehsoos hona",
          "Kuch vi nahi",
        ],
        answer: 2,
        why: "Ranehill te sathiyan nu self-reported feelings of power vich asar mileya, par hormone (testosterone, cortisol) te teenan behavioural tasks te nahi. Is layi 'kuch vi nahi' vi galat jawab hai — ahsaas wala hissa asal vich replicate hoya.",
      },
      {
        q: "Lesson power posing bare app nu ki kehan layi kehnda hai?",
        options: [
          "Sirf eh ki oh jhooth hai",
          "Dove jumle: pose ahsaas badal sakdi hai, par hormone, faisle te natije nahi badaldi",
          "Sirf eh ki oh kamm kardi hai",
          "Kuch vi nahi — vishay chhadd dena chahida",
        ],
        answer: 1,
        why: "Imaandari dove paase chahidi hai: hormonal te behavioural dawe dhah gaye, par mehsoos hon wala hissa replicate hoya. Sirf 'jhooth hai' kehna ona hi adhoora hai jinna 'kamm kardi hai' kehna.",
      },
    ],
    sources: [
      { label: "Ranehill et al. (2015): Assessing the Robustness of Power Posing", url: "https://www.zne.uzh.ch/dam/jcr:e5fc4c3c-d50e-4aa9-96ab-4389e426d20d/Psychological%20Science-2015-Ranehill-0956797614553946.pdf" },
      { label: "Simmons & Simonsohn (2017): Power Posing — P-Curving the Evidence", url: "https://faculty.wharton.upenn.edu/wp-content/uploads/2017/05/Simmons-Simonsohn-2017.pdf" },
      { label: "Carney (2016): My Position on Power Poses", url: "https://faculty.haas.berkeley.edu/dana_carney/pdf_my%20position%20on%20power%20poses.pdf" },
      { label: "Bandura (1977): Self-efficacy — Toward a Unifying Theory of Behavioral Change", url: "https://longevity.stanford.edu/self-efficacy-toward-a-unifying-theory-of-behavior-change/" },
      { label: "Ebrahimi et al. (2019): Psychological Interventions for the Fear of Public Speaking", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6428748/" },
    ],
  },
  {
    id: "body-mirroring-and-prosody",
    module: "body",
    title: "Mirroring te awaaz: nakal technique nahi, natija hai",
    minutes: 7,
    after: "Tusi kudrati matching te awaaz di sathirta varat sakde ho, bina jhoothi rapport di acting kite.",
    why: "'Saamne wale di nakal karo' aaj kal di sab ton aam salaah hai. Jis research ton eh aayi, ohne asal vich oh cheez test hi nahi kiti.",
    sections: [
      {
        h: "Chameleon effect asal vich ki hai",
        body: [
          "Chartrand te Bargh (1999) ne dikhaya ki anjaan bandeyan vich vi posture, aadtan te chehre de haav-bhaav di gair-irada (nonconscious) nakal apne aap hundi hai — te ohde naal ik dooje nu pasand karna te gall da sehaj hona vadhda hai.",
          "Study 3 vich ik hor gall vi nikli: jehde log swabhaav ton zyada hamdard (empathic) ne — khaas kar jo doojeyan da nazariya zyada laindey ne — oh zyada nakal karde ne.",
          "Dhyan dyo ki kis cheez da test hoya: apne aap hon wali nakal. Jaan-boojh ke nakal karan da test nahi hoya. Eh farq poori lesson da dil hai.",
        ],
      },
      {
        h: "Har vele, har kise di nakal nahi hundi",
        body: [
          "Baad di research ne saaf kita ki assi har kise di, har vele nakal nahi karde — mimicry de upar kai shartan te halaat da asar painda hai.",
          "2023 di ik Journal of Nonverbal Behavior di paper ne 'bahut zyada mimicry' wale asar nu negotiation vich sidha test kita. Anchoring te asar nahi mileya, par lekhakan ne boundary conditions nu khulla sawaal mannya.",
          "Matlab: 'jinni zyada nakal, onna vadhia' wali gall na research ton nikaldi hai na samajhdaari ton.",
        ],
      },
      {
        h: "Taan karna ki hai",
        body: [
          "Nakal nu technique vang na varto, dhyan de natije vang chhaddo. Je tusi sach much sun rahe ho, matching apne aap ho jandi hai — te ohi oh cheez hai jis da test hoya si.",
          "Failure mode saaf hai: client de hathan di harkat jaan-boojh ke copy karna. Eh na kade test hoya, te eh ajeeb vi lag sakda hai — khaas kar chhote bazaar vich jithe log tuhanu pehlan ton jaande ne.",
          "Praktikal niyam: nakal te dhyan na dyo, sunan te dyo. Nakal apne aap aa jaavegi ja nahi aavegi — dove theek ne.",
        ],
      },
      {
        h: "Awaaz: sathirta, raftaar nahi",
        body: [
          "Awaaz de paralinguistic hisse confidence de andaaze te evaluative judgments te asar paunde ne — eh maapia gaya hai.",
          "Par bolan di raftaar de natije dove pase ne: tez bolna kite madad te kite nuksaan karda dikhya hai. Is layi 'confident speed' wali koi cheez nahi sikhaayi ja sakdi.",
          "Jo tusi sudhaar sakde ho oh teen cheezan ne: jumla poora karna, filler lafz ghattaauna, te aakhir tak awaaz na dubban dena. Lehja te raftaar apni rakho — oh tuhadi hai, te ohnu badalan da koi saboot-aadharit kaaran nahi.",
        ],
      },
    ],
    points: [
      { text: "Chameleon effect gair-irada nakal hai: anjaan bandeyan vich apne aap hundi hai te pasand te sehaj vadhaundi hai.", ground: "evidence" },
      { text: "Jo log swabhaav ton zyada hamdard ne, oh zyada nakal karde ne — nakal dhyan da natija hai, technique nahi.", ground: "evidence" },
      { text: "Jaan-boojh ke nakal karan da us research vich test hi nahi hoya — is layi ohnu 'proven technique' keh ke na varto.", ground: "evidence" },
      { text: "Mimicry te shartan laguu hundiyan ne; 'jinni zyada onna vadhia' wali gall support nahi kardi.", ground: "evidence" },
      { text: "Awaaz de paralinguistic hisse confidence de andaaze te asar paunde ne, par raftaar de natije dove pase ne — target speed na rakho.", ground: "evidence" },
      { text: "Awaaz vich sirf teen cheezan te kamm karo: jumla poora karna, filler lafz, te aakhir vich awaaz da dubbna.", ground: "practice" },
    ],
    example: {
      title: "Client call jo apne aap sehaj ho gayi",
      story:
        "Ik client call de vichkaar Simran ne dekhya ki oh khud-ba-khud client di raftaar te aa gayi hai te call sehaj chal rahi hai. Ohi chameleon effect hai — te oh sunan ton aaya, kise technique ton nahi. Ohton pehli wali call vich ohne jaan-boojh ke ohde hathan di harkat copy karan di koshish kiti si; oh ajeeb lagya te ohda apna dhyan gall ton hatt gaya si. Us research vich jaan-boojh ke nakal test hi nahi hoyi si. Dooja farq: pehli call vich ohne apni raftaar tez karan di koshish kiti si 'confident lagan layi'; dooji vich ohne sirf jumle poore kite. Dooji call ton order aaya.",
    },
    myths: [
      "'Saamne wale di body language di nakal karo, rapport ban jandi hai' — jis study ton eh salaah aayi ohne gair-irada nakal test kiti si, jaan-boojh ke kiti gayi nakal nahi.",
      "'Jinni zyada mirroring, onni zyada pasand' — baad di research mutabik mimicry te shartan laguu hundiyan ne te eh khulla sawaal hai.",
      "'Confident log is raftaar te bolde ne' — speech rate de natije dove pase ne; koi target speed saboot naal nahi juri.",
    ],
    mistakes: [
      "Nakal nu technique vang varatna — ohda us research vich test hi nahi hoya.",
      "Eh maan lena ki jinni zyada nakal onna vadhia.",
      "'Confident' lagan layi apni raftaar ja lehja badalan di koshish karna.",
    ],
    practice: {
      title: "Teen nishaan: adhoore jumle, filler, te dubbdi awaaz",
      minutes: 20,
      steps: [
        "Phone de recorder te 3 minute apni pricing samjhaao — jive kise asli client nu dass rahe ho. Rukna nahi, dobara shuru nahi karna.",
        "Hun ik vaari suno te kaagaz te sirf teen cheezan mark karo: (1) jehde jumle poore nahi kite, (2) filler lafz ('matlab', 'uh', 'pata nahi'), (3) jithe awaaz aakhir vich dubb gayi.",
        "Gintee likho: teenan di alag-alag gintee.",
        "Ohi 3 minute dobara record karo, sirf ohi teen cheezan theek karde hoye. Lehja, raftaar te accent bilkul na badalo.",
        "Dooji recording suno te teenan di gintee dobara likho. Dove numbers naal-naal rakho.",
        "Aakhri 2 minute: kaagaz te ik line likho — 'mainu raftaar nahi badalni, jumle poore karne ne' — te ohnu us thaan te rakho jithe tusi call karde ho.",
      ],
    },
    check: [
      {
        q: "Chartrand te Bargh di research vichon sab ton sahi natija ki nikalda hai?",
        options: [
          "Client de hath-pair jaan-boojh ke copy karo",
          "Nakal gair-irada hundi hai te dhyan da natija hai — technique vang varatan da us research vich test hi nahi hoya",
          "Nakal kade nahi hundi",
          "Nakal sirf doston vich hundi hai",
        ],
        answer: 1,
        why: "Jis cheez da test hoya oh apne aap hon wali, gair-irada nakal si — te jo log zyada hamdard ne oh zyada nakal karde ne. Jaan-boojh ke copy karna us study da hissa hi nahi si, is layi ohnu 'proven technique' kehna research nu galat parhna hai.",
      },
      {
        q: "Bolan di raftaar bare saboot ki kehnda hai?",
        options: [
          "Tez bolna hamesha zyada asardaar hai",
          "Hauli bolna hamesha behtar hai",
          "Tez bolna kite madad te kite nuksaan karda dikhya hai — is layi koi target speed nahi sikhaayi jandi",
          "Is te kade research nahi hoyi",
        ],
        answer: 2,
        why: "Awaaz de paralinguistic hisse confidence de andaaze te asar taan paunde ne, par speech rate de natije dove dishan vich ne. Is layi lesson raftaar nu chhadd ke jumla poora karan te awaaz na dubban te kamm karaunda hai.",
      },
    ],
    sources: [
      { label: "Chartrand & Bargh (1999): The Chameleon Effect", url: "https://pages.ucsd.edu/~pwinkiel/chameleon.pdf" },
      { label: "Review of mimicry moderators (PMC)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2865082" },
      { label: "'Too much mimicry' boundary test (2023), Journal of Nonverbal Behavior", url: "https://link.springer.com/article/10.1007/s10919-023-00446-5" },
      { label: "Guyer et al.: Paralinguistic Features Communicated Through Voice", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8553728/" },
    ],
  },
];
