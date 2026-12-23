"use client";
import Reveal from "@/animation/Reveal";

import { useState } from "react";
import { Check } from "lucide-react";
import ProductCard from "./ProductCard";
import { products, type Category } from "@/lib/products";

const CHIPS: ("All" | Category)[] = [
  "All",
  "YEEZY SLIDES",
  "YEEZY FOAM RNNR",
  "YEEZY 350",
  "YEEZY 500",
  "YEEZY 700",
  "YEEZY 750",
  "NIKE x YEEZY",
];

export default function ProductGrid() {
  const [filter, setFilter] = useState<"All" | Category>("All");
  const [inStockOnly, setInStockOnly] = useState(false);

  const shown = products.filter(
    (p) =>
      (filter === "All" || p.category === filter) && (!inStockOnly || p.inStock),
  );

  return (
    <>
      <section
        id="shop"
        className="border-b border-outline-variant bg-surface px-gutter-md py-gutter-lg lg:px-page-margin"
      >
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            {CHIPS.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={filter === c}
                onClick={() => setFilter(c)}
                className={`rounded-full px-gutter-md py-2 font-label text-label-sm transition-colors duration-state-change ${
                  filter === c
                    ? "bg-primary text-on-primary"
                    : "border border-outline-variant bg-surface-low text-on-surface hover:bg-surface-mid"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-pressed={inStockOnly}
            onClick={() => setInStockOnly((v) => !v)}
            className={`inline-flex items-center gap-gutter-xs rounded-full px-gutter-md py-2 font-label text-label-sm transition-colors duration-state-change ${
              inStockOnly
                ? "bg-primary text-on-primary"
                : "border border-outline-variant bg-surface-low text-on-surface-variant"
            }`}
          >
            <Check size={16} aria-hidden="true" />
            In Stock Only
          </button>
        </div>
      </section>

      <section className="px-gutter-md py-section lg:px-page-margin">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-gutter-xl">
          <div className="flex flex-col justify-between gap-gutter-md sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
                Featured Products • Archive Drop 01
              </span>
              <h2 className="font-display text-headline-lg text-on-surface">
                Ready for Dispatch
              </h2>
            </div>
            <span className="font-mono text-mono-sm tabular-nums text-on-surface-variant">
              Showing {shown.length} of {products.length} pairs
            </span>
          </div>

          {shown.length ? (
            <div className="grid grid-cols-2 items-stretch gap-gutter-md sm:gap-gutter-xl lg:grid-cols-4">
              {shown.map((p, i) => (
                <Reveal key={p.id} delay={(i % 4) * 80} className="h-full"><ProductCard product={p} /></Reveal>
              ))}
            </div>
          ) : (
            <div className="py-section text-center">
              <p className="font-title text-title-lg text-on-surface">
                No matching pairs in this filter
              </p>
              <p className="font-body text-body-md text-on-surface-variant">
                Try selecting All or turning off In Stock Only.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
