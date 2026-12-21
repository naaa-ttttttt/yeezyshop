"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, ShoppingBag, User, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { useCart } from "@/features/cart/CartContext";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/collections/slides", label: "Collections" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { count, openBag } = useCart();

  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  return (
    <>
      <div className="border-b border-outline-variant bg-surface-mid px-gutter-md py-gutter-sm lg:px-page-margin">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-gutter-md">
          <span className="truncate font-mono text-mono-sm text-on-surface-variant">
            LAGOS SAME-DAY DISPATCH • NATIONWIDE DELIVERY
          </span>
          <div className="shrink-0">
            <ThemeToggle />
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-outline-variant bg-surface/95 px-gutter-md py-gutter-md lg:px-page-margin">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-gutter-md">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-gutter-sm"
            onClick={() => setMenuOpen(false)}
          >
            <span className="grid size-10 place-items-center rounded-full border border-outline-variant bg-surface-mid font-display text-sm">
              YS
            </span>
            <span className="whitespace-nowrap font-display text-title-lg tracking-tight">
              YEEZYSHOP NG
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-gutter-lg md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-label text-label-lg transition-colors duration-state-change hover:text-primary ${
                  (link.href === "/" ? pathname === "/" : pathname.startsWith("/" + link.href.split("/")[1])) ? "text-on-surface" : "text-on-surface-variant"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-gutter-sm">
            <Link
              href="/shop"
              aria-label="Search products"
              className="hidden size-10 items-center justify-center rounded-full border border-outline-variant bg-surface-low transition-colors duration-state-change hover:border-primary sm:inline-flex"
            >
              <Search size={18} aria-hidden="true" />
            </Link>
            <Link
              href="/account"
              aria-label="Account"
              className="hidden size-10 items-center justify-center rounded-full border border-outline-variant bg-surface-low transition-colors duration-state-change hover:border-primary sm:inline-flex"
            >
              <User size={18} aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => { setMenuOpen(false); openBag(); }}
              className="inline-flex shrink-0 items-center gap-gutter-sm whitespace-nowrap rounded-full bg-primary px-gutter-md py-2.5 font-label text-label-lg text-on-primary transition-transform duration-state-change ease-state-change hover:scale-105 active:scale-95 lg:px-gutter-lg"
            >
              <ShoppingBag size={18} aria-hidden="true" />
              <span>
                Bag (<span className="tabular-nums">{count}</span>)
              </span>
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="inline-flex size-10 items-center justify-center rounded-full border border-outline-variant bg-surface-low transition-transform duration-state-change active:scale-95 md:hidden"
            >
              {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-30 overflow-y-auto bg-surface px-gutter-md pb-gutter-xl pt-28 transition-[opacity,translate,visibility] duration-surface-enter ease-surface-enter md:hidden ${
          menuOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-col">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-outline-variant py-gutter-lg font-display text-headline-lg"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/account"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-gutter-sm border-b border-outline-variant py-gutter-lg font-display text-headline-lg"
          >
            <User size={24} aria-hidden="true" />
            Account
          </Link>
        </nav>
        <div className="pt-gutter-xl">
          <ThemeToggle />
        </div>
      </div>
    </>
  );
}
