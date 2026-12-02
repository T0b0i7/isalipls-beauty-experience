import { BrandSeal } from "@/components/branding/BrandSeal";
import { InstallApp } from "@/components/pwa/InstallApp";
import { GoldRule } from "@/components/ui/Ornament";
import Link from "next/link";

const PARCOURS = [
  { href: "/experience", label: "Commencer l'expérience" },
  { href: "/app", label: "Ouvrir l'application" },
  { href: "/selfie", label: "Prendre un selfie" },
  { href: "/catalog", label: "Découvrir les gloss" },
  { href: "/try-on", label: "Essayer une teinte" },
  { href: "/comparison", label: "Comparer avant / après" },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-gold-400/25 bg-powder-100">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-powder-300/40 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-champagne/50 blur-3xl"
      />

      <div className="shell relative py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.1fr_0.7fr_0.9fr]">
          <div>
            <div className="flex items-center gap-4">
              <BrandSeal
                variant="isa"
                className="h-16 w-16 shrink-0"
                sizes="64px"
              />
              <div>
                <p className="font-display text-2xl italic text-wine-700">
                  I shine always.
                </p>
                <p className="mt-1 text-[0.78rem] uppercase tracking-[0.3em] text-ink-soft">
                  La maison ISA
                </p>
              </div>
            </div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-ink-soft">
              ISALIPLS Beauty Experience est une application d&apos;essayage
              virtuel. Elle présente la collection de gloss et permet de
              projeter les teintes sur votre propre visage, sans compte et sans
              envoi de photo.
            </p>
            <GoldRule className="mt-7" />
          </div>

          <nav aria-label="Parcours de l'expérience">
            <h2 className="text-[0.8rem] uppercase tracking-[0.3em] text-ink-soft">
              L&apos;expérience
            </h2>
            <ul className="mt-5 space-y-3">
              {PARCOURS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ink-soft transition-colors hover:text-wine-700"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[0.8rem] uppercase tracking-[0.3em] text-ink-soft">
              Confidentialité
            </h2>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ink-soft">
              <li className="flex gap-2">
                <span aria-hidden className="text-gold-ink">
                  ✦
                </span>
                Aucune inscription, aucun compte.
              </li>
              <li className="flex gap-2">
                <span aria-hidden className="text-gold-ink">
                  ✦
                </span>
                Les photos restent sur votre appareil.
              </li>
              <li className="flex gap-2">
                <span aria-hidden className="text-gold-ink">
                  ✦
                </span>
                Détection faciale exécutée localement.
              </li>
              <li className="flex gap-2">
                <span aria-hidden className="text-gold-ink">
                  ✦
                </span>
                Aucun outil de mesure d&apos;audience.
              </li>
            </ul>
            <InstallApp className="mt-6" label="INSTALLER ISALIPLS" />
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-gold-400/25 pt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <BrandSeal
              variant="isalipls"
              className="h-10 w-10 shrink-0"
              sizes="40px"
            />
            <p className="text-[0.78rem] uppercase leading-relaxed tracking-[0.26em] text-ink-soft">
              Isalipls Beauty Experience
              <span className="mt-1 block text-ink-muted">
                Essayage virtuel de démonstration
              </span>
            </p>
          </div>
          <p className="max-w-md text-[0.82rem] leading-relaxed text-ink-muted">
            Les douze teintes numériques sont des variantes de démonstration.
            La collection physique compte quatre gloss, fidèlement
            photographiés. Aucune donnée personnelle n&apos;est collectée.
          </p>
        </div>
      </div>
    </footer>
  );
}
