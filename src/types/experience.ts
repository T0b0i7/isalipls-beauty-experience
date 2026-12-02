import type { LipGeometry, ManualLipSettings, PreparedPhoto } from "./face";

/** Who is holding the phone: the client herself, or a sales assistant. */
export type AppMode = "client" | "vendor";

/** Everything the five screens share. Stored locally, in memory + sessionStorage. */
export interface ExperienceSnapshot {
  photo: PreparedPhoto | null;
  shadeId: string;
  /** User intensity, 0–1. */
  intensity: number;
  /** Lip geometry of the current photo, cached to avoid re-detection. */
  lip: LipGeometry | null;
  /** Manual fallback contour, if automatic detection failed. */
  manual: ManualLipSettings | null;
  /** App usage mode. */
  mode: AppMode;
  /** Vendor mode only: consent was explicitly obtained before the photo. */
  consent: boolean;
  updatedAt: number;
}
