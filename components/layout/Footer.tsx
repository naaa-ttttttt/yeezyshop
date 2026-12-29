import Link from "next/link";

type Links = [string, string][];

const NAV: Links = [["Home", "/"], ["Shop All", "/shop"], ["Collections", "/collections"], ["About", "/about"], ["Contact", "/contact"]];
const CATEGORIES: Links = [["Yeezy Slides", "/collections/slides"], ["Yeezy 350", "/collections/350"], ["Yeezy 500", "/collections/500"], ["Yeezy 700", "/collections/700"], ["Yeezy Foam RNNR", "/collections/foam"]];
const SUPPORT: Links = [["Lagos Same-Day Dispatch", "/checkout"], ["EU Sizing Guide", "/contact"], ["Returns & Exchanges", "/contact"], ["Privacy & Terms", "/contact"]];
const SOCIALS: Links = [["Instagram", "https://instagram.com"], ["X / Twitter", "https://x.com"], ["TikTok", "https://tiktok.com"]];

const HEADING = "font-mono text-mono-sm uppercase text-[#d4b9a5]";

function Column({ title, links }: { title: string; links: Links }) {
  return (
    <div className="flex flex-col gap-gutter-xs">
      <h3 className={HEADING}>{title}</h3>
      {links.map(([label, href]) => (
        <Link key={label} href={href} className="hover:underline">{label}</Link>
      ))}
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="w-full bg-linear-to-b from-[#54392a] to-[#2b1d15] px-gutter-md pb-gutter-md pt-gutter-xl text-label-sm text-[#f5ede6] lg:px-page-margin">
      <div className="mx-auto max-w-[1360px]">
        <div className="grid grid-cols-2 gap-gutter-lg lg:grid-cols-5">
          <div className="col-span-2 flex flex-col gap-gutter-xs lg:col-span-1">
            <span className="font-display text-title-lg">YEEZYSHOP NG</span>
            <p className="text-[#d4b9a5]">Authentic Yeezy footwear, curated in Lagos and delivered nationwide.</p>
          </div>
          <Column title="Navigation" links={NAV} />
          <Column title="Categories" links={CATEGORIES} />
          <Column title="Support" links={SUPPORT} />
          <div className="flex flex-col gap-gutter-xs">
            <h3 className={HEADING}>Reach us</h3>
            <span>Lagos, Nigeria</span>
            <a href="tel:+2349056855608" className="hover:underline">+234 905 685 5608</a>
            <a href="mailto:yeezyshop7@gmail.com" className="break-all hover:underline">yeezyshop7@gmail.com</a>
          </div>
        </div>

        <div className="mt-gutter-lg flex flex-wrap justify-between gap-gutter-sm border-t border-[#7a5d4b] pt-gutter-sm text-[#d4b9a5]">
          <span>© 2026 YEEZYSHOP NG</span>
          <span>3D “Yeezy Slides” by <a className="underline" href="https://sketchfab.com/3d-models/yeezy-slides-5c259843438840b89c2b9a9d10311bec">Patrick Matthew</a> (black) and <a className="underline" href="https://sketchfab.com/3d-models/yeezy-slides-ee7d27a860744b51a4b87c55d2225546">Coop2wavvy</a> (green), <a className="underline" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></span>
          <div className="flex gap-gutter-md">
            {SOCIALS.map(([label, href]) => (
              <a key={label} href={href} className="hover:underline">{label}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
