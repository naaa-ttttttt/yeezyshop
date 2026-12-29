import Link from "next/link";

// brown headline that sits directly on the room
export default function HeroTitle() {
  const glow = { textShadow: "0 0 18px rgba(255,255,255,0.95)" };

  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <div style={{ color: "#6f4227", ...glow }}>
        <p className="text-sm uppercase tracking-widest">Curated in Lagos · Authentic Yeezy archive</p>
        <h1 className="mt-4 font-serif text-5xl font-bold uppercase md:text-7xl">
          Ye&apos;s signature style,<br />delivered.
        </h1>
        <Link href="/shop" className="mt-8 inline-block underline">
          Shop now
        </Link>
      </div>
    </section>
  );
}
