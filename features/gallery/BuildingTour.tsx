"use client";

import { Suspense, useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { usePathname } from "next/navigation";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshReflectorMaterial, useTexture } from "@react-three/drei";
import { CanvasTexture, DoubleSide, MathUtils, SRGBColorSpace, Vector3 } from "three";

const SPEED = 1.1; // walking pace, metres per second
const R = 11; // room radius
const H = 5.5; // wall height
const DOOR = -Math.PI * 0.6; // direction of the archway from the first room
const BACK = DOOR + Math.PI; // the same archway, seen from the second room
const GAP = 0.3; // half the archway width, in radians

const g = (name: string) => `/images/gallery/${name}`;
const l = (name: string) => `/images/lookbook/${name}.jpg`;
const FIRST = [g("shipment-warehouse.jpg"), g("worn-salt.jpg"), g("pure-in-hand.jpg"), g("all-colours.jpg"), g("desert-and-glow.jpg"), g("slides-glow.png"), g("slides-marble.png"), g("slides-orange.png")];
const STORY = ["/images/store/media-1.jpeg", "/images/store/media-2.jpeg", l("orders-packed"), l("orders-stacks"), l("orders-bags"), l("orders-rows"), l("orders-mirror"), g("shipment-boxes.jpg")];
const FIRST_AT = [0.65, 1.3, 1.95, 2.6, 3.25, 3.9, 5.0, 5.55];
const STORY_AT = [0.65, 1.3, 1.95, 2.5, 3.8, 4.35, 5.0, 5.65].map((a) => DOOR + a);

type Spot = [number, number, number];
type Mode = "start" | "one" | "going" | "two" | "back";
const around = (angle: number, radius: number, y = 2.1, centre: Spot = [0, 0, 0]): Spot =>
  [centre[0] + Math.sin(angle) * radius, y, centre[2] + Math.cos(angle) * radius];
const SECOND = around(DOOR, R * 2, 0); // centre of the second room

// a point some metres along a path
function along(points: Spot[], distance: number): Spot {
  for (let i = 1; i < points.length; i++) {
    const [a, b] = [points[i - 1], points[i]];
    const part = Math.hypot(b[0] - a[0], b[2] - a[2]);
    if (distance <= part) {
      const t = part ? distance / part : 1;
      return [MathUtils.lerp(a[0], b[0], t), 2.1, MathUtils.lerp(a[2], b[2], t)];
    }
    distance -= part;
  }
  return points[points.length - 1];
}
const lengthOf = (points: Spot[]) =>
  points.slice(1).reduce((sum, b, i) => sum + Math.hypot(b[0] - points[i][0], b[2] - points[i][2]), 0);

