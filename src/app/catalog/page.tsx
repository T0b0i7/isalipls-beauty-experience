import { CatalogScreen } from "@/components/catalog/CatalogScreen";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Les gloss et les douze teintes",
  description:
    "Découvrez les quatre gloss ISALIPLS et les douze teintes numériques de démonstration, du rose au rouge.",
};

export default function CatalogPage() {
  return <CatalogScreen />;
}
