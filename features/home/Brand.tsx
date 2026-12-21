import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { IMAGES } from "@/lib/images";

export default function Brand() {
  return (
    <section
      id="about"
      className="border-t border-outline-variant bg-surface-low px-gutter-md py-section lg:px-page-margin"
    >
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12">
        <ImagePlaceholder
          label="Ye surrounded by a circle of shoes" src={IMAGES.brand}
          className="aspect-[4/3] w-full overflow-hidden rounded border border-outline-variant lg:col-span-7"
        />
        <div className="flex flex-col gap-gutter-md lg:col-span-5">
          <span className="font-mono text-mono-sm uppercase tracking-widest text-eyebrow">
            Brand &amp; Lifestyle
          </span>
          <h2 className="text-balance font-display text-display-lg-mobile lg:text-display-lg text-on-surface">
            Sculptural Form. Everyday Utility.
          </h2>
          <p className="text-pretty font-body text-body-lg text-on-surface-variant">
            From the studio floor to Victoria Island and Lekki, YEEZYSHOP NG
            curates Ye&apos;s most enduring silhouettes with verified
            provenance, transparent Naira pricing, and zero international wait
            times.
          </p>
          <div className="grid grid-cols-2 gap-gutter-md border-t border-outline-variant pt-gutter-md">
            <div>
              <span className="block font-mono text-mono-sm text-on-surface-variant">
                AUTHENTICATION
              </span>
              <span className="font-title text-title-md text-on-surface">
                100% Inspected
              </span>
            </div>
            <div>
              <span className="block font-mono text-mono-sm text-on-surface-variant">
                SIZING ADVICE
              </span>
              <span className="font-title text-title-md text-on-surface">
                Size Up 1 Full EU
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
