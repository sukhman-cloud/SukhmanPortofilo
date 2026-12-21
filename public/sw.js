// Offline support: keeps the app's own pages and code on the phone.
// It never touches personal data (that lives in IndexedDB) and never talks to other websites.
const CACHE = "sukhman-v7";
const PAGES = ["/", "/habits", "/journal", "/cycle", "/travel", "/travel/trip", "/news", "/news/story", "/workout", "/workout/session", "/workout/setup", "/workout/exercise", "/workout/food", "/workout/nutrient", "/business", "/business/lesson", "/business/idea", "/business/platform", "/more", "/settings"];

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

self.addEventListener("periodicsync", (event) => {
  if (event.tag === "cycle-reminder") event.waitUntil(checkReminder());
});
self.addEventListener("message", (event) => {
  if (event.data === "check-reminder") event.waitUntil(checkReminder());
});
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: "window" }).then((list) => {
      const c = list.find((x) => "focus" in x);
      return c ? c.focus().then(() => c.navigate("/cycle")) : self.clients.openWindow("/cycle");
    }),
  );
});
