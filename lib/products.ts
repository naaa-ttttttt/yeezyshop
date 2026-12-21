export type Category =
  | "YEEZY SLIDES"
  | "YEEZY FOAM RNNR"
  | "YEEZY 350"
  | "YEEZY 500"
  | "YEEZY 700"
  | "YEEZY 750"
  | "NIKE x YEEZY";

export type Product = {
  id: string;
  name: string;
  priceNgn: number;
  priceUsd: number;
  inStock: boolean;
  category: Category;
};

export const SIZES = ["EU 40", "EU 42", "EU 43", "EU 44"] as const;

const base = { priceNgn: 45000, priceUsd: 28.5, category: "YEEZY SLIDES" as Category };

export const products: Product[] = [
  { ...base, id: "glow-green", name: "Yeezy Slides 'Glow Green'", inStock: true },
  { ...base, id: "ochre", name: "Yeezy Slides 'Ochre'", inStock: true },
  { ...base, id: "slate-grey", name: "Yeezy Slides 'Slate Grey'", inStock: false },
  { ...base, id: "enflame-orange", name: "Yeezy Slides 'Enflame Orange'", inStock: true },
  { ...base, id: "resin", name: "Yeezy Slides 'Resin' 2022", inStock: false },
  { ...base, id: "desert-sand", name: "Yeezy Slides 'Desert Sand'", inStock: true },
  { ...base, id: "core", name: "Yeezy Slides 'Core'", inStock: true },
  { ...base, id: "salt", name: "Yeezy Slides 'Salt'", inStock: true },
  { ...base, id: "soot", name: "Yeezy Slides 'Soot'", inStock: false },
  { ...base, id: "slate-marine", name: "Yeezy Slides 'Slate Marine'", inStock: false },
  { ...base, id: "pure", name: "Yeezy Slides 'Pure'", inStock: true },
  { ...base, id: "azure", name: "Yeezy Slides 'Azure'", inStock: true },
];
