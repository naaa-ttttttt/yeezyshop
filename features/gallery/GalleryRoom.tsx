"use client";

import Bulbs from "./Bulbs";
import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Image, MeshReflectorMaterial } from "@react-three/drei";
import { BackSide, MathUtils } from "three";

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
const UNIT_COUNT = 12;
const SHELF_HEIGHTS = [0.8, 2.4];

function ShelfUnit({ index }: { index: number }) {
  const angle = (index / UNIT_COUNT) * Math.PI * 2;
  const distance = ROOM_RADIUS - 0.35;

  return (
    <group
      position={[Math.sin(angle) * distance, 0, -Math.cos(angle) * distance]}
      rotation={[0, -angle, 0]}
    >
      {SHELF_HEIGHTS.map((height, row) => (
        <group key={height} position={[0, height, 0]}>
          <mesh>
            <boxGeometry args={[2.6, 0.08, 0.6]} />
            <meshStandardMaterial color="#c9b99f" />
          </mesh>
          <Image
            url={PHOTOS[(index * 2 + row) % PHOTOS.length]}
            scale={[1.5, 1.1]}
            position={[0, 0.6, 0.05]}
          />
        </group>
      ))}
    </group>
  );
}

function Room() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[ROOM_RADIUS, 64]} />
        <MeshReflectorMaterial
          color="#d9d9d9"
          resolution={512}
          blur={[300, 100]}
          mixBlur={1}
          mixStrength={2}
          mirror={0.5}
          roughness={0.8}
        />
      </mesh>

      <mesh position={[0, ROOM_HEIGHT / 2, 0]}>
        <cylinderGeometry args={[ROOM_RADIUS, ROOM_RADIUS, ROOM_HEIGHT, 64, 1, true]} />
        <meshStandardMaterial color="#f4f2ee" side={BackSide} />
      </mesh>

      <mesh position={[0, ROOM_HEIGHT, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3, ROOM_RADIUS, 64]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0, ROOM_HEIGHT, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[3, 64]} />
        <meshBasicMaterial color="#fff6e8" />
      </mesh>

      {Array.from({ length: UNIT_COUNT }, (_, index) => (
        <ShelfUnit key={index} index={index} />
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

    drift.current += delta * 0.04;
    scroll.current = MathUtils.damp(scroll.current, progress, 2, delta);

    const angle = drift.current + scroll.current * Math.PI;
    camera.position.set(Math.sin(angle) * 2, 1.9, -Math.cos(angle) * 2);
    camera.lookAt(
      Math.sin(angle + 0.35) * ROOM_RADIUS,
      1.8,
      -Math.cos(angle + 0.35) * ROOM_RADIUS,
    );
  });

  return null;
}

export default function GalleryRoom() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10">
      <Canvas camera={{ fov: 60 }} dpr={[1, 1.5]}>
        <ambientLight intensity={1} />
        <pointLight position={[0, 4.5, 0]} intensity={120} />
        <Suspense fallback={null}>
          <Room />
        </Suspense>
        <Bulbs />
        <WalkingCamera />
      </Canvas>
    </div>
  );
}
