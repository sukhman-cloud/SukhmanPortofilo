import type { ExerciseArt, Pose } from "../poses";

// Exercises to draw in this file:
//
// Shoulder press// Lateral raise// Front raise// Arnold press// Shoulder taps// Bicep curls// Hammer curl// Band bicep curl// Overhead tricep extension// Tricep kickback// Chair tricep dips// Jumping jacks// Squat to press// Inchworm// Bear crawl// Kettlebell swing// Burpees// Spot jogging// March in place// High knees// Butt kicks// Skipping// Skater hops// Stair climbing// Dance workout// Walk at home// Shadow boxing// Arm circles// Hip circles// Torso twists// Leg swings// Cat-cow// Downward dog// Cobra stretch// Child's pose// Butterfly stretch// Hamstring stretch// Quad stretch// Figure-4 glute stretch// Hip flexor stretch// Chest opener// Thread the needle// Surya namaskar// Yoga session// Stretching

// Local copy of the standing pose (importing STAND from ../poses would be a circular import).
const ST: Pose = { hip: [100, 84], torso: -90, armN: [95, 95], armF: [85, 85], legN: [90, 90], legF: [90, 90] };
const st = (o: Partial<Pose>): Pose => ({ ...ST, ...o });

// Front view standing (near limb = right side of the body on screen, far limb = left side).
const FRONT = (o: Partial<Pose>): Pose => ({ ...ST, armN: [80, 85], armF: [100, 95], legN: [86, 90], legF: [94, 90], footN: 0, footF: 180, ...o });

// High plank: hands under shoulders, straight line to the toes.
const HIGH_PLANK: Pose = { hip: [88, 106.6], torso: -20, head: -15, armN: [90, 90], armF: [88, 92], legN: [160, 160], legF: [160, 160], footN: 60, footF: 60 };

// Hands and knees (tabletop).
const TABLE: Pose = { hip: [80, 103], torso: -13.6, head: -10, armN: [90, 90], armF: [88, 92], legN: [90, 180], legF: [92, 180], footN: 180, footF: 180 };

// Downward dog: hips high, straight arms and legs.
const DOG: Pose = { hip: [90, 84.7], torso: 40, head: 80, armN: [40, 40], armF: [42, 42], legN: [110, 110], legF: [108, 108], footN: 0, footF: 0 };

// Cobra: hips and legs on the floor, chest lifted.
const COBRA: Pose = { hip: [70, 122], torso: -30, head: -20, armN: [120, 32], armF: [118, 34], legN: [180, 180], legF: [180, 180], footN: 180, footF: 180 };

// Dumbbells held at the shoulders / pressed overhead.
const RACK: Partial<Pose> = { armN: [62, -95], armF: [66, -92] };
const OVER: Partial<Pose> = { armN: [-80, -86], armF: [-84, -88] };
const DB: Partial<Pose> = { props: ["dumbbells"] };

