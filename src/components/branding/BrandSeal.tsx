import Image from "next/image";

interface BrandSealProps {
  variant: "isalipls" | "isa";
  className?: string;
  priority?: boolean;
  sizes?: string;
}

const SOURCES = {
  isalipls: {
    src: "/branding/isalipls-logo.jpg",
    alt: "Logo officiel ISALIPLS, lettrage doré sur fond rose poudré.",
  },
  isa: {
    src: "/branding/isa-logo.jpg",
    alt: "Logo officiel ISA, lettrage bordeaux sur fond rose, slogan I shine always.",
  },
} as const;

/**
 * Official logo, unmodified. The seal keeps the original square proportions;
 * only the surrounding frame changes.
 */
export function BrandSeal({
  variant,
  className = "",
  priority = false,
  sizes = "180px",
}: BrandSealProps) {
  const source = SOURCES[variant];
  return (
    <span
      className={`relative block aspect-square overflow-hidden rounded-[26%] ring-1 ring-gold-400/50 shadow-soft ${className}`}
    >
      <Image
        src={source.src}
        alt={source.alt}
        width={1080}
        height={1080}
        priority={priority}
        sizes={sizes}
        className="h-full w-full object-cover"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[26%] ring-1 ring-inset ring-white/35"
      />
    </span>
  );
}
