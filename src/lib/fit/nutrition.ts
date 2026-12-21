// Food analysis by plain nutrition rules (no AI): totals, good-or-not verdict,
// how to eat it, what to pair it with and what to avoid with it.

import { FOODS, NUTRIENTS, type Food } from "./foods";
import { MICROS, type Micro, type Targets } from "./plan";

export type Nutrient = (typeof NUTRIENTS)[number];
export type Vec = Record<Nutrient, number>;

export const foodKey = (f: { name: string }) => "f:" + f.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
export const FOOD_MAP = new Map<string, Food>(FOODS.map((f) => [foodKey(f), f]));

export const zero = (): Vec => Object.fromEntries(NUTRIENTS.map((k) => [k, 0])) as Vec;
export const vec = (f: Food, servings = 1): Vec => Object.fromEntries(NUTRIENTS.map((k, i) => [k, f.n[i] * servings])) as Vec;
export function add(a: Vec, b: Vec): Vec {
  const out = { ...a };
  for (const k of NUTRIENTS) out[k] += b[k];
  return out;
}

export const r1 = (x: number) => (x >= 10 ? Math.round(x) : Math.round(x * 10) / 10);

/** Share of the daily need, 0..∞ */
export function pct(v: Vec, t: Targets, k: Micro): number {
  return t.micros[k] ? v[k] / t.micros[k] : 0;
}

// ---------------------------------------------------------------- verdict

export type Verdict = "great" | "good" | "moderate" | "treat";

const has = (f: Food, ...words: string[]) => words.some((w) => f.name.toLowerCase().includes(w));
const FRIED = ["samosa", "pakora", "bhujia", "namkeen", "chips", "jalebi", "puri", "bhature", "fries", "tikki", "kachori"];
const SUGARY = ["cold drink", "soft drink", "juice", "sweet", "jalebi", "gulab", "rasgulla", "halwa", "ladoo", "kheer", "ice cream", "sugar", "shake", "sugarcane", "cake", "pastry"];

export interface Advice {
  verdict: Verdict;
  good: string[];
  watch: string[];
  howTo: string[];
  pairWith: string[];
  avoidWith: string[];
}

/** RDA-based "rich in" list for one serving (≥15% of daily need). */
export function richIn(f: Food, t: Targets): Micro[] {
  const v = vec(f);
  return MICROS.filter((m) => pct(v, t, m) >= 0.15);
}

export function advise(f: Food, t: Targets, goal: string): Advice {
  const v = vec(f);
  const kcal = Math.max(1, v.kcal);
  const proteinDensity = (v.protein * 4) / kcal; // share of calories from protein
  const fatShare = (v.fat * 9) / kcal;
  const rich = richIn(f, t);
  const fried = has(f, ...FRIED);
  const sugary = f.cat === "sweets" || has(f, ...SUGARY);
  const good: string[] = [];
  const watch: string[] = [];

  if (v.protein >= 8 || proteinDensity >= 0.2) good.push(`Good protein (${r1(v.protein)} g)`);
  if (v.fiber >= 3) good.push(`Good fiber (${r1(v.fiber)} g)`);
  if (rich.length) good.push(`Rich in ${rich.map(label).join(", ")}`);
  if (kcal <= 80 && f.cat !== "drinks") good.push("Light on calories");
  if (fried) watch.push("Deep fried");
  if (sugary && f.cat !== "fruit") watch.push("High in sugar");
  if (fatShare > 0.5 && f.cat !== "nuts") watch.push(`High fat (${r1(v.fat)} g)`);
  if (kcal >= 350) watch.push(`High calories (${Math.round(kcal)} kcal per serving)`);
  if (f.cat === "nuts") watch.push("Healthy fats, but calorie-dense — keep to a small handful");

  let score = good.length - watch.length * 1.3;
  if (f.cat === "fruit" || f.cat === "veg" || f.cat === "dal") score += 1;
  if (fried || (sugary && f.cat !== "fruit")) score -= 1.5;
  if (goal === "lose" && kcal >= 300 && proteinDensity < 0.15) score -= 1;
  const verdict: Verdict = score >= 2 ? "great" : score >= 0.5 ? "good" : score >= -1 ? "moderate" : "treat";

  const howTo: string[] = [];
  const pairWith: string[] = [];
  const avoidWith: string[] = [];
  const iron = pct(v, t, "iron") >= 0.1;
  const calcium = pct(v, t, "calcium") >= 0.12;

  // iron from plants needs vitamin C and no tea around it
  if (iron && f.diet !== "nonveg") {
    pairWith.push("Vitamin C food — lemon, amla, tomato, orange or guava — so the body absorbs more iron");
    avoidWith.push("Tea or coffee within 1 hour — they block iron absorption");
    if (!calcium) avoidWith.push("A big glass of milk in the same meal — calcium competes with iron");
  }
  if (calcium) {
    pairWith.push("Sunlight on your skin (about 20 min around midday) makes vitamin D, which helps calcium reach the bones");
    if (!iron) avoidWith.push("Iron tablets at the same time — take them a few hours apart");
  }
  if (has(f, "palak", "spinach", "saag")) {
    howTo.push("Cook it (boiling or blanching) — this removes much of the oxalate");
    avoidWith.push("Counting on it for calcium — spinach's calcium is mostly not absorbed");
  }
  if (pct(v, t, "vitA") >= 0.15 || pct(v, t, "vitD") >= 0.15) pairWith.push("A little fat (ghee, oil, nuts) — vitamins A and D need fat to be absorbed");
  if (f.cat === "dal") {
    pairWith.push("Rice, roti or millets — dal + grain gives complete protein");
    howTo.push("Soak dals and beans before cooking — easier to digest, less gas");
  }
  if (f.cat === "grains" && v.fiber < 3 && v.protein < 6) pairWith.push("Dal, paneer, curd or eggs plus a sabzi — so the meal isn't only carbs");
  if (f.cat === "fruit") {
    howTo.push("Eat the whole fruit rather than juice — the fiber keeps you full and blood sugar steady");
    if (sugary || kcal > 90) howTo.push("Best between meals or with nuts/curd, not after a heavy meal");
  }
  if (f.cat === "drinks" && has(f, "tea", "coffee")) {
    howTo.push("Keep it 1 hour away from meals, especially iron-rich ones");
    howTo.push("Not on an empty stomach if you get acidity");
  }
  if (sugary && f.cat !== "fruit") {
    howTo.push("Better as a small portion with a meal than alone");
    avoidWith.push("Another sweet drink or snack in the same sitting");
  }
  if (fried) {
    howTo.push("Keep it occasional and small; pair it with salad or chaas, not a cold drink");
    avoidWith.push("Cold drinks — adds sugar on top of oil");
  }
  if (f.cat === "nuts") howTo.push("Soak almonds/walnuts overnight or eat roasted, unsalted");
  if (has(f, "whey", "protein shake")) howTo.push("Within about 2 hours after a workout is good — but total protein in the day matters most");
  if (has(f, "curd", "dahi", "yogurt", "chaas", "raita", "lassi")) howTo.push("Good for gut health; plain curd is better than sweetened");
  if (has(f, "egg")) howTo.push("Boiled or bhurji with little oil is best; eat the yolk too — it has vitamin D and B12");
  if (f.cat === "egg-meat" && f.diet === "nonveg") pairWith.push("Vegetables or salad to add fiber");
  if (v.protein >= 15) howTo.push("Spread protein across meals — about 20-30 g every 3-4 hours works best for muscles");
  if (!howTo.length) howTo.push("Fine as part of a balanced plate: half vegetables, a quarter protein, a quarter grains");

  return { verdict, good, watch, howTo: [...new Set(howTo)], pairWith: [...new Set(pairWith)], avoidWith: [...new Set(avoidWith)] };
}

