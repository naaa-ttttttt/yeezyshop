import type { CSSProperties } from "react";

// fixed pattern, so server and browser draw the same dots
const DOTS = Array.from({ length: 40 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  top: `${(i * 53) % 100}%`,
  width: 2 + (i % 3),
  height: 2 + (i % 3),
  animationDuration: `${14 + (i % 7) * 3}s`,
  animationDelay: `-${i % 11}s`,
  "--x": `${(i % 2 ? 1 : -1) * (30 + (i % 5) * 15)}px`,
  "--y": `${(i % 3 ? -1 : 1) * (40 + (i % 4) * 20)}px`,
}));

export default function DriftingDots() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {DOTS.map((dot, i) => (
        <span key={i} className="dot" style={dot as CSSProperties} />
      ))}
    </div>
  );
}
