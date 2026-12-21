"use client";

import { useEffect } from "react";

// Registers the offline service worker and asks the browser to keep
// this app's data permanently (so Chrome doesn't clear it to save space).
export default function AppSetup() {
  useEffect(() => {
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .then(() => navigator.serviceWorker.ready)
        .then((reg) => reg.active?.postMessage("check-reminder")) // period reminder check, offline
        .catch(() => {});
    }
    navigator.storage?.persist?.().catch(() => {});
  }, []);
  return null;
}
