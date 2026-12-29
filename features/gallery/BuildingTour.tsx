"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { usePathname } from "next/navigation";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshReflectorMaterial, useTexture } from "@react-three/drei";
import { CanvasTexture, DoubleSide, MathUtils, SRGBColorSpace } from "three";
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

// faces the walls: sideways input turns the view
function Walk() {
  const target = useRef(0); // where you asked to look
  const angle = useRef(0); // where the camera is now
  const intro = useRef(0); // 0 = far, 1 = close

  useEffect(() => {
    const atRoom = () => window.scrollY < window.innerHeight / 2;
    const turn = (amount: number, e: Event) => {
      target.current -= amount;
      e.preventDefault();
      e.stopPropagation();
    };

    const wheel = (e: WheelEvent) => {
      const side = e.shiftKey ? e.deltaX || e.deltaY : e.deltaX;
      if (atRoom() && (e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY))) turn(side * 0.0016, e);
    };

    let last: { x: number; y: number } | null = null;
    const down = (e: PointerEvent) => {
      if (atRoom()) last = { x: e.clientX, y: e.clientY };
    };
    const move = (e: PointerEvent) => {
      if (!last) return;
      const dx = e.clientX - last.x;
      const dy = e.clientY - last.y;
      last = { x: e.clientX, y: e.clientY };
      if (Math.abs(dx) > Math.abs(dy)) target.current += dx * 0.004;
    };
    const up = () => (last = null);

    const key = (e: KeyboardEvent) => {
      if (!atRoom()) return;
      if (e.key === "ArrowRight") turn(0.3, e);
      if (e.key === "ArrowLeft") turn(-0.3, e);
    };

    window.addEventListener("wheel", wheel, { passive: false, capture: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("wheel", wheel, { capture: true });
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      window.removeEventListener("keydown", key);
    };
  }, []);

  useFrame(({ camera, size }, delta) => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    intro.current = calm ? 1 : Math.min(1, intro.current + delta / 2.5);
    angle.current = MathUtils.damp(angle.current, target.current, 5, delta);

    const close = size.width < size.height ? 2 : 6; // stay further back on phones
    const radius = close * (1 - Math.pow(1 - intro.current, 3));
    camera.position.set(...around(angle.current, radius, 2.1));
    camera.lookAt(...around(angle.current, R, 2.1));
  });
  return null;
}

// the first wall: logo and company details
function LogoWall() {
  const logo = useTexture("/images/logo.png");
  const image = logo.image as { width: number; height: number };

  const words = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 420;
    const pen = canvas.getContext("2d")!;
    pen.textAlign = "center";
    pen.fillStyle = "#3b2a20";
    pen.font = "bold 120px Georgia, serif";
    pen.fillText("YEEZYSHOP NG", 600, 130);
    pen.font = "46px Georgia, serif";
    pen.fillText("Curated in Lagos · Authentic Yeezy archive", 600, 250);
    pen.fillText("+234 905 685 5608 · yeezyshop7@gmail.com", 600, 340);
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    return texture;
  }, []);

  return (
    <group position={around(0, R - 0.15, 2.1)} rotation={[0, Math.PI, 0]}>
      <mesh position={[0, 0.95, 0]}>
        <planeGeometry args={[1.5, (1.5 * image.height) / image.width]} />
        <meshBasicMaterial map={logo} transparent />
      </mesh>
      <mesh position={[0, -0.55, 0]}>
        <planeGeometry args={[4.6, 1.61]} />
        <meshBasicMaterial map={words} transparent />
      </mesh>
    </group>
  );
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
          {d === 0 ? (
            <Suspense fallback={null}><LogoWall /></Suspense>
          ) : (
            <Frame angle={door} radius={R - 0.15} src={photo(d)} />
          )}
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
