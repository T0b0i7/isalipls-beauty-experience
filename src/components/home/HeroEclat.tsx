import { BrandSeal } from "@/components/branding/BrandSeal";
import { Button } from "@/components/ui/Button";
import { Star } from "@/components/ui/Ornament";
import Image from "next/image";
import Link from "next/link";

const PROMISES = [
  "4 gloss signature",
  "12 teintes virtuelles",
  "100 % local",
];

export function HeroEclat() {
  return (
    <section className="relative isolate overflow-hidden bg-nacre">
      <div className="relative h-[42svh] min-h-[19rem] md:absolute md:inset-0 md:h-full">
        <Image
          src="/branding/hero-eclat.jpg"
          alt="Campagne ISALIPLS : une femme au maquillage glamour et aux lèvres gloss roses, entourée de pétales et de satin rose."
          fill
          priority
          quality={92}
          sizes="100vw"
          className="hero-media object-cover object-[70%_30%] md:object-[64%_center]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(112,36,63,0.08)_0%,transparent_32%,rgba(255,249,250,0.2)_62%,#fff9fa_100%)] md:hidden"
        />
        <div
          aria-hidden
          className="absolute inset-0 hidden bg-[linear-gradient(90deg,#fff9fa_0%,rgba(255,249,250,0.97)_23%,rgba(255,249,250,0.92)_35%,rgba(255,249,250,0.55)_49%,rgba(255,249,250,0.08)_63%,transparent_74%)] md:block"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 hidden h-44 bg-gradient-to-t from-bordeaux/30 to-transparent md:block"
        />
      </div>

      <div className="relative z-10 -mt-14 md:mt-0 md:min-h-[92svh] md:flex md:items-center">
        <div className="shell w-full py-0 md:py-20">
          <div className="hero-copy max-w-[37rem] rounded-t-[2rem] bg-nacre px-5 pb-9 pt-7 shadow-[0_-25px_60px_-35px_rgba(112,36,63,0.45)] md:max-w-[36rem] md:rounded-none md:bg-transparent md:p-0 md:shadow-none">
            <div className="flex items-center gap-4">
              <BrandSeal
                variant="isa"
                className="h-14 w-14 shrink-0"
                sizes="56px"
                priority
              />
              <div>
                <p className="font-display text-[1.45rem] italic leading-none text-bordeaux">
                  I shine always.
                </p>
                <p className="mt-1.5 text-[0.72rem] uppercase tracking-[0.22em] text-ink-muted">
                  Maison ISA · Paris
                </p>
              </div>
            </div>

            <h1 className="mt-6 font-display text-[3.6rem] leading-[0.88] tracking-[-0.02em] text-noir-doux sm:text-[4.4rem] lg:text-[5.6rem]">
              L&apos;éclat
              <span className="block italic text-cerise">qui te révèle.</span>
            </h1>

            <div className="hero-rule mt-6 h-px w-24 bg-gradient-to-r from-or via-gold-300 to-transparent" />

            <p className="mt-4 max-w-md text-[0.98rem] leading-relaxed text-ink-soft">
              Des gloss signatures, une lumière rose et douze teintes à essayer
              sur votre propre visage. Le luxe d&apos;une couleur qui vous
              ressemble.
            </p>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <Button href="/catalog" size="lg">
                Découvrir les gloss
                <span aria-hidden>→</span>
              </Button>
              <Button href="/try-on" variant="outline" size="lg">
                Essayer virtuellement
              </Button>
            </div>

            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[0.74rem] uppercase tracking-[0.12em] text-ink-soft">
              {PROMISES.map((promise) => (
                <li key={promise} className="flex items-center gap-1.5">
                  <Star className="h-2.5 w-2.5 text-gold-ink" />
                  {promise}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute right-5 top-24 z-20 hidden md:block">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-nacre/80 px-4 py-2 text-[0.7rem] uppercase tracking-[0.18em] text-bordeaux shadow-[0_12px_30px_-18px_rgba(41,33,39,0.5)] backdrop-blur-md">
          <Star className="h-2.5 w-2.5 text-or" />
          Éclat rose glamour
        </span>
      </div>

      <div className="absolute bottom-6 right-6 z-20 hidden items-center gap-3 rounded-2xl border border-white/45 bg-nacre/80 p-2.5 pr-4 shadow-[0_24px_50px_-30px_rgba(41,33,39,0.65)] backdrop-blur-md lg:flex">
        <BrandSeal
          variant="isalipls"
          className="h-10 w-10 shrink-0"
          sizes="40px"
        />
        <div>
          <p className="text-[0.72rem] uppercase tracking-[0.14em] text-ink-muted">
            La collection
          </p>
          <p className="font-display text-[1.05rem] leading-none text-bordeaux">
            Quatre gloss signature
          </p>
        </div>
        <Link
          href="/catalog"
          className="ml-2 text-[0.72rem] uppercase tracking-[0.1em] text-cerise underline decoration-or/70 underline-offset-4"
        >
          Voir
        </Link>
      </div>
    </section>
  );
}
