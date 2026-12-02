"use client";

import { useExperience } from "@/components/providers/ExperienceProvider";
import { useCamera } from "@/hooks/useCamera";
import {
  captureVideoFrame,
  fileToPreparedPhoto,
} from "@/lib/canvas/image";
import type { PreparedPhoto } from "@/types/face";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

function safeNext(value: string | null): string {
  if (value && value.startsWith("/app/") && !value.startsWith("//")) {
    return value;
  }
  return "/app/try-on";
}

export function AppSelfie() {
  const router = useRouter();
  const { setPhoto, mode, consent, hydrated } = useExperience();
  const {
    videoRef,
    status,
    error: cameraError,
    ready,
    facing,
    start,
    stop,
    flip,
  } = useCamera();

  const [query, setQuery] = useState<{
    mode: "camera" | "upload";
    next: string;
    ready: boolean;
  }>({ mode: "camera", next: "/app/try-on", ready: false });
  const [captured, setCaptured] = useState<PreparedPhoto | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInput = useRef<HTMLInputElement | null>(null);
  const autoStarted = useRef(false);

  const vendorBlocked = mode === "vendor" && !consent;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setQuery({
      mode: params.get("mode") === "upload" ? "upload" : "camera",
      next: safeNext(params.get("next")),
      ready: true,
    });
  }, []);

  const beginCamera = useCallback(async () => {
    setError(null);
    setCaptured(null);
    await start("user");
  }, [start]);

  useEffect(() => {
    if (!hydrated || !query.ready || query.mode !== "camera") return;
    if (vendorBlocked) return;
    if (autoStarted.current) return;
    autoStarted.current = true;
    void beginCamera();
  }, [beginCamera, hydrated, query.mode, query.ready, vendorBlocked]);

  const handleCapture = useCallback(() => {
    const video = videoRef.current;
    if (!video || video.readyState < 2 || !video.videoWidth) {
      setError("La caméra n'est pas encore prête. Patientez un instant.");
      return;
    }
    try {
      setCaptured(captureVideoFrame(video, facing === "user"));
      stop();
      setError(null);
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
        setCaptured(await fileToPreparedPhoto(file));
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
    router.push(query.next);
  }, [captured, query.next, router, setPhoto]);

  const retake = useCallback(() => {
    setCaptured(null);
    setError(null);
    void beginCamera();
  }, [beginCamera]);

  const showVideo = !captured && status === "active";

  if (vendorBlocked) {
    return (
      <div className="px-4 pb-8 pt-6">
        <div className="rounded-[1.6rem] border border-gold-400/40 bg-white/70 p-5">
          <p className="text-[0.72rem] uppercase tracking-[0.14em] text-gold-ink">
            Mode vendeuse
          </p>
          <h1 className="mt-1.5 font-display text-[2rem] leading-tight text-wine-900">
            Consentement requis
          </h1>
          <p className="mt-2.5 text-[0.9rem] leading-relaxed text-ink-soft">
            Avant de photographier une cliente, confirmez que vous avez obtenu
            son consentement pour prendre la photo et lui présenter
            l&apos;essayage.
          </p>
          <Link
            href="/app#consentement"
            className="mt-4 inline-flex min-h-12 items-center justify-center rounded-xl bg-wine-600 px-4 text-[0.8rem] uppercase tracking-[0.1em] text-powder-50"
          >
            Revenir au consentement
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 pb-8 pt-5">
      <header>
        <p className="text-[0.72rem] uppercase tracking-[0.14em] text-gold-ink">
          {mode === "vendor" ? "Mode vendeuse" : "Votre selfie"}
        </p>
        <h1 className="mt-1 font-display text-[2.15rem] leading-none text-wine-900">
          {mode === "vendor" ? "Photographier la cliente" : "Prendre un selfie"}
        </h1>
        <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-soft">
          {mode === "vendor"
            ? "Cadrez la cliente de face, avec son accord. La photo reste sur cet appareil."
            : "Cadrez votre visage de face, avec une lumière douce. Les lèvres doivent être visibles."}
        </p>
      </header>

      <div className="relative mt-4 aspect-[3/4] overflow-hidden rounded-[1.8rem] border border-gold-400/30 bg-wine-900 shadow-soft">
        <video
          ref={videoRef}
          playsInline
          muted
          autoPlay
          aria-label="Aperçu de la caméra"
          className={`absolute inset-0 h-full w-full scale-x-[-1] object-cover transition-opacity duration-300 ${
            showVideo ? "opacity-100" : "opacity-0"
          }`}
        />

        {captured ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={captured.dataUrl}
            alt="Photo capturée"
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
                  aria-hidden
                >
                  <rect x="3" y="6" width="18" height="14" rx="3" />
                  <circle cx="12" cy="13" r="4" />
                  <path d="M8.5 6 10 3.5h4L15.5 6" />
                </svg>
              </span>
              <p className="mt-4 font-display text-2xl text-powder-50">
                {status === "starting"
                  ? "Ouverture de la caméra…"
                  : "La caméra est en pause"}
              </p>
              <p className="mx-auto mt-2 max-w-xs text-[0.82rem] leading-relaxed text-powder-100/85">
                Autorisez l&apos;accès pour voir votre visage ici, ou importez
                une photo depuis la galerie.
              </p>
              <button
                type="button"
                onClick={() => void beginCamera()}
                className="mt-4 min-h-11 rounded-full bg-gold-300 px-5 text-[0.8rem] uppercase tracking-[0.1em] text-wine-900"
              >
                Activer la caméra
              </button>
            </div>
          </div>
        ) : null}

        {!captured ? (
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-[44%] h-[58%] w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-powder-100/50" />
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

        <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
          <span
            aria-live="polite"
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[0.72rem] uppercase tracking-[0.08em] backdrop-blur-md ${
              captured
                ? "border-emerald-200/40 bg-emerald-900/40 text-emerald-50"
                : "border-white/30 bg-wine-900/40 text-powder-50/95"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                captured
                  ? "bg-emerald-300"
                  : status === "active"
                    ? "animate-pulse-soft bg-gold-300"
                    : "bg-powder-100/70"
              }`}
            />
            {captured
              ? "Photo prête"
              : status === "active"
                ? "Caméra active"
                : status === "starting"
                  ? "Ouverture…"
                  : "Caméra en pause"}
          </span>
          {status === "active" && !captured ? (
            <button
              type="button"
              onClick={() => void flip()}
              className="rounded-full border border-white/30 bg-wine-900/35 px-3 py-1.5 text-[0.72rem] uppercase tracking-[0.08em] text-powder-50 backdrop-blur-md"
            >
              {facing === "user" ? "Arrière" : "Avant"}
            </button>
          ) : null}
        </div>

        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-wine-900/90 via-wine-900/30 to-transparent px-5 pb-5 pt-14">
          {captured ? (
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={retake}
                className="min-h-12 rounded-xl border border-white/35 bg-white/10 text-[0.78rem] uppercase tracking-[0.1em] text-powder-50"
              >
                Reprendre
              </button>
              <button
                type="button"
                onClick={validate}
                className="min-h-12 rounded-xl bg-gold-300 text-[0.78rem] uppercase tracking-[0.1em] text-wine-900"
              >
                Utiliser la photo
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-3 items-center">
              <button
                type="button"
                onClick={() => fileInput.current?.click()}
                className="flex flex-col items-center gap-1 text-powder-50/90"
                aria-label="Importer depuis la galerie"
              >
                <span className="grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-white/10">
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
                <span className="text-[0.72rem] uppercase tracking-[0.06em]">
                  Galerie
                </span>
              </button>
              <button
                type="button"
                onClick={handleCapture}
                disabled={!ready || busy}
                aria-label="Prendre la photo"
                className="mx-auto grid h-[4.5rem] w-[4.5rem] place-items-center rounded-full border-2 border-powder-50/80 p-1 disabled:opacity-40"
              >
                <span className="block h-full w-full rounded-full bg-gradient-to-br from-powder-100 to-powder-300" />
              </button>
              <button
                type="button"
                onClick={() => void beginCamera()}
                className="flex flex-col items-center gap-1 text-powder-50/90"
                aria-label="Relancer la caméra"
              >
                <span className="grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-white/10">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4.5 w-4.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    aria-hidden
                  >
                    <path d="M20 11a8 8 0 1 0-2.3 5.7" />
                    <path d="M20 4v7h-7" />
                  </svg>
                </span>
                <span className="text-[0.72rem] uppercase tracking-[0.06em]">
                  Relancer
                </span>
              </button>
            </div>
          )}
        </div>
      </div>

      <input
        ref={fileInput}
        type="file"
        accept="image/*"
        hidden
        onChange={(event) => void handleFile(event.target.files?.[0])}
      />

      {error || cameraError ? (
        <div
          role="alert"
          className="mt-3 rounded-2xl border border-wine-600/30 bg-rose-50/80 p-3.5 text-[0.82rem] leading-relaxed text-wine-800"
        >
          {error ?? cameraError}
          <div className="mt-2.5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => void beginCamera()}
              className="min-h-9 rounded-full border border-wine-600/30 px-3 text-[0.72rem] uppercase tracking-[0.06em]"
            >
              Réessayer
            </button>
            <button
              type="button"
              onClick={() => fileInput.current?.click()}
              className="min-h-9 rounded-full border border-wine-600/30 px-3 text-[0.72rem] uppercase tracking-[0.06em]"
            >
              Importer
            </button>
          </div>
        </div>
      ) : null}

      {captured ? (
        <div className="mt-3 rounded-2xl border border-gold-400/30 bg-white/60 p-3.5">
          <p className="text-[0.78rem] leading-relaxed text-ink-soft">
            Vérifiez que le visage est net et que les lèvres sont visibles. La
            détection et l&apos;essayage se font ensuite sur votre appareil.
          </p>
        </div>
      ) : (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[0.76rem] leading-relaxed text-ink-muted">
            La caméra est coupée dès que vous quittez l&apos;écran.
          </p>
          <button
            type="button"
            onClick={() => fileInput.current?.click()}
            disabled={busy}
            className="min-h-10 rounded-full border border-wine-600/35 bg-white/60 px-3.5 text-[0.72rem] uppercase tracking-[0.06em] text-wine-800 disabled:opacity-50"
          >
            {busy ? "Préparation…" : "Importer une photo"}
          </button>
        </div>
      )}
    </div>
  );
}
