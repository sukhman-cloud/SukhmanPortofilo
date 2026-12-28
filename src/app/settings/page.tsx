"use client";

import { useEffect, useRef, useState } from "react";
import { downloadBlob, exportBackup, importBackup } from "@/lib/backup";
import { enterDemo, exitDemo, isDemo } from "@/lib/demo";
import { APP_VERSION } from "@/lib/version";
import { getKeepOriginal, setKeepOriginal } from "@/lib/photos";
import { dayKey, shortDay } from "@/lib/date";
import { changePassword, checkPassword, lockNow } from "@/lib/lock";
import { useT } from "@/lib/i18n";
import { LANGS } from "@/lib/strings";
import Icon from "@/components/Icon";
import PageHeader, { SectionTitle } from "@/components/PageHeader";

function mb(bytes?: number) {
  return bytes ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : "—";
}

function Row({ icon, title, sub, children }: { icon: string; title: string; sub?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3.5">
      <span className="icon-tile"><Icon name={icon} size={18} /></span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium">{title}</p>
        {sub && <p className="mt-0.5 text-xs leading-relaxed text-muted">{sub}</p>}
      </div>
      {children}
    </div>
  );
}

function Switch({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className={`relative h-6 w-10 shrink-0 rounded-full transition ${checked ? "bg-accent" : "bg-line"}`}>
      <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${checked ? "left-[18px]" : "left-0.5"}`} />
    </button>
  );
}

function PasswordForm({ onDone }: { onDone: () => void }) {
  const { t } = useT();
  const [f, setF] = useState({ old: "", a: "", b: "" });
  const [err, setErr] = useState("");
  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!(await checkPassword(f.old))) return setErr(t.settings.errWrongOld);
    if (f.a.length < 6) return setErr(t.lock.errShort);
    if (f.a !== f.b) return setErr(t.lock.errMismatch);
    await changePassword(f.a);
    onDone();
  }
  return (
    <form onSubmit={save} className="space-y-2 px-4 pb-4">
      <input type="password" className="field" placeholder={t.settings.oldPw} value={f.old} onChange={(e) => setF({ ...f, old: e.target.value })} />
      <input type="password" className="field" placeholder={t.settings.newPw} value={f.a} onChange={(e) => setF({ ...f, a: e.target.value })} />
      <input type="password" className="field" placeholder={t.settings.repeatNewPw} value={f.b} onChange={(e) => setF({ ...f, b: e.target.value })} />
      {err && <p className="text-sm text-danger">{err}</p>}
      <button className="btn w-full">{t.common.save}</button>
    </form>
  );
}

export default function SettingsPage() {
  const { t, lang, setLang } = useT();
  const S = t.settings;
  const D = t.demo;
  const [demoOn, setDemoOn] = useState(false);
  const [keep, setKeep] = useState(true);
  const [persisted, setPersisted] = useState<boolean | null>(null);
  const [usage, setUsage] = useState<StorageEstimate | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [lastBackup, setLastBackup] = useState<string | null>(null);
  const [pwOpen, setPwOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  async function refresh() {
    setKeep(getKeepOriginal());
    setLastBackup(localStorage.getItem("lastBackup"));
    setPersisted((await navigator.storage?.persisted?.()) ?? null);
    setUsage((await navigator.storage?.estimate?.()) ?? null);
  }
  useEffect(() => {
    refresh();
    setDemoOn(isDemo()); // read after mount — localStorage does not exist during the build
  }, []);

  async function backup() {
    setBusy("backup");
    try {
      const blob = await exportBackup();
      downloadBlob(blob, `sukhman-backup-${dayKey()}.zip`);
      localStorage.setItem("lastBackup", dayKey());
      setLastBackup(dayKey());
    } catch (e) {
      alert(S.backupFailed + (e as Error).message);
    }
    setBusy(null);
  }

  async function restore(file: File) {
    if (!confirm(S.confirmRestore)) return;
    setBusy("restore");
    try {
      await importBackup(file);
      setNotice(S.restored);
      await refresh();
    } catch (e) {
      const msg = (e as Error).message;
      alert(msg === "NOT_BACKUP" ? S.notBackup : msg);
    }
    setBusy(null);
  }

  return (
    <div className="space-y-6">
      <PageHeader eyebrow={S.eyebrow} title={S.title} subtitle={S.subtitle} />

      {notice && <p className="card border-accent bg-accent-soft p-3! text-sm">{notice}</p>}

      <section>
        <SectionTitle>{S.language}</SectionTitle>
        <div className="grid grid-cols-3 overflow-hidden rounded-xl border border-line bg-surface">
          {LANGS.map((l) => (
            <button
              key={l.id}
              onClick={() => setLang(l.id)}
              aria-pressed={lang === l.id}
              className={`border-r border-line py-3 text-sm font-medium last:border-r-0 transition ${lang === l.id ? "bg-ink text-white" : "text-muted"}`}
            >
              {l.name}
            </button>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle>{S.security}</SectionTitle>
        <div className="card divide-y divide-line p-0!">
          <Row icon="lock" title={S.lockNow} sub={S.autoLock}>
            <button className="btn h-9! px-3.5!" onClick={lockNow}>{S.lock}</button>
          </Row>
          <div>
            <Row icon="shield" title={S.changePassword} sub={demoOn ? D.blocked : undefined}>
              <button className="btn btn-secondary h-9! px-3.5!" disabled={demoOn} onClick={() => setPwOpen(!pwOpen)}>{pwOpen ? t.common.cancel : S.change}</button>
            </Row>
            {pwOpen && (
              <PasswordForm
                onDone={() => {
                  setPwOpen(false);
                  setNotice(S.pwChanged);
                }}
              />
            )}
          </div>
        </div>
      </section>

      <section>
        <SectionTitle>{S.backup}</SectionTitle>
        <div className="card divide-y divide-line p-0!">
          <Row icon="download" title={S.backupDownload} sub={S.lastBackup(lastBackup ? shortDay(lastBackup) : S.never)}>
            <button className="btn h-9! px-3.5!" disabled={!!busy || demoOn} onClick={backup}>{busy === "backup" ? "..." : t.common.save}</button>
          </Row>
          <Row icon="upload" title={S.restore} sub={S.restoreSub}>
            <button className="btn btn-secondary h-9! px-3.5!" disabled={!!busy || demoOn} onClick={() => fileRef.current?.click()}>{busy === "restore" ? "..." : S.choose}</button>
          </Row>
          <input ref={fileRef} type="file" accept=".zip,application/zip" hidden onChange={(e) => e.target.files?.[0] && restore(e.target.files[0]).finally(() => (e.target.value = ""))} />
        </div>
        <p className="mt-2 px-1 text-xs leading-relaxed text-muted">{demoOn ? D.blockedBackup : S.backupNote}</p>
      </section>

      <section>
        <SectionTitle>{S.photos}</SectionTitle>
        <div className="card p-0!">
          <Row icon="image" title={S.keepOriginal} sub={keep ? S.keepOn : S.keepOff}>
            <Switch
              checked={keep}
              onChange={(v) => {
                setKeepOriginal(v);
                setKeep(v);
              }}
            />
          </Row>
        </div>
      </section>

      <section>
        <SectionTitle>{S.phone}</SectionTitle>
        <div className="card divide-y divide-line p-0!">
          <Row icon="storage" title={S.storage} sub={S.used(mb(usage?.usage), usage?.quota ? mb(usage.quota) : "")} />
          <Row icon="shield" title={S.persist} sub={persisted === null ? "—" : persisted ? S.persistYes : S.persistNo} />
          <Row icon="phone" title={S.install} sub={S.installSub} />
          <Row icon="refresh" title={S.version(APP_VERSION)} sub={S.versionSub}>
            <button
              className="btn btn-secondary h-9! px-3.5!"
              onClick={async () => {
                const reg = await navigator.serviceWorker?.getRegistration?.();
                await reg?.update().catch(() => {});
                location.reload();
              }}
            >
              {S.checkUpdate}
            </button>
          </Row>
        </div>
      </section>

      <section>
        <SectionTitle>{D.title}</SectionTitle>
        <div className="card space-y-3">
          <Row icon="question" title={demoOn ? D.on : D.turnOn} sub={D.how}>
            <Switch checked={demoOn} onChange={(v) => (v ? enterDemo() : exitDemo())} />
          </Row>
          <p className="border-t border-line pt-3 text-xs leading-relaxed text-muted">{D.safe}</p>
          <p className="text-xs leading-relaxed text-muted">{D.noLink}</p>
          <p className="text-[11px] text-faint">{D.willReload}</p>
        </div>
      </section>
    </div>
  );
}
