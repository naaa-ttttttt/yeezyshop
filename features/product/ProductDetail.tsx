"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  ShoppingBag,
  Truck,
} from "lucide-react";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { PHOTOS } from "@/lib/images";
import { products, type Product } from "@/lib/products";
import { useCart } from "@/features/cart/CartContext";

const FRAMES = ["Studio View", "Profile Detail", "Outsole Detail", "Colourway Archive"];

const SIZES = [
  { label: "EU 40", out: false },
  { label: "EU 41", out: true },
  { label: "EU 42", out: false },
  { label: "EU 43", out: false },
  { label: "EU 44", out: false },
  { label: "EU 45", out: false },
  { label: "EU 46", out: true },
];

const SPECS = [
  ["Construction", "One-Piece Injected EVA Foam"],
  ["Outsole Tooling", "Deep Serrated Traction Grooves"],
  ["Fit Guidance", "Runs Snug — Size Up 1 EU Size"],
  ["Authentication & Dispatch", "Lagos Inspected • Same-Day"],
];

const REVIEWS = [
  {
    who: "Tunde A. • Lekki",
    text: "Ordered EU 43 (I'm usually 42) and it fits spot on. Arrived same day in Lekki Phase 1 with original box.",
    size: "EU 43",
  },
  {
    who: "Chisom O. • Abuja",
    text: "Colour pops even better in person. Super light and comfortable for daily errands.",
    size: "EU 40",
  },
];

const EYEBROW = "font-mono text-mono-sm uppercase text-eyebrow";
const SECTION = "flex flex-col gap-gutter-md border-t border-outline-variant pt-gutter-lg";

