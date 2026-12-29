"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, Info, LayoutGrid, ShoppingBag, Store, User } from "lucide-react";
import { useCart } from "@/features/cart/CartContext";

const TABS = [
  { href: "/", label: "Home", Icon: House },
  { href: "/shop", label: "Shop", Icon: Store },
  { href: "/collections", label: "Collections", Icon: LayoutGrid },
  { href: "/about", label: "About", Icon: Info },
  { href: "/account", label: "Account", Icon: User },
];

const ITEM = "flex flex-1 flex-col items-center gap-1 py-2 text-label-sm";

export default function MobileTabBar() {
  const pathname = usePathname();
  const { count, openBag } = useCart();

  return (
    <nav aria-label="Quick links" className="fixed inset-x-3 bottom-3 z-30 flex rounded-full border border-outline-variant bg-surface/70 px-gutter-sm shadow-lg backdrop-blur-xl md:hidden">
      {TABS.map(({ href, label, Icon }) => {
        const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
        return (
          <Link key={href} href={href} aria-current={active ? "page" : undefined} className={`${ITEM} ${active ? "text-on-surface" : "text-on-surface-variant opacity-70"}`}>
            <Icon size={20} aria-hidden="true" />
            {label}
          </Link>
        );
      })}
      <button type="button" onClick={openBag} className={`${ITEM} text-on-surface-variant`}>
        <ShoppingBag size={20} aria-hidden="true" />
        Bag ({count})
      </button>
    </nav>
  );
}
