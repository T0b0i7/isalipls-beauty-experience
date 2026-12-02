"use client";

import { useEffect } from "react";

/**
 * One observer for every `[data-reveal]` element in the app.
 *
 * This lets sections and cards opt into the entrance animation with a single
 * attribute while keeping layout wrappers untouched. New elements added after
 * navigation or filtering are picked up automatically.
 */
export function MotionProvider() {
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const observer = reduced
      ? null
      : new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (!entry.isIntersecting) continue;
              (entry.target as HTMLElement).dataset.visible = "true";
              observer?.unobserve(entry.target);
            }
          },
          { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
        );

    const scan = () => {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((node) => {
        if (node.dataset.visible) return;
        if (!observer) {
          node.dataset.visible = "true";
          return;
        }
        node.dataset.visible = "false";
        observer.observe(node);
      });
    };

    scan();
    const mutations = new MutationObserver(scan);
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer?.disconnect();
    };
  }, []);

  return null;
}
