import { TryOnStudio } from "@/components/try-on/TryOnStudio";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Essayage virtuel",
  description:
    "Essayez les douze teintes de gloss ISALIPLS sur votre selfie : rendu naturel, intensité réglable, détection locale des lèvres.",
};

export default function TryOnPage() {
  return <TryOnStudio />;
}
