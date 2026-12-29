import Image from "next/image";
import Link from "next/link";

const POSTERS = [
  { file: "promo-slides.jpg", alt: "Yeezy Slides now ₦39,900", href: "/collections/slides" },
  { file: "shipment-warehouse.jpg", alt: "Will you be my customer?", href: "/shop" },
  { file: "coming-soon.jpg", alt: "Our space is coming soon", href: "/contact" },
];

export default function Promo() {
  return (
    <section className="px-gutter-md py-section lg:px-page-margin">
      <h2 className="mb-gutter-xl font-display text-5xl font-bold md:text-7xl">Promo.</h2>
      <div className="grid items-start gap-gutter-md md:grid-cols-3">
        {POSTERS.map((p) => (
          <Link key={p.file} href={p.href} className="block transition-transform hover:-translate-y-2">
            <Image src={`/images/gallery/${p.file}`} alt={p.alt} width={767} height={765} className="h-auto w-full" />
          </Link>
        ))}
      </div>
    </section>
  );
}
