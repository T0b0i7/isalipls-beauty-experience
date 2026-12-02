import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ISALIPLS — Essayage virtuel de gloss",
    short_name: "ISALIPLS",
    description:
      "L'application ISALIPLS : selfie, détection des lèvres et essayage des gloss directement sur votre visage. 100 % local, sans compte.",
    id: "/app",
    start_url: "/app?source=pwa",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#fff8f6",
    theme_color: "#f9dde2",
    lang: "fr",
    dir: "ltr",
    categories: ["beauty", "lifestyle", "shopping"],
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      {
        name: "Essayer mes gloss",
        short_name: "Essayage",
        url: "/app/try-on",
        description: "Ouvrir l'essayage virtuel",
      },
      {
        name: "Prendre un selfie",
        short_name: "Selfie",
        url: "/app/selfie?mode=camera&next=/app/try-on",
        description: "Ouvrir la caméra frontale",
      },
      {
        name: "Catalogue des gloss",
        short_name: "Gloss",
        url: "/app/catalog",
        description: "Découvrir les quatre gloss",
      },
    ],
  };
}
