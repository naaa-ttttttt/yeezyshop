import Image from "next/image";
import Link from "next/link";
import { LOOKBOOK } from "@/lib/lookbook";

const ALL = LOOKBOOK.flatMap((g) => g.photos);
const ROWS = [ALL.slice(0, 9), ALL.slice(9)];

export default function LookStrip() {
  return (
    <section className="overflow-hidden py-section">
      <Link href="/lookbook" className="block px-gutter-md font-display text-5xl font-bold md:text-7xl lg:px-page-margin">
        Lookbook →
      </Link>
      {ROWS.map((row, i) => (
        <div key={i} className="look-row mt-4 flex w-max" style={{ animationDirection: i ? "reverse" : "normal" }}>
          {/* twice, so the loop has no gap */}
          {[...row, ...row].map((src, n) => (
            <Link key={n} href="/lookbook" tabIndex={-1} className="relative mr-4 h-64 w-52 shrink-0">
              <Image src={src} alt="" fill sizes="208px" className="object-cover" />
            </Link>
          ))}
        </div>
      ))}
    </section>
  );
}