export const ART_B: Record<string, ExerciseArt> = {
  "Shoulder press": {
    frames: [st({ ...RACK, ...DB }), st({ ...OVER, ...DB })],
    steps: [0, 0, 1, 0],
  },
  "Lateral raise": {
    frames: [FRONT({ armN: [80, 82], armF: [100, 98], ...DB }), FRONT({ armN: [-2, 4], armF: [182, 176], ...DB })],
    steps: [0, 0, 1, 0],
  },
  "Front raise": {
    frames: [st({ armN: [80, 78], armF: [82, 80], ...DB }), st({ armN: [0, -2], armF: [3, 1], ...DB })],
    steps: [0, 0, 1, 0],
  },
  "Arnold press": {
    frames: [st({ armN: [50, -105], armF: [54, -100], ...DB }), st({ armN: [-30, -75], armF: [-26, -80], ...DB }), st({ ...OVER, ...DB })],
    steps: [0, 1, 2, 0],
  },
  "Shoulder taps": {
    frames: [HIGH_PLANK, { ...HIGH_PLANK, armN: [60, 200] }, { ...HIGH_PLANK, armN: [90, 90], armF: [60, 200] }],
    steps: [0, 1, 2, 0],
  },
  "Bicep curls": {
    frames: [st({ armN: [85, 78], armF: [83, 76], ...DB }), st({ armN: [88, -35], armF: [86, -40], ...DB })],
    steps: [0, 0, 1, 0],
  },
  "Hammer curl": {
    frames: [st({ armN: [85, 78], armF: [83, 76], ...DB }), st({ armN: [88, -35], armF: [86, -40], ...DB })],
    steps: [0, 0, 1, 0],
  },
  "Band bicep curl": {
    frames: [st({ armN: [85, 78], armF: [83, 76], props: ["band"] }), st({ armN: [88, -35], armF: [86, -40], props: ["band"] })],
    steps: [0, 0, 1, 0],
  },
  "Overhead tricep extension": {
    frames: [st({ armN: [-78, -84], armF: [-81, -86], ...DB }), st({ armN: [-68, 150], armF: [-71, 147], ...DB })],
    steps: [0, 0, 1, 0],
  },
  "Tricep kickback": {
    frames: [
      { hip: [92, 84.7], torso: -30, head: -20, armN: [90, 90], armF: [92, 92], legN: [80, 100], legF: [80, 100], footN: 0, footF: 0, ...DB },
      { hip: [92, 84.7], torso: -30, head: -20, armN: [170, 90], armF: [168, 92], legN: [80, 100], legF: [80, 100], footN: 0, footF: 0, ...DB },
      { hip: [92, 84.7], torso: -30, head: -20, armN: [170, 172], armF: [168, 170], legN: [80, 100], legF: [80, 100], footN: 0, footF: 0, ...DB },
    ],
    steps: [0, 1, 2, 1],
  },
  "Chair tricep dips": {
    frames: [
      { hip: [50, 94], torso: -90, armN: [95, 95], armF: [93, 93], legN: [33, 95], legF: [35, 93], footN: 0, footF: 0, props: ["chair"], chairX: 30 },
      { hip: [64, 100], torso: -85, armN: [113, 113], armF: [111, 111], legN: [15, 88], legF: [17, 86], footN: 0, footF: 0, props: ["chair"], chairX: 30 },
      { hip: [64, 112], torso: -85, armN: [172, 76], armF: [170, 78], legN: [0, 47], legF: [2, 45], footN: 0, footF: 0, props: ["chair"], chairX: 30 },
    ],
    steps: [0, 0, 1, 2],
  },
  "Jumping jacks": {
    frames: [
      FRONT({ armN: [82, 88], armF: [98, 92], legN: [88, 90], legF: [92, 90] }),
      FRONT({ hip: [100, 87.2], armN: [-55, -65], armF: [-125, -115], legN: [68, 68], legF: [112, 112] }),
    ],
    steps: [0, 1, 0, 1],
  },
  "Squat to press": {
    frames: [
      st({ ...RACK, ...DB }),
      { hip: [92, 103.5], torso: -58, head: -70, armN: [115, -65], armF: [112, -68], legN: [10, 110], legF: [10, 110], footN: 0, footF: 0, ...DB },
      st({ ...OVER, ...DB }),
    ],
    steps: [0, 1, 2, 0],
  },
  Inchworm: {
    frames: [
      ST,
      { hip: [80, 84], torso: 50, head: 45, armN: [33, 33], armF: [35, 35], legN: [90, 90], legF: [90, 90] },
      HIGH_PLANK,
    ],
    steps: [1, 2, 2, 0],
  },
  "Bear crawl": {
    frames: [
      { hip: [80, 95], torso: 0, head: 0, armN: [90, 90], armF: [88, 92], legN: [90, 160], legF: [92, 160], footN: 30, footF: 30 },
      { hip: [80, 95], torso: 0, head: 0, armN: [75, 85], armF: [100, 95], legN: [100, 162], legF: [80, 155], footN: 40, footF: 15 },
    ],
    steps: [0, 0, 1, 1],
  },
  "Kettlebell swing": {
    frames: [
      { hip: [88, 89], torso: -15, head: -5, armN: [80, 80], armF: [82, 82], legN: [60, 115], legF: [60, 115], footN: 0, footF: 0, props: ["kettlebell"] },
      { hip: [86, 89], torso: -20, head: -5, armN: [120, 120], armF: [118, 118], legN: [62, 113], legF: [62, 113], footN: 0, footF: 0, props: ["kettlebell"] },
      { hip: [100, 84], torso: -92, armN: [5, 0], armF: [7, 2], legN: [90, 90], legF: [90, 90], props: ["kettlebell"] },
    ],
    steps: [0, 0, 1, 2, 1],
  },
  Burpees: {
    frames: [
      { hip: [88, 100], torso: -10, head: 5, armN: [88, 90], armF: [86, 92], legN: [30, 129], legF: [32, 127], footN: 0, footF: 0 },
      HIGH_PLANK,
      { hip: [100, 78], torso: -90, armN: [-50, -55], armF: [-58, -62], legN: [90, 90], legF: [92, 92], footN: 60, footF: 62 },
    ],
    steps: [0, 1, 0, 2],
  },
  "Spot jogging": {
    frames: [
      st({ armN: [95, 0], armF: [85, -10] }),
      st({ armN: [120, 30], armF: [60, -30], legN: [80, 150], legF: [90, 90] }),
    ],
    steps: [0, 1, 1, 1],
  },
  "March in place": {
    frames: [
      ST,
      st({ armN: [115, 100], armF: [55, 35], legN: [20, 95], legF: [90, 90] }),
      st({ armN: [55, 35], armF: [115, 100], legN: [90, 90], legF: [20, 95] }),
    ],
    steps: [0, 1, 2, 1],
  },
  "High knees": {
    frames: [
      st({ legN: [88, 90], legF: [92, 90] }),
      st({ hip: [100, 82], armN: [125, 60], armF: [60, -60], legN: [-5, 90], legF: [92, 92], footF: 15 }),
      st({ hip: [100, 82], armN: [60, -60], armF: [125, 60], legN: [92, 92], legF: [-5, 90], footN: 15 }),
    ],
    steps: [0, 1, 1, 2],
  },
  "Butt kicks": {
    frames: [
      st({ armN: [110, 120], armF: [108, 118] }),
      st({ armN: [110, 120], armF: [108, 118], legN: [100, -105], legF: [90, 90] }),
    ],
    steps: [0, 1, 1],
  },
  Skipping: {
    frames: [
      st({ armN: [95, 30], armF: [92, 34], props: ["band"] }),
      st({ hip: [100, 78], armN: [95, 30], armF: [92, 34], legN: [90, 90], legF: [92, 92], footN: 60, footF: 62, props: ["band"] }),
    ],
    steps: [0, 0, 1, 1],
  },
  "Skater hops": {
    frames: [
      FRONT({ hip: [112, 84.5], torso: -82, armN: [150, 170], armF: [165, 180], legN: [88, 94], legF: [70, 110] }),
      FRONT({ hip: [88, 84.5], torso: -98, armN: [15, 0], armF: [30, 10], legN: [110, 70], legF: [92, 86] }),
    ],
    steps: [0, 1, 1, 0],
  },
  "Stair climbing": {
    frames: [
      { ...ST, hip: [88, 84], props: ["step"], stepX: 105 },
      { hip: [95, 84], torso: -85, armN: [110, 95], armF: [60, 40], legN: [18, 105.5], legF: [100, 85], footN: 0, props: ["step"], stepX: 105 },
      { ...ST, hip: [125, 68], legF: [92, 88], props: ["step"], stepX: 105 },
    ],
    steps: [0, 1, 2, 1],
  },
  "Dance workout": {
    frames: [
      FRONT({ armN: [40, -40], armF: [140, 220], legN: [75, 90], legF: [105, 90] }),
      st({ hip: [100, 84], armN: [-60, -75], armF: [-115, -100], legN: [10, 95], legF: [90, 90] }),
    ],
    steps: [0, 0, 1, 0],
  },
  "Walk at home": {
    frames: [
      st({ hip: [100, 85.4], armN: [115, 100], armF: [65, 50], legN: [70, 85], legF: [110, 115], footF: 15 }),
      st({ hip: [100, 85.4], armN: [65, 50], armF: [115, 100], legN: [110, 115], legF: [70, 85], footN: 15 }),
    ],
    steps: [0, 1, 0, 1],
  },
  "Shadow boxing": {
    frames: [
      { hip: [100, 84.8], torso: -88, head: -80, armN: [80, -70], armF: [70, -80], legN: [75, 95], legF: [105, 100], footF: 5 },
      { hip: [100, 84.8], torso: -84, head: -80, armN: [0, 0], armF: [70, -80], legN: [75, 95], legF: [105, 100], footF: 5 },
    ],
    steps: [0, 1, 0, 0],
  },
  "Arm circles": {
    frames: [FRONT({ armN: [0, 0], armF: [180, 180] }), FRONT({ armN: [-18, -22], armF: [198, 202] })],
    steps: [0, 0, 1, 1],
  },
  "Hip circles": {
    frames: [
      st({ armN: [120, 40], armF: [118, 42] }),
      st({ hip: [106, 84.4], torso: -100, head: -92, armN: [110, 30], armF: [108, 32], legN: [98, 98], legF: [98, 98] }),
      st({ hip: [94, 84.4], torso: -80, head: -88, armN: [130, 50], armF: [128, 52], legN: [82, 82], legF: [82, 82] }),
    ],
    steps: [0, 1, 2, 1],
  },
  "Torso twists": {
    frames: [
      FRONT({ hip: [100, 84.2], armN: [60, 160], armF: [120, 20], legN: [82, 90], legF: [98, 90] }),
      FRONT({ hip: [100, 84.2], armN: [10, 5], armF: [40, -15], legN: [82, 90], legF: [98, 90] }),
      FRONT({ hip: [100, 84.2], armN: [140, 195], armF: [170, 175], legN: [82, 90], legF: [98, 90] }),
    ],
    steps: [0, 1, 2, 1],
  },
  "Leg swings": {
    frames: [
      st({ armF: [10, 10], legN: [90, 90] }),
      st({ armF: [10, 10], armN: [110, 100], legN: [35, 35], footN: -45 }),
      st({ armF: [10, 10], armN: [70, 60], legN: [130, 130] }),
    ],
    steps: [0, 1, 2, 1],
  },
  "Cat-cow": {
    frames: [TABLE, { ...TABLE, hip: [80, 101], head: -70 }, { ...TABLE, hip: [80, 105], torso: -17, head: 70 }],
    steps: [0, 1, 2, 1],
  },
  "Downward dog": {
    frames: [TABLE, DOG],
    steps: [0, 1, 1, 1],
  },
  "Cobra stretch": {
    frames: [{ hip: [70, 122], torso: 0, head: 0, armN: [-160, 47], armF: [-158, 49], legN: [180, 180], legF: [180, 180], footN: 180, footF: 180 }, COBRA],
    steps: [0, 0, 1, 0],
  },
  "Child's pose": {
    frames: [
      { hip: [73.5, 113], torso: -90, armN: [80, 85], armF: [82, 87], legN: [33, 180], legF: [35, 180], footN: 180, footF: 180 },
      { hip: [73.5, 113], torso: 0, head: 35, armN: [25, 10], armF: [27, 8], legN: [33, 180], legF: [35, 180], footN: 180, footF: 180 },
    ],
    steps: [0, 0, 1, 1],
  },
  "Butterfly stretch": {
    frames: [{ hip: [100, 120], torso: -90, armN: [75, 100], armF: [105, 80], legN: [-10, 160], legF: [190, 20], footN: 40, footF: 140 }],
    steps: [0, 0, 0, 0],
  },
  "Hamstring stretch": {
    frames: [
      { hip: [70, 120], torso: -90, armN: [80, 80], armF: [78, 78], legN: [0, 0], legF: [5, 175], footN: -80, footF: 150 },
      { hip: [70, 120], torso: -40, head: -20, armN: [35, 30], armF: [37, 32], legN: [0, 0], legF: [5, 175], footN: -80, footF: 150 },
    ],
    steps: [0, 0, 1, 1],
  },
  "Quad stretch": {
    frames: [
      st({ armF: [0, 0], props: ["wall"], wallX: 134 }),
      st({ armF: [0, 0], armN: [109, 109], legN: [110, -100], props: ["wall"], wallX: 134 }),
    ],
    steps: [0, 1, 1, 1],
  },
  "Figure-4 glute stretch": {
    frames: [
      { hip: [100, 120], torso: 180, armN: [2, 0], armF: [2, 0], legN: [-50, 50], legF: [-46, 52] },
      { hip: [100, 120], torso: 180, armN: [2, 0], armF: [2, 0], legN: [-95, 15], legF: [-50, 50] },
      { hip: [100, 120], torso: 180, armN: [-15, -15], armF: [-13, -13], legN: [-115, 0], legF: [-80, 15] },
    ],
    steps: [0, 1, 2, 2],
  },
  "Hip flexor stretch": {
    frames: [
      { hip: [95, 104], torso: -90, armN: [70, 60], armF: [72, 62], legN: [5, 90], legF: [108, 180], footN: 0, footF: 180 },
      { hip: [102, 105], torso: -90, armN: [70, 60], armF: [72, 62], legN: [10, 62], legF: [122, 180], footN: 0, footF: 180 },
    ],
    steps: [0, 0, 1, 1],
  },
  "Chest opener": {
    frames: [ST, st({ torso: -95, head: -100, armN: [120, 120], armF: [118, 118] })],
    steps: [0, 1, 1, 1],
  },
  "Thread the needle": {
    frames: [TABLE, { ...TABLE, torso: 20.7, head: 30, armN: [130, 180], armF: [-10, 70] }],
    steps: [0, 1, 1, 1],
  },
  "Surya namaskar": {
    frames: [
      st({ torso: -95, head: -100, armN: [-95, -100], armF: [-97, -102], props: ["mat"] }),
      { ...HIGH_PLANK, props: ["mat"] },
      { ...COBRA, props: ["mat"] },
      { ...DOG, props: ["mat"] },
    ],
    steps: [0, 1, 2, 3, 0],
  },
  "Yoga session": {
    frames: [
      { hip: [90, 122], torso: -90, armN: [70, 40], armF: [72, 42], legN: [-5, 175], legF: [5, 170], footN: 180, footF: 180, props: ["mat"] },
      { ...TABLE, hip: [80, 101], head: -55, props: ["mat"] },
      { hip: [95, 95], torso: -90, armN: [-90, -90], armF: [-92, -92], legN: [30, 90], legF: [135, 135], footN: 0, footF: 10, props: ["mat"] },
      { hip: [110, 122], torso: 180, armN: [5, 5], armF: [3, 3], legN: [0, 0], legF: [0, 0], footN: -80, footF: -80, props: ["mat"] },
    ],
    steps: [0, 1, 2, 3],
  },
  Stretching: {
    frames: [
      st({ head: -70, armN: [20, 170], armF: [85, 85] }),
      st({ armN: [-95, -95], armF: [-93, -93] }),
      { hip: [102, 105], torso: -90, armN: [70, 60], armF: [72, 62], legN: [10, 62], legF: [122, 180], footN: 0, footF: 180 },
    ],
    steps: [0, 1, 2, 2],
  },
};
