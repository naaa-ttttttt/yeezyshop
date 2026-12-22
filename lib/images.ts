export const IMAGES = {
  hero: "/images/hero.png",
  brand: "/images/shoe-circle.png",
  glowGreen: "/images/glow-green.png",
  nike: "/images/nike-yeezy.png",
  logo: "/images/logo.png",
  c350: "/images/collections/350.png",
  c500: "/images/collections/500.png",
  c700: "/images/collections/700.png",
  cFoam: "/images/collections/foam.png",
  c750: "/images/collections/750.png",
};

// product id or collection slug to photo
export const PHOTOS: Record<string, string | undefined> = {
  "glow-green": IMAGES.glowGreen,
  slides: IMAGES.glowGreen,
  nike: IMAGES.nike,
  "nike-air-yeezy": IMAGES.nike,
  "350": IMAGES.c350,
  "500": IMAGES.c500,
  "700": IMAGES.c700,
  foam: IMAGES.cFoam,
  "750": IMAGES.c750,
};