function Walk({ request, onMode }: { request: RefObject<"next" | "back" | null>; onMode: (mode: Mode) => void }) {
  const drag = useRef(0);
  const state = useRef({
    mode: "start" as Mode, angle: 0, two: BACK, seen: 0, pause: 0, steps: 0, lead: 0, side: -1,
    path: [] as Spot[], walked: 0, position: [4.5, 2.1, -7] as Spot, look: new Vector3(0, 2.1, R),
  });

  // sideways input (and any scroll in the second room) only listens
  useEffect(() => {
    let x: number | null = null;
    const wheel = (e: WheelEvent) => {
      const sideways = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      if (sideways || state.current.mode === "two") drag.current -= (sideways ? e.deltaX : e.deltaY) * 0.0016;
    };
    const down = (e: PointerEvent) => (x = e.clientX);
    const move = (e: PointerEvent) => {
      if (x === null) return;
      drag.current += (e.clientX - x) * 0.004;
      x = e.clientX;
    };
    const up = () => (x = null);
    const events = [["wheel", wheel], ["pointerdown", down], ["pointermove", move], ["pointerup", up], ["pointercancel", up]] as const;
    events.forEach(([name, fn]) => window.addEventListener(name, fn as EventListener, { passive: true }));
    return () => events.forEach(([name, fn]) => window.removeEventListener(name, fn as EventListener));
  }, []);

  useFrame(({ camera, size }, delta) => {
    const s = state.current;
    const dt = MathUtils.clamp(delta, 0.001, 0.05);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phone = size.width < size.height;
    const close = phone ? 2 : 6;
    const wallRadius = phone ? 6.5 : 8.4;

    const setMode = (mode: Mode) => {
      s.mode = mode;
      onMode(mode);
    };
    const travel = (mode: Mode, points: Spot[]) => {
      s.path = points;
      s.walked = 0;
      setMode(mode);
    };

    if (s.mode === "start" && !s.path.length) s.path = [s.position, around(0, close)];
    if (request.current === "next" && s.mode === "one") {
      document.documentElement.dataset.story = "on";
      window.scrollTo(0, 0);
      travel("going", [s.position, around(DOOR, R - 3), around(BACK, wallRadius, 2.1, SECOND)]);
    }
    if (request.current === "back" && s.mode === "two") {
      travel("back", [s.position, around(BACK, wallRadius, 2.1, SECOND), around(DOOR, wallRadius)]);
    }
    request.current = null;

    let position = s.position;
    let look: Spot = around(0, R);

    if (s.mode === "start" || s.mode === "going" || s.mode === "back") {
      const total = lengthOf(s.path);
      // ease into the first steps and out of the last ones
      const ease = MathUtils.clamp(Math.min(s.walked, total - s.walked) / 1.5, 0.25, 1);
      s.walked = calm ? total : Math.min(total, s.walked + SPEED * ease * dt);
      position = along(s.path, s.walked);
      if (s.mode === "going") look = around(DOOR, R, 2.1, SECOND);
      if (s.mode === "back") look = around(DOOR, R + 3);
      if (s.walked >= total) {
        if (s.mode === "going") {
          s.two = BACK;
          s.pause = 4; // time to read the sign
          s.lead = 0;
          s.seen = drag.current;
          setMode("two");
        } else {
          if (s.mode === "back") {
            s.angle = DOOR;
            drag.current = DOOR;
            delete document.documentElement.dataset.story;
          }
          setMode("one");
        }
      }
    } else if (s.mode === "one") {
      const goal = drag.current - (window.scrollY / (window.innerHeight * 3)) * Math.PI;
      const step = MathUtils.damp(s.angle, goal, 1.6, dt) - s.angle;
      const limit = (SPEED * dt) / wallRadius;
      const turned = MathUtils.clamp(step, -limit, limit);
      s.angle += turned;
      const walking = MathUtils.clamp(Math.abs(s.angle) / 0.5, 0, 1);
      if (Math.abs(turned) > 0.0004) s.side = Math.sign(turned);
      s.lead = MathUtils.damp(s.lead, s.side * 0.42 * walking, 1.5, dt);
      position = around(s.angle, MathUtils.lerp(close, wallRadius, walking));
      look = around(s.angle + s.lead, R);
    } else {
      s.pause = Math.max(0, s.pause - dt);
      const limit = (SPEED * dt) / wallRadius;
      const pushed = MathUtils.clamp(drag.current - s.seen, -limit, limit);
      s.seen = drag.current;
      s.two += s.pause || calm ? pushed : pushed - limit;
      if (!s.pause) s.lead = MathUtils.damp(s.lead, -0.42, 1.2, dt);
      position = around(s.two, wallRadius, 2.1, SECOND);
      look = s.pause ? around(DOOR, R, 2.1, SECOND) : around(s.two + s.lead, R, 2.1, SECOND);
    }

    // footsteps follow the distance walked
    const moved = Math.hypot(position[0] - s.position[0], position[2] - s.position[2]);
    s.position = position;
    s.steps += moved;
    const pace = calm ? 0 : Math.min(1, moved / dt / SPEED);
    const phase = (s.steps / 0.75) * Math.PI;

    // turn the head gently
    s.look.x = MathUtils.damp(s.look.x, look[0], 1.8, dt);
    s.look.z = MathUtils.damp(s.look.z, look[2], 1.8, dt);
    camera.position.set(position[0], 2.1 + (Math.abs(Math.sin(phase)) - 0.5) * 0.045 * pace, position[2]);
    camera.lookAt(s.look);
    camera.translateX(Math.sin(phase) * 0.02 * pace);
  });
  return null;
}

function Words({ title, lines, y, width }: { title: string; lines: string[]; y: number; width: number }) {
  const map = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 520;
    const pen = canvas.getContext("2d")!;
    pen.textAlign = "center";
    pen.fillStyle = "#3b2a20";
    pen.font = "bold 120px Georgia, serif";
    pen.fillText(title, 600, 140, 1160);
    pen.fillStyle = "#6f4227";
    pen.font = "bold 52px Georgia, serif";
    lines.forEach((line, i) => pen.fillText(line, 600, 260 + i * 100, 1160));
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    return texture;
  }, [title, lines.join()]);

  return (
    <mesh position={[0, y, 0]}>
      <planeGeometry args={[width, (width * 520) / 1200]} />
      <meshBasicMaterial map={map} transparent />
    </mesh>
  );
}

function Logo() {
  const map = useTexture("/images/logo.png");
  const image = map.image as { width: number; height: number };
  return (
    <mesh position={[0, 3.3, 0]}>
      <planeGeometry args={[1.4, (1.4 * image.height) / image.width]} />
      <meshBasicMaterial map={map} transparent />
    </mesh>
  );
}

function Framed({ src }: { src: string }) {
  const map = useTexture(src);
  const image = map.image as { width: number; height: number };
  const ratio = image.width / image.height;
  const w = ratio > 1.3 ? 2.3 : 1.8 * ratio;
  const h = w / ratio;
  return (
    <group>
      <mesh>
        <boxGeometry args={[w + 0.5, h + 0.5, 0.1]} />
        <meshStandardMaterial color="#b48a4a" metalness={0.5} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0, 0.05]}>
        <boxGeometry args={[w + 0.3, h + 0.3, 0.04]} />
        <meshStandardMaterial color="#f6f0e3" />
      </mesh>
      <mesh position={[0, 0, 0.08]}>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial map={map} />
      </mesh>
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
      <pointLight color="#ffe7bd" intensity={24} distance={16} />
    </group>
  );
}

