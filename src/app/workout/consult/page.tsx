"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { db } from "@/lib/db";
import { EMPTY_INTAKE, SAFETY_KEYS, intakeNotes, limitsOf, needsDoctor, type Challenge, type Condition, type Digest, type Intake, type SafetyKey } from "@/lib/fit/intake";
import { DEFAULT_PROFILE, type FitProfile } from "@/lib/fit/plan";
import { useT } from "@/lib/i18n";
import Icon from "@/components/Icon";
import PageHeader from "@/components/PageHeader";

const CONDITIONS: Condition[] = ["thyroid", "pcos", "diabetes", "bp", "anaemia", "cholesterol", "fattyLiver", "ibs", "backKnee"];
const DIGEST: Digest[] = ["constipation", "acidity", "bloating", "fine"];
const CHALLENGES: Challenge[] = ["cravings", "emotional", "lateNight", "skipMeals", "outside", "noTime"];
const STEPS = 7;

export default function Consult() {
  const { t } = useT();
  const I = t.fit.intake;
  const router = useRouter();
  const [intake, setIntake] = useState<Intake | null>(null);
  const [profile, setProfile] = useState<FitProfile | null>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    (async () => {
      const [a, b] = await Promise.all([db.meta.get("fitIntake"), db.meta.get("fitProfile")]);
      const got = (a?.value as Intake) ?? EMPTY_INTAKE;
      setIntake(got);
      setStep(got.done ? 0 : got.step);
      setProfile((b?.value as FitProfile) ?? DEFAULT_PROFILE);
    })();
  }, []);

  if (!intake || !profile) return null;
  const set = (patch: Partial<Intake>) => setIntake({ ...intake, ...patch });
  const toggle = <T,>(list: T[], v: T): T[] => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  async function save(done: boolean) {
    const next = { ...intake!, done, step, updatedAt: Date.now() };
    setIntake(next);
    await db.meta.put({ key: "fitIntake", value: next });
    if (done) router.push("/workout");
  }

  const notes = intakeNotes(intake, profile);
  const limits = limitsOf(intake, profile);

  return (
    <div className="space-y-5 pb-4">
      <PageHeader eyebrow={I.step(step + 1, STEPS)} title={I.title} subtitle={I.steps[step]} />

      <div className="flex gap-1">
        {Array.from({ length: STEPS }, (_, i) => (
          <span key={i} className={`h-1 flex-1 rounded-full ${i <= step ? "bg-accent" : "bg-line"}`} />
        ))}
      </div>

      {step === 0 && (
        <section className="card space-y-4">
          <div>
            <p className="section-title">{I.safetyTitle}</p>
            <p className="mt-1 text-xs text-muted">{I.safetySub}</p>
          </div>
          {SAFETY_KEYS.map((k: SafetyKey) => (
            <div key={k} className="border-t border-line pt-3">
              <p className="text-sm">{I.safety[k]}</p>
              <div className="mt-2 flex gap-2">
                <Pick on={intake.safety.includes(k)} onClick={() => set({ safety: toggle(intake.safety, k) })}>{I.yes}</Pick>
                <Pick on={!intake.safety.includes(k)} onClick={() => set({ safety: intake.safety.filter((x) => x !== k) })}>{I.no}</Pick>
              </div>
            </div>
          ))}
          {intake.safety.length > 0 && (
            <div className="rounded-lg bg-period-soft/50 p-3">
              <p className="text-xs leading-relaxed">{I.flagged}</p>
              <label className="mt-3 flex items-start gap-2.5">
                <input type="checkbox" className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--color-accent)]" checked={intake.cleared} onChange={(e) => set({ cleared: e.target.checked })} />
                <span className="text-xs">{I.clearedLabel}</span>
              </label>
            </div>
          )}
        </section>
      )}

      {step === 1 && (
        <section className="card space-y-4">
          <div>
            <p className="section-title">{I.conditionsTitle}</p>
            <p className="mt-1 text-xs text-muted">{I.conditionsSub}</p>
          </div>
          <Chips items={CONDITIONS} label={(c) => I.conditions[c]} on={(c) => intake.conditions.includes(c)} onPick={(c) => set({ conditions: toggle(intake.conditions, c) })} />
          <label className="block">
            <span className="text-xs text-muted">{I.medsLabel}</span>
            <input className="field mt-1 h-11" placeholder={I.medsPlaceholder} value={intake.meds} onChange={(e) => set({ meds: e.target.value })} />
          </label>
        </section>
      )}

      {step === 2 && (
        <section className="card space-y-4">
          <div>
            <p className="section-title">{I.familyTitle}</p>
            <p className="mt-1 text-xs text-muted">{I.familySub}</p>
          </div>
          <Chips items={CONDITIONS.filter((c) => c !== "backKnee")} label={(c) => I.conditions[c]} on={(c) => intake.family.includes(c)} onPick={(c) => set({ family: toggle(intake.family, c) })} />
        </section>
      )}

      {step === 3 && (
        <section className="card space-y-4">
          <p className="section-title">{I.sleepTitle}</p>
          <Counter label={I.sleepLabel} value={intake.sleepHours} min={4} max={10} suffix="h" onChange={(v) => set({ sleepHours: v })} />
          <Counter label={I.waterLabel} value={intake.waterGlasses} min={1} max={16} onChange={(v) => set({ waterGlasses: v })} />
          <div className="border-t border-line pt-3">
            <p className="text-sm font-medium">{I.digestionTitle}</p>
            <div className="mt-2">
              <Chips items={DIGEST} label={(d) => I.digestion[d]} on={(d) => intake.digestion.includes(d)} onPick={(d) => set({ digestion: d === "fine" ? (intake.digestion.includes("fine") ? [] : ["fine"]) : toggle(intake.digestion.filter((x) => x !== "fine"), d) })} />
            </div>
          </div>
        </section>
      )}

      {step === 4 && (
        <section className="card space-y-4">
          <div>
            <p className="section-title">{I.habitsTitle}</p>
            <p className="mt-1 text-xs text-muted">{I.habitsSub}</p>
          </div>
          <Chips items={CHALLENGES} label={(c) => I.challenges[c]} on={(c) => intake.challenges.includes(c)} onPick={(c) => set({ challenges: toggle(intake.challenges, c) })} />
          <div className="border-t border-line pt-3">
            <p className="text-sm font-medium">{I.mealsTitle}</p>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {(["breakfast", "lunch", "dinner"] as const).map((m) => (
                <label key={m} className="block">
                  <span className="text-[11px] text-muted">{I[m]}</span>
                  <input type="time" className="field mt-1 h-11 py-0! text-sm" value={intake.meals[m]} onChange={(e) => set({ meals: { ...intake.meals, [m]: e.target.value } })} />
                </label>
              ))}
            </div>
          </div>
        </section>
      )}

      {step === 5 && (
        <section className="card space-y-4">
          <p className="section-title">{I.foodTitle}</p>
          <label className="block">
            <span className="text-xs text-muted">{I.allergiesLabel}</span>
            <input className="field mt-1 h-11" placeholder={I.allergiesPlaceholder} value={intake.allergies} onChange={(e) => set({ allergies: e.target.value })} />
          </label>
          <label className="block">
            <span className="text-xs text-muted">{I.dislikesLabel}</span>
            <input className="field mt-1 h-11" placeholder={I.dislikesPlaceholder} value={intake.dislikes} onChange={(e) => set({ dislikes: e.target.value })} />
          </label>
          <div className="border-t border-line pt-3">
            <p className="text-sm font-medium">{I.budgetTitle}</p>
            <div className="mt-2 flex gap-2">
              {(["low", "medium", "open"] as const).map((b) => (
                <Pick key={b} on={intake.budget === b} onClick={() => set({ budget: b })}>{I.budgets[b]}</Pick>
              ))}
            </div>
          </div>
        </section>
      )}

      {step === 6 && (
        <section className="card space-y-4">
          <p className="section-title">{I.trainTitle}</p>
          <div>
            <p className="text-sm font-medium">{I.experienceTitle}</p>
            <div className="mt-2 space-y-2">
              {(["none", "some", "regular"] as const).map((e) => (
                <button key={e} onClick={() => set({ experience: e })} className={`w-full rounded-lg border px-3 py-3 text-left text-sm transition ${intake.experience === e ? "border-accent bg-accent-soft font-medium" : "border-line"}`}>
                  {I.experiences[e]}
                </button>
              ))}
            </div>
          </div>
          <label className="block border-t border-line pt-3">
            <span className="text-xs text-muted">{I.injuriesLabel}</span>
            <input className="field mt-1 h-11" placeholder={I.injuriesPlaceholder} value={intake.injuries} onChange={(e) => set({ injuries: e.target.value })} />
          </label>
        </section>
      )}

      {/* A running preview of what her answers already change — so the form pays her back as she goes. */}
      {notes.length > 0 && (
        <section className="card">
          <p className="section-title">{I.notesTitle}</p>
          <ul className="mt-2 space-y-2">
            {notes.slice(0, step === STEPS - 1 ? 99 : 3).map((n) => (
              <li key={n.key} className="flex gap-2 text-xs leading-relaxed">
                <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${n.tone === "care" ? "bg-period" : n.tone === "food" ? "bg-accent" : "bg-fertile"}`} />
                <span>{I.notes[n.key as keyof typeof I.notes]}</span>
              </li>
            ))}
          </ul>
          {step === STEPS - 1 && limits.reasons.length > 0 && (
            <p className="mt-3 border-t border-line pt-3 text-[11px] text-muted">
              {I.limitTitle}: {limits.reasons.map((r) => I.limits[r as keyof typeof I.limits]).filter(Boolean).join(" · ")}
            </p>
          )}
        </section>
      )}

      <p className="px-1 text-[11px] leading-relaxed text-faint">{I.boundary}</p>
      {step === STEPS - 1 && <p className="px-1 text-[11px] text-faint">{I.sources}</p>}

      <div className="flex gap-2">
        {step > 0 && (
          <button className="btn btn-secondary flex-1" onClick={() => { setStep(step - 1); save(false); }}>
            <Icon name="chevron-left" size={16} /> {I.back}
          </button>
        )}
        {step < STEPS - 1 ? (
          <button className="btn flex-1" onClick={() => { setStep(step + 1); save(false); }}>{I.next}</button>
        ) : (
          <button className="btn flex-1" onClick={() => save(true)}>{I.finish}</button>
        )}
      </div>

      {needsDoctor(intake) && step === STEPS - 1 && (
        <p className="px-1 text-[11px] leading-relaxed text-period">{I.flagged}</p>
      )}
    </div>
  );
}

function Pick({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} className={`h-11 flex-1 rounded-lg border px-3 text-sm transition ${on ? "border-accent bg-accent-soft font-medium" : "border-line text-muted"}`}>
      {children}
    </button>
  );
}

function Chips<T extends string>({ items, label, on, onPick }: { items: T[]; label: (v: T) => string; on: (v: T) => boolean; onPick: (v: T) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((v) => (
        <button key={v} onClick={() => onPick(v)} className={`min-h-11 rounded-lg border px-3 py-2 text-sm transition ${on(v) ? "border-accent bg-accent-soft font-medium" : "border-line text-muted"}`}>
          {label(v)}
        </button>
      ))}
    </div>
  );
}

function Counter({ label, value, min, max, suffix = "", onChange }: { label: string; value: number; min: number; max: number; suffix?: string; onChange: (v: number) => void }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-sm">{label}</span>
      <span className="flex items-center gap-2">
        <button className="h-11 w-11 rounded-lg border border-line text-lg" onClick={() => onChange(Math.max(min, value - 1))} aria-label="−">−</button>
        <span className="w-12 text-center text-sm font-semibold">{value}{suffix}</span>
        <button className="h-11 w-11 rounded-lg border border-line text-lg" onClick={() => onChange(Math.min(max, value + 1))} aria-label="+">+</button>
      </span>
    </div>
  );
}
