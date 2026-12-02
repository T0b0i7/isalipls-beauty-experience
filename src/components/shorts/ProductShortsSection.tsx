import { ProductShorts } from "@/components/shorts/ProductShorts";

export function ProductShortsSection() {
  return (
    <section
      id="shorts"
      className="relative overflow-hidden border-y border-gold-400/25 bg-wine-900 py-14 text-powder-50 md:py-16"
    >
      <div
        aria-hidden
        className="absolute -right-20 top-0 h-64 w-64 rounded-full bg-wine-600/35 blur-3xl"
      />
      <div className="shell relative">
        <div data-reveal="fade" className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[0.74rem] uppercase tracking-[0.16em] text-gold-300">
              Shorts produits
            </p>
            <h2 className="mt-2 font-display text-[2.2rem] leading-none md:text-4xl">
              Les gloss en mouvement.
            </h2>
            <p className="mt-2 max-w-md text-[0.9rem] leading-relaxed text-powder-100/80">
              Quatre films courts fournis par la maison : la collection de fête,
              le geste, la texture et le détail des tubes.
            </p>
          </div>
          <span className="shrink-0 rounded-full border border-powder-100/20 px-3 py-1.5 text-[0.72rem] uppercase tracking-[0.1em] text-powder-100/70">
            4 films · lecture au toucher
          </span>
        </div>

        <div data-reveal="up" className="mt-6">
          <ProductShorts />
        </div>
      </div>
    </section>
  );
}
