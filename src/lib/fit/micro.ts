// Every vitamin and mineral an adult woman needs, with real daily numbers and the
// foods that actually carry them. No AI anywhere — this is a hand-checked table.
//
// Where the daily numbers come from, and why they differ:
//
//  • "icmr" — ICMR-NIN 2020, Nutrient Requirements for Indians, RDA for the adult
//    woman. These are the right numbers for her: they are set on Indian diets, where
//    iron and zinc come mostly from plants and are absorbed less well, which is why
//    the Indian iron figure (29 mg) is far above the American one (18 mg).
//    Pulled from the official brief note table "Table 4 (Females)".
//    Thiamine, riboflavin and niacin scale with how much you eat; the figures here
//    are the moderate-activity row.
//
//  • "nih" — the US Dietary Reference Intakes (National Academies, published by the
//    NIH Office of Dietary Supplements). Used only for the nutrients ICMR-NIN does
//    not publish a women's RDA for: vitamin E, vitamin K, B5, B7, phosphorus,
//    selenium, copper, manganese, chromium, choline and omega-3 ALA. Several of
//    these are an "Adequate Intake" (AI), not an RDA — meaning there was not enough
//    evidence to set a true requirement, so it is a best estimate. That is marked.
//
//  • "who" — World Health Organization guidelines, for potassium and sodium.
//
// Food lists are named foods, not computed, because the app's per-serving table only
// carries ten nutrients. Where a number IS carried, `tracked` links the nutrient to
// the live count, and the page then also shows the measured list.

import type { Micro } from "./plan";

export type NutGroup = "vitamin" | "mineral" | "other";
export type NutSrc = "icmr" | "nih" | "who" | "personal";

export interface FoodSrc {
  /** Short heading: "Seeds & nuts", "Vegetables", … */
  label: string;
  items: string[];
}

export interface NutInfo {
  key: string;
  name: string;
  also?: string; // other name people use
  group: NutGroup;
  unit: string;
  /** Adult woman's daily figure. null = it depends on her body, shown from her own targets. */
  rda: number | null;
  src: NutSrc;
  /** true when the figure is an Adequate Intake, not a true requirement. */
  ai?: boolean;
  /** Set when the app already counts this nutrient per serving. */
  tracked?: Micro;
  does: string;
  lack: string;
  absorb: string;
  block: string;
  best: FoodSrc[];
  note?: string;
}

