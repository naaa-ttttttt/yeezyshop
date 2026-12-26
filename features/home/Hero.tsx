import Tilt from "./Tilt";
import Button from "@/components/ui/Button";
import Slideshow from "@/features/about/Slideshow";
import { IMAGES } from "@/lib/images";

const HERO_SLIDES = [
  { src: IMAGES.hero, alt: "Ye arranging rows of Yeezy Slides" },
  { src: "/images/about/damian-barczak-c5hhud9vfOU-unsplash.jpg", alt: "Yeezy Slides on their box" },
  { src: "/images/about/richard-s-PWbGQhuLfb0-unsplash.jpg", alt: "YEEZYSHOP NG lifestyle photo" },
  { src: "/images/about/elison-bartolomeu-32-wbfzHGDM-unsplash.jpg", alt: "YEEZYSHOP NG lifestyle photo" },
  { src: "/images/about/raphael-renter-raphi_rawr-NMxSJ6FNbVA-unsplash.jpg", alt: "YEEZYSHOP NG lifestyle photo" },
  { src: "/images/about/yee.jpg", alt: "YEEZYSHOP NG lifestyle photo" },
];

const HEADLINE = ["YE'S SIGNATURE", "STYLE,", "DELIVERED."];

export default function Hero() {
  return (
    <section className="border-b border-outline-variant bg-surface">
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-gutter-xl px-gutter-md py-section lg:col-span-5 lg:px-page-margin">
          <div className="flex flex-col gap-gutter-md">
            <span className="hero-fade font-mono text-mono-sm uppercase tracking-widest text-eyebrow">
              CURATED IN LAGOS • AUTHENTIC YEEZY ARCHIVE
            </span>
            <h1 className="font-display text-display-xl-mobile lg:text-display-xl">
              {HEADLINE.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <span className="hero-rise block" style={{ animationDelay: `${300 + i * 140}ms` }}>
                    {line}{" "}
                  </span>
                </span>
              ))}
            </h1>
            <p className="hero-fade max-w-prose font-body text-body-lg text-on-surface-variant" style={{ animationDelay: "800ms" }}>
              Sculptural Yeezy Slides, Foam RNNRs, and archival runners—inspected
              in Lagos and ready for immediate nationwide dispatch.
            </p>
          </div>

          <div className="hero-fade flex flex-col gap-gutter-lg" style={{ animationDelay: "950ms" }}>
            <div className="flex flex-wrap items-center gap-gutter-md">
              <Button href="/shop" withArrow>Shop Now</Button>
              <Button href="/#collections" variant="secondary">Explore Collections</Button>
            </div>
            <div className="flex flex-wrap gap-gutter-lg border-t border-outline-variant pt-gutter-md">
              <div>
                <span className="block font-mono text-mono-sm text-on-surface-variant">STARTING AT</span>
                <span className="font-mono text-title-lg tabular-nums">₦45,000</span>
              </div>
              <div>
                <span className="block font-mono text-mono-sm text-on-surface-variant">DISPATCH</span>
                <span className="font-mono text-title-lg">Same-Day Lagos</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-wipe relative min-h-[420px] overflow-hidden lg:col-span-7 lg:min-h-[600px]">
          <Tilt className="hero-zoom absolute inset-0">
            <Slideshow slides={HERO_SLIDES} interval={3000} className="h-full w-full" />
          </Tilt>
        </div>
      </div>
    </section>
  );
}