// one round room with an open archway in its wall
function Room({ centre, door, wall, photos, angles }: { centre: Spot; door: number; wall: string; photos: string[]; angles: number[] }) {
  const paint = <meshStandardMaterial color={wall} side={DoubleSide} />;
  return (
    <group position={centre}>
      <mesh position={[0, H / 2, 0]}>
        <cylinderGeometry args={[R, R, H, 128, 1, true, door + GAP, Math.PI * 2 - GAP * 2]} />
        {paint}
      </mesh>
      <mesh position={[0, 4.75, 0]}>
        <cylinderGeometry args={[R, R, 1.5, 24, 1, true, door - GAP, GAP * 2]} />
        {paint}
      </mesh>
      {angles.map((angle, i) => (
        <group key={angle} position={around(angle, R - 0.15, 2.3)} rotation={[0, angle + Math.PI, 0]}>
          <Suspense fallback={null}><Framed src={photos[i]} /></Suspense>
        </group>
      ))}
      <Chandelier position={around(door + 2, 5.5, 4.1)} />
      <Chandelier position={around(door - 2, 5.5, 4.1)} />
      <mesh position={[0, H, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[R, 96]} />
        <meshBasicMaterial color="#e4dfd6" />
      </mesh>
      <mesh position={[0, H - 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[3.5, 64]} />
        <meshBasicMaterial color="#fffaf0" />
      </mesh>
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[1.5, 1.5, 0.6, 48]} />
        <meshStandardMaterial color="#9c6b48" roughness={0.95} />
      </mesh>
    </group>
  );
}

// joins the two rooms
function Archway() {
  const width = 2 * R * Math.sin(GAP);
  return (
    <group position={around(DOOR, R, 0)} rotation={[0, DOOR, 0]}>
      {[-1, 1].map((side) => (
        <mesh key={side} position={[(side * width) / 2, 2, 0]}>
          <boxGeometry args={[0.25, 4, 1.2]} />
          <meshStandardMaterial color="#cfc3b0" />
        </mesh>
      ))}
      <mesh position={[0, 4.05, 0]}>
        <boxGeometry args={[width + 0.25, 0.15, 1.2]} />
        <meshStandardMaterial color="#cfc3b0" />
      </mesh>
    </group>
  );
}

export default function BuildingTour() {
  const home = usePathname() === "/";
  const [mode, setMode] = useState<Mode>("start");
  const [near, setNear] = useState(true);
  const request = useRef<"next" | "back" | null>(null);

  useEffect(() => {
    const check = () => setNear(window.scrollY < window.innerHeight * 3);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => {
      window.removeEventListener("scroll", check);
      delete document.documentElement.dataset.story;
      setMode("start");
    };
  }, [home]);

  if (!home) return null;

  return (
    <>
      <div className="pointer-events-none fixed inset-0 -z-10">
        <Canvas flat dpr={[1, 1.25]} camera={{ fov: 62 }}>
          <ambientLight intensity={1.6} />
          <Room centre={[0, 0, 0]} door={DOOR} wall="#ece7de" photos={FIRST} angles={FIRST_AT} />
          <Room centre={SECOND} door={BACK} wall="#e3d3c1" photos={STORY} angles={STORY_AT} />
          <Archway />
          <group position={around(0, R - 0.15, 0)} rotation={[0, Math.PI, 0]}>
            <Suspense fallback={null}><Logo /></Suspense>
            <Words title="YEEZYSHOP NG" lines={["YE'S SIGNATURE STYLE, DELIVERED.", "+234 905 685 5608 · yeezyshop7@gmail.com"]} y={1.6} width={4.6} />
          </group>
          <group position={around(DOOR, R - 0.15, 0, SECOND)} rotation={[0, DOOR + Math.PI, 0]}>
            <Words title="OUR STORY" lines={[]} y={2.4} width={5} />
          </group>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[SECOND[0] / 2, 0, SECOND[2] / 2]}>
            <planeGeometry args={[60, 60]} />
            <MeshReflectorMaterial resolution={512} blur={[300, 100]} mixBlur={1} mixStrength={0.7} mirror={0.5} color="#cfc6ba" />
          </mesh>
          <Walk request={request} onMode={setMode} />
        </Canvas>
      </div>
      {(mode === "two" || (mode === "one" && near)) && (
        <button type="button" onClick={() => (request.current = mode === "two" ? "back" : "next")}
          className="fixed bottom-24 left-4 z-50 rounded-full bg-white px-5 py-3 text-sm font-semibold text-neutral-900 shadow-lg">
          {mode === "two" ? "← Back" : "Next room →"}
        </button>
      )}
    </>
  );
}
