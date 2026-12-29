"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// x and y: position in %, w: width in vw, speed: how far it travels
const PHOTOS = [
  { file: "slides-glow.png", x: 4, y: 8, w: 22, speed: 1.4 },
  { file: "3d.jpg", x: 70, y: 5, w: 18, speed: 0.6 },
  { file: "slide-ochre.png", x: 78, y: 52, w: 20, speed: 1.6 },
  { file: "slides-marble.png", x: 12, y: 60, w: 18, speed: 0.8 },
  { file: "slide-cutout.png", x: 40, y: 2, w: 16, speed: 1 },
  { file: "slides-orange.png", x: 46, y: 70, w: 17, speed: 1.3 },
  { file: "3d-edited.jpg", x: 28, y: 34, w: 12, speed: 0.4 },
];

export default function FlyingPhotos() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-photo]", root.current).forEach((photo, i) => {
        const travel = PHOTOS[i].speed * 250; // pixels
        const tilt = i % 2 === 0 ? 8 : -8; // every other one leans the other way
        gsap.fromTo(
          photo,
          { y: travel, rotation: -tilt },
          {
            y: -travel,
            rotation: tilt,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 1 },
          },
        );
      });
    });

    return () => media.revert();
  }, []);

  return (
    <section ref={root} className="relative grid grid-cols-2 gap-4 overflow-hidden p-4 motion-safe:block motion-safe:h-screen">
      <h2 className="col-span-2 text-center font-display text-5xl font-bold md:text-7xl motion-safe:absolute motion-safe:inset-x-0 motion-safe:top-1/2 motion-safe:z-10 motion-safe:-translate-y-1/2">
        From our shelves
      </h2>
      {PHOTOS.map((p) => (
        <div
          key={p.file}
          data-photo
          style={{ left: `${p.x}%`, top: `${p.y}%`, "--w": `${p.w}vw` } as React.CSSProperties}
          className="motion-safe:absolute motion-safe:w-[var(--w)] motion-safe:min-w-28"
        >
          <Image src={`/images/gallery/${p.file}`} alt="Yeezy from the shop" width={400} height={500} className="h-auto w-full rounded-2xl shadow-2xl" />
        </div>
      ))}
    </section>
  );
}
