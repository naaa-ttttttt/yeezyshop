import Link from "next/link";
import { Info, LayoutGrid, MessageCircle, ShoppingBag } from "lucide-react";

const PAGES = [
  { href: "/shop", title: "Shop", text: "Every pair, with search and filters", Icon: ShoppingBag },
  { href: "/collections", title: "Collections", text: "Browse by model", Icon: LayoutGrid },
  { href: "/about", title: "About", text: "Who we are", Icon: Info },
  { href: "/contact", title: "Contact", text: "Sizing and delivery questions", Icon: MessageCircle },
];

export default function ExplorePages() {
  return (
    <section className="border-b border-outline-variant bg-surface px-gutter-md py-section lg:px-page-margin">
      <div className="mx-auto grid max-w-[1360px] grid-cols-2 gap-gutter-md lg:grid-cols-4 lg:gap-gutter-xl">
        {PAGES.map(({ href, title, text, Icon }) => (
          <Link key={href} href={href} className="flex min-h-[220px] flex-col justify-between rounded-lg bg-primary p-gutter-lg text-on-primary transition-[translate,box-shadow] duration-card-hover hover:-translate-y-3 hover:shadow-2xl lg:min-h-[320px]">
            <Icon size={56} strokeWidth={1.25} aria-hidden="true" />
            <div>
              <h3 className="font-display text-headline-md">{title}</h3>
              <p className="text-body-md opacity-70">{text}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
