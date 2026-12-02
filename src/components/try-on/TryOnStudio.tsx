"use client";

import { useExperience } from "@/components/providers/ExperienceProvider";
import { Button } from "@/components/ui/Button";
import { IntensityControl } from "@/components/ui/IntensityControl";
import { Star } from "@/components/ui/Ornament";
import { ShadeSwatch } from "@/components/ui/ShadeSwatch";
import { StepTrail } from "@/components/ui/StepTrail";
import {
  DEFAULT_SHADE_ID,
  SHADES,
} from "@/data/shades";
import { FINISH_LABELS, SHADE_FAMILIES } from "@/types/shade";
import { useCamera } from "@/hooks/useCamera";
import { useFaceLandmarker } from "@/hooks/useFaceLandmarker";
import { useLipTracking } from "@/hooks/useLipTracking";
import { useVirtualGloss } from "@/hooks/useVirtualGloss";
import {
  buildLipGeometry,
  createManualLipGeometry,
  mirrorLip,
  smoothLip,
} from "@/lib/canvas/geometry";
import { loadImage } from "@/lib/canvas/image";
import type { LipGeometry, ManualLipSettings } from "@/types/face";
import Link from "next/link";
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
  width: 0.24,
  height: 0.11,
  tilt: 0,
};

const LIVE_WIDTH = 900;

