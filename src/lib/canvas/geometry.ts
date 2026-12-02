import type { LipGeometry, ManualLipSettings, Point } from "@/types/face";

/**
 * MediaPipe Face Landmarker lip contours (FACEMESH_LIPS).
 * Outer ring follows the vermilion border, inner ring the mouth opening.
 */
export const LIP_OUTER_INDICES = [
  61, 185, 40, 39, 37, 0, 267, 269, 270, 409, 291, 375, 321, 405, 314, 17, 84,
  181, 91, 146,
] as const;

export const LIP_INNER_INDICES = [
  78, 191, 80, 81, 82, 13, 312, 311, 310, 415, 308, 324, 318, 402, 317, 14, 87,
  178, 88, 95,
] as const;

/** Stylised mouth template in unit space, used by the manual fallback mask. */
const TEMPLATE_OUTER: Array<[number, number]> = [
  [-0.5, 0.0],
  [-0.44, -0.1],
  [-0.34, -0.2],
  [-0.22, -0.26],
  [-0.12, -0.24],
  [-0.05, -0.3],
  [0.0, -0.24],
  [0.05, -0.3],
  [0.12, -0.24],
  [0.22, -0.26],
  [0.34, -0.2],
  [0.44, -0.1],
  [0.5, 0.0],
  [0.45, 0.12],
  [0.34, 0.26],
  [0.2, 0.36],
  [0.08, 0.42],
  [0.0, 0.44],
  [-0.08, 0.42],
  [-0.2, 0.36],
  [-0.34, 0.26],
  [-0.45, 0.12],
];

const TEMPLATE_INNER: Array<[number, number]> = [
  [-0.36, 0.0],
  [-0.27, -0.07],
  [-0.16, -0.11],
  [-0.06, -0.09],
  [0.0, -0.05],
  [0.06, -0.09],
  [0.16, -0.11],
  [0.27, -0.07],
  [0.36, 0.0],
  [0.29, 0.09],
  [0.17, 0.18],
  [0.06, 0.24],
  [0.0, 0.25],
  [-0.06, 0.24],
  [-0.17, 0.18],
  [-0.29, 0.09],
];

interface LandmarkLike {
  x: number;
  y: number;
}

function bounds(points: Point[]): LipGeometry["bounds"] {
  let minX = 1;
  let minY = 1;
  let maxX = 0;
  let maxY = 0;
  for (const point of points) {
    minX = Math.min(minX, point.x);
    minY = Math.min(minY, point.y);
    maxX = Math.max(maxX, point.x);
    maxY = Math.max(maxY, point.y);
  }
  return { x: minX, y: minY, width: maxX - minX, height: maxY - minY };
}

/** Converts 478 normalised MediaPipe landmarks into a lip geometry. */
export function buildLipGeometry(
  landmarks: LandmarkLike[],
  width: number,
  height: number,
): LipGeometry | null {
  if (!landmarks || landmarks.length < 468) return null;

  const outer = LIP_OUTER_INDICES.map((index) => {
    const point = landmarks[index];
    return { x: point.x, y: point.y };
  });
  const inner = LIP_INNER_INDICES.map((index) => {
    const point = landmarks[index];
    return { x: point.x, y: point.y };
  });

  const left = landmarks[61];
  const right = landmarks[291];
  const tilt = Math.atan2(
    (right.y - left.y) * height,
    (right.x - left.x) * width,
  );

  return { outer, inner, bounds: bounds(outer), tilt };
}

function transformTemplate(
  template: Array<[number, number]>,
  settings: ManualLipSettings,
): Point[] {
  const cos = Math.cos(settings.tilt);
  const sin = Math.sin(settings.tilt);
  return template.map(([tx, ty]) => {
    const sx = tx * settings.width;
    const sy = ty * settings.height;
    return {
      x: settings.x + sx * cos - sy * sin,
      y: settings.y + sx * sin + sy * cos,
    };
  });
}

/** Fallback lip geometry drawn from sliders when detection is unavailable. */
export function createManualLipGeometry(
  settings: ManualLipSettings,
): LipGeometry {
  const outer = transformTemplate(TEMPLATE_OUTER, settings);
  const inner = transformTemplate(TEMPLATE_INNER, settings);
  return {
    outer,
    inner,
    bounds: bounds(outer),
    tilt: settings.tilt,
  };
}

export function mirrorLip(lip: LipGeometry): LipGeometry {
  const mirrorPoints = (points: Point[]) =>
    points.map((point) => ({ x: 1 - point.x, y: point.y }));
  const outer = mirrorPoints(lip.outer);
  const inner = mirrorPoints(lip.inner);
  return { outer, inner, bounds: bounds(outer), tilt: -lip.tilt };
}

export function lipPath(points: Point[], width: number, height: number): Path2D {
  const path = new Path2D();
  points.forEach((point, index) => {
    const x = point.x * width;
    const y = point.y * height;
    if (index === 0) path.moveTo(x, y);
    else path.lineTo(x, y);
  });
  path.closePath();
  return path;
}

/** Exponential smoothing used to keep live tracking stable. */
export function smoothLip(
  previous: LipGeometry | null,
  next: LipGeometry,
  factor = 0.45,
): LipGeometry {
  if (!previous || previous.outer.length !== next.outer.length) return next;
  const blend = (previousPoints: Point[], nextPoints: Point[]) =>
    nextPoints.map((point, index) => {
      const before = previousPoints[index];
      if (!before) return point;
      return {
        x: before.x + (point.x - before.x) * factor,
        y: before.y + (point.y - before.y) * factor,
      };
    });
  const outer = blend(previous.outer, next.outer);
  const inner = blend(previous.inner, next.inner);
  return { outer, inner, bounds: bounds(outer), tilt: next.tilt };
}

/** Approximate mouth size in pixels, for the canvas coordinate space. */
export function lipPixelSize(
  lip: LipGeometry,
  width: number,
  height: number,
): { width: number; height: number } {
  return {
    width: lip.bounds.width * width,
    height: lip.bounds.height * height,
  };
}
