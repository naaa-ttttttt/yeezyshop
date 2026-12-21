import Hero from "@/features/home/Hero";
import CollectionGrid from "@/features/home/CollectionGrid";
import ProductGrid from "@/features/home/ProductGrid";
import Brand from "@/features/home/Brand";
import Promo from "@/features/home/Promo";
import Newsletter from "@/features/home/Newsletter";

export default function Home() {
  return (
    <main>
      <Hero />
      <CollectionGrid />
      <ProductGrid />
      <Brand />
      <Promo />
      <Newsletter />
    </main>
  );
}
