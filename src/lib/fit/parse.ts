// Reads what she typed ("2 roti, 1 katori dal te salad, chai") and turns it into foods
// from the table with amounts. Fixed word lists and simple matching — no AI.

import { FOODS, type Food } from "./foods";
import { foodKey } from "./nutrition";

/** Extra names people use (English, Punjabi, Hindi, in Roman letters) → food name in the table. */
const ALIASES: Record<string, string> = {
  roti: "Roti (wheat, plain)", rotis: "Roti (wheat, plain)", chapati: "Roti (wheat, plain)", chapatti: "Roti (wheat, plain)", chapatis: "Roti (wheat, plain)", "phulka": "Phulka", fulka: "Phulka", "tawa roti": "Roti (wheat, plain)",
  paratha: "Paratha (plain, with ghee)", parantha: "Paratha (plain, with ghee)", prantha: "Paratha (plain, with ghee)", parathe: "Paratha (plain, with ghee)", "aloo parantha": "Aloo paratha", "aloo prantha": "Aloo paratha", "gobhi parantha": "Gobhi paratha", "gobi paratha": "Gobhi paratha",
  "makki roti": "Makki di roti", "makki ki roti": "Makki di roti", "bajre di roti": "Bajra roti", naan: "Naan (plain)",
  rice: "White rice (cooked)", chawal: "White rice (cooked)", chaul: "White rice (cooked)", bhaat: "White rice (cooked)", "brown rice": "Brown rice (cooked)", pulao: "Veg pulao", pulav: "Veg pulao", biryani: "Veg pulao",
  oats: "Oats porridge (with toned milk)", daliya: "Dalia (vegetable, salted)", dalia: "Dalia (vegetable, salted)", dosa: "Plain dosa", idly: "Idli", bread: "Bread (white)", toast: "Bread (white)", "brown bread": "Bread (brown)",
  khichri: "Khichdi (moong dal + rice)", khichdi: "Khichdi (moong dal + rice)", chilla: "Besan chilla", cheela: "Besan chilla", "moong chilla": "Moong dal chilla",
  dal: "Dal tadka (toor)", daal: "Dal tadka (toor)", dhal: "Dal tadka (toor)", "arhar dal": "Dal tadka (toor)", "toor dal": "Dal tadka (toor)", "moong dal": "Moong dal (yellow)", "masoor": "Masoor dal", "chane di dal": "Chana dal", "maa di dal": "Dal makhani", "kaali dal": "Dal makhani", "kali dal": "Dal makhani", "urad dal": "Dal makhani",
  rajma: "Rajma (curry)", rajmah: "Rajma (curry)", chole: "Chole (chickpea curry)", chhole: "Chole (chickpea curry)", chana: "Chole (chickpea curry)", channe: "Chole (chickpea curry)", kadhi: "Kadhi pakora", karhi: "Kadhi pakora",
  sprouts: "Sprouts salad (moong/chana)", "soya chunks": "Soy chunks curry", soya: "Soy chunks curry", nutrela: "Soy chunks curry", "kale chane": "Kala chana (black chickpea)", "kala chana": "Kala chana (black chickpea)",
  saag: "Sarson da saag", "sarson saag": "Sarson da saag", "palak paneer": "Palak paneer", "aloo gobhi": "Aloo gobi", bhindi: "Bhindi masala", bharta: "Baingan bharta", baingan: "Baingan bharta", sabzi: "Mixed veg sabzi", sabji: "Mixed veg sabzi", subzi: "Mixed veg sabzi", "mix veg": "Mixed veg sabzi",
  "aloo sabzi": "Aloo sabzi (dry)", aloo: "Aloo sabzi (dry)", lauki: "Lauki sabzi", ghiya: "Lauki sabzi", tinda: "Tinda sabzi", raita: "Cucumber raita", salad: "Green salad (cucumber, tomato, onion, carrot)", palak: "Spinach (boiled)",
  gajar: "Carrot (raw)", carrot: "Carrot (raw)", chukandar: "Beetroot (raw)", tamatar: "Tomato (raw)",
  kela: "Banana", kele: "Banana", seb: "Apple", saib: "Apple", santra: "Orange", sangtra: "Orange", amrood: "Guava", amrud: "Guava", papita: "Papaya", aam: "Mango", anaar: "Pomegranate (arils)", anar: "Pomegranate (arils)", angoor: "Grapes", angur: "Grapes", tarbooz: "Watermelon", hadwana: "Watermelon", nashpati: "Pear", amla: "Amla (Indian gooseberry)", khajoor: "Dates", khajur: "Dates", chiku: "Chikoo (sapota)",
  milk: "Milk (toned)", doodh: "Milk (toned)", dudh: "Milk (toned)", dahi: "Curd / dahi (toned)", curd: "Curd / dahi (toned)", yogurt: "Curd / dahi (toned)", lassi: "Lassi (sweet)", chaas: "Chaas (buttermilk)", chhach: "Chaas (buttermilk)", lassi_namkeen: "Chaas (buttermilk)", cheese: "Cheese slice",
  ghee: "Ghee", ghyo: "Ghee", makhan: "Butter", makkhan: "Butter", butter: "Butter", whey: "Whey protein", "protein powder": "Whey protein",
  "ande di bhurji": "Egg bhurji (2 eggs)", "ande ki bhurji": "Egg bhurji (2 eggs)", "egg bhurji": "Egg bhurji (2 eggs)", "anda omelette": "Omelette (2 eggs, onion)", "ande da omelette": "Omelette (2 eggs, onion)",
  phulke: "Phulka", rotiyan: "Roti (wheat, plain)", rotian: "Roti (wheat, plain)", idlis: "Idli", dosas: "Plain dosa", bananas: "Banana", apples: "Apple", parathas: "Paratha (plain, with ghee)",
  egg: "Boiled egg", eggs: "Boiled egg", anda: "Boiled egg", ande: "Boiled egg", aande: "Boiled egg", omelette: "Omelette (2 eggs, onion)", omelet: "Omelette (2 eggs, onion)", "anda bhurji": "Egg bhurji (2 eggs)",
  chicken: "Chicken curry", murga: "Chicken curry", fish: "Fish curry (rohu)", machhi: "Fish curry (rohu)", mutton: "Mutton curry", meat: "Mutton curry",
  badam: "Almonds", akhrot: "Walnuts", kaju: "Cashews", moongfali: "Peanuts (roasted)", mungfali: "Peanuts (roasted)", "bhune chane": "Roasted chana", makhane: "Makhana (roasted)", alsi: "Flaxseed (alsi)", til: "Til / sesame seeds", chia: "Chia seeds",
  samose: "Samosa", pakode: "Pakora (onion / mixed)", pakore: "Pakora (onion / mixed)", pakoda: "Pakora (onion / mixed)", tikki: "Aloo tikki", biscuit: "Marie biscuits", biscuits: "Marie biscuits", namkeen: "Namkeen / bhujia", bhujia: "Namkeen / bhujia", chips: "Potato chips", sandwich: "Veg sandwich", maggi: "Maggi noodles", noodles: "Maggi noodles", pizza: "Pizza (cheese / veg)", burger: "Veg burger",
  chai: "Tea (milk + sugar)", cha: "Tea (milk + sugar)", tea: "Tea (milk + sugar)", coffee: "Coffee (milk + sugar)", "nariyal pani": "Coconut water", "nimbu pani": "Nimbu pani (sweet lime water)", shikanji: "Nimbu pani (sweet lime water)", "ganne da ras": "Sugarcane juice", "ganne ka ras": "Sugarcane juice", juice: "Orange juice (fresh)", coke: "Cold drink (cola)", pepsi: "Cold drink (cola)", "cold drink": "Cold drink (cola)", "haldi doodh": "Haldi milk", "haldi wala doodh": "Haldi milk", shake: "Banana shake",
  "gulab jamun": "Gulab jamun", rasgulla: "Rasgulla", jalebi: "Jalebi", kheer: "Kheer (rice)", halwa: "Sooji halwa", "gajar halwa": "Gajar halwa", "gajrela": "Gajar halwa", ladoo: "Besan ladoo", laddu: "Besan ladoo", pinni: "Besan ladoo", chocolate: "Dark chocolate (70%)", gur: "Jaggery / gur", gud: "Jaggery / gur", shahad: "Honey", cheeni: "Sugar", chini: "Sugar", "ice cream": "Ice cream (vanilla)",
};

