"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  children: ReactNode;
  from?: "left" | "right" | "below";
  word?: string;
  enters?: boolean;
  leaves?: boolean;
};

export default function ScrollMotion({
  children,
  from = "below",
  word,
  enters = true,
  leaves = true,
}: Props) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const side = from === "left" ? -1 : from === "right" ? 1 : 0;

      if (enters) {
        gsap.fromTo(
          inner,
          { xPercent: side * 40, y: 120, rotation: side * 4, autoAlpha: 0 },
          {
            xPercent: 0,
            y: 0,
            rotation: 0,
            autoAlpha: 1,
            scrollTrigger: { trigger: outer, start: "top bottom", end: "top 40%", scrub: 1 },
          },
        );
      }

      if (leaves) {
        gsap.fromTo(
          inner,
          { y: 0, autoAlpha: 1 },
          {
            y: -100,
            autoAlpha: 0,
            immediateRender: false,
            scrollTrigger: { trigger: outer, start: "bottom 45%", end: "bottom top", scrub: 1 },
          },
        );
      }

      if (wordRef.current) {
        gsap.fromTo(
          wordRef.current,
          { xPercent: 30 },
          {
            xPercent: -60,
            scrollTrigger: { trigger: outer, start: "top bottom", end: "bottom top", scrub: 1 },
          },
        );
      }
    });

    return () => media.revert();
  }, [from, enters, leaves]);

  return (
    <div ref={outerRef} className="relative overflow-x-clip">
      {word && (
        <span
          ref={wordRef}
          aria-hidden
          className="pointer-events-none absolute top-0 left-0 whitespace-nowrap text-[18vw] font-bold opacity-10"
        >
          {word}
        </span>
      )}
      <div ref={innerRef}>{children}</div>
    </div>
  );
}
