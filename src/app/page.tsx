import { BrandSeal } from "@/components/branding/BrandSeal";
import { ProductCard } from "@/components/catalog/ProductCard";
import { GoldAura } from "@/components/home/GoldAura";
import { PhotoProductStage } from "@/components/home/PhotoProductStage";
import { Reveal } from "@/components/motion/Reveal";
import { ProductShortsSection } from "@/components/shorts/ProductShortsSection";
import { InstallApp } from "@/components/pwa/InstallApp";
import { Button } from "@/components/ui/Button";
import { GoldRule, Star } from "@/components/ui/Ornament";
import { PRODUCTS } from "@/data/products";
import { SHADES } from "@/data/shades";
import { SHADE_FAMILIES } from "@/types/shade";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

const PROMISES = [
  "Sans inscription",
  "Vos photos restent sur votre appareil",
  "100 % local",
];

const RITUAL = [
  {
    number: "01",
    title: "Prenez un selfie",
    text: "Caméra frontale ou photo importée. Aucune image ne quitte votre téléphone.",
    icon: (
      <>
        <rect x="3" y="6" width="18" height="14" rx="3" />
        <circle cx="12" cy="13" r="4" />
        <path d="M8.5 6 10 3.5h4L15.5 6" />
      </>
    ),
  },
  {
    number: "02",
    title: "Choisissez votre gloss",
    text: "La collection physique, et douze teintes numériques du rose au rouge.",
    icon: (
      <>
        <path d="M9 3h6v4H9z" />
        <path d="M8 7h8v3H8z" />
        <path d="M7 10h10v11H7z" />
        <path d="M10 15h4" />
      </>
    ),
  },
  {
    number: "03",
    title: "Comparez le résultat",
    text: "Intensité réglable, lèvres préservées, comparateur avant / après.",
    icon: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <path d="M12 4v16" />
        <path d="m7 12 2-2 2 2" />
        <path d="m17 12-2 2-2-2" />
      </>
    ),
  },
];

