import Button from "@/components/ui/Button";
import { IMAGES } from "@/lib/images";

export default function Hero() {
  return (
    <section className="px-gutter-md py-section lg:px-page-margin">
      <div className="mx-auto grid max-w-[1360px] items-center gap-gutter-xl lg:grid-cols-2">
        <div className="flex flex-col gap-gutter-lg rounded-[24px] bg-surface/85 p-gutter-xl backdrop-blur">
          <span className="hero-fade font-mono text-mono-sm uppercase tracking-widest text-on-surface-variant">
            Curated in Lagos
          </span>
          <h1 style={{ color: "#a0643c" }} className="hero-fade font-display text-display-xl-mobile lg:text-display-xl">
            Ye&apos;s signature style, delivered.
          </h1>
          <p className="hero-fade text-body-lg text-on-surface-variant">
            Yeezy Slides, Foam RNNRs and runners, inspected in Lagos and sent nationwide.
          </p>
          <div className="hero-fade flex flex-wrap gap-gutter-md">
            <Button href="/shop" withArrow>Shop Now</Button>
            <Button href="/#collections" variant="secondary">Explore Collections</Button>
          </div>
        </div>

        <div className="hero-fade rounded-[24px] bg-surface p-3 shadow-2xl">
          <img
            src={IMAGES.hero}
            alt="Rows of Yeezy Slides"
            className="aspect-[4/5] w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
