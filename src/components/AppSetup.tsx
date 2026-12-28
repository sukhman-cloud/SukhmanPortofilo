"use client";

import { useEffect } from "react";

// Registers the offline service worker and asks the browser to keep this app's data
// permanently (so Chrome doesn't clear it to save space).
//
// It also keeps the app up to date, which it did not do before. The old version registered
// the worker once and never looked again, so an installed PWA that is resumed rather than
// reloaded could keep running an old build for days — new pages simply never appeared.
//
// Two fixes, and they are both needed:
//   1. Ask the browser to re-check /sw.js on load AND every time the app becomes visible.
//      Reopening an installed app from the task switcher does not reload it, so without the
//      visibility check there is often no moment when a new build would ever be noticed.
//   2. When a new worker takes over, reload once so the page itself picks up the new build.
//      A new worker alone changes nothing for a page that is already open.
export default function AppSetup() {
  useEffect(() => {
    // Asked for first, and outside the branch below: the early return for the service-worker
    // cleanup would otherwise skip it in production, which is the only place it matters.
    navigator.storage?.persist?.().catch(() => {});

    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      // Was something already in charge? If not, this is a first install, and the
      // controllerchange that follows is expected — reloading for it would be pointless.
      const hadController = !!navigator.serviceWorker.controller;
      let reloading = false;

      const onChange = () => {
        if (!hadController || reloading) return;
        reloading = true; // guard: never let this turn into a reload loop
        location.reload();
      };
      navigator.serviceWorker.addEventListener("controllerchange", onChange);

      let reg: ServiceWorkerRegistration | undefined;
      navigator.serviceWorker
        .register("/sw.js")
        .then((r) => {
          reg = r;
          return navigator.serviceWorker.ready;
        })
        .then((ready) => {
          ready.active?.postMessage("check-reminder"); // period/habit reminder check, offline
          return reg?.update();
        })
        .catch(() => {});

      const onVisible = () => {
        if (document.visibilityState === "visible") reg?.update().catch(() => {});
      };
      document.addEventListener("visibilitychange", onVisible);

      return () => {
        navigator.serviceWorker.removeEventListener("controllerchange", onChange);
        document.removeEventListener("visibilitychange", onVisible);
      };
    }
  }, []);
  return null;
}
