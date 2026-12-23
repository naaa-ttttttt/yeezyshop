import Link from "next/link";
import { ArrowRight, BadgeCheck, Headset, NotebookPen, Truck } from "lucide-react";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { COLLECTIONS } from "@/lib/collection-pages";
import { IMAGES, PHOTOS } from "@/lib/images";
import Slideshow from "@/features/about/Slideshow";

export const metadata = { title: "About — YEEZYSHOP NG" };

const ABOUT_SLIDES = [
  { src: "/images/about/damian-barczak-c5hhud9vfOU-unsplash.jpg", alt: "Yeezy Slides on their box" },
  { src: "/images/about/richard-s-PWbGQhuLfb0-unsplash.jpg", alt: "YEEZYSHOP NG lifestyle photo" },
  { src: "/images/about/elison-bartolomeu-32-wbfzHGDM-unsplash.jpg", alt: "YEEZYSHOP NG lifestyle photo" },
  { src: "/images/about/raphael-renter-raphi_rawr-NMxSJ6FNbVA-unsplash.jpg", alt: "YEEZYSHOP NG lifestyle photo" },
  { src: "/images/about/yee.jpg", alt: "YEEZYSHOP NG lifestyle photo" },
];

const EYEBROW = "font-mono text-mono-sm uppercase text-eyebrow";
const H2 = "font-display text-headline-lg text-on-surface";
const BTN_P =
  "inline-flex items-center gap-gutter-xs rounded-full bg-primary px-gutter-xl py-3.5 font-label text-label-lg text-on-primary transition duration-state-change hover:opacity-90";
const BTN_S =
  "inline-flex items-center rounded-full border border-outline-variant bg-surface-low px-gutter-xl py-3.5 font-label text-label-lg text-on-surface transition-[border-color,translate,box-shadow] duration-card-hover ease-card-hover hover:-translate-y-1 hover:border-primary hover:shadow-[0_18px_40px_-18px_color-mix(in_srgb,var(--color-primary)_40%,transparent)]";

const PROMISES = [
  { Icon: BadgeCheck, title: "Pair-by-Pair Inspection", text: "Every pair is checked for finishing, sizing accuracy, and packaging condition in Lagos before it leaves our hands." },
  { Icon: Truck, title: "Lagos Same-Day Dispatch", text: "Orders within Lagos qualify for same-day courier dispatch, with tracked nationwide delivery across Nigeria." },
  { Icon: Headset, title: "Direct Human Support", text: "Need EU sizing advice before ordering? Reach us directly on +234 905 685 5608 or yeezyshop7@gmail.com." },
];

