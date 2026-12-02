"use client";

import { ProductTryCard } from "@/components/catalog/ProductTryCard";
import { useExperience } from "@/components/providers/ExperienceProvider";
import { ShadeSwatch } from "@/components/ui/ShadeSwatch";
import { PRODUCTS } from "@/data/products";
import { SHADES } from "@/data/shades";
import {
  FINISH_LABELS,
  SHADE_FAMILIES,
  type Shade,
  type ShadeFamily,
} from "@/types/shade";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

type Filter = "all" | ShadeFamily;

export function AppCatalog() {
  const router = useRouter();
  const { photo, shade, setShadeId, setIntensity } = useExperience();
  const [filter, setFilter] = useState<Filter>("all");

  const shades = useMemo(
    () => (filter === "all" ? SHADES : SHADES.filter((item) => item.family === filter)),
    [filter],
  );

  const tryShade = (next: Shade) => {
    setShadeId(next.id);
    setIntensity(next.intensity);
    router.push(
      photo
        ? "/app/try-on"
        : "/app/selfie?mode=camera&next=/app/try-on",
    );
  };

  const family = SHADE_FAMILIES.find((item) => item.id === shade.family);

  return (
    <div className="px-4 pb-8 pt-5">
      <header>
        <p className="text-[0.72rem] uppercase tracking-[0.16em] text-gold-ink">
          La collection
        </p>
        <h1 className="mt-1 font-display text-[2.35rem] leading-none text-wine-900">
          Les gloss ISALIPLS
        </h1>
        <p className="mt-2.5 text-[0.9rem] leading-relaxed text-ink-soft">
          Quatre gloss photographiés dans la collection officielle, et douze
          teintes numériques à essayer sur votre visage.
        </p>
      </header>

      <div className="mt-4 grid grid-cols-2 gap-3">
        {PRODUCTS.map((product, index) => (
          <ProductTryCard
            key={product.id}
            product={product}
            shades={SHADES.filter((item) => product.swatchIds.includes(item.id))}
            priority={index < 2}
            onTry={tryShade}
          />
        ))}
      </div>

      <p className="mt-3 rounded-2xl border border-gold-400/30 bg-white/55 px-3 py-2.5 text-[0.76rem] leading-relaxed text-ink-soft">
        Noms et teintes de démonstration. Les visuels sont des recadrages de la
        photographie officielle, sans retouche du produit.
      </p>

      <section className="mt-6">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-[0.72rem] uppercase tracking-[0.16em] text-gold-ink">
              La palette
            </p>
            <h2 className="mt-1 font-display text-[1.9rem] leading-none text-wine-900">
              Les douze teintes
            </h2>
          </div>
          <span className="rounded-full border border-wine-600/20 bg-white/60 px-3 py-1.5 text-[0.72rem] uppercase tracking-[0.08em] text-ink-soft">
            {shades.length} teintes
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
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
                aria-pressed={active}
                onClick={() => setFilter(item.id)}
                className={`min-h-9 shrink-0 rounded-full border px-3 text-[0.72rem] uppercase tracking-[0.08em] ${
                  active
                    ? "border-wine-600 bg-wine-600 text-powder-50"
                    : "border-wine-600/25 bg-white/55 text-ink-soft"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="mt-4 grid grid-cols-4 gap-2">
          {shades.map((item) => (
            <div
              key={item.id}
              className={`flex flex-col items-center gap-1.5 rounded-xl border p-2 ${
                shade.id === item.id
                  ? "border-gold-500/70 bg-white/80"
                  : "border-transparent bg-white/25"
              }`}
            >
              <ShadeSwatch
                shade={item}
                selected={shade.id === item.id}
                onSelect={() => setShadeId(item.id)}
                size="lg"
              />
              <span className="text-center text-[0.72rem] uppercase leading-tight tracking-[0.04em] text-ink-soft">
                {item.name}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-[1.5rem] border border-gold-400/30 bg-white/70 p-4">
          <div className="flex items-center gap-3">
            <span
              className="h-12 w-12 shrink-0 rounded-full ring-1 ring-white/70"
              style={{
                background: `radial-gradient(circle at 32% 26%, ${shade.hex}f5, ${shade.hex} 55%, rgba(54,12,27,0.45))`,
                boxShadow: `0 12px 24px -14px ${shade.hex}`,
              }}
            />
            <div className="min-w-0">
              <p className="text-[0.72rem] uppercase tracking-[0.12em] text-ink-muted">
                Teinte sélectionnée
              </p>
              <h3 className="truncate font-display text-[1.6rem] leading-none text-wine-900">
                {shade.name}
              </h3>
              <p className="mt-1 text-[0.72rem] uppercase tracking-[0.06em] text-ink-soft">
                {family?.label} · {FINISH_LABELS[shade.finish]}
              </p>
            </div>
          </div>
          <p className="mt-2.5 text-[0.84rem] leading-relaxed text-ink-soft">
            {shade.description}
          </p>
          <button
            type="button"
            onClick={() => tryShade(shade)}
            className="mt-3 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-wine-600 px-4 text-[0.8rem] uppercase tracking-[0.12em] text-powder-50"
          >
            {photo ? "Essayer cette teinte" : "Prendre un selfie et essayer"}
            <span aria-hidden>→</span>
          </button>
          <p className="mt-2 text-center text-[0.72rem] uppercase tracking-[0.08em] text-ink-muted">
            Variante numérique de démonstration
          </p>
        </div>
      </section>
    </div>
  );
}
