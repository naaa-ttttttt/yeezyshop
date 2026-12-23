"use client";
import Reveal from "@/animation/Reveal";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/features/cart/CartContext";
import { Search, ShoppingCart } from "lucide-react";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { PHOTOS } from "@/lib/images";
import { products, type Category } from "@/lib/products";

const CATS: ("All" | Category)[] = [
  "All",
  "YEEZY SLIDES",
  "YEEZY 350",
  "YEEZY 500",
  "YEEZY 700",
  "YEEZY FOAM RNNR",
  "YEEZY 750",
  "NIKE x YEEZY",
];
const SIZE_FILTERS = ["All", "EU 40", "EU 42", "EU 43", "EU 44", "EU 45"];

type Avail = "all" | "in-stock" | "sold-out";
type Price = "all" | "under-50k" | "50k-plus";
type Sort = "featured" | "newest" | "price-asc" | "price-desc";

const MONO = "font-mono text-mono-sm uppercase text-on-surface-variant";
const ON = "bg-primary text-on-primary border-transparent";
const OFF = "border-outline-variant bg-surface text-on-surface";

function Radio<T extends string>({
  name, value, current, set, label,
}: {
  name: string; value: T; current: T; set: (v: T) => void; label: string;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-gutter-sm font-body text-body-md text-on-surface">
      <input
        type="radio"
        name={name}
        checked={current === value}
        onChange={() => set(value)}
        className="accent-primary"
      />
      <span>{label}</span>
    </label>
  );
}

