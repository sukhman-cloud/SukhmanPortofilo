// Module 8: measuring herself.
//
// She asked for a score out of 100 across ten criteria, with an explanation and no fake
// praise. The app can give her the ruler and the bands; it cannot give her the score, because
// scoring would mean hearing her, and this app has no AI and no microphone use. So:
//
//   - she scores herself, 1-10 per criterion, against written bands
//   - the page calls it a self-assessment every time it shows a number
//   - the number's only real job is comparison with her own past scores, months apart
//
// Saying "you are 62/100" off a tap-form would be a fake score, which her brief asked for
// twice over — once for honesty, once under "avoid fake scores".

import type { Criterion, Lesson } from "./types";

/** Her ten criteria, in her order, each with what 1-3, 4-7 and 8-10 actually look like. */
export const CRITERIA: Criterion[] = [
  {
    id: "fluency",
    title: "Rawaani",
    bands: [
      "Har sentence ton pehlan sochna painda hai; lambi chuppi aa jandi hai.",
      "Chhoti gall chaldi hai, par lambi gall vich atakna shuru ho jaanda hai.",
      "2-3 minute lagatar bol sakdi haan; atkan te vi gall rukdi nahin.",
    ],
  },
  {
    id: "confidence",
    title: "Himmat",
    bands: [
      "Bolan ton pehlan dil dhadakda hai; akser chup rehndi haan.",
      "Jaane-pehchaane logan naal theek, ajnabiyan naal nahin.",
      "Ajnabi ja senior naal vi bina soche gall shuru kar lendi haan.",
    ],
  },
  {
    id: "pron",
    title: "Bolan di safai",
    bands: [
      "Logan nu akser dobara puchhna painda hai.",
      "Kadi kadi dobara puchhde ne, khaas kar phone te.",
      "Phone te vi pehli vaari samajh aa jandi hai.",
    ],
  },
  {
    id: "listening",
    title: "Sunke samajhna",
    bands: [
      "Tez English bilkul nahin samajh aandi.",
      "Hauli English samajh aandi hai; tez vich matlab fadd laendi haan.",
      "Film te podcast bina subtitle samajh aande ne, alag lahje vi.",
    ],
  },
  {
    id: "vocab",
    title: "Lafz",
    bands: [
      "Ohi kuch lafz baar baar varatde haan.",
      "Aam gall layi kaafi lafz ne; khaas gall layi labhne painde ne.",
      "Haalat mutabik lafz badal lendi haan — casual te formal, dove.",
    ],
  },
  {
    id: "sentence",
    title: "Sentence banana",
    bands: [
      "Punjabi vich soch ke tarjuma kardi haan, te tarteeb ulat jandi hai.",
      "Sidhe sentence theek, lambe vich ulajh jandi haan.",
      "Lambe sentence vi sahi tarteeb vich nikalde ne, bina soche.",
    ],
  },
  {
    id: "natural",
    title: "Natural lagna",
    bands: [
      "Rattiya hoya ja kitaabi lagda hai.",
      "Kuch jagah natural, kuch jagah kitaabi.",
      "Gall vich aam bol-chaal de lafz apne aap aande ne.",
    ],
  },
  {
    id: "speed",
    title: "Jawab di raftaar",
    bands: [
      "Jawab sochan vich kai second lagde ne.",
      "Jaane-pehchaane sawaal da foran, naye da nahin.",
      "Anjaan sawaal da vi bina ruke jawab de dendi haan.",
    ],
  },
  {
    id: "prof",
    title: "Professional gall",
    bands: [
      "Kamm wali English nahin aandi.",
      "Likhan vich theek, bolan vich nahin.",
      "Meeting, client te guest — teenon jagah theek gall kar lendi haan.",
    ],
  },
  {
    id: "keep",
    title: "Gall nu chalana",
    bands: [
      "Jawab de ke chup ho jandi haan.",
      "Kadi kadi sawaal mod lendi haan.",
      "Har jawab naal kuch vadha ke sawaal wapas mod dendi haan.",
    ],
  },
];

export const ASSESS: Lesson[] = [
  {
    id: "assess-how",
    module: "check",
    title: "Apne aap nu kiven mapna",
    minutes: 15,
    after: "Tuhanu pata hoyega ki tusi kithe khade ho — te eh number kinna sach hai.",
    idea: [
      "Das cheezan ne. Har ik te apne aap nu 1 ton 10 dyo, hethan likhe bandan nu padh ke. Jodd 100 ton bandi hai.",
      "Par ik gall saaf: eh imtihaan nahin, self-assessment hai. App tuhanu sun nahin sakdi, isey layi oh tuhanu number nahin de sakdi — te jhoothi ginti dena ohde naalon buri gall hai.",
      "Es number da ik hi asli kamm hai: do-teen maheene baad dobara karo te purane naal milao. Ik vaari da number kuch nahin kehnda.",
      "Imandaari naal dyo. Apne aap nu vaddh number dena sirf tuhanu hi nuksan karega — galat jagah te mehnat chali jaayegi.",
      "Asli jaanch ik hi hai: kise asli bande naal gall karo, te vekho ki oh kinni vaari dobara puchhda hai. App oh nahin kar sakdi; eh keh ke agge langhna ghalat hoyega.",
    ],
    before: ["Tusi imandaari naal das number de sako.", "Tuhanu pata hove ki eh number kis kamm da hai te kis kamm da nahin."],
  },
];
