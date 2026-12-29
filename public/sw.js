// Offline support: keeps the app's own pages and code on the phone.
// It never touches personal data (that lives in IndexedDB) and never talks to other websites.
const CACHE = "sukhman-v16";
const PAGES = ["/", "/habits", "/journal", "/cycle", "/travel", "/travel/trip", "/news", "/news/story", "/workout", "/workout/session", "/workout/setup", "/workout/consult", "/workout/test", "/workout/exercise", "/workout/food", "/workout/nutrient", "/workout/nutrients", "/business", "/business/lesson", "/business/idea", "/business/platform", "/growth", "/growth/lesson", "/career", "/career/sector", "/health", "/health/note", "/english", "/english/lesson", "/english/script", "/english/log", "/more", "/settings"];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE).then((c) => Promise.all(PAGES.map((p) => c.add(p).catch(() => {})))),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/")) return; // always fresh (news)

  // Pages: try network first (fresh version), fall back to the saved copy when offline.
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(url.pathname, copy));
          return res;
        })
        .catch(() => caches.match(url.pathname).then((r) => r || caches.match("/"))),
    );
    return;
  }

  // Code, fonts, icons: saved copy first, refresh in the background.
  event.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    }),
  );
});

// ---------------------------------------------------------------------------
// Period reminder. Runs on the phone only: reads her logs from this browser's
// own storage and shows a discreet notification. Nothing is sent anywhere.
// ---------------------------------------------------------------------------
const TEXT = {
  en: { title: "Sukhman", body: (n) => (n === 0 ? "Reminder: today — keep your kit ready." : `Reminder: in ${n} day${n === 1 ? "" : "s"} — keep your kit ready.`) },
  pa: { title: "Sukhman", body: (n) => (n === 0 ? "Yaad rakho: ajj — kit tayaar rakho." : `Yaad rakho: ${n} din vich — kit tayaar rakho.`) },
  hi: { title: "Sukhman", body: (n) => (n === 0 ? "Yaad rakho: aaj — kit taiyaar rakho." : `Yaad rakho: ${n} din mein — kit taiyaar rakho.`) },
};

const keyOf = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const parse = (k) => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
const plus = (k, n) => { const d = parse(k); d.setDate(d.getDate() + n); return keyOf(d); };
const diff = (a, b) => Math.round((parse(b) - parse(a)) / 86400000);

function openDb() {
  return new Promise((resolve) => {
    const req = indexedDB.open("sukhman-life");
    req.onupgradeneeded = () => req.transaction.abort(); // app never opened here yet
    req.onerror = () => resolve(null);
    req.onsuccess = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains("meta") || !db.objectStoreNames.contains("periodDays")) { db.close(); resolve(null); } else resolve(db);
    };
  });
}
const get = (store, key) => new Promise((r) => { const q = store.get(key); q.onsuccess = () => r(q.result); q.onerror = () => r(undefined); });
const all = (store) => new Promise((r) => { const q = store.getAll(); q.onsuccess = () => r(q.result || []); q.onerror = () => r([]); });

async function checkReminder() {
  const db = await openDb();
  if (!db) return;
  try {
    const tx = db.transaction(["periodDays", "meta"], "readonly");
    const [days, reminder, last] = await Promise.all([all(tx.objectStore("periodDays")), get(tx.objectStore("meta"), "reminder"), get(tx.objectStore("meta"), "lastNotified")]);
    const cfg = reminder && reminder.value;
    if (!cfg || !cfg.enabled) return;

    // same maths as the app: group bleeding days into periods, average recent cycles
    const bleed = days.filter((d) => d.flow >= 2).map((d) => d.day).sort();
    const periods = [];
    for (const d of bleed) {
      const p = periods[periods.length - 1];
      if (p && diff(p.end, d) <= 3) p.end = d; else periods.push({ start: d, end: d });
    }
    if (!periods.length) return;
    const lens = periods.slice(1).map((p, i) => diff(periods[i].start, p.start)).filter((n) => n >= 15 && n <= 60).slice(-6);
    const avg = lens.length ? Math.round(lens.reduce((a, b) => a + b, 0) / lens.length) : 28;
    const lastP = periods[periods.length - 1];
    const next = plus(lastP.start, avg);
    const today = keyOf(new Date());
    const n = diff(today, next);
    if (today <= lastP.end || n < 0 || n > (cfg.daysBefore || 2)) return;
    if (last && last.value === next) return; // already reminded for this period

    const t = TEXT[cfg.lang] || TEXT.en;
    await self.registration.showNotification(t.title, { body: t.body(n), tag: "cycle-reminder", icon: "/pwa-icon/192", badge: "/pwa-icon/192", data: { url: "/cycle" } });
    const w = db.transaction("meta", "readwrite");
    w.objectStore("meta").put({ key: "lastNotified", value: next });
  } finally {
    setTimeout(() => db.close(), 500);
  }
}

