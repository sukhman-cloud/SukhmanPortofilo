// "What your body needs right now" — plain rules, no AI.
//
// Three things decide the list, in this order:
//   1. Where she is in her cycle. A period loses iron; the week before changes
//      appetite and cravings; the week after is when stores get rebuilt.
//   2. Her body and diet — vegetarian, PCOS, her goal.
//   3. What today's logged food is actually short on.
//
// Honesty rules kept here, the same as everywhere else in this app:
//   • Where a claim is solid (iron is lost in menstrual blood; the luteal phase
//     raises resting energy a little) it is stated plainly.
//   • Where it is a popular belief with thin evidence (magnesium for cramps,
//     B6 for PMS, chocolate cravings) it says so in the same sentence.
//   • Nothing here diagnoses anything or replaces a blood test.

import type { Micro, FitProfile, Phase, Targets } from "./plan";
import { MICROS } from "./plan";
import { pct, type Vec } from "./nutrition";

export type NeedWhy = "phase" | "body" | "today";

export interface Need {
  /** key into NUTRIENTS_AZ */
  nut: string;
  title: string;
  why: string;
  /** concrete things to actually eat today */
  eat: string[];
  kind: NeedWhy;
}

export interface PhaseNote {
  heading: string;
  body: string;
  /** solid, or a belief that is not well proven */
  honest?: string;
}

export const PHASE_NOTE: Record<Phase, PhaseNote> = {
  period: {
    heading: "You are bleeding — the body is losing iron",
    body: "Blood lost in a period takes iron with it, every month, for decades. That is why women need far more iron than men and why low iron is the most common deficiency in women worldwide. Eat iron today, and put something sour and fresh with it so the body can actually take it in. Warm food and more water also help, and cramps genuinely ease with gentle movement.",
    honest: "Magnesium and dark chocolate for cramps are popular advice. Small trials hint magnesium may help; it is not settled. Gentle exercise and a heat pack have better evidence than any food.",
  },
  pre: {
    heading: "The week before — your body is burning a little more",
    body: "In the second half of the cycle, resting energy use rises by roughly 5-10%, so feeling hungrier is real and not a lack of willpower. Appetite leans towards sweet and salty. The useful move is not to fight it but to feed it properly: more protein and fibre at each meal, complex carbs rather than refined, and less salt to ease the bloating.",
    honest: "Chocolate and carb cravings before a period are usually explained as a magnesium or serotonin shortage. Neither is proven — they are more likely learned habit plus higher hunger. Having a planned, decent snack works better than resisting.",
  },
  post: {
    heading: "The week after — this is rebuilding week",
    body: "The bleeding has stopped and the body is replacing what it lost: new red blood cells need iron, folate and B12, and protein rebuilds everything else. Energy and strength usually feel best in this part of the cycle, so it is also the easiest week to train hard and to eat well.",
  },
  mid: {
    heading: "Mid-cycle — a steady stretch",
    body: "Nothing special is being lost or rebuilt. This is the week to simply hit the basics: protein at every meal, two fruits, a fistful of seeds, and enough water.",
  },
  none: {
    heading: "Today's basics",
    body: "Protein at every meal, a vegetable and a fruit, a spoon of seeds, and water through the day. Those four cover most of what is usually missing.",
  },
};

