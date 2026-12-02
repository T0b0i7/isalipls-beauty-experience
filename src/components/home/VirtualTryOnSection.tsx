import { Button } from "@/components/ui/Button";
import { Star } from "@/components/ui/Ornament";
import { Reveal } from "@/components/motion/Reveal";
import Image from "next/image";
import Link from "next/link";

const STEPS = [
  {
    number: "01",
    title: "Prends ton selfie",
    text: "Caméra frontale ou galerie. La photo reste sur ton appareil.",
  },
  {
    number: "02",
    title: "Choisis ton gloss",
    text: "Douze teintes, une intensité et une brillance réglables.",
  },
  {
    number: "03",
    title: "Découvre le résultat",
    text: "Avant / après, comparaison et changement de teinte instantané.",
  },
];

export function VirtualTryOnSection() {
  return (
    <section
      id="essayage"
      className="relative scroll-mt-24 overflow-hidden bg-nacre py-16 md:py-24"
    >
      <div
        aria-hidden
        className="absolute -right-24 top-10 h-[32rem] w-[32rem] rounded-full bg-poudre/45 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-champagne-rose/70 blur-3xl"
      />

      <div className="shell relative grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr]">
        <div>
          <h2 className="max-w-2xl font-display text-[2.9rem] leading-[0.94] text-noir-doux md:text-[4.4rem]">
            Et si tu pouvais essayer
            <span className="block italic text-bordeaux">avant de choisir ?</span>
          </h2>
          <p className="mt-5 max-w-xl text-[1rem] leading-relaxed text-ink-soft">
            Découvre le gloss qui révèle ta beauté. Essaie différentes nuances
            directement sur tes lèvres grâce à notre expérience beauté
            virtuelle.
          </p>

          <ol className="mt-9 grid gap-5 border-t border-bordeaux/15 pt-6 sm:grid-cols-3">
            {STEPS.map((step) => (
              <li key={step.number}>
                <span className="font-display text-[1.7rem] italic leading-none text-cerise">
                  {step.number}
                </span>
                <h3 className="mt-2 font-display text-[1.35rem] leading-tight text-noir-doux">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-[0.84rem] leading-relaxed text-ink-soft">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="/try-on" size="lg">
              Essayer virtuellement
              <span aria-hidden>→</span>
            </Button>
            <Link
              href="/app/try-on"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-bordeaux/30 px-6 text-[0.72rem] uppercase tracking-[0.12em] text-bordeaux transition-colors hover:bg-bordeaux hover:text-nacre"
            >
              Ouvrir dans l&apos;application
            </Link>
          </div>

          <p className="mt-6 flex items-start gap-2 text-[0.76rem] leading-relaxed text-ink-muted">
            <svg
              viewBox="0 0 24 24"
              aria-hidden
              className="mt-0.5 h-4 w-4 shrink-0 text-gold-ink"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
            >
              <rect x="4" y="10" width="16" height="11" rx="2.5" />
              <path d="M8 10V7a4 4 0 0 1 8 0v3" />
            </svg>
            Aucune photo n&apos;est envoyée à un serveur. L&apos;analyse et le
            rendu restent dans votre navigateur.
          </p>
        </div>

        <Reveal variant="right" className="relative mx-auto w-full max-w-[25rem]">
          <div
            aria-hidden
            className="absolute left-1/2 top-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-or/30"
          />
          <div
            aria-hidden
            className="absolute left-1/2 top-1/2 h-[31rem] w-[31rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-or/15"
          />

          <div className="relative mx-auto w-[16.5rem] rotate-[-2.5deg] rounded-[2.7rem] border border-or/45 bg-noir-doux p-2 shadow-[0_40px_80px_-40px_rgba(41,33,39,0.7)] sm:w-[18.5rem]">
            <div className="relative aspect-[9/19.5] overflow-hidden rounded-[2rem] bg-bordeaux">
              <Image
                src="/branding/app-essayage.jpg"
                alt="Écran d'essayage de l'application ISALIPLS : visage et gloss Rose Poudré appliqué sur les lèvres."
                fill
                sizes="(max-width: 640px) 264px, 296px"
                className="object-cover object-top"
              />
              <div
                aria-hidden
                className="absolute left-1/2 top-2 h-4 w-20 -translate-x-1/2 rounded-full bg-noir-doux"
              />
            </div>
          </div>

          <div className="absolute -left-2 bottom-16 flex items-center gap-2 rounded-full border border-or/30 bg-nacre/95 px-3 py-2 shadow-[0_20px_40px_-28px_rgba(112,36,63,0.65)] backdrop-blur-sm sm:-left-6">
            <span
              aria-hidden
              className="h-5 w-5 rounded-full bg-[#D38C95] ring-1 ring-white"
            />
            <span className="text-[0.72rem] uppercase tracking-[0.08em] text-bordeaux">
              Rose Poudré
            </span>
          </div>

          <div className="absolute -right-1 top-16 flex items-center gap-2 rounded-full border border-or/30 bg-nacre/95 px-3 py-2 shadow-[0_20px_40px_-28px_rgba(112,36,63,0.65)] backdrop-blur-sm sm:-right-5">
            <Star className="h-3 w-3 text-cerise" />
            <span className="text-[0.72rem] uppercase tracking-[0.08em] text-bordeaux">
              12 teintes
            </span>
          </div>

          <p className="mt-5 text-center text-[0.72rem] uppercase tracking-[0.12em] text-ink-muted">
            Capture réelle de l&apos;application ISALIPLS
          </p>
        </Reveal>
      </div>
    </section>
  );
}
