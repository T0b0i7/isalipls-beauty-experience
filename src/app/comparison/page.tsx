import { ComparisonScreen } from "@/components/comparison/ComparisonScreen";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Comparaison avant / après",
  description:
    "Comparez votre visage avant et après l'application du gloss ISALIPLS avec un curseur interactif.",
};

export default function ComparisonPage() {
  return <ComparisonScreen />;
}
