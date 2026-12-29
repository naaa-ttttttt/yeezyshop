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
  { href: "/collections", label: "Collections" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const now = window.scrollY;
      if (Math.abs(now - last) < 8) return;
      setHidden(now > last && now > 80);
      last = now;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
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
      <header style={{ translate: hidden && !menuOpen ? "0 -130%" : "0 0", transition: "translate 300ms" }} className="sticky top-3 z-40 mx-auto mt-3 w-[calc(100%-24px)] max-w-[1360px] rounded-full border border-outline-variant bg-surface/80 px-gutter-md py-gutter-sm shadow-lg backdrop-blur-md">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-gutter-md">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-gutter-sm"
            onClick={() => setMenuOpen(false)}
          >
            <span className="hidden size-10 place-items-center rounded-full sm:grid border border-outline-variant bg-surface-mid font-display text-sm">
              YS
            </span>
            <span className="whitespace-nowrap font-display text-title-md tracking-tight sm:text-title-lg">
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
            <ThemeToggle />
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
                <span className="hidden sm:inline">Bag </span><span className="tabular-nums">{count}</span>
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
