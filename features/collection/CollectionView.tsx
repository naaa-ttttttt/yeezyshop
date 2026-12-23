"use client";
import Reveal from "@/animation/Reveal";

import { useState } from "react";
import Link from "next/link";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { PHOTOS } from "@/lib/images";
import { COLLECTIONS, type CollectionInfo } from "@/lib/collection-pages";

const SIZE_FILTERS = ["All", "EU 40", "EU 42", "EU 43", "EU 44", "EU 45"];
type Sort = "featured" | "newest" | "price-asc" | "price-desc";
type Avail = "all" | "in-stock" | "sold-out";

const SELECT =
  "rounded-full border border-outline-variant bg-surface-low py-2 pl-gutter-md pr-gutter-xl font-label text-label-sm text-on-surface";

export default function CollectionView({ collection }: { collection: CollectionInfo }) {
  const [size, setSize] = useState("All");
  const [avail, setAvail] = useState<Avail>("all");
  const [sort, setSort] = useState<Sort>("featured");

  const shown = collection.items
    .filter(
      (p) =>
        (size === "All" || p.sizes.includes(size)) &&
        (avail === "all" || (avail === "in-stock" ? p.inStock : !p.inStock)),
    )
    .sort((a, b) =>
      sort === "newest"
        ? b.releaseOrder - a.releaseOrder
        : sort === "price-asc"
          ? (a.priceNgn ?? 999999) - (b.priceNgn ?? 999999)
          : sort === "price-desc"
            ? (b.priceNgn ?? 0) - (a.priceNgn ?? 0)
            : 0,
    );

  return (
    <main>
      {/* Collection switcher */}
      <section className="border-b border-outline-variant bg-surface px-gutter-md py-gutter-md lg:px-page-margin">
        <div className="mx-auto flex max-w-[1360px] items-center gap-gutter-xs overflow-x-auto">
          <span className="mr-gutter-xs shrink-0 font-mono text-mono-sm uppercase text-on-surface-variant">
            Silhouette
          </span>
          {COLLECTIONS.map((c) => (
            <Link
              key={c.slug}
              href={`/collections/${c.slug}`}
              aria-current={c.slug === collection.slug}
              className={`shrink-0 rounded-full px-gutter-md py-2 font-label text-label-sm ${
                c.slug === collection.slug
                  ? "bg-primary text-on-primary"
                  : "border border-outline-variant bg-surface-low text-on-surface"
              }`}
            >
              {c.label}
            </Link>
          ))}
        </div>
      </section>

      {/* Heading + banner */}
      <section className="border-b border-outline-variant bg-surface-low px-gutter-md py-gutter-xl lg:px-page-margin">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12">
          <div className="flex flex-col gap-gutter-md lg:col-span-7">
            <nav aria-label="Breadcrumb" className="flex items-center gap-gutter-xs font-mono text-mono-sm text-on-surface-variant">
              <Link href="/" className="hover:text-on-surface">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/collections/slides" className="hover:text-on-surface">Collections</Link>
              <span aria-hidden="true">/</span>
              <span className="text-on-surface">{collection.label}</span>
            </nav>
            <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-on-surface">
              {collection.heading}
            </h1>
            <p className="max-w-2xl font-body text-body-lg text-on-surface-variant">{collection.intro}</p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs font-mono text-mono-sm text-on-surface-variant">
              {collection.specs.map((s) => (
                <span key={s} className="rounded-sm border border-outline-variant bg-surface-mid px-gutter-sm py-1">
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <ImagePlaceholder
              label={`${collection.label} banner`} src={PHOTOS[collection.slug]}
              className="h-[260px] w-full overflow-hidden rounded border border-outline-variant"
            />
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="border-b border-outline-variant bg-surface px-gutter-md py-gutter-md lg:px-page-margin">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-gutter-md lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="mr-gutter-sm font-mono text-mono-sm tabular-nums text-on-surface">
              Showing {shown.length} of {collection.items.length} {collection.items.length === 1 ? "pair" : "pairs"}
            </span>
            <div className="flex flex-wrap items-center gap-gutter-xs" role="group" aria-label="Filter by EU size">
              {SIZE_FILTERS.map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={size === s}
                  onClick={() => setSize(s)}
                  className={`rounded-sm px-gutter-sm py-1.5 font-mono text-mono-sm ${
                    size === s
                      ? "bg-primary text-on-primary"
                      : "border border-outline-variant bg-surface-low text-on-surface"
                  }`}
                >
                  {s === "All" ? "All Sizes" : s.replace("EU ", "")}
                </button>
              ))}
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-gutter-sm">
            <select aria-label="Filter by availability" value={avail} onChange={(e) => setAvail(e.target.value as Avail)} className={SELECT}>
              <option value="all">Availability: All</option>
              <option value="in-stock">In Stock Only</option>
              <option value="sold-out">Sold Out / Archive</option>
            </select>
            <select aria-label="Sort products" value={sort} onChange={(e) => setSort(e.target.value as Sort)} className={SELECT}>
              <option value="featured">Sort: Featured</option>
              <option value="newest">Sort: Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="px-gutter-md py-section lg:px-page-margin">
        <div className="mx-auto max-w-[1360px]">
          {shown.length ? (
            <div className="grid grid-cols-2 items-stretch gap-gutter-md sm:gap-gutter-xl lg:grid-cols-3">
              {shown.map((p, i) => (<Reveal key={p.id} delay={(i % 3) * 80} className="h-full">
                <article
                  key={p.id}
                  className="group flex h-full flex-col justify-between overflow-hidden rounded border border-outline-variant bg-surface-low transition-[border-color,translate,box-shadow] duration-card-hover ease-card-hover hover:-translate-y-1 hover:border-primary hover:shadow-[0_18px_40px_-18px_color-mix(in_srgb,var(--color-primary)_40%,transparent)]"
                >
                  <Link href={p.href} className="block overflow-hidden">
                    <ImagePlaceholder
                      label={p.name} src={PHOTOS[p.id]}
                      className="aspect-[4/5] w-full transition-transform duration-card-hover ease-card-hover group-hover:scale-105"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between gap-gutter-md p-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <div className="flex items-center justify-between gap-gutter-xs">
                        {p.inStock ? (
                          <span className="rounded-sm bg-success px-2 py-0.5 font-mono text-mono-sm text-on-success">In Stock</span>
                        ) : (
                          <span className="rounded-sm bg-surface-mid px-2 py-0.5 font-mono text-mono-sm text-on-surface-variant">Out of Stock</span>
                        )}
                        <span className="font-mono text-mono-md tabular-nums text-on-surface">
                          {p.priceNgn === null ? "Sourcing Request" : `₦${p.priceNgn.toLocaleString("en-NG")}`}
                        </span>
                      </div>
                      <h3 className="truncate font-title text-title-md text-on-surface">{p.name}</h3>
                    </div>
                    <Link
                      href={p.href}
                      className={`inline-flex w-full items-center justify-center rounded-full px-gutter-md py-2.5 font-label text-label-sm ${
                        p.inStock && p.priceNgn !== null
                          ? "bg-primary text-on-primary hover:opacity-90"
                          : "border border-outline-variant text-on-surface-variant hover:text-on-surface"
                      }`}
                    >
                      {p.priceNgn === null ? "Request This Pair" : "View Product"}
                    </Link>
                  </div>
                </article></Reveal>
              ))}
            </div>
          ) : (
            <div className="py-section text-center">
              <p className="font-title text-title-lg text-on-surface">No pairs match these filters</p>
              <p className="font-body text-body-md text-on-surface-variant">
                Select All Sizes or reset availability to view this collection.
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
