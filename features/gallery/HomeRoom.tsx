"use client";

import { usePathname } from "next/navigation";
import GalleryRoom from "./GalleryRoom";

export default function HomeRoom() {
  if (usePathname() !== "/") return null;
  return (
    <div className="relative -z-10">
      <GalleryRoom />
    </div>
  );
}
