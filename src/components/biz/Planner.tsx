"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLiveQuery } from "dexie-react-hooks";
import { db, type BizMoney } from "@/lib/db";
import { useToday } from "@/lib/hooks";
import { useT } from "@/lib/i18n";
import { IDEAS } from "@/lib/biz/content";
import Icon from "@/components/Icon";
import { SectionTitle } from "@/components/PageHeader";
import { useBizList } from "./ui";

type Plan = { name: string; goal: string; parts: Record<string, string> };
const EMPTY: Plan = { name: "", goal: "", parts: {} };
const PARTS = ["problem", "customer", "offer", "whyMe", "reach", "price"];
const rs = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

export default function Planner() {
  const { t } = useT();
  const B = t.biz;
  const today = useToday();
  const saved = useBizList("bizSaved");
  const stored = useLiveQuery(async () => ((await db.meta.get("bizPlan"))?.value as Plan | undefined) ?? EMPTY);
  const [plan, setPlan] = useState<Plan | null>(null);
  useEffect(() => {
    if (stored && !plan) setPlan(stored);
  }, [stored, plan]);
  const tasks = useLiveQuery(() => db.bizTasks.toArray()) ?? [];
  const month = today?.slice(0, 7) ?? "";
  const money = useLiveQuery(() => db.bizMoney.filter((m) => m.day.startsWith(month)).toArray(), [month]) ?? [];
  const [task, setTask] = useState("");
  const [entry, setEntry] = useState<{ kind: BizMoney["kind"]; amount: string; note: string }>({ kind: "in", amount: "", note: "" });

  if (!plan || !today) return null;
  const save = (p: Plan) => {
    setPlan(p);
    db.meta.put({ key: "bizPlan", value: p });
  };
  const inc = money.filter((m) => m.kind === "in").reduce((a, m) => a + m.amount, 0);
  const out = money.filter((m) => m.kind === "out").reduce((a, m) => a + m.amount, 0);
  const shortlist = IDEAS.filter((i) => saved.includes(i.id));

  return (
    <div className="space-y-6">
      <section>
        <SectionTitle>{B.saved}</SectionTitle>
        {shortlist.length ? (
          <div className="card divide-y divide-line p-0!">
            {shortlist.map((i) => (
              <Link key={i.id} href={`/business/idea?id=${i.id}`} className="flex items-center gap-3 px-4 py-3">
                <Icon name="star" size={15} className="text-accent" />
                <span className="min-w-0 flex-1 text-sm font-medium">{i.name}</span>
                <Icon name="chevron-right" size={16} className="text-faint" />
              </Link>
            ))}
          </div>
        ) : (
          <p className="card text-sm text-muted">{B.noShortlist}</p>
        )}
      </section>

      <section className="space-y-2.5">
        <SectionTitle>{B.myBiz}</SectionTitle>
        <div className="card space-y-3">
          <input className="field font-semibold" placeholder={B.bizName} aria-label={B.bizName} value={plan.name} onChange={(e) => save({ ...plan, name: e.target.value })} />
          <label className="block text-xs text-muted">
            {B.goal90}
            <input className="field mt-1" placeholder={B.goalPh} value={plan.goal} onChange={(e) => save({ ...plan, goal: e.target.value })} />
          </label>
          {PARTS.map((k) => (
            <label key={k} className="block text-xs text-muted">
              {B.plan[k]}
              <textarea className="field mt-1 min-h-14 text-sm" placeholder={B.planPh} value={plan.parts[k] ?? ""} onChange={(e) => save({ ...plan, parts: { ...plan.parts, [k]: e.target.value } })} />
            </label>
          ))}
          <p className="text-[11px] text-faint">{B.savedNote}</p>
        </div>
      </section>

      <section>
        <SectionTitle meta={`${tasks.filter((x) => x.done).length}/${tasks.length}`}>{B.tasks}</SectionTitle>
        <div className="card space-y-2">
          {tasks.map((x) => (
            <div key={x.id} className="flex items-center gap-3">
              <button
                onClick={() => db.bizTasks.update(x.id!, { done: !x.done })}
                aria-pressed={x.done}
                aria-label={x.text}
                className={`grid h-6 w-6 shrink-0 place-items-center rounded-md border ${x.done ? "border-fertile bg-fertile text-white" : "border-line"}`}
              >
                {x.done && <Icon name="check" size={14} strokeWidth={2.6} />}
              </button>
              <span className={`flex-1 text-sm ${x.done ? "text-faint line-through" : ""}`}>{x.text}</span>
              <button onClick={() => db.bizTasks.delete(x.id!)} className="text-faint" aria-label={`${t.common.delete} ${x.text}`}><Icon name="x" size={15} /></button>
            </div>
          ))}
          <form
            className="flex gap-2 pt-1"
            onSubmit={(e) => {
              e.preventDefault();
              if (!task.trim()) return;
              db.bizTasks.add({ text: task.trim(), done: false, createdAt: Date.now() });
              setTask("");
            }}
          >
            <input className="field flex-1" placeholder={B.taskPh} aria-label={B.taskPh} value={task} onChange={(e) => setTask(e.target.value)} />
            <button className="btn px-3!" disabled={!task.trim()} aria-label={t.common.add}><Icon name="plus" size={16} /></button>
          </form>
        </div>
      </section>

      <section>
        <SectionTitle>{B.moneyT}</SectionTitle>
        <div className="card space-y-3">
          <p className="eyebrow text-[10px]!">{B.thisMonth}</p>
          <div className="grid grid-cols-3 divide-x divide-line rounded-xl border border-line text-center">
            {[
              [B.income, rs(inc), "text-fertile"],
              [B.expense, rs(out), "text-period"],
              [B.profit, rs(inc - out), inc - out >= 0 ? "text-ink" : "text-period"],
            ].map(([l, v, c]) => (
              <div key={l} className="py-2.5">
                <p className="text-[10px] text-muted">{l}</p>
                <p className={`mt-0.5 text-sm font-semibold ${c}`}>{v}</p>
              </div>
            ))}
          </div>
          <form
            className="space-y-2"
            onSubmit={(e) => {
              e.preventDefault();
              const amount = Number(entry.amount);
              if (!amount) return;
              db.bizMoney.add({ day: today, kind: entry.kind, amount, note: entry.note.trim(), createdAt: Date.now() });
              setEntry({ ...entry, amount: "", note: "" });
            }}
          >
            <div className="flex gap-1.5">
              {(["in", "out"] as const).map((k) => (
                <button type="button" key={k} aria-pressed={entry.kind === k} onClick={() => setEntry({ ...entry, kind: k })} className={`flex-1 rounded-lg border py-2 text-xs ${entry.kind === k ? "border-ink bg-ink text-white" : "border-line text-muted"}`}>
                  {k === "in" ? B.income : B.expense}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <input className="field w-28!" inputMode="numeric" placeholder={B.amount} aria-label={B.amount} value={entry.amount} onChange={(e) => setEntry({ ...entry, amount: e.target.value.replace(/[^\d]/g, "") })} />
              <input className="field flex-1" placeholder={B.note} aria-label={B.note} value={entry.note} onChange={(e) => setEntry({ ...entry, note: e.target.value })} />
              <button className="btn px-3!" disabled={!Number(entry.amount)} aria-label={B.addEntry}><Icon name="plus" size={16} /></button>
            </div>
          </form>
          {money.length > 0 && (
            <ul className="divide-y divide-line border-t border-line">
              {[...money].sort((a, b) => b.createdAt - a.createdAt).map((m) => (
                <li key={m.id} className="flex items-center gap-2 py-2 text-sm">
                  <span className={`w-20 font-medium ${m.kind === "in" ? "text-fertile" : "text-period"}`}>{m.kind === "in" ? "+" : "−"}{rs(m.amount)}</span>
                  <span className="min-w-0 flex-1 truncate text-muted">{m.note}</span>
                  <span className="text-[11px] text-faint">{m.day.slice(8)}</span>
                  <button onClick={() => db.bizMoney.delete(m.id!)} className="text-faint" aria-label={`${t.common.delete} ${m.note}`}><Icon name="x" size={14} /></button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <PriceCalc />
    </div>
  );
}

function PriceCalc() {
  const { t } = useT();
  const B = t.biz;
  const [v, setV] = useState({ cost: "", hours: "", rate: "", fees: "3", margin: "30", fixed: "" });
  const n = (k: keyof typeof v) => Number(v[k]) || 0;
  const base = n("cost") + n("hours") * n("rate");
  // price so that after fees, (price − fees − base) = margin% of price
  const share = 1 - n("fees") / 100 - n("margin") / 100;
  const price = base > 0 && share > 0 ? base / share : 0;
  const perSale = price * (1 - n("fees") / 100) - base;
  const breakEven = n("fixed") > 0 && perSale > 0 ? Math.ceil(n("fixed") / perSale) : null;
  const field = (k: keyof typeof v, label: string) => (
    <label key={k} className="block text-xs text-muted">
      {label}
      <input className="field mt-1" inputMode="decimal" value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value.replace(/[^\d.]/g, "") })} />
    </label>
  );
  return (
    <section>
      <SectionTitle>{B.calc}</SectionTitle>
      <div className="card space-y-3">
        {field("cost", B.calcCost)}
        <div className="grid grid-cols-2 gap-2">
          {field("hours", B.calcHours)}
          {field("rate", B.calcRate)}
          {field("fees", B.calcFees)}
          {field("margin", B.calcMargin)}
        </div>
        {field("fixed", B.calcFixed)}
        <div className="rounded-xl bg-ink p-3.5 text-white">
          <p className="text-xs text-white/60">{B.calcPrice}</p>
          <p className="font-serif text-3xl font-semibold">{price ? rs(Math.ceil(price / 10) * 10) : "—"}</p>
          {breakEven !== null && <p className="mt-1 text-xs text-white/80">{B.calcBreak(breakEven)}</p>}
        </div>
      </div>
    </section>
  );
}
