"use client";

import type { CSSProperties } from "react";

interface IntensityControlProps {
  value: number;
  onChange: (value: number) => void;
  label?: string;
}

export function IntensityControl({
  value,
  onChange,
  label = "Intensité",
}: IntensityControlProps) {
  const percent = Math.round(value * 100);
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label
          htmlFor="gloss-intensity"
          className="text-[0.86rem] uppercase tracking-[0.3em] text-ink-soft"
        >
          {label}
        </label>
        <span className="font-display text-lg text-wine-700" aria-live="polite">
          {percent}%
        </span>
      </div>
      <input
        id="gloss-intensity"
        type="range"
        min={0}
        max={100}
        step={1}
        value={percent}
        onChange={(event) => onChange(Number(event.target.value) / 100)}
        className="range-gloss mt-4"
        style={{ "--range-progress": `${percent}%` } as CSSProperties}
        aria-valuetext={`${percent} pour cent`}
      />
      <div className="mt-2 flex justify-between text-[0.78rem] uppercase tracking-[0.22em] text-ink-muted">
        <span>Voile</span>
        <span>Intense</span>
      </div>
    </div>
  );
}
