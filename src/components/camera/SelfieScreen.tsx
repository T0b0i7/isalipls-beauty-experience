"use client";

import { useExperience } from "@/components/providers/ExperienceProvider";
import { Button } from "@/components/ui/Button";
import { Star } from "@/components/ui/Ornament";
import { StepTrail } from "@/components/ui/StepTrail";
import { useCamera } from "@/hooks/useCamera";
import { useFaceLandmarker } from "@/hooks/useFaceLandmarker";
import {
  captureVideoFrame,
  fileToPreparedPhoto,
} from "@/lib/canvas/image";
import type { PreparedPhoto } from "@/types/face";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

function safeNext(value: string | null): string {
  if (value && value.startsWith("/") && !value.startsWith("//")) return value;
  return "/catalog";
}

export function SelfieScreen() {
  const router = useRouter();
  const params = useSearchParams();
  const requestedMode = params.get("mode");
  const next = safeNext(params.get("next"));

  const { setPhoto } = useExperience();
  const {
    videoRef,
    status: cameraStatus,
    error: cameraError,
    ready,
    facing,
    start,
    stop,
    flip,
  } = useCamera();
  const { prepareVideo, detectVideo, error: modelError } = useFaceLandmarker();

  const [captured, setCaptured] = useState<PreparedPhoto | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [faceState, setFaceState] = useState<
    "unknown" | "loading" | "found" | "none" | "unavailable"
  >("unknown");
  const fileInput = useRef<HTMLInputElement | null>(null);
  const autoStarted = useRef(false);

  const beginCamera = useCallback(async () => {
    setError(null);
    setCaptured(null);
    await start("user");
  }, [start]);

  useEffect(() => {
    if (autoStarted.current) return;
    if (requestedMode === "upload") return;
    autoStarted.current = true;
    void beginCamera();
  }, [beginCamera, requestedMode]);

  // Lightweight presence check to guide the user (local model, no upload).
  useEffect(() => {
    if (cameraStatus !== "active" || captured) {
      return;
    }
    let cancelled = false;
    let timer: ReturnType<typeof setInterval> | null = null;
    setFaceState("loading");
    (async () => {
      try {
        await prepareVideo();
        if (cancelled) return;
        setFaceState("none");
        const tick = () => {
          const video = videoRef.current;
          if (!video || video.readyState < 2 || video.videoWidth === 0) return;
          try {
            const landmarks = detectVideo(video, performance.now());
            setFaceState(landmarks ? "found" : "none");
          } catch {
            /* a frame can fail while the model warms up */
          }
        };
        tick();
        timer = setInterval(tick, 700);
      } catch {
        if (!cancelled) setFaceState("unavailable");
      }
    })();
    return () => {
      cancelled = true;
      if (timer) clearInterval(timer);
    };
  }, [cameraStatus, captured, detectVideo, prepareVideo, videoRef]);

  const handleCapture = useCallback(() => {
    const video = videoRef.current;
    if (!video || video.readyState < 2 || !video.videoWidth) {
      setError("La caméra n'est pas encore prête. Patientez un instant.");
      return;
    }
    try {
      const frame = captureVideoFrame(video, facing === "user");
      setCaptured(frame);
      stop();
      setFaceState("unknown");
    } catch {
      setError("La capture a échoué. Réessayez.");
    }
  }, [facing, stop, videoRef]);

  const handleFile = useCallback(
    async (file: File | undefined) => {
      if (!file) return;
      setBusy(true);
      setError(null);
      try {
        const prepared = await fileToPreparedPhoto(file);
        setCaptured(prepared);
        stop();
      } catch (cause) {
        setError(
          cause instanceof Error
            ? cause.message
            : "Cette image n'a pas pu être ouverte.",
        );
      } finally {
        setBusy(false);
        if (fileInput.current) fileInput.current.value = "";
      }
    },
    [stop],
  );

  const validate = useCallback(() => {
    if (!captured) return;
    setPhoto(captured);
    router.push(next);
  }, [captured, next, router, setPhoto]);

  const retake = useCallback(() => {
    setCaptured(null);
    setError(null);
    void beginCamera();
  }, [beginCamera]);

  const showVideo = !captured && cameraStatus === "active";
  const cameraAvailable = typeof navigator !== "undefined" && Boolean(navigator.mediaDevices?.getUserMedia);

  const badge = (() => {
    if (captured) return { tone: "ready", label: "Selfie prêt" };
    if (cameraStatus === "starting") return { tone: "wait", label: "Ouverture de la caméra…" };
    if (cameraStatus === "error") return { tone: "error", label: "Caméra indisponible" };
    if (faceState === "loading") return { tone: "wait", label: "Détection locale en préparation…" };
    if (faceState === "found") return { tone: "ready", label: "Visage détecté" };
    if (faceState === "none") return { tone: "wait", label: "Placez votre visage dans le cadre" };
    if (faceState === "unavailable") return { tone: "error", label: "Détection indisponible" };
    return { tone: "wait", label: "Caméra prête" };
  })();

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,#fff9f8_0%,#fdeef0_45%,#f3c6ce_100%)]"
      />
      <div className="shell relative py-8 md:py-12">
        <StepTrail current={1} />

        <div className="mt-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Étape 02 · Le selfie</p>
            <h1 className="mt-2 font-display text-4xl leading-tight text-wine-900 md:text-5xl">
              Prendre un selfie
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">
              Cadrez votre visage de face, dans une lumière douce. Les lèvres
              doivent être visibles et dégagées.
            </p>
          </div>
          <p className="flex items-center gap-2 text-[0.78rem] uppercase tracking-[0.24em] text-ink-soft">
            <Star className="h-2.5 w-2.5 text-gold-500" />
            Traitement local · aucune photo envoyée
          </p>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
          {/* ——— Stage ——— */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="relative aspect-3/4 overflow-hidden rounded-[2.25rem] border border-gold-400/30 bg-wine-900 shadow-soft">
              <video
                ref={videoRef}
                playsInline
                muted
                autoPlay
                aria-label="Aperçu de la caméra frontale"
                className={`absolute inset-0 h-full w-full scale-x-[-1] object-cover transition-opacity duration-500 ${
                  showVideo ? "opacity-100" : "opacity-0"
                }`}
              />

              {captured ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={captured.dataUrl}
                  alt="Votre selfie capturé, prêt pour l'essayage"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : null}

              {!showVideo && !captured ? (
                <div className="absolute inset-0 grid place-items-center px-6 text-center">
                  <div>
                    <span className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-powder-100/25 bg-white/10 text-powder-100">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-7 w-7"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden
                      >
                        <rect x="3" y="6" width="18" height="14" rx="3" />
                        <circle cx="12" cy="13" r="4" />
                        <path d="M8.5 6 10 3.5h4L15.5 6" />
                      </svg>
                    </span>
                    <p className="mt-5 font-display text-2xl text-powder-50">
                      {cameraStatus === "starting"
                        ? "Ouverture de la caméra…"
                        : "La caméra est en pause"}
                    </p>
                    <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-powder-100/85">
                      Autorisez l&apos;accès pour voir votre visage ici.
                      Vous pouvez aussi importer une photo.
                    </p>
                    {cameraAvailable ? (
                      <Button
                        variant="gold"
                        size="sm"
                        className="mt-5"
                        onClick={() => void beginCamera()}
                      >
                        Activer la caméra
                      </Button>
                    ) : (
                      <Button
                        variant="gold"
                        size="sm"
                        className="mt-5"
                        onClick={() => fileInput.current?.click()}
                      >
                        Importer une photo
                      </Button>
                    )}
                  </div>
                </div>
              ) : null}

              {/* Face guide */}
              {!captured ? (
                <div aria-hidden className="pointer-events-none absolute inset-0">
                  <div className="absolute left-1/2 top-[44%] h-[58%] w-[64%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-powder-100/50" />
                  <div className="absolute left-1/2 top-[44%] h-[66%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-powder-100/15" />
                  {[
                    "left-5 top-5 border-l border-t",
                    "right-5 top-5 border-r border-t",
                    "left-5 bottom-5 border-b border-l",
                    "right-5 bottom-5 border-b border-r",
                  ].map((position) => (
                    <span
                      key={position}
                      className={`absolute h-6 w-6 rounded-[3px] border-powder-100/70 ${position}`}
                    />
                  ))}
                </div>
              ) : null}

              {/* Status badge */}
              <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-3">
                <span
                  className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[0.76rem] uppercase tracking-[0.2em] backdrop-blur-md ${
                    badge.tone === "ready"
                      ? "border-emerald-200/40 bg-emerald-900/35 text-emerald-50"
                      : badge.tone === "error"
                        ? "border-rose-200/40 bg-rose-950/40 text-rose-50"
                        : "border-white/30 bg-wine-900/35 text-powder-50/90"
                  }`}
                  aria-live="polite"
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      badge.tone === "ready"
                        ? "bg-emerald-300"
                        : badge.tone === "error"
                          ? "bg-rose-300"
                          : "animate-pulse-soft bg-powder-100"
                    }`}
                  />
                  {badge.label}
                </span>
                {cameraStatus === "active" ? (
                  <button
                    type="button"
                    onClick={() => void flip()}
                    className="rounded-full border border-white/30 bg-wine-900/35 px-3 py-1.5 text-[0.76rem] uppercase tracking-[0.18em] text-powder-50 backdrop-blur-md"
                  >
                    {facing === "user" ? "Caméra arrière" : "Caméra avant"}
                  </button>
                ) : null}
              </div>

              {/* Shutter zone */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-wine-900/85 via-wine-900/25 to-transparent px-5 pb-5 pt-16">
                {captured ? (
                  <div className="flex items-center justify-center gap-3">
                    <Button variant="outline" size="sm" onClick={retake}>
                      Reprendre
                    </Button>
                    <Button variant="gold" size="sm" onClick={validate}>
                      Utiliser cette photo
                    </Button>
                  </div>
                ) : (
                  <div className="grid grid-cols-3 items-center">
                    <button
                      type="button"
                      onClick={() => fileInput.current?.click()}
                      className="flex flex-col items-center gap-1 text-powder-50/85"
                      aria-label="Importer une photo depuis la galerie"
                    >
                      <span className="grid h-10 w-10 place-items-center rounded-full border border-white/30 bg-white/10">
                        <svg
                          viewBox="0 0 24 24"
                          className="h-4.5 w-4.5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          aria-hidden
                        >
                          <rect x="3" y="4" width="18" height="16" rx="3" />
                          <circle cx="8.5" cy="9.5" r="1.5" />
                          <path d="m4 17 5-4.5 3.5 3L16 12l4 4" />
                        </svg>
                      </span>
                      <span className="text-[0.76rem] uppercase tracking-[0.2em]">
                        Galerie
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={handleCapture}
                      disabled={!ready || busy}
                      aria-label="Prendre la photo"
                      className="mx-auto grid h-18 w-18 place-items-center rounded-full border-2 border-powder-50/80 p-1 transition-transform active:scale-95 disabled:opacity-40"
                    >
                      <span className="block h-full w-full rounded-full bg-gradient-to-br from-powder-100 to-powder-300 shadow-inner" />
                    </button>

                    <button
                      type="button"
                      onClick={() => void beginCamera()}
                      className="flex flex-col items-center gap-1 text-powder-50/85"
                      aria-label="Relancer la caméra"
                    >
                      <span className="grid h-10 w-10 place-items-center rounded-full border border-white/30 bg-white/10">
                        <svg
                          viewBox="0 0 24 24"
                          className="h-4.5 w-4.5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden
                        >
                          <path d="M20 11a8 8 0 1 0-2.3 5.7" />
                          <path d="M20 4v7h-7" />
                        </svg>
                      </span>
                      <span className="text-[0.76rem] uppercase tracking-[0.2em]">
                        Relancer
                      </span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 text-[0.78rem] uppercase tracking-[0.2em] text-ink-muted">
              <span>Caméra frontale</span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500/80" />
                Sur votre appareil uniquement
              </span>
            </div>

            <input
              ref={fileInput}
              type="file"
              accept="image/*"
              hidden
              onChange={(event) => void handleFile(event.target.files?.[0])}
            />
          </div>

          {/* ——— Side panel ——— */}
          <aside className="space-y-4">
            {captured ? (
              <div className="surface rounded-[1.75rem] p-5">
                <p className="text-[0.78rem] uppercase tracking-[0.28em] text-gold-ink">
                  Selfie prêt
                </p>
                <h2 className="mt-2 font-display text-2xl text-wine-800">
                  Ce cadrage vous convient ?
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-ink-soft">
                  Validez pour choisir vos gloss. Vous pourrez reprendre la
                  photo à tout moment depuis l&apos;essayage.
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <Button onClick={validate} fullWidth>
                    Continuer vers les gloss
                  </Button>
                  <Button variant="outline" onClick={retake} fullWidth>
                    Reprendre le selfie
                  </Button>
                </div>
              </div>
            ) : (
              <ol className="surface space-y-4 rounded-[1.75rem] p-5">
                {[
                  "Autorisez la caméra, ou importez une photo.",
                  "Cadrez le visage de face, lèvres visibles.",
                  "Capturez, puis validez votre selfie.",
                ].map((text, index) => (
                  <li key={text} className="flex gap-3">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-gold-400/50 font-display text-sm text-wine-700">
                      {index + 1}
                    </span>
                    <p className="pt-1 text-xs leading-relaxed text-ink-soft">
                      {text}
                    </p>
                  </li>
                ))}
              </ol>
            )}

            {(error || cameraError || modelError) && (
              <div
                role="alert"
                className="rounded-[1.5rem] border border-wine-400/30 bg-rose-50/80 p-4 text-xs leading-relaxed text-wine-800"
              >
                {error ?? cameraError ?? modelError}
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => void beginCamera()}
                    className="rounded-full border border-wine-600/25 px-3 py-1.5 text-[0.78rem] uppercase tracking-[0.18em]"
                  >
                    Réessayer
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInput.current?.click()}
                    className="rounded-full border border-wine-600/25 px-3 py-1.5 text-[0.78rem] uppercase tracking-[0.18em]"
                  >
                    Importer une photo
                  </button>
                </div>
              </div>
            )}

            {busy ? (
              <p className="rounded-2xl border border-gold-400/30 bg-white/60 p-4 text-xs text-ink-soft">
                Préparation de votre photo…
              </p>
            ) : null}

            <div className="rounded-[1.75rem] border border-wine-600/15 bg-white/50 p-5">
              <p className="text-[0.78rem] uppercase tracking-[0.28em] text-ink-muted">
                Bon à savoir
              </p>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-ink-soft">
                <li>La caméra nécessite HTTPS ou localhost.</li>
                <li>Le flux est coupé dès que vous quittez l&apos;écran.</li>
                <li>La photo reste en mémoire de l&apos;onglet.</li>
                <li>Les photos HEIC non lisibles peuvent être refusées.</li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => fileInput.current?.click()}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-wine-600/20 bg-white/40 px-4 py-3 text-[0.78rem] uppercase tracking-[0.22em] text-wine-700"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                aria-hidden
              >
                <path d="M12 16V4m0 0 4 4m-4-4L8 8" />
                <path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
              </svg>
              Importer depuis la galerie
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}
