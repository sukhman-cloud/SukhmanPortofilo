"use client";

// Preview of every exercise drawing (for checking the art). Not linked in the app.
import Figure from "@/components/fit/Figure";
import { ART } from "@/lib/fit/poses";
import { LIBRARY } from "@/lib/fit/exercises";

export default function Figures() {
  const names = LIBRARY.map((e) => e.name);
  return (
    <div className="space-y-4">
      <p className="text-sm">{Object.keys(ART).length} / {names.length} drawn</p>
      {names.map((n) => (
        <div key={n} className="card space-y-1" data-ex={n}>
          <p className="text-sm font-semibold">{n} {ART[n] ? "" : "— missing"}</p>
          <div className="flex flex-wrap gap-2">
            {ART[n]?.frames.map((p, i) => <Figure key={i} pose={p} size={150} className="rounded-lg border border-line" />)}
          </div>
        </div>
      ))}
    </div>
  );
}