export default function HomePage() {
  return (
    <>
      {/* ————— HERO ————— */}
      <section className="grain relative overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(120%_90%_at_15%_0%,#fff8f6_0%,#fdeef0_38%,#f9dde2_72%,#f3c6ce_100%)]"
        />
        <div
          aria-hidden
          className="absolute -left-40 top-24 h-[28rem] w-[28rem] rounded-full bg-champagne/50 blur-[90px]"
        />
        <div
          aria-hidden
          className="absolute -right-24 bottom-0 h-[30rem] w-[30rem] rounded-full bg-powder-400/25 blur-[100px]"
        />
        <GoldAura className="opacity-80" />

        <div className="shell relative grid gap-14 py-14 md:grid-cols-[1.03fr_0.97fr] md:items-center md:py-24">
          <div className="animate-rise order-2 md:order-1">
            <div className="flex items-center gap-4">
              <BrandSeal
                variant="isa"
                className="h-16 w-16 shrink-0"
                priority
                sizes="64px"
              />
              <div>
                <p className="font-display text-xl italic leading-none text-wine-700">
                  I shine always.
                </p>
                <p className="mt-2 text-[0.76rem] uppercase tracking-[0.34em] text-ink-soft">
                  Maison ISA · Paris
                </p>
              </div>
            </div>

            <h1 className="mt-9 font-display text-[3.35rem] leading-[0.92] text-wine-900 sm:text-6xl md:text-7xl">
              Révèle ta
              <span className="block italic text-wine-700">beauté.</span>
            </h1>

            <p className="mt-5 font-display text-[1.35rem] italic tracking-wide text-ink-soft">
              Essaie. Découvre. Adopte.
            </p>

            <p className="mt-6 max-w-md text-[0.92rem] leading-relaxed text-ink-soft">
              Le gloss ISALIPLS s&apos;essaie désormais sur votre visage.
              Quatre gloss signature, douze teintes numériques, un rendu
              naturel — directement dans votre navigateur.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href="/experience" size="lg">
                <span className="sm:hidden">Commencer</span>
                <span className="hidden sm:inline">
                  Commencer l&apos;expérience
                </span>
                <span
                  aria-hidden
                  className="transition-transform group-hover:translate-x-1"
                >
                  →
                </span>
              </Button>
              <Button href="/catalog" variant="outline" size="lg">
                Voir les gloss
              </Button>
            </div>

            <ul className="mt-8 flex flex-col gap-2.5 text-[0.78rem] uppercase tracking-[0.14em] text-ink-soft">
              {PROMISES.map((promise) => (
                <li key={promise} className="flex items-start gap-2.5">
                  <Star className="mt-1 h-2.5 w-2.5 shrink-0 text-gold-ink" />
                  {promise}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <InstallApp label="INSTALLER ISALIPLS" size="sm" />
              <Link
                href="/app"
                className="text-[0.76rem] uppercase tracking-[0.12em] text-wine-700 underline decoration-gold-400/60 underline-offset-4 hover:text-wine-900"
              >
                Ouvrir l&apos;application →
              </Link>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <PhotoProductStage />
          </div>
        </div>
      </section>

      {/* ————— DEUX SIGNATURES ————— */}
      <section className="border-y border-gold-400/25 bg-porcelain">
        <div className="shell grid gap-6 py-10 md:grid-cols-2 md:py-12">
          <div
            data-reveal="left"
            className="flex items-center gap-5 rounded-[1.75rem] border border-gold-400/25 bg-white/60 p-5"
          >
            <BrandSeal
              variant="isa"
              className="h-20 w-20 shrink-0"
              sizes="80px"
            />
            <div>
              <p className="text-[0.78rem] uppercase tracking-[0.3em] text-gold-ink">
                La maison
              </p>
              <h2 className="mt-1 font-display text-2xl text-wine-800">ISA</h2>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                La signature bordeaux, portée par la devise
                <em className="font-display"> I shine always</em>.
              </p>
            </div>
          </div>
          <div
            data-reveal="right"
            className="flex items-center gap-5 rounded-[1.75rem] border border-gold-400/25 bg-white/60 p-5"
            style={{ "--reveal-delay": "90ms" } as CSSProperties}
          >
            <BrandSeal
              variant="isalipls"
              className="h-20 w-20 shrink-0"
              sizes="80px"
            />
            <div>
              <p className="text-[0.78rem] uppercase tracking-[0.3em] text-gold-ink">
                L&apos;expérience
              </p>
              <h2 className="mt-1 font-display text-2xl text-wine-800">
                ISALIPLS
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                Le lettrage doré sur rose poudré, signature des gloss et de
                l&apos;essayage virtuel.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ————— RITUEL ————— */}
      <section className="relative overflow-hidden bg-cream py-16 md:py-24">
        <div className="shell">
          <div data-reveal="fade" className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Le rituel</p>
            <h2 className="mt-3 font-display text-4xl leading-tight text-wine-900 md:text-5xl">
              Trois gestes, votre teinte.
            </h2>
            <GoldRule className="mx-auto mt-6 justify-center" />
            <p className="mt-5 text-sm leading-relaxed text-ink-soft">
              Tout se passe dans votre navigateur. Le moteur de détection
              faciale est chargé uniquement lorsque vous commencez
              l&apos;expérience, puis exécuté localement.
            </p>
          </div>

          <ol className="mt-12 grid gap-5 md:grid-cols-3">
            {RITUAL.map((step, index) => (
              <li
                key={step.number}
                data-reveal="up"
                style={{ "--reveal-delay": `${index * 90}ms` } as CSSProperties}
                className="group relative overflow-hidden rounded-[1.75rem] border border-gold-400/25 bg-white/60 p-6 transition-colors hover:border-gold-400/50"
              >
                <div className="flex items-start justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-gold-400/40 bg-powder-100 text-gold-ink">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                    >
                      {step.icon}
                    </svg>
                  </span>
                  <span className="font-display text-3xl text-powder-400/80">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl text-wine-800">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex justify-center">
            <Button href="/experience" size="md">
              Lancer le rituel
            </Button>
          </div>
        </div>
      </section>

      {/* ————— COLLECTION ————— */}
      <section
        id="collection"
        className="relative overflow-hidden border-y border-gold-400/25 bg-powder-100 py-16 md:py-24"
      >
        <div
          aria-hidden
          className="absolute -left-20 top-10 h-64 w-64 rounded-full bg-powder-300/40 blur-3xl"
        />
        <div className="shell relative">
          <div
            data-reveal="left"
            className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
          >
            <div>
              <p className="eyebrow">La collection</p>
              <h2 className="mt-3 font-display text-4xl leading-tight text-wine-900 md:text-5xl">
                Quatre gloss, photographiés tels quels.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-soft">
                Les visuels proviennent de la photographie officielle de la
                collection. Les fiches présentent des noms de démonstration et
                autant de teintes virtuelles à essayer.
              </p>
            </div>
            <Link
              href="/catalog"
              className="inline-flex shrink-0 items-center gap-2 text-[0.82rem] uppercase tracking-[0.26em] text-wine-700 underline decoration-gold-400/60 underline-offset-8"
            >
              Toute la collection
              <span aria-hidden>→</span>
            </Link>
          </div>

          <Reveal className="mt-10" delay={60}>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
              {PRODUCTS.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ————— SHORTS PRODUITS ————— */}
      <ProductShortsSection />

      {/* ————— PALETTE ————— */}
      <section className="relative overflow-hidden bg-cream py-16 md:py-24">
        <div className="shell grid gap-12 md:grid-cols-[0.85fr_1.15fr] md:items-center">
          <div data-reveal="left">
            <p className="eyebrow">La palette</p>
            <h2 className="mt-3 font-display text-4xl leading-tight text-wine-900 md:text-5xl">
              Du rose au rouge, douze nuances à l&apos;essai.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Quatre familles, une intensité réglable et trois finitions
              (satin, gloss, velours). Les teintes se changent instantanément,
              sans reprendre de photo.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {SHADE_FAMILIES.map((family) => (
                <span
                  key={family.id}
                  className="rounded-full border border-wine-600/15 px-3 py-1.5 text-[0.78rem] uppercase tracking-[0.2em] text-ink-soft"
                >
                  {family.label}
                </span>
              ))}
            </div>
            <Button href="/catalog" variant="outline" className="mt-8">
              Explorer les teintes
            </Button>
          </div>

          <Reveal variant="scale" className="relative" delay={100}>
            <div className="grid grid-cols-4 gap-3 sm:gap-4">
              {SHADES.map((shade, index) => (
                <Link
                  key={shade.id}
                  href={`/catalog?teinte=${shade.id}`}
                  data-reveal="up"
                  style={{ "--reveal-delay": `${index * 35}ms` } as CSSProperties}
                  className="group relative flex flex-col items-center gap-2 rounded-2xl border border-transparent p-2 transition-colors hover:border-gold-400/40 hover:bg-white/50"
                >
                  <span
                    className="h-14 w-14 rounded-full ring-1 ring-white/70 transition-transform duration-500 group-hover:scale-105 sm:h-16 sm:w-16"
                    style={{
                      background: `radial-gradient(circle at 32% 26%, ${shade.hex}f5, ${shade.hex} 55%, rgba(54,12,27,0.45))`,
                      boxShadow: `0 14px 30px -18px ${shade.hex}`,
                    }}
                  />
                  <span className="text-center text-[0.78rem] uppercase leading-tight tracking-[0.14em] text-ink-soft">
                    {shade.name}
                  </span>
                </Link>
              ))}
            </div>
            <p className="mt-4 text-center text-[0.78rem] uppercase tracking-[0.2em] text-ink-muted">
              Variantes numériques de démonstration
            </p>
          </Reveal>
        </div>
      </section>

      {/* ————— CINQ ÉCRANS ————— */}
      <section className="border-y border-gold-400/25 bg-porcelain py-16 md:py-24">
        <div className="shell">
          <div data-reveal="fade" className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Le parcours</p>
            <h2 className="mt-3 font-display text-4xl leading-tight text-wine-900 md:text-5xl">
              Cinq écrans, une expérience.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Accueil, selfie, catalogue, essayage, comparaison : le parcours
              complet est accessible sans compte, sur mobile comme sur
              ordinateur.
            </p>
          </div>
          <Reveal variant="scale" className="mt-10" delay={80}>
            <div className="surface relative overflow-hidden rounded-[2rem] p-2 sm:p-3">
              <Image
                src="/branding/mockup.png"
                alt="Maquette officielle de l'application ISALIPLS présentant les cinq écrans : accueil, selfie, catalogue, essayage virtuel et comparaison."
                width={1536}
                height={1024}
                sizes="(max-width: 1024px) 100vw, 1100px"
                className="h-auto w-full rounded-[1.6rem] object-cover"
              />
            </div>
          </Reveal>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button href="/experience" size="md">
              Vivre l&apos;expérience
            </Button>
            <InstallApp label="INSTALLER ISALIPLS" />
          </div>
        </div>
      </section>

      {/* ————— CONFIDENTIALITÉ ————— */}
      <section className="relative overflow-hidden bg-wine-900 py-16 text-powder-100 md:py-24">
        <div
          aria-hidden
          className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-wine-600/40 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-gold-500/10 blur-3xl"
        />
        <div className="shell relative">
          <div data-reveal="fade" className="mx-auto max-w-2xl text-center">
            <p className="text-[0.82rem] uppercase tracking-[0.36em] text-gold-300">
              Confidentialité
            </p>
            <h2 className="mt-4 font-display text-4xl leading-tight text-powder-50 md:text-5xl">
              Votre visage reste le vôtre.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-powder-100/85">
              Aucune photo n&apos;est envoyée à un serveur, ni enregistrée. La
              détection des lèvres et le rendu du gloss sont exécutés dans
              votre navigateur, sur votre appareil.
            </p>
          </div>

          <dl className="mx-auto mt-12 grid max-w-4xl gap-5 sm:grid-cols-3">
            {[
              {
                title: "Aucun compte",
                text: "Pas d'inscription, pas de connexion, pas de profil.",
              },
              {
                title: "Aucun envoi",
                text: "Le selfie reste en mémoire de l'onglet, effacé à la fermeture.",
              },
              {
                title: "Aucun pistage",
                text: "Pas d'analytics, pas de cookie publicitaire, pas de revente.",
              },
            ].map((item, index) => (
              <div
                key={item.title}
                data-reveal="up"
                style={{ "--reveal-delay": `${index * 80}ms` } as CSSProperties}
                className="rounded-[1.5rem] border border-powder-100/15 bg-white/5 p-5 backdrop-blur-sm"
              >
                <dt className="font-display text-xl text-powder-50">
                  {item.title}
                </dt>
                <dd className="mt-2 text-[0.8rem] leading-relaxed text-powder-100/80">
                  {item.text}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-12 flex justify-center">
            <Button href="/experience" variant="gold" size="lg">
              Commencer l&apos;expérience
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
