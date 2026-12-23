"use client";

import { RefObject, Suspense, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import type { Group } from "three";

const PHOTOS = ["glow-green", "resin", "slate-grey", "ochre", "azure", "soot"].map(
  (name) => `/images/products/${name}.jpeg`,
);
const STEP = (Math.PI * 2) / PHOTOS.length;
const RADIUS = 3;

// places the photos in a ring and turns it as the visitor scrolls
function Ring({ section }: { section: RefObject<HTMLElement | null> }) {
  const group = useRef<Group>(null);
  const textures = useTexture(PHOTOS);
  const screenWidth = useThree((state) => state.viewport.width);
  const scale = Math.min(1, screenWidth / 5);

  useFrame(() => {
    if (!section.current || !group.current) return;
    const box = section.current.getBoundingClientRect();
    const distance = box.height - window.innerHeight;
    const progress = Math.min(Math.max(-box.top / distance, 0), 1);
    group.current.rotation.y = -progress * STEP * (PHOTOS.length - 1);
  });

  return (
    <group ref={group} scale={scale}>
      {textures.map((texture, i) => {
        const image = texture.image as HTMLImageElement;
        const height = 2.2 * (image.height / image.width);
        const angle = i * STEP;
        return (
          <mesh
            key={PHOTOS[i]}
            position={[Math.sin(angle) * RADIUS, 0, Math.cos(angle) * RADIUS]}
            rotation={[0, angle, 0]}
          >
            <planeGeometry args={[2.2, height]} />
            <meshBasicMaterial map={texture} toneMapped={false} />
          </mesh>
        );
      })}
    </group>
  );
}

export default function Shoe3D() {
  const section = useRef<HTMLElement>(null);

  return (
    <section ref={section} className="h-[300vh] border-b border-outline-variant">
      <div className="sticky top-0 h-screen">
        <Canvas camera={{ position: [0, 0, 7], fov: 40 }} dpr={[1, 1.5]}>
          <Suspense fallback={null}>
            <Ring section={section} />
          </Suspense>
        </Canvas>
      </div>
    </section>
  );
}
