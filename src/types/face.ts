/** Normalised point in image space (0–1). */
export interface Point {
  x: number;
  y: number;
}

/** Lip contour extracted from the face landmarks. */
export interface LipGeometry {
  outer: Point[];
  inner: Point[];
  /** Normalised bounding box of the outer contour. */
  bounds: { x: number; y: number; width: number; height: number };
  /** Normalised rotation of the mouth, in radians. */
  tilt: number;
}

export type DetectionStatus =
  | "idle"
  | "loading"
  | "ready"
  | "detecting"
  | "error"
  | "unsupported";

export interface PreparedPhoto {
  /** data: URL — never leaves the device. */
  dataUrl: string;
  width: number;
  height: number;
  origin: "camera" | "upload" | "demo";
}

/** Manual mask values used when automatic detection is unavailable. */
export interface ManualLipSettings {
  x: number;
  y: number;
  width: number;
  height: number;
  tilt: number;
}
