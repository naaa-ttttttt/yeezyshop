import BuildingTour from "@/features/gallery/BuildingTour";
import type { Metadata, Viewport } from "next";
import { Playfair, Alata, Source_Code_Pro } from "next/font/google";
import "./globals.css";
import DriftingDots from "@/components/ui/DriftingDots";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import BackToTop from "@/components/layout/BackToTop";
import MobileTabBar from "@/components/layout/MobileTabBar";
import ChromeGate from "@/components/layout/ChromeGate";
import { CartProvider } from "@/features/cart/CartContext";
import BagDrawer from "@/features/cart/BagDrawer";
import SmoothScroll from "@/animation/SmoothScroll";

const playfair = Playfair({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const alata = Alata({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-alata",
  display: "swap",
});

const sourceCode = Source_Code_Pro({
  subsets: ["latin"],
  variable: "--font-source-code",
  display: "swap",
});

export const metadata: Metadata = {
  title: "YEEZYSHOP NG",
  description: "Authentic Yeezy slides and silhouettes, delivered in Lagos.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
};

const THEME_SCRIPT = `try{var t=localStorage.getItem("theme");if(t==="dark"||t==="light")document.documentElement.setAttribute("data-theme",t)}catch(e){}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${playfair.variable} ${alata.variable} ${sourceCode.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <div className="scroll-bar" aria-hidden="true" />
        <DriftingDots />
        <SmoothScroll />
        <CartProvider>
        <ChromeGate>
          <Header />
        </ChromeGate>
        <BuildingTour />{children}
        <ChromeGate>
          <Footer />
          <WhatsAppButton />
          <BackToTop />
          <MobileTabBar />
        </ChromeGate>
        <BagDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
