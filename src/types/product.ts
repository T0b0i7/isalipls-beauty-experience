/** A physical gloss from the official ISALIPLS collection. */
export interface Product {
  id: string;
  /** Demonstration name — not an official commercial reference. */
  name: string;
  tagline: string;
  /** Cropped from the official collection photograph. */
  image: string;
  imageAlt: string;
  /** Demo shade proposed by default for this gloss. */
  shadeId: string;
  /** Colour family of the physical juice, used for the card halo. */
  bottleTone: string;
  /** Which of the twelve demo shades to show as the product's swatch set. */
  swatchIds: string[];
}
