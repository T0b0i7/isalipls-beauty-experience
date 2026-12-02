"use client";

import { useEffect, useRef, useState } from "react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

interface InstallAppProps {
  className?: string;
  label?: string;
  tone?: "light" | "dark";
  variant?: "outline" | "solid" | "gold";
  size?: "sm" | "md" | "lg";
  showInstalled?: boolean;
}

/**
 * Optional installation. The app works fully in the browser.
 * Android/Chrome: native install prompt. iPhone/Safari: explicit steps.
 */
export function InstallApp({
  className = "",
  label = "Installer l'application",
  tone = "light",
  variant = "outline",
  size = "md",
  showInstalled = false,
}: InstallAppProps) {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [isStandalone, setIsStandalone] = useState(true);
  const [isIOS, setIsIOS] = useState(false);
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      // iOS Safari
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
    setIsStandalone(standalone);
    const iPadOS =
      navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
    setIsIOS(/iPad|iPhone|iPod/.test(navigator.userAgent) || iPadOS);
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setDeferred(event as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setDeferred(null);
      setIsStandalone(true);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  if (isStandalone) {
    if (!showInstalled) return null;
    return (
      <span className="inline-flex min-h-11 items-center gap-2 rounded-full border border-emerald-700/25 bg-emerald-50 px-4 text-[0.78rem] uppercase tracking-[0.12em] text-emerald-900">
        <svg
          viewBox="0 0 24 24"
          aria-hidden
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m5 12 4 4L19 6" />
        </svg>
        Application installée
      </span>
    );
  }

  const handleClick = async () => {
    if (deferred) {
      try {
        await deferred.prompt();
        const choice = await deferred.userChoice;
        if (choice.outcome === "accepted") setDeferred(null);
        return;
      } catch {
        setDeferred(null);
        setOpen(true);
        return;
      }
    }
    setOpen(true);
  };

  const buttonClass =
    tone === "dark"
      ? "border-gold-300/40 text-gold-200 hover:bg-white/10"
      : variant === "solid"
        ? "border-wine-600 bg-wine-600 text-powder-50 hover:bg-wine-700"
        : variant === "gold"
          ? "border-gold-500/70 bg-gradient-to-r from-gold-200 via-gold-300 to-gold-200 text-wine-900 hover:from-gold-300 hover:via-gold-200 hover:to-gold-300"
          : "border-wine-600/45 bg-white/60 text-wine-800 hover:border-wine-700/70 hover:bg-white";

  const sizeClass =
    size === "lg"
      ? "min-h-14 w-full justify-center px-6 text-[0.86rem] tracking-[0.14em]"
      : size === "sm"
        ? "min-h-10 px-4 text-[0.74rem] tracking-[0.12em]"
        : "min-h-11 px-5 text-[0.8rem] tracking-[0.14em]";

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={`inline-flex items-center gap-2 rounded-full border font-medium uppercase transition-colors ${buttonClass} ${sizeClass} ${className}`}
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 3v11m0 0 4-4m-4 4-4-4" />
          <path d="M5 17v2a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-2" />
        </svg>
        {label}
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-[80] grid place-items-end p-0 sm:place-items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="install-title"
        >
          <button
            type="button"
            aria-label="Fermer"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-wine-900/35 backdrop-blur-sm"
          />
          <div className="relative w-full max-w-md rounded-t-4xl border border-gold-400/30 bg-cream p-6 shadow-soft safe-bottom sm:rounded-4xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">Application</p>
                <h2
                  id="install-title"
                  className="mt-2 font-display text-2xl text-wine-800"
                >
                  Ajouter à l&apos;écran d&apos;accueil
                </h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                className="grid h-9 w-9 place-items-center rounded-full border border-wine-600/20 text-wine-700"
                aria-label="Fermer la fenêtre d'installation"
              >
                ✕
              </button>
            </div>

            {isIOS ? (
              <ol className="mt-5 space-y-3 text-sm leading-relaxed text-wine-900/80">
                <li className="flex gap-3">
                  <span className="font-display text-lg text-gold-ink">1</span>
                  <span>
                    Ouvrez cette page dans <strong>Safari</strong>.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-display text-lg text-gold-ink">2</span>
                  <span>
                    Appuyez sur le bouton <strong>Partager</strong> (le carré
                    avec une flèche).
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-display text-lg text-gold-ink">3</span>
                  <span>
                    Choisissez <strong>Sur l&apos;écran d&apos;accueil</strong>,
                    puis <strong>Ajouter</strong>.
                  </span>
                </li>
              </ol>
            ) : (
              <div className="mt-5 space-y-3 text-sm leading-relaxed text-wine-900/80">
                <p>
                  Ouvrez le menu de votre navigateur, puis choisissez
                  <strong> Installer l&apos;application</strong> ou
                  <strong> Ajouter à l&apos;écran d&apos;accueil</strong>.
                </p>
                <p className="text-ink-soft">
                  Sur ordinateur, une icône d&apos;installation apparaît
                  souvent dans la barre d&apos;adresse.
                </p>
              </div>
            )}

            <p className="mt-5 rounded-2xl bg-white/60 px-4 py-3 text-[0.88rem] leading-relaxed text-ink-soft">
              L&apos;installation est facultative. L&apos;expérience fonctionne
              entièrement dans le navigateur, sans compte.
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}
