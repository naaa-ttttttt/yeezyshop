"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { products } from "@/lib/products";

type Item = { id: string; size: string; qty: number };
export type Line = Item & { name: string; price: number };

type Cart = {
  lines: Line[];
  count: number;
  subtotal: number;
  ready: boolean;
  isOpen: boolean;
  openBag: () => void;
  closeBag: () => void;
  add: (id: string, size: string, qty?: number) => void;
  setQty: (id: string, size: string, qty: number) => void;
  clear: () => void;
};

const KEY = "cart";
const CartContext = createContext<Cart | null>(null);

export const naira = (n: number) => `₦${n.toLocaleString("en-NG")}`;

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Item[]>([]);
  const [ready, setReady] = useState(false);
  const [isOpen, setOpen] = useState(false);

  // load the saved cart once
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "[]");
      if (Array.isArray(saved)) setItems(saved);
    } catch {}
    setReady(true);
  }, []);

  // save after loading, so an empty start never overwrites it
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {}
  }, [items, ready]);

  const same = (i: Item, id: string, size: string) => i.id === id && i.size === size;

  const add = (id: string, size: string, qty = 1) => {
    setItems((list) =>
      list.some((i) => same(i, id, size))
        ? list.map((i) => (same(i, id, size) ? { ...i, qty: i.qty + qty } : i))
        : [...list, { id, size, qty }],
    );
    setOpen(true);
  };

  // a quantity below 1 removes the line
  const setQty = (id: string, size: string, qty: number) =>
    setItems((list) =>
      qty < 1
        ? list.filter((i) => !same(i, id, size))
        : list.map((i) => (same(i, id, size) ? { ...i, qty } : i)),
    );

  // skip saved items whose product no longer exists
  const lines = items.flatMap((i) => {
    const product = products.find((p) => p.id === i.id);
    return product ? [{ ...i, name: product.name, price: product.priceNgn }] : [];
  });

  const value: Cart = {
    lines,
    count: lines.reduce((sum, l) => sum + l.qty, 0),
    subtotal: lines.reduce((sum, l) => sum + l.price * l.qty, 0),
    ready,
    isOpen,
    openBag: () => setOpen(true),
    closeBag: () => setOpen(false),
    add,
    setQty,
    clear: () => setItems([]),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("useCart must be used inside CartProvider");
  return cart;
}
