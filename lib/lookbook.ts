const jpg = (prefix: string, names: string[]) => names.map((n) => `/images/lookbook/${prefix}-${n}.jpg`);

export const LOOKBOOK = [
  { title: "In the wild", photos: jpg("wild", ["pool", "beach", "street", "wood", "pairs"]) },
  { title: "Every colour", photos: jpg("colour", ["boxes", "pile", "stack", "ochre", "slate", "glow", "salt", "core"]) },
  { title: "Orders going out", photos: jpg("orders", ["packed", "bags", "desert", "mirror"]) },
];
