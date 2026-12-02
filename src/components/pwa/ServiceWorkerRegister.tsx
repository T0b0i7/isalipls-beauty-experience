"use client";

import { withBasePath } from "@/lib/site";
import { useEffect } from "react";

/** Registers the service worker (production only) for offline shell caching. */
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (!("serviceWorker" in navigator)) return;
    const register = () => {
      navigator.serviceWorker.register(withBasePath("/sw.js")).catch(() => {
        /* installation is optional */
      });
    };
    if (document.readyState === "complete") register();
    else window.addEventListener("load", register, { once: true });
    return () => window.removeEventListener("load", register);
  }, []);

  return null;
}
