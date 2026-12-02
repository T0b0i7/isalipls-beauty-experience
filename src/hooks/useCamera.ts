"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type CameraStatus = "idle" | "starting" | "active" | "error";

function friendlyError(error: unknown): string {
  if (!(error instanceof DOMException)) {
    return "La caméra n'a pas pu démarrer sur cet appareil.";
  }
  switch (error.name) {
    case "NotAllowedError":
    case "SecurityError":
      return "Accès à la caméra refusé. Autorisez la caméra dans les réglages du navigateur, ou importez une photo.";
    case "NotFoundError":
    case "OverconstrainedError":
      return "Aucune caméra frontale n'a été trouvée. Importez une photo depuis votre galerie.";
    case "NotReadableError":
      return "La caméra est déjà utilisée par une autre application.";
    default:
      return "La caméra n'a pas pu démarrer. Vous pouvez importer une photo à la place.";
  }
}

/**
 * Front camera lifecycle: permissions, stream attach, mirroring, clean-up.
 * The stream is always stopped when the component unmounts.
 */
export function useCamera() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [status, setStatus] = useState<CameraStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const [facing, setFacing] = useState<"user" | "environment">("user");
  const [ready, setReady] = useState(false);

  const stop = useCallback(() => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setReady(false);
    setStatus("idle");
  }, []);

  const attach = useCallback(async (stream: MediaStream) => {
    const video = videoRef.current;
    if (!video) return;
    video.srcObject = stream;
    try {
      await video.play();
      setReady(true);
      setStatus("active");
    } catch {
      setStatus("active");
      setReady(true);
    }
  }, []);

  const start = useCallback(
    async (nextFacing: "user" | "environment" = "user") => {
      setError(null);
      if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
        setStatus("error");
        setError(
          "Ce navigateur ne permet pas l'accès à la caméra. Importez une photo depuis votre galerie.",
        );
        return;
      }
      stop();
      setStatus("starting");
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: false,
          video: {
            facingMode: { ideal: nextFacing },
            width: { ideal: 1440 },
            height: { ideal: 1440 },
          },
        });
        streamRef.current = stream;
        setFacing(nextFacing);
        if (videoRef.current) {
          await attach(stream);
        }
        setStatus("active");
      } catch (cause) {
        setStatus("error");
        setError(friendlyError(cause));
      }
    },
    [attach, stop],
  );

  const flip = useCallback(async () => {
    const next = facing === "user" ? "environment" : "user";
    await start(next);
  }, [facing, start]);

  // `start` may be called before React mounts the <video>; attach on mount.
  useEffect(() => {
    if (status === "active" && streamRef.current && !videoRef.current?.srcObject) {
      void attach(streamRef.current);
    }
  }, [attach, status]);

  useEffect(
    () => () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    },
    [],
  );

  const canUseCamera =
    typeof navigator !== "undefined" &&
    Boolean(navigator.mediaDevices?.getUserMedia);

  return {
    videoRef,
    status,
    error,
    facing,
    ready,
    canUseCamera,
    start,
    stop,
    flip,
  };
}
