import type { LipGeometry } from "@/types/face";
import type { GlossFinish, Shade } from "@/types/shade";
import { rgba, shift } from "./color";
import { lipPath } from "./geometry";

/**
 * Canvas 2D cosmetic renderer.
 *
 * Strategy: the lip area is masked precisely from the MediaPipe contour, then
 * the shade is composited with `multiply` (keeps natural shading + texture),
 * `overlay` (saturation) and a masked specular layer with `screen` (gloss).
 * No flat colour fill, no pixel operation on the whole image.
 */

const FINISH_SHINE: Record<GlossFinish, number> = {
  satin: 0.35,
  gloss: 1,
  velours: 0.12,
};

interface Layer {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
}

const layers = new Map<string, Layer>();

function getLayer(name: string, width: number, height: number): Layer {
  const key = `${name}:${width}x${height}`;
  const existing = layers.get(key);
  if (existing) return existing;

  // Limit memory: keep at most a handful of layer sets (photo + live).
  if (layers.size > 18) {
    const firstKey = layers.keys().next().value;
    if (firstKey) layers.delete(firstKey);
  }

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D non disponible");
  const layer = { canvas, ctx };
  layers.set(key, layer);
  return layer;
}

function toPixels(lip: LipGeometry, width: number, height: number) {
  const x = lip.bounds.x * width;
  const y = lip.bounds.y * height;
  const w = Math.max(2, lip.bounds.width * width);
  const h = Math.max(2, lip.bounds.height * height);
  return { x, y, w, h, cx: x + w / 2, cy: y + h / 2 };
}

function buildMask(lip: LipGeometry, width: number, height: number): Layer {
  const layer = getLayer("mask", width, height);
  const { ctx, canvas } = layer;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = 1;
  ctx.clearRect(0, 0, width, height);

  const outer = lipPath(lip.outer, width, height);
  const inner = lipPath(lip.inner, width, height);
  const feather = Math.max(1, Math.round(width * 0.0016));

  ctx.save();
  try {
    ctx.filter = `blur(${feather}px)`;
  } catch {
    /* older browsers: crisp edge fallback */
  }
  ctx.fillStyle = "#ffffff";
  ctx.fill(outer);
  ctx.globalCompositeOperation = "destination-out";
  ctx.fill(inner);
  ctx.restore();

  ctx.globalCompositeOperation = "source-over";
  return { canvas, ctx };
}

function paintHue(lip: LipGeometry, shade: Shade, width: number, height: number): Layer {
  const layer = getLayer("hue", width, height);
  const { ctx, canvas } = layer;
  const { x, y, w, h } = toPixels(lip, width, height);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = 1;
  ctx.clearRect(0, 0, width, height);

  const gradient = ctx.createLinearGradient(0, y, 0, y + h);
  gradient.addColorStop(0, shift(shade.hex, 0.22));
  gradient.addColorStop(0.42, shade.hex);
  gradient.addColorStop(1, shift(shade.hex, -0.24));
  ctx.fillStyle = gradient;
  ctx.fillRect(x - 4, y - 4, w + 8, h + 8);

  // Soft contour: mimics the natural vermilion edge, clipped by the mask.
  ctx.strokeStyle = rgba(shift(shade.hex, -0.45), 0.55);
  ctx.lineWidth = Math.max(1.2, width * 0.0018);
  ctx.stroke(lipPath(lip.outer, width, height));

  const mask = buildMask(lip, width, height);
  ctx.globalCompositeOperation = "destination-in";
  ctx.drawImage(mask.canvas, 0, 0);
  ctx.globalCompositeOperation = "source-over";

  return { canvas, ctx };
}