const LABEL: Record<Micro, string> = { iron: "iron", calcium: "calcium", vitC: "vitamin C", vitA: "vitamin A", folate: "folate", b12: "vitamin B12", vitD: "vitamin D", magnesium: "magnesium", potassium: "potassium", zinc: "zinc" };
const label = (m: Micro) => LABEL[m];

// ---------------------------------------------------------------- nutrient guide

export const NUTRIENT_INFO: Record<Micro, { does: string; absorb: string; block: string }> = {
  iron: {
    does: "Carries oxygen in the blood. Women lose iron every period, so low iron (tiredness, hair fall, pale skin) is very common.",
    absorb: "Eat with vitamin C (lemon, amla, tomato, guava). Cooking in an iron kadhai adds a little iron too.",
    block: "Tea, coffee and a lot of milk/calcium in the same meal reduce absorption.",
  },
  calcium: {
    does: "Strong bones and teeth, muscles and nerves. Bones are built till about 30, so it matters now.",
    absorb: "Needs vitamin D. Spread it through the day instead of all at once.",
    block: "Spinach's oxalates block most of its calcium. Lots of caffeine or salt has a small effect.",
  },
  vitC: {
    does: "Immunity, skin (collagen) and helps you absorb iron.",
    absorb: "Fresh, raw or lightly cooked foods keep the most.",
    block: "Long boiling and reheating destroy it.",
  },
  vitA: {
    does: "Eyes, skin and immunity.",
    absorb: "Eat with a little fat (ghee, oil, nuts).",
    block: "Very low-fat meals.",
  },
  folate: {
    does: "Makes new cells and blood; important for women's health and before any pregnancy.",
    absorb: "Fresh greens and dals; light cooking.",
    block: "Overcooking.",
  },
  b12: {
    does: "Energy, nerves and blood. Low B12 is very common in vegetarians.",
    absorb: "Milk, curd, paneer, eggs. Many vegetarians need a supplement — ask your doctor to test.",
    block: "Some acidity medicines and metformin taken long-term.",
  },
  vitD: {
    does: "Bones, muscles and immunity. Low vitamin D is very common in India.",
    absorb: "About 20 min of midday sun (11 am-3 pm) on face and forearms. Food sources are few.",
    block: "Staying indoors, full sunscreen all the time. Ask a doctor before high-dose supplements.",
  },
  magnesium: {
    does: "Muscles, nerves and energy. Small studies suggest it may help period cramps.",
    absorb: "Seeds, nuts, whole grains, dark chocolate.",
    block: "Lots of refined food and sugar.",
  },
  potassium: {
    does: "Balances salt and helps keep blood pressure healthy.",
    absorb: "Fruits, vegetables, dals, curd, coconut water.",
    block: "Too much packaged/salty food.",
  },
  zinc: {
    does: "Skin, hair, healing and immunity; may help acne in some people.",
    absorb: "Seeds, dals, nuts, dairy. Soaking/sprouting dals helps.",
    block: "Phytates in bran and unsoaked grains/dals.",
  },
};

/** Every food in the table that gives at least `min` of the daily need per serving, best first. */
export function sourcesOf(m: Micro, t: Targets, diet: "veg" | "egg" | "nonveg", min = 0.08): { food: Food; share: number }[] {
  const ok = (f: Food) => (diet === "veg" ? f.diet === "veg" : diet === "egg" ? f.diet !== "nonveg" : true);
  return FOODS.filter(ok)
    .map((food) => ({ food, share: pct(vec(food), t, m) }))
    .filter((x) => x.share >= min)
    .sort((a, b) => b.share - a.share);
}
