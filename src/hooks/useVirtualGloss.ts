"use client";

import {
  applyGloss,
  disposeGlossLayers,
  drawLipOutline,
} from "@/lib/canvas/gloss";
import type { LipGeometry } from "@/types/face";
import type { Shade } from "@/types/shade";
import { useCallback, useEffect, useRef } from "react";

interface DrawOptions {
  source: CanvasImageSource;
  width: number;
  height: number;
  lip: LipGeometry | null;
  shade: Shade;
  intensity: number;
  mirror?: boolean;
  showOutline?: boolean;
}

/**
 * Owns the visible canvas: draws the photo/video frame, then the cosmetic layer.
 * Used by the try-on studio (photo + live) and by the comparison screen.
 */
export function useVirtualGloss() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const ensureSize = useCallback((width: number, height: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    const ctx = canvas.getContext("2d");
    return ctx;
  }, []);

  const drawFrame = useCallback(
    ({
      source,
      width,
      height,
      lip,
      shade,
      intensity,
      mirror = false,
      showOutline = false,
    }: DrawOptions) => {
      const ctx = ensureSize(width, height);
      if (!ctx) return;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, width, height);
      ctx.save();
      if (mirror) {
        ctx.translate(width, 0);
        ctx.scale(-1, 1);
      }
      ctx.drawImage(source, 0, 0, width, height);
      ctx.restore();
      if (lip && intensity > 0) {
        applyGloss(ctx, { width, height, lip, shade, intensity });
      }
      if (lip && showOutline) {
        drawLipOutline(ctx, lip, width, height);
      }
    },
    [ensureSize],
  );

  const toDataUrl = useCallback(
    (type = "image/jpeg", quality = 0.92): string | null =>
      canvasRef.current?.toDataURL(type, quality) ?? null,
    [],
  );

  useEffect(() => () => disposeGlossLayers(), []);

  return { canvasRef, drawFrame, toDataUrl };
}
