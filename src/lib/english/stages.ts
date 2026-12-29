// Stages 1-5: the lessons.
//
// Written by hand. Rules followed from her brief, in her order:
//   - grammar is never the subject; it shows up inside a sentence that someone would say
//   - every lesson shows textbook English beside what people actually say, and WHY
//   - expressions carry both a casual and a professional example
//   - nothing to memorise: every lesson ends with something to say out loud, alone
//   - each lesson states its own gate, so moving on is her decision, not a day count
//
// The English here is modern and spoken. Where British and American usage differ, the
// difference is named rather than one being called correct.

import type { Lesson } from "./types";

export const LESSONS: Lesson[] = [
  // ------------------------------------------------------------------ stage 1
  {
    id: "s1-hear",
    module: "s1",
    stage: 1,
    title: "Sunna — har lafz nahin, matlab",
    minutes: 20,
    after: "Tusi tez English sunke ghabrao nahin ge, kyunki tuhanu pata hoyega ki har lafz fadna zaroori hi nahin.",
    idea: [
      "Sab ton vaddi galti: har lafz fadan di koshish. Native log aap vi har lafz nahin bolde — oh ohna nu jodd ke chhota kar dinde ne.",
      "'What do you want to do?' asal vich 'Whaddaya wanna do?' vangu sunai dinda hai. Eh galat English nahin — ehi English hai jadon oh tez boli jaave.",
      "Isey layi pehla kamm kann da hai, zubaan da nahin. Jadon kann nu aadat pai jaave, zubaan apne aap pichhe aa jandi hai.",
      "Kinna samajh aaya, ohnu gino: ik 6-minute di gall vich je matlab samajh aa gya te 3-4 cheezan dass sako, ta kamm ho gya — bhaven 30% lafz chhutt gaye.",
    ],
    pairs: [
      { book: "What are you going to do?", real: "What're you gonna do?", why: "Tez gall vich 'going to' hamesha 'gonna' ban jaanda hai. Likhan vich kadi nahin, bolan vich lagbhag hamesha." },
      { book: "I do not know.", real: "I dunno. / I've no idea.", why: "'Do not' pooora bolna sirf zor dein layi hunda hai — 'I do NOT know' matlab tusi khijje hoye ho." },
      { book: "Did you eat?", real: "D'you eat? / Have you eaten?", why: "Shuru de chhote lafz dab jaande ne. Kann ohna di lai sunda hai, awaaz nahin." },
    ],
    expressions: [
      { en: "Sorry, I didn't catch that.", pa: "Maaf karna, main sun nahin saki.", when: "Jadon kuch samajh na aaye — sab ton safe te sab ton aam line.", casual: "Sorry, I didn't catch that — say again?", formal: "I'm sorry, I didn't quite catch that. Could you repeat it?", near: ["Sorry, could you say that again?", "I missed that, sorry."], careful: "'Repeat again' na kaho — 'again' pehlan hi 'repeat' vich hai. Sirf 'repeat' ja 'say it again'.", usage: "standard" },
      { en: "Could you slow down a bit, please?", pa: "Thodda hauli bolo ji.", when: "Jadon banda tez bol reha hove. Eh poochhna sharam di gall nahin — professional vi ehi kehnde ne.", formal: "Could you slow down a bit, please? I want to make sure I get this right.", near: ["Sorry, a bit slower?"], usage: "standard" },
      { en: "Let me make sure I understood.", pa: "Main pakka kar lawan ki main theek samjhi.", when: "Call te, guest naal, client naal — agge apne lafzan vich dohrao.", formal: "Let me make sure I understood — you'd like the room changed, and breakfast added?", careful: "Eh line tuhanu samajhdaar dikhaundi hai, kamzor nahin. Call centre vich ehnu 'confirming' kehnde ne.", usage: "formal" },
    ],
    outLoud: {
      title: "Kann di practice (20 minute, kise di lodd nahin)",
      steps: [
        "Koi 6-minute di English clip chalao (BBC Learning English wali theek hai).",
        "Pehli vaari: sirf suno. Kuch na likho. Sirf eh socho ki gall kis bare hai.",
        "Dooji vaari: rok rok ke suno. Jithe samajh na aaye, othe rok ke 2-3 vaari suno.",
        "Teeji vaari: naal naal suno te apne aap nu uchi awaaz vich dasso ki ki hoya — English vich, Punjabi vich nahin.",
        "Aakhir vich: teen cheezan likho jo tuhanu yaad ne. Bas. Eh hi kamm hai.",
      ],
    },
    before: [
      "Ik 6-minute di clip de baad tusi 3 gallan English vich dass sako ki ki hoya.",
      "Tuhanu ghabrahat na hove jadon koi lafz chhutt jaave.",
    ],
    sources: [
      { label: "Loschky (1994), Studies in Second Language Acquisition — comprehension and input modification", url: "https://www.cambridge.org/core/journals/studies-in-second-language-acquisition" },
    ],
  },

  {
    id: "s1-me",
    module: "s1",
    stage: 1,
    title: "Apna taaruf — ratta nahin, dhaancha",
    minutes: 25,
    after: "Tusi apna taaruf teen alag jagahan te alag tareeke naal de sako ge, bina ratte de.",
    idea: [
      "Rattiya hoya intro foran pata lag jaanda hai — awaaz badal jandi hai, te agla sawaal aaunde hi sab ruk jaanda hai.",
      "Isey layi line nahin, dhaancha yaad rakho: naam → hun ki kar rahe ho → ik cheez jo tuhanu khaas banaundi hai → gall agge moddo.",
      "Aakhri hissa sab ton zaroori hai. Taaruf de baad chuppi ohi bhardi hai: tusi agla sawaal pucchde ho.",
      "Jagah naal lambai badalo: dost naal do line, interview vich 30-40 second, guest naal ik line te kamm di gall.",
    ],
    pairs: [
      { book: "Myself Sukhman. I am basically from Punjab.", real: "I'm Sukhman. I'm from Punjab — Amritsar side.", why: "'Myself Sukhman' sirf Bharat vich bolya jaanda hai, bahar koi nahin samajhda ki eh taaruf hai. Te 'basically' ik bhari lafz hai jo kuch nahin kehnda." },
      { book: "I am having 2 years experience.", real: "I've got about two years' experience. / I've been doing this for two years.", why: "'Having' sirf us waqt jadon koi kamm ho reha hove. Malkiat layi 'have' ja 'have got'." },
      { book: "I would like to introduce myself.", real: "Hi, I'm Sukhman — nice to meet you.", why: "Pehla wala presentation vich theek hai, aam gall vich bahut bhari lagda hai. Angrezi vich jitna sidha, otna hi professional." },
      { book: "What is your good name?", real: "Sorry, what was your name again?", why: "'Good name' da angrezi vich koi matlab nahin — oh 'shubh naam' da sidha tarjuma hai." },
    ],
    expressions: [
      { en: "Nice to meet you.", pa: "Mil ke changga lagga.", when: "Pehli mulaqat. Doojiyan vaari 'nice to see you' — 'meet' sirf pehli vaari.", casual: "Hey, nice to meet you!", formal: "It's a pleasure to meet you.", careful: "Dooji mulaqat te 'nice to meet you' kehna dassda hai ki tusi bhul gaye.", usage: "standard" },
      { en: "What do you do?", pa: "Tusi ki kamm karde ho?", when: "Kamm bare puchhan da sab ton aam tareeka — 'what is your job' naalon kahin vaddh natural.", casual: "So what do you do?", formal: "And what do you do, if you don't mind my asking?", near: ["What line of work are you in?"], usage: "standard" },
      { en: "I'm working towards…", pa: "Main ehde layi koshish kar rahi haan…", when: "Jadon hale pooora nahin hoya, par raah te ho. Interview vich bahut kamm da.", formal: "Right now I'm working towards a role in hotel sales.", careful: "Eh 'I want' naalon mazboot hai — chahat nahin, raasta dassda hai.", usage: "formal" },
      { en: "How about you?", pa: "Te tuhada ki?", when: "Gall nu wapas ohna val moddan da sab ton chhota, sab ton kamm aaun wala tareeka.", casual: "How about you?", formal: "And yourself?", usage: "standard" },
    ],
    outLoud: {
      title: "Teen intro, uchi awaaz vich",
      steps: [
        "Phone di recording chalao (sirf apne layi — kitey bhejni nahin).",
        "Pehla: dost naal, 15 second. Doojaa: interview vich, 40 second. Teejaa: hotel guest naal, 10 second.",
        "Teenon vich aakhir te ik sawaal zaroor puchho.",
        "Hun recording suno. Ik cheez nota karo jo rattiya hoya lagda si — te ohnu badal ke dobara bolo.",
      ],
    },
    before: [
      "Tusi bina soche teen alag lambai de intro de sako.",
      "Har intro de baad tusi aap ik sawaal puchh sako.",
    ],
  },

  // ------------------------------------------------------------------ stage 2
  {
    id: "s2-opinion",
    module: "s2",
    stage: 2,
    title: "Rai dena — te ohnu narm rakhna",
    minutes: 25,
    after: "Tusi apni rai de sako ge bina kise nu bura lagaye, te kise di rai naal asehmat vi ho sako ge.",
    idea: [
      "English vich rai sidhi nahin diti jandi — ohde agge ik chhota hissa laga ke narm kiti jandi hai. Ohnu 'hedging' kehnde ne.",
      "'This is bad' te 'I'm not sure this works for me' — dove ik hi gall kehnde ne, par dooji ton gall agge chaldi hai, pehli ton band ho jandi hai.",
      "Eh kamzori nahin, tareeka hai. Meeting vich sab ton senior banda sab ton vaddh hedging vartda hai.",
      "Par har gall narm karna vi galat hai — jithe pakki gall hai, othe sidha bolo, nahin ta bharosa nahin banda.",
    ],
    pairs: [
      { book: "I think that it is not correct.", real: "I'm not sure that's right, actually.", why: "'Actually' narmi naal asehmati dassda hai. 'It is not correct' schoolteacher wangu lagda hai." },
      { book: "You are wrong.", real: "I see it a bit differently. / I'd look at it another way.", why: "Angrezi vich banda galat nahin hunda, gall vakhri hundi hai. Eh sirf tehzeeb nahin — eh gall nu chalde rakhda hai." },
      { book: "I am agree with you.", real: "I agree. / I'm with you on that.", why: "'Agree' aap hi kiriya hai — ohde naal 'am' nahin lagda. Eh sab ton aam Indian-English galti hai." },
      { book: "In my opinion according to me…", real: "I'd say… / For me…", why: "Dove ikathe nahin — ik hi kaafi hai. Te bol-chaal vich 'I'd say' sab ton aam hai." },
    ],
    expressions: [
      { en: "I'd say…", pa: "Mere khayal naal…", when: "Rai dein da sab ton halka tareeka. 'I think' naalon vaddh natural.", casual: "I'd say it's worth a try.", formal: "I'd say we're better off waiting for the numbers.", usage: "standard" },
      { en: "That's a fair point, but…", pa: "Gall theek hai, par…", when: "Asehmati ton pehlan ohna di gall maanna — fir tuhadi gall sunni jandi hai.", formal: "That's a fair point, but the timing worries me.", near: ["I take your point, though…", "I see what you mean, but…"], usage: "formal" },
      { en: "It depends.", pa: "Eh gall te nirbhar karda hai.", when: "Jadon jawab haan/naa nahin hai. Ehde baad hamesha dasso ki kis te nirbhar karda hai.", casual: "It depends — are we driving or walking?", careful: "Sirf 'it depends' keh ke ruk jaana taalan wangu lagda hai. Agge gall karo.", usage: "standard" },
      { en: "Not really.", pa: "Khaas nahin.", when: "Narm 'no'. Seedha 'no' kai vaari rukha lagda hai.", casual: "— Do you like it? — Not really, to be honest.", usage: "casual" },
    ],
    outLoud: {
      title: "Teen sawaal, do-do minute",
      steps: [
        "Teen sawaal apne aap nu puchho te uchi awaaz vich jawab dyo, har ik do minute: 1) Phone kyun sab kuch badal ditta? 2) Ghar da khana bahar de khane naalon changga kyun? 3) Kise nu nayi jagah jaan di salah dyoge?",
        "Har jawab vich ik vaari 'I'd say', ik vaari 'It depends' te ik vaari 'to be honest' vartna hai.",
        "Jithe atko, othe ruko nahin — 'How do I put this…' bol ke agge chalo. Ehi native log karde ne.",
      ],
    },
    before: ["Tusi kise vi aam sawaal te do minute bol sako.", "Tusi asehmati de sako bina 'you are wrong' kahe."],
  },

  {
    id: "s2-keep",
    module: "s2",
    stage: 2,
    title: "Gall nu chaldi rakhna",
    minutes: 20,
    after: "Gall vichkaar ruk nahin jaayegi, kyunki tuhanu pata hoyega ki agla sawaal kithon aaunda hai.",
    idea: [
      "Gall isey layi band hundi hai ki jawab de baad chuppi aa jandi hai. Hal ik hi hai: jawab de naal ik cheez vadhao.",
      "Dhaancha: jawab + ik vaddhu gall + sawaal wapas. Ehnu 'answer, add, ask' kehnde ne.",
      "— Where are you from? — Amritsar. (chuppi) × ... — I'm from Amritsar, it's right next to the border. Have you been to India before? ✓",
      "Follow-up sawaal sab ton keemti cheez ne: 'Really? How come?', 'What was that like?', 'How did that go?'",
    ],
    pairs: [
      { book: "Yes.", real: "Yeah, definitely — and the food there is unreal.", why: "Ik lafz da jawab gall maar dinda hai. Kuch vadhao, bhaven chhoti gall hove." },
      { book: "It was good.", real: "It was great, actually — way better than I expected.", why: "'Good' kuch nahin kehnda. Angrezi vich chhote zor wale lafz (way, really, so) gall nu zinda karde ne." },
      { book: "I did not go anywhere.", real: "I didn't really go anywhere, to be honest — just stayed in.", why: "'To be honest' te 'just' gall nu insaani banaunde ne, report wangu nahin." },
    ],
    expressions: [
      { en: "How come?", pa: "Oh kiven? / Kyun?", when: "'Why' da narm roop. 'Why?' kai vaari sawaal-jawab wangu lagda hai.", casual: "— I moved back home. — Oh, how come?", careful: "'How come' ton baad sidha sentence aaunda hai, sawaal wali tarteeb nahin: 'How come you left?' ✓ 'How come did you leave?' ✗", usage: "casual" },
      { en: "What was that like?", pa: "Oh kiven si?", when: "Kise de tajurbe bare puchhan da sab ton vadhiya sawaal — ohnu gall karan da mauka milda hai.", formal: "You worked in Dubai? What was that like?", usage: "standard" },
      { en: "Same here.", pa: "Mera vi ohi haal.", when: "Jhat naal judna. 'Me too' naalon thodda vaddh natural lagda hai.", casual: "— I'm exhausted. — Same here.", usage: "casual" },
      { en: "Anyway…", pa: "Khair…", when: "Gall nu wapas asli mudde te lyaun layi, ja ik hissa band karan layi.", casual: "Anyway, what were you saying about the trip?", careful: "Eh gall badalan da saaf ishara hai — ohnu kise di gall katan layi na varto.", usage: "standard" },
    ],
    outLoud: {
      title: "Answer, add, ask — 15 minute",
      steps: [
        "Apne aap ton 10 aam sawaal puchho (kithon ho, ki karde ho, chhutti vich ki kita, khana kehda pasand…).",
        "Har jawab vich teen hisse hone chahide ne: jawab, ik vaddhu gall, te wapas sawaal.",
        "Je koi jawab ik lafz da nikal jaave, ta ohnu dobara bolo. Ehi poori mashq hai.",
      ],
    },
    before: ["Tuhada koi vi jawab ik lafz da na hove.", "Tusi har jawab de baad sawaal mod sako."],
  },

  // ------------------------------------------------------------------ stage 3
  {
    id: "s3-story",
    module: "s3",
    stage: 3,
    title: "Kahani sunana",
    minutes: 30,
    after: "Tusi 2-3 minute di koi gall sunaa sako ge te agla banda sunda rahega, bore nahin hoyega.",
    idea: [
      "Kahani sunana sab ton kamm aaun wali cheez hai — interview, guest naal gall, dostan naal, har jagah ohi chaldi hai.",
      "Dhaancha: kadon te kithe → kya hoya → ik mod (jithe gall palti) → aakhir vich tusi ki mehsoos kita.",
      "Sab ton vaddi galti: sidhi tarteeb vich sab kuch dassna. Native log mod te zor dinde ne te baaki chhoti kar dinde ne.",
      "Waqt da ik hi niyam: jo beet gya oh past vich, par kahani de garam hisse vich log aksar present te aa jande ne — 'so I'm standing there, and this guy walks up…'. Eh galti nahin, eh andaaz hai.",
    ],
    pairs: [
      { book: "I will tell you one incident which happened with me.", real: "Something funny happened to me last week…", why: "'One incident' te 'happened with me' dove tarjume ne. Angrezi vich 'happened to me'." },
      { book: "After that, after that, after that…", real: "…and then, so, the thing is, anyway…", why: "Jodan wale lafz badalde raho; ik hi lafz dohrauna kahani nu list bana dinda hai." },
      { book: "It was a very very good experience.", real: "Honestly, it stuck with me.", why: "'Very very' zor nahin dinda, kamzor karda hai. Ik chhoti khaas gall ohton vaddh kehndi hai." },
    ],
    expressions: [
      { en: "You'll never guess what happened.", pa: "Tuhanu pata hi nahin lagna ki hoya.", when: "Kahani di shuruaat — agla banda foran sunan lagda hai.", casual: "You'll never guess what happened at work today.", usage: "casual" },
      { en: "Long story short…", pa: "Gall mukaa ke…", when: "Jadon lagge ki gall lambi ho gayi — ohnu samet lo.", casual: "Long story short, we missed the flight.", usage: "standard" },
      { en: "That's when I realised…", pa: "Ohi waqt si jadon mainu samajh aaya…", when: "Kahani da mod. Ehi oh line hai jo gall nu kahani banaundi hai.", formal: "That's when I realised the guest hadn't been told at all.", usage: "standard" },
      { en: "To be fair…", pa: "Sach puchho ta…", when: "Jadon doosre paase di vi gall karni hove — eh tuhanu samajhdaar dikhaunda hai.", formal: "To be fair, they did apologise straight away.", usage: "formal" },
    ],
    outLoud: {
      title: "Ik kahani, teen vaari",
      steps: [
        "Apni zindagi di ik chhoti gall chuno (koi safar, koi galti, koi mulaqat).",
        "Pehli vaari: 3 minute, jiven marzi. Record karo.",
        "Suno. Jithe tusi atke ja lafz dohraya, oh nota karo.",
        "Dooji vaari: ohi kahani 2 minute vich — sirf mod te zor dyo.",
        "Teeji vaari: 1 minute vich. Jo bach gya, ohi kahani di jaan hai.",
      ],
    },
    before: ["Tusi 2 minute lagatar bol sako bina Punjabi vich soche.", "Tuhadi kahani vich saaf mod hove."],
  },

  // ------------------------------------------------------------------ stage 4
  {
    id: "s4-meeting",
    module: "s4",
    stage: 4,
    title: "Meeting te mushkil gall",
    minutes: 30,
    after: "Tusi meeting vich bol sako ge, kise di gall vich ja sako ge, te buri khabar vi de sako ge.",
    idea: [
      "Meeting vich sab ton vaddi mushkil bolan di nahin, bolan da mauka lain di hundi hai. Ohde layi khaas lineaan hundiyan ne.",
      "Buri khabar da dhaancha: pehlan haalat, fir asar, fir hal. Maafi aakhir vich — shuru vich maafi maangan naal gall kamzor ho jandi hai.",
      "'Sorry' nu bachao. Jithe tuhadi galti nahin, othe 'sorry' na kaho — 'thanks for your patience' kaho.",
      "Mushkil gall vich awaaz dheemi te raftaar hauli rakho. Tez bolan naal ghabrahat sunai dindi hai.",
    ],
    pairs: [
      { book: "Sorry sir, actually the work is not completed because…", real: "Quick update: the report will be ready tomorrow morning, not today. The data came in late. I've moved the review to 11.", why: "Pehla wala maafi naal shuru hunda hai te kaaran vich gum ho jaanda hai. Dooja wala: gall, kaaran, hal." },
      { book: "Can I say something?", real: "Can I jump in here? / Can I add to that?", why: "'Can I say something' ijazat mangda hai; 'jump in' barabari naal gall vich shaamil hona hai." },
      { book: "I will try my best.", real: "I'll have it to you by Thursday.", why: "'Try my best' da matlab angrezi vich 'shayad nahin hoyega' nikalda hai. Tareekh dyo, vaada nahin." },
      { book: "Please do the needful.", real: "Could you take a look and let me know?", why: "'Do the needful' sirf South Asia vich chalda hai — bahar eh ya ta samajh nahin aaunda ya purana lagda hai." },
    ],
    expressions: [
      { en: "Can I jump in here?", pa: "Main vichkaar ik gall kahan?", when: "Meeting vich bolan da mauka lain layi — tehzeeb naal, par barabari naal.", formal: "Can I jump in here? I think there's a simpler option.", usage: "formal" },
      { en: "Just to build on that…", pa: "Ohi gall agge vadha ke…", when: "Kise di gall naal apni jodna — eh tuhanu team da hissa dikhaunda hai.", formal: "Just to build on what Priya said, we could phase it.", usage: "formal" },
      { en: "Where are we on…?", pa: "…da ki bania?", when: "Kamm da haal puchhan da professional tareeka, bina dabaa paye.", formal: "Where are we on the Dubai booking?", usage: "formal" },
      { en: "Thanks for your patience.", pa: "Intezaar layi shukriya.", when: "Deri de baad — 'sorry for the delay' naalon mazboot, te utna hi tehzeeb wala.", formal: "Thanks for your patience — here's where things stand.", careful: "Jithe sach vich tuhadi galti hove, othe maafi hi theek hai. Eh ohnu lukaun layi nahin.", usage: "formal" },
      { en: "Let me come back to you on that.", pa: "Main eh pata kar ke dassdi haan.", when: "Jadon jawab na pata hove. Eh jhooth bolan naalon kai gunna behtar hai.", formal: "I don't have that number in front of me — let me come back to you on that today.", usage: "formal" },
    ],
    outLoud: {
      title: "Buri khabar, teen vaari",
      steps: [
        "Teen haalat chuno: ik kamm late ho gya; ik guest nu kamra nahin mil reha; ik client nu keemat vadhani paini hai.",
        "Har ik layi 40 second bolo: haalat → asar → hal.",
        "Niyam: 'sorry' sirf ik vaari, te sab ton aakhir vich. Shuru vich nahin.",
      ],
    },
    before: ["Tusi buri khabar de sako bina baar baar maafi mange.", "Tusi meeting vich bina bulaye bol sako."],
  },

  {
    id: "s4-flow",
    module: "s4",
    stage: 4,
    title: "Bina atke bolna",
    minutes: 25,
    after: "Jadon lafz na labhe, tusi ruk nahin ge — gall chaldi rahegi.",
    idea: [
      "Fluency da matlab tez bolna nahin. Fluency da matlab hai ki jadon lafz na labhe, ta gall na ruke.",
      "Native log vi lafz bhulde ne — par oh chup nahin hunde, oh waqt khareedan wali line bolde ne.",
      "Dooja hathiyaar: lafz na labhe ta ghumaa ke dasso. 'Spatula' na pata hove ta 'the flat thing you flip roti with' keh dyo. Ehnu 'paraphrasing' kehnde ne te interview vich eh hunar ginya jaanda hai.",
      "Teeja: Punjabi vich soch ke tarjuma na karo. Tarjuma hi oh cheez hai jo tuhanu atkaundi hai. Sidha chhoti English vich socho — chhota sentence poora bolya hoya, lambe tutte hoye naalon kai gunna behtar hai.",
    ],
    pairs: [
      { book: "(chuppi)", real: "How do I put this…", why: "Chuppi ghabrahat dikhaundi hai; eh line sochan da waqt dindi hai te tezi naal natural lagdi hai." },
      { book: "What is that word… that word… sorry.", real: "I can't think of the word — it's the thing you keep ice in.", why: "Lafz di udeek na karo, ohnu ghumaa ke dasso. Gall agge chaldi rahegi." },
    ],
    expressions: [
      { en: "How do I put this…", pa: "Eh kiven kahan…", when: "Sochan da waqt chahida hove, khaas kar nazuk gall ton pehlan.", formal: "How do I put this — the timing isn't ideal.", usage: "standard" },
      { en: "The thing is…", pa: "Gall eh hai ki…", when: "Asli nukta dassan ton pehlan. Eh sunan wale nu tayyar kar dinda hai.", casual: "The thing is, I'd already paid for it.", usage: "standard" },
      { en: "You know what I mean?", pa: "Samajh rahe ho na?", when: "Lambi gall de vichkaar — par kadi kadi. Baar baar kehna aadat ban jandi hai.", casual: "It's not about the money, you know what I mean?", careful: "Professional gall vich ehnu ghatt varto — othe 'does that make sense?' behtar hai.", usage: "casual" },
      { en: "Let me rephrase that.", pa: "Main dobara keh dindi haan.", when: "Jadon apni hi gall ulajh jaave. Eh galti maanan da sab ton saaf tareeka hai.", formal: "Let me rephrase that — what I mean is the dates don't work.", usage: "formal" },
    ],
    outLoud: {
      title: "Ghumaa ke dassna — 10 minute",
      steps: [
        "Ghar vichon 10 cheezan chuno jinha da English naam tuhanu pata nahin.",
        "Har ik nu 15 second vich English vich samjhao, bina ohda naam vartiyan.",
        "Niyam: ik vaari vi Punjabi lafz nahin. Je atko, ta 'it's the thing you use for…' naal shuru karo.",
      ],
    },
    before: ["Tusi 3 minute bol sako bina chup hoye.", "Lafz na labhan te vi gall na ruke."],
  },

  // ------------------------------------------------------------------ stage 5
  {
    id: "s5-guest",
    module: "s5",
    stage: 5,
    title: "Guest te customer naal",
    minutes: 30,
    after: "Tusi shikayat sun ke ohnu sambhal sako ge, te naraaz bande naal vi tehzeeb naal gall kar sako ge.",
    idea: [
      "Hospitality di poori English do cheezan te khadi hai: pehlan maanna, fir hal. Ulta karoge ta banda hor garam hoyega.",
      "Dhaancha: sunya → maanya → maafi (je galti apni hai) → hal → kadon tak.",
      "Sab ton vaddi galti: safaai dena. 'System was down' guest nu koi farak nahin painda. Ohnu sirf agla kadam chahida hai.",
      "'No' kadi sidha nahin bolya jaanda. 'What I can do is…' naal badlo — ohde vich naa vi hai te hal vi.",
      "Awaaz: hauli, thehri hoyi, te sawaal poochho. Naraaz banda sab ton pehlan eh chahunda hai ki ohdi gall sunni jaave.",
    ],
    pairs: [
      { book: "Sorry sir, it is not possible.", real: "I'm afraid that room isn't available tonight — what I can do is move you to a suite at the same rate.", why: "'Not possible' gall band kardi hai. Dooji line vich vi jawab naa hi hai, par ohde naal raasta hai." },
      { book: "Please wait.", real: "Could you bear with me for a moment while I check that?", why: "'Please wait' hukam lagda hai. Dooja wala ijazat mangda hai te dassda hai ki tusi kamm kar rahe ho." },
      { book: "It is not my department.", real: "Let me get the right person for you — one moment.", why: "Guest nu department naal koi matlab nahin. Ohnu hal chahida hai, naksha nahin." },
      { book: "Sorry for the inconvenience caused.", real: "I'm really sorry about this — let me fix it.", why: "'Inconvenience caused' email wali purani angrezi hai; mooh ton boli jaave ta rattiya hoya lagda hai." },
    ],
    expressions: [
      { en: "I'm afraid…", pa: "Afsos naal kehna painda hai ki…", when: "Buri gall ton pehlan. Hospitality di sab ton zaroori line.", formal: "I'm afraid the pool is closed for maintenance today.", near: ["Unfortunately…"], usage: "formal" },
      { en: "What I can do is…", pa: "Main eh kar sakdi haan…", when: "'No' di jagah. Hamesha ohde baad ik asli hal aauna chahida hai.", formal: "What I can do is hold the table until eight.", careful: "Je ohde baad hal na hove, ta eh line guest nu hor khijaa dindi hai.", usage: "formal" },
      { en: "Let me look into it.", pa: "Main vekhdi haan.", when: "Jadon jawab foran na pata hove — te fir sach vich wapas aao.", formal: "Let me look into it and come back to you in five minutes.", usage: "formal" },
      { en: "Bear with me.", pa: "Thodda sabr rakho.", when: "Rukan layi kehna, tehzeeb naal.", formal: "Bear with me a moment — I'll check with housekeeping.", usage: "british" },
      { en: "I completely understand.", pa: "Main poori tarah samajhdi haan.", when: "Naraaz guest de naal — pehlan maanna, fir hal. Par sirf tadon kaho jadon sach vich samajh aaye.", formal: "I completely understand — that's not what you booked, and I'll sort it out.", careful: "Ehnu rattiya hoya na bolo. Agar awaaz vich sachai na hove, guest nu foran pata lagda hai.", usage: "formal" },
    ],
    outLoud: {
      title: "Naraaz guest, teen vaari",
      steps: [
        "Teen haalat: kamra saaf nahin si; khana ik ghanta late; booking system vichon gayab.",
        "Har ik layi 30 second bolo: sunya → maanya → hal → kadon tak.",
        "Niyam: ik vaari vi 'system', 'policy' ja 'rule' da naam nahin lena.",
        "Fir ohi teenon dobara bolo, par es vaari guest sun nahin reha te hor uchi bol reha hai. Awaaz hor hauli karo, tez nahin.",
      ],
    },
    before: [
      "Tusi shikayat da jawab de sako bina safaai ditte.",
      "Tusi 'no' di jagah 'what I can do is' vart sako.",
    ],
  },

  {
    id: "s5-interview",
    module: "s5",
    stage: 5,
    title: "Interview di English",
    minutes: 30,
    after: "Tusi interview de aam sawaalan da jawab de sako ge — rattiya hoya nahin, apna.",
    idea: [
      "Interview vich jawab da ik hi dhaancha chalda hai: haalat → tuhada kamm → tusi ki kita → nateeja. Ehnu STAR kehnde ne.",
      "Nateeja sab ton zaroori hai, te ohi sab ton vaddh chhadya jaanda hai. Number dyo je hove: 'the guest stayed, and booked again in March'.",
      "'Tell me about yourself' zindagi di kahani nahin mangda. Oh poochhde ne: hun tusi ki ho, pehlan ki kita, te ethe kyun aaye ho. 60-90 second.",
      "Kamzori wala sawaal: asli kamzori dasso te naal eh dasso ki ohde layi tusi ki kar rahe ho. Jhooti kamzori ('I work too hard') foran fadi jandi hai.",
      "Aakhir vich tuhade kol sawaal hone chahide ne. 'No questions' da matlab oh eh laende ne ki tuhanu dilchaspi nahin.",
    ],
    pairs: [
      { book: "Myself Sukhman, I did my schooling from…", real: "I'm Sukhman. Right now I'm focused on hospitality — guest-facing work — and before that…", why: "Interview hun ton shuru karo, bachpan ton nahin. Purani gall baad vich, chhoti kar ke." },
      { book: "My weakness is I am a perfectionist.", real: "I used to take on too much myself instead of asking. I've started handing things over earlier, and it's made a difference.", why: "Pehla wala rattiya hoya jawab hai te har interviewer ne sau vaari suniya hai." },
      { book: "I want this job because I need a job.", real: "I want this job because it's guest-facing, and that's the part of the work I'm actually good at.", why: "Lodd tuhadi hai, faida ohna da. Jawab ohna de paase ton socho." },
      { book: "Sir, I have no questions.", real: "Yes — what does a good first six months look like in this role?", why: "Eh sawaal dassda hai ki tusi kamm bare soch rahe ho, naukri bare nahin." },
    ],
    expressions: [
      { en: "In my last role…", pa: "Pichhle kamm vich…", when: "Misaal shuru karan da saaf tareeka.", formal: "In my last role, I handled check-ins on the morning shift.", usage: "formal" },
      { en: "What I took away from that…", pa: "Ohton mainu eh sikhan nu milya…", when: "Kahani de baad sikh dassan layi — ehi interviewer dhoondh reha hunda hai.", formal: "What I took away from that is to confirm in writing, every time.", usage: "formal" },
      { en: "I'd be keen to…", pa: "Mainu eh karan da shauk hoyega…", when: "Dilchaspi dassan da professional tareeka, 'I want' naalon narm.", formal: "I'd be keen to move into the sales side eventually.", usage: "british" },
      { en: "That's a good question.", pa: "Changga sawaal hai.", when: "Jadon sochan da ik second chahida hove — par sirf ik vaari poore interview vich.", careful: "Har sawaal te eh kehna aadat lagdi hai te bura asar paunda hai.", usage: "formal" },
    ],
    outLoud: {
      title: "Panj sawaal, bina tayyari",
      steps: [
        "Eh panj uchi awaaz vich jawab dyo, har ik 60 second, bina likhe: Tell me about yourself. Why this role? A time something went wrong. A weakness. Where do you see yourself in three years?",
        "Record karo te suno.",
        "Har jawab vich do cheezan dekho: ki nateeja dassiya si, te kinni vaari 'basically', 'actually', 'like' aaya.",
        "Sirf ik jawab chuno te ohnu dobara, behtar bolo. Panjon nu ik din vich theek karan di koshish na karo.",
      ],
    },
    before: [
      "Tusi 'tell me about yourself' da 90-second jawab bina likhe de sako.",
      "Har misaal vich nateeja hove.",
      "Tuhade kol poochhan layi do sawaal hon.",
    ],
  },
];
