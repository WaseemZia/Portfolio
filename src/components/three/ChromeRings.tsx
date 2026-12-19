"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { windowPointer } from "./pointer";
import { mulberry32 } from "./random";

/** Procedural studio reflections — no HDR file to download. */
function StudioEnvironment() {
  const get = useThree((s) => s.get);
  useEffect(() => {
    const { gl, scene, size } = get();
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const env = pmrem.fromScene(room, 0.035).texture;
    // The environment pass renders off-screen; make sure the main viewport
    // is restored to the canvas size afterwards.
    gl.setRenderTarget(null);
    gl.setViewport(0, 0, size.width, size.height);
    gl.setScissorTest(false);
    scene.environment = env;
    scene.environmentIntensity = 0.9;
    return () => {
      scene.environment = null;
      env.dispose();
      pmrem.dispose();
      room.dispose?.();
    };
  }, [get]);
  return null;
}

function Dust({ count = 260 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const geo = useMemo(() => {
    const rand = mulberry32(11);
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (rand() - 0.5) * 9;
      p[i * 3 + 1] = (rand() - 0.5) * 7;
      p[i * 3 + 2] = (rand() - 0.5) * 5 - 1;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(p, 3));
    return g;
  }, [count]);

  useEffect(() => () => geo.dispose(), [geo]);

  useFrame((_, delta) => {
    const attr = geo.getAttribute("position") as THREE.BufferAttribute;
    for (let i = 0; i < count; i++) {
      let y = attr.getY(i) + delta * 0.06;
      if (y > 3.5) y = -3.5;
      attr.setY(i, y);
    }
    attr.needsUpdate = true;
    if (ref.current) ref.current.rotation.y += delta * 0.01;
  });

  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial color="#b9d0ff" size={0.022} sizeAttenuation transparent opacity={0.55} depthWrite={false} />
    </points>
  );
}

export default function ChromeRings() {
  const group = useRef<THREE.Group>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const startedAt = useRef<number | null>(null);

  const torus = useMemo(() => new THREE.TorusGeometry(1, 0.085, 48, 220), []);
  const material = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#b7c8ea"),
        metalness: 1,
        roughness: 0.13,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        envMapIntensity: 1.25,
      }),
    [],
  );
  useEffect(
    () => () => {
      torus.dispose();
      material.dispose();
    },
    [torus, material],
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (startedAt.current === null) startedAt.current = t;
    const intro = Math.min(1, (t - startedAt.current) / 2.2);
    const ease = 1 - Math.pow(1 - intro, 3);
    const g = group.current;
    if (g) {
      g.rotation.y = t * 0.22 + windowPointer.x * 0.35 + (1 - ease) * 1.6;
      g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -0.12 + windowPointer.y * 0.15, 0.05);
      g.position.y = Math.sin(t * 0.7) * 0.08;
      g.scale.setScalar(0.75 + ease * 0.25);
    }
    if (ringB.current) ringB.current.rotation.z = Math.sin(t * 0.4) * 0.12;
  });

  return (
    <>
      <StudioEnvironment />
      <ambientLight intensity={0.15} />
      <directionalLight position={[-3, 2, -2]} intensity={3.2} color="#4f7dff" />
      <directionalLight position={[3, 3, 4]} intensity={1.4} color="#dbe7ff" />
      <pointLight position={[0, -2.6, 1.5]} intensity={6} distance={6} color="#3f74ff" />
      <group ref={group}>
        <mesh geometry={torus} material={material} position={[0, 0.62, 0]} />
        <mesh ref={ringB} geometry={torus} material={material} position={[0, -0.62, 0]} rotation={[0, Math.PI / 2, 0]} />
      </group>
      <Dust />
    </>
  );
}
