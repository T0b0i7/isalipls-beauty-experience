import { BrandSeal } from "@/components/branding/BrandSeal";
import { SHADES } from "@/data/shades";
import type { Product } from "@/types/product";
import Image from "next/image";
import Link from "next/link";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const shades = SHADES.filter((shade) => product.swatchIds.includes(shade.id));
  return (
    <article
      id={product.id}
      data-reveal="up"
      className="group relative flex scroll-mt-24 flex-col overflow-hidden rounded-[1.75rem] border border-gold-400/30 bg-white/55 shadow-card backdrop-blur-sm transition-colors duration-500 hover:border-gold-400/60"
    >
      <Link
        href={`/catalog?teinte=${product.shadeId}#${product.id}`}
        className="relative block aspect-4/5 overflow-hidden bg-[#f7d6db]"
        aria-label={`${product.name} — ${product.tagline}`}
      >
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          priority={priority}
          sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 260px"
          className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <span className="absolute left-3 top-3 rounded-full border border-white/60 bg-cream/85 px-3 py-1 text-[0.74rem] uppercase tracking-[0.14em] text-ink-soft backdrop-blur">
          Gloss
        </span>
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine-900/10 via-transparent to-transparent"
        />
      </Link>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="text-[0.72rem] uppercase tracking-[0.2em] text-gold-ink">
          Isalipls
        </p>
        <h3 className="mt-1.5 font-display text-[1.1rem] leading-tight sm:text-xl text-wine-800">
          {product.name}
        </h3>
        <p className="mt-0.5 text-[0.86rem] uppercase tracking-[0.2em] text-ink-soft">
          Teinte {product.tagline}
        </p>

        <div className="mt-3 flex items-center gap-1.5">
          {shades.slice(0, 5).map((shade) => (
            <span
              key={shade.id}
              title={shade.name}
              className="h-3.5 w-3.5 rounded-full ring-1 ring-wine-900/10"
              style={{
                background: `radial-gradient(circle at 34% 28%, ${shade.hex}f2, ${shade.hex})`,
              }}
            />
          ))}
          <span className="ml-1 text-[0.78rem] text-ink-muted">
            {product.swatchIds.length} teintes
          </span>
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 pt-5">
          <Link
            href={`/catalog?teinte=${product.shadeId}#${product.id}`}
            className="text-[0.78rem] uppercase tracking-[0.24em] text-wine-700 underline decoration-gold-400/60 decoration-1 underline-offset-4 transition-colors hover:text-wine-900"
          >
            Découvrir
          </Link>
          <BrandSeal
            variant="isalipls"
            className="h-7 w-7 opacity-70"
            sizes="28px"
          />
        </div>
      </div>
    </article>
  );
}
