"use client";

import { SHADE_BY_ID, getShade } from "@/data/shades";
import { readSession, writeSession, clearSession } from "@/lib/privacy/storage";
import type {
  LipGeometry,
  ManualLipSettings,
  PreparedPhoto,
} from "@/types/face";
import type { ExperienceSnapshot, AppMode } from "@/types/experience";
import type { Shade } from "@/types/shade";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

interface ExperienceContextValue {
  photo: PreparedPhoto | null;
  shade: Shade;
  intensity: number;
  lip: LipGeometry | null;
  manual: ManualLipSettings | null;
  mode: AppMode;
  consent: boolean;
  hydrated: boolean;
  setPhoto: (photo: PreparedPhoto | null) => void;
  setShadeId: (id: string) => void;
  setIntensity: (value: number) => void;
  setLip: (lip: LipGeometry | null) => void;
  setManual: (settings: ManualLipSettings | null) => void;
  setMode: (mode: AppMode) => void;
  setConsent: (consent: boolean) => void;
  reset: () => void;
}

const ExperienceContext = createContext<ExperienceContextValue | null>(null);

const EMPTY: ExperienceSnapshot = {
  photo: null,
  shadeId: "rose-poudre",
  intensity: 0.8,
  lip: null,
  manual: null,
  mode: "client",
  consent: false,
  updatedAt: 0,
};

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const [snapshot, setSnapshot] = useState<ExperienceSnapshot>(EMPTY);
  const [hydrated, setHydrated] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Restore the tab-scoped session once on the client.
  useEffect(() => {
    const stored = readSession();
    if (stored) {
      const shade = stored.shadeId && SHADE_BY_ID[stored.shadeId] ? stored.shadeId : EMPTY.shadeId;
      setSnapshot({
        ...EMPTY,
        ...stored,
        shadeId: shade,
        mode: stored.mode === "vendor" ? "vendor" : "client",
        consent: Boolean(stored.consent),
        intensity:
          typeof stored.intensity === "number"
            ? Math.min(1, Math.max(0, stored.intensity))
            : EMPTY.intensity,
      });
    }
    setHydrated(true);
  }, []);

  // Debounced local persistence. Photos never leave sessionStorage.
  useEffect(() => {
    if (!hydrated) return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      writeSession({ ...snapshot, updatedAt: Date.now() });
    }, 200);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [snapshot, hydrated]);

  const patch = useCallback((partial: Partial<ExperienceSnapshot>) => {
    setSnapshot((previous) => ({ ...previous, ...partial }));
  }, []);

  const setPhoto = useCallback(
    (photo: PreparedPhoto | null) => {
      patch({ photo, lip: null, manual: null });
    },
    [patch],
  );

  const setShadeId = useCallback(
    (id: string) => {
      if (!SHADE_BY_ID[id]) return;
      patch({ shadeId: id });
    },
    [patch],
  );

  const setIntensity = useCallback(
    (value: number) => {
      patch({ intensity: Math.min(1, Math.max(0, value)) });
    },
    [patch],
  );

  const setLip = useCallback(
    (lip: LipGeometry | null) => {
      patch({ lip });
    },
    [patch],
  );

  const setManual = useCallback(
    (manual: ManualLipSettings | null) => {
      patch({ manual });
    },
    [patch],
  );

  const setMode = useCallback((mode: AppMode) => {
    setSnapshot((previous) =>
      previous.mode === mode
        ? previous
        : {
            ...previous,
            mode,
            consent: false,
            // A photo taken in one mode must not silently follow into the other.
            photo: null,
            lip: null,
            manual: null,
          },
    );
  }, []);

  const setConsent = useCallback(
    (consent: boolean) => {
      patch({ consent });
    },
    [patch],
  );

  const reset = useCallback(() => {
    clearSession();
    setSnapshot(EMPTY);
  }, []);

  const value = useMemo<ExperienceContextValue>(
    () => ({
      photo: snapshot.photo,
      shade: getShade(snapshot.shadeId),
      intensity: snapshot.intensity,
      lip: snapshot.lip,
      manual: snapshot.manual,
      mode: snapshot.mode,
      consent: snapshot.consent,
      hydrated,
      setPhoto,
      setShadeId,
      setIntensity,
      setLip,
      setManual,
      setMode,
      setConsent,
      reset,
    }),
    [
      snapshot,
      hydrated,
      setPhoto,
      setShadeId,
      setIntensity,
      setLip,
      setManual,
      setMode,
      setConsent,
      reset,
    ],
  );

  return (
    <ExperienceContext.Provider value={value}>
      {children}
    </ExperienceContext.Provider>
  );
}

export function useExperience(): ExperienceContextValue {
  const context = useContext(ExperienceContext);
  if (!context) {
    throw new Error("useExperience doit être utilisé dans ExperienceProvider");
  }
  return context;
}
