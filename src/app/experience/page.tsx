import { ExperienceGateway } from "@/components/experience/ExperienceGateway";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Commencer l'expérience",
  description:
    "Ouvrez la caméra frontale ou importez une photo pour commencer l'essayage virtuel des gloss ISALIPLS. Traitement 100 % local.",
};

export default function ExperiencePage() {
  return <ExperienceGateway />;
}
