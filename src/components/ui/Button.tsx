import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "outline" | "ghost" | "gold" | "onDark";
type Size = "sm" | "md" | "lg";

const BASE =
  "group relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full text-center font-sans font-medium transition-[background-color,color,border-color,box-shadow,transform] duration-200 ease-out active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-wine-600 text-powder-50 shadow-[0_16px_36px_-20px_rgba(54,12,27,0.85)] hover:bg-wine-700 hover:shadow-[0_20px_44px_-18px_rgba(54,12,27,0.9)]",
  outline:
    "border border-wine-600/55 bg-white/70 text-wine-800 shadow-[0_8px_20px_-18px_rgba(54,12,27,0.7)] hover:border-wine-700/75 hover:bg-white hover:text-wine-900",
  ghost: "text-wine-700 hover:bg-wine-600/8 hover:text-wine-900",
  gold:
    "border border-gold-500/70 bg-gradient-to-r from-gold-200 via-gold-300 to-gold-200 text-wine-900 shadow-[0_16px_34px_-24px_rgba(198,164,90,0.9)] hover:from-gold-300 hover:via-gold-200 hover:to-gold-300",
  onDark:
    "border border-powder-100/50 bg-white/12 text-powder-50 hover:border-powder-100/80 hover:bg-white/20",
};

const SIZES: Record<Size, string> = {
  sm: "min-h-11 px-5 text-[0.8rem] uppercase tracking-[0.14em]",
  md: "min-h-12 px-6 text-[0.84rem] uppercase tracking-[0.16em]",
  lg: "min-h-14 px-8 text-[0.88rem] uppercase tracking-[0.18em]",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  fullWidth?: boolean;
}

type ButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type LinkProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: string };

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  fullWidth = false,
  children,
  ...props
}: ButtonProps | LinkProps) {
  const classes = `${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${
    fullWidth ? "w-full" : ""
  } ${className}`;

  if ("href" in props && typeof props.href === "string") {
    const { href, ...rest } = props;
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(props as ButtonProps)}>
      {children}
    </button>
  );
}
