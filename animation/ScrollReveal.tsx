"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const vh = window.innerHeight;
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("section, footer"),
    )
      .filter((el) => !el.querySelector("[data-reveal]"))
      .filter((el) => !el.hasAttribute("data-no-reveal"))
      .filter((el) => el.getBoundingClientRect().top > vh * 0.9);

    targets.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(40px)";
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.style.transition =
            "opacity 700ms cubic-bezier(0.2,0.7,0.2,1), transform 700ms cubic-bezier(0.2,0.7,0.2,1)";
          el.style.opacity = "1";
          el.style.transform = "none";
          setTimeout(() => {
            el.style.transition = "";
            el.style.opacity = "";
            el.style.transform = "";
          }, 800);
          io.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    targets.forEach((el) => io.observe(el));

    return () => io.disconnect();
  }, [pathname]);

  return null;
}
