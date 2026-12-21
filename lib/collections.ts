export type Collection = {
  slug: string;
  name: string;
  meta: string;
  featured?: boolean;
};

// Sample data from the Stitch design. Bumpa replaces this later.
export const COLLECTIONS: Collection[] = [
  {
    slug: "slides",
    name: "Yeezy Slides",
    meta: "12 COLOURWAYS • FROM ₦45,000",
    featured: true,
  },
  { slug: "350", name: "Yeezy 350", meta: "PRIMEKNIT" },
  { slug: "500", name: "Yeezy 500", meta: "ADIPRENE" },
  { slug: "700", name: "Yeezy 700", meta: "WAVE RUNNER" },
  { slug: "foam", name: "Yeezy Foam RNNR", meta: "ALGAE FOAM" },
  { slug: "750", name: "Yeezy 750", meta: "HIGH-TOP SUEDE" },
  { slug: "nike", name: "Nike x Yeezy", meta: "COLLECTOR VAULT" },
];
