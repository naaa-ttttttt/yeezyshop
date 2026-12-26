import Link from "next/link";

type Links = [string, string][];

const NAV: Links = [["Home", "/"], ["Shop All", "/shop"], ["Collections", "/collections/slides"], ["About", "/about"], ["Contact", "/contact"]];
const CATEGORIES: Links = [["Yeezy Slides", "/collections/slides"], ["Yeezy 350", "/collections/350"], ["Yeezy 500", "/collections/500"], ["Yeezy 700", "/collections/700"], ["Yeezy Foam RNNR", "/collections/foam"]];
const SUPPORT: Links = [["Lagos Same-Day Dispatch", "/checkout"], ["EU Sizing Guide", "/contact"], ["Returns & Exchanges", "/contact"], ["Privacy & Terms", "/contact"]];
const SOCIALS: Links = [["Instagram", "https://instagram.com"], ["X / Twitter", "https://x.com"], ["TikTok", "https://tiktok.com"]];

function Column({ title, links }: { title: string; links: Links }) {
  return (
    <div className="flex flex-col gap-gutter-sm">
      <h3 className="font-mono text-mono-sm uppercase opacity-60">{title}</h3>
      {links.map(([label, href]) => (
        <Link key={label} href={href} className="text-body-md hover:underline">{label}</Link>
      ))}
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="mt-section rounded-t-[32px] bg-primary px-gutter-md py-section text-on-primary lg:px-page-margin">
      <div className="mx-auto flex max-w-[1360px] flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-md border-b border-current/20 pb-gutter-xl">
          <span className="font-display text-display-lg-mobile lg:text-display-xl">YEEZYSHOP NG</span>
          <p className="max-w-md text-body-lg opacity-70">Authentic Yeezy footwear, curated in Lagos and delivered nationwide.</p>
        </div>

        <div className="grid grid-cols-2 gap-gutter-xl lg:grid-cols-4">
          <Column title="Navigation" links={NAV} />
          <Column title="Categories" links={CATEGORIES} />
          <Column title="Support" links={SUPPORT} />
          <div className="flex flex-col gap-gutter-sm text-body-md">
            <h3 className="font-mono text-mono-sm uppercase opacity-60">Reach us</h3>
            <span>Lagos, Nigeria</span>
            <a href="tel:+2349056855608">+234 905 685 5608</a>
            <a href="mailto:yeezyshop7@gmail.com" className="break-all">yeezyshop7@gmail.com</a>
          </div>
        </div>

        <div className="flex flex-col gap-gutter-md border-t border-current/20 pt-gutter-lg sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono text-mono-sm opacity-60">© 2026 YEEZYSHOP NG</span>
          <div className="flex flex-wrap gap-gutter-sm">
            {SOCIALS.map(([label, href]) => (
              <a key={label} href={href} className="rounded-full border border-current/30 px-gutter-md py-2 text-label-sm hover:bg-on-primary hover:text-primary">{label}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
