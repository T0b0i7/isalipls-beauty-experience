"use client";

import type { FaceLandmarker } from "@mediapipe/tasks-vision";

/**
 * Singleton loader for the MediaPipe Face Landmarker.
 *
 * - The WASM runtime and the `.task` model are served from `/models`, i.e. from
 *   this application. No image, frame or landmark ever leaves the browser.
 * - The model is only requested when the visitor starts the experience.
 */
let loader: Promise<FaceLandmarker> | null = null;
let instance: FaceLandmarker | null = null;
let runningMode: "IMAGE" | "VIDEO" = "IMAGE";

import { withBasePath } from "@/lib/site";

export const MODEL_URL = withBasePath("/models/face_landmarker.task");
export const WASM_PATH = withBasePath("/models/wasm");

async function createLandmarker(delegate: "GPU" | "CPU"): Promise<FaceLandmarker> {
  const vision = await import("@mediapipe/tasks-vision");
  const fileset = await vision.FilesetResolver.forVisionTasks(WASM_PATH);
  return vision.FaceLandmarker.createFromOptions(fileset, {
    baseOptions: {
      modelAssetPath: MODEL_URL,
      delegate,
    },
    runningMode: "IMAGE",
    numFaces: 1,
    outputFaceBlendshapes: false,
    outputFacialTransformationMatrixes: false,
    minFaceDetectionConfidence: 0.4,
    minFacePresenceConfidence: 0.4,
    minTrackingConfidence: 0.4,
  });
}

export function loadFaceLandmarker(): Promise<FaceLandmarker> {
  if (!loader) {
    loader = (async () => {
      if (typeof WebAssembly === "undefined") {
        throw new Error("WebAssembly n'est pas disponible sur ce navigateur.");
      }
      try {
        instance = await createLandmarker("GPU");
      } catch {
        // Tablets / older phones without a usable WebGL2 context.
        instance = await createLandmarker("CPU");
      }
      runningMode = "IMAGE";
      return instance;
    })().catch((error) => {
      loader = null;
      instance = null;
      throw error;
    });
  }
  return loader;
}

export async function ensureRunningMode(mode: "IMAGE" | "VIDEO"): Promise<void> {
  if (!instance) await loadFaceLandmarker();
  if (!instance) throw new Error("Modèle indisponible");
  if (runningMode !== mode) {
    await instance.setOptions({ runningMode: mode });
    runningMode = mode;
  }
}

export function getLoadedLandmarker(): FaceLandmarker | null {
  return instance;
}
