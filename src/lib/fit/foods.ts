// Approximate nutrition per serving, from standard food tables (IFCT 2017 / USDA).
// Home-cooked dishes vary; values are estimates. No AI.
export type FoodCat = "grains" | "dal" | "veg" | "fruit" | "dairy" | "egg-meat" | "nuts" | "snacks" | "drinks" | "sweets";

/** Order of numbers in `n`. */
export const NUTRIENTS = ["kcal", "protein", "carbs", "fat", "fiber", "iron", "calcium", "vitC", "vitA", "folate", "b12", "vitD", "magnesium", "potassium", "zinc"] as const;
// units:                  kcal    g          g        g      g        mg      mg         mg      µg RAE  µg DFE    µg     µg      mg           mg           mg

export interface Food {
  name: string;      // English name, Indian dish names welcome: "Roti (wheat, plain)", "Dal tadka (toor)"
  serving: string;   // human serving: "1 medium (40 g)", "1 katori (150 g)", "1 glass (250 ml)"
  cat: FoodCat;
  diet: "veg" | "egg" | "nonveg"; // veg includes dairy
  n: [number, number, number, number, number, number, number, number, number, number, number, number, number, number, number];
}

export const FOODS: Food[] = [
  // ---------- grains ----------
  //                                                                                           kcal  prot  carb  fat   fib  iron  Ca   vitC vitA fol  b12  vitD  Mg   K    Zn
  { name: "Roti (wheat, plain)", serving: "1 medium (40 g)", cat: "grains", diet: "veg", n: [104, 3.6, 21, 0.6, 3.2, 1.2, 12, 0, 0, 11, 0, 0, 37, 95, 0.8] },
  { name: "Phulka", serving: "1 small (30 g)", cat: "grains", diet: "veg", n: [80, 2.7, 16, 0.4, 2.4, 0.9, 9, 0, 0, 8, 0, 0, 28, 70, 0.6] },
  { name: "Paratha (plain, with ghee)", serving: "1 medium (80 g)", cat: "grains", diet: "veg", n: [260, 5.5, 34, 11, 4.5, 1.8, 18, 0, 30, 15, 0, 0, 50, 130, 1.1] },
  { name: "Aloo paratha", serving: "1 medium (120 g)", cat: "grains", diet: "veg", n: [290, 6, 40, 11.5, 4.5, 1.9, 22, 6, 25, 20, 0, 0, 50, 300, 1.1] },
  { name: "Gobhi paratha", serving: "1 medium (110 g)", cat: "grains", diet: "veg", n: [260, 6, 34, 11, 5, 1.8, 30, 15, 25, 30, 0, 0, 48, 220, 1] },
  { name: "Missi roti", serving: "1 medium (60 g)", cat: "grains", diet: "veg", n: [180, 7.5, 28, 4.5, 5, 2.2, 30, 1, 5, 40, 0, 0, 55, 220, 1.3] },
  { name: "Makki di roti", serving: "1 medium (70 g)", cat: "grains", diet: "veg", n: [185, 4.5, 36, 2.5, 4, 1.2, 6, 0, 6, 15, 0, 0, 60, 150, 1] },
  { name: "Bajra roti", serving: "1 medium (60 g)", cat: "grains", diet: "veg", n: [165, 5, 30, 2.4, 5, 2.8, 12, 0, 0, 16, 0, 0, 55, 140, 1.2] },
  { name: "Naan (plain)", serving: "1 piece (90 g)", cat: "grains", diet: "veg", n: [260, 8, 45, 5, 2, 1, 50, 0, 5, 30, 0.1, 0, 20, 110, 0.7] },
  { name: "White rice (cooked)", serving: "1 katori (150 g)", cat: "grains", diet: "veg", n: [195, 4, 42, 0.4, 0.6, 0.3, 15, 0, 0, 5, 0, 0, 18, 52, 0.7] },
  { name: "Brown rice (cooked)", serving: "1 katori (150 g)", cat: "grains", diet: "veg", n: [185, 4, 39, 1.4, 2.7, 0.6, 15, 0, 0, 6, 0, 0, 60, 65, 1] },
  { name: "Jeera rice", serving: "1 katori (150 g)", cat: "grains", diet: "veg", n: [230, 4, 42, 5, 1, 0.8, 25, 0, 10, 5, 0, 0, 22, 60, 0.7] },
  { name: "Veg pulao", serving: "1 katori (150 g)", cat: "grains", diet: "veg", n: [240, 5, 40, 7, 2, 1, 25, 5, 80, 15, 0, 0, 25, 140, 0.8] },
  { name: "Poha", serving: "1 plate (150 g)", cat: "grains", diet: "veg", n: [250, 5, 40, 8, 2, 2.5, 20, 8, 20, 15, 0, 0, 30, 180, 0.8] },
  { name: "Upma (sooji)", serving: "1 plate (150 g)", cat: "grains", diet: "veg", n: [250, 6, 36, 9, 2.5, 1.2, 20, 4, 20, 25, 0, 0, 25, 120, 0.7] },
  { name: "Oats porridge (with toned milk)", serving: "1 bowl (40 g oats + 200 ml milk)", cat: "grains", diet: "veg", n: [270, 11.5, 37, 8.5, 4, 1.8, 260, 1, 60, 25, 0.8, 0.1, 75, 450, 2.3] },
  { name: "Muesli (with milk)", serving: "1 bowl (40 g + 150 ml milk)", cat: "grains", diet: "veg", n: [240, 8.5, 38, 6, 3.5, 2.5, 200, 1, 40, 20, 0.6, 0.1, 50, 400, 1.6] },
  { name: "Dalia (vegetable, salted)", serving: "1 katori (150 g)", cat: "grains", diet: "veg", n: [160, 5, 30, 2.5, 4.5, 1.5, 20, 4, 40, 20, 0, 0, 45, 180, 1.1] },
  { name: "Idli", serving: "2 pieces (80 g)", cat: "grains", diet: "veg", n: [120, 4, 25, 0.4, 1.2, 0.6, 10, 0, 0, 10, 0, 0, 15, 50, 0.4] },
  { name: "Plain dosa", serving: "1 medium (80 g)", cat: "grains", diet: "veg", n: [170, 4, 29, 4, 1, 0.8, 12, 0, 0, 12, 0, 0, 18, 70, 0.5] },
  { name: "Masala dosa", serving: "1 with filling (200 g)", cat: "grains", diet: "veg", n: [380, 7, 55, 14, 4, 1.8, 35, 10, 15, 30, 0, 0, 40, 420, 1] },
  { name: "Bread (white)", serving: "1 slice (25 g)", cat: "grains", diet: "veg", n: [67, 2.2, 12.5, 0.8, 0.6, 0.6, 15, 0, 0, 10, 0, 0, 6, 30, 0.2] },
  { name: "Bread (brown)", serving: "1 slice (25 g)", cat: "grains", diet: "veg", n: [65, 2.5, 11.5, 0.9, 1.5, 0.8, 18, 0, 0, 12, 0, 0, 18, 55, 0.4] },
  { name: "Khichdi (moong dal + rice)", serving: "1 katori (200 g)", cat: "grains", diet: "veg", n: [240, 8.5, 40, 5, 3.5, 1.8, 30, 1, 10, 50, 0, 0, 50, 250, 1.2] },
  { name: "Besan chilla", serving: "1 medium (80 g)", cat: "grains", diet: "veg", n: [160, 7.5, 18, 6.5, 3.5, 1.9, 25, 6, 25, 120, 0, 0, 50, 260, 1] },
  { name: "Moong dal chilla", serving: "1 medium (80 g)", cat: "grains", diet: "veg", n: [150, 8, 18, 5, 3, 1.6, 30, 5, 20, 120, 0, 0, 55, 320, 0.9] },
  { name: "Quinoa (cooked)", serving: "1 katori (150 g)", cat: "grains", diet: "veg", n: [180, 6.6, 32, 2.9, 4.2, 2.2, 25, 0, 0, 63, 0, 0, 96, 260, 1.6] },

  // ---------- dal & legumes ----------
  { name: "Dal tadka (toor)", serving: "1 katori (150 g)", cat: "dal", diet: "veg", n: [170, 9, 22, 5, 4.5, 1.8, 35, 3, 10, 70, 0, 0, 50, 380, 1.2] },
  { name: "Moong dal (yellow)", serving: "1 katori (150 g)", cat: "dal", diet: "veg", n: [150, 9, 20, 4, 3.5, 1.6, 30, 2, 5, 80, 0, 0, 50, 350, 1] },
  { name: "Masoor dal", serving: "1 katori (150 g)", cat: "dal", diet: "veg", n: [160, 9.5, 21, 4.5, 4, 2.5, 25, 2, 10, 90, 0, 0, 40, 330, 1.3] },
  { name: "Chana dal", serving: "1 katori (150 g)", cat: "dal", diet: "veg", n: [190, 10, 25, 5, 6, 2.2, 40, 2, 15, 80, 0, 0, 55, 380, 1.5] },
  { name: "Dal makhani", serving: "1 katori (150 g)", cat: "dal", diet: "veg", n: [260, 10, 24, 14, 7, 2.5, 70, 2, 60, 70, 0.1, 0, 70, 450, 1.5] },
  { name: "Rajma (curry)", serving: "1 katori (150 g)", cat: "dal", diet: "veg", n: [210, 10, 28, 6, 8, 2.8, 60, 3, 20, 110, 0, 0, 60, 520, 1.3] },
  { name: "Chole (chickpea curry)", serving: "1 katori (150 g)", cat: "dal", diet: "veg", n: [240, 10, 30, 8.5, 8, 3, 60, 4, 20, 140, 0, 0, 55, 420, 1.6] },
  { name: "Kadhi pakora", serving: "1 katori (150 g)", cat: "dal", diet: "veg", n: [220, 7, 18, 13, 2, 1.2, 150, 2, 30, 50, 0.3, 0, 30, 260, 0.8] },
  { name: "Sambar", serving: "1 katori (150 g)", cat: "dal", diet: "veg", n: [130, 6, 18, 4, 4.5, 1.5, 45, 10, 60, 50, 0, 0, 35, 350, 0.8] },
  { name: "Sprouts salad (moong/chana)", serving: "1 katori (100 g)", cat: "dal", diet: "veg", n: [110, 7.5, 17, 1.2, 4.5, 2, 30, 15, 15, 90, 0, 0, 40, 300, 1] },
  { name: "Soy chunks curry", serving: "1 katori (150 g, 30 g dry chunks)", cat: "dal", diet: "veg", n: [190, 16, 14, 7, 4.5, 3.2, 100, 5, 30, 100, 0, 0, 85, 720, 1.5] },
  { name: "Kala chana (black chickpea)", serving: "1 katori (150 g)", cat: "dal", diet: "veg", n: [210, 11, 31, 4.5, 9, 3.2, 70, 2, 5, 150, 0, 0, 60, 400, 1.8] },

  // ---------- vegetables ----------
  { name: "Palak paneer", serving: "1 katori (150 g)", cat: "veg", diet: "veg", n: [250, 12, 9, 18, 3, 2.8, 300, 15, 450, 120, 0.3, 0.1, 70, 450, 1.5] },
  { name: "Sarson da saag", serving: "1 katori (150 g)", cat: "veg", diet: "veg", n: [200, 5, 12, 13, 5, 3, 200, 30, 400, 120, 0, 0, 40, 450, 0.8] },
  { name: "Aloo gobi", serving: "1 katori (150 g)", cat: "veg", diet: "veg", n: [170, 3.5, 20, 8.5, 4, 1, 30, 40, 10, 50, 0, 0, 25, 450, 0.5] },
  { name: "Bhindi masala", serving: "1 katori (150 g)", cat: "veg", diet: "veg", n: [150, 3, 13, 10, 5, 0.9, 100, 15, 25, 70, 0, 0, 55, 350, 0.7] },
  { name: "Baingan bharta", serving: "1 katori (150 g)", cat: "veg", diet: "veg", n: [140, 2.5, 13, 9, 5, 0.8, 25, 8, 30, 30, 0, 0, 25, 380, 0.3] },
  { name: "Mixed veg sabzi", serving: "1 katori (150 g)", cat: "veg", diet: "veg", n: [150, 4, 15, 8.5, 4.5, 1.1, 45, 20, 250, 40, 0, 0, 30, 350, 0.6] },
  { name: "Matar paneer", serving: "1 katori (150 g)", cat: "veg", diet: "veg", n: [280, 12, 15, 19, 4.5, 1.5, 250, 12, 100, 40, 0.3, 0.1, 40, 280, 1.5] },
  { name: "Paneer bhurji", serving: "1 katori (100 g)", cat: "veg", diet: "veg", n: [260, 14, 6, 20, 1, 0.8, 330, 8, 120, 25, 0.4, 0.1, 25, 180, 1.6] },
  { name: "Aloo sabzi (dry)", serving: "1 katori (150 g)", cat: "veg", diet: "veg", n: [180, 2.8, 25, 8, 3, 1, 15, 15, 10, 20, 0, 0, 30, 550, 0.4] },
  { name: "Lauki sabzi", serving: "1 katori (150 g)", cat: "veg", diet: "veg", n: [80, 1.5, 8, 5, 2.5, 0.4, 30, 12, 5, 12, 0, 0, 18, 230, 0.3] },
  { name: "Tinda sabzi", serving: "1 katori (150 g)", cat: "veg", diet: "veg", n: [85, 2, 8, 5, 2.5, 0.8, 35, 15, 10, 20, 0, 0, 20, 200, 0.3] },
  { name: "Cucumber raita", serving: "1 katori (100 g)", cat: "veg", diet: "veg", n: [60, 3.2, 5, 3, 0.5, 0.1, 110, 2, 25, 10, 0.2, 0, 12, 180, 0.4] },
  { name: "Green salad (cucumber, tomato, onion, carrot)", serving: "1 plate (100 g)", cat: "veg", diet: "veg", n: [25, 1, 5, 0.2, 1.7, 0.4, 20, 12, 200, 20, 0, 0, 12, 220, 0.2] },
  { name: "Spinach (boiled)", serving: "1 katori (100 g)", cat: "veg", diet: "veg", n: [23, 3, 3.8, 0.3, 2.4, 3.6, 136, 10, 524, 146, 0, 0, 87, 466, 0.8] },
  { name: "Broccoli (steamed)", serving: "1 katori (100 g)", cat: "veg", diet: "veg", n: [35, 2.4, 7.2, 0.4, 3.3, 0.7, 40, 65, 77, 108, 0, 0, 21, 293, 0.5] },
  { name: "Carrot (raw)", serving: "1 medium (60 g)", cat: "veg", diet: "veg", n: [25, 0.6, 5.8, 0.1, 1.7, 0.2, 20, 3.5, 500, 11, 0, 0, 7, 190, 0.1] },
  { name: "Beetroot (raw)", serving: "1 medium (100 g)", cat: "veg", diet: "veg", n: [43, 1.6, 9.6, 0.2, 2.8, 0.8, 16, 4.9, 2, 109, 0, 0, 23, 325, 0.4] },
  { name: "Tomato (raw)", serving: "1 medium (100 g)", cat: "veg", diet: "veg", n: [18, 0.9, 3.9, 0.2, 1.2, 0.3, 10, 14, 42, 15, 0, 0, 11, 237, 0.2] },
  { name: "Mushrooms (sauteed)", serving: "1 katori (100 g)", cat: "veg", diet: "veg", n: [60, 3.5, 4.5, 3.5, 1.5, 0.5, 5, 2, 0, 20, 0, 0.2, 12, 350, 0.6] },
  { name: "Tofu (firm)", serving: "100 g", cat: "veg", diet: "veg", n: [120, 13, 2.5, 7, 1, 2.5, 200, 0, 0, 25, 0, 0, 50, 150, 1.2] },

  // ---------- fruit ----------
  { name: "Banana", serving: "1 medium (118 g)", cat: "fruit", diet: "veg", n: [105, 1.3, 27, 0.4, 3.1, 0.3, 6, 10, 4, 24, 0, 0, 32, 422, 0.2] },
  { name: "Apple", serving: "1 medium (180 g)", cat: "fruit", diet: "veg", n: [95, 0.5, 25, 0.3, 4.4, 0.2, 11, 8.4, 5, 5, 0, 0, 9, 195, 0.1] },
  { name: "Orange", serving: "1 medium (130 g)", cat: "fruit", diet: "veg", n: [62, 1.2, 15.4, 0.2, 3.1, 0.1, 52, 70, 14, 39, 0, 0, 13, 237, 0.1] },
  { name: "Guava", serving: "1 medium (100 g)", cat: "fruit", diet: "veg", n: [68, 2.6, 14.3, 1, 5.4, 0.3, 18, 228, 31, 49, 0, 0, 22, 417, 0.2] },
  { name: "Papaya", serving: "1 katori (150 g)", cat: "fruit", diet: "veg", n: [65, 0.7, 16.4, 0.4, 2.6, 0.4, 30, 92, 70, 56, 0, 0, 32, 273, 0.1] },
  { name: "Mango", serving: "1 cup sliced (165 g)", cat: "fruit", diet: "veg", n: [99, 1.4, 24.7, 0.6, 2.6, 0.3, 18, 60, 89, 71, 0, 0, 16, 277, 0.1] },
  { name: "Pomegranate (arils)", serving: "1 katori (100 g)", cat: "fruit", diet: "veg", n: [83, 1.7, 18.7, 1.2, 4, 0.3, 10, 10, 0, 38, 0, 0, 12, 236, 0.4] },
  { name: "Grapes", serving: "1 katori (100 g)", cat: "fruit", diet: "veg", n: [69, 0.7, 18, 0.2, 0.9, 0.4, 10, 3.2, 3, 2, 0, 0, 7, 191, 0.1] },
  { name: "Watermelon", serving: "1 katori (150 g)", cat: "fruit", diet: "veg", n: [45, 0.9, 11.3, 0.2, 0.6, 0.4, 10, 12, 42, 5, 0, 0, 15, 168, 0.2] },
  { name: "Pear", serving: "1 medium (178 g)", cat: "fruit", diet: "veg", n: [101, 0.6, 27, 0.2, 5.5, 0.3, 16, 7.6, 2, 12, 0, 0, 12, 206, 0.2] },
  { name: "Amla (Indian gooseberry)", serving: "1 medium (30 g)", cat: "fruit", diet: "veg", n: [13, 0.3, 3, 0.1, 1.3, 0.2, 8, 150, 3, 2, 0, 0, 3, 60, 0.1] },
  { name: "Kiwi", serving: "1 medium (70 g)", cat: "fruit", diet: "veg", n: [43, 0.8, 10.3, 0.4, 2.1, 0.2, 24, 65, 3, 17, 0, 0, 12, 216, 0.1] },
  { name: "Dates", serving: "2 pieces (20 g)", cat: "fruit", diet: "veg", n: [56, 0.5, 15, 0.1, 1.6, 0.2, 13, 0, 1, 3, 0, 0, 11, 140, 0.1] },
  { name: "Chikoo (sapota)", serving: "1 medium (100 g)", cat: "fruit", diet: "veg", n: [83, 0.4, 20, 1.1, 5.3, 0.8, 21, 14.7, 3, 14, 0, 0, 12, 193, 0.1] },
  { name: "Strawberries", serving: "1 katori (150 g)", cat: "fruit", diet: "veg", n: [48, 1, 11.5, 0.5, 3, 0.6, 24, 88, 2, 36, 0, 0, 20, 230, 0.2] },

  // ---------- dairy ----------
  { name: "Milk (toned)", serving: "1 glass (250 ml)", cat: "dairy", diet: "veg", n: [145, 7.8, 11.8, 7.5, 0, 0.1, 300, 2, 75, 12, 1.1, 0.1, 28, 380, 1] },
  { name: "Milk (full cream)", serving: "1 glass (250 ml)", cat: "dairy", diet: "veg", n: [210, 8, 12, 15, 0, 0.1, 330, 2, 140, 12, 1, 0.2, 28, 380, 1] },
  { name: "Curd / dahi (toned)", serving: "1 katori (150 g)", cat: "dairy", diet: "veg", n: [90, 5, 6.5, 4.5, 0, 0.1, 180, 1, 40, 11, 0.6, 0.1, 18, 230, 0.8] },
  { name: "Greek yogurt (plain, low fat)", serving: "1 katori (150 g)", cat: "dairy", diet: "veg", n: [110, 15, 6, 3, 0, 0.1, 165, 0, 30, 10, 1.1, 0, 17, 210, 0.8] },
  { name: "Paneer", serving: "50 g", cat: "dairy", diet: "veg", n: [145, 9, 2, 11, 0, 0.1, 220, 0, 100, 5, 0.4, 0.1, 13, 50, 1.4] },
  { name: "Lassi (sweet)", serving: "1 glass (250 ml)", cat: "dairy", diet: "veg", n: [220, 7, 34, 6, 0, 0.1, 250, 1, 50, 15, 0.8, 0.1, 25, 330, 1] },
  { name: "Chaas (buttermilk)", serving: "1 glass (250 ml)", cat: "dairy", diet: "veg", n: [50, 3, 4.5, 2, 0.3, 0.2, 110, 2, 15, 8, 0.3, 0, 12, 150, 0.4] },
  { name: "Cheese slice", serving: "1 slice (20 g)", cat: "dairy", diet: "veg", n: [62, 3.6, 1.1, 4.8, 0, 0.1, 110, 0, 45, 2, 0.2, 0.1, 5, 30, 0.6] },
  { name: "Ghee", serving: "1 tsp (5 g)", cat: "dairy", diet: "veg", n: [45, 0, 0, 5, 0, 0, 0, 0, 40, 0, 0, 0, 0, 0, 0] },
  { name: "Butter", serving: "1 tsp (5 g)", cat: "dairy", diet: "veg", n: [36, 0, 0, 4.1, 0, 0, 1, 0, 34, 0, 0, 0, 0, 1, 0] },
  { name: "Whey protein", serving: "1 scoop (30 g)", cat: "dairy", diet: "veg", n: [120, 24, 3, 1.5, 0, 0.3, 120, 0, 0, 5, 0.5, 0, 50, 160, 0.5] },

  // ---------- egg & meat ----------
  { name: "Boiled egg", serving: "1 large (50 g)", cat: "egg-meat", diet: "egg", n: [78, 6.3, 0.6, 5.3, 0, 0.6, 25, 0, 75, 22, 0.6, 1.1, 5, 63, 0.5] },
  { name: "Omelette (2 eggs, onion)", serving: "1 omelette (120 g)", cat: "egg-meat", diet: "egg", n: [200, 13, 3, 15, 0.5, 1.3, 60, 4, 160, 50, 1.1, 2.2, 13, 190, 1.2] },
  { name: "Egg bhurji (2 eggs)", serving: "1 katori (130 g)", cat: "egg-meat", diet: "egg", n: [220, 13, 5, 16, 1, 1.5, 60, 8, 170, 55, 1.1, 2.2, 15, 230, 1.2] },
  { name: "Chicken curry", serving: "1 katori (150 g)", cat: "egg-meat", diet: "nonveg", n: [240, 20, 6, 15, 1.5, 1.4, 30, 4, 40, 15, 0.3, 0.1, 30, 350, 1.6] },
  { name: "Tandoori chicken", serving: "2 pieces (120 g edible)", cat: "egg-meat", diet: "nonveg", n: [230, 30, 5, 10, 0.5, 1.4, 35, 2, 30, 10, 0.4, 0.2, 35, 380, 2.2] },
  { name: "Chicken breast (grilled)", serving: "100 g", cat: "egg-meat", diet: "nonveg", n: [165, 31, 0, 3.6, 0, 1, 15, 0, 9, 4, 0.3, 0.1, 29, 256, 1] },
  { name: "Fish curry (rohu)", serving: "1 katori (150 g)", cat: "egg-meat", diet: "nonveg", n: [200, 17, 5, 12, 1, 1.2, 80, 4, 30, 15, 1.5, 3, 35, 380, 0.8] },
  { name: "Mutton curry", serving: "1 katori (150 g)", cat: "egg-meat", diet: "nonveg", n: [300, 20, 5, 22, 1, 2.5, 30, 3, 15, 15, 2, 0.1, 25, 330, 4] },

  // ---------- nuts & seeds ----------
  { name: "Almonds", serving: "10 pieces (12 g)", cat: "nuts", diet: "veg", n: [70, 2.5, 2.6, 6, 1.5, 0.4, 32, 0, 0, 6, 0, 0, 32, 88, 0.4] },
  { name: "Walnuts", serving: "2 whole / 4 halves (14 g)", cat: "nuts", diet: "veg", n: [92, 2.1, 1.9, 9.2, 0.9, 0.4, 14, 0.2, 0, 14, 0, 0, 22, 62, 0.4] },
  { name: "Cashews", serving: "10 pieces (15 g)", cat: "nuts", diet: "veg", n: [83, 2.7, 4.5, 6.6, 0.5, 1, 6, 0, 0, 4, 0, 0, 44, 99, 0.9] },
  { name: "Peanuts (roasted)", serving: "1 handful (30 g)", cat: "nuts", diet: "veg", n: [170, 7.5, 6, 14.5, 2.5, 0.7, 16, 0, 0, 44, 0, 0, 50, 200, 1] },
  { name: "Roasted chana", serving: "1 handful (30 g)", cat: "nuts", diet: "veg", n: [110, 6.5, 17, 1.6, 5, 2, 17, 0, 3, 40, 0, 0, 45, 250, 1.2] },
  { name: "Makhana (roasted)", serving: "1 katori (20 g)", cat: "nuts", diet: "veg", n: [70, 1.9, 15, 0.2, 1.5, 0.3, 12, 0, 0, 5, 0, 0, 13, 100, 0.3] },
  { name: "Flaxseed (alsi)", serving: "1 tbsp (10 g)", cat: "nuts", diet: "veg", n: [53, 1.8, 2.9, 4.2, 2.7, 0.6, 26, 0.1, 0, 9, 0, 0, 39, 81, 0.4] },
  { name: "Chia seeds", serving: "1 tbsp (12 g)", cat: "nuts", diet: "veg", n: [58, 2, 5, 3.7, 4.1, 0.9, 76, 0.2, 0, 6, 0, 0, 40, 49, 0.6] },
  { name: "Pumpkin seeds", serving: "1 tbsp (10 g)", cat: "nuts", diet: "veg", n: [56, 3, 1.1, 4.9, 0.6, 0.9, 5, 0.2, 0, 6, 0, 0, 59, 81, 0.8] },
  { name: "Sunflower seeds", serving: "1 tbsp (10 g)", cat: "nuts", diet: "veg", n: [58, 2.1, 2, 5.1, 0.9, 0.5, 8, 0.1, 0, 23, 0, 0, 33, 65, 0.5] },
  { name: "Til / sesame seeds", serving: "1 tbsp (9 g)", cat: "nuts", diet: "veg", n: [52, 1.6, 2.1, 4.5, 1.1, 1.3, 88, 0, 0, 9, 0, 0, 32, 42, 0.7] },
  { name: "Peanut butter", serving: "1 tbsp (16 g)", cat: "nuts", diet: "veg", n: [94, 3.6, 3.5, 8, 1, 0.3, 7, 0, 0, 14, 0, 0, 25, 90, 0.5] },

  // ---------- snacks ----------
  { name: "Samosa", serving: "1 medium (100 g)", cat: "snacks", diet: "veg", n: [260, 4.5, 28, 15, 2.5, 1.3, 20, 5, 10, 15, 0, 0, 20, 280, 0.5] },
  { name: "Pakora (onion / mixed)", serving: "4 pieces (80 g)", cat: "snacks", diet: "veg", n: [230, 5.5, 20, 14, 3, 1.5, 25, 4, 10, 60, 0, 0, 35, 250, 0.8] },
  { name: "Bhel puri", serving: "1 plate (100 g)", cat: "snacks", diet: "veg", n: [200, 5, 32, 6.5, 3, 2, 20, 8, 15, 20, 0, 0, 30, 250, 0.6] },
  { name: "Aloo tikki", serving: "2 pieces (120 g)", cat: "snacks", diet: "veg", n: [230, 3.5, 28, 12, 3, 1, 20, 10, 5, 20, 0, 0, 25, 400, 0.4] },
  { name: "Marie biscuits", serving: "4 biscuits (25 g)", cat: "snacks", diet: "veg", n: [110, 2, 19, 3, 0.4, 0.5, 15, 0, 0, 3, 0, 0, 6, 30, 0.2] },
  { name: "Namkeen / bhujia", serving: "1 small katori (30 g)", cat: "snacks", diet: "veg", n: [165, 4.5, 13, 11, 2.5, 1.2, 15, 0, 3, 30, 0, 0, 30, 150, 0.5] },
  { name: "Popcorn (light butter)", serving: "2 cups (20 g)", cat: "snacks", diet: "veg", n: [90, 2.5, 15, 3, 2.7, 0.6, 2, 0, 2, 6, 0, 0, 28, 65, 0.6] },
  { name: "Potato chips", serving: "1 small pack (28 g)", cat: "snacks", diet: "veg", n: [150, 1.9, 15, 9.5, 1.2, 0.4, 7, 5, 0, 12, 0, 0, 19, 380, 0.3] },
  { name: "Veg sandwich", serving: "1 sandwich (150 g)", cat: "snacks", diet: "veg", n: [250, 7, 35, 9, 3.5, 1.5, 70, 12, 100, 30, 0.1, 0, 30, 280, 0.8] },
  { name: "Maggi noodles", serving: "1 pack (70 g dry)", cat: "snacks", diet: "veg", n: [310, 7, 43, 12.5, 2, 1.5, 20, 0, 0, 15, 0, 0, 15, 120, 0.6] },
  { name: "Pizza (cheese / veg)", serving: "1 slice (100 g)", cat: "snacks", diet: "veg", n: [270, 12, 33, 10, 2, 1.5, 200, 2, 70, 35, 0.4, 0.1, 22, 180, 1.4] },
  { name: "Veg burger", serving: "1 burger (150 g)", cat: "snacks", diet: "veg", n: [360, 9, 48, 14, 3, 2, 80, 4, 30, 40, 0.1, 0, 30, 300, 1] },

  // ---------- drinks ----------
  { name: "Tea (milk + sugar)", serving: "1 cup (150 ml)", cat: "drinks", diet: "veg", n: [70, 2, 10, 2.2, 0, 0.1, 70, 0, 15, 4, 0.2, 0, 8, 110, 0.2] },
  { name: "Coffee (milk + sugar)", serving: "1 cup (150 ml)", cat: "drinks", diet: "veg", n: [80, 3, 10, 3, 0, 0.1, 100, 0, 20, 4, 0.3, 0, 15, 200, 0.3] },
  { name: "Black coffee", serving: "1 cup (240 ml)", cat: "drinks", diet: "veg", n: [2, 0.3, 0, 0, 0, 0.1, 5, 0, 0, 5, 0, 0, 7, 116, 0] },
  { name: "Green tea", serving: "1 cup (240 ml)", cat: "drinks", diet: "veg", n: [2, 0.5, 0, 0, 0, 0.1, 0, 0, 0, 12, 0, 0, 2, 20, 0] },
  { name: "Coconut water", serving: "1 glass (240 ml)", cat: "drinks", diet: "veg", n: [46, 1.7, 9, 0.5, 2.6, 0.7, 58, 6, 0, 7, 0, 0, 60, 600, 0.2] },
  { name: "Nimbu pani (sweet lime water)", serving: "1 glass (250 ml)", cat: "drinks", diet: "veg", n: [45, 0.1, 11.5, 0, 0, 0, 3, 6, 0, 2, 0, 0, 1, 15, 0] },
  { name: "Sugarcane juice", serving: "1 glass (250 ml)", cat: "drinks", diet: "veg", n: [180, 0.3, 45, 0.3, 0, 1, 20, 5, 0, 2, 0, 0, 20, 200, 0.1] },
  { name: "Orange juice (fresh)", serving: "1 glass (250 ml)", cat: "drinks", diet: "veg", n: [112, 1.7, 26, 0.5, 0.5, 0.5, 27, 125, 25, 75, 0, 0, 27, 496, 0.1] },
  { name: "Cold drink (cola)", serving: "1 bottle (300 ml)", cat: "drinks", diet: "veg", n: [126, 0, 33, 0, 0, 0, 6, 0, 0, 0, 0, 0, 3, 10, 0] },
  { name: "Protein shake (toned milk + whey)", serving: "1 glass (250 ml + 1 scoop)", cat: "drinks", diet: "veg", n: [265, 32, 15, 9, 0, 0.4, 420, 2, 75, 17, 1.6, 0.1, 78, 540, 1.5] },
  { name: "Banana shake", serving: "1 glass (300 ml)", cat: "drinks", diet: "veg", n: [260, 9, 42, 7.5, 2, 0.4, 300, 9, 75, 30, 1, 0.1, 50, 700, 1.1] },
  { name: "Haldi milk", serving: "1 glass (250 ml)", cat: "drinks", diet: "veg", n: [175, 8, 18, 7.5, 0.3, 0.6, 300, 2, 75, 12, 1.1, 0.1, 32, 400, 1] },

  // ---------- sweets ----------
  { name: "Gulab jamun", serving: "1 piece (40 g)", cat: "sweets", diet: "veg", n: [150, 2, 22, 6, 0.2, 0.3, 40, 0, 20, 2, 0.1, 0, 5, 50, 0.2] },
  { name: "Rasgulla", serving: "1 piece (50 g)", cat: "sweets", diet: "veg", n: [110, 2.5, 22, 1.5, 0, 0.1, 50, 0, 10, 2, 0.1, 0, 3, 20, 0.2] },
  { name: "Jalebi", serving: "2 pieces (50 g)", cat: "sweets", diet: "veg", n: [200, 1.5, 32, 7.5, 0.3, 0.4, 5, 0, 5, 4, 0, 0, 4, 15, 0.1] },
  { name: "Kheer (rice)", serving: "1 katori (150 g)", cat: "sweets", diet: "veg", n: [240, 6, 36, 7.5, 0.3, 0.3, 180, 1, 60, 6, 0.6, 0.1, 20, 260, 0.8] },
  { name: "Sooji halwa", serving: "1 katori (100 g)", cat: "sweets", diet: "veg", n: [320, 4, 42, 15, 1, 0.6, 15, 0, 80, 10, 0, 0, 15, 70, 0.4] },
  { name: "Besan ladoo", serving: "1 piece (35 g)", cat: "sweets", diet: "veg", n: [170, 3.5, 18, 9.5, 1.5, 0.8, 10, 0, 40, 30, 0, 0, 20, 100, 0.4] },
  { name: "Gajar halwa", serving: "1 katori (100 g)", cat: "sweets", diet: "veg", n: [250, 5, 30, 12, 2, 0.6, 150, 3, 500, 15, 0.4, 0.1, 18, 300, 0.6] },
  { name: "Dark chocolate (70%)", serving: "20 g", cat: "sweets", diet: "veg", n: [120, 1.6, 9, 8.5, 2.2, 2.4, 15, 0, 0, 0, 0, 0, 45, 140, 0.7] },
  { name: "Jaggery / gur", serving: "10 g", cat: "sweets", diet: "veg", n: [38, 0, 9.5, 0, 0, 0.3, 8, 0, 0, 0, 0, 0, 7, 50, 0] },
  { name: "Honey", serving: "1 tsp (7 g)", cat: "sweets", diet: "veg", n: [21, 0, 5.8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 0] },
  { name: "Sugar", serving: "1 tsp (5 g)", cat: "sweets", diet: "veg", n: [20, 0, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
  { name: "Ice cream (vanilla)", serving: "1 scoop (60 g)", cat: "sweets", diet: "veg", n: [125, 2.1, 14, 6.6, 0.4, 0.1, 75, 0.4, 70, 3, 0.2, 0.1, 8, 120, 0.4] },
];
