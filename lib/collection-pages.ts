import { products } from "@/lib/products";

export type CollectionSlug =
  | "slides" | "350" | "500" | "700" | "foam" | "750" | "nike";

export type CollectionItem = {
  id: string;
  name: string;
  priceNgn: number | null; // null = sourcing request
  inStock: boolean;
  sizes: string[];
  releaseOrder: number;
  href: string;
};

export type CollectionInfo = {
  slug: CollectionSlug;
  label: string;
  heading: string;
  intro: string;
  specs: [string, string, string];
  items: CollectionItem[];
};

const archive = (
  id: string, name: string, inStock: boolean, sizes: string[],
): CollectionItem => ({
  id, name, priceNgn: null, inStock, sizes, releaseOrder: 1, href: "/contact",
});

export const COLLECTIONS: CollectionInfo[] = [
  {
    slug: "slides",
    label: "Yeezy Slides",
    heading: "YEEZY SLIDES",
    intro:
      "Single-piece injected EVA foam engineered for weightless recovery and daily wear across Lagos. Twelve archive colourways inspected and ready for dispatch.",
    specs: ["Injected EVA Foam", "True to EU Size", "Lagos Same-Day Dispatch"],
    items: products
      .filter((p) => p.category === "YEEZY SLIDES")
      .map((p) => ({
        id: p.id, name: p.name, priceNgn: p.priceNgn, inStock: p.inStock,
        sizes: p.sizes, releaseOrder: p.releaseOrder, href: `/products/${p.id}`,
      })),
  },
  {
    slug: "350",
    label: "Yeezy 350",
    heading: "YEEZY 350",
    intro:
      "Primeknit uppers paired with full-length Boost cushioning. The silhouette that defined modern Yeezy street rotation in Nigeria.",
    specs: ["Primeknit Upper", "Full-Length Boost", "Lagos Concierge Sourcing"],
    items: [archive("yeezy-350-v2", "Yeezy Boost 350 V2 (Archive Pair)", true, ["EU 40", "EU 42", "EU 43", "EU 44", "EU 45"])],
  },
  {
    slug: "500",
    label: "Yeezy 500",
    heading: "YEEZY 500",
    intro:
      "Suede, mesh, and adiPRENE+ cushioning in an organic, non-Boost runner built for structure and all-day comfort.",
    specs: ["Cow Suede & Mesh", "adiPRENE+ Midsole", "Lagos Concierge Sourcing"],
    items: [archive("yeezy-500-core", "Yeezy 500 (Archive Pair)", true, ["EU 40", "EU 42", "EU 43", "EU 44"])],
  },
  {
    slug: "700",
    label: "Yeezy 700",
    heading: "YEEZY 700",
    intro:
      "Sculpted runner proportions with layered leather overlays and enclosed Boost tooling.",
    specs: ["Layered Leather & Mesh", "Boost Midsole", "Lagos Concierge Sourcing"],
    items: [archive("yeezy-700-core", "Yeezy Boost 700 (Archive Pair)", true, ["EU 42", "EU 43", "EU 44", "EU 45"])],
  },
  {
    slug: "foam",
    label: "Yeezy Foam RNNR",
    heading: "YEEZY FOAM RNNR",
    intro:
      "Algae-blended EVA foam sculpted into a breathable, futuristic slip-on built for warm-weather rotation.",
    specs: ["Algae-Blended EVA", "Ventilated Shell", "Lagos Concierge Sourcing"],
    items: [archive("yeezy-foam-rnnr", "Yeezy Foam RNNR (Archive Pair)", true, ["EU 40", "EU 42", "EU 43", "EU 44"])],
  },
  {
    slug: "750",
    label: "Yeezy 750",
    heading: "YEEZY 750",
    intro:
      "The inaugural adidas Yeezy high-top silhouette in brushed suede with signature midfoot strap and ribbed sole.",
    specs: ["Brushed Suede High-Top", "Midfoot Strap", "Archive Sourcing"],
    items: [archive("yeezy-750-archive", "Yeezy Boost 750 (Archive Pair)", false, ["EU 42", "EU 43"])],
  },
  {
    slug: "nike",
    label: "Nike x Yeezy",
    heading: "NIKE x YEEZY",
    intro:
      "Rare archival Air Yeezy releases from the foundational era, authenticated in Lagos for serious collectors.",
    specs: ["Collector Archive", "Authenticated in Lagos", "Private Sourcing"],
    items: [archive("nike-air-yeezy", "Nike Air Yeezy (Collector Archive)", false, ["EU 42", "EU 43", "EU 44"])],
  },
];