// ---------------------------------------------------------------------------
// Habit reminders. One per habit, at the time she chose, only if it isn't ticked
// yet. Never fires because she missed a day — Silverman & Barasch (JCR 2023) found
// nudges that point at a broken streak typically don't work and can make it worse.
// ---------------------------------------------------------------------------
const HABIT_TEXT = {
  en: { body: (name, cue) => (cue ? `After ${cue} — ${name}` : name) },
  pa: { body: (name, cue) => (cue ? `${cue} ton baad — ${name}` : name) },
  hi: { body: (name, cue) => (cue ? `${cue} ke baad — ${name}` : name) },
};

function openHabitDb() {
  return new Promise((resolve) => {
    const req = indexedDB.open("sukhman-life");
    req.onupgradeneeded = () => req.transaction.abort();
    req.onerror = () => resolve(null);
    req.onsuccess = () => {
      const db = req.result;
      const ok = ["meta", "habits", "habitLogs"].every((n) => db.objectStoreNames.contains(n));
      if (!ok) { db.close(); resolve(null); } else resolve(db);
    };
  });
}

async function checkHabits() {
  const db = await openHabitDb();
  if (!db) return;
  try {
    const tx = db.transaction(["habits", "habitLogs", "meta"], "readonly");
    const [habits, logs, reminder, sent] = await Promise.all([
      all(tx.objectStore("habits")),
      all(tx.objectStore("habitLogs")),
      get(tx.objectStore("meta"), "reminder"),
      get(tx.objectStore("meta"), "habitNotified"),
    ]);
    const lang = (reminder && reminder.value && reminder.value.lang) || "en";
    const t = HABIT_TEXT[lang] || HABIT_TEXT.en;
    const today = keyOf(new Date());
    const now = new Date();
    const mins = now.getHours() * 60 + now.getMinutes();
    const doneToday = new Set(logs.filter((l) => l.day === today).map((l) => l.habitId));
    const already = (sent && sent.value && sent.value[today]) || [];
    const fired = already.slice();

    // Quiet hours and a hard cap, so the phone never nags.
    if (now.getHours() < 6 || now.getHours() >= 22) return;
    for (const h of habits) {
      if (fired.length >= 3) break; // at most 3 habit reminders a day, all modules considered
      if (h.archived || !h.remind || !h.at) continue;
      if (doneToday.has(h.id) || already.includes(h.id)) continue;
      const [hh, mm] = String(h.at).split(":").map(Number);
      const due = hh * 60 + mm;
      if (mins < due || mins > due + 180) continue; // only within 3 hours of her time
      await self.registration.showNotification(h.name, {
        body: t.body(h.name, h.cue),
        tag: "habit-" + h.id,
        icon: "/pwa-icon/192",
        badge: "/pwa-icon/192",
        data: { url: "/habits" },
      });
      fired.push(h.id);
    }
    if (fired.length !== already.length) {
      const w = db.transaction("meta", "readwrite");
      w.objectStore("meta").put({ key: "habitNotified", value: { [today]: fired } });
    }
  } finally {
    setTimeout(() => db.close(), 500);
  }
}

const checkAll = () => Promise.all([checkReminder().catch(() => {}), checkHabits().catch(() => {})]);

self.addEventListener("periodicsync", (event) => {
  if (event.tag === "cycle-reminder" || event.tag === "habit-reminder") event.waitUntil(checkAll());
});
self.addEventListener("message", (event) => {
  if (event.data === "check-reminder") event.waitUntil(checkAll());
});
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || "/cycle";
  event.waitUntil(
    self.clients.matchAll({ type: "window" }).then((list) => {
      const c = list.find((x) => "focus" in x);
      return c ? c.focus().then(() => c.navigate(url)) : self.clients.openWindow(url);
    }),
  );
});
