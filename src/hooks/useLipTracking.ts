"use client";

import { buildLipGeometry } from "@/lib/canvas/geometry";
import { loadImage } from "@/lib/canvas/image";
import type { DetectionStatus, LipGeometry, PreparedPhoto } from "@/types/face";
import { useCallback, useEffect, useRef, useState } from "react";
import { useFaceLandmarker } from "./useFaceLandmarker";

/**
 * Detects the lips on a still photo and returns a normalised contour.
 * The photo comes from memory (data URL) and is never uploaded.
 */
export function useLipTracking(photo: PreparedPhoto | null, enabled = true) {
  const { load, detectImage } = useFaceLandmarker();
  const [lip, setLip] = useState<LipGeometry | null>(null);
  const [status, setStatus] = useState<DetectionStatus>("idle");
  const [message, setMessage] = useState<string | null>(null);
  const requestId = useRef(0);

  const detect = useCallback(
    async (target: PreparedPhoto): Promise<LipGeometry | null> => {
      const request = ++requestId.current;
      setStatus("loading");
      setMessage(null);
      try {
        await load();
        if (request !== requestId.current) return null;
        setStatus("detecting");
        const image = await loadImage(target.dataUrl);
        const landmarks = await detectImage(image);
        if (request !== requestId.current) return null;
        if (!landmarks) {
          setLip(null);
          setStatus("error");
          setMessage(
            "Aucun visage détecté. Reprenez la photo de face, avec les lèvres bien visibles.",
          );
          return null;
        }
        const geometry = buildLipGeometry(landmarks, target.width, target.height);
        if (!geometry) {
          setLip(null);
          setStatus("error");
          setMessage("Les lèvres n'ont pas pu être délimitées.");
          return null;
        }
        setLip(geometry);
        setStatus("ready");
        return geometry;
      } catch (error) {
        if (request !== requestId.current) return null;
        setLip(null);
        setStatus("error");
        setMessage(
          error instanceof Error
            ? error.message
            : "La détection locale a échoué.",
        );
        return null;
      }
    },
    [detectImage, load],
  );

  useEffect(() => {
    if (!photo || !enabled) {
      setStatus("idle");
      return;
    }
    void detect(photo);
    return () => {
      requestId.current += 1;
    };
  }, [photo, enabled, detect]);

  return { lip, setLip, status, message, detect };
}
