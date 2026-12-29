"use client";

import { useEffect } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import CartLine from "./CartLine";
import { naira, useCart } from "./CartContext";

export default function BagDrawer() {
  const { lines, subtotal, isOpen, closeBag } = useCart();

  // lock page scroll and close on escape
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeBag();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, closeBag]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60" onClick={closeBag}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Your bag"
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col gap-gutter-md border-l border-[#b48a4a]/40 bg-[#f4ede1] p-gutter-lg text-[#3b2a20]"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-display text-headline-md">Your Bag</h2>
          <button type="button" aria-label="Close bag" onClick={closeBag} className="grid size-10 place-items-center">
            <X size={20} />
          </button>
        </div>
        <div className="flex flex-1 flex-col gap-gutter-md overflow-y-auto overflow-x-hidden">
          {lines.length ? (
            lines.map((l) => <CartLine key={l.id + l.size} line={l} />)
          ) : (
            <p className="text-[#6f4227]">Your bag is empty.</p>
          )}
        </div>
        <div className="flex justify-between font-mono text-title-lg">
          <span>Subtotal</span>
          <span>{naira(subtotal)}</span>
        </div>
        <Link
          href="/cart"
          onClick={closeBag}
          className="rounded-full bg-[#3b2a20] py-3.5 text-center font-label text-label-lg text-[#f4ede1]"
        >
          View Cart
        </Link>
      </div>
    </div>
  );
}
