"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { importBackup, readBackupLock } from "@/lib/backup";
import Icon from "./Icon";
import { QUESTION_IDS, setLockConfig, verifyPassword, changePassword, checkAnswers, checkPassword, clearFails, createLock, getLock, questionText, recordFail, waitMs, type LockConfig } from "@/lib/lock";
import { useT } from "@/lib/i18n";
import BottomNav from "./BottomNav";
import DemoBanner from "./DemoBanner";

const SESSION = "sukhman-unlocked";
const HIDDEN_AT = "sukhman-hidden-at";
const AUTO_LOCK_MS = 5 * 60_000;

type State = "loading" | "setup" | "locked" | "open";

export default function LockGate({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>("loading");

  const decide = useCallback(() => {
    if (!getLock()) return setState("setup");
    setState(sessionStorage.getItem(SESSION) === "1" ? "open" : "locked");
  }, []);

  useEffect(() => {
    decide();
    const lock = () => {
      sessionStorage.removeItem(SESSION);
      setState(getLock() ? "locked" : "setup");
    };
    const onVis = () => {
      if (document.hidden) sessionStorage.setItem(HIDDEN_AT, String(Date.now()));
      else {
        const at = Number(sessionStorage.getItem(HIDDEN_AT) ?? 0);
        if (at && Date.now() - at > AUTO_LOCK_MS) lock();
      }
    };
    window.addEventListener("sukhman-lock", lock);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      window.removeEventListener("sukhman-lock", lock);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [decide]);

  const open = () => {
    sessionStorage.setItem(SESSION, "1");
    setState("open");
  };

  if (state === "loading") return null;
  if (state === "setup") return <Setup onDone={open} />;
  if (state === "locked") return <Unlock onDone={open} />;
  return (
    <>
      <DemoBanner />
      <main className="mx-auto max-w-md px-4 pt-6 pb-28">{children}</main>
      <BottomNav />
    </>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center px-5 py-10">
      <div className="mx-auto mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-ink font-serif text-3xl font-semibold text-accent-soft">S</div>
      {children}
    </main>
  );
}

function PasswordInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  const { t } = useT();
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input {...props} type={show ? "text" : "password"} className="field pr-16" autoComplete="off" />
      <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted">
        {show ? t.lock.hide : t.lock.show}
      </button>
    </div>
  );
}

function Setup({ onDone }: { onDone: () => void }) {
  const { t } = useT();
  const [tab, setTab] = useState<"new" | "login">("new");
  return (
    <Shell>
      <div className="mb-6 grid grid-cols-2 overflow-hidden rounded-xl border border-line bg-surface">
        {(["login", "new"] as const).map((k) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            aria-pressed={tab === k}
            className={`py-3 text-sm font-medium transition ${tab === k ? "bg-ink text-white" : "text-muted"}`}
          >
            {k === "login" ? t.lock.tabLogin : t.lock.tabNew}
          </button>
        ))}
      </div>
      {tab === "new" ? <CreateLock onDone={onDone} /> : <LoginWithBackup onDone={onDone} />}
    </Shell>
  );
}

function LoginWithBackup({ onDone }: { onDone: () => void }) {
  const { t } = useT();
  const L = t.lock;
  const [file, setFile] = useState<File | null>(null);
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!file) return setErr(L.needFile);
    const wait = waitMs();
    if (wait > 0) return setErr(L.wait(Math.ceil(wait / 1000)));
    setBusy(true);
    setErr("");
    try {
      const lock = await readBackupLock(file);
      if (!lock) {
        setErr(L.noAccount);
      } else if (!(await verifyPassword(lock, pw))) {
        recordFail();
        setErr(L.wrongPw);
      } else {
        await importBackup(file);
        setLockConfig(lock);
        clearFails();
        onDone();
        return;
      }
    } catch (e) {
      const msg = (e as Error).message;
      setErr(msg === "NOT_BACKUP" ? t.settings.notBackup : msg);
    }
    setBusy(false);
  }

  return (
    <>
      <h1 className="page-title text-center">{L.welcome}</h1>
      <p className="mt-2 text-center text-sm text-muted">{L.loginSub}</p>
      <form onSubmit={submit} className="card mt-6 space-y-3">
        <input ref={fileRef} type="file" accept=".zip,application/zip" hidden onChange={(e) => { setFile(e.target.files?.[0] ?? null); setErr(""); }} />
        <button type="button" onClick={() => fileRef.current?.click()} className="field flex items-center gap-2 text-left">
          <Icon name="upload" size={16} className="shrink-0 text-muted" />
          <span className={`truncate ${file ? "" : "text-faint"}`}>{file ? file.name : L.chooseFile}</span>
        </button>
        <PasswordInput placeholder={L.password} value={pw} onChange={(e) => setPw(e.target.value)} />
        {err && <p className="text-sm text-danger">{err}</p>}
        <button className="btn w-full" disabled={busy || !pw}>{busy ? L.loggingIn : L.tabLogin}</button>
      </form>
      <p className="mt-4 text-center text-xs leading-relaxed text-muted">{L.loginHelp}</p>
    </>
  );
}

