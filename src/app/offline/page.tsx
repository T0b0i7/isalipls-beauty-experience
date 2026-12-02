import { Button } from "@/components/ui/Button";
import { GoldRule } from "@/components/ui/Ornament";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hors ligne",
  description: "L'application ISALIPLS Beauty Experience est momentanément hors ligne.",
};

export default function OfflinePage() {
  return (
    <div className="shell py-20 text-center md:py-28">
      <p className="eyebrow">Hors ligne</p>
      <h1 className="mx-auto mt-3 max-w-2xl font-display text-4xl leading-tight text-wine-900 md:text-5xl">
        L&apos;expérience reprend dès que la connexion revient.
      </h1>
      <GoldRule className="mx-auto mt-6 justify-center" />
      <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-ink-soft">
        Les pages déjà ouvertes restent disponibles. La détection des lèvres et
        le rendu du gloss fonctionnent localement ; le moteur de détection peut
        nécessiter un premier chargement en ligne.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Button href="/">Revenir à l&apos;accueil</Button>
        <Button href="/catalog" variant="outline">
          Voir les gloss
        </Button>
      </div>
    </div>
  );
}
