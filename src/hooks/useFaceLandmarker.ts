"use client";

import type { FaceLandmarker, NormalizedLandmark } from "@mediapipe/tasks-vision";
import {
  ensureRunningMode,
  loadFaceLandmarker,
} from "@/lib/mediapipe/faceLandmarker";
import type { DetectionStatus } from "@/types/face";
import { useCallback, useRef, useState } from "react";

function describeError(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error);
  if (message.includes("WASM") || message.includes("WebAssembly")) {
    return "Le moteur de détection ne peut pas démarrer sur ce navigateur.";
  }
  return "La détection faciale est momentanément indisponible. Vous pouvez ajuster le contour manuellement.";
}

/**
 * Loads MediaPipe Face Landmarker lazily and exposes image / video detection.
 * Model and WASM are served locally by the app.
 */
export function useFaceLandmarker() {
  const [status, setStatus] = useState<DetectionStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const instanceRef = useRef<FaceLandmarker | null>(null);

  const load = useCallback(async (): Promise<FaceLandmarker> => {
    try {
      setError(null);
      setStatus((previous) => (previous === "ready" ? previous : "loading"));
      const landmarker = await loadFaceLandmarker();
      instanceRef.current = landmarker;
      setStatus("ready");
      return landmarker;
    } catch (cause) {
      setStatus("error");
      setError(describeError(cause));
      throw cause;
    }
  }, []);

  const detectImage = useCallback(
    async (image: HTMLImageElement): Promise<NormalizedLandmark[] | null> => {
      const landmarker = await load();
      await ensureRunningMode("IMAGE");
      const result = landmarker.detect(image);
      return result.faceLandmarks?.[0] ?? null;
    },
    [load],
  );

  const prepareVideo = useCallback(async () => {
    await load();
    await ensureRunningMode("VIDEO");
  }, [load]);

  const detectVideo = useCallback(
    (
      video: HTMLVideoElement | HTMLCanvasElement,
      timestamp: number,
    ): NormalizedLandmark[] | null => {
      const landmarker = instanceRef.current;
      if (!landmarker) return null;
      const result = landmarker.detectForVideo(video, timestamp);
      return result.faceLandmarks?.[0] ?? null;
    },
    [],
  );

  return {
    status,
    error,
    load,
    detectImage,
    prepareVideo,
    detectVideo,
  };
}
