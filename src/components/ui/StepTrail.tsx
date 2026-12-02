const STEPS = ["Accueil", "Selfie", "Gloss", "Essayage", "Comparaison"] as const;

export function StepTrail({ current }: { current: 0 | 1 | 2 | 3 | 4 }) {
  return (
    <ol className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[0.78rem] uppercase tracking-[0.24em]">
      {STEPS.map((step, index) => {
        const state =
          index === current ? "current" : index < current ? "done" : "todo";
        return (
          <li key={step} className="flex items-center gap-3">
            <span
              className={
                state === "current"
                  ? "text-wine-800"
                  : state === "done"
                    ? "text-gold-ink"
                    : "text-ink-muted"
              }
            >
              <span className="mr-1.5 font-display text-[0.76rem]">
                0{index + 1}
              </span>
              {step}
            </span>
            {index < STEPS.length - 1 ? (
              <span
                aria-hidden
                className={`h-px w-5 ${
                  index < current ? "bg-gold-400/70" : "bg-wine-800/15"
                }`}
              />
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