function ManualSlider({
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
      <span className="flex items-baseline justify-between text-[0.78rem] uppercase tracking-[0.16em] text-ink-soft">
        {label}
        <span className="font-display text-sm normal-case tracking-normal text-ink-soft">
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

export function TryOnStudio() {
  const {
    photo,
    shade,
    intensity,
    manual: storedManual,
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
  const {
    videoRef,
    status: cameraStatus,
    error: cameraError,
    start,
    stop,
  } = useCamera();
  const { prepareVideo, detectVideo } = useFaceLandmarker();

  const [imageReady, setImageReady] = useState(false);
  const [showOriginal, setShowOriginal] = useState(false);
  const [showOutline, setShowOutline] = useState(false);
  const [live, setLive] = useState(false);
  const [liveReady, setLiveReady] = useState(false);
  const [useManual, setUseManual] = useState(false);
  const [manualOpen, setManualOpen] = useState(false);
  const [manualSettings, setManualSettings] = useState<ManualLipSettings>(
    storedManual ?? DEFAULT_MANUAL,
  );

  const imageRef = useRef<HTMLImageElement | null>(null);
  const liveLipRef = useRef<LipGeometry | null>(null);
  const frameRef = useRef(0);
  const latest = useRef({ shade, intensity, showOriginal, showOutline });
  latest.current = { shade, intensity, showOriginal, showOutline };

  const manualLip = useMemo(
    () => createManualLipGeometry(manualSettings),
    [manualSettings],
  );
  const effectiveLip = useManual ? manualLip : (detectedLip ?? null);

  // Load the selfie locally.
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

  // Share successful detection with the comparison screen.
  useEffect(() => {
    if (detectedLip && !useManual) {
      setLip(detectedLip);
    }
  }, [detectedLip, setLip, useManual]);

  // Fall back to manual contour when automatic detection fails.
  useEffect(() => {
    if (status === "error" && photo) {
      setUseManual(true);
      setManualOpen(true);
    }
  }, [photo, status]);

  // Persist manual settings for the comparison screen.
  useEffect(() => {
    if (useManual) {
      setManual(manualSettings);
      setLip(null);
    }
  }, [manualSettings, setLip, setManual, useManual]);

  // Photo render.
  useEffect(() => {
    if (live) return;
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
    live,
    photo,
    shade,
    showOriginal,
    showOutline,
  ]);

  // Live camera render loop (landmarks follow the face in real time).
  useEffect(() => {
    if (!live) return;
    let cancelled = false;
    setLiveReady(false);

    (async () => {
      await start("user");
      if (cancelled) return;
      await prepareVideo();
      if (cancelled) return;
      setLiveReady(true);
      let lastDetection = 0;

      const loop = () => {
        if (cancelled) return;
        const video = videoRef.current;
        if (video && video.readyState >= 2 && video.videoWidth > 0) {
          const width = LIVE_WIDTH;
          const height = Math.round((width * video.videoHeight) / video.videoWidth);
          const now = performance.now();
          let lip = liveLipRef.current;
          if (now - lastDetection > 70) {
            lastDetection = now;
            try {
              const landmarks = detectVideo(video, now);
              if (landmarks) {
                const geometry = buildLipGeometry(
                  landmarks,
                  video.videoWidth,
                  video.videoHeight,
                );
                if (geometry) {
                  lip = smoothLip(lip, mirrorLip(geometry), 0.55);
                }
              }
            } catch {
              /* skip a frame if the model is busy */
            }
          }
          liveLipRef.current = lip;
          drawFrame({
            source: video,
            width,
            height,
            lip,
            shade: latest.current.shade,
            intensity: latest.current.showOriginal
              ? 0
              : latest.current.intensity,
            mirror: true,
            showOutline: latest.current.showOutline,
          });
        }
        frameRef.current = requestAnimationFrame(loop);
      };
      loop();
    })().catch(() => {
      if (!cancelled) setLiveReady(false);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frameRef.current);
      liveLipRef.current = null;
      setLiveReady(false);
      stop();
    };
  }, [detectVideo, drawFrame, live, prepareVideo, start, stop, videoRef]);

  useEffect(() => {
    const onHidden = () => {
      if (document.hidden) setLive(false);
    };
    document.addEventListener("visibilitychange", onHidden);
    return () => document.removeEventListener("visibilitychange", onHidden);
  }, []);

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
  }, [setIntensity, setShadeId]);

  const enableAuto = useCallback(() => {
    setUseManual(false);
    setManual(null);
    setManualOpen(false);
    if (detectedLip) setLip(detectedLip);
    else if (photo) void detect(photo);
  }, [detect, detectedLip, photo, setLip, setManual]);

  const toggleLive = useCallback(() => {
    setLive((value) => !value);
    setShowOriginal(false);
  }, []);

  const detectionTone =
    useManual
      ? "manual"
      : status === "ready"
        ? "ready"
        : status === "error"
          ? "error"
          : "wait";

  const detectionLabel = useManual
    ? "Contour manuel"
    : status === "loading" || status === "detecting"
      ? "Détection des lèvres…"
      : status === "ready"
        ? "Lèvres détectées localement"
        : status === "error"
          ? "Détection indisponible"
          : "En attente";

  const family = SHADE_FAMILIES.find((item) => item.id === shade.family);

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,#fff9f8_0%,#fdeef0_42%,#f3c6ce_100%)]"
      />
      <div className="shell relative py-6 md:py-10">
        <StepTrail current={3} />

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Étape 04 · L&apos;essayage</p>
            <h1 className="mt-1.5 font-display text-3xl leading-tight text-wine-900 md:text-5xl">
              Essayage virtuel
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/selfie?next=/try-on"
              className="rounded-full border border-wine-600/20 bg-white/50 px-4 py-2 text-[0.78rem] uppercase tracking-[0.2em] text-wine-700 transition-colors hover:border-wine-600/40"
            >
              Changer de photo
            </Link>
            <Link
              href="/catalog"
              className="rounded-full border border-wine-600/20 bg-white/50 px-4 py-2 text-[0.78rem] uppercase tracking-[0.2em] text-wine-700 transition-colors hover:border-wine-600/40"
            >
              Catalogue
            </Link>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_23rem] lg:items-start">
          {/* ——— Canvas ——— */}
          <div className="min-w-0">
            <div className="relative overflow-hidden rounded-[2rem] border border-gold-400/30 bg-wine-900 shadow-soft">
              <div className="relative grid min-h-[26rem] place-items-center">
                <canvas
                  ref={canvasRef}
                  aria-label={
                    photo
                      ? "Aperçu de votre visage avec le gloss sélectionné"
                      : "Aperçu de l'essayage"
                  }
                  className={`mx-auto block h-auto max-h-[70dvh] w-auto max-w-full object-contain ${
                    photo || live ? "opacity-100" : "opacity-0"
                  }`}
                />

                <video
                  ref={videoRef}
                  playsInline
                  muted
                  autoPlay
                  aria-hidden={!live}
                  className="pointer-events-none absolute h-1 w-1 opacity-0"
                />

                {!photo && !live ? (
                  <div className="absolute inset-0 grid place-items-center overflow-y-auto px-6 py-10 text-center">
                    <div className="max-w-sm">
                      <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-powder-100/25 bg-white/10 text-powder-100">
                        <Star className="h-6 w-6" />
                      </span>
                      <p className="mt-4 font-display text-2xl text-powder-50">
                        Votre visage, vos teintes.
                      </p>
                      <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-powder-100/85">
                        Prenez un selfie ou importez une photo pour projeter le
                        gloss. Le rendu conserve la texture et les reliefs de
                        vos lèvres.
                      </p>
                      <div className="mt-5 flex flex-col items-stretch justify-center gap-2 sm:flex-row sm:items-center">
                        <Button
                          href="/selfie?next=/try-on"
                          variant="gold"
                          size="sm"
                        >
                          Prendre un selfie
                        </Button>
                        <Button
                          href="/selfie?mode=upload&next=/try-on"
                          variant="onDark"
                          size="sm"
                        >
                          Importer une photo
                        </Button>
                      </div>
                    </div>
                  </div>
                ) : null}

                {photo || live ? (
                  <>
                    {/* Status bar */}
                    <div className="pointer-events-none absolute inset-x-4 top-4 flex flex-wrap items-start justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-wine-900/45 px-3 py-1.5 text-[0.76rem] uppercase tracking-[0.18em] text-powder-50/90 backdrop-blur-md">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        live
                          ? "animate-pulse-soft bg-emerald-300"
                          : detectionTone === "ready"
                            ? "bg-emerald-300"
                            : detectionTone === "error"
                              ? "bg-rose-300"
                              : "bg-gold-300"
                      }`}
                    />
                    {live
                      ? liveReady
                        ? "Direct · détection locale"
                        : "Ouverture de la caméra…"
                      : detectionLabel}
                  </span>
                  <span className="rounded-full border border-white/25 bg-wine-900/45 px-3 py-1.5 text-[0.76rem] uppercase tracking-[0.18em] text-powder-50/90 backdrop-blur-md">
                    {live ? "Vidéo" : "Photo"} · {shade.name}
                  </span>
                </div>

                {showOriginal ? (
                  <span className="pointer-events-none absolute bottom-4 left-4 rounded-full border border-white/30 bg-wine-900/55 px-3 py-1.5 text-[0.76rem] uppercase tracking-[0.24em] text-powder-50 backdrop-blur">
                    Avant
                  </span>
                ) : (
                  <span className="pointer-events-none absolute bottom-4 left-4 rounded-full border border-white/30 bg-wine-900/55 px-3 py-1.5 text-[0.76rem] uppercase tracking-[0.24em] text-powder-50 backdrop-blur">
                    Après · {shade.name}
                  </span>
                )}

                {(status === "loading" || status === "detecting") && photo && !live ? (
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-wine-900/80 to-transparent px-5 py-4">
                    <div className="mx-auto flex max-w-sm items-center gap-3">
                      <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-gold-300" />
                      <p className="text-[0.78rem] uppercase tracking-[0.18em] text-powder-100/80">
                        Détection des lèvres sur votre appareil…
                      </p>
                    </div>
                  </div>
                ) : null}
                  </>
                ) : null}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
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
                  if (event.key === " " || event.key === "Enter") {
                    setShowOriginal(false);
                  }
                }}
                aria-pressed={showOriginal}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-wine-600/25 bg-white/60 px-5 text-[0.8rem] uppercase tracking-[0.2em] text-wine-800 select-none hover:border-wine-600/45"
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
                Maintenir pour voir avant
              </button>
              <Button href="/comparison" variant="outline" size="sm">
                Comparer
              </Button>
              <button
                type="button"
                onClick={() => setShowOutline((value) => !value)}
                aria-pressed={showOutline}
                className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-[0.78rem] uppercase tracking-[0.2em] transition-colors ${
                  showOutline
                    ? "border-gold-500/70 bg-gold-200/40 text-wine-800"
                    : "border-wine-600/20 bg-white/50 text-ink-soft hover:border-wine-600/40"
                }`}
              >
                <span
                  aria-hidden
                  className={`h-1.5 w-1.5 rounded-full ${
                    showOutline ? "bg-gold-500" : "bg-wine-800/30"
                  }`}
                />
                Contour
              </button>
              <Button variant="ghost" size="sm" onClick={reset}>
                Réinitialiser
              </Button>
            </div>
          </div>

          {/* ——— Controls ——— */}
          <aside className="min-w-0 space-y-4">
            <div className="surface rounded-[1.75rem] p-5">
              <p className="text-[0.76rem] uppercase tracking-[0.3em] text-gold-ink">
                Votre teinte
              </p>
              <div className="mt-3 flex items-center gap-3">
                <span
                  className="h-12 w-12 shrink-0 rounded-full ring-1 ring-white/60"
                  style={{
                    background: `radial-gradient(circle at 32% 26%, ${shade.hex}f5, ${shade.hex} 55%, rgba(54,12,27,0.45))`,
                    boxShadow: `0 12px 26px -14px ${shade.hex}`,
                  }}
                />
                <div className="min-w-0">
                  <h2 className="truncate font-display text-2xl leading-none text-wine-800">
                    {shade.name}
                  </h2>
                  <p className="mt-1 text-[0.78rem] uppercase tracking-[0.18em] text-ink-muted">
                    {family?.label} · {FINISH_LABELS[shade.finish]}
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <IntensityControl value={intensity} onChange={setIntensity} />
              </div>

              <div className="mt-5">
                <p className="text-[0.78rem] uppercase tracking-[0.24em] text-ink-soft">
                  Les douze teintes
                </p>
                <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1 sm:grid sm:grid-cols-6 sm:gap-2 sm:overflow-visible">
                  {SHADES.map((item) => (
                    <div key={item.id} className="flex shrink-0 justify-center">
                      <ShadeSwatch
                        shade={item}
                        selected={shade.id === item.id}
                        onSelect={(next) => setShadeId(next.id)}
                        size="md"
                      />
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-[0.76rem] leading-relaxed text-ink-muted">
                  Variantes numériques de démonstration. Le changement de teinte
                  est instantané, sans reprendre de photo.
                </p>
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-wine-600/15 bg-white/55 p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[0.76rem] uppercase tracking-[0.28em] text-ink-soft">
                    Mode direct
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                    Suit vos lèvres en temps réel avec la caméra frontale.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={live}
                  onClick={toggleLive}
                  aria-label="Activer le mode caméra direct"
                  className={`relative mt-1 h-7 w-12 shrink-0 rounded-full border transition-colors ${
                    live
                      ? "border-wine-600 bg-wine-600"
                      : "border-wine-600/25 bg-white/70"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
                      live ? "left-6" : "left-0.5"
                    }`}
                  />
                </button>
              </div>

              {live && cameraStatus === "error" ? (
                <p role="alert" className="mt-3 text-[0.86rem] leading-relaxed text-wine-800">
                  {cameraError}
                </p>
              ) : null}

              <div className="mt-4 flex flex-wrap items-center gap-3 text-[0.78rem] uppercase tracking-[0.16em] text-ink-muted">
                <span className="flex items-center gap-1.5">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      live
                        ? liveReady
                          ? "bg-emerald-500"
                          : "animate-pulse-soft bg-gold-500"
                        : "bg-wine-800/25"
                    }`}
                  />
                  {live
                    ? liveReady
                      ? "Flux local actif"
                      : "Initialisation"
                    : "Caméra en veille"}
                </span>
                <span className="flex items-center gap-1.5">
                  <Star className="h-2.5 w-2.5 text-gold-500" />
                  Aucun enregistrement
                </span>
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-wine-600/15 bg-white/55 p-5">
              <button
                type="button"
                onClick={() => {
                  if (manualOpen) {
                    setManualOpen(false);
                    if (detectedLip) enableAuto();
                    return;
                  }
                  setManualOpen(true);
                  setUseManual(true);
                  setUseManualBase();
                }}
                aria-expanded={manualOpen}
                className="flex w-full items-center justify-between gap-3 text-left"
              >
                <span>
                  <span className="block text-[0.76rem] uppercase tracking-[0.28em] text-ink-soft">
                    Ajustement manuel
                  </span>
                  <span className="mt-1 block text-xs text-ink-soft">
                    {useManual
                      ? "Le contour est positionné à la main."
                      : "Repositionner le contour des lèvres si besoin."}
                  </span>
                </span>
                <span
                  aria-hidden
                  className={`text-gold-ink transition-transform ${
                    manualOpen ? "rotate-45" : ""
                  }`}
                >
                  ✚
                </span>
              </button>

              {manualOpen ? (
                <div className="mt-4 space-y-3">
                  <ManualSlider
                    label="Horizontal"
                    value={Math.round(manualSettings.x * 100)}
                    display={`${Math.round(manualSettings.x * 100)}%`}
                    min={10}
                    max={90}
                    onChange={(value) =>
                      setManualSettings((previous) => ({
                        ...previous,
                        x: value / 100,
                      }))
                    }
                  />
                  <ManualSlider
                    label="Vertical"
                    value={Math.round(manualSettings.y * 100)}
                    display={`${Math.round(manualSettings.y * 100)}%`}
                    min={10}
                    max={90}
                    onChange={(value) =>
                      setManualSettings((previous) => ({
                        ...previous,
                        y: value / 100,
                      }))
                    }
                  />
                  <ManualSlider
                    label="Largeur"
                    value={Math.round(manualSettings.width * 100)}
                    display={`${Math.round(manualSettings.width * 100)}%`}
                    min={8}
                    max={60}
                    onChange={(value) =>
                      setManualSettings((previous) => ({
                        ...previous,
                        width: value / 100,
                      }))
                    }
                  />
                  <ManualSlider
                    label="Ouverture"
                    value={Math.round(manualSettings.height * 100)}
                    display={`${Math.round(manualSettings.height * 100)}%`}
                    min={4}
                    max={30}
                    onChange={(value) =>
                      setManualSettings((previous) => ({
                        ...previous,
                        height: value / 100,
                      }))
                    }
                  />
                  <ManualSlider
                    label="Inclinaison"
                    value={Math.round((manualSettings.tilt * 180) / Math.PI)}
                    display={`${Math.round((manualSettings.tilt * 180) / Math.PI)}°`}
                    min={-25}
                    max={25}
                    onChange={(value) =>
                      setManualSettings((previous) => ({
                        ...previous,
                        tilt: (value * Math.PI) / 180,
                      }))
                    }
                  />
                  <div className="flex flex-wrap gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setManualSettings(DEFAULT_MANUAL)}
                      className="rounded-full border border-wine-600/20 px-3 py-1.5 text-[0.78rem] uppercase tracking-[0.16em] text-ink-soft"
                    >
                      Recentrer
                    </button>
                    {photo ? (
                      <button
                        type="button"
                        onClick={enableAuto}
                        className="rounded-full border border-wine-600/20 px-3 py-1.5 text-[0.78rem] uppercase tracking-[0.16em] text-ink-soft"
                      >
                        Détection auto
                      </button>
                    ) : null}
                    {photo ? (
                      <button
                        type="button"
                        onClick={() => void detect(photo)}
                        className="rounded-full border border-wine-600/20 px-3 py-1.5 text-[0.78rem] uppercase tracking-[0.16em] text-ink-soft"
                      >
                        Relancer
                      </button>
                    ) : null}
                  </div>
                  {message ? (
                    <p className="text-[0.82rem] leading-relaxed text-ink-soft">
                      {message}
                    </p>
                  ) : null}
                </div>
              ) : null}
            </div>

            <div className="rounded-[1.75rem] border border-gold-400/25 bg-powder-100/70 p-5">
              <p className="text-[0.76rem] uppercase tracking-[0.28em] text-ink-soft">
                Confidentialité
              </p>
              <p className="mt-2 text-[0.76rem] leading-relaxed text-ink-soft">
                La photo et le flux caméra sont traités dans votre navigateur.
                Aucune image, aucun point du visage n&apos;est transmis. Le flux
                est coupé dès que vous quittez le mode direct.
              </p>
              <Link
                href="/comparison"
                className="mt-3 inline-flex items-center gap-2 text-[0.78rem] uppercase tracking-[0.2em] text-wine-700 underline decoration-gold-400/60 underline-offset-4"
              >
                Voir la comparaison
                <span aria-hidden>→</span>
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );

  function setUseManualBase() {
    if (storedManual) setManualSettings(storedManual);
    else if (!photo) setManualSettings(DEFAULT_MANUAL);
  }
}
