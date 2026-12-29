"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshReflectorMaterial, useTexture } from "@react-three/drei";
import { DoubleSide } from "three";
import { PHOTOS } from "./photos";

const R = 11; // room radius
const H = 5.5; // wall height
const DOORS = [0, 1, 2].map((i) => (i / 3) * Math.PI * 2);
const GAP = 0.14; // half the width of a door, in radians
const WALL = "#ece7de";

type Spot = [number, number, number];

// a point on a circle
const around = (angle: number, radius: number, y: number): Spot => [
  Math.sin(angle) * radius,
  y,
  Math.cos(angle) * radius,
];

// walks the camera in a circle; scrolling moves it further
function Walk() {
  useFrame(({ camera, clock }) => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const angle = (calm ? 0 : clock.elapsedTime * 0.07) + window.scrollY * 0.0008;
    camera.position.set(...around(angle, 3.5, 2.1));
    camera.lookAt(...around(angle + 0.9, R, 1.9));
  });
  return null;
}

function Arc({ from, length, y, height }: { from: number; length: number; y: number; height: number }) {
  return (
    <mesh position={[0, y, 0]}>
      <cylinderGeometry args={[R, R, height, 48, 1, true, from, length]} />
      <meshStandardMaterial color={WALL} side={DoubleSide} />
    </mesh>
  );
}

function Picture({ src }: { src: string }) {
  const map = useTexture(src);
  const image = map.image as { width: number; height: number };
  const ratio = image.width / image.height;
  const size: [number, number] = ratio > 1.4 ? [2.2, 2.2 / ratio] : [1.6 * ratio, 1.6];
  return (
    <mesh position={[0, 0, 0.07]}>
      <planeGeometry args={size} />
      <meshBasicMaterial map={map} />
    </mesh>
  );
}

function Frame({ angle, radius, src }: { angle: number; radius: number; src?: string }) {
  return (
    <group position={around(angle, radius, 2.3)} rotation={[0, angle + Math.PI, 0]}>
      <mesh>
        <boxGeometry args={[2.4, 1.8, 0.1]} />
        <meshStandardMaterial color="#2b211b" />
      </mesh>
      {src && (
        <Suspense fallback={null}>
          <Picture src={src} />
        </Suspense>
      )}
    </group>
  );
}

function Chandelier({ position }: { position: Spot }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.8, 0]}>
        <boxGeometry args={[0.04, 1.1, 0.04]} />
        <meshStandardMaterial color="#8a6d3b" />
      </mesh>
      {[{ radius: 0.9, y: 0 }, { radius: 0.5, y: 0.35 }].map((ring) => (
        <group key={ring.radius} position={[0, ring.y, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[ring.radius, 0.03, 8, 48]} />
            <meshStandardMaterial color="#b8924f" metalness={0.6} roughness={0.3} />
          </mesh>
          {Array.from({ length: 10 }, (_, i) => (
            <mesh key={i} position={around((i / 10) * Math.PI * 2, ring.radius, 0.1)}>
              <sphereGeometry args={[0.07, 10, 10]} />
              <meshBasicMaterial color="#fff1c9" />
            </mesh>
          ))}
        </group>
      ))}
      <pointLight color="#ffe7bd" intensity={20} distance={14} />
    </group>
  );
}

function Room() {
  const photo = (n: number) => (PHOTOS.length ? PHOTOS[n % PHOTOS.length] : undefined);
  const segment = (Math.PI * 2) / 3;
  return (
    <group>
      {DOORS.map((door, d) => (
        <group key={door}>
          <Arc from={door - GAP} length={GAP * 2} y={H / 2} height={H} />
          <Frame angle={door} radius={R - 0.15} src={photo(d)} />
          <Arc from={door + GAP} length={segment - GAP * 2} y={H / 2} height={H} />
          {[1, 2, 3].map((n) => (
            <Frame key={n} angle={door + (n * segment) / 4} radius={R - 0.15} src={photo(d * 3 + n)} />
          ))}
          <Chandelier position={around(door + segment / 2, 6, 4.1)} />
        </group>
      ))}

      {/* ceiling and its round light */}
      <mesh position={[0, H, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[R + 4, 96]} />
        <meshBasicMaterial color="#e4dfd6" />
      </mesh>
      <mesh position={[0, H - 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[3.5, 64]} />
        <meshBasicMaterial color="#fffaf0" />
      </mesh>

      {/* round sofa seat */}
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[1.5, 1.5, 0.6, 48]} />
        <meshStandardMaterial color="#9c6b48" roughness={0.95} />
      </mesh>

      {/* glossy floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[R + 4, 96]} />
        <MeshReflectorMaterial resolution={512} blur={[300, 100]} mixBlur={1} mixStrength={0.7} mirror={0.5} color="#cfc6ba" />
      </mesh>
    </group>
  );
}

export default function BuildingTour() {
  if (usePathname() !== "/") return null;

  return (
    <div className="pointer-events-none fixed inset-0 -z-10">
      <Canvas flat dpr={[1, 1.25]} camera={{ fov: 62 }}>
        <ambientLight intensity={1.6} />
        <Room />
        <Walk />
      </Canvas>
    </div>
  );
}
