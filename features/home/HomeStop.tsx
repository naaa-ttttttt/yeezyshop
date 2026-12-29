"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Stop } from "./stops";

export default function HomeStop({ stop, index }: { stop: Stop; index: number }) {
  const root = useRef<HTMLElement>(null);
  const flip = index % 2 === 1; // every second stop swaps sides

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    // float the pictures, unless the visitor asked for less motion
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-float]", root.current).forEach((picture, i) => {
        const distance = 40 + i * 40; // each picture moves a different amount
        gsap.fromTo(
          picture,
          { y: distance },
          {
            y: -distance,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    });

    return () => media.revert();
  }, []);


  return (
    <section
      ref={root}
      className="grid min-h-screen items-center gap-10 px-6 py-24 md:grid-cols-2 lg:px-20"
    >
      <div className={flip ? "text-[#6f4227] [text-shadow:0_0_18px_white] md:order-2" : "text-[#6f4227] [text-shadow:0_0_18px_white]"}>
        <span className="font-mono text-mono-sm">0{index + 1}</span>
        <h2 className="mt-4 font-display text-display-lg-mobile lg:text-display-lg">{stop.line}</h2>
        <Link href={stop.href} className="mt-8 inline-block underline">
          {stop.action} →
        </Link>
      </div>

      <div className="flex items-center justify-center gap-4">
        {stop.images.map((src) => (
          <div key={src} data-float className="flex-1">
            <Image src={src} alt="" width={600} height={600} className="h-auto w-full rounded-lg" />
          </div>
        ))}
      </div>
    </section>
  );
}
