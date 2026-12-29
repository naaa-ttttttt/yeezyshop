const jpg = (prefix: string, names: string[]) => names.map((n) => `/images/lookbook/${prefix}-${n}.jpg`);

export const LOOKBOOK = [
  { title: "In the wild", photos: jpg("wild", ["pool", "beach", "street", "wood", "pairs", "flax", "denim", "gift"]) },
  { title: "Every colour", photos: jpg("colour", ["boxes", "pile", "stack", "ochre", "slate", "glow", "salt", "core", "resin", "orange", "green", "blue", "enflame"]) },
  { title: "Orders going out", photos: jpg("orders", ["packed", "bags", "desert", "mirror", "rows", "marble", "boost", "stacks"]) },
  { title: "Sneakers", photos: jpg("sneaker", ["350", "700-orange", "700-wave", "salt", "v3"]) },
];
