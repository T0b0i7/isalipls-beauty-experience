"use client";

import type { Product } from "@/types/product";
import type { Shade } from "@/types/shade";
import Image from "next/image";
import { useState } from "react";

interface ProductTryCardProps {
  product: Product;
  shades: Shade[];
  priority?: boolean;
  onTry: (shade: Shade) => void;
}

export function ProductTryCard({
  product,
  shades,
  priority = false,
  onTry,
}: ProductTryCardProps) {
  const initial =
    shades.find((shade) => shade.id === product.shadeId) ?? shades[0];
  const [selected, setSelected] = useState<Shade>(initial);

  return (
    <article
      id={product.id}
      className="group flex scroll-mt-24 flex-col overflow-hidden rounded-[1.75rem] border border-gold-400/30 bg-white/60 shadow-card"
    >
      <div className="relative aspect-4/5 overflow-hidden bg-[#f7d6db]">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          priority={priority}
          sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 260px"
          className="object-contain transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 rounded-full border border-white/60 bg-cream/85 px-3 py-1 text-[0.74rem] uppercase tracking-[0.14em] text-ink-soft backdrop-blur">
          Collection
        </span>
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-wine-900/15 to-transparent"
        />
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="text-[0.72rem] uppercase tracking-[0.2em] text-gold-ink">
          Isalipls
        </p>
        <h3 className="mt-1.5 font-display text-[1.1rem] leading-tight sm:text-xl text-wine-800">
          {product.name}
        </h3>
        <p className="mt-0.5 text-[0.8rem] uppercase tracking-[0.12em] text-ink-soft">
          {product.tagline}
        </p>

        <fieldset className="mt-4">
          <legend className="sr-only">
            Teinte de démonstration pour {product.name}
          </legend>
          <div className="flex flex-wrap items-center gap-1.5">
            {shades.map((shade) => (
              <button
                key={shade.id}
                type="button"
                onClick={() => setSelected(shade)}
                aria-pressed={selected.id === shade.id}
                aria-label={`${shade.name} — ${product.name}`}
                title={shade.name}
                className={`h-5 w-5 rounded-full transition-transform hover:scale-110 ${
                  selected.id === shade.id
                    ? "ring-2 ring-wine-600 ring-offset-2 ring-offset-white"
                    : "ring-1 ring-wine-900/10"
                }`}
                style={{
                  background: `radial-gradient(circle at 34% 28%, ${shade.hex}f2, ${shade.hex})`,
                }}
              />
            ))}
          </div>
        </fieldset>

        <p className="mt-2 hidden text-[0.8rem] uppercase tracking-[0.16em] text-ink-muted sm:block">
          Teinte : <span className="text-ink-soft">{selected.name}</span>
        </p>

        <button
          type="button"
          onClick={() => onTry(selected)}
          className="mt-3 inline-flex min-h-10 sm:mt-4 sm:min-h-11 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-wine-600/25 bg-cream/70 px-3 text-[0.78rem] uppercase tracking-[0.16em] text-wine-700 transition-colors hover:border-wine-600/50 hover:bg-wine-600 hover:text-powder-50"
        >
          Essayer
          <span aria-hidden>→</span>
          <span className="sr-only"> {selected.name} sur mon visage</span>
        </button>
      </div>
    </article>
  );
}
