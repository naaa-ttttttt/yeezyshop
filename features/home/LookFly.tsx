"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function LookFly({ title, photos }: { title: string; photos: string[] }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]", root.current);
      const word = root.current!.querySelector("[data-word]");

      const place = (progress: number) => {
        const at = progress * (cards.length - 1);
        cards.forEach((card, i) => {
          const offset = i - at; // 0 means centre
          const far = Math.min(Math.abs(offset), 3);
          gsap.set(card, {
            x: offset * window.innerWidth * 0.34,
            rotationY: gsap.utils.clamp(-50, 50, offset * -35),
            scale: 1 - far * 0.12,
            autoAlpha: Math.max(0, 1 - far * 0.35),
            zIndex: 100 - Math.round(Math.abs(offset) * 10),
            transformPerspective: 1100,
          });
        });
        gsap.set(word, { xPercent: 40 - progress * 80 });
      };

      const trigger = ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => place(self.progress),
        onRefresh: (self) => place(self.progress),
      });
      place(trigger.progress);
    });

    return () => media.revert();
  }, []);

  return (
    <div
      ref={root}
      style={{ "--count": photos.length } as React.CSSProperties}
      className="relative motion-safe:h-[calc(var(--count)*45vh+100vh)]"
    >
      <div className="flex flex-wrap justify-center gap-4 overflow-hidden motion-safe:sticky motion-safe:top-0 motion-safe:block motion-safe:h-screen">
        <h2 className="w-full pt-28 text-center font-display text-3xl font-bold">{title}</h2>
        <span data-word aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 hidden -translate-y-1/2 whitespace-nowrap text-center font-display text-[15vw] font-bold opacity-10 motion-safe:block">
          {title}
        </span>
        {photos.map((src) => (
          <div
            key={src}
            data-card
            className="relative h-[58vh] w-[min(72vw,44vh)] motion-safe:absolute motion-safe:left-[calc(50%-min(36vw,22vh))] motion-safe:top-[22vh]"
            style={{ WebkitBoxReflect: "below 8px linear-gradient(transparent 70%, rgb(0 0 0 / 0.3))" }}
          >
            <Image src={src} alt={title} fill sizes="(max-width: 768px) 72vw, 44vh" className="object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}
