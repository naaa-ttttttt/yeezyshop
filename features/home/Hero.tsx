import Button from "@/components/ui/Button";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";

export default function Hero() {
  return (
    <section className="border-b border-outline-variant bg-surface">
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-stretch lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-gutter-xl border-b border-outline-variant px-gutter-md py-section lg:col-span-5 lg:border-b-0 lg:border-r lg:px-page-margin">
          <div className="flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm uppercase tracking-widest text-eyebrow">
              CURATED IN LAGOS • AUTHENTIC YEEZY ARCHIVE
            </span>
            <h1 className="text-balance font-display text-display-xl-mobile lg:text-display-xl">
              YE&apos;S SIGNATURE STYLE, DELIVERED.
            </h1>
            <p className="max-w-prose text-pretty font-body text-body-lg text-on-surface-variant">
              Sculptural Yeezy Slides, Foam RNNRs, and archival runners—inspected
              in Lagos and ready for immediate nationwide dispatch.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center gap-gutter-md">
              <Button href="/shop" withArrow>
                Shop Now
              </Button>
              <Button href="/#collections" variant="secondary">
                Explore Collections
              </Button>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-lg border-t border-outline-variant pt-gutter-md">
              <div>
                <span className="block font-mono text-mono-sm text-on-surface-variant">
                  STARTING AT
                </span>
                <span className="font-mono text-title-lg tabular-nums">
                  ₦45,000
                </span>
              </div>
              <div>
                <span className="block font-mono text-mono-sm text-on-surface-variant">
                  DISPATCH
                </span>
                <span className="font-mono text-title-lg">Same-Day Lagos</span>
              </div>
            </div>
          </div>
        </div>

        <div className="relative min-h-[420px] overflow-hidden lg:col-span-7 lg:min-h-[600px]">
          <ImagePlaceholder
            label="Hero photo"
            className="absolute inset-0 h-full w-full"
          />
        </div>
      </div>
    </section>
  );
}
