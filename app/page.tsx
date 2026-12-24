import Hero from "@/features/home/Hero";
import SideStory from "@/features/home/SideStory";
import Shoe3D from "@/features/home/Shoe3D";
import CollectionGrid from "@/features/home/CollectionGrid";
import ProductGrid from "@/features/home/ProductGrid";
import Brand from "@/features/home/Brand";
import Promo from "@/features/home/Promo";
import Newsletter from "@/features/home/Newsletter";

export default function Home() {
  return (
    <main>
      <Hero />
      <Shoe3D />
      <SideStory />
      <CollectionGrid />
      <ProductGrid />
      <Brand />
      <Promo />
      <Newsletter />
    </main>
  );
}
