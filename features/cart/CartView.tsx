"use client";

import Link from "next/link";
import CartLine from "./CartLine";
import { naira, useCart } from "./CartContext";

const CTA = "rounded-full bg-primary px-gutter-xl py-3.5 text-center font-label text-label-lg text-on-primary";

export default function CartView() {
  const { lines, count, subtotal, ready, clear } = useCart();
  if (!ready) return <main className="min-h-screen" />;

  return (
    <main className="mx-auto min-h-screen max-w-[1360px] px-gutter-md py-section lg:px-page-margin">
      <h1 className="pb-gutter-xl font-display text-display-xl-mobile lg:text-display-xl">YOUR CART</h1>

      {lines.length === 0 ? (
        <div className="flex flex-col items-start gap-gutter-md">
          <p className="text-on-surface-variant">Your cart is empty.</p>
          <Link href="/shop" className={CTA}>Continue Shopping</Link>
        </div>
      ) : (
        <div className="grid items-start gap-gutter-xl lg:grid-cols-12">
          <div className="flex flex-col gap-gutter-md lg:col-span-8">
            {lines.map((l) => <CartLine key={l.id + l.size} line={l} />)}
            <button type="button" onClick={clear} className="self-start font-mono text-mono-sm underline">
              Clear Cart
            </button>
          </div>
          <aside className="flex flex-col gap-gutter-md float-card border border-outline-variant bg-surface-low p-gutter-lg lg:sticky lg:top-24 lg:col-span-4">
            <h2 className="font-display text-headline-md">Order Summary</h2>
            <div className="flex justify-between">
              <span>Subtotal ({count} {count === 1 ? "item" : "items"})</span>
              <span className="font-mono">{naira(subtotal)}</span>
            </div>
            <p className="font-mono text-mono-sm text-on-surface-variant">Delivery is calculated at checkout.</p>
            <Link href="/checkout" className={CTA}>Proceed to Checkout</Link>
          </aside>
        </div>
      )}
    </main>
  );
}
