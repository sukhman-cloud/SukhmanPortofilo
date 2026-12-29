// The situation packs: both sides of every conversation are written.
//
// This matters. A one-sided script teaches lines; a two-sided one lets her read the other
// part aloud too and hear where her own turn has to go. Each script carries the five
// expressions that do the real work in it, what sounds rude there and why, and a twist — the
// complaint, the misunderstanding, the demanding guest — because the easy version is never
// the one that happens.

import type { Pack, Script } from "./types";

export const PACKS: Pack[] = [
  { id: "daily", title: "Roz di zindagi", sub: "Pehli mulaqat, dukaan, restaurant, phone", icon: "home" },
  { id: "travel", title: "Safar te bahar da mulk", sub: "Airport, immigration, hotel check-in, madad mangna", icon: "compass" },
  { id: "hosp", title: "Hotel te airline", sub: "Guest, shikayat, front desk, cabin crew", icon: "bag" },
  { id: "work", title: "Client te office call", sub: "Update dena, deri dassna, meeting", icon: "briefcase" },
  { id: "call", title: "Call centre", sub: "Customer da swaagat, naraazgi, hold, band karna", icon: "phone" },
];

export const SCRIPTS: Script[] = [
  // ------------------------------------------------------------------ daily
  {
    id: "daily-meet",
    packId: "daily",
    title: "Pehli vaari kise nu milna",
    setting: "Kise de ghar ja kamm te — koi ajnabi naal khada hai te gall shuru karni hai.",
    lines: [
      { who: "them", en: "Hi — I don't think we've met. I'm Daniel." },
      { who: "you", en: "Hi Daniel, I'm Sukhman. Nice to meet you.", note: "Naam dohrauna — ohnu yaad rakhan da sab ton saukha tareeka." },
      { who: "them", en: "You too. So how do you know Rhea?" },
      { who: "you", en: "We used to work together, actually — back when she was at the hotel. How about you?", note: "Jawab + ik vaddhu gall + sawaal wapas." },
      { who: "them", en: "Oh nice. We're neighbours, believe it or not." },
      { who: "you", en: "Really? How long have you been in the area?" },
      { who: "them", en: "About three years now. Took a while to get used to it." },
      { who: "you", en: "I can imagine. What was the hardest part?", note: "'I can imagine' hamdardi dassda hai bina jhooth bole." },
    ],
    keys: [
      { en: "I don't think we've met.", pa: "Mainu lagda apaan mile nahin.", when: "Ajnabi naal gall shuru karan da sab ton narm tareeka.", casual: "Hi — I don't think we've met?", usage: "standard" },
      { en: "How do you know…?", pa: "Tusi … nu kiven jaande ho?", when: "Party ja function vich — sab ton aam pehla sawaal.", usage: "casual" },
      { en: "believe it or not", pa: "yakeen karo ja na karo", when: "Koi anokhi gall dassan ton pehlan — gall nu dilchasp banaunda hai.", casual: "We're neighbours, believe it or not.", usage: "casual" },
      { en: "I can imagine.", pa: "Main samajh sakdi haan.", when: "Jadon koi mushkil gall dasse te tuhada ohda tajurba na hove.", near: ["That sounds tough."], careful: "'I know' na kaho je tuhanu sach vich nahin pata — oh jhooth lagda hai.", usage: "standard" },
    ],
    avoid: [
      { wrong: "What is your good name?", better: "Sorry, what was your name?", why: "'Good name' angrezi vich nahin bolya jaanda — oh 'shubh naam' da tarjuma hai." },
      { wrong: "Where you are from?", better: "Where are you from?", why: "Sawaal vich 'are' naam ton pehlan aaunda hai. Eh sab ton aam tarteeb di galti hai." },
      { wrong: "I am fine and you?", better: "I'm good, thanks — how about you?", why: "'Fine' rukha lagda hai; 'good' ja 'not bad' vaddh aam hai." },
    ],
    twist: {
      setup: "Oh naam bhul gaye ne te tuhada naam dobara puchh rahe ne — ghabrauna nahin, eh aam hai.",
      lines: [
        { who: "them", en: "Sorry — I've completely blanked on your name." },
        { who: "you", en: "No worries at all — Sukhman. It's a tricky one the first time.", note: "Ohnu sauka bana dyo. Eh sab ton vadhiya jawab hai." },
        { who: "them", en: "Sukhman. Got it. Sorry again!" },
        { who: "you", en: "Honestly, happens to me all the time." },
      ],
    },
  },

  // ----------------------------------------------------------------- travel
  {
    id: "travel-immigration",
    packId: "travel",
    title: "Immigration te airport",
    setting: "Bahar de mulk vich utar ke immigration counter te. Jawab chhote te sidhe hon — othe gall-baat nahin hundi.",
    lines: [
      { who: "them", en: "Good evening. Passport, please. What's the purpose of your visit?" },
      { who: "you", en: "Tourism. I'm here for ten days.", note: "Chhota te sidha. Ethe lambi gall shak paida kardi hai." },
      { who: "them", en: "Where will you be staying?" },
      { who: "you", en: "At the Premier Inn in Southall — I have the booking here if you'd like to see it." },
      { who: "them", en: "That's fine. Travelling alone?" },
      { who: "you", en: "Yes, on my own." },
      { who: "them", en: "And when do you fly back?" },
      { who: "you", en: "On the 22nd. I've got the return ticket on my phone.", note: "Kaagaz tayyar rakhna — poochhan ton pehlan dassna madad karda hai." },
      { who: "them", en: "Enjoy your stay." },
      { who: "you", en: "Thank you very much." },
    ],
    keys: [
      { en: "the purpose of your visit", pa: "tuhade aun da maqsad", when: "Eh ohna da sawaal hai. Jawab ik lafz da: 'Tourism', 'Business', 'Visiting family'.", usage: "formal" },
      { en: "I'm here for…", pa: "Main … layi aayi haan / … dinan layi", when: "Apna maqsad te waqt dassan layi.", formal: "I'm here for ten days, visiting family.", usage: "standard" },
      { en: "I have it here, if you'd like to see it.", pa: "Mere kol hai, je vekhna chaho.", when: "Kaagaz offer karan layi — madadgaar lagda hai, dabaa nahin paunda.", usage: "formal" },
      { en: "on my own", pa: "akeli", when: "'Alone' naalon vaddh natural te ghatt udaas lagda hai.", casual: "I'm travelling on my own.", usage: "standard" },
    ],
    avoid: [
      { wrong: "Actually sir, basically I am coming for my cousin's marriage function and also…", better: "I'm visiting family — a wedding.", why: "Immigration te lambi gall shak paida kardi hai. Sidha jawab, bas." },
      { wrong: "Marriage", better: "Wedding", why: "'Marriage' rishta hai; 'wedding' function hai. Eh bahut aam galti hai." },
      { wrong: "I will stay in my cousin's home only.", better: "I'll be staying with my cousin.", why: "Aakhir vich 'only' lagana sirf Indian English vich hai — bahar matlab badal jaanda hai." },
    ],
    twist: {
      setup: "Oh tuhadi gall te shak kar rahe ne te hor sawaal puchh rahe ne. Awaaz thehri rakho.",
      lines: [
        { who: "them", en: "You say ten days, but your ticket shows three weeks." },
        { who: "you", en: "Let me check — you're right, the return is on the 22nd, so that's three weeks. I'm sorry, I got that wrong.", note: "Galti foran maan lo. Bahas karna sab ton bura hai." },
        { who: "them", en: "And who's paying for the trip?" },
        { who: "you", en: "I am. I've got my bank statement here if that helps." },
      ],
    },
  },

  // ------------------------------------------------------------------- hosp
  {
    id: "hosp-complaint",
    packId: "hosp",
    title: "Guest di shikayat",
    setting: "Front desk. Guest naaraz hai — kamra tayyar nahin si te ohnu intezaar karna piya.",
    lines: [
      { who: "them", en: "I've been waiting an hour. This is completely unacceptable." },
      { who: "you", en: "You're absolutely right, and I'm sorry — an hour is far too long.", note: "Pehlan maanna. Safaai baad vich, te uh vi tadon jadon poochhan." },
      { who: "them", en: "I have a meeting at two. I needed to change." },
      { who: "you", en: "Understood. Here's what I can do — your room is ready now, and I'll have your bags taken up straight away so you can get changed.", note: "'What I can do is' — naa di jagah hal." },
      { who: "them", en: "Fine. But I'm not paying full rate for this." },
      { who: "you", en: "That's fair. I'll take the first night's breakfast off the bill, and I'll flag this with my manager so it's looked at properly." },
      { who: "them", en: "Alright. Thank you." },
      { who: "you", en: "Thank you for your patience — and again, I'm sorry about the start to your stay." },
    ],
    keys: [
      { en: "You're absolutely right.", pa: "Tuhadi gall bilkul theek hai.", when: "Jadon guest sach vich sahi hove — te aksar oh hunda hai. Eh gusse nu foran thanda karda hai.", formal: "You're absolutely right, and I'm sorry.", careful: "Jhooth na bolo. Je oh galat hai ta 'I understand why it looks that way' varto.", usage: "formal" },
      { en: "Here's what I can do.", pa: "Main eh kar sakdi haan.", when: "Shikayat da hal dassan ton pehlan. Ehde baad asli kamm auna chahida hai.", usage: "formal" },
      { en: "straight away", pa: "foran", when: "'Immediately' naalon vaddh garam te insaani lagda hai.", formal: "I'll have it sent up straight away.", usage: "british" },
      { en: "I'll flag this with my manager.", pa: "Main eh apne manager tak pahunchawangi.", when: "Jadon gall tuhade hath vich na hove — par vaada poora karna painda hai.", usage: "formal" },
      { en: "Thank you for your patience.", pa: "Sabr layi shukriya.", when: "Gall mukaun waqt. Eh maafi nu dohrauna naalon behtar hai.", usage: "formal" },
    ],
    avoid: [
      { wrong: "Sorry sir, the system was down since morning.", better: "I'm sorry — that shouldn't have happened. Let me sort it out.", why: "Guest nu system naal koi matlab nahin. Safaai gussa vadhaundi hai." },
      { wrong: "It is not my fault.", better: "I'm sorry this happened — I'll take care of it from here.", why: "Hospitality vich galti kise di vi hove, guest de saamne 'we' hunda hai, 'I didn't' nahin." },
      { wrong: "Please cooperate.", better: "Bear with me for two minutes while I fix this.", why: "'Cooperate' hukam lagda hai, te bahar guest nu ajeeb lagda hai." },
      { wrong: "Sorry for the inconvenience caused.", better: "I'm really sorry about this.", why: "Pehli line email di purani angrezi hai — bol ke rattiya hoya lagda hai." },
    ],
    twist: {
      setup: "Guest hor uchi bol reha hai te lobby vich hor log ne. Tuhadi awaaz hor hauli honi chahidi hai, tez nahin.",
      lines: [
        { who: "them", en: "Don't give me that. I want the manager. Now." },
        { who: "you", en: "Of course — I'll get her. Would you like to wait in the lounge? It's quieter, and I'll bring you a coffee while she comes down.", note: "Jagah badalna gussa ghataunda hai, te eh inkaar vi nahin." },
        { who: "them", en: "…Fine." },
        { who: "you", en: "Thank you. She'll be with you in five minutes — I'll stay with this until it's sorted." },
      ],
    },
  },

  // ------------------------------------------------------------------- work
  {
    id: "work-delay",
    packId: "work",
    title: "Client nu deri dassni",
    setting: "Video call te international client. Kamm do din late hai te ohnu dassna hai.",
    lines: [
      { who: "them", en: "So — where are we on the report?" },
      { who: "you", en: "Quick update on that: it'll be with you Thursday morning instead of today.", note: "Pehlan nayi tareekh, fir kaaran. Ulta nahin." },
      { who: "them", en: "Thursday? That's two days late." },
      { who: "you", en: "It is, and I know that's not what we agreed. The data came in on Tuesday instead of Friday, so we lost three days at the start." },
      { who: "them", en: "And what happens to the review meeting?" },
      { who: "you", en: "I've moved it to Thursday at eleven — I'll send the invite after this call. If you need the headline numbers before then, I can get you those tomorrow." },
      { who: "them", en: "Do that. Send me the numbers tomorrow." },
      { who: "you", en: "Will do. Thanks for being flexible on this — I'm sorry it slipped." },
    ],
    keys: [
      { en: "Quick update on that:", pa: "Ohde bare chhoti jehi gall:", when: "Buri khabar shuru karan da saaf, professional tareeka.", usage: "formal" },
      { en: "That's not what we agreed.", pa: "Eh oh nahin jo tai hoya si.", when: "Apni galti maanan layi — eh tuhanu bharosemand banaunda hai.", careful: "Ehnu sirf tadon kaho jadon sach vich tai hoya si. Har gall te maan laina vi theek nahin.", usage: "formal" },
      { en: "Will do.", pa: "Theek hai, kar dinni haan.", when: "Chhota, pakka jawab. 'Okay sir' naalon kai gunna professional.", casual: "Will do.", usage: "standard" },
      { en: "it slipped", pa: "eh reh gya / nikal gya", when: "Deri nu maanan da natural tareeka — 'it got delayed' naalon vaddh imaandar lagda hai.", formal: "I'm sorry it slipped.", usage: "casual" },
    ],
    avoid: [
      { wrong: "Sorry sir, actually there was some issue from our side so it is pending.", better: "It'll be with you Thursday. The data came in late, so we lost three days.", why: "'Some issue' te 'pending' kuch nahin kehnde. Tareekh te kaaran dyo." },
      { wrong: "I will try my best to complete it soon.", better: "I'll have it to you by Thursday morning.", why: "'Try my best' da matlab bahar 'shayad nahin hoyega' nikalda hai." },
      { wrong: "Kindly do the needful.", better: "Could you confirm the dates when you get a chance?", why: "'Do the needful' sirf South Asia vich chalda hai." },
      { wrong: "Revert back to me.", better: "Let me know. / Get back to me.", why: "'Revert' da matlab wapas purani haalat vich jaana hai, jawab dena nahin." },
    ],
    twist: {
      setup: "Client naaraz hai te poochh reha hai ki pehlan kyun nahin dassiya. Ehda jawab sab ton zaroori hai.",
      lines: [
        { who: "them", en: "Why am I only hearing about this now?" },
        { who: "you", en: "That's a fair question. I should have told you on Tuesday when the data was late — I waited to see if we could catch up, and that was the wrong call.", note: "Galti maano, te ohnu naam dyo. Eh kamzori nahin dikhauda, bharosa banaunda hai." },
        { who: "them", en: "Yes, it was." },
        { who: "you", en: "From here I'll send you a short update every Friday, whether there's news or not." },
      ],
    },
  },

  // ------------------------------------------------------------------- call
  {
    id: "call-angry",
    packId: "call",
    title: "Naaraz customer da call",
    setting: "Call centre. Do vaari paise kat gaye ne te customer gussa hai. Tuhanu sirf awaaz naal sab sambhalna hai.",
    lines: [
      { who: "them", en: "You've charged me twice. I want my money back today." },
      { who: "you", en: "I'm sorry about that — being charged twice is not okay. Let me pull up your account and check. Can I take your registered number?", note: "Maanna → kamm shuru → ik hi sawaal." },
      { who: "them", en: "It's 98… hold on… 9876543210." },
      { who: "you", en: "Thank you. Bear with me for a moment while that loads." },
      { who: "them", en: "I've already called twice about this." },
      { who: "you", en: "I can see that, and I'm sorry you've had to call again. I've got it here — two charges on the 14th. I'm raising the refund now." },
      { who: "them", en: "How long will it take?" },
      { who: "you", en: "Three to five working days to show in your account. I'll email you the reference number before we hang up, so you've got it in writing.", note: "Likhit vich dena gusse nu sab ton vaddh thanda karda hai." },
      { who: "them", en: "Alright. Thanks." },
      { who: "you", en: "Thank you for your patience. Is there anything else I can help you with?" },
    ],
    keys: [
      { en: "Let me pull up your account.", pa: "Main tuhada account kholdi haan.", when: "Call centre di aam line — dassdi hai ki kamm shuru ho gya.", usage: "formal" },
      { en: "Bear with me for a moment.", pa: "Ik pal sabr karo.", when: "Hold te paun ton pehlan. Chup ho jaana sab ton bura hai.", careful: "Chup na raho. Har 20-30 second baad bolo ki tusi hale vi kamm kar rahe ho.", usage: "british" },
      { en: "I'm sorry you've had to call again.", pa: "Afsos ki tuhanu dobara phone karna piya.", when: "Jadon oh pehlan vi phone kar chuke hon — eh line gussa foran ghataundi hai.", usage: "formal" },
      { en: "so you've got it in writing", pa: "taaki tuhade kol likhit vich hove", when: "Reference ja email dende waqt. Bharosa likhit naal banda hai.", usage: "formal" },
      { en: "Is there anything else I can help you with?", pa: "Hor kuch madad chahidi hai?", when: "Call band karan da standard tareeka. Ehton pehlan hal pakka hona chahida hai.", careful: "Je masla hal nahin hoya ta eh line khijaa dindi hai.", usage: "formal" },
    ],
    avoid: [
      { wrong: "Ma'am, please calm down.", better: "I understand — let me fix this for you.", why: "'Calm down' har banda hor gussa ho jaanda hai. Kadi na kaho." },
      { wrong: "It is company policy.", better: "Here's what I can do within what I'm allowed…", why: "'Policy' da matlab customer layi 'mainu farak nahin painda' hunda hai." },
      { wrong: "Please hold. (fir chuppi)", better: "Bear with me a moment — I'm still checking, thanks for waiting.", why: "Chuppi vich customer nu lagda hai ki call katt gayi ja koi kamm nahin ho reha." },
      { wrong: "I think maybe it will be refunded.", better: "The refund is raised. It'll show in three to five working days.", why: "'I think maybe' bharosa khatam kar dinda hai. Pakki gall pakke taur te kaho." },
    ],
    twist: {
      setup: "Customer gaali kadh reha hai. Tehzeeb rakhni hai, par apni hadd vi dassni hai.",
      lines: [
        { who: "them", en: "This is a joke. You people are useless." },
        { who: "you", en: "I understand you're angry, and I do want to fix this. I'd just ask that we keep it civil — then I can get this sorted faster for you.", note: "Hadd dassna rukhapan nahin. Awaaz hauli te thehri rakho." },
        { who: "them", en: "Just get it done." },
        { who: "you", en: "I'm on it now. Thank you." },
      ],
    },
  },
];

export const scriptsOf = (packId: string) => SCRIPTS.filter((s) => s.packId === packId);
export const scriptById = (id: string) => SCRIPTS.find((s) => s.id === id);
export const packOf = (id: string) => PACKS.find((p) => p.id === id);
