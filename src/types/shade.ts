/** Demo shade mapping and shade families. */

export type ShadeFamily = "rose" | "rose-intense" | "rouge" | "prune";

export type GlossFinish = "satin" | "gloss" | "velours";

export interface Shade {
  id: string;
  name: string;
  /** Hex colour used by the virtual try-on renderer. */
  hex: string;
  family: ShadeFamily;
  /** Suggested opacity of the cosmetic layer (0–1). */
  intensity: number;
  finish: GlossFinish;
  /** Short editorial description used on the catalogue. */
  description: string;
}

export interface ShadeFamilyInfo {
  id: ShadeFamily;
  label: string;
  filterLabel: string;
}

export const SHADE_FAMILIES: ShadeFamilyInfo[] = [
  { id: "rose", label: "Roses", filterLabel: "Roses" },
  { id: "rose-intense", label: "Roses intenses", filterLabel: "Roses intenses" },
  { id: "rouge", label: "Rouges", filterLabel: "Rouges" },
  { id: "prune", label: "Prunes", filterLabel: "Prunes" },
];

export const FINISH_LABELS: Record<GlossFinish, string> = {
  satin: "Satin",
  gloss: "Gloss",
  velours: "Velours",
};
