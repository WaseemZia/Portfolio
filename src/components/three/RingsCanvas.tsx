"use client";

import SceneCanvas from "./SceneCanvas";
import ChromeRings from "./ChromeRings";

export default function RingsCanvas({ className }: { className?: string }) {
  return (
    <SceneCanvas className={className} camera={{ position: [0, 0, 6.2], fov: 38 }}>
      <ChromeRings />
    </SceneCanvas>
  );
}