const PHASE_NEEDS: Record<Phase, Need[]> = {
  period: [
    { nut: "iron", kind: "phase", title: "Iron", why: "You are losing iron in the blood right now. This is the one day it matters most.", eat: ["Kala chana or rajma", "Palak or bathua, cooked", "A handful of pumpkin seeds", "Gur (jaggery) instead of sugar", "Dates or raisins"] },
    { nut: "vitC", kind: "phase", title: "Vitamin C", why: "Without it, most of the iron in a plant meal passes straight through. Put something sour in every iron meal today.", eat: ["Lemon squeezed on the dal", "Amla", "Orange or kinnow", "Guava", "Tomato in the sabzi"] },
    { nut: "water", kind: "phase", title: "Water", why: "Bloating in a period is water being held, not water you should drink less of. More water and less salt both help.", eat: ["Warm water through the day", "Nimbu pani", "Coconut water", "Chaas"] },
    { nut: "magnesium", kind: "phase", title: "Magnesium", why: "Often suggested for cramps. The trials are small and not conclusive — but pumpkin seeds and dark chocolate cost nothing and are good food anyway.", eat: ["Pumpkin seeds", "Dark chocolate 70%", "Banana", "Almonds"] },
  ],
  pre: [
    { nut: "protein", kind: "phase", title: "Protein", why: "Hunger is genuinely higher this week. Protein is what makes a meal hold — it blunts the craving better than eating less does.", eat: ["Paneer or tofu", "Curd or Greek yogurt", "Soy chunks", "Sprouts", "Eggs"] },
    { nut: "fiber", kind: "phase", title: "Fibre", why: "Keeps blood sugar steady, so the afternoon crash and the sweet craving that follows are smaller. Also eases the constipation that often comes this week.", eat: ["Oats", "Rajma or chole", "Guava or pear with skin", "Flaxseed in curd", "Salad before the meal"] },
    { nut: "magnesium", kind: "phase", title: "Magnesium", why: "The usual PMS suggestion. Evidence is weak, but seeds and whole grains are worth eating regardless, and they double as the fibre above.", eat: ["Pumpkin seeds", "Bajra roti", "Almonds", "Dark chocolate 70%"] },
    { nut: "sodium", kind: "phase", title: "Less salt", why: "Bloating and puffy fingers before a period get worse with high salt. This is one to eat LESS of, not more.", eat: ["Skip namkeen, papad and pickle", "Taste before adding salt", "No instant noodles or packet soup"] },
  ],
  post: [
    { nut: "iron", kind: "phase", title: "Iron", why: "Stores are being refilled now. What you eat this week decides how the next period feels.", eat: ["Rajma, kala chana or soy chunks", "Spinach or sarson da saag", "Til and pumpkin seeds", "Dates with a glass of milk, an hour apart from tea"] },
    { nut: "folate", kind: "phase", title: "Folate", why: "New red blood cells need folate as much as iron. Green leaves and dals are where it is.", eat: ["Palak, methi or saag", "Chole", "Sprouts", "Orange"] },
    { nut: "protein", kind: "phase", title: "Protein", why: "Strength usually feels best in this week, so it is the best one to train hard — which only works if protein is there to rebuild with.", eat: ["Paneer", "Curd", "Dal with roti or rice", "Eggs", "Soy chunks"] },
  ],
  mid: [
    { nut: "protein", kind: "phase", title: "Protein", why: "The basic that most Indian vegetarian days miss. Aim for a protein food in all three meals, not only dinner.", eat: ["Curd at breakfast", "Dal or rajma at lunch", "Paneer or eggs at dinner"] },
    { nut: "fiber", kind: "phase", title: "Fibre", why: "Gut, fullness and steady blood sugar, all from the same thing.", eat: ["Whole fruit instead of juice", "Salad before the meal", "Bajra or jowar roti", "Flaxseed in curd"] },
  ],
  none: [
    { nut: "protein", kind: "phase", title: "Protein", why: "The basic that most Indian vegetarian days miss. Aim for a protein food in all three meals, not only dinner.", eat: ["Curd at breakfast", "Dal or rajma at lunch", "Paneer or eggs at dinner"] },
    { nut: "fiber", kind: "phase", title: "Fibre", why: "Gut, fullness and steady blood sugar, all from the same thing.", eat: ["Whole fruit instead of juice", "Salad before the meal", "Bajra or jowar roti", "Flaxseed in curd"] },
  ],
};

/** The cycle-phase needs for a phase. */
export const phaseNeeds = (ph: Phase): Need[] => PHASE_NEEDS[ph];

