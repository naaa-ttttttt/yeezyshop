"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LOOKBOOK } from "@/lib/lookbook";

// how many photos come in together, repeating
const PATTERN = [1, 1, 2];

function inRows(photos: string[]) {
  const rows: string[][] = [];
  for (let i = 0; i < photos.length; ) {
    const size = PATTERN[rows.length % PATTERN.length];
    rows.push(photos.slice(i, i + size));
    i += size;
  }
  return rows;
}

export default function LookStrip() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      // photos: in from the side and below, then out
      gsap.utils.toArray<HTMLElement>("[data-photo]", root.current).forEach((photo) => {
        const side = Number(photo.dataset.photo);
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: photo.parentElement, start: "top bottom", end: "bottom top", scrub: 1 },
        });
        timeline
          .fromTo(photo, { x: side * 350, y: 180, rotation: side * 8, autoAlpha: 0 }, { x: 0, y: 0, rotation: 0, autoAlpha: 1, duration: 0.35 })
          .to(photo, { x: -side * 40, duration: 0.3 })
          .to(photo, { x: -side * 250, y: -120, autoAlpha: 0, duration: 0.35 });
      });

      // giant names: across the screen
      gsap.utils.toArray<HTMLElement>("[data-word]", root.current).forEach((word) => {
        gsap.fromTo(
          word,
          { xPercent: 50 },
          { xPercent: -50, ease: "none", scrollTrigger: { trigger: word.closest("[data-group]"), start: "top bottom", end: "bottom top", scrub: 1 } },
        );
      });
    });

    return () => media.revert();
  }, []);

  return (
    <section ref={root} className="overflow-x-clip py-section">
      <h2 className="text-center font-display text-5xl font-bold md:text-7xl">Lookbook.</h2>

      {LOOKBOOK.map((group) => (
        <div key={group.title} data-group className="relative">
          <div className="pointer-events-none sticky top-1/2 h-0">
            <span data-word aria-hidden className="block -translate-y-1/2 whitespace-nowrap text-center font-display text-[14vw] font-bold opacity-10">
              {group.title}
            </span>
          </div>

          <div className="relative flex flex-col gap-section px-gutter-md py-section">
            {inRows(group.photos).map((row, r) => {
              const pair = row.length === 2;
              // singles take turns: left, then right
              const side = r % PATTERN.length === 1 ? 1 : -1;
              const align = pair ? "justify-center gap-4 md:gap-[6vw]" : side === 1 ? "justify-end md:pr-[6vw]" : "justify-start md:pl-[6vw]";
              return (
                <div key={row[0]} className={`flex items-center ${align}`}>
                  {row.map((src, i) => (
                    <div key={src} className={pair ? "w-1/2 md:w-[34vw]" : "w-[75vw] md:w-[34vw]"}>
                      <div data-photo={pair ? (i === 0 ? -1 : 1) : side}>
                        <Image src={src} alt={group.title} width={700} height={875} onLoad={() => ScrollTrigger.refresh()} className="h-auto w-full shadow-2xl" />
                      </div>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </section>
  );
}
