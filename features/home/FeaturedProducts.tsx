import Button from "@/components/ui/Button";
import ProductCard from "./ProductCard";
import FadeScroll from "@/animation/FadeScroll";
import { products } from "@/lib/products";

// change these ids to choose what the home page shows
const FEATURED_IDS = ["glow-green", "ochre", "desert-sand", "core"];

export default function FeaturedProducts() {
  const featured = products.filter((p) => FEATURED_IDS.includes(p.id));

  return (
    <section id="shop" className="px-gutter-md py-section lg:px-page-margin">
      <div className="mx-auto flex max-w-[1360px] flex-col items-center gap-gutter-xl">
        <h2 className="font-display text-headline-lg">Ready for Dispatch</h2>
        <div className="grid w-full grid-cols-2 gap-gutter-md lg:grid-cols-4">
          {featured.map((p, index) => (
            <FadeScroll key={p.id} delay={index * 120} className="h-full"><ProductCard product={p} /></FadeScroll>
          ))}
        </div>
        <Button href="/shop" withArrow>Shop All Pairs</Button>
      </div>
    </section>
  );
}
