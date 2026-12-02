import { BrandSeal } from "@/components/branding/BrandSeal";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export function BrandUniverse() {
  return (
    <section
      id="univers"
      className="relative scroll-mt-24 overflow-hidden bg-nacre py-16 md:py-24"
    >
      <div
        aria-hidden
        className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-poudre/35 blur-3xl"
      />
      <div className="shell relative grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="relative">
          <span
            aria-hidden
            className="pointer-events-none absolute -left-4 -top-14 select-none font-display text-[10rem] leading-none text-bordeaux/[0.055] sm:text-[13rem]"
          >
            ISA
          </span>
          <div className="relative grid grid-cols-2 gap-4 sm:gap-6">
            <div className="flex flex-col items-center justify-center rounded-[2rem] border border-or/30 bg-[radial-gradient(80%_80%_at_50%_30%,#fff9fa,#f8dde1)] px-5 py-10 shadow-[0_30px_60px_-45px_rgba(112,36,63,0.55)]">
              <BrandSeal
                variant="isa"
                className="h-28 w-28 sm:h-36 sm:w-36"
                sizes="(max-width: 640px) 112px, 144px"
              />
              <p className="mt-5 font-display text-[1.55rem] leading-none text-bordeaux">
                ISA
              </p>
              <p className="mt-1.5 text-[0.72rem] uppercase tracking-[0.16em] text-ink-muted">
                La maison
              </p>
            </div>
            <div className="mt-10 flex flex-col items-center justify-center rounded-[2rem] border border-or/30 bg-nacre px-5 py-10 shadow-[0_30px_60px_-45px_rgba(112,36,63,0.55)] sm:mt-14">
              <BrandSeal
                variant="isalipls"
                className="h-28 w-28 sm:h-36 sm:w-36"
                sizes="(max-width: 640px) 112px, 144px"
              />
              <p className="mt-5 font-display text-[1.55rem] leading-none text-bordeaux">
                ISALIPLS
              </p>
              <p className="mt-1.5 text-[0.72rem] uppercase tracking-[0.16em] text-ink-muted">
                La signature beauté
              </p>
            </div>
          </div>
          <p className="relative mt-6 text-center font-display text-[2rem] italic leading-none text-cerise sm:text-[2.6rem]">
            I shine always.
          </p>
        </div>

        <div>
          <h2 className="font-display text-[2.9rem] leading-[0.94] text-noir-doux md:text-[4.2rem]">
            Une maison,
            <span className="block italic text-bordeaux">deux signatures.</span>
          </h2>
          <p className="mt-5 max-w-xl text-[1rem] leading-relaxed text-ink-soft">
            ISALIPLS est la signature beauté de la maison ISA. Des gloss pensés
            comme des objets de lumière, à regarder, à porter et à essayer sur
            votre propre visage.
          </p>

          <div className="mt-8 grid gap-6 border-t border-bordeaux/15 pt-6 sm:grid-cols-2">
            <div>
              <p className="font-display text-[1.35rem] leading-none text-bordeaux">
                La maison ISA
              </p>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-soft">
                Une signature bordeaux, un sceau, une devise : I shine always.
              </p>
            </div>
            <div>
              <p className="font-display text-[1.35rem] leading-none text-bordeaux">
                La beauté ISALIPLS
              </p>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-soft">
                Quatre gloss, douze teintes numériques et une expérience
                d&apos;essayage locale.
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Button href="/experience" variant="outline">
              Découvrir la maison
            </Button>
            <Link
              href="/catalog"
              className="text-[0.74rem] uppercase tracking-[0.12em] text-cerise underline decoration-or/70 underline-offset-8"
            >
              Voir les gloss
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
