// what each stop on the home page says and shows
export const STOPS = [
  {
    word: "SHOP",
    line: "Find your next pair.",
    href: "/shop",
    action: "Shop all",
    images: [
      "/images/products/yeezy-boost-350-v2-salt.jpeg",
      "/images/products/yeezy-700-v3-azael-2023.jpeg",
      "/images/products/yeezy-foam-runner-ochre.jpeg",
    ],
  },
  {
    word: "COLLECTIONS",
    line: "Pick your silhouette.",
    href: "/collections",
    action: "Browse models",
    images: [
      "/images/collections/350.png",
      "/images/collections/500.png",
      "/images/collections/700.png",
    ],
  },
  {
    word: "ABOUT",
    line: "An independent Yeezy store in Lagos.",
    href: "/about",
    action: "Our story",
    images: ["/images/about/richard-s-PWbGQhuLfb0-unsplash.jpg"],
  },
  {
    word: "CONTACT",
    line: "+234 905 685 5608 · yeezyshop7@gmail.com",
    href: "/contact",
    action: "Send a message",
    images: [],
  },
];

export type Stop = (typeof STOPS)[number];
