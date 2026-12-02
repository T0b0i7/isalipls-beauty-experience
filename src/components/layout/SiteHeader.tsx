"use client";

import { BrandSeal } from "@/components/branding/BrandSeal";
import { Button } from "@/components/ui/Button";
import { Star } from "@/components/ui/Ornament";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/catalog", label: "Nos gloss" },
  { href: "/#palette", label: "Nos teintes" },
  { href: "/try-on", label: "Essayage virtuel" },
  { href: "/#univers", label: "Notre univers" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href.includes("#")) return false;
    const path = href.split("#")[0];
    if (path === "/") return pathname === "/";
    return pathname === path || pathname.startsWith(`${path}/`);
  };

  return (
    <header className="safe-top sticky top-0 z-40">
      <div
        className={`border-b backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-500 ${
          scrolled
            ? "border-gold-400/35 bg-nacre/95 shadow-[0_18px_40px_-35px_rgba(41,33,39,0.55)]"
            : "border-gold-400/20 bg-nacre/80"
        }`}
      >
        <div
          className={`shell flex items-center justify-between gap-4 transition-[height] duration-500 ${
            scrolled ? "h-[4.2rem]" : "h-[4.75rem]"
          }`}
        >
          <Link
            href="/"
            className="flex items-center gap-3.5"
            aria-label="ISALIPLS Beauty Experience — accueil"
          >
            <BrandSeal
              variant="isalipls"
              className={`shrink-0 transition-all duration-500 ${
                scrolled ? "h-10 w-10" : "h-12 w-12"
              }`}
              sizes="48px"
            />
            <span className="leading-none">
              <span className="block font-display text-[1.32rem] uppercase tracking-[0.16em] text-noir-doux">
                Isalipls
              </span>
              <span className="mt-1.5 block whitespace-nowrap text-[0.78rem] uppercase tracking-[0.22em] text-ink-muted">
                Beauty Experience
              </span>
            </span>
          </Link>

          <nav
            aria-label="Navigation principale"
            className="hidden shrink-0 xl:block"
          >
            <ul className="flex items-center gap-0.5">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={`relative whitespace-nowrap rounded-full px-3 py-2.5 text-[0.72rem] uppercase tracking-[0.1em] transition-colors ${
                      isActive(link.href)
                        ? "text-noir-doux"
                        : "text-ink-soft hover:text-bordeaux"
                    }`}
                  >
                    {link.label}
                    {isActive(link.href) ? (
                      <span
                        aria-hidden
                        className="absolute inset-x-3 -bottom-0.5 h-[1.5px] bg-gradient-to-r from-transparent via-or to-transparent"
                      />
                    ) : null}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden xl:block">
              <Button href="/app" variant="outline" size="sm">
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                >
                  <rect x="6" y="2.5" width="12" height="19" rx="3" />
                  <path d="M10 18.5h4" />
                </svg>
                L&apos;application
              </Button>
            </span>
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
              className="grid h-11 w-11 place-items-center rounded-full border border-wine-600/35 text-wine-800 xl:hidden"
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
        className="border-b border-gold-400/25 bg-nacre/95 px-5 pb-6 pt-4 backdrop-blur-xl xl:hidden"
      >
        <ul className="flex flex-col gap-1">
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`flex items-center justify-between rounded-2xl px-4 py-3 text-[0.82rem] uppercase tracking-[0.14em] ${
                  isActive(link.href)
                    ? "bg-poudre/45 text-bordeaux"
                    : "text-ink-soft"
                }`}
              >
                {link.label}
                <Star className="h-3 w-3 text-or" />
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-3 grid gap-2">
          <Button href="/experience" fullWidth size="md">
            Commencer l&apos;expérience
          </Button>
          <Button href="/app" variant="outline" fullWidth size="md">
            Ouvrir l&apos;application
          </Button>
        </div>
      </div>
    </header>
  );
}

