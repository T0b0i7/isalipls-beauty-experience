"use client";

import { PRODUCT_SHORTS } from "@/data/shorts";
import { useEffect, useRef, useState } from "react";

interface ProductShortsProps {
  compact?: boolean;
}

/**
 * Four provided product films. Posters are shown first; only one video plays
 * at a time, muted by default, and native controls expose the sound setting.
 */
export function ProductShorts({ compact = false }: ProductShortsProps) {
  const [active, setActive] = useState<number | null>(null);
  const videos = useRef<Array<HTMLVideoElement | null>>([]);

  useEffect(() => {
    videos.current.forEach((video, index) => {
      if (!video) return;
      if (index === active) {
        video.muted = true;
        void video.play().catch(() => {
          /* user can start it with the native controls */
        });
      } else {
        video.pause();
        try {
          video.currentTime = 0;
        } catch {
          /* not loaded yet */
        }
      }
    });
  }, [active]);

  const listClass = compact
    ? "no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2"
    : "no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4";

  return (
    <div className={listClass}>
      {PRODUCT_SHORTS.map((short, index) => {
        const isActive = active === index;
        return (
          <article
            key={short.id}
            className={`group shrink-0 snap-center ${
              compact
                ? "w-[14.5rem]"
                : "w-[78vw] max-w-[20rem] sm:w-auto sm:max-w-none"
            }`}
          >
            <div className="relative aspect-video overflow-hidden rounded-[1.2rem] border border-powder-100/20 bg-wine-900">
              <video
                ref={(element) => {
                  videos.current[index] = element;
                }}
                src={short.src}
                poster={short.poster}
                preload="metadata"
                muted
                loop
                playsInline
                controls={isActive}
                onPlay={() => setActive(index)}
                aria-label={`${short.title} — ${short.kicker}`}
                className="h-full w-full object-cover"
              />
              {!isActive ? (
                <button
                  type="button"
                  onClick={() => setActive(index)}
                  aria-label={`Lire la vidéo ${short.title}`}
                  className="absolute inset-0 flex items-center justify-center bg-wine-900/20 transition-colors hover:bg-wine-900/30"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-white/60 bg-wine-900/55 text-powder-50 backdrop-blur-md">
                    <svg
                      viewBox="0 0 24 24"
                      className="ml-0.5 h-5 w-5"
                      fill="currentColor"
                      aria-hidden
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </button>
              ) : null}
              <span className="pointer-events-none absolute left-2.5 top-2.5 rounded-full border border-white/25 bg-wine-900/55 px-2.5 py-1 text-[0.72rem] uppercase tracking-[0.1em] text-powder-50 backdrop-blur">
                {short.tag}
              </span>
            </div>
            <div className="mt-2 flex items-baseline justify-between gap-2">
              <h3 className="font-display text-[1.15rem] leading-none text-powder-50">
                {short.title}
              </h3>
              <span className="text-[0.72rem] uppercase tracking-[0.08em] text-powder-100/80">
                8 s
              </span>
            </div>
            <p className="mt-1 text-[0.78rem] leading-relaxed text-powder-100/75">
              {short.kicker}
            </p>
          </article>
        );
      })}
    </div>
  );
}
