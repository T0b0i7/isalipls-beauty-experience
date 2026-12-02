import type { Metadata } from "next";
import { AppShell } from "@/components/app/AppShell";

export const metadata: Metadata = {
  title: {
    default: "L'application ISALIPLS",
    template: "%s · ISALIPLS",
  },
  description:
    "L'application mobile ISALIPLS : selfie, détection locale des lèvres, essayage des gloss et comparaison avant/après. Installable sur Android et iPhone.",
};

export default function AppLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <AppShell>{children}</AppShell>;
}
