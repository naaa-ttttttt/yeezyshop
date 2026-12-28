"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Image, MeshReflectorMaterial } from "@react-three/drei";
import { BackSide, CanvasTexture, MathUtils, SRGBColorSpace, type Texture } from "three";
import Bulbs from "./Bulbs";

const PHOTOS = [
  "yeezy-boost-350-v2-salt",
  "yeezy-boost-350-v2-onyx",
  "yeezy-boost-350-v2-bone",
  "yeezy-700-v3-azael-2023",
  "yeezy-boost-700-wave-runner",
  "yeezy-foam-runner-ochre",
  "yeezy-500-blush-2024",
  "yeezy-boost-350-v2-slate",
].map((name) => `/images/products/${name}.jpeg`);

const ROOM_RADIUS = 10;
const ROOM_HEIGHT = 5;
const DISPLAY_COUNT = 12;

function makeSoftCircle(rgb: string) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const pen = canvas.getContext("2d")!;
  const fade = pen.createRadialGradient(128, 128, 0, 128, 128, 128);
  fade.addColorStop(0, `rgba(${rgb}, 1)`);
  fade.addColorStop(1, `rgba(${rgb}, 0)`);
  pen.fillStyle = fade;
  pen.fillRect(0, 0, 256, 256);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

function Display({ index, glow, shadow }: { index: number; glow: Texture; shadow: Texture }) {
  const angle = (index / DISPLAY_COUNT) * Math.PI * 2;
  const distance = ROOM_RADIUS - 0.3;

  return (
    <group
      position={[Math.sin(angle) * distance, 0, -Math.cos(angle) * distance]}
      rotation={[0, -angle, 0]}
    >
      <mesh position={[0, 3, -0.02]}>
        <planeGeometry args={[3.6, 4]} />
        <meshBasicMaterial map={glow} transparent opacity={0.9} depthWrite={false} />
      </mesh>
      <mesh position={[0, 1.05, 0]}>
        <planeGeometry args={[2.8, 0.7]} />
        <meshBasicMaterial map={shadow} transparent opacity={0.35} depthWrite={false} />
      </mesh>
      <mesh position={[0, 2.2, 0.04]}>
        <boxGeometry args={[1.9, 1.6, 0.06]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <Image url={PHOTOS[index % PHOTOS.length]} scale={[1.7, 1.4]} position={[0, 2.2, 0.08]} />
      <mesh position={[0, 1.2, 0.2]}>
        <boxGeometry args={[2.1, 0.07, 0.45]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}

function Room() {
  const glow = useMemo(() => makeSoftCircle("255, 250, 238"), []);
  const shadow = useMemo(() => makeSoftCircle("40, 30, 20"), []);

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[ROOM_RADIUS, 96]} />
        <MeshReflectorMaterial
          color="#c9c4bc"
          resolution={512}
          blur={[400, 120]}
          mixBlur={1}
          mixStrength={1.2}
          mirror={0.7}
          roughness={0.6}
        />
      </mesh>

      <mesh position={[0, ROOM_HEIGHT / 2, 0]}>
        <cylinderGeometry args={[ROOM_RADIUS, ROOM_RADIUS, ROOM_HEIGHT, 96, 1, true]} />
        <meshStandardMaterial color="#e6e2db" roughness={0.95} side={BackSide} />
      </mesh>

      <mesh position={[0, ROOM_HEIGHT, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.5, ROOM_RADIUS, 96]} />
        <meshStandardMaterial color="#efece7" />
      </mesh>
      <mesh position={[0, ROOM_HEIGHT, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[3.5, 96]} />
        <meshBasicMaterial color="#fffdf8" />
      </mesh>
      <mesh position={[0, ROOM_HEIGHT - 0.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[8, 0.04, 8, 96]} />
        <meshBasicMaterial color="#1c1c1c" />
      </mesh>

      {Array.from({ length: DISPLAY_COUNT }, (_, index) => (
        <Display key={index} index={index} glow={glow} shadow={shadow} />
      ))}
    </group>
  );
}

function WalkingCamera() {
  const drift = useRef(0);
  const scroll = useRef(0);

  useFrame(({ camera }, delta) => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? window.scrollY / scrollable : 0;

    drift.current += delta * 0.03;
    scroll.current = MathUtils.damp(scroll.current, progress, 2, delta);

    const angle = drift.current + scroll.current * Math.PI * 1.5;
    camera.position.set(Math.sin(angle) * 4, 1.8, -Math.cos(angle) * 4);
    camera.lookAt(
      Math.sin(angle + 0.8) * ROOM_RADIUS,
      2,
      -Math.cos(angle + 0.8) * ROOM_RADIUS,
    );
  });

  return null;
}

export default function GalleryRoom() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10">
      <Canvas flat camera={{ fov: 60 }} dpr={[1, 1.5]}>
        <hemisphereLight args={["#ffffff", "#d8d2c8", 2.3]} />
        <pointLight position={[0, 4.5, 0]} intensity={40} />
        <Suspense fallback={null}>
          <Room />
        </Suspense>
        <Bulbs />
        <WalkingCamera />
      </Canvas>
    </div>
  );
}
