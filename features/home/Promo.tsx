import Button from "@/components/ui/Button";

export default function Promo() {
  return (
    <section className="border-t border-outline-variant bg-surface-mid px-gutter-md py-section lg:px-page-margin">
      <div className="mx-auto flex max-w-[1360px] flex-col justify-between gap-gutter-xl lg:flex-row lg:items-center">
        <div className="flex max-w-2xl flex-col gap-gutter-sm">
          <span className="font-mono text-mono-sm uppercase tracking-widest text-eyebrow">
            Lagos same-day dispatch • before 2:00 PM WAT
          </span>
          <h2 className="text-balance font-display text-display-lg-mobile lg:text-display-lg text-on-surface">
            Lock In Your Pair Today
          </h2>
          <p className="text-pretty font-body text-body-lg text-on-surface-variant">
            Pay in NGN via instant transfer or card. Same-day courier across
            Lekki, VI, Ikoyi, and Mainland—24 to 48 hours nationwide.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-gutter-md">
          <Button href="#shop">Shop Available Pairs</Button>
          <Button href="/checkout" variant="secondary">
            Express Checkout
          </Button>
        </div>
      </div>
    </section>
  );
}
