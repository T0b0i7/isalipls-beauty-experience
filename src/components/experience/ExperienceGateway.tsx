"use client";

import { useExperience } from "@/components/providers/ExperienceProvider";
import { Button } from "@/components/ui/Button";
import { GoldRule } from "@/components/ui/Ornament";
import { StepTrail } from "@/components/ui/StepTrail";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

const OPTIONS = [
  {
    href: "/selfie?mode=camera&next=/catalog",
    label: "Ouvrir la caméra",
    detail: "Selfie en direct, caméra frontale",
    icon: (
      <>
        <rect x="3" y="6" width="18" height="14" rx="3" />
        <circle cx="12" cy="13" r="4" />
        <path d="M8.5 6 10 3.5h4L15.5 6" />
      </>
    ),
    accent: "from-powder-200/80 to-champagne/60",
  },
  {
    href: "/selfie?mode=upload&next=/catalog",
    label: "Importer une photo",
    detail: "Depuis la galerie de votre appareil",
    icon: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <circle cx="8.5" cy="9.5" r="1.6" />
        <path d="m4 17 5-4.5 3.5 3L16 12l4 4" />
      </>
    ),
    accent: "from-powder-100/80 to-white/60",
  },
];

export function ExperienceGateway() {
  const { photo, hydrated, reset } = useExperience();

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_0%,#fff9f8_0%,#fdeef0_45%,#f9dde2_100%)]"
      />
      <div className="shell relative py-10 md:py-16">
        <div data-reveal="fade" className="text-center">
          <StepTrail current={1} />
          <p className="eyebrow mt-8">Le rituel</p>
          <h1 className="mx-auto mt-3 max-w-2xl font-display text-4xl leading-tight text-wine-900 md:text-6xl">
            Commencez par votre visage.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-ink-soft">
            Choisissez la caméra frontale pour un selfie en direct, ou
            importez une photo existante. Dans les deux cas, l&apos;image reste
            sur votre appareil.
          </p>
          <GoldRule className="mt-6 justify-center" />
        </div>

        {hydrated && photo ? (
          <div className="mx-auto mt-10 max-w-2xl">
            <div className="surface flex flex-col items-center gap-5 rounded-[2rem] p-5 sm:flex-row">
              <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-2xl">
                {/* Local data URL, never uploaded. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.dataUrl}
                  alt="Votre photo déjà chargée pour l'essayage"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex-1 text-center sm:text-left">
                <p className="text-[0.78rem] uppercase tracking-[0.28em] text-gold-ink">
                  Photo prête
                </p>
                <h2 className="mt-1 font-display text-2xl text-wine-800">
                  Votre visage est chargé.
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                  Reprenez l&apos;essayage, ou changez de photo quand vous
                  voulez.
                </p>
              </div>
              <div className="flex w-full flex-col gap-2 sm:w-auto">
                <Button href="/try-on" size="sm">
                  Continuer
                </Button>
                <Button href="/selfie" variant="outline" size="sm">
                  Changer
                </Button>
              </div>
            </div>
          </div>
        ) : null}

        <div className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2">
          {OPTIONS.map((option, index) => (
            <Link
              key={option.href}
              href={option.href}
              data-reveal="up"
              style={{ "--reveal-delay": `${index * 100}ms` } as CSSProperties}
              className="group relative overflow-hidden rounded-[2rem] border border-gold-400/30 bg-white/60 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-gold-400/60 hover:shadow-soft sm:p-8"
            >
              <div
                aria-hidden
                className={`absolute inset-0 bg-gradient-to-br ${option.accent} opacity-70 transition-opacity duration-500 group-hover:opacity-100`}
              />
              <div className="relative">
                <span className="grid h-14 w-14 place-items-center rounded-full border border-wine-700/15 bg-cream/80 text-wine-700">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    {option.icon}
                  </svg>
                </span>
                <h2 className="mt-6 font-display text-3xl text-wine-900">
                  {option.label}
                </h2>
                <p className="mt-1 text-sm text-ink-soft">{option.detail}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-[0.8rem] uppercase tracking-[0.26em] text-wine-700">
                  Commencer
                  <span
                    aria-hidden
                    className="transition-transform group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div data-reveal="fade" className="mx-auto mt-10 max-w-3xl rounded-[1.75rem] border border-gold-400/25 bg-white/50 p-5 text-center">
          <p className="text-[0.78rem] uppercase tracking-[0.28em] text-ink-muted">
            Confidentialité
          </p>
          <p className="mt-2 text-xs leading-relaxed text-ink-soft">
            Aucun envoi, aucune inscription, aucun compte. La caméra est
            utilisée uniquement pour capturer votre selfie, puis libérée.
            L&apos;analyse des lèvres est exécutée sur votre appareil par
            MediaPipe.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/catalog" variant="outline">
            Voir les gloss d&apos;abord
          </Button>
          {photo ? (
            <Button
              variant="ghost"
              onClick={() => {
                reset();
              }}
            >
              Effacer ma photo
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
