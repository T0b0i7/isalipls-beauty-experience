"use client";

import { useExperience } from "@/components/providers/ExperienceProvider";
import { Reveal } from "@/components/motion/Reveal";
import { PRODUCTS } from "@/data/products";
import { SHADES } from "@/data/shades";
import type { Product } from "@/types/product";
import type { Shade } from "@/types/shade";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const EDITORIAL: Record<string, string> = {
  "gloss-elegance": "Le prune profond, adouci par un capuchon rose champagne.",
  "gloss-glamour": "Un fuchsia intense, signature de la collection.",
  "gloss-passion": "Un rouge orangé lumineux, capuchon dégradé.",
  "gloss-divine": "Un rouge intense, porté par un capuchon bleu rosé.",
};

function EditorialCard({
  product,
  index,
}: {
  product: Product;
  index: number;
}) {
  const router = useRouter();
  const { setShadeId, setIntensity } = useExperience();
  const shades = SHADES.filter((shade) => product.swatchIds.includes(shade.id));
  const initial =
    shades.find((shade) => shade.id === product.shadeId) ?? shades[0];
  const [selected, setSelected] = useState<Shade>(initial);

  const tryOn = () => {
    setShadeId(selected.id);
    setIntensity(selected.intensity);
    router.push("/try-on");
  };

  return (
    <article
      id={product.id}
      className={`group flex scroll-mt-28 flex-col ${
        index % 2 === 1 ? "lg:mt-12" : ""
      }`}
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-[1.9rem] border border-or/25 bg-[radial-gradient(90%_80%_at_50%_30%,#fff9fa_0%,#f8dde1_55%,#f4c8d1_100%)]">
        <Image
          src={`/products/cutouts/gloss-${index + 1}-full.png`}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 280px"
          className="object-contain p-6 drop-shadow-[0_30px_35px_rgba(112,36,63,0.22)] transition-transform duration-[900ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-2 group-hover:scale-[1.035]"
        />
        <span className="absolute right-4 top-4 rounded-full border border-bordeaux/15 bg-nacre/70 px-2.5 py-1 text-[0.72rem] uppercase tracking-[0.1em] text-bordeaux backdrop-blur">
          Gloss
        </span>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-5 bottom-4 h-px bg-gradient-to-r from-transparent via-or/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
      </div>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-display text-[1.75rem] leading-none text-noir-doux">
            {product.name}
          </h3>
          <p className="mt-1.5 text-[0.72rem] uppercase tracking-[0.12em] text-cerise">
            {selected.name}
          </p>
        </div>
        <span className="shrink-0 text-[0.72rem] uppercase tracking-[0.08em] text-ink-muted">
          {selected.finish}
        </span>
      </div>

      <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-soft">
        {EDITORIAL[product.id] ?? product.tagline}
      </p>

      <div className="mt-3 flex items-center gap-1.5">
        {shades.map((shade) => (
          <button
            key={shade.id}
            type="button"
            onClick={() => setSelected(shade)}
            aria-label={`${shade.name} — ${product.name}`}
            aria-pressed={selected.id === shade.id}
            title={shade.name}
            className={`h-5 w-5 rounded-full transition-transform hover:scale-110 ${
              selected.id === shade.id
                ? "ring-2 ring-cerise ring-offset-2 ring-offset-nacre"
                : "ring-1 ring-noir-doux/10"
            }`}
            style={{
              background: `radial-gradient(circle at 32% 26%, ${shade.hex}f2, ${shade.hex})`,
            }}
          />
        ))}
      </div>

      <div className="mt-4 flex items-center gap-4">
        <button
          type="button"
          onClick={tryOn}
          className="text-[0.72rem] uppercase tracking-[0.12em] text-cerise underline decoration-or/70 underline-offset-4 transition-colors hover:text-bordeaux"
        >
          Essayer
        </button>
        <Link
          href={`/catalog?teinte=${selected.id}#${product.id}`}
          className="text-[0.72rem] uppercase tracking-[0.12em] text-ink-muted transition-colors hover:text-bordeaux"
        >
          Découvrir →
        </Link>
      </div>
    </article>
  );
}

export function PremiumCollection() {
  return (
    <section
      id="collection"
      className="relative scroll-mt-24 overflow-hidden border-t border-bordeaux/10 bg-nacre py-16 md:py-24"
    >
      <div
        aria-hidden
        className="absolute -right-24 top-20 h-72 w-72 rounded-full bg-poudre/30 blur-3xl"
      />
      <div className="shell relative">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-[2.8rem] leading-[0.95] text-noir-doux md:text-[4rem]">
              Quatre gloss,
              <span className="block italic text-bordeaux">
                une obsession de lumière.
              </span>
            </h2>
            <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-ink-soft">
              Les quatre flacons officiels ISALIPLS, photographiés et détourés
              pour révéler leur matière. Chaque gloss ouvre sur douze teintes
              numériques à essayer.
            </p>
          </div>
          <Link
            href="/catalog"
            className="shrink-0 text-[0.74rem] uppercase tracking-[0.14em] text-bordeaux underline decoration-or/70 underline-offset-8"
          >
            Toute la collection →
          </Link>
        </div>

        <Reveal className="mt-12" delay={80}>
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {PRODUCTS.map((product, index) => (
              <EditorialCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </Reveal>

        <p className="mt-10 text-[0.7rem] uppercase tracking-[0.1em] text-ink-muted">
          Noms de démonstration · aucun prix renseigné · collection physique de
          quatre gloss
        </p>
      </div>
    </section>
  );
}
