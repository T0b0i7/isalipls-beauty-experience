import { Reveal } from "@/components/motion/Reveal";
import { SHADES } from "@/data/shades";
import { FINISH_LABELS, SHADE_FAMILIES } from "@/types/shade";
import Link from "next/link";

export function PaletteSection() {
  return (
    <section
      id="palette"
      className="relative scroll-mt-24 overflow-hidden bg-[linear-gradient(180deg,#f8dde1_0%,#f4c8d1_45%,#fff9fa_100%)] py-16 md:py-24"
    >
      <div className="shell grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-x-12 lg:gap-y-0">
        <div className="lg:col-start-1 lg:row-start-1">
          <h2 className="font-display text-[2.9rem] leading-[0.94] text-noir-doux md:text-[4.2rem]">
            Du rose au rouge,
            <span className="block italic text-bordeaux">
              douze nuances à l&apos;essai.
            </span>
          </h2>
          <p className="mt-5 max-w-md text-[0.96rem] leading-relaxed text-ink-soft">
            Quatre familles, une intensité réglable et trois finitions. Les
            teintes se changent instantanément sur votre photo, sans reprendre
            de selfie.
          </p>
        </div>

        <Reveal
          variant="scale"
          delay={80}
          className="lg:col-start-2 lg:row-span-2 lg:row-start-1"
        >
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4">
            {SHADES.map((shade) => (
              <Link
                key={shade.id}
                href={`/catalog?teinte=${shade.id}#palette`}
                className="group flex flex-col items-start"
              >
                <span
                  className="relative block h-20 w-20 rounded-full ring-1 ring-white/70 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-1 group-hover:scale-[1.04] sm:h-24 sm:w-24"
                  style={{
                    background: `radial-gradient(circle at 32% 26%, ${shade.hex}f5, ${shade.hex} 58%, rgba(54,12,27,0.35))`,
                    boxShadow: `0 22px 40px -28px ${shade.hex}`,
                  }}
                >
                  <span className="absolute inset-3 rounded-full border border-white/25" />
                </span>
                <span className="mt-3 font-display text-[1.15rem] leading-none text-noir-doux">
                  {shade.name}
                </span>
                <span className="mt-1 text-[0.72rem] uppercase tracking-[0.1em] text-ink-muted">
                  {FINISH_LABELS[shade.finish]} ·{" "}
                  {Math.round(shade.intensity * 100)} %
                </span>
              </Link>
            ))}
          </div>
        </Reveal>

        <div className="lg:col-start-1 lg:row-start-2 lg:pt-8">
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {SHADE_FAMILIES.map((family) => (
              <span
                key={family.id}
                className="text-[0.72rem] uppercase tracking-[0.14em] text-bordeaux/75"
              >
                {family.label}
              </span>
            ))}
          </div>

          <Link
            href="/catalog#palette"
            className="mt-6 inline-flex min-h-11 items-center rounded-full border border-bordeaux/35 px-5 text-[0.72rem] uppercase tracking-[0.12em] text-bordeaux transition-colors hover:bg-bordeaux hover:text-nacre"
          >
            Explorer les teintes
          </Link>

          <p className="mt-6 max-w-xs text-[0.72rem] leading-relaxed text-bordeaux/75">
            Les douze teintes sont des variantes numériques de démonstration.
            La collection physique compte quatre gloss.
          </p>
        </div>
      </div>
    </section>
  );
}
