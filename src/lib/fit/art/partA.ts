import type { ExerciseArt, Pose } from "../poses";

// Exercises to draw in this file:
//
// Hip thrusts// Single-leg glute bridge// Donkey kicks// Fire hydrants// Glute kickback// Banded glute kickback// Frog pumps// Curtsy lunge// Goblet squat// Lunges// Reverse lunge// Romanian deadlift// Good morning// Step-ups// Wall sit// Bulgarian split squat// Side leg raises// Clamshells// Banded lateral walk// Sumo squat// Inner thigh lift// Calf raises// Single-leg calf raise// Crunches// Dead bug// Leg raises// Flutter kicks// Hollow hold// Mountain climbers// Side plank// Russian twists// Bicycle crunches// Heel taps// Pallof press// Wood chop// Bent-over rows// Dumbbell row// Band pull-apart// Superman// Bird dog// Reverse fly// Wall push-ups// Knee push-ups// Push-ups// Floor press
//
// Poses are built with a tiny helper: a limb can be given as fixed angles, or as a target point
// ("put the hand/ankle here") that is solved to angles. Side-lying moves are drawn as seen from the
// front (body flat along the floor, top leg moves up); side-to-side moves (sumo squat, lateral walk,
// band pull-apart) are drawn as a front view.

type Pt = [number, number];
type Joints = { hip: Pt; neck: Pt; head: Pt; headAng: number };
type Limb = [number, number] | { to: Pt | ((j: Joints) => Pt); k?: 1 | -1 };
type Spec = Omit<Pose, "hip" | "armN" | "armF" | "legN" | "legF"> & { hip?: Pt; neck?: Pt; armN: Limb; armF: Limb; legN: Limb; legF: Limb };

const LEN = { torso: 34, neckHead: 13, upper: 17, fore: 16, thigh: 22, shin: 22 };
const R = Math.PI / 180;
const r1 = (n: number) => Math.round(n * 10) / 10;
const at = (p: Pt, deg: number, len: number): Pt => [p[0] + Math.cos(deg * R) * len, p[1] + Math.sin(deg * R) * len];
const ang = (a: Pt, b: Pt) => Math.atan2(b[1] - a[1], b[0] - a[0]) / R;

// Two-segment solve: angles so a limb starting at `from` ends at `to`. k = 1 / -1 picks the bend side.
function ik(from: Pt, to: Pt, l1: number, l2: number, k: 1 | -1): [number, number] {
  const d = Math.max(0.1, Math.min(Math.hypot(to[0] - from[0], to[1] - from[1]), l1 + l2 - 0.001));
  const th = ang(from, to);
  const al = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)))) / R;
  const a = th - k * al;
  const mid = at(from, a, l1);
  return [r1(a), r1(ang(mid, to))];
}

function P(s: Spec): Pose {
  const hip: Pt = s.hip ?? at(s.neck as Pt, s.torso + 180, LEN.torso);
  const neck = at(hip, s.torso, LEN.torso);
  const head = at(neck, s.head ?? s.torso, LEN.neckHead);
  const j: Joints = { hip, neck, head, headAng: s.head ?? s.torso };
  const solve = (l: Limb, from: Pt, l1: number, l2: number, def: 1 | -1): [number, number] => {
    if (Array.isArray(l)) return l;
    const to = typeof l.to === "function" ? l.to(j) : l.to;
    return ik(from, to, l1, l2, l.k ?? def);
  };
  const { neck: _n, ...rest } = s;
  void _n;
  return {
    ...rest,
    hip: [r1(hip[0]), r1(hip[1])],
    torso: r1(s.torso),
    armN: solve(s.armN, neck, LEN.upper, LEN.fore, -1),
    armF: solve(s.armF, neck, LEN.upper, LEN.fore, -1),
    legN: solve(s.legN, hip, LEN.thigh, LEN.shin, 1),
    legF: solve(s.legF, hip, LEN.thigh, LEN.shin, 1),
  };
}
const pose = P;
const with_ = (base: Spec, o: Partial<Spec>): Pose => P({ ...base, ...o });

