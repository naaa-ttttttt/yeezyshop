import Reveal from "@/animation/Reveal";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { PHOTOS } from "@/lib/images";
import { COLLECTIONS } from "@/lib/collections";

export default function CollectionGrid() {
  return (
    <section
      id="collections"
      className="border-b border-outline-variant bg-surface-low px-gutter-md py-section lg:px-page-margin"
    >
      <div className="mx-auto flex max-w-[1360px] flex-col gap-gutter-xl">
        <div className="flex flex-col justify-between gap-gutter-md sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-mono-sm uppercase tracking-widest text-eyebrow">
              THE ARCHIVE
            </span>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg">
              Shop by Silhouette
            </h2>
          </div>
          <p className="max-w-md font-body text-body-md text-on-surface-variant">
            Seven foundational Yeezy lines curated for Nigerian collectors—from
            everyday injected EVA slides to rare Nike-era grails.
          </p>
        </div>

        <div className="grid grid-cols-2 items-stretch gap-gutter-md sm:gap-gutter-lg lg:grid-cols-4">
          {COLLECTIONS.map((collection, index) => (<Reveal key={collection.slug} delay={(index % 4) * 80} className={`h-full ${collection.featured ? "lg:col-span-2" : ""}`}>
            <Link
              key={collection.slug}
              href={`/collections/${collection.slug}`}
              className={`group flex flex-col justify-between overflow-hidden rounded border border-outline-variant bg-surface transition-[border-color,translate,box-shadow] duration-card-hover ease-card-hover hover:-translate-y-1 hover:border-primary hover:shadow-[0_18px_40px_-18px_color-mix(in_srgb,var(--color-primary)_40%,transparent)] ${
                collection.featured ? "lg:col-span-2" : ""
              }`}
            >
              <div
                className={`overflow-hidden bg-surface-mid ${
                  index < 3 ? "h-64" : "h-56"
                }`}
              >
                <ImagePlaceholder
                  label={collection.name} src={PHOTOS[collection.slug]}
                  className="h-full w-full transition-transform duration-card-hover ease-card-hover group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between gap-gutter-md p-gutter-md">
                <div>
                  <span
                    className={`font-mono text-mono-sm ${
                      collection.featured
                        ? "text-eyebrow"
                        : "text-on-surface-variant"
                    }`}
                  >
                    {collection.meta}
                  </span>
                  <h3
                    className={
                      collection.featured
                        ? "font-display text-headline-md"
                        : "font-title text-title-lg"
                    }
                  >
                    {collection.name}
                  </h3>
                </div>
                <ArrowRight
                  size={20}
                  aria-hidden="true"
                  className="shrink-0 transition-transform duration-state-change group-hover:translate-x-1"
                />
              </div>
            </Link></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
