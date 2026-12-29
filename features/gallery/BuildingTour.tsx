"use client";

import { Suspense, useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import PedestalSlides from "./PedestalSlides";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, MeshReflectorMaterial, useTexture } from "@react-three/drei";
import { CanvasTexture, DoubleSide, MathUtils, MultiplyBlending, RepeatWrapping, SRGBColorSpace, Vector3 } from "three";

const SPEED = 1.1; // walking pace, metres per second
const R = 11; // room radius
const H = 5.5; // wall height
const DOOR = -Math.PI * 0.6; // direction of the archway from the first room
const BACK = DOOR + Math.PI; // the same archway, seen from the second room
const GAP = 0.3; // half the archway width, in radians

const IDLE_SECONDS = 60; // wait before the tour starts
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

function Walk({ request, onMode, wanted, onViewing }: {
  request: RefObject<"next" | "back" | null>; onMode: (mode: Mode) => void;
  wanted: RefObject<boolean>; onViewing: (viewing: boolean) => void;
}) {
  const state = useRef({
    mode: "start" as Mode, slideWait: 0, blend: 1, viewing: false, idle: 0, tour: false, wait: 0, visited: 0, angle: 0, two: BACK, todo: 0, facing: 1, lead: 0, pause: 0, steps: 0,
    path: [] as Spot[], walked: 0, position: [4.5, 2.1, -7] as Spot, look: new Vector3(0, 2.1, R),
  });

  // turn scrolling and swiping into distance still to walk (+ forward, - back)
  useEffect(() => {
    const s = state.current;
    let touch: Touch | null = null;
    let lastScroll = window.scrollY;
    const add = (amount: number) => {
      if (s.viewing || (s.mode !== "one" && s.mode !== "two")) return;
      s.todo = MathUtils.clamp(s.todo + amount, -0.15, 0.15);
    };
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) add(e.deltaX * 0.0016);
      else if (s.mode === "two") add(e.deltaY * 0.0016);
    };
    const scroll = () => {
      const moved = window.scrollY - lastScroll;
      lastScroll = window.scrollY;
      if (s.mode === "one") add((moved / (window.innerHeight * 3)) * Math.PI);
    };
    const begin = (e: TouchEvent) => (touch = e.touches[0]);
    const move = (e: TouchEvent) => {
      if (!touch) return;
      const x = e.touches[0].clientX - touch.clientX;
      const y = e.touches[0].clientY - touch.clientY;
      if (Math.abs(x) > Math.abs(y)) add(-x * 0.004);
      else if (s.mode === "two") add(-y * 0.004);
      touch = e.touches[0];
    };

    window.addEventListener("wheel", wheel, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("touchstart", begin, { passive: true });
    window.addEventListener("touchmove", move, { passive: true });
    return () => {
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("touchstart", begin);
      window.removeEventListener("touchmove", move);
    };
  }, []);

  useEffect(() => {
    const stopTour = () => {
      const s = state.current;
      s.idle = 0;
      if (!s.tour) return;
      s.tour = false;
      s.todo = 0;
    };
    const events = ["pointerdown", "wheel", "touchstart", "touchmove", "keydown"];
    events.forEach((name) => window.addEventListener(name, stopTour, { passive: true }));
    return () => events.forEach((name) => window.removeEventListener(name, stopTour));
  }, []);

  useFrame(({ camera, size }, delta) => {
    const s = state.current;
    const dt = MathUtils.clamp(delta, 0.001, 0.05);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phone = size.width < size.height;
    const close = phone ? 6.5 : 6;
    const wallRadius = phone ? 6.5 : 8.4;

    const setMode = (mode: Mode) => {
      s.mode = mode;
      s.todo = 0;
      onMode(mode);
    };
    const travel = (mode: Mode, points: Spot[]) => {
      s.path = points;
      s.walked = 0;
      setMode(mode);
    };
    // walk part of what is left, and return the new place on the wall
    const stroll = (angle: number) => {
      const limit = ((s.tour ? 1.4 : SPEED) * dt) / wallRadius;
      const step = MathUtils.clamp(s.todo * 5 * dt, -limit, limit);
      s.todo -= step;
      if (Math.abs(s.todo) < 0.002) s.todo = 0;
      if (Math.abs(step) > 0.0002) s.facing = Math.sign(step);
      const walking = MathUtils.clamp((Math.abs(step) / limit) * 2, 0, 1);
      s.lead = MathUtils.damp(s.lead, -s.facing * 0.4 * walking, 3, dt);
      return angle - step;
    };

    const inRoom = s.mode === "two" || (s.mode === "one" && window.scrollY < window.innerHeight * 3);
    if (inRoom) s.idle += dt;
    if (!calm && !s.viewing && !s.tour && inRoom && s.idle >= IDLE_SECONDS) {
      s.tour = true;
      s.visited = 0;
      s.wait = 0;
      s.todo = 0;
    }
    const reading = s.mode === "two" && s.pause > 0; // still looking at the sign
    if (s.tour && inRoom && !reading && Math.abs(s.todo) < 0.01) {
      const pictures = s.mode === "two" ? STORY_AT : FIRST_AT;
      s.wait -= dt;
      if (s.wait <= 0) {
        s.wait = 2;
        if (s.visited < pictures.length) {
          const here = s.mode === "two" ? s.two : s.angle;
          const full = Math.PI * 2;
          const ahead = pictures.map((a) => (((here - a) % full) + full) % full);
          s.todo = Math.min(...ahead.filter((d) => d > 0.1));
          s.visited += 1;
        } else {
          request.current = s.mode === "two" ? "back" : "next";
          s.visited = 0;
        }
      }
    }

    if (s.mode === "start" && !s.path.length) {
      s.position = [0, 2.1, phone ? 4.2 : 3.2];
      s.path = [s.position, around(0, close)];
    }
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
      if (!(s.mode === "start" && wanted.current)) s.walked = calm ? total : Math.min(total, s.walked + SPEED * ease * dt);
      position = along(s.path, s.walked);
      if (s.mode === "going") look = around(DOOR, R, 2.1, SECOND);
      if (s.mode === "back") look = around(DOOR, R + 3);
      if (s.walked >= total) {
        s.lead = 0;
        if (s.mode === "going") {
          s.two = BACK;
          s.pause = 4; // time to read the sign
          setMode("two");
        } else {
          if (s.mode === "back") {
            s.angle = DOOR;
            delete document.documentElement.dataset.story;
          }
          setMode("one");
        }
      }
    } else if (s.mode === "one") {
      s.angle = stroll(s.angle);
      const away = MathUtils.clamp(Math.abs(s.angle) / 0.5, 0, 1);
      position = around(s.angle, MathUtils.lerp(close, wallRadius, away));
      look = around(s.angle + s.lead, R);
    } else {
      s.pause = s.todo ? 0 : Math.max(0, s.pause - dt);
      s.two = stroll(s.two);
      position = around(s.two, wallRadius, 2.1, SECOND);
      look = s.pause ? around(DOOR, R, 2.1, SECOND) : around(s.two + s.lead, R, 2.1, SECOND);
    }

    // footsteps follow the distance walked
    const moved = Math.hypot(position[0] - s.position[0], position[2] - s.position[2]);
    s.position = position;
    s.steps += moved;
    const pace = calm || phone ? 0 : Math.min(1, moved / dt / SPEED);
    const phase = (s.steps / 0.75) * Math.PI;

    // quick when you are in control, gentle on the guided walks
    const turn = s.mode === "one" || s.mode === "two" ? 5 : 1.8;
    s.look.x = MathUtils.damp(s.look.x, look[0], turn, dt);
    s.look.z = MathUtils.damp(s.look.z, look[2], turn, dt);
    camera.position.set(position[0], 2.1 + (Math.abs(Math.sin(phase)) - 0.5) * 0.045 * pace, position[2]);
    camera.lookAt(s.look);
    camera.translateX(Math.sin(phase) * 0.02 * pace);

    // shoe first, then the logo
    if (s.mode === "start") s.slideWait += dt;
    if (s.mode === "start" && s.slideWait >= 4) wanted.current = false;
    const viewing = wanted.current === true && (s.mode === "start" || s.mode === "one");
    if (viewing !== s.viewing) {
      s.viewing = viewing;
      s.todo = 0;
      onViewing(viewing);
    }
    s.blend = calm ? Number(viewing) : MathUtils.damp(s.blend, Number(viewing), 1.8, dt);
    if (s.blend > 0.001) {
      const d = phone ? 4.2 : 3.2; // distance from the pedestal
      const x = MathUtils.lerp(position[0], 0, s.blend);
      const z = MathUtils.lerp(position[2], d, s.blend);
      const from = Math.atan2(s.look.x - position[0], s.look.z - position[2]);
      const turnBy = Math.atan2(Math.sin(Math.PI - from), Math.cos(Math.PI - from));
      const yaw = from + turnBy * s.blend;
      camera.position.set(x, 2.1, z);
      camera.lookAt(x + Math.sin(yaw) * d, MathUtils.lerp(2.1, 1.1, s.blend), z + Math.cos(yaw) * d);
    }
  });
  return null;
}

