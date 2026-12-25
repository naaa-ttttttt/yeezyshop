"use client";

import Link from "next/link";
import { RefObject, Suspense, useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Center, Resize, useGLTF } from "@react-three/drei";
import { Group, Mesh, MeshStandardMaterial } from "three";

import WaveLines from "./WaveLines";

import Floaters from "./Floaters";

const COLOR = "#d9d2c7";

// colors the shoe and turns it as the visitor scrolls
function Shoe({ section, cover }: { section: RefObject<HTMLElement | null>; cover: RefObject<HTMLDivElement | null> }) {
  const group = useRef<Group>(null);
  const { scene } = useGLTF("/models/shoe.glb");
  const width = useThree((state) => state.viewport.width);

  useEffect(() => {
    const material = new MeshStandardMaterial({ color: COLOR, roughness: 0.8 });
    scene.traverse((part) => {
      if (part instanceof Mesh) part.material = material;
    });
  }, [scene]);

  useFrame(() => {
    if (!section.current || !group.current) return;
    const box = section.current.getBoundingClientRect();
    const progress = Math.min(Math.max(-box.top / (box.height - window.innerHeight), 0), 1);
    if (cover.current) cover.current.style.translate = `0 ${-Math.min(progress / 0.25, 1) * 120}%`;
    group.current.rotation.set(Math.sin(progress * Math.PI) * 0.8, progress * Math.PI * 2, 0);
    group.current.position.y = Math.sin(performance.now() / 900) * 0.12;
    group.current.scale.setScalar(Math.min(1, width / 4) * (1 + 0.35 * Math.sin(progress * Math.PI * 2) ** 2));
    const title = document.getElementById("shoe-title");
    const text = ["Every angle.", "Look closer.", "Same-day Lagos."][Math.min(Math.floor(progress * 3), 2)];
    if (title && title.textContent !== text) {
      title.textContent = text;
      title.animate([{ opacity: 0, translate: "0 40px" }, { opacity: 1, translate: "0 0" }], 500);
    }
  });

  return (
    <group ref={group} scale={Math.min(1, width / 4)}>
      <Resize scale={3}>
        <Center>
          <primitive object={scene} />
        </Center>
      </Resize>
    </group>
  );
}

export default function Shoe3D() {
  const section = useRef<HTMLElement>(null);
  const cover = useRef<HTMLDivElement>(null);

  return (
    <section data-no-reveal ref={section} className="h-[300vh] border-b border-outline-variant bg-surface">
      <div className="sticky top-0 flex h-screen flex-col items-center justify-between overflow-hidden py-section">
        <WaveLines />
        <div ref={cover} className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center rounded-b-[50%] border-b-2 border-[#b8944f] bg-black font-display text-display-lg-mobile text-white lg:text-display-xl">YEEZYSHOP NG</div>
        <h2 id="shoe-title" className="font-display text-display-lg-mobile lg:text-display-xl">Every angle.</h2>
        <div className="relative min-h-0 w-full flex-1">
          <Canvas camera={{ position: [0, 0, 6], fov: 40 }} dpr={[1, 1.5]}>
            <ambientLight intensity={0.7} />
            <directionalLight position={[4, 5, 3]} intensity={1.8} />
            <Suspense fallback={null}>
              <Floaters />
              <Shoe section={section} cover={cover} />
            </Suspense>
          </Canvas>
        </div>
        <Link href="/shop" className="rounded-full bg-primary px-gutter-xl py-3 text-on-primary">Shop Now</Link>
      </div>
    </section>
  );
}
