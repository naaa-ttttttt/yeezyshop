"use client";

import { Suspense, useEffect, useMemo, useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import { ContactShadows, Html, useGLTF } from "@react-three/drei";
import { Box3, Group, Vector3 } from "three";

const MODELS = ["/models/slide-black.glb", "/models/slide-green.glb"];
const SECONDS_EACH = 2;

// loads one colour, resizes it and centres it
function SlideModel({ url, size }: { url: string; size: number }) {
  const { scene } = useGLTF(url);
  const model = useMemo(() => scene.clone(), [scene]);
  const fit = useMemo(() => {
    const box = new Box3().setFromObject(model);
    const dims = box.getSize(new Vector3());
    const centre = box.getCenter(new Vector3());
    const scale = size / Math.max(dims.x, dims.y, dims.z);
    const position: [number, number, number] = [-centre.x * scale, -box.min.y * scale, -centre.z * scale];
    return { scale, position };
  }, [model, size]);

  return (
    <group position={fit.position} scale={fit.scale}>
      <primitive object={model} />
    </group>
  );
}

// spins slowly; dragging sideways spins it by hand
function Spinner({ active, children }: { active: boolean; children: ReactNode }) {
  const ref = useRef<Group>(null);
  const drag = useRef({ x: null as number | null, push: 0 });

  useEffect(() => {
    if (!active) return;
    const d = drag.current;
    const down = (e: PointerEvent) => (d.x = e.clientX);
    const move = (e: PointerEvent) => {
      if (d.x === null) return;
      d.push += (e.clientX - d.x) * 0.01;
      d.x = e.clientX;
    };
    const up = () => (d.x = null);
    const before = document.body.style.touchAction;
    document.body.style.touchAction = "pan-y";
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      d.x = null;
      document.body.style.touchAction = before;
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [active]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    const d = drag.current;
    ref.current.rotation.y += (d.x === null ? delta * 0.4 : 0) + d.push;
    d.push = 0;
  });

  return <group ref={ref}>{children}</group>;
}

export default function PedestalSlides({ active, phone }: { active: boolean; phone: boolean }) {
  const colours = useRef<(Group | null)[]>([]);
  const timer = useRef(0);
  const shown = useRef(0);

  // black, then green, then black again
  useFrame((_, delta) => {
    timer.current = active ? timer.current + delta : 0;
    if (timer.current >= SECONDS_EACH) {
      timer.current = 0;
      shown.current = (shown.current + 1) % MODELS.length;
    }
    colours.current.forEach((group, i) => {
      if (group) group.visible = i === shown.current;
    });
  });

  return (
    <group>
      <group position={[0, 0.95, 0]} rotation={[0.2, 0, 0]}>
        <Spinner active={active}>
          {MODELS.map((url, i) => (
            <group key={url} ref={(group) => { colours.current[i] = group; }}>
              <Suspense fallback={i === 0 ? <Html center><img src="/images/gallery/slides-glow.png" alt="Yeezy Slide" className="w-56 max-w-none rounded-xl" /></Html> : null}>
                <SlideModel url={url} size={phone ? 1.8 : 2.2} />
              </Suspense>
            </group>
          ))}
        </Spinner>
      </group>
      <spotLight position={[0, 5, 0]} angle={0.45} penumbra={0.8} intensity={40} color="#fff4e0" />
      <pointLight position={[0, 0.75, 0]} intensity={3} distance={3} color="#ffd9a0" />
      <ContactShadows position={[0, 0.61, 0]} scale={3} far={1.5} blur={2.5} opacity={0.55} resolution={256} />
    </group>
  );
}

MODELS.forEach((url) => useGLTF.preload(url));
