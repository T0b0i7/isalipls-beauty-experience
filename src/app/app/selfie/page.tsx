import { AppSelfie } from "@/components/app/AppSelfie";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Selfie",
  description:
    "Prenez un selfie ou importez une photo pour l'essayage ISALIPLS. L'image reste sur votre appareil.",
};

export default function AppSelfiePage() {
  return <AppSelfie />;
}
