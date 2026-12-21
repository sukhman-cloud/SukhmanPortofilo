// Home exercise library. Static reference content, no AI.
export type Part = "glutes" | "legs" | "thighs" | "calves" | "core" | "obliques" | "back" | "chest" | "shoulders" | "arms" | "full" | "cardio" | "mobility";
export type Equip = "mat" | "dumbbells" | "band" | "chair" | "stairs" | "rope" | "kettlebell" | "wall";
export type Pain = "knees" | "back" | "shoulders" | "wrists" | "neck";
export type Pattern = "squat" | "hinge" | "lunge" | "bridge" | "abduct" | "calf" | "push" | "pull" | "press" | "biceps" | "triceps" | "core" | "rotate" | "cardio" | "warmup" | "stretch" | "yoga";

export interface LibEx {
  name: string;          // display name, English
  part: Part;            // main body part (used for filters)
  muscles: string[];     // e.g. ["Glutes", "Hamstrings"]
  equip: Equip[];        // equipment REQUIRED; [] = nothing needed. Do not list "mat" as required unless truly needed.
  level: 1 | 2 | 3;      // 1 beginner, 2 intermediate, 3 advanced
  kind: "reps" | "time"; // counted in reps, or held/done for time
  pattern: Pattern;
  met: number;           // MET value for calorie estimate (strength ~3.5-6, HIIT ~8, yoga/stretch ~2.3-3)
  reps: string;          // suggested dose, e.g. "10-15", "8-12 each side", "20-40 s"
  perSide?: boolean;
  steps: string[];       // 3-5 numbered-style instructions (no numbers in text)
  tips: string[];        // 2-3 form cues
  mistakes: string[];    // 1-2 common mistakes
  avoid: Pain[];         // pain areas for which this should be skipped or swapped
  easier?: string;       // easier variation, one sentence
  harder?: string;       // harder variation, one sentence
}

