"use client";

import { db, type Habit } from "@/lib/db";
import { useT } from "@/lib/i18n";

/**
 * The if-then plan for one habit: when, at what time, and what to do on a bad day.
 *
 * Everything is a dropdown so she never has to compose a sentence. Based on
 * Gollwitzer & Sheeran (2006), Adv. Exp. Soc. Psych. 38:69-119 — naming the exact cue and
 * action beats having the goal alone by d = 0.65, and a separate coping plan handles the
 * "too tired today" case that otherwise ends the habit.
 */
export default function HabitPlan({ habit }: { habit: Habit }) {
  const { t } = useT();
  const H = t.habit;
  const id = habit.id!;
  const set = (patch: Partial<Habit>) => db.habits.update(id, patch);

  return (
    <div className="mt-4 border-t border-line pt-4">
      <p className="text-xs font-medium">{H.planTitle}</p>
      <p className="mt-0.5 text-[11px] text-muted">{H.planHint}</p>

      <div className="mt-2.5 space-y-2">
        <label className="block">
          <span className="text-[11px] text-muted">{H.when}</span>
          <select className="field mt-1 h-11 py-0!" value={habit.cue ?? ""} onChange={(e) => set({ cue: e.target.value })}>
            <option value="">{H.pick}</option>
            {H.cues.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-[11px] text-muted">{H.atTime}</span>
          <input type="time" className="field mt-1 h-11 py-0!" value={habit.at ?? ""} onChange={(e) => set({ at: e.target.value })} />
        </label>

        <label className="block">
          <span className="text-[11px] text-muted">{H.ifTired}</span>
          <select className="field mt-1 h-11 py-0!" value={habit.cope ?? ""} onChange={(e) => set({ cope: e.target.value })}>
            <option value="">{H.pick}</option>
            {H.copes.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>
      </div>

      {(habit.cue || habit.at) && (
        <p className="mt-3 rounded-lg bg-accent-soft px-3 py-2 text-xs leading-relaxed">
          {H.sentence(habit.cue, habit.at, habit.name)}
          {habit.cope && <><br />{H.copeSentence(habit.cope)}</>}
        </p>
      )}

      {habit.at && (
        <label className="mt-3 flex items-start gap-3">
          <input
            type="checkbox"
            className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--color-accent)]"
            checked={!!habit.remind}
            onChange={async (e) => {
              const on = e.target.checked;
              if (on && "Notification" in window && Notification.permission !== "granted") {
                if ((await Notification.requestPermission()) !== "granted") return;
              }
              await set({ remind: on });
              const reg = await navigator.serviceWorker?.ready.catch(() => undefined);
              reg?.active?.postMessage("check-reminder");
              (reg as { periodicSync?: { register: (t: string, o: { minInterval: number }) => Promise<void> } } | undefined)
                ?.periodicSync?.register("habit-reminder", { minInterval: 6 * 60 * 60 * 1000 })
                .catch(() => {});
            }}
          />
          <span>
            <span className="block text-xs font-medium">{H.remindMe}</span>
            <span className="mt-0.5 block text-[11px] text-muted">{H.remindHint}</span>
          </span>
        </label>
      )}
    </div>
  );
}

/** The plan sentence in one line, for the habit row and the home card. Empty when unset. */
export function planLine(habit: Habit, H: { at: (s: string) => string }): string {
  const bits = [habit.cue, habit.at ? H.at(habit.at) : ""].filter(Boolean);
  return bits.join(" · ");
}
