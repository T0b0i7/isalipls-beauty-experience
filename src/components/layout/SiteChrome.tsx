"use client";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * Keeps the public website chrome untouched, while giving /app its own
 * immersive shell (rendered by src/app/app/layout.tsx).
 */
export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isApp = pathname === "/app" || pathname?.startsWith("/app/");

  if (isApp) {
    // /app renders its own shell (header + bottom navigation).
    return <>{children}</>;
  }

  return (
    <>
      <ScrollProgress />
      <SiteHeader />
      <main id="contenu">{children}</main>
      <SiteFooter />
    </>
  );
}
