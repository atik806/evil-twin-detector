"use client";

import { useEffect, useRef } from "react";

import type { SceneHandle, SceneOptions } from "./scene";

type Props = {
  mode: SceneOptions["mode"];
  className?: string;
  /** Gives the scene when it is ready, and null when it is gone. */
  onScene?: (scene: SceneHandle | null) => void;
  onScanning?: (scanning: boolean) => void;
  onPlace?: SceneOptions["onPlace"];
};

/**
 * Loads Three.js only after the page is shown, so the text never waits for it.
 * If the browser has no WebGL, the page simply stays without the animation.
 */
export function Canvas3D({ mode, className, onScene, onScanning, onPlace }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const events = useRef({ onScene, onScanning, onPlace });

  useEffect(() => {
    events.current = { onScene, onScanning, onPlace };
  });

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let scene: SceneHandle | null = null;
    let stopped = false;
    const notify = (value: SceneHandle | null) => events.current.onScene?.(value);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const start = async () => {
      try {
        const { createScene } = await import("./scene");
        if (stopped) return;
        scene?.dispose();
        scene = createScene(element, {
          mode,
          still: motion.matches,
          onScanning: (value) => events.current.onScanning?.(value),
          onPlace: (points) => events.current.onPlace?.(points),
        });
        element.dataset.ready = "yes";
        notify(scene);
      } catch {
        element.dataset.ready = "no";
      }
    };
    void start();
    motion.addEventListener("change", start);

    return () => {
      stopped = true;
      motion.removeEventListener("change", start);
      scene?.dispose();
      notify(null);
    };
  }, [mode]);

  return <div ref={host} className={`canvas3d ${className ?? ""}`} />;
}
