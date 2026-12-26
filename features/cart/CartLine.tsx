"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { PHOTOS } from "@/lib/images";
import { naira, useCart, type Line } from "./CartContext";

const BTN = "grid size-9 place-items-center text-on-surface hover:text-primary";

export default function CartLine({ line }: { line: Line }) {
  const { setQty } = useCart();
  const change = (qty: number) => setQty(line.id, line.size, qty);

  return (
    <article className="flex gap-gutter-md float-card border border-outline-variant bg-surface-low p-gutter-md">
      <ImagePlaceholder label="" src={PHOTOS[line.id]} className="h-24 w-20 shrink-0 rounded-sm" />
      <div className="flex min-w-0 flex-1 flex-col gap-gutter-xs">
        <p className="truncate font-title text-title-md text-on-surface">{line.name}</p>
        <p className="font-mono text-mono-sm text-on-surface-variant">
          {line.size} • {naira(line.price * line.qty)}
        </p>
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center rounded-full border border-outline-variant">
            <button type="button" aria-label="Decrease quantity" onClick={() => change(line.qty - 1)} className={BTN}>
              <Minus size={16} />
            </button>
            <span className="w-8 text-center font-mono text-mono-md tabular-nums">{line.qty}</span>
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
