import Image from "next/image";
import { IMAGES } from "@/lib/images";

export default function Brand() {
  return (
    <section id="about" className="border-b border-outline-variant bg-black pb-section text-white">
      <Image
        src={IMAGES.brand}
        alt="Ye surrounded by a circle of shoes"
        width={0}
        height={0}
        sizes="(min-width: 1100px) 1100px, 100vw"
        className="mx-auto h-auto w-full max-w-[1100px]"
      />
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-gutter-md px-gutter-md pt-gutter-xl text-center">
        <h2 className="text-balance font-display text-display-lg-mobile lg:text-display-lg">
          Sculptural Form. Everyday Utility.
        </h2>
        <p className="text-pretty text-body-lg text-white/70">
          From the studio floor to Victoria Island and Lekki, YEEZYSHOP NG curates
          Ye&apos;s most enduring silhouettes with transparent Naira pricing.
        </p>
        <p className="font-mono text-mono-sm uppercase text-white/70">
          100% Inspected • Size up 1 full EU
        </p>
      </div>
    </section>
  );
}
