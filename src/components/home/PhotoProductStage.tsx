"use client";

import { Button } from "@/components/ui/Button";
import { Star } from "@/components/ui/Ornament";
import { PRODUCTS } from "@/data/products";
import { SHADE_BY_ID } from "@/data/shades";
import { FINISH_LABELS } from "@/types/shade";
import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";

/** Horizontal fan positions, in % of the stage width. */
const OFFSETS = [-31, -10.5, 10.5, 31];

/**
 * Immersive product stage built exclusively from the official photograph.
 *
 * The four bottles are real cut-outs (body + cap) of the collection image.
 * CSS 3D moves the photograph in depth; the cap is a separate photographic
 * layer that lifts to reveal the bottle neck. No bottle is redrawn or replaced.
 */
export function PhotoProductStage() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const autoOpened = useRef(false);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced.current) setOpen(true);

    const updateScroll = () => {
      const stage = stageRef.current;
      if (!stage) return;
      const progress = Math.min(1, Math.max(0, window.scrollY / 380));
      stage.style.setProperty("--scroll-rot", String(progress));
      if (progress > 0.3 && !autoOpened.current) {
        autoOpened.current = true;
        setOpen(true);
      }
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  const handlePointer = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reduced.current || event.pointerType === "touch") return;
    const stage = stageRef.current;
    if (!stage) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    stage.style.setProperty("--tilt-x", String(x));
    stage.style.setProperty("--tilt-y", String(y));
  };

  const resetPointer = () => {
    const stage = stageRef.current;
    if (!stage) return;
    stage.style.setProperty("--tilt-x", "0");
    stage.style.setProperty("--tilt-y", "0");
  };

  const product = PRODUCTS[active];
  const shade = SHADE_BY_ID[product.shadeId];
  const neckColor = product.bottleTone;

  return (
    <div
      ref={wrapperRef}
      className="relative mx-auto w-full max-w-[34rem]"
      onPointerMove={handlePointer}
      onPointerLeave={resetPointer}
    >
      <div
        aria-hidden
        className="absolute inset-x-2 top-4 bottom-10 rounded-full bg-[radial-gradient(60%_55%_at_50%_38%,rgba(246,217,207,0.85),rgba(249,221,226,0.35)_55%,transparent_78%)] blur-2xl"
      />

      <div className="relative aspect-square w-full sm:aspect-[1.04/1]">
        <div
          aria-hidden
          className="absolute left-1/2 top-[8%] h-[74%] w-[86%] -translate-x-1/2 rounded-[50%] border border-gold-400/25"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-[10%] bottom-[7%] h-[9%] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(74,18,38,0.32),rgba(74,18,38,0.08)_55%,transparent_75%)] blur-md"
        />

        <div
          ref={stageRef}
          className="absolute inset-0 [transform-style:preserve-3d] [transform:perspective(1250px)_rotateX(calc(var(--tilt-y,0)*-3.5deg))_rotateY(calc(var(--tilt-x,0)*6deg+var(--scroll-rot,0)*4deg))] transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]"
        >
          {PRODUCTS.map((item, index) => {
            const isActive = index === active;
            const distance = Math.abs(index - active);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActive(index);
                  setOpen(true);
                }}
                aria-pressed={isActive}
                aria-label={`${item.name} — ${isActive && open ? "flacon ouvert" : "ouvrir le flacon"}`}
                className="group absolute bottom-[9%] left-1/2 origin-bottom cursor-pointer border-0 bg-transparent p-0 transition-[transform,filter] duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-none"
                style={{
                  height: "78%",
                  aspectRatio: "440 / 900",
                  left: `${50 + OFFSETS[index]}%`,
                  transform: `translateX(-50%) translateZ(${isActive ? 90 : -distance * 26}px) translateY(${isActive ? -10 : 0}px) scale(${isActive ? 1.06 : 1 - distance * 0.035})`,
                  zIndex: isActive ? 12 : 8 - distance,
                  filter: isActive
                    ? "drop-shadow(0 30px 26px rgba(74,18,38,0.28))"
                    : "drop-shadow(0 18px 18px rgba(74,18,38,0.2))",
                }}
              >
                {/* Inferred neck: only the hidden collar is reconstructed, the
                    bottle itself remains the official photograph. */}
                <span
                  aria-hidden
                  className="absolute left-1/2 top-[33%] h-[11.2%] w-[45%] -translate-x-1/2 overflow-hidden rounded-[42%_42%_18%_18%/_22%_22%_8%_8%] shadow-[inset_0_10px_22px_rgba(23,5,11,0.75)]"
                  style={{
                    background: `linear-gradient(180deg, #210710 0%, ${neckColor} 38%, ${neckColor} 72%, rgba(255,255,255,0.06) 100%)`,
                  }}
                >
                  <span
                    className="absolute inset-x-[6%] top-[9%] h-[26%] rounded-[50%]"
                    style={{
                      background: `radial-gradient(ellipse at 42% 34%, rgba(255,255,255,0.45), ${neckColor} 42%, #2a0a15 100%)`,
                      boxShadow: "inset 0 2px 5px rgba(0,0,0,0.75)",
                    }}
                  />
                  <span className="absolute inset-x-0 top-[26%] h-px bg-gold-300/70" />
                </span>

                <Image
                  src={`/products/cutouts/gloss-${index + 1}-body.png`}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 38vw, 220px"
                  priority={index < 2}
                  className="pointer-events-none absolute inset-0 z-[2] object-contain"
                />
                <Image
                  src={`/products/cutouts/gloss-${index + 1}-cap.png`}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 38vw, 220px"
                  priority={index < 2}
                  className="pointer-events-none absolute inset-0 z-[3] origin-bottom object-contain transition-transform duration-[850ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
                  style={{
                    transform: isActive && open
                      ? "translateY(-10.5%) rotate(-2deg)"
                      : "translateY(0) rotate(0)",
                  }}
                />
                <span className="sr-only">{item.name}</span>
              </button>
            );
          })}
        </div>

        <span className="pointer-events-none absolute right-[4%] top-[6%] rounded-full border border-gold-500/50 bg-cream/80 px-3 py-1.5 text-[0.74rem] uppercase tracking-[0.14em] text-ink-soft backdrop-blur">
          {open ? "Flacon ouvert" : "Touchez un flacon"}
        </span>
      </div>

      <div className="relative mt-1 flex flex-col gap-3 rounded-[1.6rem] border border-gold-400/30 bg-white/55 p-4 backdrop-blur-sm sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="flex items-center gap-2 text-[0.72rem] uppercase tracking-[0.14em] text-gold-ink">
            <Star className="h-2.5 w-2.5" />
            Le gloss sélectionné
          </p>
          <h2 className="mt-1 font-display text-2xl leading-none text-wine-900">
            {product.name}
          </h2>
          <p className="mt-1.5 text-[0.78rem] uppercase tracking-[0.1em] text-ink-soft">
            {product.tagline} · {FINISH_LABELS[shade.finish]}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-wine-600/45 bg-cream/80 px-4 text-[0.76rem] uppercase tracking-[0.12em] text-wine-800 transition-colors hover:border-wine-700/70 hover:bg-white"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              aria-hidden
            >
              {open ? (
                <path d="M6 12h12" />
              ) : (
                <>
                  <path d="M12 6v12" />
                  <path d="M6 12h12" />
                </>
              )}
            </svg>
            {open ? "Fermer le flacon" : "Ouvrir le flacon"}
          </button>
          <Button
            href={`/catalog?teinte=${product.shadeId}`}
            variant="outline"
            size="sm"
          >
            Essayer
          </Button>
        </div>
      </div>

      <div
        role="group"
        aria-label="Choisir un gloss"
        className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4"
      >
        {PRODUCTS.map((item, index) => {
          const isActive = index === active;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActive(index);
                setOpen(true);
              }}
              aria-pressed={isActive}
              className={`flex min-h-11 items-center gap-2 rounded-xl border px-2 py-2 text-left transition-colors ${
                isActive
                  ? "border-gold-500/70 bg-white/80"
                  : "border-wine-600/15 bg-white/35 hover:border-wine-600/35"
              }`}
            >
              <span
                aria-hidden
                className="h-6 w-6 shrink-0 rounded-full ring-1 ring-white/70"
                style={{
                  background: `radial-gradient(circle at 32% 26%, ${SHADE_BY_ID[item.shadeId]?.hex ?? "#d38c95"}f2, ${SHADE_BY_ID[item.shadeId]?.hex ?? "#d38c95"})`,
                }}
              />
              <span className="min-w-0 text-[0.74rem] uppercase leading-tight tracking-[0.08em] text-ink-soft">
                {item.name.replace("Gloss ", "")}
              </span>
            </button>
          );
        })}
      </div>

      <p className="mt-2 text-right text-[0.72rem] uppercase tracking-[0.1em] text-ink-muted">
        <Link href="/catalog" className="underline decoration-gold-400/60 underline-offset-4 hover:text-wine-800">
          Voir les douze teintes
        </Link>
      </p>
    </div>
  );
}
