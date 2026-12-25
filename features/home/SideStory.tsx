"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { COLLECTIONS } from "@/lib/collections";
import { PHOTOS } from "@/lib/images";
import WaveLines from "./WaveLines";

// scrolling down moves the collections from right to left
export default function SideStory() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = () => {
      if (!section.current || !track.current) return;
      const box = section.current.getBoundingClientRect();
      const progress = Math.min(Math.max(-box.top / (box.height - window.innerHeight), 0), 1);
      const distance = Math.max(track.current.scrollWidth - window.innerWidth, 0);
      track.current.style.translate = `${-progress * distance}px 0`;
    };
    move();
    window.addEventListener("scroll", move, { passive: true });
    window.addEventListener("resize", move);
    return () => {
      window.removeEventListener("scroll", move);
      window.removeEventListener("resize", move);
    };
  }, []);

  return (
    <section data-no-reveal ref={section} className="h-[400vh] bg-black text-white">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <WaveLines />
        <div ref={track} className="relative flex w-max gap-gutter-xl px-page-margin">
          {COLLECTIONS.map((collection) => (
            <Link key={collection.slug} href={`/collections/${collection.slug}`}
              className="flex transition-transform duration-500 hover:-translate-y-4 h-[65vh] w-[75vw] shrink-0 flex-col border border-[#d4af37] bg-black lg:w-[36vw]">
              <div className="min-h-0 flex-1 overflow-hidden">
                <ImagePlaceholder label={collection.name} src={PHOTOS[collection.slug]} className="h-full w-full" />
              </div>
              <div className="p-gutter-lg">
                <span className="font-mono text-mono-sm text-[#d9b98a]">{collection.meta}</span>
                <h3 className="font-display text-headline-lg">{collection.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
