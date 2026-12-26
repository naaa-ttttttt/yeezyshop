import Hero from "@/features/home/Hero";
import FadeScroll from "@/animation/FadeScroll";
import Shoe3D from "@/features/home/Shoe3D";
import ExplorePages from "@/features/home/ExplorePages";
import CollectionGrid from "@/features/home/CollectionGrid";
import FeaturedProducts from "@/features/home/FeaturedProducts";
import Brand from "@/features/home/Brand";
import Newsletter from "@/features/home/Newsletter";

export default function Home() {
  return (
    <main>
      <Hero />
      <Shoe3D />
      <Brand />
      <ExplorePages />
      <CollectionGrid />
      <FeaturedProducts />
      <Newsletter />
    </main>
  );
}