function CreateLock({ onDone }: { onDone: () => void }) {
  const { t } = useT();
  const L = t.lock;
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [qa, setQa] = useState([
    { q: QUESTION_IDS[0], a: "" },
    { q: QUESTION_IDS[1], a: "" },
  ]);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (pw.length < 6) return setErr(L.errShort);
    if (pw !== pw2) return setErr(L.errMismatch);
    if (qa[0].q === qa[1].q) return setErr(L.errSameQ);
    if (qa.some((x) => x.a.trim().length < 2)) return setErr(L.errAnswers);
    setBusy(true);
    await createLock(pw, qa);
    clearFails();
    onDone();
  }

  const setQ = (i: number, patch: Partial<{ q: string; a: string }>) => setQa(qa.map((x, j) => (j === i ? { ...x, ...patch } : x)));

  return (
    <>
      <h1 className="page-title text-center">{L.setupTitle}</h1>
      <p className="mt-2 text-center text-sm text-muted">{L.setupSub}</p>
      <form onSubmit={submit} className="card mt-6 space-y-3">
        <p className="eyebrow">{L.password}</p>
        <PasswordInput placeholder={L.newPwPh} value={pw} onChange={(e) => setPw(e.target.value)} />
        <PasswordInput placeholder={L.repeat} value={pw2} onChange={(e) => setPw2(e.target.value)} />
        <p className="eyebrow pt-3">{L.recoveryQs}</p>
        {qa.map((x, i) => (
          <div key={i} className="space-y-1.5">
            <select className="field" value={x.q} onChange={(e) => setQ(i, { q: e.target.value })}>
              {QUESTION_IDS.map((id) => (
                <option key={id} value={id}>{L.questions[id]}</option>
              ))}
            </select>
            <input className="field" placeholder={L.answer} value={x.a} onChange={(e) => setQ(i, { a: e.target.value })} autoComplete="off" />
          </div>
        ))}
        <p className="text-xs text-muted">{L.answerHint}</p>
        {err && <p className="text-sm text-danger">{err}</p>}
        <button className="btn w-full" disabled={busy}>{busy ? L.creating : L.create}</button>
      </form>

    </>
  );
}

function Unlock({ onDone }: { onDone: () => void }) {
  const { t } = useT();
  const L = t.lock;
  const [mode, setMode] = useState<"password" | "forgot" | "newpw">("password");
  const [pw, setPw] = useState("");
  const [answers, setAnswers] = useState(["", ""]);
  const [newPw, setNewPw] = useState({ a: "", b: "" });
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [wait, setWait] = useState(0);
  const [config, setConfig] = useState<LockConfig | null>(null);

  useEffect(() => {
    setConfig(getLock());
    const tick = () => setWait(waitMs());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  async function attempt(check: () => Promise<boolean>, ok: () => void, msg: string) {
    if (waitMs() > 0) return;
    setBusy(true);
    setErr("");
    if (await check()) {
      clearFails();
      ok();
    } else {
      recordFail();
      setWait(waitMs());
      setErr(msg);
    }
    setBusy(false);
  }

  async function saveNew(e: React.FormEvent) {
    e.preventDefault();
    if (newPw.a.length < 6) return setErr(L.errShort);
    if (newPw.a !== newPw.b) return setErr(L.errMismatch);
    setBusy(true);
    await changePassword(newPw.a);
    onDone();
  }

  const waiting = wait > 0;
  const message = waiting ? L.wait(Math.ceil(wait / 1000)) : err;

  return (
    <Shell>
      {mode === "password" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            attempt(() => checkPassword(pw), onDone, L.wrongPw);
          }}
          className="space-y-4"
        >
          <h1 className="page-title text-center">{L.welcome}</h1>
          <PasswordInput placeholder={L.password} value={pw} onChange={(e) => setPw(e.target.value)} autoFocus />
          {message && <p className="text-center text-sm text-danger">{message}</p>}
          <button className="btn w-full" disabled={busy || waiting || !pw}>{busy ? L.checking : L.unlock}</button>
          <button type="button" onClick={() => { setMode("forgot"); setErr(""); }} className="block w-full text-center text-sm text-muted underline">
            {L.forgot}
          </button>
        </form>
      )}

      {mode === "forgot" && config && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            attempt(() => checkAnswers(answers), () => { setMode("newpw"); setErr(""); }, L.wrongAnswers);
          }}
          className="card space-y-3"
        >
          <p className="eyebrow">{L.answerQs}</p>
          {config.questions.map((q, i) => (
            <div key={i} className="space-y-1.5">
              <p className="text-sm">{questionText(q.q, L.questions)}</p>
              <input className="field" value={answers[i]} onChange={(e) => setAnswers(answers.map((a, j) => (j === i ? e.target.value : a)))} autoComplete="off" />
            </div>
          ))}
          {message && <p className="text-sm text-danger">{message}</p>}
          <button className="btn w-full" disabled={busy || waiting}>{busy ? L.checking : L.next}</button>
          <button type="button" onClick={() => { setMode("password"); setErr(""); }} className="block w-full text-center text-sm text-muted underline">{t.common.back}</button>
        </form>
      )}

      {mode === "newpw" && (
        <form onSubmit={saveNew} className="card space-y-3">
          <p className="eyebrow">{L.newPwTitle}</p>
          <PasswordInput placeholder={t.settings.newPw} value={newPw.a} onChange={(e) => setNewPw({ ...newPw, a: e.target.value })} autoFocus />
          <PasswordInput placeholder={L.repeat} value={newPw.b} onChange={(e) => setNewPw({ ...newPw, b: e.target.value })} />
          {err && <p className="text-sm text-danger">{err}</p>}
          <button className="btn w-full" disabled={busy}>{L.saveOpen}</button>
        </form>
      )}
    </Shell>
  );
}
