// Free resources — what each one actually trains, and what it does not.
//
// Two honest notes that belong with this list:
//
// 1. The app has no audio of its own. Listening and shadowing need something to listen to,
//    and that something is outside the app. These are shown as plain text, not links: this
//    app opens nothing and sends nothing anywhere, so she types the address herself. That
//    keeps the privacy rule exactly as it is everywhere else in the app.
//
// 2. Her own note said to use an AI voice tool as a conversation partner. That is a sound
//    idea and it is listed — but it sits OUTSIDE the app on purpose. There is no AI inside
//    this app and this page is not a doorway to one.
//
// Links checked 29 Dec 2026. The British Council site refuses automated checks, so its
// address is given as published rather than verified by us.

import type { Resource } from "./types";

export const RESOURCES: Resource[] = [
  {
    name: "BBC Learning English",
    url: "bbc.co.uk/learningenglish",
    trains: ["Sunna", "Shadowing", "Expressions"],
    how:
      "'6 Minute English' naal shuru karo — har hafte ik topic, 6 minute, te naal transcript te worksheet muft. Transcript hona hi ohnu shadowing layi sab ton vadhiya banaunda hai: pehlan bina transcript suno, fir naal.",
    not: "Level intermediate hai. Bilkul shuru vich eh tez lagegi — ohdon VOA wali hauli English behtar hai.",
  },
  {
    name: "VOA Learning English",
    url: "learningenglish.voanews.com",
    trains: ["Sunna (hauli)", "Lafz haalat de naal"],
    how:
      "Ehda khaas faida: khabar jaan ke hauli te sadhe lafzan vich boli jandi hai. Jadon tez English sir upron langh jaave, ta kuch hafte ethon shuru karo — fir BBC te jao.",
    not: "Gall-baat wali English ghatt hai — eh zyada khabar wali English hai. Roleplay layi scripts wala hissa varto.",
  },
  {
    name: "British Council — LearnEnglish",
    url: "learnenglish.britishcouncil.org",
    trains: ["Sunna", "Haalat mutabik English", "Pronunciation"],
    how: "Skills → Listening vich level de hisaab naal gall-baat de clip ne, naal transcript te sawaal. Hotel te travel wale haalat vi ne.",
    not: "Kuch hisse account mangde ne. Jithe account mange, othe laazmi nahin — baaki muft hissa hi kaafi hai.",
  },
  {
    name: "Koi vi English film ja series, subtitle naal",
    url: "—",
    trains: ["Sunna", "Natural lai", "Aam bol-chaal"],
    how:
      "Tareeka eh hai: 10 minute bina subtitle, fir ohi 10 minute subtitle naal, fir ohi dobara bina. Poori film ik vaari vekhan naal kuch nahin banda — ohi chhota hissa teen vaari vekhna kamm karda hai.",
    not: "Subtitle naal poora vekhna sirf parhan di mashq hai, sunan di nahin.",
  },
  {
    name: "AI voice tool (app ton bahar)",
    url: "—",
    trains: ["Bolna", "Jawab di raftaar", "Galtian fadna"],
    how:
      "Ik hi kamm es app ton nahin ho sakda: tuhanu sunna te theek karna. Ohde layi koi voice wala AI tool varto (tuhade apne note vich ChatGPT Voice da zikar si). Ohnu kaho: 'Be a hotel guest with a complaint. Don't correct me until the end, then tell me my three biggest mistakes.'",
    not:
      "Eh app da hissa nahin hai te kadi nahin hoyega — es app vich AI nahin hai. Te jo tusi othe bolde ho oh us company kol jaanda hai, es phone te nahin rehnda. Ohnu apni niji gall na dasso.",
  },
  {
    name: "Koi asli banda — ik hafte vich ik vaari",
    url: "—",
    trains: ["Himmat", "Jawab di raftaar", "Asli jaanch"],
    how:
      "Koi vi: dost, bhaen, kamm wala sathi. Shart ik hi — poore 20 minute sirf English. Eh sab ton keemti cheez hai te sab ton sasti.",
    not: "Eh app ehnu badal nahin sakdi, te eh dikhava nahin karegi ki badal sakdi hai.",
  },
];
