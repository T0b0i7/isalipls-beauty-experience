import { InstallApp } from "@/components/pwa/InstallApp";
import { Button } from "@/components/ui/Button";
import { BrandSeal } from "@/components/branding/BrandSeal";

export function FinalCta() {
  return (
    <section id="commander" className="relative scroll-mt-24 overflow-hidden bg-bordeaux py-16 text-nacre md:py-24">
      <div
        aria-hidden
        className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-cerise/30 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-or/10 blur-3xl"
      />
      <div className="shell relative">
        <div className="mx-auto max-w-3xl text-center">
          <BrandSeal
            variant="isalipls"
            className="mx-auto h-16 w-16"
            sizes="64px"
          />
          <h2 className="mt-6 font-display text-[3rem] leading-[0.92] md:text-[4.8rem]">
            Trouve ton gloss
            <span className="block italic text-poudre">signature.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[0.98rem] leading-relaxed text-nacre/75">
            Une couleur, une lumière, un rendu qui te ressemble. Essaie les
            douze teintes sur ta photo, puis retrouve l&apos;application
            ISALIPLS sur ton écran d&apos;accueil.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/try-on" size="lg" variant="gold">
              Essayer virtuellement
            </Button>
            <div className="w-full sm:w-[18rem]">
              <InstallApp
                label="INSTALLER ISALIPLS"
                size="lg"
                variant="gold"
              />
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[0.72rem] uppercase tracking-[0.1em] text-nacre/70">
            <span>Sans compte</span>
            <span className="h-1 w-1 rounded-full bg-or" />
            <span>Photos locales</span>
            <span className="h-1 w-1 rounded-full bg-or" />
            <span>Essai 100 % virtuel</span>
          </div>
        </div>
      </div>
    </section>
  );
}
