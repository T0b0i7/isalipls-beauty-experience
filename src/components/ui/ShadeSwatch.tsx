"use client";

import type { Shade } from "@/types/shade";

interface ShadeSwatchProps {
  shade: Shade;
  selected?: boolean;
  onSelect?: (shade: Shade) => void;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
}

const SIZES = {
  sm: "h-7 w-7",
  md: "h-10 w-10",
  lg: "h-12 w-12",
};

export function ShadeSwatch({
  shade,
  selected = false,
  onSelect,
  size = "md",
  showLabel = false,
}: ShadeSwatchProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect?.(shade)}
      aria-pressed={selected}
      aria-label={`${shade.name}${selected ? " (sélectionnée)" : ""}`}
      title={shade.name}
      className="group flex flex-col items-center gap-2"
    >
      <span
        className={`relative grid ${SIZES[size]} place-items-center rounded-full transition-transform duration-300 group-hover:scale-105 ${
          selected
            ? "ring-2 ring-wine-600 ring-offset-2 ring-offset-cream"
            : "ring-1 ring-wine-900/10"
        }`}
        style={{
          background: `radial-gradient(circle at 34% 26%, ${shade.hex}f2, ${shade.hex} 55%, rgba(74,18,38,0.55))`,
          boxShadow: selected
            ? `0 10px 24px -12px ${shade.hex}`
            : "inset 0 1px 2px rgba(255,255,255,0.5)",
        }}
      >
        {selected ? (
          <svg
            viewBox="0 0 20 20"
            aria-hidden
            className="h-3.5 w-3.5 text-white drop-shadow"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m4 10.5 4 4 8-9" />
          </svg>
        ) : null}
      </span>
      {showLabel ? (
        <span className="text-[0.82rem] uppercase tracking-[0.18em] text-ink-soft">
          {shade.name}
        </span>
      ) : null}
    </button>
  );
}
