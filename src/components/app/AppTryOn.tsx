"use client";

import { useExperience } from "@/components/providers/ExperienceProvider";
import { IntensityControl } from "@/components/ui/IntensityControl";
import { DEFAULT_SHADE_ID, SHADES } from "@/data/shades";
import { useLipTracking } from "@/hooks/useLipTracking";
import { useVirtualGloss } from "@/hooks/useVirtualGloss";
import {
  createManualLipGeometry,
} from "@/lib/canvas/geometry";
import { loadImage } from "@/lib/canvas/image";
import type { ManualLipSettings } from "@/types/face";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";

const DEFAULT_MANUAL: ManualLipSettings = {
  x: 0.5,
  y: 0.62,
  width: 0.28,
  height: 0.13,
  tilt: 0,
};

function RangeField({
  label,
  value,
  display,
  min,
  max,
  step = 1,
  onChange,
}: {
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
}) {
  const progress = ((value - min) / (max - min)) * 100;
  return (
    <label className="block">
      <span className="flex items-baseline justify-between text-[0.72rem] uppercase tracking-[0.06em] text-ink-soft">
        {label}
        <span className="font-display text-sm normal-case tracking-normal text-wine-800">
          {display}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="range-gloss mt-2"
        style={{ "--range-progress": `${progress}%` } as CSSProperties}
      />
    </label>
  );
}

