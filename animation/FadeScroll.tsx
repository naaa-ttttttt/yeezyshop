"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = { children: ReactNode; className?: string; delay?: number };

// fades its content in when it enters the screen and out when it leaves
export default function FadeScroll({ children, className = "", delay = 0 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const watcher = new IntersectionObserver(
      ([entry]) => setShown(entry.isIntersecting),
      { rootMargin: "-12% 0px" },
    );
    watcher.observe(ref.current);
    return () => watcher.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      <div
        style={{ transitionDelay: `${delay}ms` }}
        className={`h-full transition-[opacity,translate] duration-700 ${shown ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0"}`}
      >
        {children}
      </div>
    </div>
  );
}
