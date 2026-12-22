import { PRODUCT_PHOTOS } from "./product-photos";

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

// each product's main photo (first in its list)
const productFirstPhotos = Object.fromEntries(
  Object.entries(PRODUCT_PHOTOS).map(([id, list]) => [id, list[0]]),
);

// product id or collection slug to photo
export const PHOTOS: Record<string, string | undefined> = {
  slides: IMAGES.glowGreen,
  nike: IMAGES.nike,
  "nike-air-yeezy": IMAGES.nike,
  "350": IMAGES.c350,
  "500": IMAGES.c500,
  "700": IMAGES.c700,
  foam: IMAGES.cFoam,
  "750": IMAGES.c750,
  ...productFirstPhotos,
};
