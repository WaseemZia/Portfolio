"use client";

import { Canvas, type CanvasProps } from "@react-three/fiber";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useMotionPref } from "@/components/providers";
import { cn } from "@/lib/cn";

/**
 * WebGL canvas that only animates while it is on screen and motion is not
 * paused. Off-screen or paused, it renders on demand (a still frame), so
 * several 3D scenes on one page stay cheap.
 */
export default function SceneCanvas({
  children,
  className,
  camera,
}: {
  children: ReactNode;
  className?: string;
  camera?: CanvasProps["camera"];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [ready, setReady] = useState(false);
  const { paused } = useMotionPref();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "200px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn("transition-opacity duration-[1400ms] ease-out", ready ? "opacity-100" : "opacity-0", className)}
      aria-hidden="true"
    >
      <Canvas
        frameloop={inView && !paused ? "always" : "demand"}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={camera ?? { position: [0, 0, 6], fov: 40 }}
        onCreated={() => setReady(true)}
        style={{ pointerEvents: "none" }}
      >
        {children}
      </Canvas>
    </div>
  );
}
