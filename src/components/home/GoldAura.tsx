"use client";

import { useEffect, useRef } from "react";

/**
 * Decorative gold dust, rendered in WebGL (Three.js) behind the hero.
 * Loaded dynamically so Three.js never blocks the first paint, and fully
 * disposed on unmount.
 */
export function GoldAura({ className = "" }: { className?: string }) {
  const container = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const host = container.current;
    if (!host) return;
    let disposed = false;
    let frame = 0;
    let cleanup: (() => void) | null = null;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    (async () => {
      const THREE = await import("three");
      if (disposed || !host) return;

      let width = host.clientWidth || 1;
      let height = host.clientHeight || 1;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.z = 7;

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: true,
          powerPreference: "low-power",
        });
      } catch {
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      host.appendChild(renderer.domElement);

      // Soft gold sprite, generated locally (no external texture).
      const sprite = document.createElement("canvas");
      sprite.width = 64;
      sprite.height = 64;
      const spriteCtx = sprite.getContext("2d");
      if (spriteCtx) {
        const gradient = spriteCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
        gradient.addColorStop(0, "rgba(255,246,222,1)");
        gradient.addColorStop(0.35, "rgba(233,204,146,0.85)");
        gradient.addColorStop(1, "rgba(198,164,90,0)");
        spriteCtx.fillStyle = gradient;
        spriteCtx.fillRect(0, 0, 64, 64);
      }
      const texture = new THREE.CanvasTexture(sprite);

      const count = window.innerWidth < 768 ? 70 : 140;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i += 1) {
        positions[i * 3] = (Math.random() - 0.5) * 12;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 11;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 5;
      }
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const material = new THREE.PointsMaterial({
        size: 0.16,
        map: texture,
        color: 0xd9b761,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true,
      });
      const dust = new THREE.Points(geometry, material);
      scene.add(dust);

      const ringGeometry = new THREE.TorusGeometry(3.6, 0.008, 8, 220);
      const ringMaterial = new THREE.MeshBasicMaterial({
        color: 0xc6a45a,
        transparent: true,
        opacity: 0.4,
      });
      const ring = new THREE.Mesh(ringGeometry, ringMaterial);
      ring.position.set(0.4, 0.1, -1.5);
      ring.rotation.set(0.35, 0.2, 0);
      scene.add(ring);

      const clock = new THREE.Clock();

      const render = () => {
        const elapsed = clock.getElapsedTime();
        dust.rotation.y = elapsed * 0.045;
        dust.position.y = Math.sin(elapsed * 0.35) * 0.16;
        ring.rotation.z = elapsed * 0.03;
        renderer.render(scene, camera);
        if (!reduceMotion) frame = requestAnimationFrame(render);
      };
      render();

      const onResize = () => {
        if (!host) return;
        width = host.clientWidth || width;
        height = host.clientHeight || height;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
        if (reduceMotion) renderer.render(scene, camera);
      };
      const observer = new ResizeObserver(onResize);
      observer.observe(host);

      cleanup = () => {
        observer.disconnect();
        cancelAnimationFrame(frame);
        geometry.dispose();
        material.dispose();
        texture.dispose();
        ringGeometry.dispose();
        ringMaterial.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);

  return (
    <div
      ref={container}
      aria-hidden
      className={`pointer-events-none absolute inset-0 ${className}`}
    />
  );
}