function Words({ title, lines, y, width }: { title: string; lines: string[]; y: number; width: number }) {
  const size = useThree((state) => state.size);
  const phone = size.width < size.height;
  // on a phone: shorter lines, and never wider than the screen can see
  const rows = phone ? lines.flatMap((line) => line.split(/(?<=,) | · /)) : lines;
  const fitted = phone ? Math.min(width, (4.3 * size.width) / size.height) : width;
  const tall = 220 + rows.length * 100;

  const map = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = tall;
    const pen = canvas.getContext("2d")!;
    pen.textAlign = "center";
    pen.fillStyle = "#3b2a20";
    let titleSize = 120;
    do {
      pen.font = `bold ${titleSize}px Georgia, serif`;
      titleSize -= 4;
    } while (pen.measureText(title).width > 1040 && titleSize > 40);
    pen.fillText(title, 600, 140);
    pen.fillStyle = "#6f4227";
    pen.font = `bold ${phone ? 72 : 52}px Georgia, serif`;
    rows.forEach((row, i) => pen.fillText(row, 600, 260 + i * 100, 1140));
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    return texture;
  }, [title, rows.join(), phone, tall]);

  return (
    <mesh position={[0, y, 0]}>
      <planeGeometry key={`${fitted}-${tall}`} args={[fitted, (fitted * tall) / 1200]} />
      <meshBasicMaterial key={map.uuid} map={map} transparent toneMapped={false} />
    </mesh>
  );
}

