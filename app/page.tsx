import LookStrip from "@/features/home/LookStrip";
import Promo from "@/features/home/Promo";
import ScrollGallery from "@/features/home/ScrollGallery";
import Shipments from "@/features/home/Shipments";
import FlyingPhotos from "@/features/home/FlyingPhotos";
import ShopCatalog from "@/features/shop/ShopCatalog";
import CollectionView from "@/features/collection/CollectionView";
import AboutPage from "@/app/about/page";
import ContactForm from "@/features/contact/ContactForm";
import Brand from "@/features/home/Brand";
import Newsletter from "@/features/home/Newsletter";
import { COLLECTIONS } from "@/lib/collection-pages";

export default function Home() {
  const slides = COLLECTIONS.find((c) => c.slug === "slides")!;

  return (
    <div>
      <section className="h-[400vh]">
        <h1 className="sr-only">YeezyShop NG: Ye's signature style, delivered</h1>
      </section>
      <Promo />

      {/* the real pages, over a mostly solid background */}
      <div className="home-pages">
        <ShopCatalog />
        <CollectionView collection={slides} />
        <FlyingPhotos />
        <ScrollGallery />
        <Shipments />
        <AboutPage />
        <ContactForm />
      </div>

      <LookStrip />
      <Brand />
      <Newsletter />
    </div>
  );
}
