import { SelfieScreen } from "@/components/camera/SelfieScreen";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Prendre un selfie",
  description:
    "Capturez un selfie avec la caméra frontale ou importez une photo. Le flux est traité localement, jamais envoyé.",
};

export default function SelfiePage() {
  return (
    <Suspense
      fallback={
        <div className="shell py-24 text-center">
          <p className="eyebrow">Caméra</p>
          <p className="mt-3 font-display text-2xl text-wine-800">
            Préparation de l&apos;écran…
          </p>
        </div>
      }
    >
      <SelfieScreen />
    </Suspense>
  );
}
