"use client";

import { ProductTryCard } from "@/components/catalog/ProductTryCard";
import { useExperience } from "@/components/providers/ExperienceProvider";
import { Button } from "@/components/ui/Button";
import { GoldRule, Star } from "@/components/ui/Ornament";
import { ShadeSwatch } from "@/components/ui/ShadeSwatch";
import { StepTrail } from "@/components/ui/StepTrail";
import { PRODUCTS } from "@/data/products";
import { SHADES, SHADE_BY_ID } from "@/data/shades";
import {
  FINISH_LABELS,
  SHADE_FAMILIES,
  type Shade,
  type ShadeFamily,
} from "@/types/shade";
import Image from "next/image";
import type { CSSProperties } from "react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

type Filter = "all" | ShadeFamily;

export function CatalogScreen() {
  const router = useRouter();
  const { photo, shade, setShadeId, setIntensity } = useExperience();
  const [filter, setFilter] = useState<Filter>("all");

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("teinte");
    if (requested && SHADE_BY_ID[requested]) {
      setShadeId(requested);
    }
    // Deep link only, on first mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const shades = useMemo(
    () => (filter === "all" ? SHADES : SHADES.filter((item) => item.family === filter)),
    [filter],
  );

  const familyLabel =
    filter === "all"
      ? "Toutes"
      : (SHADE_FAMILIES.find((item) => item.id === filter)?.label ?? "Toutes");

  const tryShade = (next: Shade) => {
    setShadeId(next.id);
    setIntensity(next.intensity);
    router.push(photo ? "/try-on" : "/selfie?mode=camera&next=/try-on");
  };

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,#fff9f8_0%,#fdeef0_42%,#f9dde2_100%)]"
      />
      <div className="shell relative py-8 md:py-12">
        <StepTrail current={2} />

        <header data-reveal="left" className="mt-8 max-w-3xl">
          <p className="eyebrow">Étape 03 · La collection</p>
          <h1 className="mt-2 font-display text-4xl leading-tight text-wine-900 md:text-6xl">
            Les gloss ISALIPLS
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">
            Quatre gloss photographiés dans la collection officielle, et douze
            teintes numériques à essayer sur votre visage. Choisissez une
            teinte, puis essayez-la instantanément.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.78rem] uppercase tracking-[0.22em] text-ink-soft">
            <span className="flex items-center gap-1.5">
              <Star className="h-2.5 w-2.5 text-gold-500" />4 gloss
            </span>
            <span className="flex items-center gap-1.5">
              <Star className="h-2.5 w-2.5 text-gold-500" />
              12 teintes numériques
            </span>
            <span className="flex items-center gap-1.5">
              <Star className="h-2.5 w-2.5 text-gold-500" />
              Changement instantané
            </span>
          </div>
        </header>

        {/* ——— Collection physique ——— */}
        <div className="mt-10">
          <div data-reveal="fade" className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[0.78rem] uppercase tracking-[0.3em] text-gold-ink">
                La collection
              </p>
              <h2 className="mt-1 font-display text-3xl text-wine-900">
                Quatre gloss signature
              </h2>
            </div>
            <p className="max-w-sm text-[0.88rem] leading-relaxed text-ink-muted">
              Noms et teintes de démonstration. Les visuels sont des recadrages
              de la photographie officielle, sans retouche du produit.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
            {PRODUCTS.map((product, index) => (
              <div
                key={product.id}
                data-reveal="up"
                style={{ "--reveal-delay": `${index * 70}ms` } as CSSProperties}
              >
                <ProductTryCard
                  product={product}
                  shades={SHADES.filter((item) =>
                    product.swatchIds.includes(item.id),
                  )}
                  priority={index < 2}
                  onTry={tryShade}
                />
              </div>
            ))}
          </div>
        </div>

        {/* ——— Photographie officielle ——— */}
        <div data-reveal="scale" className="mt-12 overflow-hidden rounded-[2rem] border border-gold-400/30 bg-white/50 p-2 sm:p-3">
          <div className="grid gap-4 md:grid-cols-[1.35fr_1fr] md:items-center">
            <div className="relative aspect-[1080/764] overflow-hidden rounded-[1.5rem]">
              <Image
                src="/products/collection.jpg"
                alt="Photographie officielle des quatre gloss ISALIPLS, capuchons roses et dégradés, jus prune et rouge."
                fill
                sizes="(max-width: 768px) 100vw, 640px"
                className="object-cover"
              />
            </div>
            <div className="px-4 pb-3 md:py-4 md:pr-6">
              <p className="eyebrow">La photographie de référence</p>
              <h2 className="mt-2 font-display text-2xl text-wine-900">
                Les quatre gloss, sans artifice.
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-ink-soft">
                Deux jus prune, deux jus rouge, capuchons rose champagne ou
                dégradé. C&apos;est cette collection qui a inspiré les douze
                teintes de démonstration proposées dans l&apos;essayage.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {PRODUCTS.map((product) => (
                  <span
                    key={product.id}
                    className="rounded-full border border-wine-600/15 px-3 py-1.5 text-[0.76rem] uppercase tracking-[0.16em] text-ink-soft"
                  >
                    {product.tagline}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ——— Palette ——— */}
        <div className="mt-14" id="palette">
          <div data-reveal="fade" className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[0.78rem] uppercase tracking-[0.3em] text-gold-ink">
                La palette
              </p>
              <h2 className="mt-1 font-display text-3xl text-wine-900 md:text-4xl">
                Douze teintes à l&apos;essai
              </h2>
            </div>
            <p className="max-w-sm text-[0.88rem] leading-relaxed text-ink-muted">
              Du rose poudré au rouge intense, en passant par les prunes.
              Variantes numériques de démonstration.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrer les teintes par famille"
            className="mt-5 flex flex-wrap gap-2 pb-1"
          >
            {(
              [
                { id: "all" as const, label: "Toutes" },
                ...SHADE_FAMILIES.map((item) => ({
                  id: item.id,
                  label: item.filterLabel,
                })),
              ] as Array<{ id: Filter; label: string }>
            ).map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item.id)}
                  className={`shrink-0 rounded-full border px-4 py-2 text-[0.78rem] uppercase tracking-[0.2em] transition-colors ${
                    active
                      ? "border-wine-600 bg-wine-600 text-powder-50"
                      : "border-wine-600/20 bg-white/40 text-ink-soft hover:border-wine-600/40"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <span className="ml-auto hidden shrink-0 self-center text-[0.78rem] uppercase tracking-[0.2em] text-ink-muted sm:block">
              {familyLabel} · {shades.length} teintes
            </span>
          </div>

          <div className="mt-7 grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
            <div className="grid grid-cols-4 gap-3 sm:grid-cols-6 sm:gap-4">
              {shades.map((item, index) => (
                <div
                  key={item.id}
                  data-reveal="up"
                  style={{ "--reveal-delay": `${Math.min(index * 30, 240)}ms` } as CSSProperties}
                  className={`flex flex-col items-center gap-2 rounded-2xl border p-2.5 transition-colors ${
                    shade.id === item.id
                      ? "border-gold-400/60 bg-white/70"
                      : "border-transparent hover:bg-white/40"
                  }`}
                >
                  <ShadeSwatch
                    shade={item}
                    selected={shade.id === item.id}
                    onSelect={() => setShadeId(item.id)}
                    size="lg"
                  />
                  <span className="text-center text-[0.76rem] uppercase leading-tight tracking-[0.12em] text-ink-soft">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>

            <aside className="surface rounded-[1.75rem] p-5 lg:sticky lg:top-24">
              <p className="text-[0.76rem] uppercase tracking-[0.3em] text-gold-ink">
                Teinte sélectionnée
              </p>
              <div className="mt-3 flex items-center gap-4">
                <span
                  className="h-16 w-16 shrink-0 rounded-full ring-1 ring-white/60"
                  style={{
                    background: `radial-gradient(circle at 32% 26%, ${shade.hex}f5, ${shade.hex} 55%, rgba(54,12,27,0.45))`,
                    boxShadow: `0 16px 34px -18px ${shade.hex}`,
                  }}
                />
                <div>
                  <h3 className="font-display text-2xl leading-none text-wine-800">
                    {shade.name}
                  </h3>
                  <p className="mt-1.5 text-[0.78rem] uppercase tracking-[0.18em] text-ink-muted">
                    {FINISH_LABELS[shade.finish]} ·{" "}
                    {SHADE_FAMILIES.find((item) => item.id === shade.family)?.label}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-ink-soft">
                {shade.description}
              </p>
              <dl className="mt-4 space-y-2 border-t border-gold-400/20 pt-4 text-[0.82rem]">
                <div className="flex justify-between">
                  <dt className="text-ink-muted">Intensité conseillée</dt>
                  <dd className="text-ink-soft">
                    {Math.round(shade.intensity * 100)}%
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-muted">Finition</dt>
                  <dd className="text-ink-soft">
                    {FINISH_LABELS[shade.finish]}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-muted">Réglage</dt>
                  <dd className="text-ink-soft">Ajustable à l&apos;essayage</dd>
                </div>
              </dl>
              <Button
                fullWidth
                className="mt-5"
                onClick={() => tryShade(shade)}
              >
                Essayer cette teinte
              </Button>
              {!photo ? (
                <p className="mt-2 text-center text-[0.78rem] uppercase tracking-[0.16em] text-ink-muted">
                  Un selfie sera demandé
                </p>
              ) : null}
              <p className="mt-4 text-center text-[0.76rem] uppercase tracking-[0.16em] text-ink-muted">
                Variante numérique · non commercialisée
              </p>
            </aside>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center gap-4 rounded-[2rem] border border-gold-400/30 bg-white/45 px-6 py-8 text-center">
          <GoldRule />
          <h2 className="max-w-xl font-display text-2xl leading-snug text-wine-900 md:text-3xl">
            Une teinte vous plaît ? Essayez-la sur votre visage.
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            <Button onClick={() => tryShade(shade)} size="lg">
              Essayer {shade.name}
            </Button>
            <Button href="/experience" variant="outline" size="lg">
              Changer de photo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
