import { Reveal } from "@/components/motion/Reveal";
import Image from "next/image";

const IMAGES = [
  {
    src: "/branding/hero-eclat.jpg",
    alt: "Campagne ISALIPLS Éclat rose : visage glamour, lèvres gloss et satin rose.",
    label: "Campagne Éclat rose",
    className: "md:col-span-7",
    ratio: "aspect-[4/3]",
    position: "object-[62%_28%]",
  },
  {
    src: "/products/collection.jpg",
    alt: "Les quatre flacons de gloss ISALIPLS sur fond rose poudré.",
    label: "La collection",
    className: "md:col-span-5",
    ratio: "aspect-[4/3]",
    position: "object-center",
  },
  {
    src: "/branding/shorts-preview.jpg",
    alt: "Quatre films courts ISALIPLS : collection de Noël, geste, texture et macro.",
    label: "Les films",
    className: "md:col-span-5",
    ratio: "aspect-[16/10]",
    position: "object-center",
  },
  {
    src: "/branding/app-essayage.jpg",
    alt: "L'expérience d'essayage virtuel ISALIPLS sur mobile.",
    label: "L'expérience",
    className: "md:col-span-7",
    ratio: "aspect-[16/10]",
    position: "object-[50%_18%]",
  },
];

export function EditorialGallery() {
  return (
    <section id="galerie" className="relative scroll-mt-24 overflow-hidden bg-nacre py-16 md:py-24">
      <div className="shell">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-2xl font-display text-[2.9rem] leading-[0.94] text-noir-doux md:text-[4.2rem]">
            Une beauté
            <span className="block italic text-bordeaux">qui se vit.</span>
          </h2>
          <p className="max-w-sm text-[0.9rem] leading-relaxed text-ink-soft">
            La campagne, les flacons, les films et l&apos;expérience : un même
            univers de rose, de lumière et de satin.
          </p>
        </div>

        <Reveal className="mt-10" delay={80}>
          <div className="grid gap-3 md:grid-cols-12">
            {IMAGES.map((image) => (
              <figure
                key={image.label}
                className={`group relative overflow-hidden rounded-[1.6rem] ${image.className} ${image.ratio}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 55vw"
                  className={`object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.035] ${image.position}`}
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-bordeaux/55 via-transparent to-transparent"
                />
                <figcaption className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3">
                  <span className="text-[0.7rem] uppercase tracking-[0.12em] text-nacre">
                    {image.label}
                  </span>
                  <span
                    aria-hidden
                    className="h-px w-8 bg-nacre/60 transition-transform duration-500 group-hover:scale-x-150"
                  />
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>

        <p className="mt-8 text-center font-display text-[1.8rem] italic text-cerise md:text-[2.2rem]">
          I shine always.
        </p>
      </div>
    </section>
  );
}
