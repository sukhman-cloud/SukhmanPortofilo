// One consistent set of thin line icons used across the whole app.
const PATHS: Record<string, string> = {
  home: "M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z",
  habits: "M9 12l2 2 4-4M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z",
  journal: "M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2V4Zm0 14a2 2 0 0 1 2-2h12M9 8h6",
  camera: "M4 8h3l2-3h6l2 3h3v11H4V8Zm8 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
  settings: "M4 7h10M18 7h2M4 17h4M12 17h8M16 5v4M10 15v4",
  sun: "M12 3v2M12 19v2M5 12H3M21 12h-2M6.3 6.3 4.9 4.9M19.1 19.1l-1.4-1.4M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z",
  moon: "M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z",
  pill: "M10.5 20.5a4.95 4.95 0 0 1-7-7l6-6a4.95 4.95 0 0 1 7 7l-6 6ZM7.5 10.5l6 6",
  drop: "M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z",
  activity: "M3 12h4l3-7 4 14 3-7h4",
  chat: "M4 5h16v11H8l-4 4V5Z",
  "book-open": "M3 5h6a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H3V5Zm18 0h-6a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h7V5Z",
  leaf: "M5 19c0-8 5-14 15-14 0 10-6 15-14 15M5 19l7-7",
  dumbbell: "M6 8v8M3 10v4M18 8v8M21 10v4M6 12h12",
  heart: "M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z",
  briefcase: "M4 8h16v11H4V8Zm5 0V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M4 13h16",
  clipboard: "M9 4h6a1 1 0 0 1 1 1v1H8V5a1 1 0 0 1 1-1ZM8 6H6a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1h-2M9 12h6M9 16h4",
  bulb: "M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z",
  wallet: "M4 7h15a1 1 0 0 1 1 1v11H5a1 1 0 0 1-1-1V7Zm0 0V6a2 2 0 0 1 2-2h11v3M16 13h2",
  bottle: "M9 3h6v3H9V3Zm-1 3h8l1 3v12H7V9l1-3Z",
  utensils: "M7 3v8m-2-8v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 0-3 2-3 6h3v12",
  phone: "M7 3h10v18H7V3Zm4 15h2",
  target: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-5a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
  sparkle: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z",
  lock: "M6 11h12v9H6v-9Zm2 0V8a4 4 0 0 1 8 0v3",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3Z",
  download: "M12 4v11m0 0-4-4m4 4 4-4M5 20h14",
  upload: "M12 15V4m0 0L8 8m4-4 4 4M5 20h14",
  image: "M4 5h16v14H4V5Zm0 11 4.5-4.5L14 17m-2-2 2.5-2.5L20 18M15 9h.01",
  "chevron-left": "M15 6l-6 6 6 6",
  "chevron-right": "M9 6l6 6-6 6",
  plus: "M12 5v14M5 12h14",
  trash: "M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3",
  star: "M12 4l2.5 5 5.5.8-4 3.9.9 5.5L12 16.6 7.1 19.2l.9-5.5-4-3.9 5.5-.8L12 4Z",
  pin: "M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11Zm0-9a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
  x: "M6 6l12 12M18 6 6 18",
  check: "M5 12.5l4.5 4.5L19 7",
  calendar: "M4 6h16v14H4V6Zm0 4h16M8 3v4M16 3v4",
  storage: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3Zm0 0v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  edit: "M4 20h4L19 9l-4-4L4 16v4ZM13 7l4 4",
  cycle: "M20 12a8 8 0 1 1-2.3-5.6M20 4v4h-4M12 9.5s2 2.2 2 3.5a2 2 0 0 1-4 0c0-1.3 2-3.5 2-3.5Z",
  bag: "M4 8h16v12H4V8Zm5 0V5h6v3M4 13h16",
  shirt: "M12 6a2 2 0 1 1 2-2M12 6v1L3 13.5V15h18v-1.5L12 7",
  compass: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm3.5-12.5-2 5-5 2 2-5 5-2Z",
  piggy: "M5 11a7 6 0 0 1 12-2h2v3l-1.5 1A6.5 6.5 0 0 1 15 17v2h-2.5v-1.5h-3V19H7v-2.5A6 6 0 0 1 5 11Zm4-4.5 3-2 2 2M15 11h.01",
  grid: "M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 0h7v7h-7v-7Z",
  news: "M4 5h13v14a1 1 0 0 0 1 1H6a2 2 0 0 1-2-2V5Zm13 4h3v10a1 1 0 0 1-2 0M8 9h5M8 13h5M8 16h3",
  "chevron-down": "M6 9.5 12 15.5 18 9.5",
  "chevron-up": "M6 14.5 12 8.5 18 14.5",
  refresh: "M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7",
  external: "M14 4h6v6M20 4l-9 9M18 14v5H5V6h5",
  question: "M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5h.01M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z",
};

export const HABIT_ICONS = ["sun", "pill", "drop", "activity", "chat", "moon", "book-open", "leaf", "dumbbell", "heart", "wallet", "bottle", "utensils", "phone", "target", "sparkle"];

// Older habits were saved with emojis; show the matching line icon instead.
const LEGACY: Record<string, string> = {
  "☀️": "sun", "💊": "pill", "💧": "drop", "🚶‍♀️": "activity", "🗣️": "chat", "🌙": "moon", "🧘‍♀️": "leaf", "📖": "book-open",
  "🥗": "utensils", "💪": "dumbbell", "🧴": "bottle", "💰": "wallet", "🙏": "heart", "🌸": "sparkle", "📵": "phone", "✨": "sparkle",
};

export function iconFor(name: string) {
  return PATHS[name] ? name : LEGACY[name] ?? "target";
}

export default function Icon({ name, size = 20, className = "", strokeWidth = 1.6 }: { name: string; size?: number; className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={PATHS[iconFor(name)]} />
    </svg>
  );
}
