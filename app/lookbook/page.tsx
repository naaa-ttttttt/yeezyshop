import Image from "next/image";
import PageHeading from "@/features/page/PageHeading";
import { LOOKBOOK } from "@/lib/lookbook";

export default function LookbookPage() {
  return (
    <main className="kr">
      <PageHeading number="12" word="Lookbook" title="Lookbook." line="Our slides, out in the world." />
      {LOOKBOOK.map((group) => (
        <section key={group.title} className="px-gutter-md py-section lg:px-page-margin">
          <h2 className="mb-gutter-lg font-display text-4xl font-bold md:text-6xl">{group.title}</h2>
          <div className="columns-2 gap-gutter-md md:columns-3">
            {group.photos.map((src) => (
              <Image key={src} src={src} alt={group.title} width={600} height={750} className="mb-4 h-auto w-full" />
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