export function AppTryOn() {
  const router = useRouter();
  const {
    photo,
    shade,
    intensity,
    manual: storedManual,
    hydrated,
    setShadeId,
    setIntensity,
    setLip,
    setManual,
  } = useExperience();
  const { lip: detectedLip, status, message, detect } = useLipTracking(
    photo,
    Boolean(photo),
  );
  const { canvasRef, drawFrame } = useVirtualGloss();

  const [imageReady, setImageReady] = useState(false);
  const [showOriginal, setShowOriginal] = useState(false);
  const [showOutline, setShowOutline] = useState(false);
  const [useManual, setUseManual] = useState(Boolean(storedManual));
  const [manualOpen, setManualOpen] = useState(false);
  const [manualSettings, setManualSettings] = useState<ManualLipSettings>(
    storedManual ?? DEFAULT_MANUAL,
  );
  const imageRef = useRef<HTMLImageElement | null>(null);

  const manualLip = useMemo(
    () => createManualLipGeometry(manualSettings),
    [manualSettings],
  );
  const effectiveLip = useManual ? manualLip : detectedLip;

  useEffect(() => {
    if (!photo) {
      imageRef.current = null;
      setImageReady(false);
      return;
    }
    let cancelled = false;
    setImageReady(false);
    loadImage(photo.dataUrl)
      .then((image) => {
        if (cancelled) return;
        imageRef.current = image;
        setImageReady(true);
      })
      .catch(() => {
        if (!cancelled) setImageReady(false);
      });
    return () => {
      cancelled = true;
    };
  }, [photo]);

  useEffect(() => {
    if (detectedLip && !useManual) setLip(detectedLip);
  }, [detectedLip, setLip, useManual]);

  useEffect(() => {
    if (status === "error" && photo) {
      setUseManual(true);
      setManualOpen(true);
    }
  }, [photo, status]);

  useEffect(() => {
    if (!useManual) return;
    setManual(manualSettings);
    setLip(null);
  }, [manualSettings, setLip, setManual, useManual]);

  useEffect(() => {
    const image = imageRef.current;
    if (!image || !photo || !imageReady) return;
    drawFrame({
      source: image,
      width: photo.width,
      height: photo.height,
      lip: effectiveLip,
      shade,
      intensity: showOriginal ? 0 : intensity,
      showOutline,
    });
  }, [
    drawFrame,
    effectiveLip,
    imageReady,
    intensity,
    photo,
    shade,
    showOriginal,
    showOutline,
  ]);

  const beginHold = useCallback(
    (event: ReactPointerEvent<HTMLButtonElement>) => {
      event.currentTarget.setPointerCapture?.(event.pointerId);
      setShowOriginal(true);
    },
    [],
  );
  const endHold = useCallback(() => setShowOriginal(false), []);

  const reset = useCallback(() => {
    setShadeId(DEFAULT_SHADE_ID);
    setIntensity(0.8);
    setShowOriginal(false);
    setShowOutline(false);
    setUseManual(false);
    setManual(null);
    setManualOpen(false);
  }, [setIntensity, setManual, setShadeId]);

  const enableAuto = useCallback(() => {
    setUseManual(false);
    setManual(null);
    setManualOpen(false);
    if (detectedLip) setLip(detectedLip);
    else if (photo) void detect(photo);
  }, [detect, detectedLip, photo, setLip, setManual]);

  if (!hydrated) {
    return (
      <div className="px-4 py-16 text-center">
        <p className="text-[0.72rem] uppercase tracking-[0.14em] text-gold-ink">
          Essayage
        </p>
        <p className="mt-2 font-display text-2xl text-wine-900">
          Préparation de votre photo…
        </p>
      </div>
    );
  }

  if (!photo) {
    return (
      <div className="px-4 pb-8 pt-5">
        <header>
          <p className="text-[0.72rem] uppercase tracking-[0.14em] text-gold-ink">
            Essayage virtuel
          </p>
          <h1 className="mt-1 font-display text-[2.2rem] leading-none text-wine-900">
            Votre visage, vos teintes.
          </h1>
        </header>
        <div className="mt-5 rounded-[1.8rem] border border-gold-400/35 bg-white/65 p-5 text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-gold-400/40 bg-powder-100 text-gold-ink">
            <svg
              viewBox="0 0 24 24"
              className="h-7 w-7"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              aria-hidden
            >
              <path d="M12 3c1.2 4.2 3 6 6 6.8-3 .8-4.8 2.6-6 6.8-1.2-4.2-3-6-6-6.8 3-.8 4.8-2.6 6-6.8Z" />
            </svg>
          </span>
          <p className="mt-4 font-display text-[1.7rem] leading-tight text-wine-900">
            Commencez par une photo.
          </p>
          <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-soft">
            Prenez un selfie ou importez une photo pour projeter le gloss. La
            photo et l&apos;analyse restent sur votre appareil.
          </p>
          <div className="mt-4 grid gap-2">
            <Link
              href="/app/selfie?mode=camera&next=/app/try-on"
              className="flex min-h-12 items-center justify-center rounded-xl bg-wine-600 px-4 text-[0.8rem] uppercase tracking-[0.1em] text-powder-50"
            >
              Prendre un selfie
            </Link>
            <Link
              href="/app/selfie?mode=upload&next=/app/try-on"
              className="flex min-h-12 items-center justify-center rounded-xl border border-wine-600/35 bg-white/70 px-4 text-[0.8rem] uppercase tracking-[0.1em] text-wine-800"
            >
              Importer une photo
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 pb-6 pt-4">
      <header className="flex items-end justify-between gap-3">
        <div>
          <p className="text-[0.72rem] uppercase tracking-[0.14em] text-gold-ink">
            Essayage virtuel
          </p>
          <h1 className="mt-1 font-display text-[1.9rem] leading-none text-wine-900">
            {shade.name}
          </h1>
        </div>
        <Link
          href="/app/catalog"
          className="shrink-0 rounded-full border border-wine-600/30 bg-white/60 px-3 py-2 text-[0.72rem] uppercase tracking-[0.06em] text-wine-800"
        >
          Changer de gloss
        </Link>
      </header>

      <div className="relative mt-3 overflow-hidden rounded-[1.8rem] border border-gold-400/30 bg-wine-900 shadow-soft">
        <canvas
          ref={canvasRef}
          aria-label="Aperçu du gloss sur votre visage"
          className={`mx-auto block h-auto max-h-[46svh] w-auto max-w-full ${
            imageReady ? "opacity-100" : "opacity-0"
          }`}
        />

        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-wine-900/55 px-3 py-1.5 text-[0.72rem] uppercase tracking-[0.06em] text-powder-50 backdrop-blur-md">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                useManual
                  ? "bg-gold-300"
                  : status === "ready"
                    ? "bg-emerald-300"
                    : status === "error"
                      ? "bg-rose-300"
                      : "animate-pulse-soft bg-gold-300"
              }`}
            />
            {useManual
              ? "Contour manuel"
              : status === "ready"
                ? "Lèvres détectées"
                : status === "error"
                  ? "Détection indisponible"
                  : "Détection locale…"}
          </span>
          <Link
            href="/app/selfie?next=/app/try-on"
            className="pointer-events-auto rounded-full border border-white/25 bg-wine-900/55 px-3 py-1.5 text-[0.72rem] uppercase tracking-[0.06em] text-powder-50 backdrop-blur-md"
          >
            Changer
          </Link>
        </div>

        {!imageReady || status === "loading" || status === "detecting" ? (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-wine-900/85 to-transparent px-4 py-3">
            <p className="text-[0.76rem] uppercase tracking-[0.08em] text-powder-100/85">
              {imageReady
                ? "Détection des lèvres sur votre appareil…"
                : "Chargement de votre photo…"}
            </p>
          </div>
        ) : null}

        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-end justify-between gap-2">
          <span className="rounded-full border border-white/25 bg-wine-900/55 px-3 py-1.5 text-[0.72rem] uppercase tracking-[0.06em] text-powder-50 backdrop-blur-md">
            {showOriginal ? "Avant" : `Après · ${shade.name}`}
          </span>
          <span className="rounded-full border border-white/20 bg-wine-900/45 px-2.5 py-1.5 text-[0.72rem] uppercase tracking-[0.06em] text-powder-100/80 backdrop-blur-md">
            Rendu local
          </span>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-[1.2fr_1fr] gap-2">
        <button
          type="button"
          onPointerDown={beginHold}
          onPointerUp={endHold}
          onPointerLeave={endHold}
          onPointerCancel={endHold}
          onKeyDown={(event) => {
            if (event.key === " " || event.key === "Enter") {
              event.preventDefault();
              setShowOriginal(true);
            }
          }}
          onKeyUp={(event) => {
            if (event.key === " " || event.key === "Enter") setShowOriginal(false);
          }}
          aria-pressed={showOriginal}
          className="flex min-h-12 select-none items-center justify-center gap-2 rounded-xl border border-wine-600/35 bg-white/65 px-3 text-[0.74rem] uppercase tracking-[0.06em] text-wine-800"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            aria-hidden
          >
            <path d="M4 12h16" />
            <path d="m8 8-4 4 4 4" />
            <path d="m16 8 4 4-4 4" />
          </svg>
          Avant / Après
        </button>
        <Link
          href="/app/comparison"
          className="flex min-h-12 items-center justify-center gap-1.5 rounded-xl bg-wine-600 px-3 text-[0.74rem] uppercase tracking-[0.06em] text-powder-50"
        >
          Comparer
          <span aria-hidden>→</span>
        </Link>
      </div>

      <div className="mt-3 rounded-[1.6rem] border border-gold-400/30 bg-white/65 p-4">
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-[0.72rem] uppercase tracking-[0.12em] text-ink-muted">
            Les douze teintes
          </p>
          <button
            type="button"
            onClick={() => setShowOutline((value) => !value)}
            aria-pressed={showOutline}
            className={`rounded-full border px-2.5 py-1 text-[0.72rem] uppercase tracking-[0.06em] ${
              showOutline
                ? "border-gold-500/70 bg-gold-200/40 text-wine-800"
                : "border-wine-600/20 text-ink-muted"
            }`}
          >
            Contour
          </button>
        </div>

        <div
          role="group"
          aria-label="Choisir une teinte"
          className="no-scrollbar mt-2.5 flex gap-3 overflow-x-auto pb-1"
        >
          {SHADES.map((item) => {
            const active = item.id === shade.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setShadeId(item.id)}
                aria-pressed={active}
                aria-label={item.name}
                className="flex w-[3.5rem] shrink-0 flex-col items-center gap-1.5"
              >
                <span
                  className={`h-10 w-10 rounded-full transition-transform ${
                    active
                      ? "scale-105 ring-2 ring-wine-600 ring-offset-2 ring-offset-cream"
                      : "ring-1 ring-wine-900/15"
                  }`}
                  style={{
                    background: `radial-gradient(circle at 32% 26%, ${item.hex}f5, ${item.hex} 55%, rgba(54,12,27,0.45))`,
                  }}
                />
                <span
                  className={`text-center text-[0.72rem] uppercase leading-tight tracking-[0.02em] ${
                    active ? "text-wine-800" : "text-ink-muted"
                  }`}
                >
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-3 border-t border-gold-400/20 pt-3">
          <IntensityControl value={intensity} onChange={setIntensity} />
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setManualOpen((value) => !value);
              if (!manualOpen) setUseManual(true);
            }}
            aria-expanded={manualOpen}
            className="min-h-9 rounded-full border border-wine-600/25 px-3 text-[0.72rem] uppercase tracking-[0.06em] text-wine-800"
          >
            {manualOpen ? "Fermer l'ajustement" : "Ajuster le contour"}
          </button>
          {photo ? (
            <button
              type="button"
              onClick={() => void detect(photo)}
              className="min-h-9 rounded-full border border-wine-600/25 px-3 text-[0.72rem] uppercase tracking-[0.06em] text-wine-800"
            >
              Relancer la détection
            </button>
          ) : null}
          <button
            type="button"
            onClick={reset}
            className="min-h-9 rounded-full border border-wine-600/25 px-3 text-[0.72rem] uppercase tracking-[0.06em] text-wine-800"
          >
            Réinitialiser
          </button>
        </div>

        {manualOpen ? (
          <div className="mt-3 space-y-3 rounded-xl bg-powder-100/70 p-3">
            <RangeField
              label="Horizontal"
              value={Math.round(manualSettings.x * 100)}
              display={`${Math.round(manualSettings.x * 100)}%`}
              min={20}
              max={80}
              onChange={(value) =>
                setManualSettings((previous) => ({
                  ...previous,
                  x: value / 100,
                }))
              }
            />
            <RangeField
              label="Vertical"
              value={Math.round(manualSettings.y * 100)}
              display={`${Math.round(manualSettings.y * 100)}%`}
              min={30}
              max={85}
              onChange={(value) =>
                setManualSettings((previous) => ({
                  ...previous,
                  y: value / 100,
                }))
              }
            />
            <RangeField
              label="Largeur"
              value={Math.round(manualSettings.width * 100)}
              display={`${Math.round(manualSettings.width * 100)}%`}
              min={8}
              max={50}
              onChange={(value) =>
                setManualSettings((previous) => ({
                  ...previous,
                  width: value / 100,
                }))
              }
            />
            <RangeField
              label="Ouverture"
              value={Math.round(manualSettings.height * 100)}
              display={`${Math.round(manualSettings.height * 100)}%`}
              min={4}
              max={25}
              onChange={(value) =>
                setManualSettings((previous) => ({
                  ...previous,
                  height: value / 100,
                }))
              }
            />
            <button
              type="button"
              onClick={enableAuto}
              className="min-h-9 w-full rounded-full border border-wine-600/30 text-[0.72rem] uppercase tracking-[0.06em] text-wine-800"
            >
              Revenir à la détection auto
            </button>
            {message ? (
              <p className="text-[0.76rem] leading-relaxed text-ink-soft">
                {message}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>

      <p className="mt-3 text-center text-[0.72rem] leading-relaxed text-ink-muted">
        Rendu local, sans envoi. Photo conservée uniquement dans cet onglet.
      </p>
    </div>
  );
}
