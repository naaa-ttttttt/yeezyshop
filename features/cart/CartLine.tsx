"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { PHOTOS } from "@/lib/images";
import { naira, useCart, type Line } from "./CartContext";

const BTN = "grid size-9 place-items-center hover:text-[#b48a4a]";

export default function CartLine({ line }: { line: Line }) {
  const { setQty } = useCart();
  const change = (qty: number) => setQty(line.id, line.size, qty);

  return (
    <article className="flex gap-gutter-md rounded-2xl border border-[#b48a4a]/40 bg-[#fffaf2] p-gutter-md text-[#3b2a20] shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      <ImagePlaceholder label="" src={PHOTOS[line.id]} className="h-32 w-28 shrink-0 rounded-xl" />
      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div>
          <p className="truncate font-title text-title-md">{line.name}</p>
          <p className="text-sm text-[#6f4227]">Size {line.size}</p>
          <p className="font-mono font-bold">{naira(line.price * line.qty)}</p>
        </div>
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center rounded-full border border-[#b48a4a]/60">
            <button type="button" aria-label="Decrease quantity" onClick={() => change(line.qty - 1)} className={BTN}>
              <Minus size={16} />
            </button>
            <span className="w-8 text-center font-mono tabular-nums">{line.qty}</span>
            <button type="button" aria-label="Increase quantity" onClick={() => change(line.qty + 1)} className={BTN}>
              <Plus size={16} />
            </button>
          </div>
          <button type="button" aria-label="Remove item" onClick={() => change(0)} className={BTN}>
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}
