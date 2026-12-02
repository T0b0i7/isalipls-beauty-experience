import { AppTryOn } from "@/components/app/AppTryOn";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Essayage",
  description:
    "Essayez les douze teintes de gloss ISALIPLS sur votre photo, avec intensité et comparaison avant/après.",
};

export default function AppTryOnPage() {
  return <AppTryOn />;
}
