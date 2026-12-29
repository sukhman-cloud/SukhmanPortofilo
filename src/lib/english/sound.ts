// Module 6: pronunciation.
//
// Her line stands: "I do not want to fake an American or British accent. I want clear,
// understandable, internationally accepted English pronunciation." So nothing here treats
// Indian English as wrong. The subject is being understood, not sounding like someone else.
//
// What the research actually supports, stated as it is:
//   - Rhythm matters most. Indian English is usually described as syllable-timed while
//     British English is stress-timed, and listeners genuinely use rhythm to place an
//     accent. Where a word's stress moves AND its vowel changes with it, intelligibility
//     drops the most.
//   - Shadowing helps the rhythm side (fluency, prosody). On individual sounds the evidence
//     is inconclusive — a 2024 Oxford review says so plainly, and so does this page.
//   - Speech rate and pauses weigh heavily on how understandable a listener judges someone
//     to be. Slowing down is a real tool, not a cop-out.
//
// Everything here can be done alone. Nothing claims the app can hear her — it cannot.

import type { Lesson } from "./types";

const SRC = {
  rhythm: { label: "Wiltshire, Indian English Prosody (Cambridge Elements, 2020)", url: "https://www.cambridge.org/core/books/communicating-with-asia/indian-english-prosody/0182AA9B0CE88C41E02F3E06B7F8A1FF" },
  shadow: { label: "Systematic review of shadowing and L2 pronunciation (Oxford, 2024)", url: "https://ora.ox.ac.uk/objects/uuid:3104cae1-3a6b-400a-b173-de44384238d2" },
  intel: { label: "Research on intelligibility of Indian English for international listeners (Nottingham, 2015)", url: "https://eprints.nottingham.ac.uk/31046" },
};

