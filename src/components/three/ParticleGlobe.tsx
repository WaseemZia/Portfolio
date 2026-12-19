"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { windowPointer } from "./pointer";
import { mulberry32 } from "./random";

type ShaderPoints = THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>;
type ShaderLines = THREE.LineSegments<THREE.BufferGeometry, THREE.ShaderMaterial>;

const pointVertex = /* glsl */ `
  uniform float uTime;
  uniform float uProgress;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform float uPulse;
  attribute vec3 aStart;
  attribute float aRand;
  varying float vFacing;
  varying float vRand;

  void main() {
    // Staggered assembly from a scattered cloud into the sphere.
    float t = clamp(uProgress * 1.4 - aRand * 0.4, 0.0, 1.0);
    t = 1.0 - pow(1.0 - t, 3.0);
    vec3 p = mix(aStart, position, t);

    // Gentle breathing ripple + pulse on interaction.
    float ripple = sin(position.y * 3.2 - uTime * 1.4 + aRand * 6.2831) * 0.014;
    p += normalize(position) * (ripple + uPulse * 0.09 * (0.4 + aRand));

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;

    vec3 n = normalize(normalMatrix * normalize(position));
    vFacing = n.z;
    vRand = aRand;
    gl_PointSize = uSize * uPixelRatio * (0.5 + aRand * 0.9) / -mv.z;
  }
`;

const pointFragment = /* glsl */ `
  uniform vec3 uBack;
  uniform vec3 uFront;
  uniform float uTime;
  varying float vFacing;
  varying float vRand;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.05, d);
    float front = smoothstep(-0.4, 0.7, vFacing);
    float twinkle = 0.7 + 0.3 * sin(uTime * 1.8 + vRand * 50.0);
    vec3 col = mix(uBack, uFront, front);
    gl_FragColor = vec4(col, a * mix(0.14, 1.0, front) * twinkle);
  }
`;

const arcVertex = /* glsl */ `
  attribute float aT;
  attribute float aSeed;
  varying float vT;
  varying float vSeed;
  void main() {
    vT = aT;
    vSeed = aSeed;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const arcFragment = /* glsl */ `
  uniform float uTime;
  uniform float uProgress;
  uniform vec3 uColor;
  varying float vT;
  varying float vSeed;
  void main() {
    float head = fract(uTime * (0.16 + vSeed * 0.1) + vSeed);
    float dist = vT - head;
    float trail = smoothstep(-0.22, 0.0, dist) * step(dist, 0.0);
    float alpha = (0.07 + trail * 0.85) * smoothstep(0.6, 1.0, uProgress);
    gl_FragColor = vec4(uColor, alpha);
  }
