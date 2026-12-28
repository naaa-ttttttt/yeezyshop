import ScrollMotion from "@/animation/ScrollMotion";
import Hero from "@/features/home/Hero";
import ExplorePages from "@/features/home/ExplorePages";
import CollectionGrid from "@/features/home/CollectionGrid";
import FeaturedProducts from "@/features/home/FeaturedProducts";
import Brand from "@/features/home/Brand";
import Newsletter from "@/features/home/Newsletter";

export default function Home() {
  return (
    <main>
      <ScrollMotion enters={false}>
        <Hero />
      </ScrollMotion>
      <ScrollMotion from="left" word="YEEZY SLIDES">
        <Brand />
      </ScrollMotion>
      <ScrollMotion from="right">
        <ExplorePages />
      </ScrollMotion>
      <ScrollMotion from="left" word="COLLECTIONS">
        <CollectionGrid />
      </ScrollMotion>
      <ScrollMotion from="right" word="NEW IN">
        <FeaturedProducts />
      </ScrollMotion>
      <ScrollMotion leaves={false}>
        <Newsletter />
      </ScrollMotion>
    </main>
  );
}
