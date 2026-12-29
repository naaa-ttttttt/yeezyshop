"use client";

import Link from "next/link";
import CartLine from "./CartLine";
import { naira, useCart } from "./CartContext";

const CTA = "rounded-full bg-[#3b2a20] px-gutter-xl py-3.5 text-center font-label text-label-lg text-[#f4ede1]";

export default function CartView() {
  const { lines, count, subtotal, ready, clear } = useCart();
  if (!ready) return <main className="min-h-screen bg-[#f4ede1]" />;

  return (
    <main className="kr min-h-screen bg-[#f4ede1] px-gutter-md pb-56 pt-28 text-[#3b2a20] lg:px-page-margin lg:pb-section">
      <h1 className="font-display text-4xl font-bold md:text-6xl">Your bag</h1>
      <p className="mb-gutter-xl mt-2 text-[#6f4227]">{count} {count === 1 ? "item" : "items"}</p>

      {lines.length === 0 ? (
        <div className="flex flex-col items-start gap-gutter-md">
          <p>Nothing here yet. Find your next pair.</p>
          <Link href="/shop" className={CTA}>Go to the shop</Link>
        </div>
      ) : (
        <>
          <div className="grid items-start gap-gutter-xl lg:grid-cols-12">
            <div className="flex flex-col gap-gutter-md lg:col-span-8">
              {lines.map((l) => <CartLine key={l.id + l.size} line={l} />)}
              <button type="button" onClick={clear} className="self-start text-sm underline">
                Clear bag
              </button>
            </div>
            <aside className="hidden flex-col gap-gutter-md rounded-2xl border border-[#b48a4a]/40 bg-[#fffaf2] p-gutter-lg lg:sticky lg:top-24 lg:col-span-4 lg:flex">
              <h2 className="font-display text-headline-md">Order summary</h2>
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-mono">{naira(subtotal)}</span>
              </div>
              <p className="text-sm text-[#6f4227]">Delivery is calculated at checkout.</p>
              <Link href="/checkout" className={CTA}>Checkout</Link>
            </aside>
          </div>

          {/* phone: total and checkout stay above the bottom bar */}
          <div className="fixed bottom-24 left-4 right-24 z-40 flex items-center justify-between gap-3 rounded-full border border-[#b48a4a]/40 bg-[#fffaf2] py-2 pl-5 pr-2 shadow-lg lg:hidden">
            <span className="font-mono font-bold">{naira(subtotal)}</span>
            <Link href="/checkout" className={CTA}>Checkout</Link>
          </div>
        </>
      )}
    </main>
  );
}
