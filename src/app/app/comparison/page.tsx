import { AppComparison } from "@/components/app/AppComparison";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Avant / Après",
  description:
    "Comparez votre photo originale et le rendu du gloss ISALIPLS avec un curseur avant/après.",
};

export default function AppComparisonPage() {
  return <AppComparison />;
}
