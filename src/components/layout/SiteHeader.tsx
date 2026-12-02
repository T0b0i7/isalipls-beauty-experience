"use client";

import { BrandSeal } from "@/components/branding/BrandSeal";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/experience", label: "Le rituel" },
  { href: "/catalog", label: "Les gloss" },
  { href: "/try-on", label: "Essayage" },
  { href: "/app", label: "L'app" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="safe-top sticky top-0 z-40">
      <div className="border-b border-gold-400/30 bg-cream/95 backdrop-blur-xl">
        <div className="shell flex h-[4.75rem] items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-3.5"
            aria-label="ISALIPLS Beauty Experience â€” accueil"
          >
            <BrandSeal
              variant="isalipls"
              className="h-12 w-12 shrink-0"
              sizes="48px"
            />
            <span className="leading-none">
              <span className="block font-display text-[1.32rem] uppercase tracking-[0.16em] text-wine-900">
                Isalipls
              </span>
              <span className="mt-1.5 block text-[0.78rem] uppercase tracking-[0.22em] text-ink-muted">
                Beauty Experience
              </span>
            </span>
          </Link>

          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={`relative rounded-full px-4 py-2.5 text-[0.78rem] uppercase tracking-[0.16em] transition-colors ${
                      isActive(link.href)
                        ? "text-wine-900"
                        : "text-ink-soft hover:text-wine-800"
                    }`}
                  >
                    {link.label}
                    {isActive(link.href) ? (
                      <span
                        aria-hidden
                        className="absolute inset-x-4 -bottom-0.5 h-[1.5px] bg-gradient-to-r from-transparent via-gold-500 to-transparent"
                      />
                    ) : null}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden sm:block">
              <Button href="/experience" size="sm">
                Commencer
              </Button>
            </span>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              className="grid h-11 w-11 place-items-center rounded-full border border-wine-600/35 text-wine-800 lg:hidden"
            >
              <span className="relative block h-3 w-4">
                <span
                  className={`absolute left-0 h-px w-4 bg-current transition-all ${
                    open ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 top-1.5 h-px w-4 bg-current transition-opacity ${
                    open ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 h-px w-4 bg-current transition-all ${
                    open ? "top-1.5 -rotate-45" : "top-3"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="border-b border-gold-400/25 bg-cream/95 px-5 pb-6 pt-4 backdrop-blur-xl lg:hidden"
      >
        <ul className="flex flex-col gap-1">
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`flex items-center justify-between rounded-2xl px-4 py-3 text-[0.88rem] uppercase tracking-[0.24em] ${
                  isActive(link.href)
                    ? "bg-white/70 text-wine-900"
                    : "text-ink-soft"
                }`}
              >
                {link.label}
                <span aria-hidden className="text-gold-500">
                  âœ¦
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Button href="/experience" fullWidth className="mt-3" size="md">
          Commencer l&apos;expÃ©rience
        </Button>
      </div>
    </header>
  );
}