function paintShine(
  lip: LipGeometry,
  shade: Shade,
  width: number,
  height: number,
): Layer {
  const layer = getLayer("shine", width, height);
  const { ctx, canvas } = layer;
  const { x, y, w, h, cx } = toPixels(lip, width, height);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = 1;
  ctx.clearRect(0, 0, width, height);

  // Lower lip: one broad, slightly off-centre reflection.
  ctx.save();
  ctx.translate(cx - w * 0.04, y + h * 0.74);
  ctx.scale(1, 0.34);
  const radius = Math.max(6, w * 0.36);
  const lower = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
  lower.addColorStop(0, "rgba(255,255,255,0.92)");
  lower.addColorStop(0.45, "rgba(255,246,242,0.42)");
  lower.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = lower;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Upper lip: two small pinpoint glints around the cupid's bow.
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(cx + side * w * 0.16, y + h * 0.22);
    ctx.scale(1, 0.5);
    const dotRadius = Math.max(3, w * 0.1);
    const dot = ctx.createRadialGradient(0, 0, 0, 0, 0, dotRadius);
    dot.addColorStop(0, "rgba(255,255,255,0.8)");
    dot.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = dot;
    ctx.beginPath();
    ctx.arc(0, 0, dotRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Global film of gloss, warmer at the top.
  const film = ctx.createLinearGradient(x, y, x, y + h);
  film.addColorStop(0, "rgba(255,255,255,0.22)");
  film.addColorStop(0.5, "rgba(255,255,255,0.06)");
  film.addColorStop(1, "rgba(255,250,247,0.2)");
  ctx.fillStyle = film;
  ctx.fillRect(x, y, w, h);

  const mask = buildMask(lip, width, height);
  ctx.globalCompositeOperation = "destination-in";
  ctx.drawImage(mask.canvas, 0, 0);
  ctx.globalCompositeOperation = "source-over";

  return { canvas, ctx };
}

export interface GlossRenderOptions {
  width: number;
  height: number;
  lip: LipGeometry;
  shade: Shade;
  /** 0–1 opacity of the cosmetic layer. */
  intensity: number;
}

/**
 * Paints the gloss on an already-drawn frame.
 * Call after the photo/video has been drawn to `ctx`.
 */
export function applyGloss(
  ctx: CanvasRenderingContext2D,
  { width, height, lip, shade, intensity }: GlossRenderOptions,
): void {
  if (intensity <= 0.01) return;
  if (lip.bounds.width < 0.01 || lip.bounds.height < 0.004) return;

  const hue = paintHue(lip, shade, width, height);
  const shine = paintShine(lip, shade, width, height);
  const shineWeight = FINISH_SHINE[shade.finish];

  ctx.save();
  ctx.globalCompositeOperation = "multiply";
  ctx.globalAlpha = Math.min(1, intensity * 0.92);
  ctx.drawImage(hue.canvas, 0, 0);

  ctx.globalCompositeOperation = "overlay";
  ctx.globalAlpha = Math.min(1, intensity * 0.42);
  ctx.drawImage(hue.canvas, 0, 0);

  ctx.globalCompositeOperation = "screen";
  ctx.globalAlpha = Math.min(1, intensity * (0.18 + 0.5 * shineWeight));
  ctx.drawImage(shine.canvas, 0, 0);
  ctx.restore();
}

/** Gold dashed contour of the detected lips (optional helper overlay). */
export function drawLipOutline(
  ctx: CanvasRenderingContext2D,
  lip: LipGeometry,
  width: number,
  height: number,
): void {
  const outer = lipPath(lip.outer, width, height);
  const inner = lipPath(lip.inner, width, height);
  ctx.save();
  ctx.globalCompositeOperation = "source-over";
  ctx.strokeStyle = "rgba(244, 226, 178, 0.9)";
  ctx.lineWidth = Math.max(1.2, width * 0.0014);
  ctx.setLineDash([width * 0.006, width * 0.005]);
  ctx.stroke(outer);
  ctx.globalAlpha = 0.55;
  ctx.stroke(inner);
  ctx.restore();
}

/** Frees the cached layers (called when the studio unmounts). */
export function disposeGlossLayers(): void {
  layers.clear();
}
