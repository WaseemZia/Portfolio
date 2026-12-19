"use client";

import SceneCanvas from "./SceneCanvas";
import ParticleGlobe, { type GlobeProps } from "./ParticleGlobe";

/* Feather the canvas edges so the glow and orbit lines never show a hard rectangle. */
const feather = "[mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,black_62%,transparent_100%)]";

export default function GlobeCanvas({ className, camZ = 6, ...props }: GlobeProps & { className?: string; camZ?: number }) {
  return (
    <SceneCanvas className={`${feather} ${className ?? ""}`} camera={{ position: [0, 0, camZ], fov: 40 }}>
      <ParticleGlobe {...props} />
    </SceneCanvas>
  );
}
