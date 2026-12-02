import type { PreparedPhoto } from "@/types/face";

/** Longest edge kept in memory. Keeps detection + rendering fast on mobile. */
export const MAX_PHOTO_EDGE = 1600;
export const MAX_FILE_BYTES = 20 * 1024 * 1024;

export async function loadImage(source: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.decoding = "async";
    image.onload = () => resolve(image);
    image.onerror = () =>
      reject(new Error("Image illisible. Essayez un JPEG ou un PNG."));
    image.src = source;
  });
}

function canvasFrom(source: CanvasImageSource, width: number, height: number) {
  const scale = Math.min(1, MAX_PHOTO_EDGE / Math.max(width, height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(width * scale));
  canvas.height = Math.max(1, Math.round(height * scale));
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D non disponible");
  ctx.imageSmoothingQuality = "high";
  return { canvas, ctx };
}

/** Draws a landscape/portrait frame, optionally mirrored (front camera). */
export function frameToDataUrl(
  source: CanvasImageSource,
  width: number,
  height: number,
  mirror = false,
): PreparedPhoto {
  const { canvas, ctx } = canvasFrom(source, width, height);
  if (mirror) {
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
  }
  ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
  return {
    dataUrl: canvas.toDataURL("image/jpeg", 0.9),
    width: canvas.width,
    height: canvas.height,
    origin: "camera",
  };
}

export function captureVideoFrame(
  video: HTMLVideoElement,
  mirror: boolean,
): PreparedPhoto {
  const width = video.videoWidth || 1280;
  const height = video.videoHeight || 720;
  return frameToDataUrl(video, width, height, mirror);
}

export function fileToPreparedPhoto(
  file: File,
  origin: PreparedPhoto["origin"] = "upload",
): Promise<PreparedPhoto> {
  if (!file.type.startsWith("image/")) {
    return Promise.reject(
      new Error("Format non pris en charge. Choisissez une photo JPEG ou PNG."),
    );
  }
  if (file.size > MAX_FILE_BYTES) {
    return Promise.reject(
      new Error("Photo trop lourde (20 Mo maximum). Choisissez une autre image."),
    );
  }

  const url = URL.createObjectURL(file);
  return loadImage(url)
    .then((image) => {
      const prepared = frameToDataUrl(image, image.naturalWidth, image.naturalHeight);
      return { ...prepared, origin };
    })
    .catch(() => {
      throw new Error(
        "Cette image ne peut pas être lue par le navigateur. Essayez un JPEG ou un PNG.",
      );
    })
    .finally(() => URL.revokeObjectURL(url));
}

export async function prepareFromDataUrl(
  dataUrl: string,
  origin: PreparedPhoto["origin"],
): Promise<PreparedPhoto> {
  const image = await loadImage(dataUrl);
  const prepared = frameToDataUrl(image, image.naturalWidth, image.naturalHeight);
  return { ...prepared, origin };
}

export async function dataUrlToBlob(dataUrl: string): Promise<Blob> {
  const response = await fetch(dataUrl);
  return response.blob();
}
