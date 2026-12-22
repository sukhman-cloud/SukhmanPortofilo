import type { GrowthModule } from "./types";

/** The thirteen modules, in the order Sukhman asked for them. */
export const GROWTH_MODULES: GrowthModule[] = [
  { id: "discipline", n: 1, title: "Discipline te khud te kaaboo", sub: "Marzi te nahi, system te bharosa karna", icon: "target" },
  { id: "maturity", n: 2, title: "Samajhdari te emotional intelligence", sub: "Apne te doojeyan de jazbaat parhna", icon: "heart" },
  { id: "decisions", n: 3, title: "Faisle lena", sub: "Jaldbaazi te dhilai, dove ton bachna", icon: "compass" },
  { id: "communication", n: 4, title: "Gall-baat di kala", sub: "Sunna, puchhna, te saaf keh dena", icon: "chat" },
  { id: "etiquette", n: 5, title: "Tehzeeb te tareeke", sub: "Ghar, bahar te phone te — kiven pesh auna", icon: "sparkle" },
  { id: "greetings", n: 6, title: "Milna te apni jaan-pehchaan", sub: "Pehli mulaqat, naam yaad rakhna, intro dena", icon: "sun" },
  { id: "emotions", n: 7, title: "Jazbaat sambhalna", sub: "Gussa, dar te udaasi nu kiven handle karna", icon: "drop" },
  { id: "confidence", n: 8, title: "Himmat te apni izzat", sub: "Sharam, bolan da dar, te apni keemat", icon: "shield" },
  { id: "body", n: 9, title: "Body language te mojoodgi", sub: "Jo bina bole keh ditta jaanda hai", icon: "activity" },
  { id: "aura", n: 10, title: "Apna rang te personality", sub: "Tusi ho kaun — te kinna badal sakda hai", icon: "star" },
  { id: "social", n: 11, title: "Social samajh", sub: "Lokan nu, mahaul nu te rishteyan nu parhna", icon: "chat" },
  { id: "professional", n: 12, title: "Professional personality", sub: "Kamm, client, paisa te 'na' kehna", icon: "briefcase" },
  { id: "presence", n: 13, title: "Mojoodgi te pehla asar", sub: "Pehle kuch second te — te ohnu kiven sambhalna", icon: "bulb" },
];

export const moduleOf = (id: string) => GROWTH_MODULES.find((m) => m.id === id);