// ── shared positions ──
const FL = 125; // centre line of a hand / knee / shin resting on the floor
const LIE = 120; // hip height when lying on the back / side

// Standing
const STANDS: Spec = { hip: [100, 84], torso: -90, armN: [95, 95], armF: [85, 85], legN: [90, 90], legF: [90, 90] };
// Hands and knees (table-top)
const QUAD: Spec = {
  hip: [70, 103], torso: -18, head: -8,
  armN: { to: [104, FL] }, armF: { to: [101, FL] },
  legN: [86, 180], legF: [88, 180], footN: 180, footF: 180, props: ["mat"],
};
// Lying on the back, knees bent, feet flat
const LIEBENT: Spec = {
  hip: [100, LIE], torso: 180, head: 180,
  armN: [4, 0], armF: [3, 0],
  legN: { to: [124, FL] }, legF: { to: [121, FL] }, footN: 0, footF: 0, props: ["mat"],
};
// Lying on the back, legs long
const LIEFLAT: Spec = { hip: [100, LIE], torso: 180, head: 180, armN: [4, 0], armF: [3, 0], legN: [7, 7], legF: [7, 7], footN: -75, footF: -75, props: ["mat"] };
// Hands behind the head while lying (target just behind the head)
const behindHead = (j: Joints): Pt => at(j.head, j.headAng - 90, 6);
// Side-lying, seen from the front: body flat, head on the lower arm
const SIDE: Spec = {
  hip: [100, LIE], torso: 180, head: 188,
  armN: [8, 4], armF: [160, -110],
  legN: [0, 0], legF: [3, 3], footN: -60, footF: -60, props: ["mat"],
};
// High plank: hands under shoulders, straight line to the heels
const PLANK_ANKLE: Pt = [37, 122];
const plankAt = (neck: Pt): Spec => {
  const a = ang(PLANK_ANKLE, neck); // body line angle
  return {
    neck, torso: a, head: a,
    armN: { to: [110, FL] }, armF: { to: [107, FL] },
    legN: [a + 180, a + 180], legF: [a + 180, a + 180], footN: 105, footF: 105, props: ["mat"],
  };
};
// Lunge: front knee ~90°, back knee near the floor, back foot on its toes
const LUNGE: Spec = {
  hip: [96, 104], torso: -88, head: -88, armN: [100, 80], armF: [85, 95],
  legN: { to: [118, 128] }, legF: [105, 170], footN: 0, footF: 60,
};
const LUNGE_STEP: Spec = { hip: [98, 90], torso: -88, armN: [95, 90], armF: [85, 90], legN: { to: [122, 128] }, legF: { to: [76, 128] }, footN: 0, footF: 40 };
// Hip hinge (deadlift / row position)
const HINGE: Spec = { hip: [82, 90], torso: -30, head: -20, armN: [90, 90], armF: [88, 88], legN: { to: [102, 128] }, legF: { to: [100, 128] }, footN: 0, footF: 0, props: ["dumbbells"] };