export const SOUND: Lesson[] = [
  {
    id: "sound-rhythm",
    module: "sound",
    title: "Lai — sab ton vaddi cheez",
    minutes: 25,
    after: "Tuhadi English hor saaf sunai degi, bina accent badle.",
    idea: [
      "English de har lafz vich ik hissa uchha bolya jaanda hai te baaki daba ke. Isey nu stress kehnde ne.",
      "Punjabi te Hindi vich har hissa lagbhag barabar waqt laenda hai. English vich nahin — othe uchhe hisse lambe hunde ne te baaki chhote.",
      "Research vich Indian English nu aksar 'syllable-timed' kiha jaanda hai te British English nu 'stress-timed' — matlab ehi farak. Te suniya vi jaanda hai: jin di lai barabar hundi hai, sunan wale ohnu foran pehchaan laende ne.",
      "Isey layi sab ton vaddi madad ehi hai: har lafz barabar na bolo. Ik hissa uchha, baaki hauli.",
      "Dabbe hoye hisse vich awaaz badal ke 'uh' vangu ho jandi hai (ohnu schwa kehnde ne): BA-nan-a vich pehla te teeja 'uh' vangu. Bharat vich eh poore bole jaande ne, te ohi sab ton vaddi pehchaan hai.",
    ],
    pairs: [
      { book: "COM-FOR-TA-BLE (char hisse, barabar)", real: "COMF-tuh-bul (teen hisse)", why: "Angrezi vich vichkaar wala hissa akser gayab ho jaanda hai. 'Vegetable' vi VEJ-tuh-bul hai, ve-ge-ta-ble nahin." },
      { book: "de-VE-lop-ment (har hissa barabar)", real: "de-VEL-up-munt", why: "Stress dooje hisse te hai; baaki teenon dabb jaande ne." },
      { book: "I WILL CALL YOU TOMORROW (sab barabar)", real: "I'll CALL you to-MOR-row", why: "Poore sentence vich vi sirf kuch lafz uchhe hunde ne — kamm wale lafz (call, tomorrow). 'I will' judd ke 'I'll' ban jaanda hai." },
    ],
    outLoud: {
      title: "Tapping — 15 minute, kise di lodd nahin",
      steps: [
        "Koi vi English line chuno. Ohnu bolo te naal naal mez te sirf uchhe hisse te ungli maaro.",
        "Je har hisse te ungli lag rahi hai, ta lai barabar hai — ohi badalna hai.",
        "Ik line 10 vaari bolo, har vaari uchha hissa hor uchha te baaki hor hauli.",
        "Fir ohi line record karo te suno. Farak kann naal pata lagda hai, soch naal nahin.",
      ],
    },
    before: ["Tusi kise vi nave lafz vich dass sako ki uchha hissa kehda hai.", "Tuhade sentence vich sare lafz barabar na hon."],
    sources: [SRC.rhythm, SRC.intel],
  },

  {
    id: "sound-shadow",
    module: "sound",
    title: "Shadowing — naal naal bolna",
    minutes: 25,
    after: "Tuhadi raftaar te lai native wangu hon lagegi, bina accent di nakal kite.",
    idea: [
      "Shadowing da matlab: audio chalao te ohde naal naal, 1-2 second pichhe, ohi bolo. Rukna nahin.",
      "Eh kamm kyun karda hai: tusi awaaz di nakal nahin kar rahe, lai di kar rahe ho — kithe ruke, kithe uchha kita, kithe tez gaye.",
      "Research saaf hai te app vi saaf hai: shadowing lai te rawaani (fluency, prosody) layi sab ton vadhiya hai. Ik ik awaaz (jive 'v' te 'w') theek karan bare saboot pakka nahin — 2024 de Oxford de review ne ehnu 'inconclusive' kiha.",
      "So shadowing lai layi karo, awaaz layi nahin. Awaaz wale kamm layi alag mashq chahidi hai.",
    ],
    outLoud: {
      title: "20 minute shadowing",
      steps: [
        "1 ton 2 minute di clip chuno, jis vich ik hi banda bol reha hove (news nahin — gall-baat).",
        "Pehlan transcript naal suno, 2 vaari.",
        "Fir transcript parhde hoye naal naal bolo — hauli raftaar wali clip ton shuru karo.",
        "Fir transcript band kar ke naal naal bolo. Atko ta ruko nahin, agli line fad lo.",
        "Ohi clip ik hafta rakho. Nayi clip roz badalna sab ton aam galti hai.",
      ],
    },
    before: ["Tusi 1 minute di clip naal bina ruke bol sako.", "Tuhanu transcript di lodd na pave."],
    sources: [SRC.shadow],
  },

  {
    id: "sound-clear",
    module: "sound",
    title: "Saaf sunai dena",
    minutes: 20,
    after: "Jadon koi 'sorry?' kahega, tuhanu pata hoyega ki ki badalna hai.",
    idea: [
      "Samajh na aaun de teen sab ton vadde kaaran: raftaar, ruknaa na, te uchhe hisse di jagah.",
      "Jin cheezan te sunan wale sab ton vaddh atakde ne: lambi te chhoti 'ee' da farak (ship/sheep, bit/beat), 'v' te 'w' (vet/wet), te 'th' di awaaz.",
      "Par sab ton saukha hal hai: hauli bolo te vichkaar ruko. Research vich sunan wale sab ton vaddh raftaar te chuppiyan de hisaab naal faisla karde ne ki samajh aaya ja nahin.",
      "Zor naal bolna madad nahin karda — uchi awaaz saaf nahin bandi. Hauli te thehri hoyi bandi hai.",
      "Te eh yaad rakho: dunia da aadha hissa English doosri zubaan de taur te bolda hai. Target 'accent' nahin, 'samajh aa gayi' hai.",
    ],
    pairs: [
      { book: "(tez, bina ruke) Goodmorningmadamhowmayihelpyou", real: "Good morning. / How may I help you?", why: "Vichkaar ik chhoti chuppi — ehi sab ton vadda farak paundi hai, awaaz nahin." },
      { book: "I will REPEAT it AGAIN louder", real: "Let me say that another way.", why: "Dobara ohi lafz uchi awaaz vich kehna kamm nahin karda. Lafz badlo, awaaz nahin." },
    ],
    outLoud: {
      title: "Hauli bolan di mashq",
      steps: [
        "Koi 5 line di English parho, apni aam raftaar te. Record karo te waqt nota karo.",
        "Hun ohi 5 line 1.5 gunna vaddh waqt lagaa ke bolo — jaan ke hauli.",
        "Dove suno. Dooji wali shayad ghatt 'theek' lagge par vaddh saaf hovegi. Ehi asli raftaar hai.",
        "Teen jodde bolo: ship/sheep, vet/wet, three/tree. Je farak na sunai deve ta ghabrao nahin — pehlan raftaar theek karo, awaaz baad vich.",
      ],
    },
    before: ["Tuhanu dobara puchhiya na jaave ki tusi ki kiha.", "Tusi jaan ke hauli bol sako jadon lodd hove."],
    sources: [SRC.intel],
  },
];
