export type Collection = {
  slug: string;
  name: string;
  meta: string;
  featured?: boolean;
};

// Sample data from the Stitch design. Bumpa replaces this later.
export const COLLECTIONS: Collection[] = [
  {
    slug: "yeezy-slides",
    name: "Yeezy Slides",
    meta: "12 COLOURWAYS • FROM ₦45,000",
    featured: true,
  },
  { slug: "yeezy-350", name: "Yeezy 350", meta: "PRIMEKNIT" },
  { slug: "yeezy-500", name: "Yeezy 500", meta: "ADIPRENE" },
  { slug: "yeezy-700", name: "Yeezy 700", meta: "WAVE RUNNER" },
  { slug: "yeezy-foam-rnnr", name: "Yeezy Foam RNNR", meta: "ALGAE FOAM" },
  { slug: "yeezy-750", name: "Yeezy 750", meta: "HIGH-TOP SUEDE" },
  { slug: "nike-x-yeezy", name: "Nike x Yeezy", meta: "COLLECTOR VAULT" },
];
