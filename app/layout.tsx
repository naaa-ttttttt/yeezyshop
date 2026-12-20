import type { Metadata, Viewport } from "next";
import { Playfair, Alata, Source_Code_Pro } from "next/font/google";
import "./globals.css";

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
    { media: "(prefers-color-scheme: dark)", color: "#07140D" },
    { media: "(prefers-color-scheme: light)", color: "#F3F2E8" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${alata.variable} ${sourceCode.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
