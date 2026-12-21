// Step-by-step line drawings for each exercise (side view, facing right).
// Angles are in degrees on screen: 0 = right (forward), 90 = down, -90 = up, 180 = left (behind).
// The floor is at y = 128 in a 200 × 140 box. Drawn by hand from joint angles — no AI.

export type Prop = "mat" | "dumbbells" | "kettlebell" | "band" | "chair" | "wall" | "step" | "sofa";

export interface Pose {
  hip: [number, number];
  torso: number; // hip → neck
  head?: number; // neck → head (defaults to torso)
  armN: [number, number]; // near arm: shoulder → elbow, elbow → hand
  armF: [number, number]; // far arm (drawn lighter)
  legN: [number, number]; // near leg: hip → knee, knee → ankle
  legF: [number, number];
  footN?: number; // ankle → toes (defaults to shin − 90)
  footF?: number;
  props?: Prop[];
  chairX?: number;
  wallX?: number;
  stepX?: number;
  sofaX?: number;
}

export interface ExerciseArt {
  frames: Pose[]; // key positions, in order
  steps: number[]; // for each text step, which frame shows it
}

// Common positions to start from.
export const STAND: Pose = { hip: [100, 84], torso: -90, armN: [95, 95], armF: [85, 85], legN: [90, 90], legF: [90, 90] };

const BASE: Record<string, ExerciseArt> = {
  Squats: {
    frames: [
      STAND,
      { hip: [92, 103.5], torso: -58, head: -70, armN: [-5, -5], armF: [0, 0], legN: [10, 110], legF: [12, 108] },
    ],
    steps: [0, 1, 1, 0],
  },
  "Glute bridges": {
    frames: [
      { hip: [100, 120], torso: 180, armN: [178, 178], armF: [178, 178], legN: [-50, 50], legF: [-46, 52], props: ["mat"] },
      { hip: [100, 108], torso: 152, head: 180, armN: [178, 178], armF: [178, 178], legN: [-15, 80], legF: [-12, 82], props: ["mat"] },
    ],
    steps: [0, 0, 1, 1, 0],
  },
  Plank: {
    frames: [{ hip: [96, 110], torso: 0, head: 0, armN: [90, 0], armF: [88, 0], legN: [170, 170], legF: [170, 170], footN: 100, footF: 100, props: ["mat"] }],
    steps: [0, 0, 0, 0, 0],
  },
};

import { ART_A } from "./art/partA";
import { ART_B } from "./art/partB";

export const ART: Record<string, ExerciseArt> = { ...ART_A, ...ART_B, ...BASE };
