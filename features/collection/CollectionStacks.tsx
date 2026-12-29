"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import PageHeading from "@/features/page/PageHeading";
import { COLLECTIONS, type CollectionInfo } from "@/lib/collection-pages";
import { PHOTOS } from "@/lib/images";

// up to three different photos from one collection
function pickStackPhotos(collection: CollectionInfo) {
  const photos = collection.items.map((item) => PHOTOS[item.id]).filter((src): src is string => Boolean(src));
  return [...new Set(photos)].slice(0, 3);
}

function CollectionStack({ collection }: { collection: CollectionInfo }) {
  const box = useRef<HTMLAnchorElement>(null);
  const [open, setOpen] = useState(false);
  const photos = pickStackPhotos(collection);

  // fan open when the stack scrolls into view
  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => setOpen(entry.isIntersecting), { threshold: 0.45 });
    if (box.current) watcher.observe(box.current);
    return () => watcher.disconnect();
  }, []);

  return (
    <Link ref={box} href={`/collections/${collection.slug}`}
      className="relative mx-auto block aspect-[4/5] w-full max-w-sm transition-transform hover:-translate-y-2 active:-translate-y-2">
      {photos.map((src, i) => (
        <div key={src}
          className="absolute inset-x-0 bottom-0 top-12 origin-top overflow-hidden rounded-3xl border border-outline-variant bg-surface-low shadow-lg transition-transform duration-700 ease-out motion-reduce:transition-none"
          style={{
            zIndex: 3 - i,
            backgroundColor: i === 1 ? "#b48a4a" : i === 2 ? "#8a5a3c" : undefined,
            transform: `translateY(${open ? i * -22 : 0}px) scale(${1 - i * 0.07})`,
          }}>
          <div className="absolute inset-x-0 bottom-0" style={{ top: i ? 28 : 0 }}>
            <Image src={src} alt="" fill sizes="(max-width: 768px) 90vw, 30vw" className="object-cover" />
          </div>
        </div>
      ))}
      <div className="absolute inset-x-0 bottom-0 z-10 rounded-3xl border border-outline-variant bg-surface p-5 shadow-xl">
        <h2 className="font-display text-2xl font-bold text-on-surface">{collection.label}</h2>
        <p className="text-sm text-on-surface-variant">
          {collection.items.length} {collection.items.length === 1 ? "style" : "styles"}
        </p>
      </div>
    </Link>
  );
}

export default function CollectionStacks() {
  return (
    <main className="kr min-h-screen pb-section">
      <PageHeading number="02" word="Collections" title="Collections." line="Pick a line to see every pair." />
      <div className="grid gap-x-gutter-xl gap-y-16 px-gutter-md md:grid-cols-2 lg:grid-cols-3 lg:px-page-margin">
        {COLLECTIONS.map((c) => <CollectionStack key={c.slug} collection={c} />)}
      </div>
    </main>
  );
}
