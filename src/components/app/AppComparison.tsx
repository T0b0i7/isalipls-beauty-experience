"use client";

import { useExperience } from "@/components/providers/ExperienceProvider";
import { useLipTracking } from "@/hooks/useLipTracking";
import { applyGloss } from "@/lib/canvas/gloss";
import { createManualLipGeometry } from "@/lib/canvas/geometry";
import { loadImage } from "@/lib/canvas/image";
import type { LipGeometry } from "@/types/face";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

export function AppComparison() {
  const router = useRouter();
  const {
    photo,
    shade,
    intensity,
    lip: storedLip,
    manual: storedManual,
    hydrated,
    reset,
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
        if (!ctx) throw new Error("Canvas indisponible");
        ctx.drawImage(image, 0, 0, photo.width, photo.height);
        applyGloss(ctx, {
          width: photo.width,
          height: photo.height,
          lip,
          shade,
          intensity,
        });
        if (!cancelled) setAfterUrl(canvas.toDataURL("image/jpeg", 0.92));
      } catch {
        if (!cancelled) setComputeError("L'aperçu n'a pas pu être calculé.");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [intensity, lip, photo, shade]);

  if (!hydrated) {
    return (
      <div className="px-4 py-16 text-center">
        <p className="font-display text-2xl text-wine-900">
          Préparation de la comparaison…
        </p>
      </div>
    );
  }

  if (!photo) {
    return (
      <div className="px-4 pb-8 pt-5">
        <div className="rounded-[1.6rem] border border-gold-400/35 bg-white/65 p-5 text-center">
          <h1 className="font-display text-[2rem] leading-tight text-wine-900">
            Rien à comparer pour l&apos;instant.
          </h1>
          <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-soft">
            Prenez un selfie, choisissez une teinte, puis revenez ici pour
            comparer l&apos;avant et l&apos;après.
          </p>
          <Link
            href="/app/selfie?mode=camera&next=/app/try-on"
            className="mt-4 flex min-h-12 items-center justify-center rounded-xl bg-wine-600 px-4 text-[0.8rem] uppercase tracking-[0.1em] text-powder-50"
          >
            Prendre un selfie
          </Link>
        </div>
      </div>
    );
  }

  const ratio = photo.width / photo.height;

  return (
    <div className="px-4 pb-8 pt-5">
      <header>
        <p className="text-[0.72rem] uppercase tracking-[0.14em] text-gold-ink">
          La comparaison
        </p>
        <h1 className="mt-1 font-display text-[2.2rem] leading-none text-wine-900">
          Avant / Après
        </h1>
        <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-soft">
          Faites glisser le curseur pour voir le gloss sur vos lèvres. La photo
          d&apos;origine reste intacte.
        </p>
      </header>

      <div
        className="relative mt-4 w-full overflow-hidden rounded-[1.7rem] border border-gold-400/30 bg-wine-900 shadow-soft"
        style={{ aspectRatio: ratio, maxHeight: "56svh" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo.dataUrl}
          alt="Visage avant le gloss"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {afterUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={afterUrl}
            alt={`Visage avec le gloss ${shade.name}`}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ clipPath: `inset(0 0 0 ${position}%)` }}
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-wine-900/40">
            <p className="text-[0.74rem] uppercase tracking-[0.1em] text-powder-50/85">
              Calcul de l&apos;aperçu…
            </p>
          </div>
        )}

        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 z-10 w-px bg-white/90 shadow-[0_0_18px_rgba(255,255,255,0.6)]"
          style={{ left: `${position}%` }}
        >
          <span className="absolute left-1/2 top-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/80 bg-wine-900/50 text-powder-50 backdrop-blur-md">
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

        <span className="pointer-events-none absolute bottom-3 left-3 rounded-full border border-white/35 bg-wine-900/55 px-3 py-1.5 text-[0.72rem] uppercase tracking-[0.08em] text-powder-50 backdrop-blur">
          Avant
        </span>
        <span className="pointer-events-none absolute bottom-3 right-3 rounded-full border border-gold-300/40 bg-wine-900/55 px-3 py-1.5 text-[0.72rem] uppercase tracking-[0.08em] text-gold-200 backdrop-blur">
          Après
        </span>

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

      <div className="mt-3 flex items-center justify-between gap-3">
        <span className="text-[0.72rem] uppercase tracking-[0.08em] text-ink-muted">
          Position
        </span>
        <span className="font-display text-lg text-wine-800">{position}%</span>
      </div>

      <div className="mt-3 rounded-[1.5rem] border border-gold-400/30 bg-white/65 p-4">
        <div className="flex items-center gap-3">
          <span
            className="h-11 w-11 shrink-0 rounded-full ring-1 ring-white/70"
            style={{
              background: `radial-gradient(circle at 32% 26%, ${shade.hex}f5, ${shade.hex} 55%, rgba(54,12,27,0.45))`,
            }}
          />
          <div>
            <p className="text-[0.72rem] uppercase tracking-[0.1em] text-ink-muted">
              Rendu comparé
            </p>
            <p className="font-display text-[1.5rem] leading-none text-wine-900">
              {shade.name}
            </p>
            <p className="mt-1 text-[0.72rem] uppercase tracking-[0.06em] text-ink-soft">
              Intensité {Math.round(intensity * 100)}%
            </p>
          </div>
        </div>

        {!lip ? (
          <div className="mt-3 rounded-xl border border-wine-600/25 bg-rose-50/80 p-3 text-[0.8rem] leading-relaxed text-wine-800">
            {status === "loading" || status === "detecting"
              ? "Détection des lèvres en cours…"
              : message ||
                "Les lèvres n'ont pas pu être détectées. Ajustez le contour dans l'essayage."}
            <Link
              href="/app/try-on"
              className="mt-2 flex min-h-10 items-center justify-center rounded-full border border-wine-600/30 text-[0.72rem] uppercase tracking-[0.06em]"
            >
              Ajuster dans l&apos;essayage
            </Link>
          </div>
        ) : null}

        <div className="mt-3 grid grid-cols-2 gap-2">
          <Link
            href="/app/try-on"
            className="flex min-h-11 items-center justify-center rounded-xl border border-wine-600/35 bg-white/70 px-3 text-[0.74rem] uppercase tracking-[0.06em] text-wine-800"
          >
            Retour à l&apos;essayage
          </Link>
          <button
            type="button"
            onClick={() => {
              reset();
              router.push("/app");
            }}
            className="flex min-h-11 items-center justify-center rounded-xl bg-wine-600 px-3 text-[0.74rem] uppercase tracking-[0.06em] text-powder-50"
          >
            Recommencer
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            if (!afterUrl) return;
            const link = document.createElement("a");
            link.href = afterUrl;
            link.download = `isalipls-essayage-${shade.id}.jpg`;
            link.click();
          }}
          disabled={!afterUrl}
          className="mt-2 flex min-h-10 w-full items-center justify-center rounded-xl border border-wine-600/25 text-[0.74rem] uppercase tracking-[0.06em] text-wine-800 disabled:opacity-45"
        >
          Enregistrer l&apos;aperçu
        </button>
      </div>

      {computeError ? (
        <p role="alert" className="mt-2 text-[0.8rem] text-wine-800">
          {computeError}
        </p>
      ) : null}
    </div>
  );
}
