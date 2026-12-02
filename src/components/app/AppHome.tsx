"use client";

import { BrandSeal } from "@/components/branding/BrandSeal";
import { InstallApp } from "@/components/pwa/InstallApp";
import { useExperience } from "@/components/providers/ExperienceProvider";
import { ProductShorts } from "@/components/shorts/ProductShorts";
import { PRODUCTS } from "@/data/products";
import { SHADE_BY_ID } from "@/data/shades";
import type { AppMode } from "@/types/experience";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const MODES: Array<{
  id: AppMode;
  label: string;
  title: string;
  text: string;
}> = [
  {
    id: "client",
    label: "Cliente",
    title: "J'essaie pour moi",
    text: "Je prends mon selfie et je teste les gloss sur mon visage.",
  },
  {
    id: "vendor",
    label: "Vendeuse",
    title: "J'accompagne une cliente",
    text: "Je photographie la cliente avec son accord et je lui montre les teintes.",
  },
];

export function AppHome() {
  const router = useRouter();
  const {
    photo,
    mode,
    consent,
    hydrated,
    setMode,
    setConsent,
  } = useExperience();
  const [consentError, setConsentError] = useState(false);

  const vendorBlocked = mode === "vendor" && !consent;

  const requireConsent = () => {
    if (!vendorBlocked) return true;
    setConsentError(true);
    document.getElementById("consentement")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
    return false;
  };

  const startTryOn = () => {
    if (!requireConsent()) return;
    router.push(photo ? "/app/try-on" : "/app/catalog");
  };

  const startSelfie = (captureMode: "camera" | "upload") => {
    if (!requireConsent()) return;
    router.push(`/app/selfie?mode=${captureMode}&next=/app/try-on`);
  };

  const activeMode = MODES.find((item) => item.id === mode) ?? MODES[0];

  return (
    <div className="px-4 pb-8 pt-5">
      <section className="relative overflow-hidden rounded-[1.9rem] border border-gold-400/30 bg-[radial-gradient(120%_110%_at_15%_0%,#fff9f8_0%,#fdeef0_45%,#f3c6ce_100%)] p-5 shadow-card">
        <div
          aria-hidden
          className="absolute -right-10 -top-10 h-40 w-40 rounded-full border border-gold-400/30"
        />
        <div className="relative">
          <div className="flex items-start justify-between gap-3">
            <BrandSeal
              variant="isa"
              className="h-16 w-16 shrink-0"
              sizes="64px"
              priority
            />
            <span className="rounded-full border border-wine-600/20 bg-white/70 px-3 py-1.5 text-[0.72rem] uppercase tracking-[0.12em] text-ink-soft">
              {activeMode.label}
            </span>
          </div>

          <p className="mt-5 text-[0.72rem] uppercase tracking-[0.18em] text-gold-ink">
            Bienvenue chez ISALIPLS
          </p>
          <h1 className="mt-2 font-display text-[2.7rem] leading-[0.95] text-wine-900">
            Révèle ta
            <span className="block italic text-wine-700">beauté.</span>
          </h1>
          <p className="mt-3 max-w-sm text-[0.95rem] leading-relaxed text-ink-soft">
            {mode === "vendor"
              ? "Photographiez votre cliente avec son accord, puis présentez-lui les quatre gloss et les douze teintes."
              : "Prenez un selfie, choisissez un gloss et découvrez le rendu sur vos lèvres. Sans compte, sans envoi de photo."}
          </p>

          <div className="mt-5 space-y-2.5">
            <button
              type="button"
              onClick={startTryOn}
              className="flex min-h-14 w-full items-center justify-between gap-3 rounded-2xl bg-wine-600 px-5 text-left text-[0.86rem] uppercase tracking-[0.14em] text-powder-50 shadow-[0_18px_35px_-22px_rgba(54,12,27,0.9)] transition-transform active:scale-[0.99]"
            >
              Essayer mes gloss
              <span aria-hidden className="text-lg">
                →
              </span>
            </button>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => startSelfie("camera")}
                disabled={vendorBlocked}
                className="flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-wine-600/40 bg-white/70 px-3 text-[0.74rem] uppercase tracking-[0.08em] text-wine-800 disabled:cursor-not-allowed disabled:opacity-45"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden
                >
                  <rect x="3" y="6" width="18" height="14" rx="3" />
                  <circle cx="12" cy="13" r="4" />
                  <path d="M8.5 6 10 3.5h4L15.5 6" />
                </svg>
                Prendre un selfie
              </button>
              <button
                type="button"
                onClick={() => startSelfie("upload")}
                disabled={vendorBlocked}
                className="flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-wine-600/40 bg-white/70 px-3 text-[0.74rem] uppercase tracking-[0.08em] text-wine-800 disabled:cursor-not-allowed disabled:opacity-45"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden
                >
                  <rect x="3" y="4" width="18" height="16" rx="3" />
                  <circle cx="8.5" cy="9.5" r="1.5" />
                  <path d="m4 17 5-4.5 3.5 3L16 12l4 4" />
                </svg>
                Importer une photo
              </button>
            </div>
          </div>

          {hydrated && photo ? (
            <div className="mt-4 flex items-center gap-3 rounded-2xl border border-gold-400/40 bg-white/70 p-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.dataUrl}
                alt="Votre dernière photo"
                className="h-14 w-14 rounded-xl object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="text-[0.72rem] uppercase tracking-[0.12em] text-gold-ink">
                  Photo prête
                </p>
                <p className="truncate text-[0.82rem] text-ink-soft">
                  Reprenez votre essayage
                </p>
              </div>
              <Link
                href="/app/try-on"
                className="shrink-0 rounded-full border border-wine-600/35 px-3 py-2 text-[0.72rem] uppercase tracking-[0.08em] text-wine-800"
              >
                Reprendre
              </Link>
            </div>
          ) : null}
        </div>
      </section>

      <section className="mt-5">
        <p className="text-[0.72rem] uppercase tracking-[0.16em] text-ink-muted">
          Mode d&apos;utilisation
        </p>
        <div
          role="group"
          aria-label="Choisir le mode d'utilisation"
          className="mt-2 grid grid-cols-2 gap-2.5"
        >
          {MODES.map((item) => {
            const active = item.id === mode;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setMode(item.id);
                  setConsentError(false);
                }}
                className={`rounded-2xl border p-3 text-left transition-colors ${
                  active
                    ? "border-wine-600/60 bg-wine-600 text-powder-50"
                    : "border-wine-600/20 bg-white/60 text-wine-900"
                }`}
              >
                <span
                  className={`text-[0.72rem] uppercase tracking-[0.14em] ${
                    active ? "text-gold-200" : "text-gold-ink"
                  }`}
                >
                  {item.label}
                </span>
                <span className="mt-1 block font-display text-[1.12rem] leading-tight">
                  {item.title}
                </span>
                <span
                  className={`mt-1.5 block text-[0.76rem] leading-relaxed ${
                    active ? "text-powder-100/85" : "text-ink-soft"
                  }`}
                >
                  {item.text}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {mode === "vendor" ? (
        <section id="consentement" className="mt-4">
          <label
            className={`flex cursor-pointer gap-3 rounded-2xl border p-4 transition-colors ${
              consent
                ? "border-emerald-700/30 bg-emerald-50"
                : consentError
                  ? "border-wine-600/60 bg-rose-50"
                  : "border-gold-400/40 bg-white/65"
            }`}
          >
            <input
              type="checkbox"
              checked={consent}
              onChange={(event) => {
                setConsent(event.target.checked);
                if (event.target.checked) setConsentError(false);
              }}
              className="mt-0.5 h-5 w-5 shrink-0 accent-wine-700"
            />
            <span className="text-[0.84rem] leading-relaxed text-ink">
              J&apos;ai obtenu le consentement de la personne photographiée
              pour prendre cette photo et lui présenter l&apos;essayage.
            </span>
          </label>
          {consentError && !consent ? (
            <p role="alert" className="mt-2 text-[0.8rem] text-wine-700">
              Le consentement est nécessaire avant d&apos;ouvrir la caméra ou
              d&apos;importer une photo.
            </p>
          ) : null}
        </section>
      ) : null}

      <section className="mt-5 rounded-[1.6rem] border border-gold-400/30 bg-white/60 p-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-[0.72rem] uppercase tracking-[0.14em] text-gold-ink">
              La collection
            </p>
            <h2 className="mt-1 font-display text-2xl leading-none text-wine-900">
              Quatre gloss
            </h2>
          </div>
          <Link
            href="/app/catalog"
            className="shrink-0 text-[0.72rem] uppercase tracking-[0.08em] text-wine-700 underline decoration-gold-400/60 underline-offset-4"
          >
            Catalogue
          </Link>
        </div>
        <div className="no-scrollbar mt-3 flex gap-2.5 overflow-x-auto pb-1">
          {PRODUCTS.map((product) => (
            <Link
              key={product.id}
              href="/app/catalog"
              className="w-[5.2rem] shrink-0 rounded-xl border border-gold-400/25 bg-[#f7d6db] p-1"
            >
              <Image
                src={product.image}
                alt={product.name}
                width={440}
                height={900}
                sizes="84px"
                className="h-24 w-full rounded-lg object-contain"
              />
              <span className="mt-1 block truncate px-1 pb-1 text-center text-[0.72rem] uppercase tracking-[0.06em] text-wine-800">
                {product.name.replace("Gloss ", "")}
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {Object.values(SHADE_BY_ID)
            .slice(0, 6)
            .map((shade) => (
              <span
                key={shade.id}
                aria-hidden
                className="h-4 w-4 rounded-full ring-1 ring-white/70"
                style={{
                  background: `radial-gradient(circle at 32% 26%, ${shade.hex}f2, ${shade.hex})`,
                }}
              />
            ))}
          <span className="ml-1 text-[0.72rem] uppercase tracking-[0.08em] text-ink-muted">
            12 teintes
          </span>
        </div>
      </section>

      <section id="shorts" className="mt-5 overflow-hidden rounded-[1.6rem] bg-wine-900 p-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-[0.72rem] uppercase tracking-[0.14em] text-gold-300">
              Shorts produits
            </p>
            <h2 className="mt-1 font-display text-[1.8rem] leading-none text-powder-50">
              Les gloss en mouvement.
            </h2>
          </div>
          <span className="shrink-0 text-[0.72rem] uppercase tracking-[0.08em] text-powder-100/65">
            4 films
          </span>
        </div>
        <div className="mt-3">
          <ProductShorts compact />
        </div>
      </section>

      <section
        id="installer"
        className="mt-5 rounded-[1.7rem] border border-gold-500/40 bg-wine-900 p-5 text-powder-50"
      >
        <div className="flex items-center gap-3">
          <BrandSeal
            variant="isalipls"
            className="h-11 w-11 shrink-0"
            sizes="44px"
          />
          <div>
            <p className="text-[0.72rem] uppercase tracking-[0.16em] text-gold-300">
              Application
            </p>
            <h2 className="font-display text-[1.7rem] leading-none">
              Installer ISALIPLS
            </h2>
          </div>
        </div>
        <p className="mt-3 text-[0.86rem] leading-relaxed text-powder-100/85">
          Android : installation en un geste. iPhone : ouvrez Safari, touchez
          Partager puis « Sur l&apos;écran d&apos;accueil ».
        </p>
        <div className="mt-4">
          <InstallApp
            label="INSTALLER ISALIPLS"
            size="lg"
            variant="gold"
            showInstalled
          />
        </div>
        <p className="mt-3 text-[0.72rem] leading-relaxed text-powder-100/65">
          Une fois installée, l&apos;application s&apos;ouvre en plein écran et
          fonctionne sans connexion permanente quand les ressources sont déjà en
          cache.
        </p>
      </section>

      <section className="mt-5 rounded-[1.5rem] border border-wine-600/15 bg-white/55 p-4">
        <p className="text-[0.72rem] uppercase tracking-[0.14em] text-ink-muted">
          Confidentialité
        </p>
        <ul className="mt-2 space-y-1.5 text-[0.82rem] leading-relaxed text-ink-soft">
          <li>Vos photos restent sur cet appareil.</li>
          <li>Aucun compte, aucun tracking, aucune analyse distante.</li>
          <li>La caméra est coupée dès que vous quittez l&apos;écran.</li>
        </ul>
      </section>

      <p className="mt-5 text-center text-[0.72rem] leading-relaxed text-ink-muted">
        En continuant, vous acceptez que l&apos;essayage soit une démonstration
        virtuelle. Les douze teintes sont des variantes numériques.
      </p>
    </div>
  );
}
