import Image from "next/image";

const COLUMNS = [
  ["all-colours.jpg", "slides-glow.png", "worn-salt.jpg"],
  ["pure-in-hand.jpg", "slide-ochre.png", "3d.jpg"],
  ["desert-and-glow.jpg", "slides-marble.png", "slides-orange.png"],
];

export default function ScrollGallery() {
  return (
    <section className="px-gutter-md py-section lg:px-page-margin">
      <h2 className="mb-gutter-xl font-display text-5xl font-bold md:text-7xl">Gallery.</h2>
      <div className="grid h-[90vh] grid-cols-2 gap-gutter-md overflow-hidden md:grid-cols-3">
        {COLUMNS.map((files, i) => (
          <div key={i} className={i === 2 ? "hidden md:block" : ""}>
            <div className="gallery-down" style={{ animationDuration: `${30 + i * 8}s` }}>
              {/* the list twice, so the loop has no gap */}
              {[...files, ...files].map((file, n) => (
                <Image key={n} src={`/images/gallery/${file}`} alt="Yeezy from the shop" width={650} height={726} className="mb-4 h-auto w-full" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