export const NUTRIENTS_AZ: NutInfo[] = [
  // ------------------------------------------------------------------ vitamins
  {
    key: "vitA",
    name: "Vitamin A",
    also: "retinol / beta-carotene",
    group: "vitamin",
    unit: "µg RAE",
    rda: 840,
    src: "icmr",
    tracked: "vitA",
    does: "Eyes — especially seeing in dim light — plus skin repair and the lining of the nose, throat and gut that keeps infection out.",
    lack: "Trouble seeing in low light, dry or rough skin, dry eyes, catching infections often.",
    absorb: "Plant vitamin A (beta-carotene) needs fat to cross into the body, so cook carrots, saag and pumpkin with a little ghee or oil. Light cooking makes it easier to absorb than raw.",
    block: "Very low-fat eating. A raw salad with no oil gives up much of its vitamin A.",
    best: [
      { label: "Vegetables", items: ["Carrot", "Sarson da saag", "Spinach (palak)", "Methi leaves", "Pumpkin (kaddu)", "Sweet potato", "Red capsicum"] },
      { label: "Fruit", items: ["Mango", "Papaya", "Muskmelon"] },
      { label: "Dairy & eggs", items: ["Ghee", "Full-cream milk", "Butter", "Egg yolk", "Paneer"] },
    ],
    note: "Carotene from food is safe at any amount. Vitamin A capsules are not — high doses can harm the liver and a pregnancy. Never take one without a doctor.",
  },
  {
    key: "b1",
    name: "Vitamin B1",
    also: "thiamine",
    group: "vitamin",
    unit: "mg",
    rda: 1.7,
    src: "icmr",
    does: "Turns the carbohydrate you eat into usable energy, and keeps nerves working. The more rice and roti in the day, the more B1 the body uses.",
    lack: "Tiredness, poor appetite, pins and needles in hands or feet, low mood, calf pain.",
    absorb: "Whole grains, dals and nuts. Keep the dal water — it dissolves into cooking water.",
    block: "Polished white rice loses most of it. Heavy alcohol use strips it. Long boiling with the water thrown away.",
    best: [
      { label: "Grains", items: ["Whole wheat atta", "Brown rice", "Bajra", "Jowar", "Oats", "Dalia (broken wheat)"] },
      { label: "Dals & legumes", items: ["Rajma", "Chana (black and white)", "Masoor dal", "Moong dal", "Soy chunks"] },
      { label: "Seeds & nuts", items: ["Sunflower seeds", "Flaxseed (alsi)", "Peanuts", "Pistachios", "Til (sesame)"] },
    ],
  },
  {
    key: "b2",
    name: "Vitamin B2",
    also: "riboflavin",
    group: "vitamin",
    unit: "mg",
    rda: 2.4,
    src: "icmr",
    does: "Energy from food, healthy skin and the corners of the mouth, and it keeps vitamin B6 and folate working.",
    lack: "Cracks at the corners of the mouth, a sore red tongue, scaly skin around the nose, eyes sensitive to light.",
    absorb: "Milk, curd, eggs and green leaves. Spread across the day — the body stores very little.",
    block: "Sunlight destroys it, which is why milk in a clear bottle left out loses riboflavin. Keep milk covered and in the dark.",
    best: [
      { label: "Dairy & eggs", items: ["Milk", "Curd (dahi)", "Paneer", "Eggs"] },
      { label: "Vegetables", items: ["Spinach (palak)", "Methi", "Mushrooms", "Broccoli"] },
      { label: "Dals & legumes", items: ["Moong dal", "Chana dal", "Soy chunks"] },
      { label: "Seeds & nuts", items: ["Almonds", "Til (sesame)"] },
    ],
    note: "Of all the B vitamins, this is the one Indian vegetarian diets most often fall short on, because milk is usually the main source and one cup is not enough.",
  },
  {
    key: "b3",
    name: "Vitamin B3",
    also: "niacin",
    group: "vitamin",
    unit: "mg",
    rda: 14,
    src: "icmr",
    does: "Every cell uses it to release energy. Also involved in skin repair and in how the body handles cholesterol.",
    lack: "Rough darkened skin on sun-exposed areas, sore mouth, poor appetite, low mood, loose motions.",
    absorb: "The body can also make it from protein (tryptophan), so a diet with enough dal, milk and eggs covers part of the need on its own.",
    block: "A diet built mainly on maize (makki) without dal or milk — the niacin in maize is locked up unless the grain is treated with lime, which Indian cooking does not do.",
    best: [
      { label: "Dals & legumes", items: ["Peanuts (groundnut)", "Rajma", "Chana", "Moong dal", "Soy chunks"] },
      { label: "Grains", items: ["Whole wheat atta", "Bajra", "Brown rice", "Oats"] },
      { label: "Seeds & nuts", items: ["Sunflower seeds", "Peanut butter", "Til (sesame)"] },
      { label: "Dairy, eggs & fish", items: ["Milk", "Paneer", "Eggs", "Fish", "Chicken"] },
    ],
  },
  {
    key: "b5",
    name: "Vitamin B5",
    also: "pantothenic acid",
    group: "vitamin",
    unit: "mg",
    rda: 5,
    src: "nih",
    ai: true,
    does: "Part of how the body burns fat and makes hormones, including the stress hormone cortisol.",
    lack: "Genuinely rare — it is in almost every food. Shortage is mostly seen in severe malnutrition.",
    absorb: "Eating a mixed diet is enough. The name comes from the Greek for 'everywhere'.",
    block: "Heavy processing and refining removes some.",
    best: [
      { label: "Everyday foods", items: ["Curd (dahi)", "Milk", "Eggs", "Mushrooms", "Avocado"] },
      { label: "Dals & legumes", items: ["Chana", "Rajma", "Moong dal", "Peanuts"] },
      { label: "Grains", items: ["Oats", "Brown rice", "Whole wheat"] },
      { label: "Seeds & nuts", items: ["Sunflower seeds", "Cashews"] },
    ],
    note: "You almost certainly get enough. It is listed here so the A-to-Z is complete, not because it needs watching.",
  },
  {
    key: "b6",
    name: "Vitamin B6",
    also: "pyridoxine",
    group: "vitamin",
    unit: "mg",
    rda: 1.9,
    src: "icmr",
    does: "Builds the brain chemicals that steady mood and sleep (serotonin, GABA), helps make haemoglobin, and handles protein.",
    lack: "Low mood or irritability, cracked lips, a sore tongue, numb or tingling hands, anaemia that iron alone does not fix.",
    absorb: "Bananas, potatoes, chana, nuts and seeds. Light cooking keeps more of it.",
    block: "Long boiling and heavy processing. Some medicines, including isoniazid for TB, lower it.",
    best: [
      { label: "Fruit & vegetables", items: ["Banana", "Potato", "Sweet potato", "Spinach", "Avocado"] },
      { label: "Dals & legumes", items: ["Chana", "Rajma", "Soy chunks", "Peanuts"] },
      { label: "Seeds & nuts", items: ["Sunflower seeds", "Pistachios", "Walnuts"] },
      { label: "Grains", items: ["Oats", "Brown rice", "Whole wheat"] },
    ],
    note: "B6 is the one most often sold for PMS. Reviews find it may help PMS symptoms a little, but the evidence is weak and doses above 100 mg a day over months can damage nerves. Food first; a tablet only with a doctor.",
  },
  {
    key: "b7",
    name: "Vitamin B7",
    also: "biotin",
    group: "vitamin",
    unit: "µg",
    rda: 30,
    src: "nih",
    ai: true,
    does: "Works inside the cell on fat and protein. It is also the one sold everywhere for hair and nails.",
    lack: "Thinning hair, a scaly red rash around the eyes, nose and mouth. Real shortage is rare in people eating normally.",
    absorb: "Eggs (cooked), nuts, seeds, dals and milk. Gut bacteria make some as well.",
    block: "Raw egg white blocks it — the protein avidin grabs biotin. Cooked egg white does not.",
    best: [
      { label: "Eggs & dairy", items: ["Egg (cooked, with yolk)", "Milk", "Paneer"] },
      { label: "Seeds & nuts", items: ["Almonds", "Walnuts", "Peanuts", "Sunflower seeds"] },
      { label: "Dals & vegetables", items: ["Soy chunks", "Sweet potato", "Mushrooms", "Spinach"] },
    ],
    note: "Biotin tablets for hair are widely sold. Trials in people who are not deficient have not shown they grow hair, and high-dose biotin badly skews thyroid and heart blood tests — tell any lab if you take it. Hair fall in women is far more often low iron, low thyroid, or losing weight too fast.",
  },
  {
    key: "folate",
    name: "Folate",
    also: "vitamin B9",
    group: "vitamin",
    unit: "µg DFE",
    rda: 220,
    src: "icmr",
    tracked: "folate",
    does: "Makes new cells and new blood. Before and in early pregnancy it is what closes the baby's spine — which happens in the first weeks, often before anyone knows.",
    lack: "Tiredness, mouth ulcers, a smooth sore tongue, breathlessness, low mood.",
    absorb: "Fresh green leaves, dals and citrus. Steam or stir-fry instead of long boiling.",
    block: "Overcooking destroys half of it. Long storage of greens.",
    best: [
      { label: "Vegetables", items: ["Spinach (palak)", "Methi", "Sarson da saag", "Broccoli", "Beetroot", "Bhindi"] },
      { label: "Dals & legumes", items: ["Chana (chole)", "Rajma", "Masoor dal", "Moong dal", "Sprouts", "Besan"] },
      { label: "Fruit", items: ["Orange", "Papaya", "Avocado", "Banana"] },
      { label: "Seeds & nuts", items: ["Sunflower seeds", "Peanuts"] },
    ],
    note: "Any woman who could become pregnant is advised a 400 µg folic acid tablet daily, starting before conception — food alone is not counted on for this. That is a doctor's call, not an app's.",
  },
  {
    key: "b12",
    name: "Vitamin B12",
    also: "cobalamin",
    group: "vitamin",
    unit: "µg",
    rda: 2.2,
    src: "icmr",
    tracked: "b12",
    does: "Nerves, the covering that insulates them, and making red blood cells. Damage from long shortage can become permanent.",
    lack: "Tiredness that rest does not fix, pins and needles in hands and feet, poor memory or fogginess, a smooth sore tongue, pale skin, low mood.",
    absorb: "Only from animal foods and fortified foods — no plant makes it. Milk, curd, paneer, eggs. The stomach needs acid and a protein called intrinsic factor to take it in.",
    block: "Long-term acidity medicines (pantoprazole, omeprazole), metformin for diabetes, and age. A pure vegan diet gives essentially none.",
    best: [
      { label: "Dairy", items: ["Milk", "Curd (dahi)", "Paneer", "Cheese"] },
      { label: "Eggs & fish", items: ["Eggs", "Fish"] },
      { label: "Fortified", items: ["Fortified breakfast cereal", "Fortified soy or almond milk", "Nutritional yeast"] },
    ],
    note: "This is the single most common real deficiency in Indian vegetarians. It is a blood test (serum B12), it is cheap, and the fix is a tablet. Worth asking a doctor for once.",
  },
  {
    key: "vitC",
    name: "Vitamin C",
    also: "ascorbic acid",
    group: "vitamin",
    unit: "mg",
    rda: 65,
    src: "icmr",
    tracked: "vitC",
    does: "Builds collagen — skin, gums, blood vessel walls and the healing of wounds. And it is the thing that multiplies how much iron you take out of a plant meal.",
    lack: "Bleeding gums, bruising easily, slow healing, rough bumpy skin on the arms, feeling tired.",
    absorb: "Raw or barely cooked. Squeeze lemon at the end of cooking, not at the start.",
    block: "Heat, long boiling, reheating, and cut fruit left standing. Smoking raises the need sharply.",
    best: [
      { label: "Fruit", items: ["Amla (highest of all)", "Guava", "Orange", "Kinnow", "Lemon", "Kiwi", "Papaya", "Strawberry"] },
      { label: "Vegetables", items: ["Red and green capsicum", "Broccoli", "Cabbage", "Tomato", "Coriander leaves", "Green chilli"] },
    ],
    note: "The one rule worth remembering: put a vitamin C food in every iron meal. Lemon on the dal, tomato in the sabzi, amla or an orange after.",
  },
  {
    key: "vitD",
    name: "Vitamin D",
    also: "the sunshine vitamin",
    group: "vitamin",
    unit: "µg",
    rda: 15,
    src: "icmr",
    tracked: "vitD",
    does: "Lets the body actually absorb calcium — without it, calcium in food mostly passes through. Also muscle strength and immunity.",
    lack: "Aching bones and lower back, muscle weakness, tiredness, hair fall, feeling low in winter, frequent illness.",
    absorb: "Skin makes it from midday sun: roughly 20 minutes on face and forearms between 11 am and 3 pm, a few days a week. Food gives very little.",
    block: "Staying indoors, covering fully, full sunscreen always, glass windows (they block the rays that make it), darker skin needs longer, and pollution haze.",
    best: [
      { label: "Food (small amounts)", items: ["Egg yolk", "Fatty fish", "Mushrooms dried in the sun", "Fortified milk", "Fortified cereal"] },
      { label: "Free source", items: ["Midday sunlight, 20 min, arms and face uncovered"] },
    ],
    note: "ICMR-NIN sets 600 IU (15 µg) a day. Indian studies repeatedly find most women low anyway. This is one to test and treat with a doctor, not to guess — high-dose capsules sold over the counter can push calcium too high.",
  },
  {
    key: "vitE",
    name: "Vitamin E",
    also: "tocopherol",
    group: "vitamin",
    unit: "mg",
    rda: 15,
    src: "nih",
    does: "Protects cell walls and skin from damage, and keeps immune cells working. It is also the antioxidant actually present in food, as opposed to the ones sold in jars.",
    lack: "Very rare from diet. Seen in conditions where fat is not absorbed properly.",
    absorb: "It is fat-soluble, so it comes with oily foods anyway — seeds, nuts and cooking oil.",
    block: "Deep-frying the same oil over and over destroys it.",
    best: [
      { label: "Seeds & nuts", items: ["Sunflower seeds", "Almonds", "Peanuts", "Pumpkin seeds", "Hazelnuts"] },
      { label: "Oils", items: ["Sunflower oil", "Mustard oil", "Groundnut oil", "Olive oil"] },
      { label: "Vegetables & fruit", items: ["Spinach", "Broccoli", "Avocado", "Mango"] },
    ],
    note: "ICMR-NIN 2020 does not publish an Indian women's RDA for vitamin E, so the figure here is the US one.",
  },
  {
    key: "vitK",
    name: "Vitamin K",
    group: "vitamin",
    unit: "µg",
    rda: 90,
    src: "nih",
    ai: true,
    does: "Clotting — it is why a cut stops bleeding. Also directs calcium into bone.",
    lack: "Bruising easily, bleeding that takes long to stop, heavy periods in some cases.",
    absorb: "Dark green leaves, with a little fat. Gut bacteria make a second form.",
    block: "Long courses of antibiotics wipe out the gut bacteria that make some of it.",
    best: [
      { label: "Green leaves", items: ["Sarson da saag", "Spinach (palak)", "Methi", "Bathua", "Coriander", "Broccoli", "Cabbage"] },
      { label: "Other", items: ["Soybean oil", "Mustard oil", "Curd (dahi)"] },
    ],
    note: "If anyone in the family is on a blood thinner such as warfarin, green leaves have to stay steady day to day, not suddenly doubled. For her, with no such medicine, more greens is simply good.",
  },

  // ------------------------------------------------------------------ minerals
  {
    key: "iron",
    name: "Iron",
    group: "mineral",
    unit: "mg",
    rda: 29,
    src: "icmr",
    tracked: "iron",
    does: "Carries oxygen in the blood to every muscle and to the brain. Low iron is why a woman can feel exhausted, breathless on stairs, and foggy, with normal everything else.",
    lack: "Tiredness, breathlessness, pale inner eyelids, hair fall, brittle nails, headaches, cold hands and feet, craving ice or mud (pica), heavy periods making it worse each month.",
    absorb: "Vitamin C with the meal is the single biggest lever — lemon, amla, tomato, guava, orange. Soaking and sprouting dals helps. Cooking in an iron kadhai adds some. Fermented foods (idli, dosa, dhokla) absorb better.",
    block: "Tea and coffee within an hour of a meal — tannins can cut absorption badly. A large glass of milk in the same meal. Calcium tablets with the iron tablet. Unsoaked bran and whole grains (phytates).",
    best: [
      { label: "Dals & legumes", items: ["Kala chana", "Rajma", "Soy chunks", "Masoor dal", "Chana dal", "Sprouts"] },
      { label: "Seeds & nuts", items: ["Pumpkin seeds", "Til (sesame)", "Flaxseed", "Cashews", "Pistachios"] },
      { label: "Vegetables", items: ["Spinach (cooked)", "Bathua", "Beetroot leaves", "Methi", "Sarson da saag"] },
      { label: "Other", items: ["Jaggery (gur)", "Dark chocolate 70%", "Dried apricots", "Raisins", "Dates"] },
      { label: "Non-veg", items: ["Mutton", "Chicken liver", "Fish"] },
    ],
    note: "India sets 29 mg where America sets 18 mg, because plant iron is absorbed far less well. That is why the app's iron bar looks hard to fill — it is meant to.",
  },
  {
    key: "calcium",
    name: "Calcium",
    group: "mineral",
    unit: "mg",
    rda: 1000,
    src: "icmr",
    tracked: "calcium",
    does: "Bone and teeth, and also every muscle contraction and heartbeat. Bone mass is built until about age 30 and then only maintained — what goes in now decides what is there at 60.",
    lack: "Muscle cramps, twitching eyelids, numb or tingling fingers, weak nails, and over years, thinning bones with no symptoms at all until a fracture.",
    absorb: "Needs vitamin D to cross from gut to blood. Spread it over the day — the body takes in only about 500 mg at a time. Weight-bearing exercise is what makes bone use it.",
    block: "Spinach's oxalates lock up nearly all of spinach's own calcium — it is a poor calcium source despite the reputation. Very high salt and lots of caffeine push a little out in urine.",
    best: [
      { label: "Dairy", items: ["Milk", "Curd (dahi)", "Paneer", "Chaas", "Cheese"] },
      { label: "Seeds & nuts", items: ["Til (sesame) — the richest plant source", "Chia seeds", "Almonds", "Til chikki / gajak"] },
      { label: "Vegetables", items: ["Ragi (nachni) flour", "Sarson da saag", "Methi", "Bathua", "Bhindi", "Broccoli"] },
      { label: "Other", items: ["Tofu set with calcium", "Fortified soy milk", "Small fish eaten with bones"] },
    ],
    note: "Til and ragi are the two plant foods that genuinely rival milk for calcium. A spoon of til in winter food is a real habit, not a health fad.",
  },
  {
    key: "magnesium",
    name: "Magnesium",
    group: "mineral",
    unit: "mg",
    rda: 370,
    src: "icmr",
    tracked: "magnesium",
    does: "Over 300 jobs — muscle relaxing after it contracts, nerve calm, blood sugar handling, and bone. Roughly half of it sits in the skeleton.",
    lack: "Muscle cramps and night calf cramps, twitching eyelid, restless legs, poor sleep, headaches, feeling wired but tired.",
    absorb: "Seeds, nuts, whole grains, dark chocolate, green leaves. Soaking nuts and seeds helps.",
    block: "A diet mostly of refined flour, polished rice and sugar — refining strips most of it. Heavy alcohol.",
    best: [
      { label: "Seeds & nuts", items: ["Pumpkin seeds — the single best", "Sunflower seeds", "Flaxseed", "Almonds", "Cashews", "Peanuts"] },
      { label: "Grains", items: ["Bajra", "Jowar", "Brown rice", "Oats", "Quinoa", "Whole wheat"] },
      { label: "Dals & vegetables", items: ["Rajma", "Chana", "Soy chunks", "Spinach", "Bhindi"] },
      { label: "Other", items: ["Dark chocolate 70%", "Banana", "Coconut water"] },
    ],
    note: "Magnesium is sold hard for period cramps and sleep. Small trials suggest it may help cramps; the evidence is thin and not settled. Pumpkin seeds daily cost nothing and are worth trying before a supplement.",
  },
  {
    key: "zinc",
    name: "Zinc",
    group: "mineral",
    unit: "mg",
    rda: 13,
    src: "icmr",
    tracked: "zinc",
    does: "Wound healing, skin repair, immunity, taste and smell, and hormone balance. Skin that heals slowly or marks easily often traces back here.",
    lack: "Acne that lingers, slow-healing cuts, hair fall, white spots on nails, frequent colds, dulled taste.",
    absorb: "Soaking and sprouting dals, and fermenting (idli, dosa, dhokla), release a lot more of it. Protein in the same meal helps.",
    block: "Phytates in unsoaked whole grains, bran and dals bind it. High-dose iron tablets taken at the same moment compete.",
    best: [
      { label: "Seeds & nuts", items: ["Pumpkin seeds", "Til (sesame)", "Cashews", "Almonds", "Peanuts"] },
      { label: "Dals & legumes", items: ["Kala chana", "Rajma", "Soy chunks", "Chana dal", "Sprouts"] },
      { label: "Dairy & eggs", items: ["Paneer", "Curd", "Milk", "Eggs"] },
      { label: "Grains", items: ["Whole wheat", "Oats", "Quinoa"] },
    ],
    note: "Zinc is often sold for acne. Some trials show a modest effect at doses well above the daily need, but long high-dose zinc causes copper deficiency. Food level, yes; a long course of tablets, only with a doctor.",
  },
  {
    key: "potassium",
    name: "Potassium",
    group: "mineral",
    unit: "mg",
    rda: 3500,
    src: "who",
    tracked: "potassium",
    does: "Balances sodium and keeps blood pressure down, and lets muscles contract properly. Most people get far too little of it and far too much salt.",
    lack: "Muscle weakness and cramps, tiredness, palpitations, constipation. Blood pressure creeping up.",
    absorb: "Fruit, vegetables, dals and curd — it is simply everywhere in unprocessed food. No special trick.",
    block: "A diet of packaged and restaurant food, which is high in sodium and low in potassium.",
    best: [
      { label: "Fruit", items: ["Banana", "Coconut water", "Papaya", "Orange", "Chikoo", "Dates", "Raisins"] },
      { label: "Vegetables", items: ["Potato (with skin)", "Sweet potato", "Spinach", "Tomato", "Lauki", "Beetroot"] },
      { label: "Dals & legumes", items: ["Rajma", "Soy chunks", "Chana", "Moong dal"] },
      { label: "Other", items: ["Curd", "Milk", "Almonds", "Pumpkin seeds"] },
    ],
    note: "Anyone with kidney disease must NOT push potassium — for them the advice is the opposite. For a healthy woman, more is better.",
  },
  {
    key: "sodium",
    name: "Sodium",
    also: "salt",
    group: "mineral",
    unit: "mg",
    rda: 2000,
    src: "who",
    does: "Needed in small amounts for fluid balance and nerves. The problem is never getting enough — it is getting far too much.",
    lack: "Almost never an issue, except with heavy sweating or vomiting for days.",
    absorb: "— the point here is the opposite: how to take in less.",
    block: "Cut the obvious ones: namkeen, papad, pickle, instant noodles, packet soups, sauces, restaurant food, and the salt shaker at the table. Taste before adding.",
    best: [
      { label: "Where most of it hides", items: ["Pickle (achar)", "Papad", "Namkeen and bhujia", "Instant noodles", "Bread and biscuits", "Sauces and ketchup", "Restaurant and packet food"] },
    ],
    note: "WHO says under 2000 mg sodium a day — about 5 g of salt, one level teaspoon, counting all of it, cooking included. Indian intake averages roughly double. This is the one number on this page you want to stay BELOW.",
  },
  {
    key: "iodine",
    name: "Iodine",
    group: "mineral",
    unit: "µg",
    rda: 150,
    src: "icmr",
    does: "The thyroid gland uses it to make the hormone that sets the speed of everything — energy, weight, body heat, periods, mood.",
    lack: "Tiredness, weight gain, feeling cold, dry skin, hair fall, irregular or heavy periods, a swelling at the front of the neck (goitre).",
    absorb: "Iodised salt is the reason goitre became rare in India. Store it closed and dry; add it late in cooking, as high heat drives iodine off.",
    block: "Raw cabbage, cauliflower and mustard greens eaten in very large daily amounts can interfere — cooking removes this, and normal portions are not a problem.",
    best: [
      { label: "Everyday", items: ["Iodised salt", "Milk and curd", "Eggs"] },
      { label: "Other", items: ["Fish and seafood", "Seaweed (very rich — small amounts only)"] },
    ],
    note: "Use iodised salt — but still keep total salt under a teaspoon a day. Both rules hold at once.",
  },
  {
    key: "phosphorus",
    name: "Phosphorus",
    group: "mineral",
    unit: "mg",
    rda: 700,
    src: "nih",
    does: "Pairs with calcium in bone and teeth, and is part of the molecule every cell uses for energy.",
    lack: "Very rare from food. It is in nearly every protein food.",
    absorb: "Dairy, dals, nuts, seeds and whole grains.",
    block: "Phytates reduce it a little from grains.",
    best: [
      { label: "Dairy & eggs", items: ["Milk", "Curd", "Paneer", "Eggs"] },
      { label: "Dals & seeds", items: ["Rajma", "Chana", "Pumpkin seeds", "Sunflower seeds", "Almonds"] },
      { label: "Grains", items: ["Whole wheat", "Oats", "Brown rice"] },
    ],
    note: "The real caution is the opposite way round: cola drinks carry phosphoric acid, and a lot of cola alongside too little milk is linked with weaker bones in young women.",
  },
  {
    key: "selenium",
    name: "Selenium",
    group: "mineral",
    unit: "µg",
    rda: 55,
    src: "nih",
    does: "Protects cells from damage and is needed to turn thyroid hormone into its active form. Thyroid and selenium are closely tied.",
    lack: "Rare, but low levels are linked with thyroid problems and poor immunity.",
    absorb: "Depends heavily on the soil the food grew in, so amounts vary across India.",
    block: "Nothing in ordinary eating.",
    best: [
      { label: "Seeds & nuts", items: ["Brazil nuts — 1-2 covers a whole day", "Sunflower seeds", "Cashews"] },
      { label: "Grains & dals", items: ["Whole wheat", "Brown rice", "Rajma", "Chana"] },
      { label: "Dairy, eggs & fish", items: ["Eggs", "Milk", "Fish"] },
    ],
    note: "Brazil nuts are so concentrated that more than 3-4 a day can tip into too much. One or two is the dose.",
  },
  {
    key: "copper",
    name: "Copper",
    group: "mineral",
    unit: "µg",
    rda: 900,
    src: "nih",
    does: "Works with iron to make red blood cells, builds connective tissue, and makes the pigment in hair and skin.",
    lack: "Anaemia that iron does not fix, pale skin, early greying, weak bones, low white cells.",
    absorb: "Seeds, nuts, dals and dark chocolate. Drinking water stored overnight in a copper vessel adds a little.",
    block: "Long high-dose zinc supplements are the main cause of copper deficiency — one more reason not to take zinc tablets for months on your own.",
    best: [
      { label: "Seeds & nuts", items: ["Cashews", "Sunflower seeds", "Til (sesame)", "Almonds", "Walnuts"] },
      { label: "Dals & other", items: ["Chana", "Rajma", "Soy chunks", "Dark chocolate 70%", "Mushrooms"] },
    ],
  },
  {
    key: "manganese",
    name: "Manganese",
    group: "mineral",
    unit: "mg",
    rda: 1.8,
    src: "nih",
    ai: true,
    does: "Bone formation, wound healing, and the enzymes that handle carbohydrate and cholesterol.",
    lack: "Rare in people eating whole grains and dals.",
    absorb: "Whole grains, nuts, leafy greens, tea.",
    block: "Very high iron or calcium intake at the same meal reduces it slightly.",
    best: [
      { label: "Grains", items: ["Whole wheat", "Brown rice", "Oats", "Bajra", "Quinoa"] },
      { label: "Seeds, nuts & dals", items: ["Almonds", "Pumpkin seeds", "Peanuts", "Chana", "Rajma"] },
      { label: "Other", items: ["Pineapple", "Spinach", "Tea"] },
    ],
  },
  {
    key: "chromium",
    name: "Chromium",
    group: "mineral",
    unit: "µg",
    rda: 25,
    src: "nih",
    ai: true,
    does: "Helps insulin do its job of moving sugar out of blood and into cells.",
    lack: "Hard to detect; there is no good routine test.",
    absorb: "Whole grains, broccoli, nuts, dals.",
    block: "Refined flour and sugar are low in it while raising the need.",
    best: [
      { label: "Everyday", items: ["Broccoli", "Whole wheat", "Oats", "Potato", "Green beans", "Chana", "Grapes", "Apple"] },
    ],
    note: "Chromium is sold hard for PCOS and weight loss. Reviews find at best a small, uncertain effect on blood sugar and none worth it for weight. Not a shortcut.",
  },

  // ------------------------------------------------------------------ other
  {
    key: "protein",
    name: "Protein",
    group: "other",
    unit: "g",
    rda: null,
    src: "personal",
    does: "Builds and repairs muscle, skin, hair and nails, makes enzymes and hormones, and keeps you full so you eat less without trying.",
    lack: "Losing muscle rather than fat while dieting, hair fall, slow recovery after workouts, always hungry, weak nails.",
    absorb: "Spread it: roughly 20-30 g at each of three or four meals works better for muscle than one big protein meal. Pair dal with a grain (dal-chawal, roti-dal) to make the protein complete.",
    block: "Nothing blocks it — the issue is simply that Indian vegetarian days often land near 35-45 g when 70-90 g is the target.",
    best: [
      { label: "Dals & legumes", items: ["Soy chunks (the highest)", "Rajma", "Kala chana", "Chana dal", "Moong dal", "Sprouts", "Besan"] },
      { label: "Dairy & eggs", items: ["Paneer", "Greek yogurt", "Curd", "Milk", "Eggs", "Whey protein"] },
      { label: "Seeds & nuts", items: ["Peanuts", "Pumpkin seeds", "Almonds", "Peanut butter"] },
      { label: "Grains", items: ["Quinoa", "Oats", "Whole wheat", "Bajra"] },
    ],
    note: "Your own daily target is set from your weight and goal, so it is shown here instead of a fixed number.",
  },
  {
    key: "fiber",
    name: "Fibre",
    group: "other",
    unit: "g",
    rda: null,
    src: "personal",
    does: "Keeps motions regular, feeds the gut bacteria, slows sugar going into the blood, pulls cholesterol out, and keeps you full. In PCOS it is one of the most useful single changes.",
    lack: "Constipation, hard stools, hunger soon after eating, sugar spikes and crashes.",
    absorb: "Raise it slowly over two weeks and drink more water with it, or it causes gas and bloating.",
    block: "Peeling fruit, juicing instead of eating, and refined flour (maida) — which is fibre removed on purpose.",
    best: [
      { label: "Dals & legumes", items: ["Rajma", "Kala chana", "Chole", "Sprouts", "Whole moong"] },
      { label: "Seeds", items: ["Flaxseed (alsi)", "Chia seeds", "Isabgol (psyllium)", "Sunflower seeds"] },
      { label: "Grains", items: ["Oats", "Bajra", "Jowar", "Dalia", "Brown rice", "Whole wheat with the bran"] },
      { label: "Fruit & vegetables", items: ["Guava", "Pear with skin", "Apple with skin", "Bhindi", "Carrot", "Green peas", "All green leaves"] },
    ],
  },
  {
    key: "omega3",
    name: "Omega-3 fat",
    also: "ALA / EPA / DHA",
    group: "other",
    unit: "g ALA",
    rda: 1.1,
    src: "nih",
    ai: true,
    does: "Settles inflammation, supports brain and eye, keeps triglycerides down. Indian diets are heavy in omega-6 (sunflower, refined oils) and short on omega-3 — that imbalance is the issue, not omega-3 alone.",
    lack: "Dry skin and eyes, rough patches on the arms, poor concentration, aching joints.",
    absorb: "Flaxseed must be ground, not whole — whole seeds pass straight through. Grind a week's worth and keep it in the fridge.",
    block: "Heat and light turn these fats rancid, so do not deep-fry with flax oil and do not store ground flax on the counter.",
    best: [
      { label: "Seeds", items: ["Ground flaxseed (alsi) — 1 tbsp covers the day", "Chia seeds", "Hemp seeds"] },
      { label: "Nuts & oils", items: ["Walnuts", "Mustard oil", "Soybean oil"] },
      { label: "Non-veg", items: ["Fish — the only direct source of EPA and DHA"] },
    ],
    note: "The body turns plant omega-3 (ALA) into the useful forms (EPA, DHA) only poorly — a few per cent. A vegetarian who wants those can use an algae-based supplement; that is a doctor's call.",
  },
  {
    key: "choline",
    name: "Choline",
    group: "other",
    unit: "mg",
    rda: 425,
    src: "nih",
    ai: true,
    does: "Builds cell walls and the chemical nerves use to talk (acetylcholine); the liver needs it to move fat out. Important in pregnancy for the baby's brain.",
    lack: "Fat building up in the liver, muscle damage. Most people fall short of the figure without obvious symptoms.",
    absorb: "Eggs are far and away the easiest source — one yolk gives about a third of the day.",
    block: "Nothing in particular.",
    best: [
      { label: "Eggs & dairy", items: ["Egg yolk", "Milk", "Paneer", "Curd"] },
      { label: "Plant sources", items: ["Soy chunks", "Rajma", "Chana", "Peanuts", "Broccoli", "Cauliflower", "Mushrooms", "Quinoa"] },
    ],
    note: "Vegetarian diets land low on choline because the top sources are eggs and liver. Soy, rajma and cruciferous vegetables are the plant route.",
  },
  {
    key: "water",
    name: "Water",
    group: "other",
    unit: "ml",
    rda: null,
    src: "personal",
    does: "Everything. Carries nutrients, cushions joints, controls body temperature, and keeps the kidneys clearing waste. Even mild shortage shows up as a headache and poor concentration before thirst does.",
    lack: "Dark yellow urine, headache, dry mouth, constipation, tiredness in the afternoon, dizzy on standing.",
    absorb: "Sip through the day rather than a litre at once. Count milk, chaas, nimbu pani, coconut water and the water in dal and sabzi.",
    block: "A lot of caffeine and salty packaged food push water out.",
    best: [
      { label: "Best", items: ["Plain water", "Nimbu pani without sugar", "Chaas (buttermilk)", "Coconut water"] },
      { label: "Water-rich foods", items: ["Cucumber", "Watermelon", "Lauki", "Tomato", "Orange", "Curd"] },
    ],
    note: "The simplest check there is: pale straw-coloured urine means enough; dark yellow means drink more. Your own target is set from your weight.",
  },
];

export const NUT_MAP = new Map(NUTRIENTS_AZ.map((n) => [n.key, n]));
export const nutsOf = (g: NutGroup) => NUTRIENTS_AZ.filter((n) => n.group === g);

export const SRC_LABEL: Record<NutSrc, string> = {
  icmr: "ICMR-NIN 2020, adult woman",
  nih: "US Dietary Reference Intakes (NIH ODS)",
  who: "World Health Organization",
  personal: "Set from your own body and goal",
};
