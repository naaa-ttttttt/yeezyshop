"use client";

import { usePathname } from "next/navigation";

// Hides the site header/footer on pages that have their own (checkout).
export default function ChromeGate({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  if (path.startsWith("/checkout")) return null;
  return <>{children}</>;
}