/** Standing needs from her body, diet and goal — true every day, not only today. */
export function bodyNeeds(p: FitProfile): Need[] {
  const out: Need[] = [];
  if (p.diet === "veg") {
    out.push({ nut: "b12", kind: "body", title: "Vitamin B12", why: "No plant food makes B12. On a vegetarian diet it comes only from milk, curd, paneer and eggs — and it is the deficiency most often found in Indian vegetarians. Worth one blood test.", eat: ["Milk, curd or paneer every day", "Fortified cereal or soy milk"] });
    out.push({ nut: "omega3", kind: "body", title: "Omega-3", why: "Without fish, the only everyday source is ground flaxseed, chia and walnuts. Indian cooking oils are heavy in omega-6, which makes the gap wider.", eat: ["1 tbsp ground flaxseed (alsi) daily", "Walnuts", "Chia in curd", "Mustard oil for cooking"] });
  }
  if (p.diet !== "nonveg") {
    out.push({ nut: "iron", kind: "body", title: "Iron", why: "Plant iron is absorbed far less than iron from meat — which is why India sets 29 mg a day where the US sets 18. Soaking, sprouting and a sour food with the meal are what close that gap.", eat: ["Soak dals before cooking", "Sprouts", "Lemon with every dal", "No tea for an hour after meals"] });
  }
  out.push({ nut: "vitD", kind: "body", title: "Vitamin D", why: "Most Indian women test low. Without it, calcium in food is largely wasted. Twenty minutes of midday sun on arms and face is free.", eat: ["20 min sunlight, 11 am-3 pm", "Egg yolk", "Fortified milk", "Sun-dried mushrooms"] });
  out.push({ nut: "calcium", kind: "body", title: "Calcium", why: "Bone is built only until about age 30 and maintained after. What goes in during these years sets how strong the skeleton is at 60.", eat: ["Milk, curd or paneer", "Til (sesame) — the best plant source", "Ragi", "Sarson da saag"] });
  if (p.pcos) {
    out.push({ nut: "fiber", kind: "body", title: "Fibre (PCOS)", why: "In PCOS the body handles insulin poorly. Fibre slows sugar entering the blood, which is one of the few food changes with real evidence behind it for PCOS.", eat: ["Whole grains over maida", "Rajma, chole, sprouts", "Salad before the meal", "Whole fruit, not juice"] });
    out.push({ nut: "protein", kind: "body", title: "Protein (PCOS)", why: "Protein with every meal keeps blood sugar flatter and hunger lower than the same calories as carbs.", eat: ["Paneer, curd, eggs", "Soy chunks", "Sprouts", "Peanuts"] });
  }
  if (p.goal === "lose" || p.goal === "tone") {
    out.push({ nut: "protein", kind: "body", title: "Protein (while losing weight)", why: "Eating less without enough protein loses muscle along with fat. Protein is what makes the weight that comes off be fat.", eat: ["A protein food in every meal", "Curd or paneer as the snack", "Dal with grain, not grain alone"] });
  }
  if (p.goal === "strength") {
    out.push({ nut: "protein", kind: "body", title: "Protein (for strength)", why: "Muscle is rebuilt from protein after training. Spread it — about 20-30 g per meal beats one large serving.", eat: ["Paneer, eggs, soy chunks", "Curd after the workout", "Dal with rice or roti"] });
  }
  // de-duplicate by nutrient, keeping the first (most specific) reason
  const seen = new Set<string>();
  return out.filter((n) => !seen.has(n.nut) && seen.add(n.nut));
}

const TODAY_EAT: Record<Micro, string[]> = {
  iron: ["Kala chana", "Spinach", "Pumpkin seeds", "Gur"],
  calcium: ["A glass of milk", "Curd", "Til", "Paneer"],
  vitC: ["Amla", "Orange", "Guava", "Lemon"],
  vitA: ["Carrot", "Palak", "Papaya", "Mango"],
  folate: ["Palak or methi", "Chole", "Sprouts", "Orange"],
  b12: ["Milk", "Curd", "Paneer", "Egg"],
  vitD: ["20 min sun", "Egg yolk", "Fortified milk"],
  magnesium: ["Pumpkin seeds", "Almonds", "Bajra roti", "Banana"],
  potassium: ["Banana", "Coconut water", "Potato with skin", "Curd"],
  zinc: ["Pumpkin seeds", "Kala chana", "Paneer", "Cashews"],
};

/** The tracked nutrients today's logged food is genuinely short on. */
export function todayGaps(tot: Vec, tg: Targets, logged: boolean, max = 3): Need[] {
  if (!logged) return [];
  return MICROS.map((m) => ({ m, share: pct(tot, tg, m) }))
    .filter((x) => x.share < 0.5)
    .sort((a, b) => a.share - b.share)
    .slice(0, max)
    .map(({ m, share }) => ({
      nut: m as string,
      kind: "today" as const,
      title: m,
      why: `Only ${Math.round(share * 100)}% of today's need from what you have logged so far.`,
      eat: TODAY_EAT[m],
    }));
}
