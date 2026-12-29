// Module 7: the daily two hours, exactly as she split it (30/30/20/20/20).
//
// Her own rule: "Do not make every day repetitive." So each block has several jobs and the
// week rotates through them; the page shows which one today's is, worked out from the date
// rather than from anything tracked.

import type { Lesson } from "./types";

export interface Block {
  id: string;
  minutes: number;
  title: string;
  /** Why this block exists — one line, so skipping it is an informed choice. */
  why: string;
  /** Seven variations, one per weekday, so no two days are the same. */
  jobs: string[];
  /** Does it need something the app cannot give her? Said plainly. */
  needs?: string;
}

export const BLOCKS: Block[] = [
  {
    id: "listen",
    minutes: 30,
    title: "Sunna",
    why: "Kann pehlan tayyar hunda hai, zubaan baad vich. Samajh aaye bina bolan di mashq khokhli rehndi hai.",
    needs: "Es layi bahar da audio chahida hai — app kol awaaz nahin hai. Resources wali list vekho.",
    jobs: [
      "Ik 6-minute di clip: pehlan bina transcript, fir transcript naal.",
      "Ik podcast da 10-minute hissa — sirf matlab fadna, lafz nahin.",
      "Koi interview: bande di lai te ruknaa suno, lafz nahin.",
      "Ik film da 10-minute hissa, bina subtitle. Fir ohi subtitle naal.",
      "Hauli English (VOA wali) — 15 minute, te har gall nu apne shabdan vich dohrao.",
      "Do alag lahje (British te American) — ohi khabar, dove jagah.",
      "Kuch vi jo tuhanu changga lagge. Ik din marzi da zaroori hai.",
    ],
  },
  {
    id: "speak",
    minutes: 30,
    title: "Bolna te roleplay",
    why: "Sirf sunan naal bolna nahin aaunda — research vich vi ehi baat hai ki samajh aaun naal bolan di taqat apne aap nahin bandi. Bolna alag mashq hai.",
    needs: "App sun nahin sakdi. Eh hissa uchi awaaz vich akeleyan karo, ja kise bande naal.",
    jobs: [
      "Ik script chuno te dove paase bolo — pehlan them, fir you.",
      "Ohi script dobara, par twist wala hissa (shikayat / naraaz banda).",
      "Ik asli haalat socho jo es hafte aa sakdi hai, te ohnu 5 vaari bolo.",
      "Guest / customer wala script, bina dekhe.",
      "Interview de 3 sawaal, 60-60 second, bina tayyari.",
      "Phone wali gall — sirf awaaz, chehra nahin. Eh sab ton mushkil hai.",
      "Apni marzi da koi ik script, par es vaari hauli te thehr ke.",
    ],
  },
  {
    id: "shadow",
    minutes: 20,
    title: "Shadowing",
    why: "Lai te rawaani layi sab ton sidhi mashq — te ohi hissa hai jithe research sab ton pakki hai.",
    needs: "Ik clip te ohda transcript chahida hai.",
    jobs: [
      "Ohi 1-minute di clip, transcript naal.",
      "Ohi clip, bina transcript.",
      "Ohi clip, par thodda tez.",
      "Nayi clip — par sirf hafte vich ik vaari badalni hai.",
      "Sirf ik paragraph, 10 vaari.",
      "Clip de naal naal bolo te record karo; dove suno.",
      "Koi gaana nahin — gall-baat. Gaane di lai alag hundi hai.",
    ],
  },
  {
    id: "think",
    minutes: 20,
    title: "English vich sochna te kahani",
    why: "Atkan da asli kaaran tarjuma hai. Eh hissa tarjume di aadat toddan layi hai.",
    jobs: [
      "10 minute: jo kuch kar rahe ho, ohnu man vich English vich kaho (chaah bana rahi haan…).",
      "Aj di koi ik gall, 2 minute di kahani bana ke uchi awaaz vich.",
      "Ohi kahani 1 minute vich.",
      "Kise cheez da English vich varnan karo bina ohda naam liyan.",
      "Kal di plan English vich banao — likho nahin, bolo.",
      "Koi tasveer vekho te 2 minute ohde bare bolo.",
      "Apne aap naal bahas: ik gall de haq vich 1 minute, khilaaf 1 minute.",
    ],
  },
  {
    id: "words",
    minutes: 20,
    title: "Lafz — par haalat de naal",
    why: "List yaad karan naal lafz kamm nahin aaunde. Haalat naal yaad kite lafz hi mooh ton nikalde ne.",
    jobs: [
      "Aj de script de 5 expressions lo te har ik nu do-do vaari apni gall vich varto.",
      "Pichhle hafte wale 5 dobara — par navi haalat vich.",
      "Apni mistake wali list vichon 3 chuno te ohna nu theek bol ke dohrao.",
      "Ik lafz de 3 natural roop (casual, formal, bahut formal).",
      "5 phrasal verb ik hi haalat vich (pick up, drop off, check in, sort out, follow up).",
      "Aj suniya hoya koi ik naya lafz — ohnu 5 alag sentence vich.",
      "Kuch naya nahin. Sirf purane dohrao. Dohrauna hi asli kamm hai.",
    ],
  },
];

/** Which variation today is. Date-driven, so it rotates without tracking anything. */
export const jobFor = (b: Block, day: string) => {
  const d = new Date(day + "T00:00:00");
  return b.jobs[(Math.floor(d.getTime() / 86400000) % b.jobs.length + b.jobs.length) % b.jobs.length]!;
};

export const ROUTINE: Lesson[] = [
  {
    id: "routine-how",
    module: "routine",
    title: "Do ghante kiven vartne ne",
    minutes: 10,
    after: "Tuhanu pata hoyega ki roz ki karna hai, te kyun karna hai.",
    idea: [
      "Do ghante panj hisseyan vich: 30 sunna, 30 bolna/roleplay, 20 shadowing, 20 English vich sochna, 20 lafz.",
      "Tarteeb ehi rakho. Sunan ton shuru karna zaroori hai — kann garam hoke zubaan sauki ho jandi hai.",
      "Har din de hisse de andar kamm badalda rehnda hai, taaki roz ohi na lagge. Hethan 'Aj' wala card ohi dassda hai.",
      "Je poore do ghante na hon: 30 sunna te 30 bolna rakho, baaki chhadd dyo. Ehi do asli ne.",
      "Ik gall saaf: bolan wala hissa app nahin sun sakdi. Oh tuhanu uchi awaaz vich aap karna painda hai — ja kise bande naal. App ohde vich jhooth nahin bolegi.",
    ],
    before: ["Tusi bina socheyan dass sako ki aj kehda hissa ki hai."],
  },
];
