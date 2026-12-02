import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ExperienceProvider } from "@/components/providers/ExperienceProvider";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { ServiceWorkerRegister } from "@/components/pwa/ServiceWorkerRegister";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ISALIPLS Beauty Experience — Essayage virtuel de gloss",
    template: "%s · ISALIPLS Beauty Experience",
  },
  description:
    "Essayez virtuellement les gloss ISALIPLS sur votre propre visage. Douze teintes de démonstration, comparaison avant/après, 100 % local, sans inscription.",
  applicationName: "ISALIPLS Beauty Experience",
  manifest: "/manifest.webmanifest",
  keywords: [
    "ISALIPLS",
    "essayage virtuel",
    "gloss",
    "maquillage virtuel",
    "beauté",
    "ISA",
  ],
  authors: [{ name: "ISALIPLS" }],
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
  appleWebApp: {
    capable: true,
    title: "ISALIPLS",
    statusBarStyle: "default",
    startupImage: [
      {
        url: "/icons/splash-1170x2532.png",
        media:
          "(device-width: 390px) and (device-height: 844px) and (-webkit-device-pixel-ratio: 3)",
      },
      {
        url: "/icons/splash-1290x2796.png",
        media:
          "(device-width: 430px) and (device-height: 932px) and (-webkit-device-pixel-ratio: 3)",
      },
      {
        url: "/icons/splash-2048x2732.png",
        media:
          "(device-width: 1024px) and (device-height: 1366px) and (-webkit-device-pixel-ratio: 2)",
      },
    ],
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    title: "ISALIPLS Beauty Experience",
    description:
      "Révèle ta beauté. Essaie, découvre, adopte les gloss ISALIPLS en essayage virtuel — sans compte, vos photos restent sur votre appareil.",
    images: [
      {
        url: "/branding/og.jpg",
        width: 1200,
        height: 630,
        alt: "ISALIPLS Beauty Experience — application d'essayage virtuel de gloss",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ISALIPLS Beauty Experience",
    description: "Essayage virtuel de gloss, 100 % local et sans inscription.",
    images: ["/branding/og.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#f9dde2",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body className="min-h-dvh bg-cream text-wine-900">
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <ExperienceProvider>
          <a
            href="#contenu"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-wine-700 focus:px-5 focus:py-3 focus:text-xs focus:uppercase focus:tracking-[0.2em] focus:text-powder-50"
          >
            Aller au contenu
          </a>
          <MotionProvider />
          <ServiceWorkerRegister />
          <SiteChrome>{children}</SiteChrome>
        </ExperienceProvider>
      </body>
    </html>
  );
}