export const ART_A: Record<string, ExerciseArt> = {
  // ───────────── GLUTES ─────────────
  "Hip thrusts": {
    frames: [
      pose({ hip: [74, 122], torso: ang([74, 122], [56, 93]), head: -80, armN: [185, 180], armF: [183, 180], legN: { to: [106, 126] }, legF: { to: [103, 126] }, footN: 0, footF: 0, props: ["sofa"], sofaX: 20 }),
      pose({ hip: [88, 101], torso: ang([88, 101], [56, 92]), head: -150, armN: [185, 180], armF: [183, 180], legN: { to: [110, 126] }, legF: { to: [107, 126] }, footN: 0, footF: 0, props: ["sofa"], sofaX: 20 }),
    ],
    steps: [0, 0, 1, 1, 0],
  },
  "Single-leg glute bridge": {
    frames: [
      P(LIEBENT),
      with_(LIEBENT, { legN: [-38, -38], footN: -110 }),
      with_(LIEBENT, { hip: undefined, neck: [66, LIE], torso: 158, legN: [-22, -22], footN: -100, legF: { to: [124, FL] } }),
    ],
    steps: [0, 1, 2, 2, 0],
  },
  "Donkey kicks": {
    frames: [P(QUAD), with_(QUAD, { legN: [180, -90], footN: 180 })],
    steps: [0, 0, 1, 1, 0],
  },
  "Fire hydrants": {
    frames: [P(QUAD), with_(QUAD, { legN: [150, 178], footN: 178 })],
    steps: [0, 1, 1, 0, 0],
  },
  "Glute kickback": {
    frames: [P(QUAD), with_(QUAD, { legN: [152, 152], footN: 95 }), with_(QUAD, { legN: [182, 182], footN: 92 })],
    steps: [0, 1, 2, 2, 1],
  },
  "Banded glute kickback": {
    frames: [
      with_(QUAD, { props: ["mat", "band"] }),
      with_(QUAD, { legN: [181, 181], footN: 92, props: ["mat", "band"] }),
    ],
    steps: [0, 0, 1, 1, 0],
  },
  "Frog pumps": {
    frames: [
      with_(LIEBENT, { legN: { to: [114, FL] }, legF: { to: [112, FL] }, footN: 30, footF: 30 }),
      with_(LIEBENT, { hip: undefined, neck: [66, LIE], torso: 160, legN: { to: [114, FL] }, legF: { to: [112, FL] }, footN: 30, footF: 30 }),
    ],
    steps: [0, 0, 1, 1, 0],
  },
  "Curtsy lunge": {
    frames: [P(STANDS), with_(LUNGE, { hip: [98, 104], legF: [100, 165] })],
    steps: [0, 1, 1, 0, 0],
  },
  "Goblet squat": {
    frames: [
      with_(STANDS, { armN: [80, -60], armF: [82, -58], props: ["dumbbells"] }),
      pose({ hip: [88, 108], torso: -62, head: -75, armN: [105, -30], armF: [107, -28], legN: { to: [106, 128] }, legF: { to: [104, 128] }, footN: 0, footF: 0, props: ["dumbbells"] }),
    ],
    steps: [0, 0, 1, 1, 0],
  },
  Lunges: {
    frames: [P(STANDS), P(LUNGE_STEP), P(LUNGE)],
    steps: [0, 1, 2, 0, 0],
  },
  "Reverse lunge": {
    frames: [P(STANDS), with_(LUNGE_STEP, { hip: [104, 90], legN: { to: [112, 128] }, legF: { to: [74, 128] } }), with_(LUNGE, { hip: [94, 104], legN: { to: [116, 128] } })],
    steps: [0, 1, 2, 0, 0],
  },
  "Romanian deadlift": {
    frames: [with_(STANDS, { armN: [92, 92], armF: [90, 90], props: ["dumbbells"] }), P(HINGE)],
    steps: [0, 0, 1, 1, 0],
  },
  "Good morning": {
    frames: [
      with_(STANDS, { armN: [80, -60], armF: [82, -58] }),
      with_(HINGE, { armN: [140, 0], armF: [142, 2], props: [] }),
    ],
    steps: [0, 0, 1, 1, 0],
  },
  "Step-ups": {
    frames: [
      with_(STANDS, { hip: [96, 84], props: ["step"], stepX: 112 }),
      with_(STANDS, { hip: [104, 86], torso: -84, legN: { to: [128, 112] }, legF: { to: [96, 128] }, footN: 0, footF: 0, props: ["step"], stepX: 112 }),
      with_(STANDS, { hip: [130, 68], props: ["step"], stepX: 112 }),
    ],
    steps: [0, 1, 2, 1, 0],
  },
  "Wall sit": {
    frames: [
      with_(STANDS, { hip: [71, 84], armN: [90, 90], armF: [88, 88], props: ["wall"], wallX: 60 }),
      pose({ hip: [71, 106], torso: -90, armN: [80, 20], armF: [82, 22], legN: [0, 90], legF: [-2, 92], footN: 0, footF: 0, props: ["wall"], wallX: 60 }),
    ],
    steps: [0, 0, 1, 1, 0],
  },
  "Bulgarian split squat": {
    frames: [
      pose({ hip: [104, 86], torso: -88, armN: [95, 85], armF: [85, 95], legN: { to: [114, 128] }, legF: { to: [68, 92] }, footN: 0, footF: 185, props: ["chair"], chairX: 40 }),
      pose({ hip: [100, 104], torso: -82, armN: [100, 80], armF: [80, 95], legN: { to: [120, 128] }, legF: { to: [68, 92] }, footN: 0, footF: 185, props: ["chair"], chairX: 40 }),
    ],
    steps: [0, 0, 1, 0, 0],
  },
  "Side leg raises": {
    frames: [P(SIDE), with_(SIDE, { legN: [-32, -32], footN: -95 })],
    steps: [0, 0, 1, 0, 0],
  },
  Clamshells: {
    frames: [
      with_(SIDE, { hip: [100, 116], legN: [19, 176], legF: [21, 176], footN: 170, footF: 170 }),
      with_(SIDE, { hip: [100, 116], legN: [-30, 140], legF: [21, 176], footN: 170, footF: 170 }),
    ],
    steps: [0, 0, 1, 0, 0],
  },
  "Banded lateral walk": {
    frames: [
      pose({ hip: [100, 90], torso: -90, head: -90, armN: { to: [110, 86], k: 1 }, armF: { to: [90, 86] }, legN: { to: [110, 128] }, legF: { to: [90, 128], k: -1 }, footN: 0, footF: 180 }),
      pose({ hip: [102, 92], torso: -90, head: -90, armN: { to: [112, 88], k: 1 }, armF: { to: [92, 88] }, legN: { to: [126, 128] }, legF: { to: [80, 128], k: -1 }, footN: 0, footF: 180 }),
    ],
    steps: [0, 0, 1, 1, 0],
  },
  "Sumo squat": {
    frames: [
      pose({ hip: [100, 93], torso: -90, head: -90, armN: { to: [104, 72], k: 1 }, armF: { to: [96, 72] }, legN: { to: [126, 128] }, legF: { to: [74, 128], k: -1 }, footN: 0, footF: 180 }),
      pose({ hip: [100, 106], torso: -90, head: -90, armN: { to: [104, 85], k: 1 }, armF: { to: [96, 85] }, legN: { to: [128, 128] }, legF: { to: [72, 128], k: -1 }, footN: 0, footF: 180 }),
    ],
    steps: [0, 0, 1, 1, 0],
  },
  "Inner thigh lift": {
    frames: [
      with_(SIDE, { legN: { to: [118, FL] }, footN: 10, legF: [3, 3] }),
      with_(SIDE, { legN: { to: [118, FL] }, footN: 10, legF: [-9, -9] }),
    ],
    steps: [0, 0, 1, 0, 0],
  },

  // ───────────── LEGS / CALVES ─────────────
  "Calf raises": {
    frames: [P(STANDS), with_(STANDS, { hip: [100, 79], footN: 46, footF: 46 })],
    steps: [0, 1, 1, 0],
  },
  "Single-leg calf raise": {
    frames: [
      with_(STANDS, { armN: { to: [127, 66] }, legF: [100, 160], props: ["wall"], wallX: 130 }),
      with_(STANDS, { hip: [100, 79], armN: { to: [127, 61] }, legF: [100, 160], footN: 46, props: ["wall"], wallX: 130 }),
    ],
    steps: [0, 1, 1, 0],
  },

  // ───────────── CORE ─────────────
  Crunches: {
    frames: [
      with_(LIEBENT, { armN: { to: behindHead, k: -1 }, armF: { to: behindHead, k: -1 } }),
      with_(LIEBENT, { hip: [100, LIE + 1], torso: -152, head: -140, armN: { to: behindHead, k: -1 }, armF: { to: behindHead, k: -1 } }),
    ],
    steps: [0, 0, 1, 0],
  },
  "Dead bug": {
    frames: [
      with_(LIEFLAT, { armN: [-90, -90], armF: [-92, -92], legN: [-90, 0], legF: [-92, 0], footN: -90, footF: -90 }),
      with_(LIEFLAT, { armN: [-140, -165], armF: [-92, -92], legN: [-90, 0], legF: [4, 4], footN: -90, footF: -80 }),
      with_(LIEFLAT, { armN: [-90, -90], armF: [-140, -165], legN: [4, 4], legF: [-92, 0], footN: -80, footF: -90 }),
    ],
    steps: [0, 0, 0, 1, 2],
  },
  "Leg raises": {
    frames: [P(LIEFLAT), with_(LIEFLAT, { legN: [-88, -88], legF: [-90, -90], footN: 0, footF: 0 }), with_(LIEFLAT, { legN: [-45, -45], legF: [-47, -47], footN: -15, footF: -15 })],
    steps: [0, 0, 1, 2],
  },
  "Flutter kicks": {
    frames: [
      P(LIEFLAT),
      with_(LIEFLAT, { legN: [-10, -10], legF: [-11, -11], footN: -60, footF: -60 }),
      with_(LIEFLAT, { legN: [-22, -22], legF: [-3, -3], footN: -70, footF: -55 }),
      with_(LIEFLAT, { legN: [-3, -3], legF: [-22, -22], footN: -55, footF: -70 }),
    ],
    steps: [0, 1, 2, 3, 0],
  },
  "Hollow hold": {
    frames: [
      with_(LIEFLAT, { armN: [-160, -170], armF: [-162, -172] }),
      with_(LIEFLAT, { hip: [100, LIE + 1], torso: -160, head: -158, armN: [-148, -152], armF: [-150, -154], legN: [-18, -18], legF: [-19, -19], footN: -50, footF: -50 }),
    ],
    steps: [0, 0, 1, 1, 0],
  },
  "Mountain climbers": {
    frames: [
      P(plankAt([110, 93])),
      { ...P(plankAt([110, 93])), legN: [18, 150], footN: 80 },
      { ...P(plankAt([110, 93])), legF: [18, 150], footF: 80 },
    ],
    steps: [0, 1, 2, 1],
  },
  "Side plank": {
    frames: [
      pose({ hip: [100, 121], torso: ang([100, 121], [69, 108]), head: -165, armN: [20, 10], armF: [90, 180], legN: [5, 5], legF: [6, 6], footN: -60, footF: -60, props: ["mat"] }),
      pose({ neck: [69.5, 108], torso: ang([146, 124], [69.5, 108]), head: -170, armN: [-90, -90], armF: [90, 180], legN: [ang([69.5, 108], [146, 124]), ang([69.5, 108], [146, 124])], legF: [ang([69.5, 108], [146, 124]) + 1, ang([69.5, 108], [146, 124]) + 1], footN: -60, footF: -60, props: ["mat"] }),
    ],
    steps: [0, 0, 1, 1, 0],
  },
  "Russian twists": {
    frames: [
      pose({ hip: [90, 121], torso: -112, head: -100, armN: { to: [96, 100] }, armF: { to: [95, 100] }, legN: { to: [124, 126] }, legF: { to: [121, 126] }, footN: -10, footF: -10, props: ["mat"] }),
      pose({ hip: [90, 121], torso: -115, head: -105, armN: { to: [94, 116] }, armF: { to: [92, 112] }, legN: { to: [124, 126] }, legF: { to: [121, 126] }, footN: -10, footF: -10, props: ["mat"] }),
    ],
    steps: [0, 0, 0, 1],
  },
  "Bicycle crunches": {
    frames: [
      with_(LIEBENT, { armN: { to: behindHead, k: -1 }, armF: { to: behindHead, k: -1 } }),
      with_(LIEBENT, { hip: [100, LIE + 1], torso: -158, head: -145, armN: { to: behindHead, k: -1 }, armF: { to: behindHead, k: -1 }, legN: [-90, 0], legF: [-92, 0], footN: -60, footF: -60 }),
      with_(LIEBENT, { hip: [100, LIE + 1], torso: -150, head: -140, armN: { to: behindHead, k: -1 }, armF: { to: behindHead, k: -1 }, legN: [-118, 10], legF: [-12, -12], footN: -60, footF: -70 }),
      with_(LIEBENT, { hip: [100, LIE + 1], torso: -150, head: -140, armN: { to: behindHead, k: -1 }, armF: { to: behindHead, k: -1 }, legN: [-12, -12], legF: [-118, 10], footN: -70, footF: -60 }),
    ],
    steps: [0, 1, 2, 3],
  },
  "Heel taps": {
    frames: [
      with_(LIEBENT, { legN: { to: [122, FL] }, legF: { to: [119, FL] } }),
      with_(LIEBENT, { hip: [100, LIE + 1], torso: -158, head: -145, armN: [8, 4], armF: [6, 3], legN: { to: [122, FL] }, legF: { to: [119, FL] } }),
      with_(LIEBENT, { hip: [100, LIE + 1], torso: -156, head: -145, armN: [18, 14], armF: [2, 0], legN: { to: [122, FL] }, legF: { to: [119, FL] } }),
      with_(LIEBENT, { hip: [100, LIE + 1], torso: -156, head: -145, armN: [2, 0], armF: [18, 14], legN: { to: [122, FL] }, legF: { to: [119, FL] } }),
    ],
    steps: [0, 1, 2, 3],
  },
  "Pallof press": {
    frames: [
      pose({ hip: [100, 86], torso: -88, armN: [80, -60], armF: [82, -58], legN: { to: [104, 128] }, legF: { to: [96, 128] }, footN: 0, footF: 0 }),
      pose({ hip: [100, 86], torso: -88, armN: [2, 0], armF: [4, 2], legN: { to: [104, 128] }, legF: { to: [96, 128] }, footN: 0, footF: 0 }),
    ],
    steps: [0, 0, 0, 1, 0],
  },
  "Wood chop": {
    frames: [
      pose({ hip: [94, 92], torso: -78, head: -85, armN: { to: [104, 96] }, armF: { to: [102, 96] }, legN: { to: [104, 128] }, legF: { to: [94, 128] }, footN: 0, footF: 0, props: ["dumbbells"] }),
      pose({ hip: [100, 84], torso: -92, head: -100, armN: [-60, -55], armF: [-62, -57], legN: [90, 90], legF: [100, 75], footN: 0, footF: 20, props: ["dumbbells"] }),
    ],
    steps: [0, 0, 1, 1, 0],
  },

  // ───────────── BACK ─────────────
  "Bent-over rows": {
    frames: [with_(STANDS, { armN: [92, 92], armF: [90, 90], props: ["dumbbells"] }), P(HINGE), with_(HINGE, { armN: [-175, 95], armF: [-173, 93] })],
    steps: [0, 1, 1, 2, 1],
  },
  "Dumbbell row": {
    frames: [
      pose({ hip: [90, 96], torso: -22, head: -15, armN: [90, 90], armF: { to: [146, 70] }, legN: { to: [104, 128] }, legF: { to: [68, 128] }, footN: 0, footF: 0, props: ["chair", "dumbbells"], chairX: 148 }),
      pose({ hip: [90, 96], torso: -22, head: -15, armN: [-168, 92], armF: { to: [146, 70] }, legN: { to: [104, 128] }, legF: { to: [68, 128] }, footN: 0, footF: 0, props: ["chair", "dumbbells"], chairX: 148 }),
    ],
    steps: [0, 0, 0, 1, 0],
  },
  "Band pull-apart": {
    frames: [
      pose({ hip: [100, 86], torso: -90, head: -90, armN: { to: [104, 58], k: 1 }, armF: { to: [96, 58] }, legN: [86, 90], legF: [94, 90], footN: 0, footF: 180 }),
      pose({ hip: [100, 86], torso: -90, head: -90, armN: [-4, 0], armF: [184, 180], legN: [86, 90], legF: [94, 90], footN: 0, footF: 180 }),
    ],
    steps: [0, 0, 1, 1, 0],
  },
  Superman: {
    frames: [
      pose({ hip: [96, LIE + 1], torso: 180, head: 180, armN: [-176, 180], armF: [-178, 180], legN: [1, 1], legF: [2, 2], footN: 80, footF: 80, props: ["mat"] }),
      pose({ hip: [96, LIE + 2], torso: -170, head: -168, armN: [-162, -162], armF: [-164, -164], legN: [-9, -9], legF: [-8, -8], footN: 70, footF: 70, props: ["mat"] }),
    ],
    steps: [0, 0, 1, 1, 0],
  },
  "Bird dog": {
    frames: [P(QUAD), with_(QUAD, { armF: [-6, -6], legN: [180, 180], footN: 92 })],
    steps: [0, 1, 1, 0],
  },
  "Reverse fly": {
    frames: [P(HINGE), with_(HINGE, { armN: [178, 165], armF: [176, 163] })],
    steps: [0, 0, 1, 1, 0],
  },

  // ───────────── CHEST ─────────────
  "Wall push-ups": {
    frames: [
      pose({ hip: at([100, 128], -90 + 12, 44), torso: -78, head: -78, armN: { to: [147, 54] }, armF: { to: [146, 56] }, legN: [102, 102], legF: [102, 102], footN: 0, footF: 0, props: ["wall"], wallX: 150 }),
      pose({ hip: at([100, 128], -90 + 19, 44), torso: -71, head: -74, armN: { to: [147, 54] }, armF: { to: [146, 56] }, legN: [109, 109], legF: [109, 109], footN: 0, footF: 0, props: ["wall"], wallX: 150 }),
    ],
    steps: [0, 0, 1, 0],
  },
  "Knee push-ups": {
    frames: [
      P(QUAD),
      pose({ hip: at([62, 124], ang([62, 124], [110, 93]), 22), torso: ang([62, 124], [110, 93]), armN: { to: [110, FL] }, armF: { to: [107, FL] }, legN: [ang([110, 93], [62, 124]), -150], legF: [ang([110, 93], [62, 124]), -146], footN: -170, footF: -165, props: ["mat"] }),
      pose({ hip: at([62, 124], ang([62, 124], [117, 113]), 22), torso: ang([62, 124], [117, 113]), head: -5, armN: { to: [110, FL] }, armF: { to: [107, FL] }, legN: [ang([117, 113], [62, 124]), -150], legF: [ang([117, 113], [62, 124]), -146], footN: -170, footF: -165, props: ["mat"] }),
    ],
    steps: [0, 1, 2, 1],
  },
  "Push-ups": {
    frames: [P(plankAt([110, 93])), with_(plankAt([115, 112]), { head: -2 })],
    steps: [0, 0, 1, 0],
  },
  "Floor press": {
    frames: [
      with_(LIEBENT, { armN: [12, -90], armF: [8, -92], props: ["mat", "dumbbells"] }),
      with_(LIEBENT, { armN: [-90, -90], armF: [-92, -92], props: ["mat", "dumbbells"] }),
    ],
    steps: [0, 0, 1, 0],
  },
};