const NUM_WORDS: Record<string, number> = {
  half: 0.5, aadha: 0.5, adha: 0.5, addha: 0.5, aadhi: 0.5, adhi: 0.5, "a": 1, an: 1, one: 1, ik: 1, ek: 1, two: 2, do: 2, doh: 2, three: 3, teen: 3, tin: 3, four: 4, char: 4, chaar: 4, five: 5, panj: 5, paanch: 5, six: 6, chhe: 6, che: 6,
  dedh: 1.5, dhai: 2.5, dhaai: 2.5, sava: 1.25, "quarter": 0.25, paav: 0.25, pav: 0.25,
};

type Unit = "katori" | "plate" | "glass" | "cup" | "piece" | "slice" | "tsp" | "tbsp" | "scoop" | "handful" | "g" | "ml";
const UNITS: Record<string, Unit> = {
  katori: "katori", katoriyan: "katori", katori_: "katori", bowl: "katori", bowls: "katori", kauli: "katori", kaulian: "katori",
  plate: "plate", plates: "plate", thali: "plate", glass: "glass", glasses: "glass", gilas: "glass", cup: "cup", cups: "cup", mug: "cup", kapp: "cup",
  piece: "piece", pieces: "piece", pc: "piece", pcs: "piece", slice: "slice", slices: "slice",
  tsp: "tsp", teaspoon: "tsp", chammach: "tsp", chamach: "tsp", spoon: "tsp", spoons: "tsp", tbsp: "tbsp", tablespoon: "tbsp", "vadda chammach": "tbsp", "bada chammach": "tbsp",
  scoop: "scoop", scoops: "scoop", handful: "handful", mutthi: "handful", muththi: "handful", mutthi_: "handful",
  g: "g", gm: "g", gms: "g", gram: "g", grams: "g", ml: "ml",
};
const BIG = ["big", "large", "vaddi", "vadda", "vaddi", "badi", "bada", "full", "bhari", "bhar"];
const SMALL = ["small", "chhoti", "choti", "chhota", "chota", "little", "thoda", "thodi", "thora", "halka", "halki"];

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/½/g, " 0.5 ")
    .replace(/(\d)\s*\/\s*(\d)/g, (_, a, b) => String(Number(a) / Number(b)))
    .replace(/[^a-z0-9.\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/** Every name a food can be called by, longest first, built once. */
const KEYS: { key: string; food: Food }[] = (() => {
  const byName = new Map(FOODS.map((f) => [f.name, f]));
  const out: { key: string; food: Food }[] = [];
  for (const f of FOODS) {
    const main = norm(f.name.replace(/\(.*\)/, ""));
    out.push({ key: main, food: f });
    for (const part of f.name.replace(/\(.*\)/, "").split("/")) if (norm(part).length > 2) out.push({ key: norm(part), food: f });
  }
  for (const [k, name] of Object.entries(ALIASES)) {
    const f = byName.get(name);
    if (f) out.push({ key: norm(k.replace(/_/g, " ")), food: f });
  }
  return out.filter((x) => x.key).sort((a, b) => b.key.length - a.key.length);
})();

const has = (text: string, key: string) => new RegExp(`(^| )${key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}( |$)`).test(text);

/** The serving of a food in the table, e.g. "1 katori (150 g)" → count 1, unit katori, grams 150. */
function servingOf(f: Food): { count: number; unit: Unit | null; amount: number | null } {
  const s = f.serving.toLowerCase();
  // A serving written as a bare weight ("10 g", "30 ml") is ONE portion of that weight —
  // not ten. Only a leading number followed by a countable thing ("2 roti") is a count.
  const count = /^\d+(?:\.\d+)?\s*(g|ml)\b/.test(s) ? 1 : Number(s.match(/^(\d+(?:\.\d+)?)/)?.[1] ?? 1);
  const amount = Number(s.match(/(\d+)\s*(g|ml)\b/)?.[1] ?? NaN);
  let unit: Unit | null = null;
  for (const [w, u] of Object.entries(UNITS)) if (has(norm(s.replace(/\(.*\)/, "")), w)) { unit = u; break; }
  if (!unit && /medium|large|small|whole|piece|burger|sandwich|omelette|pack|bottle/.test(s)) unit = "piece";
  return { count, unit, amount: Number.isFinite(amount) ? amount : null };
}

// Rough sizes in ml/g, to convert between household measures.
const SIZE: Partial<Record<Unit, number>> = { katori: 150, plate: 250, glass: 250, cup: 150, tsp: 5, tbsp: 15, handful: 30, scoop: 30 };

export interface Parsed {
  text: string; // her words for this item
  food: Food | null;
  key: string | null;
  servings: number;
  guessed: boolean; // amount was not written — 1 serving assumed
}

/** Splits her text into items and matches each to a food with an amount. */
export function parseMeal(input: string): Parsed[] {
  const parts = input
    .split(/[\n,;+]|\band\b|\bte\b|\baur\b|\bwith\b|\bnaal\b|\bnal\b|\bke saath\b|\bsath\b|&/i)
    .map((x) => x.trim())
    .filter((x) => norm(x).length > 1);
  const out: Parsed[] = [];
  for (const raw of parts) {
    const t = norm(raw);
    const hit = KEYS.find((k) => has(t, k.key));
    // amount
    let qty: number | null = null;
    const num = t.match(/(^| )(\d+(?:\.\d+)?)( |$|[a-z])/);
    if (num) qty = Number(num[2]);
    else for (const w of t.split(" ")) if (w in NUM_WORDS && w !== "a" && w !== "an") { qty = (qty ?? 0) + NUM_WORDS[w]; }
    if (qty === null && /(^| )(a|an)( |$)/.test(t)) qty = 1;
    let unit: Unit | null = null;
    for (const [w, u] of Object.entries(UNITS)) if (has(t, w.replace(/_/g, "")) || t.match(new RegExp(`\\d${w}\\b`))) { unit = u; break; }
    if (has(t, "vadda chammach") || has(t, "bada chammach")) unit = "tbsp";
    const size = BIG.some((w) => has(t, w)) ? 1.5 : SMALL.some((w) => has(t, w)) ? 0.7 : 1;

    if (!hit) {
      out.push({ text: raw, food: null, key: null, servings: qty ?? 1, guessed: qty === null });
      continue;
    }
    const f = hit.food;
    const sv = servingOf(f);
    let servings: number;
    const n = qty ?? 1;
    if (unit === "g" || unit === "ml") servings = sv.amount ? n / sv.amount : n / 100;
    else if (unit && sv.unit && unit === sv.unit) servings = n / sv.count;
    else if (unit && SIZE[unit] && sv.amount) servings = (n * SIZE[unit]!) / sv.amount;
    else if (/\(2 eggs/.test(f.name) && /(^| )(egg|eggs|anda|ande|aande)( |$)/.test(t)) servings = n / 2; // "3 ande di bhurji"
    else servings = n / sv.count; // "2 roti", "4 idli"
    // "a little ghee" with no number = 1 tsp, size words only change real portions
    if (!(qty === null && SMALL.some((w) => has(t, w)) && /tsp|tbsp/.test(f.serving))) servings *= size;
    servings = Math.max(0.25, Math.round(servings * 4) / 4);
    out.push({ text: raw, food: f, key: foodKey(f), servings, guessed: qty === null && !unit });
  }
  // Tea/coffee already include milk and sugar.
  const drink = out.some((p) => p.food && /^(Tea|Coffee) \(milk/.test(p.food.name));
  return out.filter((p) => !(drink && p.food && (p.food.name === "Sugar" || p.food.name.startsWith("Milk")) && p.guessed));
}

export interface MealNote {
  tone: "good" | "add" | "watch";
  key: "balanced" | "protein" | "proteinGood" | "veg" | "fiber" | "teaIron" | "ironC" | "fried" | "sugar" | "big" | "cerealDal" | "calcium";
}

/** Looks at the whole meal together, like a dietitian would, and says what is good and what is missing. */
export function checkMeal(items: { food: Food; servings: number }[], dayKcal: number): MealNote[] {
  const notes: MealNote[] = [];
  if (!items.length) return notes;
  const sum = (i: number) => items.reduce((a, x) => a + x.food.n[i] * x.servings, 0);
  const kcal = sum(0), protein = sum(1), fiber = sum(4), iron = sum(5), vitC = sum(7), calcium = sum(6);
  const cats = new Set(items.map((x) => x.food.cat));
  const name = (re: RegExp) => items.some((x) => re.test(x.food.name));
  const isMeal = kcal >= 250;

  if (protein >= 15) notes.push({ tone: "good", key: "proteinGood" });
  else if (isMeal) notes.push({ tone: "add", key: "protein" });
  if (isMeal && !cats.has("veg") && !cats.has("fruit") && !name(/saag|palak|sabzi|salad/i)) notes.push({ tone: "add", key: "veg" });
  if (isMeal && fiber < 5) notes.push({ tone: "add", key: "fiber" });
  if (cats.has("grains") && !cats.has("dal") && !cats.has("dairy") && !cats.has("egg-meat") && isMeal) notes.push({ tone: "add", key: "cerealDal" });
  if (iron >= 4 && name(/^(Tea|Coffee)/)) notes.push({ tone: "watch", key: "teaIron" });
  else if (iron >= 4 && vitC < 15) notes.push({ tone: "add", key: "ironC" });
  if (calcium >= 300 && iron >= 4) notes.push({ tone: "watch", key: "calcium" });
  if (name(/Samosa|Pakora|Jalebi|chips|Tikki|Bhujia|Namkeen/i)) notes.push({ tone: "watch", key: "fried" });
  if (cats.has("sweets") || name(/Cold drink|Sugarcane|Lassi \(sweet/)) notes.push({ tone: "watch", key: "sugar" });
  if (kcal > dayKcal * 0.45) notes.push({ tone: "watch", key: "big" });
  if (isMeal && !notes.some((n) => n.tone !== "good")) notes.push({ tone: "good", key: "balanced" });
  return notes;
}
