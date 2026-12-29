import type { Module } from "./types";

/**
 * Her five stages, then the three things that run alongside them.
 *
 * Deliberately no percentages and no auto-advance: her own instruction was "move forward
 * based on my actual performance, not simply because a certain number of days have passed",
 * so each lesson carries its own gate and she decides when it is cleared.
 */
export const EN_MODULES: Module[] = [
  { id: "s1", n: 1, stage: 1, title: "Samajhna te apni gall shuru karna", sub: "Sunke samajhna, apna taaruf, roz di gall", icon: "chat" },
  { id: "s2", n: 2, stage: 2, title: "Roz di English", sub: "Rai dena, sawaal mod ke puchhna, gall nu chalana", icon: "sun" },
  { id: "s3", n: 3, stage: 3, title: "Lambi gall te kahani", sub: "Kissa sunana, naraazgi, sehmati te asehmati", icon: "book-open" },
  { id: "s4", n: 4, stage: 4, title: "Advanced English", sub: "Meeting, bahas, mushkil gall, bina atke bolna", icon: "briefcase" },
  { id: "s5", n: 5, stage: 5, title: "Professional te international", sub: "Client call, hotel, interview, shikayat", icon: "compass" },
  { id: "sound", n: 6, title: "Bolan da tareeka", sub: "Stress, lai, juddiyan awaazan — accent nahin, safai", icon: "activity" },
  { id: "routine", n: 7, title: "Roz da 2-ghante da routine", sub: "Kee karna hai, kinna karna hai, kyun", icon: "clipboard" },
  { id: "check", n: 8, title: "Apne aap nu mapna", sub: "10 cheezan, apni ginti — imtihaan nahin", icon: "target" },
];

export const moduleOf = (id: string) => EN_MODULES.find((m) => m.id === id);
