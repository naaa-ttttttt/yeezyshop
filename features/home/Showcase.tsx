"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const SECTIONS = [
  { id: "shop", title: "Shop", text: "[Sample] Find your next pair.", href: "/shop" },
  { id: "collections", title: "Collections", text: "[Sample] Slides, Foam Runners and more.", href: "/collections" },
  { id: "news", title: "What's New", text: "[Sample] New shipments and events." },
  { id: "about", title: "About", text: "[Sample] Who we are, in Lagos.", href: "/about" },
  { id: "contact", title: "Contact", text: "+2349056855608 · yeezyshop7@gmail.com", href: "/contact" },
];

// where each section starts before it scrolls into place
const ENTRANCES: Record<string, gsap.TweenVars> = {
  shop: { xPercent: -60, opacity: 0 },
  collections: { x: 300, rotationY: 35, transformPerspective: 900, opacity: 0 },
  news: { clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" },
  about: { y: 120, opacity: 0 },
  contact: { xPercent: 100 },
};

export default function Showcase() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    // animate only if the visitor has not asked for less motion
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-panel]", root.current).forEach((panel) => {
        const from = { ...ENTRANCES[panel.dataset.panel!] };
        if (panel.dataset.panel === "news") {
          gsap.set(panel, { clipPath: "polygon(0 0, 130% 0, 100% 100%, 0 100%)" });
        }
        gsap.from(panel, {
          ...from,
          ease: "none",
          scrollTrigger: { trigger: panel.parentElement, start: "top 90%", end: "top 30%", scrub: true },
        });
      });
    });

    return () => media.revert();
  }, []);

  return (
    <div ref={root} className="overflow-x-clip">
      {SECTIONS.map((section) => (
        <section key={section.id} className="flex min-h-screen items-center px-6">
          <div data-panel={section.id} className="w-full max-w-sm rounded-lg bg-white/90 p-8 text-neutral-900">
            <h2 className="text-4xl font-bold md:text-5xl">{section.title}</h2>
            <p className="mt-4 text-lg">{section.text}</p>
            <div className="mt-6 flex h-48 items-center justify-center border border-dashed border-neutral-400">
              Your image: {section.title}
            </div>
            {section.href && (
              <Link href={section.href} className="mt-6 inline-block underline">
                Open {section.title}
              </Link>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
