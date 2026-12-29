// The guidance engine.
//
// Plain rules over her own records. No model, no API, no network — this file is arithmetic
// and if-statements, and the dashboard says so out loud rather than dressing it up as
// analysis. Every rule must be able to answer two questions:
//
//   "why me?"   -> `because`, which quotes her own data back at her
//   "says who?" -> `strength` + `sources`, from why.ts
//
// Rules never fire on a single day's data where a pattern is what matters, never name a
// deficiency, and never soften a warning sign. If there is not enough recorded, the rule
// stays quiet or returns `unclear` — silence is a valid answer here.

import type { BodyLog, BodyNote, FitDay, FoodLog, PeriodDay, Workout } from "../db";
import type { SleepLog } from "../fit/recovery";
import { diffDays } from "../cycle";
import { zero, type Vec } from "../fit/nutrition";
import { MICRO_UNIT, type FitProfile, type Micro, type Phase, type Targets } from "../fit/plan";
import { addDays } from "../date";
import { WHY, type Why } from "./why";
import type { Certainty, Guidance, HealthRead, RedFlag, Signal } from "./types";

export type { Certainty, Guidance, HealthRead, RedFlag, Signal, Source, Strength } from "./types";

export interface EngineInput {
  today: string;
  profile: FitProfile | null;
  targets: Targets | null;
  phase: Phase;
  /** Last ~60 days is plenty for every rule here. */
  bodyLogs: BodyLog[];
  bodyNotes: BodyNote[];
  foodLogs: FoodLog[];
  fitDays: FitDay[];
  sleepLogs: SleepLog[];
  workouts: Workout[];
  periodDays: PeriodDay[];
  /**
   * Day -> nutrients already totalled. The totalling lives in components/fit/food.tsx
   * (`totalsOf`), which knows how to resolve both the food table and her own packet-label
   * foods; duplicating it here would be two copies of the same arithmetic drifting apart.
   */
  foodVec: Map<string, Vec>;
}

const within = (day: string, from: string) => day >= from;
const avg = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);
const r1 = (x: number) => Math.round(x * 10) / 10;

const guide = (id: string, area: Guidance["area"], action: string, because: string, w: Why, how?: string[]): Guidance => ({
  id,
  area,
  action,
  because,
  why: w.body,
  strength: w.strength,
  how: how ?? w.doIt,
  limit: w.limit,
  sources: w.sources,
});

/**
 * Everything the dashboard shows. One pass, no I/O.
 *
 * Order matters on screen: warning signs first, then what is happening, then what to do.
 */
