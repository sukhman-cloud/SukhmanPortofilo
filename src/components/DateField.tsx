"use client";

import { shortDay } from "@/lib/date";

/**
 * A date box that reads the way she reads dates.
 *
 * Chrome's native date input is formatted in the BROWSER's language, so an Indian user can
 * still be shown 12/22/2026. We draw our own label ("22 Dec 2026") and lay the real input
 * over it, invisible but fully tappable, so the normal Android date picker still opens.
 */
export default function DateField({
  value,
  onChange,
  max,
  min,
  label,
  className = "",
}: {
  value: string;
  onChange: (v: string) => void;
  max?: string;
  min?: string;
  label?: string;
  className?: string;
}) {
  return (
    <span className={`field relative flex h-11 items-center justify-center ${className}`}>
      <span className="text-sm">{value ? shortDay(value) : "—"}</span>
      <input
        type="date"
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        aria-label={label ?? (value ? shortDay(value) : "Date")}
        value={value}
        max={max}
        min={min}
        onChange={(e) => {
          const v = e.target.value;
          if (!v) return;
          if (max && v > max) return;
          if (min && v < min) return;
          onChange(v);
        }}
      />
    </span>
  );
}