export const LIBRARY: LibEx[] = [
  // ───────────── GLUTES ─────────────
  {
    name: "Glute bridges", part: "glutes", muscles: ["Glutes", "Hamstrings", "Lower back"], equip: [], level: 1, kind: "reps", pattern: "bridge", met: 3.5, reps: "12-15",
    steps: ["Lie on your back with knees bent and feet flat, hip-width apart.", "Keep your arms by your sides, palms down.", "Press through your heels and lift your hips until your body is straight from knees to shoulders.", "Squeeze your glutes at the top for one second.", "Lower your hips slowly to the floor."],
    tips: ["Push through your heels, not your toes.", "Keep your ribs down so your back does not arch.", "Feel the work in your glutes, not your lower back."],
    mistakes: ["Lifting too high and arching the lower back.", "Letting the knees fall inward."],
    avoid: [], easier: "Do a smaller lift and hold the top for a short time.", harder: "Place a dumbbell on your hips or do it on one leg.",
  },
  {
    name: "Hip thrusts", part: "glutes", muscles: ["Glutes", "Hamstrings"], equip: [], level: 2, kind: "reps", pattern: "bridge", met: 4, reps: "10-15",
    steps: ["Sit on the floor with your upper back against the edge of a sofa or sturdy bed.", "Bend your knees and place your feet flat, hip-width apart.", "Tuck your chin slightly and drive your hips up until your thighs are level with the floor.", "Squeeze your glutes hard at the top.", "Lower your hips with control and repeat."],
    tips: ["Shins should be roughly upright at the top.", "Keep your eyes looking forward, not at the ceiling.", "Make sure the furniture cannot slide."],
    mistakes: ["Arching the lower back instead of using the glutes.", "Feet too far forward, which shifts work to the hamstrings."],
    avoid: [], easier: "Do glute bridges on the floor instead.", harder: "Hold a dumbbell across your hips or add a band above the knees.",
  },
  {
    name: "Single-leg glute bridge", part: "glutes", muscles: ["Glutes", "Hamstrings", "Core"], equip: [], level: 2, kind: "reps", pattern: "bridge", met: 4, reps: "8-12 each side", perSide: true,
    steps: ["Lie on your back with knees bent and feet flat.", "Lift one foot and straighten that leg, or hug that knee in.", "Press through the heel on the floor and lift your hips.", "Keep your hips level at the top and squeeze.", "Lower slowly, finish the set, then switch sides."],
    tips: ["Keep both hips at the same height.", "Move slowly; control matters more than height."],
    mistakes: ["Letting one hip drop.", "Pushing through the toes."],
    avoid: [], easier: "Keep both feet down and shift more weight onto one leg.", harder: "Place your foot on a low step or pause for three seconds at the top.",
  },
  {
    name: "Donkey kicks", part: "glutes", muscles: ["Glutes"], equip: [], level: 1, kind: "reps", pattern: "bridge", met: 3.5, reps: "12-15 each side", perSide: true,
    steps: ["Start on hands and knees, hands under shoulders and knees under hips.", "Keep one knee bent at ninety degrees.", "Lift that leg up, pushing the sole of your foot toward the ceiling.", "Stop when your thigh is in line with your body.", "Lower with control and repeat, then switch sides."],
    tips: ["Keep your back flat like a table.", "Squeeze the glute to lift, do not swing."],
    mistakes: ["Arching the lower back to lift higher.", "Rocking the body side to side."],
    avoid: ["wrists"], easier: "Rest on your forearms instead of your hands.", harder: "Add a band around your thighs or a light dumbbell behind the knee.",
  },
  {
    name: "Fire hydrants", part: "glutes", muscles: ["Glutes", "Outer hips"], equip: [], level: 1, kind: "reps", pattern: "abduct", met: 3.5, reps: "12-15 each side", perSide: true,
    steps: ["Start on hands and knees with a flat back.", "Keep your knee bent and lift one leg out to the side.", "Raise it until your thigh is about level with your hip.", "Pause, then lower slowly.", "Finish the set and switch sides."],
    tips: ["Keep your hips facing the floor.", "Move only the leg, not the whole body."],
    mistakes: ["Leaning away from the working leg.", "Rushing the reps."],
    avoid: ["wrists"], easier: "Do it on your forearms with a smaller range.", harder: "Add a band above the knees.",
  },
  {
    name: "Glute kickback", part: "glutes", muscles: ["Glutes", "Hamstrings"], equip: [], level: 1, kind: "reps", pattern: "bridge", met: 3.5, reps: "12-15 each side", perSide: true,
    steps: ["Start on hands and knees with a flat back.", "Straighten one leg behind you with toes lightly on the floor.", "Lift the straight leg up to hip height.", "Squeeze your glute at the top.", "Lower with control and repeat, then switch sides."],
    tips: ["Stop at hip height to protect your lower back.", "Keep your neck long, eyes on the floor."],
    mistakes: ["Swinging the leg too high.", "Letting the belly sag."],
    avoid: ["wrists"], easier: "Stand and hold a chair, then kick one leg back gently.", harder: "Add a band or ankle weight.",
  },
  {
    name: "Banded glute kickback", part: "glutes", muscles: ["Glutes", "Hamstrings"], equip: ["band"], level: 2, kind: "reps", pattern: "bridge", met: 4, reps: "12-15 each side", perSide: true,
    steps: ["Loop a band around both feet or hook it under the hands on all fours.", "Start on hands and knees with a flat back.", "Push one foot back against the band until the leg is straight at hip height.", "Squeeze the glute and pause.", "Return slowly against the band and repeat."],
    tips: ["Control the band on the way back.", "Keep hips square to the floor."],
    mistakes: ["Arching the back at the top.", "Letting the band snap the leg back."],
    avoid: ["wrists"], easier: "Use a lighter band or no band.", harder: "Use a stronger band and pause for two seconds at the top.",
  },
  {
    name: "Frog pumps", part: "glutes", muscles: ["Glutes"], equip: [], level: 1, kind: "reps", pattern: "bridge", met: 3.5, reps: "15-25",
    steps: ["Lie on your back and press the soles of your feet together.", "Let your knees fall open and bring your heels close to your hips.", "Press the outer edges of your feet down and lift your hips.", "Squeeze hard at the top.", "Lower and repeat at a steady pace."],
    tips: ["Keep your chin slightly tucked.", "Short, controlled pumps work well."],
    mistakes: ["Arching the lower back.", "Pulling with the neck."],
    avoid: [], easier: "Do fewer reps with a short pause between each.", harder: "Place a dumbbell on your hips.",
  },
  {
    name: "Curtsy lunge", part: "glutes", muscles: ["Glutes", "Outer hips", "Quads"], equip: [], level: 2, kind: "reps", pattern: "lunge", met: 4.5, reps: "8-12 each side", perSide: true,
    steps: ["Stand tall with feet hip-width apart.", "Step one foot back and across behind the other, like a curtsy.", "Bend both knees and lower until the front thigh is near level.", "Push through the front heel to stand up.", "Repeat, then switch sides."],
    tips: ["Keep your chest up and hips facing forward.", "Front knee follows the line of the toes."],
    mistakes: ["Stepping too far across, which twists the knee.", "Letting the front knee cave in."],
    avoid: ["knees"], easier: "Hold a chair for balance and go only halfway down.", harder: "Hold dumbbells at your sides.",
  },

  // ───────────── LEGS ─────────────
  {
    name: "Squats", part: "legs", muscles: ["Quads", "Glutes", "Hamstrings"], equip: [], level: 1, kind: "reps", pattern: "squat", met: 5, reps: "12-15",
    steps: ["Stand with feet shoulder-width apart, toes slightly out.", "Push your hips back and bend your knees as if sitting on a chair.", "Lower until your thighs are about level with the floor, or as low as is comfortable.", "Push through your whole foot to stand up tall."],
    tips: ["Keep your chest up and back straight.", "Knees follow the direction of your toes.", "Keep your heels on the floor."],
    mistakes: ["Knees caving inward.", "Rounding the back at the bottom."],
    avoid: ["knees"], easier: "Squat down to a chair and stand back up.", harder: "Hold a dumbbell at your chest or add a pause at the bottom.",
  },
  {
    name: "Goblet squat", part: "legs", muscles: ["Quads", "Glutes", "Core"], equip: ["dumbbells"], level: 2, kind: "reps", pattern: "squat", met: 5, reps: "10-12",
    steps: ["Hold one dumbbell or kettlebell close to your chest with both hands.", "Stand with feet shoulder-width apart, toes slightly out.", "Sit your hips down between your heels, keeping your chest tall.", "Go as low as you can with a straight back.", "Drive up through your feet to stand."],
    tips: ["Keep the weight touching your chest.", "Elbows point down toward your knees."],
    mistakes: ["Letting the weight pull the chest forward.", "Lifting the heels."],
    avoid: ["knees"], easier: "Do bodyweight squats to a chair.", harder: "Use a heavier weight or slow the lowering to three seconds.",
  },
  {
    name: "Lunges", part: "legs", muscles: ["Quads", "Glutes", "Hamstrings"], equip: [], level: 2, kind: "reps", pattern: "lunge", met: 4.5, reps: "8-12 each side", perSide: true,
    steps: ["Stand tall with feet hip-width apart.", "Take a big step forward with one foot.", "Lower your back knee toward the floor until both knees are bent about ninety degrees.", "Push through the front heel to step back to standing.", "Repeat on the other side."],
    tips: ["Keep your body upright.", "Front knee stays over the ankle, not far past the toes."],
    mistakes: ["Taking too short a step.", "Banging the back knee on the floor."],
    avoid: ["knees"], easier: "Do reverse lunges while holding a chair.", harder: "Hold dumbbells at your sides.",
  },
  {
    name: "Reverse lunge", part: "legs", muscles: ["Glutes", "Quads", "Hamstrings"], equip: [], level: 1, kind: "reps", pattern: "lunge", met: 4.5, reps: "8-12 each side", perSide: true,
    steps: ["Stand tall with feet hip-width apart.", "Step one foot straight back.", "Bend both knees and lower gently until the back knee is close to the floor.", "Push through the front heel to return to standing.", "Repeat, then switch sides."],
    tips: ["Most of your weight stays on the front leg.", "This is often easier on the knees than forward lunges."],
    mistakes: ["Leaning the chest far forward.", "Stepping back in a narrow line, which hurts balance."],
    avoid: ["knees"], easier: "Hold a chair or wall and go only halfway down.", harder: "Hold dumbbells or step back from a low step.",
  },
  {
    name: "Romanian deadlift", part: "legs", muscles: ["Hamstrings", "Glutes", "Lower back"], equip: ["dumbbells"], level: 2, kind: "reps", pattern: "hinge", met: 5, reps: "10-12",
    steps: ["Stand with feet hip-width apart, a dumbbell in each hand in front of your thighs.", "Keep a soft bend in your knees.", "Push your hips back and slide the weights down the front of your legs.", "Stop when you feel a stretch in your hamstrings, with your back still flat.", "Squeeze your glutes and push your hips forward to stand tall."],
    tips: ["Keep the weights close to your legs.", "Think hips back, not bending down.", "Keep your neck in line with your spine."],
    mistakes: ["Rounding the back to reach lower.", "Bending the knees too much so it becomes a squat."],
    avoid: ["back"], easier: "Practise the hinge with no weight and hands on your hips.", harder: "Use heavier dumbbells or do it on one leg.",
  },
  {
    name: "Good morning", part: "legs", muscles: ["Hamstrings", "Glutes", "Lower back"], equip: [], level: 2, kind: "reps", pattern: "hinge", met: 4, reps: "10-15",
    steps: ["Stand with feet hip-width apart and hands lightly behind your head or crossed on your chest.", "Keep a small bend in your knees.", "Push your hips back and lean your chest forward with a flat back.", "Stop when you feel a hamstring stretch, about halfway.", "Squeeze your glutes to return to standing."],
    tips: ["Move slowly and keep your back straight.", "You can stand on a band and hold it at your shoulders for resistance."],
    mistakes: ["Rounding the spine.", "Pulling on the head with the hands."],
    avoid: ["back"], easier: "Use a smaller range with hands on your hips.", harder: "Stand on a band and hold it behind your shoulders.",
  },
  {
    name: "Step-ups", part: "legs", muscles: ["Quads", "Glutes"], equip: ["stairs"], level: 1, kind: "reps", pattern: "lunge", met: 5, reps: "10-12 each side", perSide: true,
    steps: ["Stand facing the bottom stair or a sturdy low step.", "Place one whole foot on the step.", "Press through that heel to step up and bring the other foot up.", "Step down slowly, one foot at a time.", "Finish the set, then lead with the other leg."],
    tips: ["Use the hand rail if you need balance.", "Let the top leg do the work, do not push off the bottom foot."],
    mistakes: ["Only the toes on the step.", "Knee caving inward as you rise."],
    avoid: ["knees"], easier: "Use a lower step and hold the rail.", harder: "Hold dumbbells or use a higher step.",
  },
  {
    name: "Wall sit", part: "legs", muscles: ["Quads", "Glutes"], equip: ["wall"], level: 1, kind: "time", pattern: "squat", met: 4, reps: "20-45 s",
    steps: ["Stand with your back against a wall.", "Walk your feet about two feet forward.", "Slide down until your knees are bent, up to ninety degrees.", "Hold the position and breathe steadily.", "Slide back up to finish."],
    tips: ["Knees stay over the ankles.", "Press your lower back gently into the wall."],
    mistakes: ["Holding your breath.", "Going lower than your knees can handle."],
    avoid: ["knees"], easier: "Slide only partway down.", harder: "Hold a dumbbell on your thighs or hold longer.",
  },
  {
    name: "Bulgarian split squat", part: "legs", muscles: ["Quads", "Glutes", "Hamstrings"], equip: ["chair"], level: 3, kind: "reps", pattern: "lunge", met: 5, reps: "8-10 each side", perSide: true,
    steps: ["Stand about two feet in front of a sturdy chair placed against a wall.", "Rest the top of one foot on the chair seat behind you.", "Lower your back knee toward the floor, keeping your chest up.", "Push through the front heel to rise.", "Finish the set, then switch legs."],
    tips: ["Most of the weight stays on the front foot.", "Put the chair against a wall so it cannot slide."],
    mistakes: ["Front foot too close to the chair.", "Losing balance by rushing."],
    avoid: ["knees"], easier: "Do reverse lunges or split squats with the back foot on the floor.", harder: "Hold dumbbells at your sides.",
  },

  // ───────────── THIGHS (inner / outer) ─────────────
  {
    name: "Side leg raises", part: "thighs", muscles: ["Outer thighs", "Glutes"], equip: [], level: 1, kind: "reps", pattern: "abduct", met: 3, reps: "12-15 each side", perSide: true,
    steps: ["Lie on your side with legs straight and stacked.", "Rest your head on your lower arm.", "Lift the top leg up to about hip height or a little higher.", "Lower slowly without letting it drop.", "Finish the set and switch sides."],
    tips: ["Point the toes forward, not up.", "Keep your hips stacked; do not roll back."],
    mistakes: ["Swinging the leg too high.", "Rolling the hips backward."],
    avoid: [], easier: "Bend the bottom knee for more stability.", harder: "Add a band above the knees or an ankle weight.",
  },
  {
    name: "Clamshells", part: "thighs", muscles: ["Outer hips", "Glutes"], equip: [], level: 1, kind: "reps", pattern: "abduct", met: 3, reps: "15-20 each side", perSide: true,
    steps: ["Lie on your side with knees bent and feet together.", "Keep your hips stacked and head resting on your arm.", "Keeping feet touching, lift the top knee up.", "Pause, then lower slowly.", "Finish the set and switch sides."],
    tips: ["Move only from the hip.", "Keep the pelvis still."],
    mistakes: ["Rolling the hips back to lift higher.", "Moving too fast."],
    avoid: [], easier: "Use a smaller range of motion.", harder: "Add a band just above the knees.",
  },
  {
    name: "Banded lateral walk", part: "thighs", muscles: ["Outer hips", "Glutes"], equip: ["band"], level: 1, kind: "reps", pattern: "abduct", met: 4, reps: "10-12 steps each way",
    steps: ["Place a band just above the knees or around the ankles.", "Stand with feet hip-width apart and bend slightly into a quarter squat.", "Step sideways with one foot, then follow with the other.", "Keep tension on the band the whole time.", "Walk the set one way, then come back."],
    tips: ["Stay low and keep your chest up.", "Small, controlled steps are best."],
    mistakes: ["Letting the feet come fully together.", "Standing up tall between steps."],
    avoid: [], easier: "Use a lighter band above the knees.", harder: "Move the band to the ankles or use a stronger band.",
  },
  {
    name: "Sumo squat", part: "thighs", muscles: ["Inner thighs", "Glutes", "Quads"], equip: [], level: 1, kind: "reps", pattern: "squat", met: 5, reps: "12-15",
    steps: ["Stand with feet wider than shoulders, toes turned out.", "Keep your chest up and hands at your chest.", "Bend your knees and lower your hips straight down.", "Push your knees out in line with your toes.", "Press up through your heels to stand."],
    tips: ["Knees point the same way as the toes.", "Squeeze inner thighs and glutes as you stand."],
    mistakes: ["Knees falling inward.", "Leaning forward too much."],
    avoid: ["knees"], easier: "Go only halfway down.", harder: "Hold one dumbbell between your legs with both hands.",
  },
  {
    name: "Inner thigh lift", part: "thighs", muscles: ["Inner thighs"], equip: [], level: 1, kind: "reps", pattern: "abduct", met: 3, reps: "12-15 each side", perSide: true,
    steps: ["Lie on your side and cross the top leg over, placing that foot flat in front of the bottom knee.", "Keep the bottom leg straight.", "Lift the bottom leg a few inches off the floor.", "Lower slowly and repeat.", "Switch sides after the set."],
    tips: ["It is a small movement; that is fine.", "Keep the toes of the lifting leg pointing forward."],
    mistakes: ["Rolling the body back.", "Swinging instead of lifting."],
    avoid: [], easier: "Do fewer reps with a pause between each.", harder: "Hold each lift for two seconds or add an ankle weight.",
  },

  // ───────────── CALVES ─────────────
  {
    name: "Calf raises", part: "calves", muscles: ["Calves"], equip: [], level: 1, kind: "reps", pattern: "calf", met: 3, reps: "15-20",
    steps: ["Stand tall with feet hip-width apart, hold a wall or chair if needed.", "Rise up onto the balls of your feet.", "Pause at the top for one second.", "Lower your heels slowly to the floor."],
    tips: ["Go straight up, do not roll to the outer edge.", "Lower slowly for the best effect."],
    mistakes: ["Bouncing quickly.", "Bending the knees to help."],
    avoid: [], easier: "Hold a wall and do a smaller lift.", harder: "Do them on the edge of a stair or hold dumbbells.",
  },
  {
    name: "Single-leg calf raise", part: "calves", muscles: ["Calves"], equip: [], level: 2, kind: "reps", pattern: "calf", met: 3.5, reps: "10-15 each side", perSide: true,
    steps: ["Stand on one foot, lightly holding a wall for balance.", "Rise up onto the ball of your foot as high as you can.", "Pause at the top.", "Lower slowly and repeat, then switch feet."],
    tips: ["Keep the standing knee straight but not locked.", "Use the wall only for balance."],
    mistakes: ["Rushing the reps.", "Leaning on the wall too much."],
    avoid: [], easier: "Do two-foot calf raises.", harder: "Do it on a stair edge so the heel can drop lower.",
  },

  // ───────────── CORE ─────────────
  {
    name: "Plank", part: "core", muscles: ["Abs", "Shoulders", "Glutes"], equip: [], level: 1, kind: "time", pattern: "core", met: 3.8, reps: "20-40 s",
    steps: ["Place your forearms on the floor with elbows under shoulders.", "Step your feet back so your body is in a straight line.", "Tighten your belly and squeeze your glutes.", "Hold and breathe steadily.", "Lower your knees to rest."],
    tips: ["Keep your hips level with your shoulders.", "Look at the floor to keep your neck neutral."],
    mistakes: ["Hips sagging toward the floor.", "Hips lifted too high."],
    avoid: ["shoulders"], easier: "Keep your knees on the floor.", harder: "Lift one foot or one arm for a few seconds at a time.",
  },
  {
    name: "Crunches", part: "core", muscles: ["Abs"], equip: [], level: 1, kind: "reps", pattern: "core", met: 3.8, reps: "12-20",
    steps: ["Lie on your back with knees bent and feet flat.", "Place your fingertips lightly behind your ears or cross your arms on your chest.", "Breathe out and curl your shoulders off the floor.", "Pause, then lower slowly."],
    tips: ["Keep space between chin and chest.", "Lift with your belly, not your neck."],
    mistakes: ["Pulling on the head.", "Sitting all the way up."],
    avoid: ["back", "neck"], easier: "Reach your hands toward your knees with a smaller curl.", harder: "Hold the top for two seconds or hold a light weight on your chest.",
  },
  {
    name: "Dead bug", part: "core", muscles: ["Deep abs", "Hip flexors"], equip: [], level: 1, kind: "reps", pattern: "core", met: 3.5, reps: "8-10 each side", perSide: true,
    steps: ["Lie on your back with arms pointing to the ceiling.", "Lift your legs with knees bent at ninety degrees over your hips.", "Press your lower back gently into the floor.", "Slowly lower one arm overhead and the opposite leg toward the floor.", "Return and switch sides."],
    tips: ["Move slowly and breathe out as you extend.", "Only go as low as you can keep your back flat."],
    mistakes: ["Lower back lifting off the floor.", "Moving too fast."],
    avoid: [], easier: "Move only the legs, tapping a heel to the floor.", harder: "Hold a light dumbbell in your hands or straighten the legs more.",
  },
  {
    name: "Leg raises", part: "core", muscles: ["Lower abs", "Hip flexors"], equip: [], level: 2, kind: "reps", pattern: "core", met: 3.8, reps: "8-12",
    steps: ["Lie on your back with legs straight and hands under your hips or by your sides.", "Press your lower back gently into the floor.", "Lift both legs up until they point to the ceiling.", "Lower them slowly, stopping before your back arches."],
    tips: ["Control the lowering part.", "A slight bend in the knees is fine."],
    mistakes: ["Arching the lower back.", "Swinging the legs up."],
    avoid: ["back", "neck"], easier: "Keep the knees bent or lower one leg at a time.", harder: "Pause with the legs just above the floor.",
  },
  {
    name: "Flutter kicks", part: "core", muscles: ["Lower abs", "Hip flexors"], equip: [], level: 2, kind: "time", pattern: "core", met: 4, reps: "20-30 s",
    steps: ["Lie on your back with hands under your hips.", "Lift both legs a little off the floor.", "Kick the legs up and down in small, quick movements.", "Keep your lower back pressed down.", "Lower the legs to rest."],
    tips: ["Higher legs are easier on the back.", "Keep breathing."],
    mistakes: ["Back arching off the floor.", "Holding your breath."],
    avoid: ["back"], easier: "Keep the legs higher and knees slightly bent.", harder: "Lift your head and shoulders off the floor too.",
  },
  {
    name: "Hollow hold", part: "core", muscles: ["Abs", "Hip flexors"], equip: [], level: 3, kind: "time", pattern: "core", met: 4, reps: "15-30 s",
    steps: ["Lie on your back with arms overhead and legs straight.", "Press your lower back firmly into the floor.", "Lift your shoulders, arms and legs off the floor.", "Hold a shallow banana shape and breathe.", "Lower slowly to rest."],
    tips: ["The lower back must stay down.", "Bring arms and legs higher to make it easier."],
    mistakes: ["Back lifting off the floor.", "Straining the neck."],
    avoid: ["back", "neck"], easier: "Bend your knees and keep arms by your sides.", harder: "Lower arms and legs closer to the floor.",
  },
  {
    name: "Mountain climbers", part: "core", muscles: ["Abs", "Shoulders", "Hip flexors"], equip: [], level: 2, kind: "time", pattern: "cardio", met: 8, reps: "20-30 s",
    steps: ["Start in a high plank with hands under shoulders.", "Drive one knee toward your chest.", "Switch legs quickly, like running in place.", "Keep your hips low and steady."],
    tips: ["Keep your shoulders over your hands.", "Go slower to keep good form."],
    mistakes: ["Bouncing the hips up and down.", "Letting the shoulders drift behind the hands."],
    avoid: ["wrists", "shoulders"], easier: "Step the knees in slowly, or do it with hands on a chair.", harder: "Go faster or bring the knee toward the opposite elbow.",
  },

  // ───────────── OBLIQUES ─────────────
  {
    name: "Side plank", part: "obliques", muscles: ["Obliques", "Shoulders", "Outer hips"], equip: [], level: 2, kind: "time", pattern: "core", met: 3.8, reps: "15-30 s each side", perSide: true,
    steps: ["Lie on your side with your elbow under your shoulder.", "Stack your feet or stagger them for balance.", "Lift your hips so your body forms a straight line.", "Hold and breathe.", "Lower and switch sides."],
    tips: ["Push the floor away with your forearm.", "Keep hips lifted and forward."],
    mistakes: ["Hips sagging down.", "Shoulder shrugging toward the ear."],
    avoid: ["shoulders"], easier: "Keep the bottom knee on the floor.", harder: "Lift the top leg or reach the top arm up.",
  },
  {
    name: "Russian twists", part: "obliques", muscles: ["Obliques", "Abs"], equip: [], level: 2, kind: "reps", pattern: "rotate", met: 4, reps: "10-16 each side",
    steps: ["Sit with knees bent and heels on the floor.", "Lean back a little with a straight back.", "Clasp your hands at your chest.", "Turn your chest to one side, then the other."],
    tips: ["Rotate from the ribs, not just the arms.", "Keep your back long."],
    mistakes: ["Rounding the back.", "Swinging fast without control."],
    avoid: ["back"], easier: "Lean back less and keep feet down.", harder: "Hold a dumbbell or lift your feet.",
  },
  {
    name: "Bicycle crunches", part: "obliques", muscles: ["Obliques", "Abs"], equip: [], level: 2, kind: "reps", pattern: "rotate", met: 4, reps: "10-15 each side",
    steps: ["Lie on your back with hands lightly behind your head.", "Lift your shoulders and bring knees to tabletop.", "Bring one elbow toward the opposite knee as the other leg straightens.", "Switch sides in a slow pedalling motion."],
    tips: ["Move slowly and turn the shoulder, not just the elbow.", "Keep the lower back down."],
    mistakes: ["Pulling on the neck.", "Pedalling too fast."],
    avoid: ["back", "neck"], easier: "Keep the head down and just do the leg motion.", harder: "Pause for two seconds on each twist.",
  },
  {
    name: "Heel taps", part: "obliques", muscles: ["Obliques"], equip: [], level: 1, kind: "reps", pattern: "core", met: 3.5, reps: "12-20 each side",
    steps: ["Lie on your back with knees bent and feet flat, a little wider than hips.", "Lift your head and shoulders slightly.", "Reach one hand down to tap that heel.", "Switch to the other side."],
    tips: ["Side-bend at the waist, keep shoulders lifted.", "Keep your chin off your chest."],
    mistakes: ["Dropping the head between reps.", "Rushing."],
    avoid: ["neck"], easier: "Keep your head down on the floor.", harder: "Pause at each side.",
  },
  {
    name: "Pallof press", part: "obliques", muscles: ["Obliques", "Deep abs"], equip: ["band"], level: 1, kind: "reps", pattern: "core", met: 3.5, reps: "10-12 each side", perSide: true,
    steps: ["Anchor a band at chest height, for example in a closed door with a door anchor.", "Stand side-on to the anchor and hold the band at your chest with both hands.", "Step away until you feel tension.", "Press your hands straight out and resist the twist.", "Bring the hands back to your chest and repeat, then switch sides."],
    tips: ["Keep your hips and shoulders square.", "Stand with soft knees and a tight belly."],
    mistakes: ["Letting the band twist your body.", "Standing too close with no tension."],
    avoid: [], easier: "Step closer to the anchor for less tension.", harder: "Hold the arms out for five seconds per rep.",
  },
  {
    name: "Wood chop", part: "obliques", muscles: ["Obliques", "Shoulders", "Glutes"], equip: ["dumbbells"], level: 2, kind: "reps", pattern: "rotate", met: 4.5, reps: "10-12 each side", perSide: true,
    steps: ["Hold one dumbbell with both hands by one hip.", "Bend your knees a little.", "Turn and lift the weight diagonally up across your body, above the opposite shoulder.", "Pivot the back foot as you turn.", "Lower back to the hip with control and repeat, then switch sides."],
    tips: ["Turn through the chest and hips together.", "Use a light weight first."],
    mistakes: ["Twisting only the lower back.", "Swinging a heavy weight."],
    avoid: ["back"], easier: "Do it with no weight or a water bottle.", harder: "Use a heavier dumbbell and slow the lowering.",
  },

  // ───────────── BACK / POSTURE ─────────────
  {
    name: "Bent-over rows", part: "back", muscles: ["Upper back", "Lats", "Biceps"], equip: ["dumbbells"], level: 2, kind: "reps", pattern: "pull", met: 4.5, reps: "10-12",
    steps: ["Hold a dumbbell in each hand.", "Bend your knees slightly and hinge forward from the hips with a flat back.", "Let the arms hang below the shoulders.", "Pull the weights toward your lower ribs, squeezing shoulder blades.", "Lower slowly."],
    tips: ["Lead with the elbows.", "Keep your neck in line with your back."],
    mistakes: ["Rounding the back.", "Jerking the weights up."],
    avoid: ["back"], easier: "Do single-arm rows with one hand on a chair.", harder: "Use heavier weights and pause at the top.",
  },
  {
    name: "Dumbbell row", part: "back", muscles: ["Lats", "Upper back", "Biceps"], equip: ["dumbbells", "chair"], level: 1, kind: "reps", pattern: "pull", met: 4, reps: "10-12 each side", perSide: true,
    steps: ["Place one hand and one knee on a sturdy chair or bed.", "Hold a dumbbell in the other hand with the arm straight.", "Keep your back flat.", "Pull the dumbbell up toward your hip.", "Lower slowly, finish the set, then switch sides."],
    tips: ["Think of pulling the elbow back, not up.", "Keep your shoulders level."],
    mistakes: ["Twisting the body to lift.", "Shrugging the shoulder."],
    avoid: [], easier: "Use a lighter weight or a filled water bottle.", harder: "Use a heavier weight and lower over three seconds.",
  },
  {
    name: "Band pull-apart", part: "back", muscles: ["Upper back", "Rear shoulders"], equip: ["band"], level: 1, kind: "reps", pattern: "pull", met: 3.5, reps: "12-20",
    steps: ["Stand tall and hold a band in front of you at shoulder height.", "Keep a small bend in your elbows.", "Pull the band apart by moving your hands out to the sides.", "Squeeze your shoulder blades together.", "Return slowly."],
    tips: ["Keep your shoulders down away from your ears.", "Great for posture after desk or phone time."],
    mistakes: ["Arching the lower back.", "Letting the band snap back."],
    avoid: [], easier: "Hold the band wider or use a lighter band.", harder: "Hold the band narrower or use a stronger band.",
  },
  {
    name: "Superman", part: "back", muscles: ["Lower back", "Glutes", "Upper back"], equip: [], level: 1, kind: "reps", pattern: "core", met: 3.5, reps: "10-12",
    steps: ["Lie face down with arms stretched forward.", "Keep your neck long and look at the floor.", "Lift your arms, chest and legs a little off the floor.", "Hold for two seconds.", "Lower slowly."],
    tips: ["A small lift is enough.", "Squeeze your glutes as you lift."],
    mistakes: ["Lifting the head and straining the neck.", "Jerking up too high."],
    avoid: ["back", "neck"], easier: "Lift only the arms, or only the legs.", harder: "Hold the top for five seconds.",
  },
  {
    name: "Bird dog", part: "back", muscles: ["Lower back", "Glutes", "Deep abs"], equip: [], level: 1, kind: "reps", pattern: "core", met: 3, reps: "8-10 each side", perSide: true,
    steps: ["Start on hands and knees with a flat back.", "Reach one arm forward and the opposite leg back.", "Hold for two seconds, keeping hips level.", "Return and switch sides."],
    tips: ["Move slowly, as if a cup of tea is on your back.", "Reach long rather than high."],
    mistakes: ["Twisting the hips.", "Lifting the leg too high."],
    avoid: ["wrists"], easier: "Move only the leg or only the arm.", harder: "Touch elbow to knee under the body between reps.",
  },
  {
    name: "Reverse fly", part: "back", muscles: ["Rear shoulders", "Upper back"], equip: ["dumbbells"], level: 2, kind: "reps", pattern: "pull", met: 3.5, reps: "10-15",
    steps: ["Hold light dumbbells and hinge forward with a flat back.", "Let the arms hang with a soft bend in the elbows.", "Lift the arms out to the sides to shoulder height.", "Squeeze your shoulder blades.", "Lower slowly."],
    tips: ["Use light weights; this is a small muscle.", "Lead with the back of the hands."],
    mistakes: ["Swinging the weights.", "Shrugging the shoulders."],
    avoid: ["back"], easier: "Sit on a chair and lean forward over your knees.", harder: "Pause at the top for two seconds.",
  },

  // ───────────── CHEST ─────────────
  {
    name: "Wall push-ups", part: "chest", muscles: ["Chest", "Triceps", "Shoulders"], equip: ["wall"], level: 1, kind: "reps", pattern: "push", met: 3, reps: "12-15",
    steps: ["Stand an arm's length from a wall.", "Place your hands on the wall at shoulder height, a little wider than shoulders.", "Bend your elbows and bring your chest toward the wall.", "Push back to the start."],
    tips: ["Keep your body in one straight line.", "Elbows angle slightly down, not straight out."],
    mistakes: ["Letting the hips sag.", "Moving only the head toward the wall."],
    avoid: [], easier: "Stand closer to the wall.", harder: "Step your feet further back.",
  },
  {
    name: "Knee push-ups", part: "chest", muscles: ["Chest", "Triceps", "Shoulders"], equip: [], level: 1, kind: "reps", pattern: "push", met: 3.8, reps: "8-12",
    steps: ["Start on your hands and knees, hands a little wider than shoulders.", "Walk your hands forward so your body is straight from knees to head.", "Bend your elbows and lower your chest toward the floor.", "Push back up."],
    tips: ["Squeeze your belly so the hips stay in line.", "Lower slowly."],
    mistakes: ["Bending only at the hips.", "Flaring elbows straight out."],
    avoid: ["wrists", "shoulders"], easier: "Do wall push-ups or push-ups with hands on a chair.", harder: "Do full push-ups.",
  },
  {
    name: "Push-ups", part: "chest", muscles: ["Chest", "Triceps", "Shoulders", "Core"], equip: [], level: 2, kind: "reps", pattern: "push", met: 4, reps: "6-12",
    steps: ["Start in a high plank, hands a little wider than shoulders.", "Keep your body straight from head to heels.", "Lower your chest toward the floor, elbows at about forty-five degrees.", "Push the floor away to return to the top."],
    tips: ["Tight belly and glutes the whole time.", "Go as low as you can with good form."],
    mistakes: ["Hips sagging.", "Doing half reps with the head dropping."],
    avoid: ["wrists", "shoulders"], easier: "Do knee push-ups or place hands on a chair.", harder: "Slow the lowering to three seconds or raise the feet on a step.",
  },
  {
    name: "Floor press", part: "chest", muscles: ["Chest", "Triceps"], equip: ["dumbbells"], level: 1, kind: "reps", pattern: "push", met: 3.5, reps: "10-12",
    steps: ["Lie on your back with knees bent, a dumbbell in each hand.", "Rest your upper arms on the floor, elbows at about forty-five degrees.", "Press the weights straight up over your chest.", "Lower until your upper arms touch the floor lightly."],
    tips: ["The floor limits the range, which is kind to shoulders.", "Keep wrists straight."],
    mistakes: ["Banging elbows on the floor.", "Letting the weights drift over the face."],
    avoid: [], easier: "Use lighter weights.", harder: "Use heavier weights or pause with elbows on the floor.",
  },

  // ───────────── SHOULDERS ─────────────
  {
    name: "Shoulder press", part: "shoulders", muscles: ["Shoulders", "Triceps"], equip: ["dumbbells"], level: 1, kind: "reps", pattern: "press", met: 4, reps: "10-12",
    steps: ["Sit or stand tall with a dumbbell in each hand at shoulder height.", "Palms face forward and elbows are under the wrists.", "Press the weights up overhead until the arms are nearly straight.", "Lower slowly back to shoulder height."],
    tips: ["Keep your ribs down; do not lean back.", "Sitting on a chair helps you stay steady."],
    mistakes: ["Arching the lower back.", "Locking the elbows hard."],
    avoid: ["shoulders"], easier: "Use water bottles or press one arm at a time.", harder: "Use heavier weights or stand on one leg.",
  },
  {
    name: "Lateral raise", part: "shoulders", muscles: ["Side shoulders"], equip: ["dumbbells"], level: 1, kind: "reps", pattern: "press", met: 3.5, reps: "10-15",
    steps: ["Stand tall with light dumbbells at your sides.", "Keep a small bend in your elbows.", "Lift your arms out to the sides up to shoulder height.", "Lower slowly."],
    tips: ["Use light weights.", "Lead with the elbows, not the hands."],
    mistakes: ["Swinging the body.", "Lifting above shoulder height with shrugged shoulders."],
    avoid: ["shoulders"], easier: "Use a band or no weight.", harder: "Pause at the top for two seconds.",
  },
  {
    name: "Front raise", part: "shoulders", muscles: ["Front shoulders"], equip: ["dumbbells"], level: 1, kind: "reps", pattern: "press", met: 3.5, reps: "10-12",
    steps: ["Stand tall holding light dumbbells in front of your thighs.", "Keep your arms nearly straight.", "Lift the weights forward to shoulder height.", "Lower slowly."],
    tips: ["Keep your core tight and body still.", "Alternate arms if it feels heavy."],
    mistakes: ["Leaning back to lift.", "Using momentum."],
    avoid: ["shoulders"], easier: "Lift one arm at a time with a lighter weight.", harder: "Pause at the top.",
  },
  {
    name: "Arnold press", part: "shoulders", muscles: ["Shoulders", "Triceps"], equip: ["dumbbells"], level: 2, kind: "reps", pattern: "press", met: 4, reps: "8-12",
    steps: ["Sit tall holding dumbbells in front of your shoulders, palms facing you.", "Press up while turning the palms to face forward.", "Finish with arms overhead.", "Reverse the turn as you lower back to the start."],
    tips: ["Move smoothly, not in jerks.", "Keep the back supported and ribs down."],
    mistakes: ["Rushing the rotation.", "Arching the back."],
    avoid: ["shoulders"], easier: "Do a regular shoulder press.", harder: "Stand up and slow the lowering.",
  },
  {
    name: "Shoulder taps", part: "shoulders", muscles: ["Shoulders", "Core"], equip: [], level: 2, kind: "reps", pattern: "core", met: 4, reps: "10-16 each side",
    steps: ["Start in a high plank with feet a little wider than hips.", "Lift one hand and tap the opposite shoulder.", "Place it back down and tap with the other hand.", "Keep your hips as still as possible."],
    tips: ["Wider feet make it more stable.", "Squeeze your glutes to stop hip sway."],
    mistakes: ["Rocking the hips side to side.", "Rushing."],
    avoid: ["wrists", "shoulders"], easier: "Do it from your knees or with hands on a chair.", harder: "Bring the feet closer together or pause on each tap.",
  },

  // ───────────── ARMS ─────────────
  {
    name: "Bicep curls", part: "arms", muscles: ["Biceps", "Forearms"], equip: ["dumbbells"], level: 1, kind: "reps", pattern: "biceps", met: 3.5, reps: "10-15",
    steps: ["Stand tall with a dumbbell in each hand, palms facing forward.", "Keep your elbows close to your sides.", "Curl the weights up toward your shoulders.", "Lower slowly until the arms are straight."],
    tips: ["Only the forearms should move.", "Lower slower than you lift."],
    mistakes: ["Swinging the body.", "Elbows moving forward."],
    avoid: [], easier: "Use lighter weights or water bottles.", harder: "Use heavier weights or pause halfway down.",
  },
  {
    name: "Hammer curl", part: "arms", muscles: ["Biceps", "Forearms"], equip: ["dumbbells"], level: 1, kind: "reps", pattern: "biceps", met: 3.5, reps: "10-15",
    steps: ["Stand tall with dumbbells at your sides, palms facing each other.", "Keep elbows close to your body.", "Curl the weights up, keeping palms facing in.", "Lower slowly."],
    tips: ["Keep your wrists straight.", "Stand tall without leaning back."],
    mistakes: ["Using momentum.", "Letting the elbows drift."],
    avoid: [], easier: "Alternate arms with lighter weights.", harder: "Use heavier weights and slow the lowering.",
  },
  {
    name: "Band bicep curl", part: "arms", muscles: ["Biceps"], equip: ["band"], level: 1, kind: "reps", pattern: "biceps", met: 3.5, reps: "12-15",
    steps: ["Stand on the middle of a band with feet hip-width apart.", "Hold the ends with palms facing forward.", "Curl your hands up toward your shoulders.", "Lower slowly against the band."],
    tips: ["Keep elbows pinned to your sides.", "Widen your stance for more tension."],
    mistakes: ["Letting the band pull the arms down fast.", "Leaning back."],
    avoid: [], easier: "Stand with feet closer together for less tension.", harder: "Use a stronger band.",
  },
  {
    name: "Overhead tricep extension", part: "arms", muscles: ["Triceps"], equip: ["dumbbells"], level: 1, kind: "reps", pattern: "triceps", met: 3.5, reps: "10-12",
    steps: ["Sit or stand tall, holding one dumbbell with both hands above your head.", "Keep your elbows pointing forward and close to your head.", "Bend your elbows and lower the weight behind your head.", "Straighten your arms to lift it back up."],
    tips: ["Only the forearms move.", "Keep your ribs down."],
    mistakes: ["Elbows flaring wide.", "Arching the back."],
    avoid: ["shoulders"], easier: "Use a lighter weight or do tricep kickbacks.", harder: "Use a heavier weight or one arm at a time.",
  },
  {
    name: "Tricep kickback", part: "arms", muscles: ["Triceps"], equip: ["dumbbells"], level: 1, kind: "reps", pattern: "triceps", met: 3.5, reps: "10-15",
    steps: ["Hold light dumbbells and hinge forward with a flat back.", "Bring your elbows up by your sides, bent at ninety degrees.", "Straighten your arms back behind you.", "Squeeze, then bend the elbows to return."],
    tips: ["Keep the upper arms still.", "Light weights work best."],
    mistakes: ["Swinging the weight.", "Dropping the elbows."],
    avoid: ["back"], easier: "Do one arm at a time with a hand on a chair.", harder: "Pause with arms straight for two seconds.",
  },
  {
    name: "Chair tricep dips", part: "arms", muscles: ["Triceps", "Shoulders"], equip: ["chair"], level: 2, kind: "reps", pattern: "triceps", met: 4, reps: "8-12",
    steps: ["Sit on the edge of a sturdy chair placed against a wall.", "Place your hands beside your hips, fingers facing forward.", "Slide your hips off the chair with knees bent.", "Bend your elbows to lower a little, then press back up."],
    tips: ["Keep your back close to the chair.", "Only lower until elbows are about ninety degrees."],
    mistakes: ["Going too deep, which strains the shoulders.", "Elbows flaring out."],
    avoid: ["shoulders", "wrists"], easier: "Keep your feet closer and use your legs more.", harder: "Straighten your legs.",
  },

  // ───────────── FULL BODY ─────────────
  {
    name: "Jumping jacks", part: "full", muscles: ["Full body", "Calves", "Shoulders"], equip: [], level: 1, kind: "time", pattern: "cardio", met: 8, reps: "30-45 s",
    steps: ["Stand with feet together and arms by your sides.", "Jump your feet out wide while lifting your arms overhead.", "Jump back to the start.", "Keep a steady rhythm."],
    tips: ["Land softly on the balls of your feet.", "Wear shoes on hard floors."],
    mistakes: ["Landing heavily on the heels.", "Locking the knees."],
    avoid: ["knees"], easier: "Step one foot out at a time instead of jumping.", harder: "Go faster or add a squat as you land.",
  },
  {
    name: "Squat to press", part: "full", muscles: ["Quads", "Glutes", "Shoulders"], equip: ["dumbbells"], level: 1, kind: "reps", pattern: "squat", met: 5.5, reps: "10-12",
    steps: ["Hold light dumbbells at your shoulders.", "Squat down with chest up.", "As you stand up, press the weights overhead.", "Lower the weights back to your shoulders and repeat."],
    tips: ["Use the leg drive to help the press.", "Keep your ribs down at the top."],
    mistakes: ["Arching the back overhead.", "Rushing the squat."],
    avoid: ["knees", "shoulders"], easier: "Use water bottles and a half squat.", harder: "Use heavier dumbbells.",
  },
  {
    name: "Inchworm", part: "full", muscles: ["Hamstrings", "Shoulders", "Core"], equip: [], level: 2, kind: "reps", pattern: "core", met: 4, reps: "5-8",
    steps: ["Stand tall and bend forward to place hands on the floor, bending knees if needed.", "Walk your hands forward to a high plank.", "Pause for a moment.", "Walk your hands back toward your feet and stand up."],
    tips: ["Bend your knees as much as you need.", "Keep your belly tight in the plank."],
    mistakes: ["Walking hands too far so the hips sag.", "Rounding hard through the lower back."],
    avoid: ["wrists", "back"], easier: "Walk out only halfway.", harder: "Add a push-up at the plank.",
  },
  {
    name: "Bear crawl", part: "full", muscles: ["Shoulders", "Core", "Quads"], equip: [], level: 2, kind: "time", pattern: "core", met: 6, reps: "20-30 s",
    steps: ["Start on hands and knees, then lift your knees an inch off the floor.", "Keep your back flat.", "Move forward by stepping the opposite hand and foot together.", "Take small steps forward and then backward."],
    tips: ["Keep the hips low, at shoulder height.", "Small steps keep the body steady."],
    mistakes: ["Hips too high.", "Moving too fast."],
    avoid: ["wrists", "shoulders"], easier: "Just hold the knees-lifted position without moving.", harder: "Crawl for longer or move side to side.",
  },
  {
    name: "Kettlebell swing", part: "full", muscles: ["Glutes", "Hamstrings", "Core", "Shoulders"], equip: ["kettlebell"], level: 2, kind: "reps", pattern: "hinge", met: 6, reps: "12-15",
    steps: ["Stand with feet a little wider than hips, kettlebell on the floor in front.", "Hinge at the hips and grip the handle with both hands.", "Hike it back between your legs.", "Snap your hips forward to swing it to chest height.", "Let it swing back and hinge again."],
    tips: ["Power comes from the hips, not the arms.", "Keep a flat back and clear space around you."],
    mistakes: ["Squatting instead of hinging.", "Lifting with the arms."],
    avoid: ["back"], easier: "Practise kettlebell deadlifts first.", harder: "Use a heavier kettlebell.",
  },
  {
    name: "Burpees", part: "full", muscles: ["Full body"], equip: [], level: 3, kind: "reps", pattern: "cardio", met: 8, reps: "6-10",
    steps: ["Stand tall, then squat and place your hands on the floor.", "Jump or step your feet back to a plank.", "Jump or step your feet back in.", "Stand up and jump with arms overhead."],
    tips: ["Land softly.", "Step back instead of jumping to make it gentler."],
    mistakes: ["Sagging hips in the plank.", "Landing with stiff knees."],
    avoid: ["knees", "wrists", "back"], easier: "Step back and in, with no jump at the top.", harder: "Add a push-up at the bottom.",
  },

  // ───────────── CARDIO AT HOME ─────────────
  {
    name: "Spot jogging", part: "cardio", muscles: ["Legs", "Heart"], equip: [], level: 1, kind: "time", pattern: "cardio", met: 7, reps: "1-5 min",
    steps: ["Stand tall with arms bent at your sides.", "Jog in place, lifting your feet a little.", "Swing your arms naturally.", "Keep a pace where you can still talk."],
    tips: ["Land on the balls of your feet softly.", "Wear shoes on hard floors."],
    mistakes: ["Stomping heavily.", "Holding your breath."],
    avoid: ["knees"], easier: "March in place instead.", harder: "Jog faster or lift the knees higher.",
  },
  {
    name: "March in place", part: "cardio", muscles: ["Legs", "Hip flexors"], equip: [], level: 1, kind: "time", pattern: "warmup", met: 3.5, reps: "1-3 min",
    steps: ["Stand tall with arms by your sides.", "Lift one knee, then the other, in a steady march.", "Swing your arms in rhythm.", "Slowly increase the height of the knees."],
    tips: ["Good first warm-up move.", "Keep your posture tall."],
    mistakes: ["Slouching forward."],
    avoid: [], easier: "Hold a chair and march slowly.", harder: "March faster with higher knees.",
  },
  {
    name: "High knees", part: "cardio", muscles: ["Hip flexors", "Quads", "Core"], equip: [], level: 2, kind: "time", pattern: "cardio", met: 8, reps: "20-40 s",
    steps: ["Stand tall with feet hip-width apart.", "Run in place, driving each knee up toward hip height.", "Pump your arms.", "Stay light on your feet."],
    tips: ["Stay tall; do not lean back.", "Land softly."],
    mistakes: ["Leaning back.", "Landing heavily."],
    avoid: ["knees"], easier: "Do a fast high-knee march without jumping.", harder: "Go faster for longer.",
  },
  {
    name: "Butt kicks", part: "cardio", muscles: ["Hamstrings", "Calves"], equip: [], level: 1, kind: "time", pattern: "cardio", met: 7, reps: "20-40 s",
    steps: ["Stand tall with hands behind you near your hips.", "Jog in place, bringing your heels up toward your hands.", "Keep a quick, light rhythm."],
    tips: ["Stay on the balls of your feet.", "Keep your knees pointing down."],
    mistakes: ["Leaning forward.", "Landing heavily."],
    avoid: ["knees"], easier: "Walk in place and bring one heel up at a time.", harder: "Go faster.",
  },
  {
    name: "Skipping", part: "cardio", muscles: ["Calves", "Shoulders", "Heart"], equip: ["rope"], level: 2, kind: "time", pattern: "cardio", met: 10, reps: "30-60 s",
    steps: ["Hold the rope handles at hip height with the rope behind you.", "Turn the rope with your wrists, not your arms.", "Jump just high enough for the rope to pass.", "Land softly on the balls of your feet."],
    tips: ["Small jumps are enough.", "Check the ceiling height and clear the space."],
    mistakes: ["Jumping too high.", "Swinging the whole arm."],
    avoid: ["knees"], easier: "Do the same motion without a rope, or step over it slowly.", harder: "Do longer rounds or alternate feet.",
  },
  {
    name: "Skater hops", part: "cardio", muscles: ["Glutes", "Outer thighs", "Legs"], equip: [], level: 2, kind: "time", pattern: "cardio", met: 7, reps: "20-40 s",
    steps: ["Stand on one leg with a slight knee bend.", "Hop sideways onto the other foot.", "Swing the back leg behind you and touch down lightly.", "Hop back to the other side and repeat."],
    tips: ["Land softly with a bent knee.", "Keep your chest up."],
    mistakes: ["Landing with a straight leg.", "Knee caving in on landing."],
    avoid: ["knees"], easier: "Step side to side instead of hopping.", harder: "Hop wider and faster.",
  },
  {
    name: "Stair climbing", part: "cardio", muscles: ["Glutes", "Quads", "Calves", "Heart"], equip: ["stairs"], level: 1, kind: "time", pattern: "cardio", met: 8, reps: "3-10 min",
    steps: ["Stand at the bottom of your stairs.", "Walk up at a steady pace, using the full foot on each step.", "Walk down carefully, holding the rail.", "Repeat for the set time."],
    tips: ["Hold the rail on the way down.", "Keep good lighting and clear the stairs."],
    mistakes: ["Rushing down the stairs.", "Leaning far forward."],
    avoid: ["knees"], easier: "Go slower and rest at the top.", harder: "Take the stairs faster on the way up.",
  },
  {
    name: "Dance workout", part: "cardio", muscles: ["Full body", "Heart"], equip: [], level: 1, kind: "time", pattern: "cardio", met: 6, reps: "10-30 min",
    steps: ["Put on music you enjoy, such as Bollywood or bhangra.", "Start with easy steps for a few minutes.", "Add bigger arm and leg moves as you warm up.", "Slow down for the last few minutes."],
    tips: ["Keep moving; there is no wrong step.", "Drink water."],
    mistakes: ["Jumping on hard floors without shoes."],
    avoid: [], easier: "Keep the steps low impact, no jumps.", harder: "Add jumps and longer songs.",
  },
  {
    name: "Walk at home", part: "cardio", muscles: ["Legs", "Heart"], equip: [], level: 1, kind: "time", pattern: "cardio", met: 3.5, reps: "10-30 min",
    steps: ["Walk around your home or in place at a brisk pace.", "Swing your arms naturally.", "Add side steps and step touches to vary it.", "Slow down for the last two minutes."],
    tips: ["Aim for a pace where you can talk but not sing.", "Walking after meals is a gentle habit."],
    mistakes: ["Walking too slowly to raise the heart rate."],
    avoid: [], easier: "Walk slowly for a shorter time.", harder: "Walk faster or add knee lifts.",
  },
  {
    name: "Shadow boxing", part: "cardio", muscles: ["Shoulders", "Arms", "Core", "Heart"], equip: [], level: 1, kind: "time", pattern: "cardio", met: 6, reps: "1-3 min",
    steps: ["Stand with one foot forward and fists up near your chin.", "Throw light punches straight out, one arm at a time.", "Keep bouncing gently or stepping on your feet.", "Bring each fist back to guard after punching."],
    tips: ["Do not fully lock the elbows.", "Turn your hips with each punch."],
    mistakes: ["Snapping the elbows straight hard.", "Dropping the guard."],
    avoid: ["shoulders"], easier: "Punch slowly while standing still.", harder: "Add hooks, uppercuts and faster footwork.",
  },

  // ───────────── WARM-UP ─────────────
  {
    name: "Arm circles", part: "shoulders", muscles: ["Shoulders"], equip: [], level: 1, kind: "time", pattern: "warmup", met: 2.8, reps: "20-30 s each direction",
    steps: ["Stand tall with arms straight out to the sides.", "Make small circles forward.", "Slowly make the circles bigger.", "Reverse the direction."],
    tips: ["Keep shoulders relaxed and down.", "Move smoothly."],
    mistakes: ["Shrugging the shoulders."],
    avoid: [], easier: "Keep the circles small.", harder: "Hold light water bottles.",
  },
  {
    name: "Hip circles", part: "mobility", muscles: ["Hips", "Lower back"], equip: [], level: 1, kind: "time", pattern: "warmup", met: 2.5, reps: "20-30 s each direction",
    steps: ["Stand with feet hip-width apart and hands on your hips.", "Move your hips in a slow, wide circle.", "Do several circles one way.", "Switch to the other direction."],
    tips: ["Keep the knees soft.", "Move gently, without forcing."],
    mistakes: ["Moving too fast."],
    avoid: [], easier: "Make smaller circles.", harder: "Make larger, slower circles.",
  },
  {
    name: "Torso twists", part: "mobility", muscles: ["Obliques", "Back"], equip: [], level: 1, kind: "time", pattern: "warmup", met: 2.5, reps: "30 s",
    steps: ["Stand with feet shoulder-width apart and arms relaxed or bent at chest height.", "Turn your upper body gently to one side.", "Turn to the other side.", "Let the arms swing loosely."],
    tips: ["Keep the hips mostly facing forward.", "Gentle, not forced."],
    mistakes: ["Twisting fast and jerky."],
    avoid: [], easier: "Make the twist smaller.", harder: "Turn a little further with control.",
  },
  {
    name: "Leg swings", part: "mobility", muscles: ["Hips", "Hamstrings", "Hip flexors"], equip: [], level: 1, kind: "reps", pattern: "warmup", met: 2.5, reps: "10-15 each side", perSide: true,
    steps: ["Stand next to a wall or chair and hold it for balance.", "Swing the outside leg forward and back in a relaxed way.", "Gradually swing a little higher.", "Then swing side to side across the body, and switch legs."],
    tips: ["Stand tall.", "Keep the swing relaxed, not kicked."],
    mistakes: ["Kicking too high too soon."],
    avoid: [], easier: "Make small swings.", harder: "Swing a little higher with control.",
  },

  // ───────────── STRETCHES / YOGA ─────────────
  {
    name: "Cat-cow", part: "mobility", muscles: ["Spine", "Back", "Neck"], equip: [], level: 1, kind: "reps", pattern: "yoga", met: 2.3, reps: "8-10",
    steps: ["Start on hands and knees.", "Breathe in, drop the belly and lift the chest and tailbone.", "Breathe out, round the back and tuck the chin.", "Move slowly with your breath."],
    tips: ["Move one part of the spine at a time.", "Keep it gentle."],
    mistakes: ["Rushing the movement."],
    avoid: [], easier: "Do it seated on a chair with hands on knees.", harder: "Hold each position for a full breath.",
  },
  {
    name: "Downward dog", part: "mobility", muscles: ["Hamstrings", "Calves", "Shoulders"], equip: [], level: 2, kind: "time", pattern: "yoga", met: 2.5, reps: "20-40 s",
    steps: ["Start on hands and knees.", "Tuck your toes and lift your hips up and back.", "Press your hands into the floor and lengthen your spine.", "Bend the knees as much as needed and breathe."],
    tips: ["A long back matters more than straight legs.", "Heels do not need to touch the floor."],
    mistakes: ["Rounding the back to get heels down.", "Shrugging shoulders to the ears."],
    avoid: ["wrists", "shoulders"], easier: "Do it with hands on a chair seat.", harder: "Pedal the feet slowly or hold longer.",
  },
  {
    name: "Cobra stretch", part: "mobility", muscles: ["Abs", "Chest", "Spine"], equip: [], level: 1, kind: "time", pattern: "yoga", met: 2.3, reps: "15-30 s",
    steps: ["Lie face down with hands under your shoulders.", "Press the tops of your feet into the floor.", "Gently lift your chest, keeping elbows bent.", "Breathe and lower slowly."],
    tips: ["Lift only as high as feels comfortable.", "Keep shoulders away from the ears."],
    mistakes: ["Pushing too high and pinching the lower back."],
    avoid: ["back"], easier: "Stay on your forearms in a sphinx pose.", harder: "Hold longer with steady breathing.",
  },
  {
    name: "Child's pose", part: "mobility", muscles: ["Back", "Hips", "Shoulders"], equip: [], level: 1, kind: "time", pattern: "yoga", met: 2.3, reps: "30-60 s",
    steps: ["Kneel and sit your hips back toward your heels.", "Widen your knees if more comfortable.", "Fold forward and rest your forehead down.", "Stretch your arms forward or rest them by your sides and breathe."],
    tips: ["Place a pillow under the hips or head if needed.", "Breathe slowly into your back."],
    mistakes: ["Forcing the hips down."],
    avoid: ["knees"], easier: "Put a pillow between hips and heels.", harder: "Walk the hands to one side for a side stretch.",
  },
  {
    name: "Butterfly stretch", part: "mobility", muscles: ["Inner thighs", "Hips"], equip: [], level: 1, kind: "time", pattern: "stretch", met: 2.3, reps: "30-45 s",
    steps: ["Sit tall and bring the soles of your feet together.", "Hold your feet or ankles.", "Let your knees fall gently toward the floor.", "Lean forward slightly with a straight back if comfortable."],
    tips: ["Sit on a folded towel to sit taller.", "Do not bounce the knees."],
    mistakes: ["Pushing the knees down with force."],
    avoid: [], easier: "Move your feet further from your body.", harder: "Bring your heels closer and fold forward a little.",
  },
  {
    name: "Hamstring stretch", part: "mobility", muscles: ["Hamstrings", "Calves"], equip: [], level: 1, kind: "time", pattern: "stretch", met: 2.3, reps: "20-30 s each side", perSide: true,
    steps: ["Sit with one leg straight and the other bent with the foot against the inner thigh.", "Sit tall.", "Hinge forward from the hips toward the straight leg.", "Stop at a gentle stretch, hold and breathe, then switch."],
    tips: ["Lead with the chest, not the head.", "A gentle stretch is enough."],
    mistakes: ["Rounding the back to reach the toes."],
    avoid: [], easier: "Lie on your back and use a towel around the foot.", harder: "Hold a little longer and reach further with a flat back.",
  },
  {
    name: "Quad stretch", part: "mobility", muscles: ["Quads", "Hip flexors"], equip: [], level: 1, kind: "time", pattern: "stretch", met: 2.3, reps: "20-30 s each side", perSide: true,
    steps: ["Stand tall and hold a wall or chair.", "Bend one knee and hold that ankle behind you.", "Keep your knees close together.", "Gently push the hip forward, hold, then switch."],
    tips: ["Stand tall; do not lean forward.", "Use a towel around the ankle if you cannot reach."],
    mistakes: ["Pulling the heel hard into the bottom."],
    avoid: ["knees"], easier: "Do it lying on your side.", harder: "Squeeze the glute of the stretching leg for a deeper stretch.",
  },
  {
    name: "Figure-4 glute stretch", part: "mobility", muscles: ["Glutes", "Hips"], equip: [], level: 1, kind: "time", pattern: "stretch", met: 2.3, reps: "20-30 s each side", perSide: true,
    steps: ["Lie on your back with knees bent.", "Cross one ankle over the opposite knee.", "Hold behind the bottom thigh and pull it gently toward you.", "Hold and breathe, then switch sides."],
    tips: ["Keep your head and shoulders relaxed on the floor.", "Flex the top foot to protect the knee."],
    mistakes: ["Pulling too hard."],
    avoid: [], easier: "Keep the bottom foot on the floor.", harder: "Do it seated on a chair and lean forward.",
  },
  {
    name: "Hip flexor stretch", part: "mobility", muscles: ["Hip flexors", "Quads"], equip: [], level: 1, kind: "time", pattern: "stretch", met: 2.3, reps: "20-30 s each side", perSide: true,
    steps: ["Kneel on one knee with the other foot flat in front.", "Tuck your tailbone slightly under.", "Shift your hips gently forward until you feel a stretch at the front of the back hip.", "Hold and breathe, then switch."],
    tips: ["Put a folded towel under the knee.", "Keep your chest tall."],
    mistakes: ["Arching the lower back instead of tucking the hips."],
    avoid: ["knees"], easier: "Do it standing in a split stance holding a chair.", harder: "Reach the arm on the kneeling side overhead.",
  },
  {
    name: "Chest opener", part: "mobility", muscles: ["Chest", "Front shoulders"], equip: [], level: 1, kind: "time", pattern: "stretch", met: 2.3, reps: "20-30 s",
    steps: ["Stand or sit tall.", "Clasp your hands behind your back or hold a towel.", "Gently draw your shoulders back and lift your chest.", "Hold and breathe."],
    tips: ["Good after phone or desk time.", "Keep the chin level."],
    mistakes: ["Arching the lower back."],
    avoid: [], easier: "Place hands on your lower back and squeeze elbows back.", harder: "Lift the clasped hands a little away from the back.",
  },
  {
    name: "Thread the needle", part: "mobility", muscles: ["Upper back", "Shoulders"], equip: [], level: 1, kind: "time", pattern: "stretch", met: 2.3, reps: "20-30 s each side", perSide: true,
    steps: ["Start on hands and knees.", "Slide one arm under your body along the floor, palm up.", "Lower that shoulder and the side of your head to the floor.", "Hold and breathe, then switch sides."],
    tips: ["Keep hips over the knees.", "Relax the neck."],
    mistakes: ["Putting weight on the neck."],
    avoid: ["neck"], easier: "Only slide the arm partway.", harder: "Reach the top arm up to the ceiling before threading.",
  },
  {
    name: "Surya namaskar", part: "mobility", muscles: ["Full body", "Spine", "Hamstrings"], equip: ["mat"], level: 2, kind: "reps", pattern: "yoga", met: 3.5, reps: "3-6 rounds",
    steps: ["Stand tall with palms together, then reach the arms up.", "Fold forward and place hands down, then step back to a plank.", "Lower gently and lift into cobra.", "Push back to downward dog, then step forward and rise to standing.", "Repeat, leading with the other leg on the next round."],
    tips: ["Match each move with a breath.", "Bend the knees in the forward fold if needed."],
    mistakes: ["Rushing through the poses.", "Collapsing the lower back in the plank."],
    avoid: ["wrists", "back"], easier: "Drop the knees for the plank and lowering.", harder: "Do more rounds at a steady pace.",
  },
  {
    name: "Yoga session", part: "mobility", muscles: ["Full body"], equip: ["mat"], level: 1, kind: "time", pattern: "yoga", met: 2.5, reps: "15-30 min",
    steps: ["Begin seated with a few slow breaths.", "Move through gentle warm-up poses like cat-cow.", "Do standing and floor poses at a comfortable pace.", "Finish lying down and resting for a few minutes."],
    tips: ["Never force a pose.", "Breathe through the nose, slowly."],
    mistakes: ["Holding the breath.", "Comparing depth with others."],
    avoid: [], easier: "Choose only gentle seated and lying poses.", harder: "Add longer holds and balance poses.",
  },
  {
    name: "Stretching", part: "mobility", muscles: ["Full body"], equip: [], level: 1, kind: "time", pattern: "stretch", met: 2.3, reps: "5-15 min",
    steps: ["Start with the neck and shoulders, moving gently.", "Stretch the chest, back and arms.", "Stretch the hips, thighs and calves.", "Hold each stretch for twenty to thirty seconds and breathe."],
    tips: ["Stretch to mild tension, never pain.", "Best after a workout when muscles are warm."],
    mistakes: ["Bouncing in a stretch."],
    avoid: [], easier: "Do fewer stretches for a shorter time.", harder: "Hold each stretch a little longer.",
  },
];
