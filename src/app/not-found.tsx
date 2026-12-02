import { Button } from "@/components/ui/Button";
import { GoldRule } from "@/components/ui/Ornament";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page introuvable",
};

export default function NotFound() {
  return (
    <div className="shell py-20 text-center md:py-28">
      <p className="eyebrow">Erreur 404</p>
      <h1 className="mx-auto mt-3 max-w-xl font-display text-4xl leading-tight text-wine-900 md:text-5xl">
        Cette page n&apos;existe pas.
      </h1>
      <GoldRule className="mx-auto mt-6 justify-center" />
      <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-ink-soft">
        Le rituel ISALIPLS commence sur la page d&apos;accueil : un selfie, une
        teinte, puis la comparaison.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button href="/">Revenir à l&apos;accueil</Button>
        <Button href="/catalog" variant="outline">
          Voir les gloss
        </Button>
      </div>
    </div>
  );
}
