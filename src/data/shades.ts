import type { Shade } from "@/types/shade";

/**
 * Twelve numerical demo shades, from rose to red.
 * These are virtual variants: only the four physical glosses shown in the
 * official collection photograph exist as products.
 */
export const SHADES: Shade[] = [
  {
    id: "rose-nude",
    name: "Rose Nude",
    hex: "#C08A79",
    family: "rose",
    intensity: 0.62,
    finish: "satin",
    description: "Un nude rosé, discret et lumineux.",
  },
  {
    id: "rose-poudre",
    name: "Rose Poudré",
    hex: "#D38C95",
    family: "rose",
    intensity: 0.7,
    finish: "satin",
    description: "La douceur poudrée de la maison.",
  },
  {
    id: "baby-pink",
    name: "Baby Pink",
    hex: "#E7A0AB",
    family: "rose",
    intensity: 0.68,
    finish: "gloss",
    description: "Un rose layette, frais et miroitant.",
  },
  {
    id: "rose-bonbon",
    name: "Rose Bonbon",
    hex: "#E27389",
    family: "rose",
    intensity: 0.75,
    finish: "gloss",
    description: "Un bonbon de rose, joyeux et brillant.",
  },
  {
    id: "rose-framboise",
    name: "Rose Framboise",
    hex: "#C1315C",
    family: "rose-intense",
    intensity: 0.82,
    finish: "gloss",
    description: "L'éclat gourmand de la framboise.",
  },
  {
    id: "fuchsia",
    name: "Fuchsia",
    hex: "#D51E6E",
    family: "rose-intense",
    intensity: 0.85,
    finish: "gloss",
    description: "Un fuchsia franc, signature de la collection.",
  },
  {
    id: "rouge-rose",
    name: "Rouge Rosé",
    hex: "#AE2A44",
    family: "rose-intense",
    intensity: 0.85,
    finish: "velours",
    description: "Le rouge adouci d'une pointe de rose.",
  },
  {
    id: "corail-rose",
    name: "Corail Rosé",
    hex: "#CE5A50",
    family: "rose-intense",
    intensity: 0.8,
    finish: "satin",
    description: "Un corail chaud, illuminé de rose.",
  },
  {
    id: "rouge-cerise",
    name: "Rouge Cerise",
    hex: "#A8162B",
    family: "rouge",
    intensity: 0.88,
    finish: "velours",
    description: "Le rouge cerise, éclatant et net.",
  },
  {
    id: "rouge-rubis",
    name: "Rouge Rubis",
    hex: "#8C0B25",
    family: "rouge",
    intensity: 0.9,
    finish: "velours",
    description: "Un rubis profond, précieux.",
  },
  {
    id: "rouge-intense",
    name: "Rouge Intense",
    hex: "#6C0919",
    family: "rouge",
    intensity: 0.92,
    finish: "gloss",
    description: "Le rouge absolu, intense et laqué.",
  },
  {
    id: "prune",
    name: "Prune",
    hex: "#5D1B3B",
    family: "prune",
    intensity: 0.9,
    finish: "velours",
    description: "Une prune profonde, veloutée.",
  },
];

export const DEFAULT_SHADE_ID = "rose-poudre";

export const SHADE_BY_ID: Record<string, Shade> = Object.fromEntries(
  SHADES.map((shade) => [shade.id, shade]),
);

export function getShade(id: string | undefined): Shade {
  return (id && SHADE_BY_ID[id]) || SHADE_BY_ID[DEFAULT_SHADE_ID];
}

export const SHADE_COUNT = SHADES.length;
