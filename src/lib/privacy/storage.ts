/**
 * Local-only session storage.
 *
 * The selfie is kept in `sessionStorage` so that it survives navigation between
 * the five screens of the same tab, and disappears when the tab closes.
 * Nothing is ever sent to a server, and no analytics/cookie is used.
 */
import type { ExperienceSnapshot } from "@/types/experience";

const KEY = "isalipls.beauty.session.v1";

export function readSession(): ExperienceSnapshot | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ExperienceSnapshot;
    if (!parsed || typeof parsed !== "object") return null;
    return parsed;
  } catch {
    return null;
  }
}

export function writeSession(snapshot: ExperienceSnapshot): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(snapshot));
  } catch {
    // Quota exceeded (large selfie) — the app keeps working in memory only.
  }
}

export function clearSession(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(KEY);
  } catch {
    /* no-op */
  }
}
