"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshReflectorMaterial, useTexture } from "@react-three/drei";
import { BackSide } from "three";

// add your photos in public/gallery, then list them here: "/gallery/one.jpg"
const IMAGES: string[] = [];
const WALL = 11;

// position on the circle
const around = (angle: number, radius: number, y: number): [number, number, number] => [
  Math.sin(angle) * radius,
  y,
  Math.cos(angle) * radius,
];

// circles the camera slowly around the seat
function Walk() {
  useFrame(({ camera, clock }) => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const angle = calm ? 0 : clock.elapsedTime * 0.06;
    camera.position.set(...around(angle, 7.5, 2));
    camera.lookAt(0, 1.7, 0);
  });
  return null;
}

function Photo({ src }: { src: string }) {
  const map = useTexture(src);
  return <meshBasicMaterial map={map} />;
}

// one picture with its soft light and label
function Frame({ angle, src }: { angle: number; src?: string }) {
  return (
    <group position={around(angle, WALL - 0.15, 2.3)} rotation={[0, angle + Math.PI, 0]}>
      <mesh position={[0, 0.5, -0.04]} scale={[1.5, 2, 1]}>
        <circleGeometry args={[1, 48]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.35} />
      </mesh>
      <mesh>
        <planeGeometry args={[1.8, 1.4]} />
        {src ? <Photo src={src} /> : <meshBasicMaterial color="#b9a898" />}
      </mesh>
      <mesh position={[1.25, -0.4, 0]}>
        <planeGeometry args={[0.45, 0.25]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}

function Room() {
  return (
    <>
      {/* curved wall */}
      <mesh position={[0, 2.75, 0]}>
        <cylinderGeometry args={[WALL, WALL, 5.5, 128, 1, true]} />
        <meshStandardMaterial color="#e8e5df" side={BackSide} />
      </mesh>

      {/* ceiling and its round light */}
      <mesh position={[0, 5.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[WALL, 96]} />
        <meshBasicMaterial color="#dedad3" />
      </mesh>
      <mesh position={[0, 5.48, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[4.5, 96]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>

      {/* black light track and lamps */}
      <mesh position={[0, 5.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[8, 0.035, 8, 160]} />
        <meshBasicMaterial color="#1a1a1a" />
      </mesh>
      {Array.from({ length: 20 }, (_, i) => (
        <mesh key={i} position={around((i / 20) * Math.PI * 2, 8, 4.95)}>
          <cylinderGeometry args={[0.08, 0.12, 0.28, 12]} />
          <meshBasicMaterial color="#1a1a1a" />
        </mesh>
      ))}

      {/* pictures, leaving one place for the door */}
      {Array.from({ length: 11 }, (_, i) => (
        <Frame key={i} angle={((i + 1) / 12) * Math.PI * 2} src={IMAGES.length ? IMAGES[i % IMAGES.length] : undefined} />
      ))}

      {/* door and exit sign */}
      <mesh position={[0, 1.6, WALL - 0.15]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[1.6, 3.2]} />
        <meshBasicMaterial color="#c9c6c0" />
      </mesh>
      <mesh position={[0, 3.5, WALL - 0.15]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[0.8, 0.3]} />
        <meshBasicMaterial color="#1f9d55" />
      </mesh>

      {/* round sofa seat */}
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[1.2, 1.2, 0.3, 64]} />
        <meshStandardMaterial color="#8d8278" />
      </mesh>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[1.6, 1.6, 0.4, 64]} />
        <meshStandardMaterial color="#b7a48e" roughness={0.95} />
      </mesh>

      {/* glossy floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[WALL, 96]} />
        <MeshReflectorMaterial resolution={512} blur={[300, 100]} mixBlur={1} mixStrength={0.8} mirror={0.6} color="#d6d2cc" />
      </mesh>
    </>
  );
}

export default function ShowRoom() {
  if (usePathname() !== "/") return null;

  return (
    <div className="pointer-events-none fixed inset-0 -z-10">
      <Canvas flat dpr={[1, 1.5]} camera={{ fov: 60 }}>
        <ambientLight intensity={2} />
        <directionalLight position={[3, 5, 2]} intensity={0.8} />
        <Suspense fallback={null}>
          <Room />
        </Suspense>
        <Walk />
      </Canvas>
    </div>
  );
}
