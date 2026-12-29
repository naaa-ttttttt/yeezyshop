"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { COLLECTIONS } from "@/lib/collection-pages";
import { PHOTOS } from "@/lib/images";

export default function FlyThrough() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const slides = gsap.utils.toArray<HTMLElement>("[data-slide]", root.current);

      const place = (progress: number) => {
        const at = progress * (slides.length - 1);
        slides.forEach((slide, i) => {
          const offset = i - at; // 0 means centre
          const width = window.innerWidth;
          gsap.set(slide.querySelector("[data-card]"), { x: offset * width * 0.6, rotationY: offset * -35, transformPerspective: 1000 });
          gsap.set(slide.querySelector("[data-word]"), { x: offset * width });
          gsap.set(slide, { autoAlpha: Math.max(0, 1 - Math.abs(offset) * 0.6), zIndex: 10 - Math.round(Math.abs(offset)) });
        });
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
    <section
      ref={root}
      style={{ "--slides": COLLECTIONS.length } as React.CSSProperties}
      className="relative bg-surface/90 motion-safe:h-[calc(var(--slides)*80vh)]"
    >
      <div className="overflow-hidden motion-safe:sticky motion-safe:top-0 motion-safe:h-screen">
        {COLLECTIONS.map((c) => (
          <div key={c.slug} data-slide className="pointer-events-none flex items-center justify-center py-10 motion-safe:absolute motion-safe:inset-0">
            <span data-word aria-hidden className="absolute whitespace-nowrap font-display text-[16vw] font-bold text-on-surface">
              {c.label.replace("Yeezy ", "")}
            </span>
            <Link
              data-card
              href={`/collections/${c.slug}`}
              aria-label={c.label}
              className="pointer-events-auto relative w-[70vw] max-w-xl"
              style={{ WebkitBoxReflect: "below 6px linear-gradient(transparent 65%, rgb(0 0 0 / 0.3))" }}
            >
              <ImagePlaceholder label={c.label} src={PHOTOS[c.slug]} className="aspect-[4/3] w-full overflow-hidden" />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
