import Link from "next/link";

const NAV: [string, string][] = [
  ["Home", "/"],
  ["Shop All", "/shop"],
  ["Collections", "/collections/slides"],
  ["About", "/about"],
  ["Contact", "/contact"],
];
const CATEGORIES: [string, string][] = [
  ["Yeezy Slides", "/collections/slides"],
  ["Yeezy 350 & 500", "/collections/350"],
  ["Yeezy 700 & 750", "/collections/700"],
  ["Yeezy Foam RNNR", "/collections/foam"],
  ["Nike x Yeezy", "/collections/nike"],
];
const SUPPORT: [string, string][] = [
  ["Lagos Same-Day Dispatch", "/checkout"],
  ["EU Sizing Guide", "/contact"],
  ["Returns & Exchanges", "/contact"],
  ["Privacy & Terms", "/contact"],
];

const LINK = "font-body text-body-md text-on-surface-variant hover:text-primary";
const HEAD = "font-mono text-mono-sm uppercase text-on-surface";

function Column({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div className="flex flex-col gap-gutter-sm">
      <h3 className={HEAD}>{title}</h3>
      {links.map(([label, href]) => (
        <Link key={label} href={href} className={LINK}>
          {label}
        </Link>
      ))}
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-outline-variant bg-surface-low px-gutter-md py-section lg:px-page-margin">
      <div className="mx-auto flex max-w-[1360px] flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 gap-gutter-xl sm:grid-cols-2 lg:grid-cols-5">
          <div className="flex flex-col gap-gutter-md lg:col-span-2">
            <span className="font-display text-title-lg text-on-surface">YEEZYSHOP NG</span>
            <p className="max-w-sm font-body text-body-md text-on-surface-variant">
              Nigeria&apos;s dedicated destination for authentic Yeezy footwear.
              Curated in Lagos with nationwide same-day and next-day delivery.
            </p>
            <div className="flex flex-col gap-gutter-xs font-mono text-mono-sm text-on-surface-variant">
              <span>Lagos, Nigeria</span>
              <span>+234 905 685 5608</span>
              <span>yeezyshop7@gmail.com</span>
            </div>
          </div>
          <Column title="Navigation" links={NAV} />
          <Column title="Categories" links={CATEGORIES} />
          <Column title="Support & Policies" links={SUPPORT} />
        </div>

        <div className="flex flex-col items-start justify-between gap-gutter-md border-t border-outline-variant pt-gutter-lg font-mono text-mono-sm text-on-surface-variant sm:flex-row sm:items-center">
          <span>© 2026 YEEZYSHOP NG. ALL RIGHTS RESERVED.</span>
          <div className="flex items-center gap-gutter-lg">
            <a href="https://instagram.com" className="hover:text-primary">Instagram</a>
            <a href="https://x.com" className="hover:text-primary">X / Twitter</a>
            <a href="https://tiktok.com" className="hover:text-primary">TikTok</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
