"use client";

import { useEffect, useRef } from "react";

type HotSpot = {
  pitch: number;
  yaw: number;
  target: string;
  text: string;
};

type Scene = {
  id: string;
  title: string;
  image: string;
  initialYaw?: number;
  initialPitch?: number;
  ambience?: string;
  hotSpots?: HotSpot[];
};

export default function PanoramaViewer({ scenes }: { scenes: Scene[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<any>(null);

  useEffect(() => {
    if (!containerRef.current || scenes.length === 0) return;

    let cancelled = false;

    const init = async () => {
      // Load pannellum assets
      if (!document.querySelector("link[data-pannellum]")) {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href =
          "https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.css";
        link.setAttribute("data-pannellum", "true");
        document.head.appendChild(link);
      }

      if (!(window as any).pannellum) {
        await new Promise<void>((resolve) => {
          const s = document.createElement("script");
          s.src =
            "https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.js";
          s.onload = () => resolve();
          document.body.appendChild(s);
        });
      }

      if (cancelled || !containerRef.current) return;

      containerRef.current.innerHTML = "";

      const pannellum = (window as any).pannellum;

      const sceneConfig: any = {};

      scenes.forEach((scene) => {
        sceneConfig[scene.id] = {
          type: "equirectangular",
          panorama: scene.image,
          yaw: scene.initialYaw ?? 0,
          pitch: scene.initialPitch ?? 0,
          hotSpots: scene.hotSpots?.map((hs) => ({
            pitch: hs.pitch,
            yaw: hs.yaw,
            type: "scene",
            sceneId: hs.target,
            cssClass: "custom-hotspot",

            createTooltipFunc: (el: HTMLDivElement) => {
              el.innerHTML = "";

              el.style.position = "absolute";
              el.style.width = "40px";
              el.style.height = "40px";
              el.style.transform = "translate(-50%, -100%)";
              el.style.pointerEvents = "auto";

              // ICON (ANIMATED)
              const icon = document.createElement("div");
              icon.className = "hotspot-icon";
              el.appendChild(icon);

              // LABEL
              const label = document.createElement("div");
              label.className = "pnlm-hotspot-label";
              label.textContent = hs.text;
              el.appendChild(label);

              // hover
              el.addEventListener("mouseenter", () => {
                label.style.opacity = "1";
              });
              el.addEventListener("mouseleave", () => {
                label.style.opacity = "0";
              });
            },
          })),
        };
      });

      viewerRef.current = pannellum.viewer(containerRef.current, {
        default: {
          firstScene: scenes[0].id,
          autoLoad: true,
          showZoomCtrl: true,
          showFullscreenCtrl: true,
        },
        scenes: sceneConfig,
      });
    };

    init();

    return () => {
      cancelled = true;
      viewerRef.current?.destroy?.();
      viewerRef.current = null;
    };
  }, [scenes]);

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: "600px",
        background: "#000",
        borderRadius: 16,
        overflow: "hidden",
      }}
    />
  );
}
