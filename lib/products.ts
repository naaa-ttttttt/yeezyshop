export type Category =
  | "YEEZY SLIDES"
  | "YEEZY FOAM RNNR"
  | "YEEZY 350"
  | "YEEZY 500"
  | "YEEZY 700"
  | "YEEZY 750"
  | "NIKE x YEEZY"
  | "YEEZY 450"
  | "YEEZY KNIT RNNR";

export type Product = {
  id: string;
  name: string;
  priceNgn: number;
  priceUsd: number;
  inStock: boolean;
  category: Category;
  sizes: string[];
  releaseOrder: number;
  description?: string;
};

import { imported } from "./imported-products";

export const SIZES = ["EU 40", "EU 42", "EU 43", "EU 44"] as const;

const slide = (
  id: string,
  name: string,
  inStock: boolean,
  sizes: number[],
  releaseOrder: number,
): Product => ({
  id,
  name: `Yeezy Slides '${name}'`,
  priceNgn: 45000,
  priceUsd: 28.5,
  inStock,
  category: "YEEZY SLIDES",
  sizes: sizes.map((s) => `EU ${s}`),
  releaseOrder,
});

export const products: Product[] = [
  ...imported,
  slide("glow-green", "Glow Green", true, [40, 42, 43, 44, 45], 12),
  slide("ochre", "Ochre", true, [40, 42, 43, 44], 11),
  slide("slate-grey", "Slate Grey", false, [42, 43], 10),
  slide("enflame-orange", "Enflame Orange", true, [40, 42, 44, 45], 9),
  { ...slide("resin", "Resin", false, [42, 43], 8), name: "Yeezy Slides 'Resin' 2022" },
  slide("desert-sand", "Desert Sand", true, [40, 42, 43, 44], 7),
  slide("core", "Core", true, [40, 42, 43, 45], 6),
  slide("salt", "Salt", true, [40, 42, 43, 44], 5),
  slide("soot", "Soot", false, [42, 44], 4),
  slide("slate-marine", "Slate Marine", false, [42, 43], 3),
  slide("pure", "Pure", true, [40, 42, 43, 44], 2),
  slide("azure", "Azure", true, [40, 42, 43, 44, 45], 1),
];
