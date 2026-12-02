import type { Product } from "@/types/product";

/**
 * The four physical glosses of the official collection.
 * Images are crops of the provided collection photograph, so the bottles,
 * caps and gold lettering are the real products.
 * Names are demonstration names (no official commercial reference is claimed).
 */
export const PRODUCTS: Product[] = [
  {
    id: "gloss-elegance",
    name: "Gloss Élégance",
    tagline: "Rose Poudré",
    image: "/products/gloss-1.jpg",
    imageAlt:
      "Gloss ISALIPLS Élégance, jus prune et capuchon rose champagne, photographie officielle.",
    shadeId: "rose-poudre",
    bottleTone: "#7A1F4B",
    swatchIds: ["rose-nude", "rose-poudre", "baby-pink", "rose-bonbon", "prune"],
  },
  {
    id: "gloss-glamour",
    name: "Gloss Glamour",
    tagline: "Fuchsia",
    image: "/products/gloss-2.jpg",
    imageAlt:
      "Gloss ISALIPLS Glamour, jus fuchsia profond et capuchon rose, photographie officielle.",
    shadeId: "fuchsia",
    bottleTone: "#8E1354",
    swatchIds: ["rose-framboise", "fuchsia", "rose-bonbon", "rouge-rose"],
  },
  {
    id: "gloss-passion",
    name: "Gloss Passion",
    tagline: "Rouge Rosé",
    image: "/products/gloss-3.jpg",
    imageAlt:
      "Gloss ISALIPLS Passion, jus rouge orangé et capuchon dégradé, photographie officielle.",
    shadeId: "rouge-rose",
    bottleTone: "#B32B2B",
    swatchIds: ["corail-rose", "rouge-rose", "rouge-cerise", "rouge-rubis"],
  },
  {
    id: "gloss-divine",
    name: "Gloss Divine",
    tagline: "Rouge Intense",
    image: "/products/gloss-4.jpg",
    imageAlt:
      "Gloss ISALIPLS Divine, jus rouge intense et capuchon bleu rosé, photographie officielle.",
    shadeId: "rouge-intense",
    bottleTone: "#A61B24",
    swatchIds: ["rouge-cerise", "rouge-rubis", "rouge-intense", "prune"],
  },
];

export const PRODUCT_BY_ID: Record<string, Product> = Object.fromEntries(
  PRODUCTS.map((product) => [product.id, product]),
);