`;

function glowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, "rgba(90,140,255,0.55)");
  grd.addColorStop(0.35, "rgba(45,108,255,0.22)");
  grd.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}


export type GlobeProps = {
  count?: number;
  radius?: number;
  arcs?: number;
  /** Seconds before the particles start assembling. */
  delay?: number;
  /** Change this number to trigger a pulse (e.g. on tab change). */
  pulseKey?: number;
  position?: [number, number, number];
  tilt?: number;
};

export default function ParticleGlobe({
  count = 4200,
  radius = 1.6,
  arcs = 14,
  delay = 0.6,
  pulseKey = 0,
  position = [0, 0, 0],
  tilt = 0.32,
}: GlobeProps) {
  const group = useRef<THREE.Group>(null);
  const satellite = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<ShaderPoints>(null);
  const arcsRef = useRef<ShaderLines>(null);
  const dpr = useThree((s) => s.viewport.dpr);
  const startedAt = useRef<number | null>(null);

  const { points, arcGeo } = useMemo(() => {
    const rand = mulberry32(7);
    const pos: number[] = [];
    const start: number[] = [];
    const rnd: number[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    const total = Math.round(count * 1.6);

    for (let i = 0; i < total && pos.length / 3 < count; i++) {
      const y = 1 - (i / (total - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = golden * i;
      const x = Math.cos(th) * r;
      const z = Math.sin(th) * r;
      // Low-frequency field → clustered "landmass" pattern.
      const n =
        Math.sin(x * 3.1 + 1.7) * Math.sin(y * 2.6 + 0.4) * Math.sin(z * 2.9 + 2.1) +
        0.45 * Math.sin(x * 6.3 + z * 2.0) * Math.sin(y * 5.1 + 1.3);
      if (n < -0.08 && rand() > 0.28) continue;
      pos.push(x * radius, y * radius, z * radius);
      const dir = new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize();
      const dist = radius * (2.2 + rand() * 3.2);
      start.push(dir.x * dist, dir.y * dist, dir.z * dist);
      rnd.push(rand());
    }

    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("aStart", new THREE.Float32BufferAttribute(start, 3));
    g.setAttribute("aRand", new THREE.Float32BufferAttribute(rnd, 1));

    // Great-circle arcs lifted off the surface — "requests" crossing the globe.
    const aPos: number[] = [];
    const aT: number[] = [];
    const aSeed: number[] = [];
    const seg = 48;
    for (let k = 0; k < arcs; k++) {
      const a = new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize();
      const b = new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize();
      const angle = a.angleTo(b);
      const seed = rand();
      let prev: THREE.Vector3 | null = null;
      for (let s = 0; s <= seg; s++) {
        const t = s / seg;
        const v = new THREE.Vector3().copy(a).lerp(b, t).normalize();
        const lift = 1 + Math.sin(Math.PI * t) * (0.12 + angle * 0.12);
        v.multiplyScalar(radius * lift);
        if (prev) {
          aPos.push(prev.x, prev.y, prev.z, v.x, v.y, v.z);
          aT.push((s - 1) / seg, t);
          aSeed.push(seed, seed);
        }
        prev = v;
      }
    }
    const ag = new THREE.BufferGeometry();
    ag.setAttribute("position", new THREE.Float32BufferAttribute(aPos, 3));
    ag.setAttribute("aT", new THREE.Float32BufferAttribute(aT, 1));
    ag.setAttribute("aSeed", new THREE.Float32BufferAttribute(aSeed, 1));

    return { points: g, arcGeo: ag };
  }, [count, radius, arcs]);

  const pointMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: pointVertex,
        fragmentShader: pointFragment,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uProgress: { value: 0 },
          uSize: { value: 30 },
          uPixelRatio: { value: 1 },
          uPulse: { value: 0 },
          uBack: { value: new THREE.Color("#1b3a8a") },
          uFront: { value: new THREE.Color("#cfe1ff") },
        },
      }),
    [],
  );

  const arcMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: arcVertex,
        fragmentShader: arcFragment,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uProgress: { value: 0 },
          uColor: { value: new THREE.Color("#9cc4ff") },
        },
      }),
    [],
  );

  const glow = useMemo(() => {
    if (typeof document === "undefined") return null;
    return new THREE.SpriteMaterial({
      map: glowTexture(),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
  }, []);

  const ringGeo = useMemo(() => {
    const pts = new THREE.EllipseCurve(0, 0, radius * 1.42, radius * 1.42).getPoints(160);
    return new THREE.BufferGeometry().setFromPoints(pts.map((p) => new THREE.Vector3(p.x, p.y, 0)));
  }, [radius]);

  useEffect(() => {
    const m = pointsRef.current?.material;
    if (m) m.uniforms.uPixelRatio.value = dpr;
  }, [dpr]);

  useEffect(() => {
    const m = pointsRef.current?.material;
    if (m && pulseKey) m.uniforms.uPulse.value = 1;
  }, [pulseKey]);

  useEffect(
    () => () => {
      points.dispose();
      arcGeo.dispose();
      ringGeo.dispose();
      pointMat.dispose();
      arcMat.dispose();
      glow?.map?.dispose();
      glow?.dispose();
    },
    [points, arcGeo, ringGeo, pointMat, arcMat, glow],
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (startedAt.current === null) startedAt.current = t;
    const progress = Math.min(1, Math.max(0, (t - startedAt.current - delay) / 2.6));

    const pm = pointsRef.current?.material;
    if (pm) {
      pm.uniforms.uTime.value = t;
      pm.uniforms.uProgress.value = progress;
      pm.uniforms.uPulse.value *= 0.94;
    }
    const am = arcsRef.current?.material;
    if (am) {
      am.uniforms.uTime.value = t;
      am.uniforms.uProgress.value = progress;
    }

    const g = group.current;
    if (g) {
      g.rotation.y += delta * 0.09;
      g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, tilt + windowPointer.y * 0.18, 0.04);
      g.position.x = THREE.MathUtils.lerp(g.position.x, position[0] + windowPointer.x * 0.12, 0.04);
    }
    if (satellite.current) {
      const a = t * 0.55;
      satellite.current.position.set(Math.cos(a) * radius * 1.42, Math.sin(a) * radius * 1.42, 0);
    }
  });

  return (
    <group position={position}>
      {glow && <sprite material={glow} scale={[radius * 4.4, radius * 4.4, 1]} position={[0, 0, -0.5]} />}
      <group ref={group}>
        <points ref={pointsRef} geometry={points} material={pointMat} />
        <lineSegments ref={arcsRef} geometry={arcGeo} material={arcMat} />
      </group>
      {/* Orbit rings */}
      <group rotation={[1.2, 0.25, 0.3]}>
        <lineLoop geometry={ringGeo}>
          <lineBasicMaterial color="#8fb5ff" transparent opacity={0.22} />
        </lineLoop>
        <mesh ref={satellite}>
          <sphereGeometry args={[0.035, 16, 16]} />
          <meshBasicMaterial color="#d8e6ff" />
        </mesh>
      </group>
      <group rotation={[1.45, -0.5, -0.2]} scale={1.12}>
        <lineLoop geometry={ringGeo}>
          <lineBasicMaterial color="#5f8cff" transparent opacity={0.12} />
        </lineLoop>
      </group>
    </group>
  );
}
