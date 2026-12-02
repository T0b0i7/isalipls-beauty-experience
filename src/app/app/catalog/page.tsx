import { AppCatalog } from "@/components/app/AppCatalog";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Les gloss",
  description:
    "Les quatre gloss ISALIPLS et les douze teintes virtuelles à essayer dans l'application.",
};

export default function AppCatalogPage() {
  return <AppCatalog />;
}