export default function ProductDetail({ product }: { product: Product }) {
  const [frame, setFrame] = useState(0);
  const [size, setSize] = useState("EU 42");
  const [qty, setQty] = useState(1);
  const { add } = useCart();

  const short = product.name.replace("Yeezy Slides ", "").replace(/'/g, "");
  const total = product.priceNgn * qty;
  const related = products
    .filter((p) => p.id !== product.id && p.inStock)
    .slice(0, 4);

  const step = (n: number) =>
    setFrame((f) => (f + n + FRAMES.length) % FRAMES.length);

  return (
    <main>
      {/* Breadcrumb */}
      <div className="border-b border-outline-variant bg-surface-low px-gutter-md py-gutter-sm lg:px-page-margin">
        <nav
          aria-label="Breadcrumb"
          className="mx-auto flex max-w-[1360px] items-center gap-gutter-xs font-mono text-mono-sm text-on-surface-variant"
        >
          <Link href="/" className="hover:text-on-surface">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/#shop" className="hover:text-on-surface">Yeezy Slides</Link>
          <span aria-hidden="true">/</span>
          <span className="text-on-surface">{short}</span>
        </nav>
      </div>

      <section className="px-gutter-md py-gutter-xl lg:px-page-margin">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
          {/* LEFT */}
          <div className="flex flex-col gap-section lg:col-span-7">
            {/* Viewer */}
            <div className="flex flex-col gap-gutter-md">
              <div className="relative overflow-hidden rounded border border-outline-variant bg-surface-low">
                <ImagePlaceholder
                  label={`${product.name} — ${FRAMES[frame]}`} src={frame === 0 ? PHOTOS[product.id] : undefined}
                  className="aspect-[4/5] max-h-[640px] w-full"
                />
                <div className="absolute inset-x-gutter-md bottom-gutter-md flex items-center justify-between gap-gutter-sm">
                  <span className="rounded-sm border border-outline-variant bg-surface/90 px-gutter-sm py-1 font-mono text-mono-sm tabular-nums text-on-surface-variant">
                    Frame 0{frame + 1} / 04 • {FRAMES[frame]}
                  </span>
                  <div className="flex items-center gap-gutter-xs">
                    <button
                      type="button"
                      aria-label="Previous image"
                      onClick={() => step(-1)}
                      className="grid h-10 w-10 place-items-center rounded-full border border-outline-variant bg-surface/90 text-on-surface hover:border-primary"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      aria-label="Next image"
                      onClick={() => step(1)}
                      className="grid h-10 w-10 place-items-center rounded-full border border-outline-variant bg-surface/90 text-on-surface hover:border-primary"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid max-w-md grid-cols-4 gap-gutter-sm">
                {FRAMES.map((f, i) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFrame(i)}
                    aria-label={f}
                    aria-current={i === frame}
                    className={`overflow-hidden rounded ${
                      i === frame
                        ? "border-2 border-primary"
                        : "border border-outline-variant opacity-75 hover:opacity-100"
                    }`}
                  >
                    <ImagePlaceholder label={String(i + 1)} src={i === 0 ? PHOTOS[product.id] : undefined} className="aspect-square w-full" />
                  </button>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className={SECTION}>
              <span className={EYEBROW}>Product Description</span>
              <h2 className="font-display text-headline-md text-on-surface">
                Minimalist EVA comfort in vibrant {short}.
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant">
                Crafted from a single piece of lightweight, durable injected EVA
                foam, the {product.name} deliver plush underfoot cushioning with
                a soft top-layer footbed and deep strategic grooves for traction
                across wet and dry Lagos surfaces.
              </p>
            </div>

            {/* Specs */}
            <div className={SECTION}>
              <span className={EYEBROW}>Technical Specifications</span>
              <div className="grid grid-cols-1 gap-gutter-sm sm:grid-cols-2">
                {SPECS.map(([k, v]) => (
                  <div
                    key={k}
                    className="flex flex-col gap-gutter-xs rounded border border-outline-variant bg-surface-low p-gutter-md"
                  >
                    <span className="font-mono text-mono-sm text-on-surface-variant">{k}</span>
                    <span className="font-title text-title-md text-on-surface">{v}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div className={SECTION}>
              <span className={EYEBROW}>Verified Reviews</span>
              <h2 className="font-display text-headline-md text-on-surface">
                4.9 ★ from 24 Lagos &amp; Abuja buyers
              </h2>
              <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
                {REVIEWS.map((r) => (
                  <article
                    key={r.who}
                    className="flex flex-col gap-gutter-sm rounded border border-outline-variant bg-surface-low p-gutter-md"
                  >
                    <div className="flex items-center justify-between font-mono text-mono-sm text-on-surface-variant">
                      <span>{r.who}</span>
                      <span>★★★★★</span>
                    </div>
                    <p className="font-body text-body-md text-on-surface">“{r.text}”</p>
                    <span className="font-mono text-mono-sm text-on-surface-variant">
                      Purchased: {r.size}
                    </span>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: purchase panel */}
          <aside className="flex flex-col gap-gutter-lg rounded border border-outline-variant bg-surface-low p-gutter-lg lg:sticky lg:top-24 lg:col-span-5">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className={EYEBROW}>Yeezy Slides</span>
              {product.inStock ? (
                <span className="rounded-sm bg-success px-2 py-0.5 font-mono text-mono-sm text-on-success">
                  In Stock
                </span>
              ) : (
                <span className="font-mono text-mono-sm text-on-surface-variant">Sold Out</span>
              )}
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <h1 className="font-display text-display-xl-mobile text-on-surface">
                {product.name}
              </h1>
              <div className="flex items-center gap-gutter-sm pt-gutter-xs">
                <span className="font-mono text-headline-md tabular-nums text-on-surface">
                  ₦{product.priceNgn.toLocaleString("en-NG")}
                </span>
                <span className="font-mono text-mono-sm text-on-surface-variant">
                  Tax &amp; Lagos inspection included
                </span>
              </div>
            </div>

            {/* Size */}
            <div className="flex flex-col gap-gutter-sm border-t border-outline-variant pt-gutter-sm">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-lg text-on-surface">Select EU Size</span>
                <span className="font-mono text-mono-sm text-eyebrow">Selected: {size}</span>
              </div>
              <div className="grid grid-cols-4 gap-gutter-xs">
                {SIZES.map((s) => ({ ...s, out: !product.sizes.includes(s.label) })).map((s) => (
                  <button
                    key={s.label}
                    type="button"
                    disabled={s.out}
                    onClick={() => setSize(s.label)}
                    className={`rounded-sm py-2.5 font-mono text-mono-sm ${
                      s.out
                        ? "cursor-not-allowed border border-outline-variant bg-surface-mid text-on-surface-variant line-through opacity-40"
                        : size === s.label
                          ? "bg-primary font-semibold text-on-primary"
                          : "border border-outline-variant bg-surface text-on-surface hover:border-primary"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
              <p className="font-body text-body-md text-on-surface-variant">
                Runs snug. We recommend sizing up 1 EU size for relaxed fit.
              </p>
            </div>

            {/* Qty + actions */}
            <div className="flex flex-col gap-gutter-sm border-t border-outline-variant pt-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-md">
                <span className="font-label text-label-lg text-on-surface">Quantity</span>
                <div className="inline-flex items-center rounded-full border border-outline-variant bg-surface">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="grid h-10 w-10 place-items-center text-on-surface hover:text-primary"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-10 text-center font-mono text-mono-md tabular-nums text-on-surface">
                    {qty}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQty((q) => q + 1)}
                    className="grid h-10 w-10 place-items-center text-on-surface hover:text-primary"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              <button
                type="button"
                disabled={!product.inStock}
                onClick={() => add(product.id, size, qty)}
                className="inline-flex w-full items-center justify-center gap-gutter-xs rounded-full bg-primary px-gutter-lg py-3.5 font-label text-label-lg text-on-primary transition duration-state-change hover:opacity-90 disabled:opacity-40"
              >
                <ShoppingBag size={18} aria-hidden="true" />
                {product.inStock
                  ? `Add to Bag — ₦${total.toLocaleString("en-NG")}`
                  : "Sold Out"}
              </button>

              <Link
                href="/checkout"
                className="inline-flex w-full items-center justify-center gap-gutter-xs rounded-full border border-outline-variant bg-surface px-gutter-lg py-3 font-label text-label-lg text-on-surface transition-colors duration-state-change hover:border-primary"
              >
                Proceed to Checkout
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>

            <div className="flex flex-col gap-gutter-xs border-t border-outline-variant pt-gutter-sm font-mono text-mono-sm text-on-surface-variant">
              <div className="flex items-center gap-gutter-xs">
                <Truck size={16} aria-hidden="true" />
                <span>Lagos same-day dispatch for orders before 2:00 PM</span>
              </div>
              <div className="flex items-center gap-gutter-xs">
                <BadgeCheck size={16} aria-hidden="true" />
                <span>100% authentic &amp; inspected before dispatch</span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Related */}
      <section className="border-t border-outline-variant bg-surface-low px-gutter-md py-section lg:px-page-margin">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-gutter-xl">
          <div className="flex items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className={EYEBROW}>More From Yeezy Slides</span>
              <h2 className="font-display text-headline-lg text-on-surface">Related Colourways</h2>
            </div>
            <Link
              href="/#shop"
              className="whitespace-nowrap font-label text-label-lg text-on-surface hover:underline"
            >
              View All Slides →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-gutter-md sm:gap-gutter-lg lg:grid-cols-4">
            {related.map((p) => (
              <article
                key={p.id}
                className="group flex flex-col justify-between overflow-hidden rounded border border-outline-variant bg-surface-low"
              >
                <Link href={`/products/${p.id}`} className="block overflow-hidden">
                  <ImagePlaceholder
                    label={p.name} src={PHOTOS[p.id]}
                    className="aspect-[4/5] w-full transition-transform duration-card-hover ease-card-hover group-hover:scale-105"
                  />
                </Link>
                <div className="flex flex-col gap-gutter-sm p-gutter-md">
                  <div className="flex items-center justify-between">
                    <span className="rounded-sm bg-success px-2 py-0.5 font-mono text-mono-sm text-on-success">
                      In Stock
                    </span>
                    <span className="font-mono text-mono-md tabular-nums text-on-surface">
                      ₦{p.priceNgn.toLocaleString("en-NG")}
                    </span>
                  </div>
                  <h3 className="truncate font-title text-title-md text-on-surface">{p.name}</h3>
                  <Link
                    href={`/products/${p.id}`}
                    className="inline-flex w-full items-center justify-center rounded-full bg-primary py-2 font-label text-label-sm text-on-primary"
                  >
                    View Product
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
