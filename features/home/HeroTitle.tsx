import Link from "next/link";

// sits at the bottom so the logo wall stays clear
export default function HeroTitle() {
  return (
    <section className="flex min-h-screen touch-pan-y select-none flex-col items-center justify-end px-6 pb-24 text-center">
      <div style={{ color: "#3b2a20", textShadow: "0 0 18px white" }}>
        <h1 className="font-serif text-2xl font-bold uppercase md:text-4xl">Ye&apos;s signature style, delivered.</h1>
        <p className="mt-2 text-sm">Swipe or drag sideways to look around · scroll down to explore</p>
        <Link href="/shop" className="mt-3 inline-block underline">
          Shop now
        </Link>
      </div>
    </section>
  );
}
