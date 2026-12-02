import { BrandUniverse } from "@/components/home/BrandUniverse";
import { Collection3D } from "@/components/home/Collection3D";
import { EditorialGallery } from "@/components/home/EditorialGallery";
import { FinalCta } from "@/components/home/FinalCta";
import { HeroEclat } from "@/components/home/HeroEclat";
import { PaletteSection } from "@/components/home/PaletteSection";
import { PremiumCollection } from "@/components/home/PremiumCollection";
import { VirtualTryOnSection } from "@/components/home/VirtualTryOnSection";
import { ProductShortsSection } from "@/components/shorts/ProductShortsSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "L'éclat qui te révèle",
  description:
    "ISALIPLS Beauty Experience : quatre gloss signature, douze teintes et un essayage virtuel local. Découvrez la collection et l'application ISALIPLS.",
};

export default function HomePage() {
  return (
    <>
      <HeroEclat />
      <BrandUniverse />
      <PremiumCollection />
      <Collection3D />
      <PaletteSection />
      <VirtualTryOnSection />
      <ProductShortsSection />
      <EditorialGallery />
      <FinalCta />
    </>
  );
}