function Logo() {
  const map = useTexture("/images/logo.png");
  const image = map.image as { width: number; height: number };
  return (
    <mesh position={[0, 3.3, 0]}>
      <planeGeometry args={[1.4, (1.4 * image.height) / image.width]} />
      <meshBasicMaterial map={map} transparent toneMapped={false} blending={MultiplyBlending} premultipliedAlpha />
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
        <meshBasicMaterial map={map} toneMapped={false} />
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
      <pointLight color="#ffe7bd" intensity={45} distance={16} />
    </group>
  );
}

function makePaintGrain() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const pen = canvas.getContext("2d")!;
  pen.fillStyle = "rgb(128,128,128)";
  pen.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2500; i++) {
    const shade = 115 + Math.random() * 26;
    pen.fillStyle = `rgb(${shade},${shade},${shade})`;
    pen.fillRect(Math.random() * 256, Math.random() * 256, 2, 4 + Math.random() * 10);
  }
  const texture = new CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.repeat.set(24, 3);
  return texture;
}

// one round room with an open archway in its wall
function Room({ centre, door, wall, photos, angles }: { centre: Spot; door: number; wall: string; photos: string[]; angles: number[] }) {
  const grain = useMemo(makePaintGrain, []);
  const paint = <meshStandardMaterial color={wall} side={DoubleSide} roughness={0.38} bumpMap={grain} bumpScale={0.6} />;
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
      <mesh position={[0, 0.12, 0]}>
        <cylinderGeometry args={[R - 0.04, R - 0.04, 0.24, 128, 1, true, door + GAP, Math.PI * 2 - GAP * 2]} />
        <meshStandardMaterial color="#5a4030" roughness={0.45} side={DoubleSide} />
      </mesh>
      <mesh position={[0, H - 0.12, 0]}>
        <cylinderGeometry args={[R - 0.06, R - 0.06, 0.24, 128, 1, true]} />
        <meshStandardMaterial color="#f7f2e8" roughness={0.4} side={DoubleSide} />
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
        <meshStandardMaterial color="#e4dfd6" emissive="#e4dfd6" emissiveIntensity={0.25} />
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
  const [phone] = useState(() => typeof window !== "undefined" && window.innerWidth < window.innerHeight);
  const [mode, setMode] = useState<Mode>("start");
  const [near, setNear] = useState(true);
  const request = useRef<"next" | "back" | null>(null);
  const wanted = useRef(true);
  const [viewing, setViewing] = useState(false);

  useEffect(() => {
    const check = () => setNear(window.scrollY < window.innerHeight * 3);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => {
      window.removeEventListener("scroll", check);
      delete document.documentElement.dataset.story;
      setMode("start");
      setViewing(false);
      wanted.current = true;
    };
  }, [home]);

  if (!home) return null;

  return (
    <>
      <div className="pointer-events-none fixed inset-0 -z-10">
        <Canvas dpr={[1, phone ? 1.75 : 1.25]} camera={{ fov: 62 }}>
          <ambientLight intensity={0.35} />
          <hemisphereLight args={["#fff6e8", "#7a6450", 1.3]} />
          <Environment resolution={128} frames={1} environmentIntensity={0.5}>
            <Lightformer intensity={2} position={[0, 5, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[6, 6, 1]} />
            <Lightformer intensity={1} position={[6, 3, 0]} rotation={[0, -Math.PI / 2, 0]} scale={[2, 4, 1]} />
          </Environment>
          <Room centre={[0, 0, 0]} door={DOOR} wall="#ece7de" photos={FIRST} angles={FIRST_AT} />
          <Room centre={SECOND} door={BACK} wall="#e3d3c1" photos={STORY} angles={STORY_AT} />
          <Archway />
          <group position={around(0, R - 0.7, 0)} rotation={[0, Math.PI, 0]}>
            <Suspense fallback={null}><Logo /></Suspense>
            <Words title="YEEZYSHOP NG" lines={["YE'S SIGNATURE STYLE, DELIVERED.", "+234 905 685 5608 · yeezyshop7@gmail.com"]} y={1.6} width={4.6} />
          </group>
          <group position={around(DOOR, R - 0.7, 0, SECOND)} rotation={[0, DOOR + Math.PI, 0]}>
            <Words title="OUR STORY" lines={[]} y={2.4} width={5} />
          </group>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[SECOND[0] / 2, 0, SECOND[2] / 2]}>
            <planeGeometry args={[60, 60]} />
            {phone ? <meshStandardMaterial color="#cfc6ba" roughness={0.25} /> : <MeshReflectorMaterial resolution={512} blur={[300, 100]} mixBlur={1} mixStrength={0.7} mirror={0.5} color="#cfc6ba" />}
          </mesh>
          <PedestalSlides active={viewing} phone={phone} />
          <Walk request={request} onMode={setMode} wanted={wanted} onViewing={setViewing} />
        </Canvas>
      </div>
      {!viewing && (mode === "two" || (mode === "one" && near)) && (
        <button type="button" onClick={() => (request.current = mode === "two" ? "back" : "next")}
          className="fixed bottom-24 left-4 z-50 rounded-full bg-white px-5 py-3 text-sm font-semibold text-neutral-900 shadow-lg">
          {mode === "two" ? "← Back" : "Next room →"}
        </button>
      )}
      {near && (mode === "start" || mode === "one") && (
        <div className="fixed inset-x-4 bottom-44 z-50 mx-auto max-w-sm rounded-2xl bg-white/90 p-4 text-center text-neutral-900 shadow-lg">
          <p className="font-semibold">Yeezy Slides · ₦45,000</p>
          <div className="mt-2 flex justify-center gap-2">
            <Link href="/shop" className="rounded-full bg-neutral-900 px-5 py-2 text-sm font-semibold text-white">Shop Now</Link>
            {viewing && <button type="button" onClick={() => (wanted.current = false)} className="rounded-full border border-neutral-900 px-5 py-2 text-sm">Look around</button>}
          </div>
          <p className="mt-2 text-[10px]">3D “Yeezy Slides” by Patrick Matthew (black) and Coop2wavvy (green), CC BY 4.0</p>
        </div>
      )}
      {!viewing && near && mode === "one" && (
        <button type="button" onClick={() => (wanted.current = true)} className="fixed bottom-24 right-4 z-50 rounded-full bg-white px-5 py-3 text-sm font-semibold text-neutral-900 shadow-lg">View slides</button>
      )}
    </>
  );
}
