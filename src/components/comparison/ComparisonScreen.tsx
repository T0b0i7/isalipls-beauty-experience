"use client";

import { useExperience } from "@/components/providers/ExperienceProvider";
import { Button } from "@/components/ui/Button";
import { GoldRule, Star } from "@/components/ui/Ornament";
import { StepTrail } from "@/components/ui/StepTrail";
import { FINISH_LABELS } from "@/types/shade";
import { useLipTracking } from "@/hooks/useLipTracking";
import { applyGloss } from "@/lib/canvas/gloss";
import { createManualLipGeometry } from "@/lib/canvas/geometry";
import { loadImage } from "@/lib/canvas/image";
import type { LipGeometry } from "@/types/face";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";

export function ComparisonScreen() {
  const router = useRouter();
  const {
    photo,
    shade,
    intensity,
    lip: storedLip,
    manual: storedManual,
    reset,
    hydrated,
  } = useExperience();
  const { lip: detectedLip, status, message } = useLipTracking(
    photo,
    Boolean(photo) && !storedLip && !storedManual,
  );

  const lip: LipGeometry | null = useMemo(() => {
    if (storedManual) return createManualLipGeometry(storedManual);
    return storedLip ?? detectedLip ?? null;
  }, [detectedLip, storedLip, storedManual]);

  const [afterUrl, setAfterUrl] = useState<string | null>(null);
  const [position, setPosition] = useState(52);
  const [computeError, setComputeError] = useState<string | null>(null);

  useEffect(() => {
    if (!photo || !lip) {
      setAfterUrl(null);
      return;
    }
    let cancelled = false;
    setComputeError(null);
    (async () => {
      try {
        const image = await loadImage(photo.dataUrl);
        if (cancelled) return;
        const canvas = document.createElement("canvas");
        canvas.width = photo.width;
        canvas.height = photo.height;
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Canvas 2D indisponible");
        ctx.drawImage(image, 0, 0, photo.width, photo.height);
        applyGloss(ctx, {
          width: photo.width,
          height: photo.height,
          lip,
          shade,
          intensity,
        });
        if (!cancelled) {
          setAfterUrl(canvas.toDataURL("image/jpeg", 0.92));
        }
      } catch {
        if (!cancelled) setComputeError("L'aperçu n'a pas pu être calculé.");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [intensity, lip, photo, shade]);

  const restart = () => {
    reset();
    router.push("/experience");
  };

  const download = () => {
    if (!afterUrl) return;
    const link = document.createElement("a");
    link.href = afterUrl;
    link.download = `isalipls-essayage-${shade.id}.jpg`;
    link.click();
  };

  if (!hydrated) {
    return (
      <div className="shell py-24 text-center">
        <p className="eyebrow">Comparaison</p>
        <p className="mt-3 font-display text-2xl text-wine-800">
          Préparation de votre aperçu…
        </p>
      </div>
    );
  }

  if (!photo) {
    return (
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,#fff9f8_0%,#fdeef0_42%,#f3c6ce_100%)]"
        />
        <div className="shell relative py-10 md:py-16">
          <StepTrail current={4} />
          <div className="mx-auto mt-10 max-w-xl rounded-[2rem] border border-gold-400/30 bg-white/60 p-8 text-center">
            <Star className="mx-auto h-8 w-8 text-gold-500" />
            <h1 className="mt-4 font-display text-3xl text-wine-900">
              Rien à comparer pour l&apos;instant.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Prenez un selfie, choisissez une teinte, puis revenez ici pour
              faire glisser le curseur entre l&apos;avant et l&apos;après.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button href="/selfie?next=/try-on">Prendre un selfie</Button>
              <Button href="/catalog" variant="outline">
                Voir les teintes
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const ratio = photo.width / photo.height;

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,#fff9f8_0%,#fdeef0_42%,#f3c6ce_100%)]"
      />
      <div className="shell relative py-6 md:py-10">
        <StepTrail current={4} />

        <div data-reveal="fade" className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Étape 05 · La comparaison</p>
            <h1 className="mt-1.5 font-display text-3xl leading-tight text-wine-900 md:text-5xl">
              Avant / Après
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">
              Faites glisser le curseur pour mesurer le rendu du gloss sur vos
              lèvres. La photo d&apos;origine n&apos;est jamais modifiée.
            </p>
          </div>
          <p className="flex items-center gap-2 text-[0.78rem] uppercase tracking-[0.2em] text-ink-soft">
            <Star className="h-2.5 w-2.5 text-gold-500" />
            {shade.name} · {Math.round(intensity * 100)}%
          </p>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-start">
          <div>
            <div
              data-reveal="scale"
              className="relative mx-auto w-full max-w-2xl overflow-hidden rounded-[2rem] border border-gold-400/30 bg-wine-900 shadow-soft"
              style={{ aspectRatio: ratio, maxHeight: "72dvh" }}
            >
              {/* BEFORE (full) */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.dataUrl}
                alt="Votre visage avant l'application du gloss"
                className="absolute inset-0 h-full w-full object-cover"
              />

              {/* AFTER (clipped right of the divider) */}
              {afterUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={afterUrl}
                  alt={`Votre visage avec le gloss ${shade.name}`}
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ clipPath: `inset(0 0 0 ${position}%)` }}
                />
              ) : (
                <div className="absolute inset-0 grid place-items-center bg-wine-900/40">
                  <p className="text-[0.8rem] uppercase tracking-[0.24em] text-powder-50/80">
                    Calcul de l&apos;aperçu…
                  </p>
                </div>
              )}

              {/* Divider */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 z-10 w-px bg-white/90 shadow-[0_0_18px_rgba(255,255,255,0.6)]"
                style={{ left: `${position}%` }}
              >
                <span className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/80 bg-wine-900/45 text-powder-50 backdrop-blur-md">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m9 7-4 5 4 5" />
                    <path d="m15 7 4 5-4 5" />
                  </svg>
                </span>
              </div>

              <span className="pointer-events-none absolute bottom-4 left-4 rounded-full border border-white/35 bg-wine-900/55 px-3 py-1.5 text-[0.76rem] uppercase tracking-[0.24em] text-powder-50 backdrop-blur">
                Avant
              </span>
              <span className="pointer-events-none absolute bottom-4 right-4 rounded-full border border-gold-300/40 bg-wine-900/55 px-3 py-1.5 text-[0.76rem] uppercase tracking-[0.24em] text-gold-200 backdrop-blur">
                Après
              </span>

              {/* Accessible slider */}
              <label className="absolute inset-0 z-20 cursor-ew-resize">
                <span className="sr-only">
                  Position du curseur de comparaison avant / après
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={position}
                  onChange={(event) => setPosition(Number(event.target.value))}
                  className="h-full w-full cursor-ew-resize opacity-0"
                  aria-valuetext={`${position} pour cent`}
                />
              </label>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-[0.78rem] uppercase tracking-[0.18em] text-ink-soft">
                <span>Position</span>
                <span className="font-display text-base tracking-normal text-ink-soft">
                  {position}%
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button href="/try-on" variant="outline" size="sm">
                  Retour à l&apos;essayage
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={download}
                  disabled={!afterUrl}
                >
                  Enregistrer l&apos;aperçu
                </Button>
              </div>
            </div>

            {computeError ? (
              <p role="alert" className="mt-3 text-xs text-wine-800">
                {computeError}
              </p>
            ) : null}
          </div>

          <aside className="space-y-4">
            <div className="surface rounded-[1.75rem] p-5">
              <p className="text-[0.76rem] uppercase tracking-[0.3em] text-gold-ink">
                Rendu comparé
              </p>
              <div className="mt-3 flex items-center gap-3">
                <span
                  className="h-12 w-12 shrink-0 rounded-full ring-1 ring-white/60"
                  style={{
                    background: `radial-gradient(circle at 32% 26%, ${shade.hex}f5, ${shade.hex} 55%, rgba(54,12,27,0.45))`,
                    boxShadow: `0 12px 26px -14px ${shade.hex}`,
                  }}
                />
                <div>
                  <h2 className="font-display text-2xl leading-none text-wine-800">
                    {shade.name}
                  </h2>
                  <p className="mt-1 text-[0.78rem] uppercase tracking-[0.18em] text-ink-muted">
                    {FINISH_LABELS[shade.finish]} · {Math.round(intensity * 100)}%
                  </p>
                </div>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-ink-soft">
                {shade.description}
              </p>
              <GoldRule className="mt-4" />
              <p className="mt-3 text-[0.82rem] leading-relaxed text-ink-soft">
                L&apos;image « après » est recalculée sur votre appareil à
                partir de la même photo. Aucun fichier n&apos;est envoyé.
              </p>
            </div>

            {!lip ? (
              <div className="rounded-[1.75rem] border border-wine-400/30 bg-rose-50/70 p-5 text-xs leading-relaxed text-wine-800">
                {status === "loading" || status === "detecting"
                  ? "Détection des lèvres en cours…"
                  : message ||
                    "Les lèvres n'ont pas pu être détectées. Vous pouvez ajuster le contour dans l'essayage."}
                <div className="mt-3">
                  <Button href="/try-on" variant="outline" size="sm">
                    Ajuster dans l&apos;essayage
                  </Button>
                </div>
              </div>
            ) : null}

            <div className="rounded-[1.75rem] border border-wine-600/15 bg-white/55 p-5">
              <p className="text-[0.76rem] uppercase tracking-[0.28em] text-ink-soft">
                Recommencer
              </p>
              <p className="mt-2 text-xs leading-relaxed text-ink-soft">
                Efface la photo et les réglages de cet onglet, puis revient au
                début du rituel.
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <Button variant="outline" fullWidth onClick={restart}>
                  Recommencer à zéro
                </Button>
                <Button href="/catalog" variant="ghost" fullWidth size="sm">
                  Changer de teinte
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
