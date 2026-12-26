"use client";

import { useState } from "react";
import Link from "next/link";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { PHOTOS } from "@/lib/images";
import { SIZES, type Product } from "@/lib/products";
import { useCart } from "@/features/cart/CartContext";

export default function ProductCard({ product }: { product: Product }) {
  const [size, setSize] = useState<string>(product.sizes.includes("EU 42") ? "EU 42" : product.sizes[0] ?? "");
  const href = `/products/${product.id}`;
  const { add } = useCart();

  return (
    <article className="group flex h-full flex-col justify-between overflow-hidden rounded border border-outline-variant bg-surface-low transition-colors duration-state-change hover:border-primary">
      <Link href={href} className="block overflow-hidden">
        <ImagePlaceholder
          label={product.name} src={PHOTOS[product.id]}
          className="aspect-[4/5] w-full transition-transform duration-card-hover ease-card-hover group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between gap-gutter-md p-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <div className="flex items-center justify-between gap-gutter-xs">
            {product.inStock ? (
              <span className="rounded-sm bg-success px-2 py-0.5 font-mono text-mono-sm text-on-success">
                In Stock
              </span>
            ) : (
              <span className="font-mono text-mono-sm text-on-surface-variant">
                Sold Out
              </span>
            )}
            <span className="shrink-0 font-mono text-mono-md tabular-nums text-on-surface">
              ₦{product.priceNgn.toLocaleString("en-NG")}
            </span>
          </div>
          <h3 className="font-title text-title-md text-on-surface">
            {product.name}
          </h3>
        </div>

        <div className="flex items-center justify-between gap-gutter-xs">
          <span className="font-mono text-mono-sm text-on-surface-variant">
            EU
          </span>
          <div className="flex flex-wrap items-center justify-end gap-1">
            {product.sizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                disabled={!product.sizes.includes(s)}
                className={`disabled:line-through disabled:opacity-40 rounded-sm border px-2 py-1 font-mono text-mono-sm transition-colors duration-state-change ${
                  size === s
                    ? "border-transparent bg-primary text-on-primary"
                    : "border-outline-variant bg-surface text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {s.replace("EU ", "")}
              </button>
            ))}
          </div>
        </div>

        {product.inStock ? (
          <div className="flex items-center gap-gutter-xs">
            <button
              type="button"
              onClick={() => add(product.id, size)}
              className="flex-1 rounded-full bg-primary px-gutter-md py-2.5 font-label text-label-sm text-on-primary transition duration-state-change hover:opacity-90 active:scale-[0.98]"
            >
              Add to Bag
            </button>
            <Link
              href={href}
              className="rounded-full border border-outline-variant px-gutter-md py-2.5 font-label text-label-sm text-on-surface transition-colors duration-state-change hover:border-primary"
            >
              View
            </Link>
          </div>
        ) : (
          <Link
            href={href}
            className="inline-flex w-full items-center justify-center rounded-full bg-surface-mid px-gutter-md py-2.5 font-label text-label-sm text-on-surface-variant transition-colors duration-state-change hover:text-on-surface"
          >
            View Details
          </Link>
        )}
      </div>
    </article>
  );
}
