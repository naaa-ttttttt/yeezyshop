import Image from "next/image";

export default function Shipments() {
  return (
    <section className="grid items-center gap-gutter-xl px-gutter-md py-section md:grid-cols-2 lg:px-page-margin">
      <div>
        <h2 className="font-display text-5xl font-bold md:text-7xl">Shipments.</h2>
        <p className="mt-gutter-lg font-display text-6xl font-bold md:text-8xl">20,000+</p>
        <p className="text-body-lg">Yeezy Slides sold.</p>
      </div>
      <Image src="/images/gallery/shipment-boxes.jpg" alt="Cartons of Yeezy Slides" width={762} height={730} className="h-auto w-full" />
    </section>
  );
}
