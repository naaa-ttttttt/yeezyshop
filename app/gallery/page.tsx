import GalleryRoom from "@/features/gallery/GalleryRoom";

const LINES = ["Ye's signature style", "Sculptural form", "Everyday utility", "Walk in"];

export default function GalleryPage() {
  return (
    <>
      <GalleryRoom />
      <div className="relative z-10">
        {LINES.map((line) => (
          <section key={line} className="flex h-screen items-center px-8">
            <h2 className="text-5xl font-bold text-white">{line}</h2>
          </section>
        ))}
      </div>
    </>
  );
}