export default function AboutPage() {
  return (
    <main>
      {/* Hero */}
      <section className="border-b border-outline-variant px-gutter-md py-section lg:px-page-margin">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12">
          <div className="flex flex-col gap-gutter-md lg:col-span-6">
            <nav aria-label="Breadcrumb" className="flex items-center gap-gutter-xs font-mono text-mono-sm text-on-surface-variant">
              <Link href="/" className="hover:text-on-surface">Home</Link>
              <span aria-hidden="true">/</span>
              <span className="text-on-surface">About</span>
            </nav>
            <span className={EYEBROW}>Lagos, Nigeria • Independent Footwear Store</span>
            <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-on-surface">
              BUILT FOR FORM, COLOUR &amp; EVERYDAY WEAR
            </h1>
            <p className="max-w-xl text-balance font-body text-body-lg text-on-surface-variant">
              YEEZYSHOP NG is a dedicated Nigerian storefront focused on Yeezy footwear—curating iconic slides, runners, and archival silhouettes with direct Lagos dispatch.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
              <Link href="/shop" className={BTN_P}>
                Shop All Footwear <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link href="/collections/slides" className={BTN_S}>Explore Collections</Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <Slideshow slides={ABOUT_SLIDES} className="h-[520px] w-full rounded border border-outline-variant" />
          </div>
        </div>
      </section>

      {/* Store identity */}
      <section className="border-b border-outline-variant bg-surface-low px-gutter-md py-section lg:px-page-margin">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
          <div className="flex flex-col gap-gutter-sm lg:col-span-5">
            <span className={EYEBROW}>Store Identity</span>
            <h2 className={H2}>A focused catalogue, never a cluttered marketplace.</h2>
          </div>
          <div className="flex flex-col gap-gutter-lg lg:col-span-7">
            <p className="text-balance font-body text-body-lg text-on-surface-variant">
              Instead of burying shoppers under thousands of unrelated sneakers, YEEZYSHOP NG is structured around the silhouettes that defined a decade of footwear design—presented with clear Naira pricing, accurate EU sizing guidance, and real studio photography.
            </p>
            <div className="flex items-start gap-gutter-sm rounded-sm border border-outline-variant bg-surface p-gutter-md">
              <NotebookPen size={18} className="mt-0.5 shrink-0 text-eyebrow" aria-hidden="true" />
              <p className="font-mono text-mono-sm text-on-surface-variant">
                [Placeholder for client-approved brand narrative: add specific founding story or studio background once approved by YEEZYSHOP NG.]
              </p>
            </div>
            <div className="grid grid-cols-1 gap-gutter-md pt-gutter-sm sm:grid-cols-3">
              {[
                ["Base", "Lagos, Nigeria"],
                ["Direct Line", "+234 905 685 5608"],
                ["Email", "yeezyshop7@gmail.com"],
              ].map(([k, v]) => (
                <div key={k} className="flex flex-col gap-1 rounded border border-outline-variant bg-surface p-gutter-md">
                  <span className="font-mono text-mono-sm text-on-surface-variant">{k}</span>
                  <span className="truncate font-title text-title-md text-on-surface">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Visual break */}
      <section className="border-b border-outline-variant px-gutter-md py-section lg:px-page-margin">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ImagePlaceholder label="Slides lineup photo" src={IMAGES.hero} className="h-[420px] w-full overflow-hidden rounded border border-outline-variant" />
          </div>
          <div className="flex flex-col gap-gutter-md lg:col-span-5">
            <span className={EYEBROW}>Product Philosophy</span>
            <h2 className={H2}>Earth tones, sculpted foam, and unmistakable silhouettes.</h2>
            <p className="text-balance font-body text-body-md text-on-surface-variant">
              From injected EVA Foam Slides in Glow Green, Ochre, and Onyx to Primeknit 350s and chunky 700 runners, every pair in our catalogue is chosen for everyday comfort and enduring visual restraint.
            </p>
            <Link href="/collections/slides" className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-on-surface hover:underline">
              Browse Yeezy Slides <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Seven silhouettes */}
      <section className="border-b border-outline-variant bg-surface-low px-gutter-md py-section lg:px-page-margin">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-gutter-xl">
          <div className="flex flex-col justify-between gap-gutter-md sm:flex-row sm:items-end">
            <div className="flex flex-col gap-gutter-xs">
              <span className={EYEBROW}>Curated Lineup</span>
              <h2 className={H2}>Seven Silhouettes</h2>
            </div>
            <Link href="/shop" className="font-label text-label-lg text-on-surface hover:underline">
              View Full Catalogue →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-gutter-md sm:grid-cols-3 lg:grid-cols-7">
            {COLLECTIONS.map((c) => (
              <Link
                key={c.slug}
                href={`/collections/${c.slug}`}
                className="overflow-hidden rounded border border-outline-variant bg-surface transition-[border-color,translate,box-shadow] duration-card-hover ease-card-hover hover:-translate-y-1 hover:border-primary hover:shadow-[0_18px_40px_-18px_color-mix(in_srgb,var(--color-primary)_40%,transparent)]"
              >
                <ImagePlaceholder label={c.label} src={PHOTOS[c.slug]} className="h-32 w-full" />
                <div className="p-gutter-sm">
                  <span className="block truncate font-title text-title-md text-on-surface">
                    {c.label.replace("Yeezy ", "")}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Promise */}
      <section className="border-b border-outline-variant px-gutter-md py-section lg:px-page-margin">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-gutter-xl">
          <div className="flex max-w-2xl flex-col gap-gutter-xs">
            <span className={EYEBROW}>Customer Promise</span>
            <h2 className={H2}>Clarity before checkout, care after dispatch.</h2>
          </div>
          <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-3">
            {PROMISES.map(({ Icon, title, text }) => (
              <article key={title} className="flex flex-col gap-gutter-sm rounded border border-outline-variant bg-surface-low p-gutter-lg">
                <Icon size={28} className="text-eyebrow" aria-hidden="true" />
                <h3 className="font-title text-title-lg text-on-surface">{title}</h3>
                <p className="font-body text-body-md text-on-surface-variant">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-gutter-md py-section lg:px-page-margin">
        <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-gutter-lg rounded border border-outline-variant bg-surface-low p-gutter-xl lg:flex-row lg:items-center lg:p-section">
          <div className="flex max-w-xl flex-col gap-gutter-xs">
            <span className={EYEBROW}>Ready to Step In</span>
            <h2 className={H2}>Explore in-stock Yeezy Slides &amp; silhouettes.</h2>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-gutter-sm">
            <Link href="/shop" className={BTN_P}>
              Shop Now <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link href="/collections/slides" className={BTN_S}>View Collections</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