export function readHealth(i: EngineInput): HealthRead {
  const { today, profile, targets } = i;
  const d7 = addDays(today, -6);
  const d14 = addDays(today, -13);
  const d30 = addDays(today, -29);

  const foodToday = i.foodLogs.filter((l) => l.day === today);
  const fitToday = i.fitDays.find((d) => d.day === today) ?? null;
  const sleepToday = i.sleepLogs.find((s) => s.day === today) ?? null;
  const noteToday = i.bodyNotes.find((n) => n.day === today) ?? null;
  const weighToday = i.bodyLogs.find((b) => b.day === today && b.weight != null) ?? null;

  const logged = {
    food: foodToday.length > 0,
    water: !!fitToday && fitToday.water > 0,
    sleep: !!sleepToday,
    body: !!noteToday,
    weight: !!weighToday,
  };

  const signals: Signal[] = [];
  const guidance: Guidance[] = [];
  const flags: RedFlag[] = [];

  // ------------------------------------------------------------------ weight
  const weigh = i.bodyLogs.filter((b) => b.weight != null).sort((a, b) => a.day.localeCompare(b.day));
  const recent = weigh.filter((b) => within(b.day, d14));
  if (weigh.length === 0) {
    signals.push({ id: "weight-empty", area: "weight", text: "Wazan hale likhya nahin", certainty: "unclear", empty: true });
  } else {
    const last = weigh[weigh.length - 1]!;
    const thisWeek = avg(weigh.filter((b) => within(b.day, d7)).map((b) => b.weight!));
    const prevWeek = avg(weigh.filter((b) => b.day >= d14 && b.day < d7).map((b) => b.weight!));
    const text =
      thisWeek != null && prevWeek != null
        ? (() => {
            const diff = r1(thisWeek - prevWeek);
            if (Math.abs(diff) < 0.3) return "Wazan tikiya hoya hai";
            return diff < 0 ? `Hafte di average ${Math.abs(diff)} kg ghatti` : `Hafte di average ${diff} kg vadhi`;
          })()
        : `Aakhri wazan ${r1(last.weight!)} kg`;
    const certainty: Certainty = recent.length >= 3 ? "pattern" : "recorded";
    signals.push({ id: "weight", area: "weight", text, value: `${r1(last.weight!)} kg`, certainty, why: WHY.weightTrend.body });

    // Progress towards her own goal weight, if she set one. Distance, never a verdict on her.
    if (profile?.goalWeight && profile.goalWeight !== profile.weight) {
      // Share of the journey covered: how far she has moved, over how far there was to go.
      // Works in either direction, and never goes below 0 or above 1.
      const first = weigh[0]!.weight!;
      const toGo = first - profile.goalWeight;
      const moved = first - last.weight!;
      const movedShare = toGo === 0 ? 1 : Math.min(1, Math.max(0, moved / toGo));
      const left = r1(Math.abs(last.weight! - profile.goalWeight));
      signals.push({
        id: "goal",
        area: "weight",
        text: left < 0.3 ? "Apne goal wazan te pahunch gaye" : `Goal ton ${left} kg door`,
        value: `${Math.round(movedShare * 100)}%`,
        certainty: weigh.length >= 3 ? "pattern" : "recorded",
        why: "Eh sirf faasla hai, koi number tuhade bare nahin. Goal wazan tusi aap chuneya si te ohnu kadi vi badal sakde ho — te kamar da naap kai vaari wazan naalon vaddh sach dassda hai.",
      });
    }

    // Too fast, in either direction: both deserve a word, and one deserves a doctor.
    if (thisWeek != null && prevWeek != null) {
      const diff = thisWeek - prevWeek;
      if (diff < -1.2) {
        guidance.push(
          guide(
            "weight-fast",
            "weight",
            "Thodda hauli — hafte vich 0.25-0.5 kg kaafi hai",
            `Pichhle hafte naalon ${Math.abs(r1(diff))} kg ghatt dikh reha hai.`,
            WHY.weightTrend,
          ),
        );
      }
      if (diff < -1.5 && !i.workouts.some((w) => within(w.day, d14))) {
        flags.push({
          id: "weight-unexplained",
          text: "Bina kasrat de tez wazan ghatna — doctor nu dikhao",
          because: `Do hafte vich ${Math.abs(r1(diff))} kg ghatta, te es dauran koi workout record nahin.`,
          urgency: "soon",
        });
      }
    }
  }

  // -------------------------------------------------------------------- food
  const vecOn = i.foodVec;
  const daysWithFood = [...new Set(i.foodLogs.filter((l) => within(l.day, d7)).map((l) => l.day))].sort().filter((d) => vecOn.has(d));

  if (!logged.food) {
    signals.push({ id: "food-empty", area: "food", text: "Aj da khana hale likhya nahin", certainty: "unclear", empty: true });
  } else if (targets) {
    const v = vecOn.get(today) ?? zero();
    signals.push({
      id: "food",
      area: "food",
      text: `Aj tak ${Math.round(v.kcal)} kcal, protein ${Math.round(v.protein)} g`,
      value: `${Math.round((v.protein / Math.max(1, targets.protein)) * 100)}%`,
      certainty: "recorded",
      why: "Eh sirf oh khana hai jo tusi likhya. Jo likhya nahin gya, oh ethe nahin hai — isey layi eh 'kinna khada' nahin, 'kinna likhya' dikhaunda hai.",
    });
    if (v.protein < targets.protein * 0.6) {
      guidance.push(
        guide(
          "protein-low",
          "food",
          "Agle khane naal ik protein wali cheez",
          `Aj tak protein ${Math.round(v.protein)} g hai, target ${targets.protein} g.`,
          WHY.protein,
        ),
      );
    }
    if (v.fiber < targets.fiber * 0.5) {
      guidance.push(
        guide("fibre-low", "food", "Chhilka wali dal ja ik sabzi hor", `Aj fibre ${Math.round(v.fiber)} g dikhda hai, target ${targets.fiber} g.`, WHY.fibre),
      );
    }
  }

  // Micronutrients: only over a week, and only ever as "logged diet", never as a deficiency.
  if (targets && daysWithFood.length >= 4) {
    const lowest: { m: Micro; share: number }[] = [];
    for (const m of Object.keys(targets.micros) as Micro[]) {
      const shares = daysWithFood.map((d) => (vecOn.get(d)![m] ?? 0) / Math.max(1, targets.micros[m]));
      const a = avg(shares);
      if (a != null && a < 0.7) lowest.push({ m, share: a });
    }
    lowest.sort((a, b) => a.share - b.share);
    for (const { m, share } of lowest.slice(0, 2)) {
      const w = WHY[m] ?? WHY.iron;
      guidance.push(
        guide(
          `micro-${m}`,
          "food",
          // Vitamin D barely comes from food, so "eat more of it" would be bad advice. The
          // honest action there is sunlight; everything else is a kitchen change.
          m === "vitD" ? "Roz 15-20 minute dhup" : `${m === "iron" ? "Iron" : m === "b12" ? "B12" : m === "calcium" ? "Calcium" : m} wali cheezan vadhao`,
          `${daysWithFood.length} dinan de likhe khane vich eh average target da ${Math.round(share * 100)}% hai (${targets.micros[m]} ${MICRO_UNIT[m]} roz).`,
          w,
        ),
      );
    }
    if (lowest.length > 0) {
      signals.push({
        id: "micro",
        area: "food",
        text: `${daysWithFood.length} dinan de khane vich ${lowest.length} cheezan ghatt dikhiyan`,
        certainty: "pattern",
        why: "Eh sirf likhe hoye khane da hisaab hai. Eh kami da saboot nahin — kami sirf khoon di jaanch naal pata lagdi hai.",
      });
    }
  } else if (targets) {
    signals.push({
      id: "micro-thin",
      area: "food",
      text: "Nutrients da hisaab lagaun layi hale record ghatt hai",
      value: `${daysWithFood.length}/4 din`,
      certainty: "unclear",
      why: "Ik-do din de khane ton koi pattern nahin banda. Char din baad eh apne aap chalu ho jaayega.",
    });
  }

  // ------------------------------------------------------------------- water
  if (targets) {
    if (!logged.water) {
      signals.push({ id: "water-empty", area: "water", text: "Paani hale likhya nahin", certainty: "unclear", empty: true });
    } else {
      const ml = fitToday!.water * 250;
      signals.push({
        id: "water",
        area: "water",
        text: `${fitToday!.water} gilas`,
        value: `${Math.round((ml / targets.waterMl) * 100)}%`,
        certainty: "recorded",
        why: WHY.water.body,
      });
      if (ml < targets.waterMl * 0.6) {
        guidance.push(guide("water-low", "water", "Agle do ghanteyan vich do gilas paani", `Aj ${fitToday!.water} gilas likhe ne, target ${Math.round(targets.waterMl / 250)}.`, WHY.water));
      }
    }
  }

  // ------------------------------------------------------------------- sleep
  const sleep7 = i.sleepLogs.filter((s) => within(s.day, d7));
  if (sleep7.length === 0) {
    signals.push({ id: "sleep-empty", area: "sleep", text: "Neend hale likhi nahin", certainty: "unclear", empty: true });
  } else {
    const a = avg(sleep7.map((s) => s.hours))!;
    signals.push({
      id: "sleep",
      area: "sleep",
      text: `Hafte di average neend ${r1(a)} ghante`,
      value: `${sleep7.length} raatan`,
      certainty: sleep7.length >= 4 ? "pattern" : "recorded",
      why: WHY.sleep.body,
    });
    if (a < 7 && sleep7.length >= 3) {
      guidance.push(guide("sleep-short", "sleep", "Aj aadha ghanta pehlan sauan di koshish", `${sleep7.length} raatan di average ${r1(a)} ghante hai.`, WHY.sleep));
    }
    const bad = sleep7.filter((s) => s.quality <= 2).length;
    if (bad >= 3) {
      signals.push({ id: "sleep-quality", area: "sleep", text: `${bad} raatan di neend kharab likhi`, certainty: "pattern", why: WHY.sleep.body });
    }
  }

  // ---------------------------------------------------------------- activity
  const w7 = i.workouts.filter((w) => within(w.day, d7));
  const w30 = i.workouts.filter((w) => within(w.day, d30));
  const mins7 = w7.reduce((s, w) => s + (w.minutes ?? 0), 0);
  signals.push({
    id: "activity",
    area: "activity",
    text: w7.length === 0 ? "Es hafte koi workout likhya nahin" : `Es hafte ${w7.length} session, ${mins7} minute`,
    value: `${w30.length} / 30 din`,
    certainty: "recorded",
    empty: w7.length === 0,
    why: WHY.activity.body,
  });
  if (mins7 < 150 && w7.length > 0) {
    guidance.push(guide("activity-low", "activity", "Hafte vich 150 minute tak pahunchan layi ik sair hor", `Es hafte ${mins7} minute likhe ne.`, WHY.activity));
  }
  const lastW = [...i.workouts].sort((a, b) => a.day.localeCompare(b.day)).pop();
  if (lastW && diffDays(lastW.day, today) <= 1) {
    const parts = lastW.title;
    signals.push({ id: "recovery", area: "activity", text: `Kal da kamm: ${parts}`, certainty: "recorded", why: WHY.recovery.body });
  }

  // ------------------------------------------------------- body journal rules
  const notes14 = i.bodyNotes.filter((n) => within(n.day, d14));
  if (!logged.body) {
    signals.push({ id: "body-empty", area: "body", text: "Aj kiven mehsoos hoya — hale nahin likhya", certainty: "unclear", empty: true });
  } else if (noteToday) {
    const bits: string[] = [];
    if (noteToday.energy) bits.push(`Energy ${noteToday.energy}/5`);
    if (noteToday.mood) bits.push(`Mood ${noteToday.mood}/5`);
    if (noteToday.stress) bits.push(`Stress ${noteToday.stress}/5`);
    if (bits.length) signals.push({ id: "body", area: "body", text: bits.join(" · "), certainty: "recorded" });
  }

  const lowEnergy = notes14.filter((n) => (n.energy ?? 5) <= 2);
  if (lowEnergy.length >= 4) {
    const sleepAvg = avg(i.sleepLogs.filter((s) => within(s.day, d14)).map((s) => s.hours));
    const foodDays = new Set(i.foodLogs.filter((l) => within(l.day, d14)).map((l) => l.day)).size;
    guidance.push(
      guide(
        "fatigue",
        "body",
        "Thakan nu pattern vangu vekho, ik din vangu nahin",
        `14 dinan vichon ${lowEnergy.length} din energy 2/5 ja ohton ghatt likhi${sleepAvg != null ? `, te neend di average ${r1(sleepAvg)} ghante` : ""}${foodDays < 7 ? `, te khana sirf ${foodDays} din likhya` : ""}.`,
        WHY.fatigue,
      ),
    );
  }

  const gut = notes14.filter((n) => n.digestion && n.digestion !== "fine");
  if (gut.length >= 4) {
    guidance.push(guide("digestion", "body", "Fibre, paani te sair — teenon ik naal", `14 dinan vichon ${gut.length} din pet di koi takleef likhi.`, WHY.digestion));
  }

  const highStress = notes14.filter((n) => (n.stress ?? 1) >= 4);
  if (highStress.length >= 5) {
    signals.push({
      id: "stress",
      area: "body",
      text: `14 dinan vichon ${highStress.length} din stress uccha likhya`,
      certainty: "pattern",
      why: "Stress neend te bhukh dove nu badalda hai, te fir oh wazan te energy nu. Eh app stress da ilaaj nahin kar sakdi — par eh dikha sakdi hai ki oh kadon-kadon aaunda hai.",
    });
  }

  // ---------------------------------------------------------- skin and hair
  const hairNotes = notes14.filter((n) => n.hair?.includes("fall"));
  if (hairNotes.length >= 5) {
    guidance.push(guide("hair", "skin", "Vaalan da jhadna haftewaar likho te doctor nu dikhao", `14 dinan vichon ${hairNotes.length} din vaal jhadna likhya.`, WHY.hair));
  }
  const skinNotes = notes14.filter((n) => (n.skin?.length ?? 0) > 0);
  if (skinNotes.length >= 5) {
    guidance.push(guide("skin", "skin", "Ik waqt vich ik hi cheez badlo", `14 dinan vichon ${skinNotes.length} din chamdi bare kuch likhya.`, WHY.skin));
  }

  // ------------------------------------------------------------------- cycle
  if (i.phase !== "none") {
    const label: Record<Exclude<Phase, "none">, string> = {
      period: "Period de din",
      pre: "Period ton pehlan wale din",
      post: "Period ton baad wale din",
      mid: "Cycle de vichkaar",
    };
    signals.push({ id: "cycle", area: "cycle", text: label[i.phase as Exclude<Phase, "none">], certainty: "recorded", why: WHY.cyclePhase.body });
    if (i.phase === "period" || i.phase === "pre") {
      guidance.push(
        guide(
          "cycle-care",
          "cycle",
          i.phase === "period" ? "Aj halka kamm: sair ja stretching" : "Agle kuch din energy ghatt lag sakdi hai — plan ohde mutabik",
          i.phase === "period" ? "Period de din likhe hoye ne." : "Cycle de hisaab naal period nere hai.",
          WHY.cyclePhase,
        ),
      );
    }
  }

  // Cycle red flags — these are gates, not suggestions. Numbers from her own records only.
  const heavy = i.periodDays.filter((p) => within(p.day, d30) && (p.pads ?? 0) >= 6);
  if (heavy.length >= 2) {
    flags.push({
      id: "heavy-flow",
      text: "Bahut bhaari khoon — doctor naal gall karo",
      because: `Pichhle 30 dinan vich ${heavy.length} din 6 ja ohton vaddh pad likhe ne.`,
      urgency: "soon",
    });
  }
  const lastPeriod = [...i.periodDays].filter((p) => p.flow > 0).sort((a, b) => a.day.localeCompare(b.day)).pop();
  if (lastPeriod && diffDays(lastPeriod.day, today) >= 90) {
    flags.push({
      id: "no-period",
      text: "90 din ton period nahin — jaanch karwao",
      because: `Aakhri period ${lastPeriod.day} nu likhya si.`,
      urgency: "soon",
    });
  }

  // Pain she recorded in the workout tracker, repeating.
  const painDays = i.fitDays.filter((d) => within(d.day, d14) && d.pain.length > 0);
  if (painDays.length >= 5) {
    flags.push({
      id: "pain",
      text: "Ik hi dard baar baar — ohnu dikhao, sehan na karo",
      because: `14 dinan vichon ${painDays.length} din dard likhya.`,
      urgency: "mention",
    });
  }

  // Stable order on screen: signals by area, guidance as the rules fired.
  const areaOrder: Signal["area"][] = ["weight", "food", "water", "sleep", "activity", "cycle", "body", "skin", "labs"];
  signals.sort((a, b) => areaOrder.indexOf(a.area) - areaOrder.indexOf(b.area));

  return { today, signals, guidance, flags, logged };
}

/** One line for the top of the dashboard: what matters most, right now. */
export function headline(r: HealthRead): string {
  if (r.flags.length) return "Ik cheez dhyaan mangdi hai — hethan vekho";
  const nothing = Object.values(r.logged).every((x) => !x);
  if (nothing) return "Aj da kuch hale likhya nahin";
  if (r.guidance.length === 0) return "Aj sab theek chal reha hai";
  return r.guidance[0]!.action;
}
