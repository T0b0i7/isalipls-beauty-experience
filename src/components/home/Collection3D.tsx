"use client";

import { PRODUCTS } from "@/data/products";
import { SHADE_BY_ID } from "@/data/shades";
import { FINISH_LABELS } from "@/types/shade";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/**
 * Three.js staging of the four official product cut-outs.
 * The packaging, colours and lettering are the real photograph pixels; only
 * depth, studio light, shadow and motion are added.
 */
export function Collection3D() {
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeRef = useRef(0);
  const targetRef = useRef(0);

  useEffect(() => {
    activeRef.current = active;
    targetRef.current = active;
  }, [active]);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    let disposed = false;
    let cleanup: (() => void) | null = null;

    (async () => {
      const THREE = await import("three");
      if (disposed) return;

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          canvas,
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        });
      } catch {
        setFailed(true);
        return;
      }

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
      camera.position.set(0, 0, 10);

      const group = new THREE.Group();
      group.position.y = -0.15;
      scene.add(group);

      const loader = new THREE.TextureLoader();
      let textures: import("three").Texture[];
      try {
        textures = await Promise.all(
          PRODUCTS.map((_, index) =>
            loader.loadAsync(`/products/cutouts/gloss-${index + 1}-full.png`),
          ),
        );
      } catch {
        setFailed(true);
        renderer.dispose();
        return;
      }
      if (disposed) {
        textures.forEach((texture) => texture.dispose());
        renderer.dispose();
        return;
      }
      textures.forEach((texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      });

      const geometry = new THREE.PlaneGeometry(2, 4.15);
      const meshes: import("three").Mesh[] = [];
      const basePositions = [-2.55, -0.85, 0.85, 2.55];
      const baseRotation = [0.24, 0.06, -0.06, -0.24];

      PRODUCTS.forEach((_, index) => {
        const material = new THREE.MeshBasicMaterial({
          map: textures[index],
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
        });
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(basePositions[index], 0, index % 2 === 0 ? -0.3 : 0);
        mesh.rotation.y = baseRotation[index];
        mesh.userData.baseX = basePositions[index];
        mesh.userData.baseRotation = baseRotation[index];
        mesh.userData.baseZ = mesh.position.z;
        group.add(mesh);
        meshes.push(mesh);
      });

      // Soft contact shadows under each bottle.
      const shadowCanvas = document.createElement("canvas");
      shadowCanvas.width = 256;
      shadowCanvas.height = 128;
      const shadowCtx = shadowCanvas.getContext("2d");
      if (shadowCtx) {
        const gradient = shadowCtx.createRadialGradient(128, 64, 2, 128, 64, 120);
        gradient.addColorStop(0, "rgba(22, 5, 12, 0.6)");
        gradient.addColorStop(0.55, "rgba(22, 5, 12, 0.22)");
        gradient.addColorStop(1, "rgba(22, 5, 12, 0)");
        shadowCtx.fillStyle = gradient;
        shadowCtx.fillRect(0, 0, 256, 128);
      }
      const shadowTexture = new THREE.CanvasTexture(shadowCanvas);
      const shadows: import("three").Mesh[] = [];
      PRODUCTS.forEach((_, index) => {
        const shadow = new THREE.Mesh(
          new THREE.PlaneGeometry(2.1, 0.8),
          new THREE.MeshBasicMaterial({
            map: shadowTexture,
            transparent: true,
            depthWrite: false,
            opacity: 0.9,
          }),
        );
        shadow.rotation.x = -Math.PI / 2;
        shadow.position.set(basePositions[index], -2.15, 0);
        group.add(shadow);
        shadows.push(shadow);
      });

      // Gold dust.
      const dustCanvas = document.createElement("canvas");
      dustCanvas.width = 48;
      dustCanvas.height = 48;
      const dustCtx = dustCanvas.getContext("2d");
      if (dustCtx) {
        const glow = dustCtx.createRadialGradient(24, 24, 0, 24, 24, 24);
        glow.addColorStop(0, "rgba(255, 244, 212, 1)");
        glow.addColorStop(0.45, "rgba(214, 177, 109, 0.65)");
        glow.addColorStop(1, "rgba(214, 177, 109, 0)");
        dustCtx.fillStyle = glow;
        dustCtx.fillRect(0, 0, 48, 48);
      }
      const dustTexture = new THREE.CanvasTexture(dustCanvas);
      const dustCount = window.innerWidth < 768 ? 45 : 90;
      const dustPositions = new Float32Array(dustCount * 3);
      for (let i = 0; i < dustCount; i += 1) {
        dustPositions[i * 3] = (Math.random() - 0.5) * 9;
        dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 6;
        dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 5 - 1;
      }
      const dustGeometry = new THREE.BufferGeometry();
      dustGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(dustPositions, 3),
      );
      const dustMaterial = new THREE.PointsMaterial({
        size: 0.075,
        map: dustTexture,
        color: 0xf4d7a2,
        transparent: true,
        opacity: 0.8,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true,
      });
      const dust = new THREE.Points(dustGeometry, dustMaterial);
      scene.add(dust);

      let dragging = false;
      let startX = 0;
      let startRotation = 0;
      let userRotation = 0;
      let userTarget = 0;

      const onPointerDown = (event: PointerEvent) => {
        dragging = true;
        startX = event.clientX;
        startRotation = userTarget;
        canvas.setPointerCapture(event.pointerId);
        canvas.classList.add("cursor-grabbing");
      };
      const onPointerMove = (event: PointerEvent) => {
        if (!dragging) return;
        userTarget = Math.max(
          -0.55,
          Math.min(0.55, startRotation + (event.clientX - startX) * 0.005),
        );
      };
      const onPointerUp = () => {
        dragging = false;
        canvas.classList.remove("cursor-grabbing");
      };
      canvas.addEventListener("pointerdown", onPointerDown);
      canvas.addEventListener("pointermove", onPointerMove);
      canvas.addEventListener("pointerup", onPointerUp);
      canvas.addEventListener("pointercancel", onPointerUp);

      const layout = () => {
        const width = stage.clientWidth || 1;
        const height = stage.clientHeight || 1;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        const narrow = width < 700;
        group.scale.setScalar(narrow ? 0.6 : 0.86);
        group.position.y = narrow ? -0.35 : -0.15;
        camera.updateProjectionMatrix();
      };
      layout();
      const observer = new ResizeObserver(layout);
      observer.observe(stage);

      let visible = true;
      const visibility = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
        },
        { rootMargin: "20% 0px" },
      );
      visibility.observe(stage);

      const clock = new THREE.Clock();
      const ease = 0.075;
      let frame = 0;
      const render = () => {
        frame = requestAnimationFrame(render);
        if (!visible && !reduceMotion) return;
        const time = reduceMotion ? 0 : clock.getElapsedTime();
        const selected = targetRef.current;
        const auto = reduceMotion ? 0 : Math.sin(time * 0.22) * 0.035;
        userRotation += (userTarget - userRotation) * 0.06;
        group.rotation.y += (auto + userRotation - group.rotation.y) * 0.06;

        meshes.forEach((mesh, index) => {
          const isActive = index === selected;
          const targetZ = isActive ? 0.65 : mesh.userData.baseZ;
          const targetX =
            mesh.userData.baseX + (isActive ? 0 : (index - selected) * 0.08);
          const targetScale = isActive ? 1.03 : 0.86;
          mesh.position.z += (targetZ - mesh.position.z) * ease;
          mesh.position.x += (targetX - mesh.position.x) * ease;
          mesh.scale.x += (targetScale - mesh.scale.x) * ease;
          mesh.scale.y += (targetScale - mesh.scale.y) * ease;
          const targetRotation =
            mesh.userData.baseRotation + (isActive ? 0 : (index - selected) * 0.04);
          mesh.rotation.y += (targetRotation - mesh.rotation.y) * ease;
          mesh.position.y =
            (reduceMotion ? 0 : Math.sin(time * 0.7 + index) * 0.035) - 0.05;
          shadows[index].position.x = mesh.position.x;
          shadows[index].scale.x = mesh.scale.x;
          const shadowMaterial = shadows[index].material as import("three").MeshBasicMaterial;
          shadowMaterial.opacity = isActive ? 0.85 : 0.55;
        });

        dust.rotation.y = time * 0.02;
        dust.position.y = Math.sin(time * 0.35) * 0.06;
        renderer.render(scene, camera);
      };

      setReady(true);
      render();

      cleanup = () => {
        cancelAnimationFrame(frame);
        observer.disconnect();
        visibility.disconnect();
        canvas.removeEventListener("pointerdown", onPointerDown);
        canvas.removeEventListener("pointermove", onPointerMove);
        canvas.removeEventListener("pointerup", onPointerUp);
        canvas.removeEventListener("pointercancel", onPointerUp);
        textures.forEach((texture) => texture.dispose());
        shadowTexture.dispose();
        dustTexture.dispose();
        scene.traverse((object) => {
          if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
            object.geometry?.dispose();
            const materials = Array.isArray(object.material)
              ? object.material
              : [object.material];
            materials.forEach((material) => material.dispose());
          }
        });
        renderer.dispose();
      };
    })();

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);

  const product = PRODUCTS[active];
  const shade = SHADE_BY_ID[product.shadeId];

  return (
    <section
      id="volume"
      className="relative scroll-mt-24 overflow-hidden bg-bordeaux py-16 text-nacre md:py-24"
    >
      <div
        aria-hidden
        className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-cerise/30 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-or/10 blur-3xl"
      />
      <div className="shell relative grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
        <div className="order-2 lg:order-1">
          <h2 className="font-display text-[2.9rem] leading-[0.93] md:text-[4.2rem]">
            Quatre flacons,
            <span className="block italic text-poudre">une lumière de studio.</span>
          </h2>
          <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-nacre/75">
            Une mise en scène 3D réalisée à partir des photographies officielles
            des produits. Le packaging, les couleurs et le lettrage restent
            exactement ceux de la collection.
          </p>

          <div className="mt-7 rounded-[1.5rem] border border-nacre/15 bg-nacre/5 p-4 backdrop-blur-sm">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-[0.72rem] uppercase tracking-[0.12em] text-or">
                  Pièce sélectionnée
                </p>
                <h3 className="mt-1 font-display text-[1.8rem] leading-none">
                  {product.name}
                </h3>
                <p className="mt-1 text-[0.76rem] uppercase tracking-[0.1em] text-nacre/70">
                  {shade?.name} · {FINISH_LABELS[shade?.finish ?? "gloss"]}
                </p>
              </div>
              <span className="font-display text-[2rem] italic text-nacre/30">
                0{active + 1}
              </span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href={`/catalog?teinte=${product.shadeId}#${product.id}`}
                className="inline-flex min-h-11 items-center rounded-full border border-or/50 px-4 text-[0.72rem] uppercase tracking-[0.1em] text-or transition-colors hover:bg-or hover:text-bordeaux"
              >
                Découvrir
              </Link>
              <Link
                href="/try-on"
                className="inline-flex min-h-11 items-center rounded-full bg-nacre px-4 text-[0.72rem] uppercase tracking-[0.1em] text-bordeaux transition-colors hover:bg-poudre"
              >
                Essayer
              </Link>
            </div>
          </div>

          <div
            role="group"
            aria-label="Choisir un gloss dans la scène 3D"
            className="mt-5 grid grid-cols-4 gap-2"
          >
            {PRODUCTS.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(index)}
                aria-pressed={index === active}
                className={`rounded-xl border p-1.5 transition-colors ${
                  index === active
                    ? "border-or/80 bg-nacre/10"
                    : "border-nacre/15 hover:border-nacre/40"
                }`}
              >
                <span className="relative block aspect-[2/3] overflow-hidden rounded-lg bg-nacre/10">
                  <Image
                    src={`/products/cutouts/gloss-${index + 1}-full.png`}
                    alt={item.name}
                    fill
                    sizes="80px"
                    className="object-contain p-1"
                  />
                </span>
                <span className="mt-1 block truncate text-[0.72rem] uppercase tracking-[0.04em] text-nacre/75">
                  {item.name.replace("Gloss ", "")}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="relative order-1 lg:order-2">
          <div
            ref={stageRef}
            className="relative h-[23rem] w-full overflow-hidden rounded-[2rem] border border-nacre/15 bg-[radial-gradient(75%_70%_at_50%_42%,#9c3d59_0%,#70243f_55%,#4d132c_100%)] sm:h-[28rem] lg:h-[32rem]"
          >
            <div
              aria-hidden
              className="absolute inset-x-[12%] bottom-[12%] h-[14%] rounded-[50%] bg-noir-doux/25 blur-2xl"
            />
            <div className="pointer-events-none absolute left-5 top-5 z-10 rounded-full border border-nacre/20 bg-bordeaux/40 px-3 py-1.5 text-[0.72rem] uppercase tracking-[0.1em] text-nacre/75 backdrop-blur">
              Glisser pour tourner
            </div>

            {!ready && !failed ? (
              <div className="absolute inset-0 grid place-items-center">
                <Image
                  src={`/products/cutouts/gloss-${active + 1}-full.png`}
                  alt={product.name}
                  width={440}
                  height={900}
                  priority
                  className="h-[82%] w-auto object-contain opacity-80"
                />
              </div>
            ) : null}

            {failed ? (
              <div className="absolute inset-0 grid grid-cols-2 place-items-center gap-2 p-6">
                {PRODUCTS.map((item, index) => (
                  <Image
                    key={item.id}
                    src={`/products/cutouts/gloss-${index + 1}-full.png`}
                    alt={item.name}
                    width={440}
                    height={900}
                    className="max-h-[42%] w-auto object-contain"
                  />
                ))}
              </div>
            ) : (
              <canvas
                ref={canvasRef}
                aria-label="Scène 3D des quatre gloss ISALIPLS"
                className="relative z-[1] h-full w-full cursor-grab touch-pan-y"
              />
            )}

            <span className="pointer-events-none absolute bottom-4 right-4 z-10 text-[0.72rem] uppercase tracking-[0.1em] text-nacre/65">
              Photos officielles · rendu 3D
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
