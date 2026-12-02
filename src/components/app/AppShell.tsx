"use client";

import { BrandSeal } from "@/components/branding/BrandSeal";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";

const TITLES: Record<string, string> = {
  "/app": "Accueil",
  "/app/catalog": "Les gloss",
  "/app/selfie": "Selfie",
  "/app/try-on": "Essayage",
  "/app/comparison": "Avant / Après",
};

const TABS = [
  {
    href: "/app",
    label: "Accueil",
    icon: (
      <>
        <path d="M4 10.5 12 4l8 6.5" />
        <path d="M6 10v9h12v-9" />
      </>
    ),
  },
  {
    href: "/app/catalog",
    label: "Gloss",
    icon: (
      <>
        <path d="M9 3h6v3H9z" />
        <path d="M8 6h8v3H8z" />
        <path d="M7 9h10v11H7z" />
        <path d="M10 14h4" />
      </>
    ),
  },
  {
    href: "/app/try-on",
    label: "Essayage",
    icon: (
      <>
        <path d="M12 3c1.2 4.2 3 6 6 6.8-3 .8-4.8 2.6-6 6.8-1.2-4.2-3-6-6-6.8 3-.8 4.8-2.6 6-6.8Z" />
        <path d="M5 18h14" />
      </>
    ),
  },
  {
    href: "/app/comparison",
    label: "Comparer",
    icon: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <path d="M12 4v16" />
        <path d="m7 12 2-2 2 2" />
        <path d="m17 12-2 2-2-2" />
      </>
    ),
  },
];

function isActive(pathname: string | null, href: string) {
  if (!pathname) return false;
  const path = pathname.replace(/\/+$/, "") || "/";
  if (href === "/app") return path === "/app";
  return path === href || path.startsWith(`${href}/`);
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const path = (pathname ?? "/").replace(/\/+$/, "") || "/";
  const title = TITLES[path] || "ISALIPLS";
  const isHome = path === "/app";
  const isImmersive = path === "/app/selfie" || path === "/app/try-on";

  return (
    <div className="min-h-[100svh] bg-cream text-ink">
      <header className="safe-top sticky top-0 z-40 border-b border-gold-400/25 bg-cream/95 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-3xl items-center justify-between gap-3 px-4">
          {isHome ? (
            <Link
              href="/app"
              className="flex min-w-0 items-center gap-3"
              aria-label="ISALIPLS — accueil de l'application"
            >
              <BrandSeal
                variant="isalipls"
                className="h-10 w-10 shrink-0"
                sizes="40px"
              />
              <span className="leading-none">
                <span className="block font-display text-[1.18rem] uppercase tracking-[0.14em] text-wine-900">
                  Isalipls
                </span>
                <span className="mt-1 block text-[0.72rem] uppercase tracking-[0.2em] text-ink-muted">
                  Beauty Experience
                </span>
              </span>
            </Link>
          ) : (
            <div className="flex min-w-0 items-center gap-2">
              <button
                type="button"
                onClick={() => router.back()}
                aria-label="Revenir en arrière"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-wine-600/25 text-wine-800"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4.5 w-4.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="m15 5-7 7 7 7" />
                </svg>
              </button>
              <h1 className="truncate font-display text-[1.35rem] leading-none text-wine-900">
                {title}
              </h1>
            </div>
          )}

          <Link
            href="/app/catalog"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-wine-600/20 text-wine-700"
            aria-label="Catalogue des gloss"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4.5 w-4.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M9 3h6v3H9z" />
              <path d="M8 6h8v3H8z" />
              <path d="M7 9h10v11H7z" />
            </svg>
          </Link>
        </div>
      </header>

      <main
        id="contenu"
        className={`mx-auto w-full max-w-3xl ${
          isImmersive ? "safe-bottom" : "pb-28"
        }`}
      >
        {children}
      </main>

      {!isImmersive ? (
        <nav
          aria-label="Navigation de l'application"
          className="safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-gold-400/30 bg-cream/95 backdrop-blur-xl"
        >
          <ul className="mx-auto grid w-full max-w-3xl grid-cols-4">
            {TABS.map((tab) => {
              const active = isActive(pathname, tab.href);
              return (
                <li key={tab.href}>
                  <Link
                    href={tab.href}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-[4.15rem] flex-col items-center justify-center gap-1.5 px-1 text-[0.72rem] uppercase tracking-[0.08em] transition-colors ${
                      active ? "text-wine-800" : "text-ink-muted"
                    }`}
                  >
                    <span
                      className={`grid h-8 w-8 place-items-center rounded-full ${
                        active ? "bg-wine-600 text-powder-50" : "bg-transparent"
                      }`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4.5 w-4.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden
                      >
                        {tab.icon}
                      </svg>
                    </span>
                    {tab.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </div>
  );
}