export default function ShopCatalog() {
  const [cat, setCat] = useState<"All" | Category>("All");
  const [size, setSize] = useState("All");
  const [avail, setAvail] = useState<Avail>("all");
  const [price, setPrice] = useState<Price>("all");
  const [sort, setSort] = useState<Sort>("featured");
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(9);
  const { add } = useCart();
  const router = useRouter();

  const reset = () => {
    setCat("All"); setSize("All"); setAvail("all");
    setPrice("all"); setSort("featured"); setQuery(""); setLimit(9);
  };

  const filtered = products
    .filter(
      (p) =>
        (cat === "All" || p.category === cat) &&
        (size === "All" || p.sizes.includes(size)) &&
        (avail === "all" || (avail === "in-stock" ? p.inStock : !p.inStock)) &&
        (price === "all" ||
          (price === "under-50k" ? p.priceNgn < 50000 : p.priceNgn >= 50000)) &&
        p.name.toLowerCase().includes(query.trim().toLowerCase()),
    )
    .sort((a, b) =>
      sort === "newest"
        ? b.releaseOrder - a.releaseOrder
        : sort === "price-asc"
          ? a.priceNgn - b.priceNgn
          : sort === "price-desc"
            ? b.priceNgn - a.priceNgn
            : 0,
    );
  const shown = filtered.slice(0, limit);

  return (
    <main>
      {/* Page header */}
      <section className="border-b border-outline-variant bg-surface-low px-gutter-md py-gutter-xl lg:px-page-margin">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-gutter-md">
          <nav aria-label="Breadcrumb" className="flex items-center gap-gutter-xs font-mono text-mono-sm text-on-surface-variant">
            <Link href="/" className="hover:text-on-surface">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-on-surface">Shop All</span>
          </nav>
          <div className="flex flex-col justify-between gap-gutter-lg lg:flex-row lg:items-end">
            <div className="flex max-w-2xl flex-col gap-gutter-sm">
              <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-on-surface">
                SHOP ALL
              </h1>
              <p className="text-pretty font-body text-body-lg text-on-surface-variant">
                Explore our complete, Lagos-inspected Yeezy catalogue. Filter by
                silhouette, EU size, availability, or NGN price range for
                immediate dispatch.
              </p>
            </div>
            <span className="shrink-0 font-mono text-mono-md tabular-nums text-on-surface">
              Showing {shown.length} of {filtered.length} products
            </span>
          </div>
        </div>
      </section>

      {/* Toolbar */}
      <section className="border-b border-outline-variant bg-surface px-gutter-md py-gutter-lg lg:px-page-margin">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-gutter-md">
          <div className="flex items-center gap-gutter-sm overflow-x-auto pb-1">
            {CATS.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={cat === c}
                onClick={() => setCat(c)}
                className={`shrink-0 rounded-full px-gutter-md py-2 font-label text-label-sm ${
                  cat === c ? "bg-primary text-on-primary" : "border border-outline-variant bg-surface-low text-on-surface"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="flex flex-col items-stretch justify-between gap-gutter-md sm:flex-row sm:items-center">
            <div className="flex max-w-md flex-1 items-center gap-gutter-sm rounded-full border border-outline-variant bg-surface-low px-gutter-md py-2.5">
              <Search size={18} className="text-on-surface-variant" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by colourway or model..."
                aria-label="Search products"
                className="w-full bg-transparent text-body-md text-on-surface outline-none placeholder:text-on-surface-variant"
              />
            </div>
            <div className="flex shrink-0 items-center gap-gutter-sm">
              <label htmlFor="sort" className={MONO}>Sort by</label>
              <select
                id="sort"
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="rounded-full border border-outline-variant bg-surface-low px-gutter-md py-2 font-label text-label-sm text-on-surface"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Sidebar + grid */}
      <section className="px-gutter-md py-section lg:px-page-margin">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
          <aside
            aria-label="Product filters"
            className="flex flex-col gap-gutter-lg rounded border border-outline-variant bg-surface-low p-gutter-lg lg:col-span-3"
          >
            <div className="flex items-center justify-between border-b border-outline-variant pb-gutter-sm">
              <h2 className="font-title text-title-lg text-on-surface">Filters</h2>
              <button type="button" onClick={reset} className="font-mono text-mono-sm text-eyebrow hover:underline">
                Reset
              </button>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <span className={MONO}>EU Size</span>
              <div className="grid grid-cols-4 gap-gutter-xs">
                {SIZE_FILTERS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={size === s}
                    onClick={() => setSize(s)}
                    className={`rounded-sm border py-1.5 font-mono text-mono-sm ${size === s ? ON : OFF}`}
                  >
                    {s.replace("EU ", "")}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-gutter-sm border-t border-outline-variant pt-gutter-md">
              <span className={MONO}>Availability</span>
              <Radio name="avail" value="all" current={avail} set={setAvail} label="All Items" />
              <Radio name="avail" value="in-stock" current={avail} set={setAvail} label="In Stock Only" />
              <Radio name="avail" value="sold-out" current={avail} set={setAvail} label="Sold Out / Archive" />
            </div>

            <div className="flex flex-col gap-gutter-sm border-t border-outline-variant pt-gutter-md">
              <span className={MONO}>Price Range (NGN)</span>
              <Radio name="price" value="all" current={price} set={setPrice} label="All Prices" />
              <Radio name="price" value="under-50k" current={price} set={setPrice} label="Under ₦50,000" />
              <Radio name="price" value="50k-plus" current={price} set={setPrice} label="₦50,000 & Above" />
            </div>
          </aside>

          <div className="flex flex-col gap-gutter-xl lg:col-span-9">
            {shown.length ? (
              <div className="grid grid-cols-2 items-stretch gap-gutter-md sm:gap-gutter-xl xl:grid-cols-3">
                {shown.map((p, i) => (<Reveal key={p.id} delay={(i % 3) * 80} className="h-full">
                  <article
                    key={p.id}
                    className="group flex h-full flex-col justify-between overflow-hidden rounded border border-outline-variant bg-surface-low transition-[border-color,translate,box-shadow] duration-card-hover ease-card-hover hover:-translate-y-1 hover:border-primary hover:shadow-[0_18px_40px_-18px_color-mix(in_srgb,var(--color-primary)_40%,transparent)]"
                  >
                    <Link href={`/products/${p.id}`} className="block overflow-hidden">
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
                            ₦{p.priceNgn.toLocaleString("en-NG")}
                          </span>
                        </div>
                        <h3 className="truncate font-title text-title-md text-on-surface">{p.name}</h3>
                      </div>
                      {p.inStock ? (
                        <div className="flex items-center gap-gutter-xs">
                          <Link
                            href={`/products/${p.id}`}
                            className="inline-flex flex-1 items-center justify-center rounded-full bg-primary px-gutter-md py-2.5 font-label text-label-sm text-on-primary hover:opacity-90"
                          >
                            View Product
                          </Link>
                          <button
                            type="button"
                            aria-label="Quick add to bag"
                            onClick={() => (size === "All" ? router.push(`/products/${p.id}`) : add(p.id, size))}
                            className="grid h-10 w-10 place-items-center rounded-full border border-outline-variant text-on-surface hover:border-primary"
                          >
                            <ShoppingCart size={18} aria-hidden="true" />
                          </button>
                        </div>
                      ) : (
                        <Link
                          href={`/products/${p.id}`}
                          className="inline-flex w-full items-center justify-center rounded-full border border-outline-variant px-gutter-md py-2.5 font-label text-label-sm text-on-surface-variant hover:text-on-surface"
                        >
                          View Product
                        </Link>
                      )}
                    </div>
                  </article></Reveal>
                ))}
              </div>
            ) : (
              <div className="py-section text-center">
                <p className="font-title text-title-lg text-on-surface">No products match your filters</p>
                <p className="font-body text-body-md text-on-surface-variant">Reset filters or try another category.</p>
              </div>
            )}

            {filtered.length > limit && (
              <div className="flex flex-col items-center gap-gutter-sm border-t border-outline-variant pt-gutter-md">
                <span className="font-mono text-mono-sm tabular-nums text-on-surface-variant">
                  Showing {shown.length} of {filtered.length} pairs
                </span>
                <button
                  type="button"
                  onClick={() => setLimit((l) => l + 4)}
                  className="rounded-full border border-outline-variant bg-surface-low px-gutter-xl py-3 font-label text-label-lg text-on-surface transition-[border-color,translate,box-shadow] duration-card-hover ease-card-hover hover:-translate-y-1 hover:border-primary hover:shadow-[0_18px_40px_-18px_color-mix(in_srgb,var(--color-primary)_40%,transparent)]"
                >
                  Load More Pairs
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
