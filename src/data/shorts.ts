import { withBasePath } from "@/lib/site";

export interface ProductShort {
  id: string;
  title: string;
  kicker: string;
  tag: string;
  src: string;
  poster: string;
}

/** Short product films supplied by the house, encoded for the web. */
export const PRODUCT_SHORTS: ProductShort[] = [
  {
    id: "noel",
    title: "Noël ISALIPLS",
    kicker: "La collection sous les lumières",
    tag: "Édition",
    src: withBasePath("/videos/shorts-christmas.mp4"),
    poster: withBasePath("/videos/shorts-christmas.jpg"),
  },
  {
    id: "geste-1",
    title: "Le geste",
    kicker: "Quatre flacons, une lumière",
    tag: "Produit",
    src: withBasePath("/videos/shorts-geste-1.mp4"),
    poster: withBasePath("/videos/shorts-geste-1.jpg"),
  },
  {
    id: "geste-2",
    title: "La texture",
    kicker: "La brillance en mouvement",
    tag: "Produit",
    src: withBasePath("/videos/shorts-geste-2.mp4"),
    poster: withBasePath("/videos/shorts-geste-2.jpg"),
  },
  {
    id: "macro",
    title: "La matière",
    kicker: "Le détail des tubes",
    tag: "Macro",
    src: withBasePath("/videos/shorts-macro.mp4"),
    poster: withBasePath("/videos/shorts-macro.jpg"),
  },
];
