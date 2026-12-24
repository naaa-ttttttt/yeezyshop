const SHAPE = "M50 8 C72 6 94 24 90 46 C86 66 96 86 68 92 C46 97 40 76 22 74 C2 70 6 42 20 30 C32 20 30 10 50 8 Z";
const RINGS = Array.from({ length: 11 }, (_, i) => 1 - i * 0.085);
const GROUPS = ["-left-1/4 -top-1/4", "-bottom-1/4 -right-1/4", "left-1/4 top-1/4"];

// gold glow, turning contour rings and moving lettering
export default function WaveLines() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden bg-[radial-gradient(circle,rgba(212,175,55,0.22),transparent_65%)]">
      <style>{`@keyframes swirl { 50% { transform: rotate(40deg) scale(1.18); } } @keyframes slide { to { transform: translateX(-50%); } }`}</style>
      {GROUPS.map((place, g) => (
        <svg key={place} viewBox="0 0 100 100" className={`absolute h-full w-3/4 opacity-70 ${place}`}
          style={{ animation: `swirl ${14 + g * 5}s ease-in-out infinite` }}>
          {RINGS.map((size, i) => (
            <path key={size} d={SHAPE} fill="none" stroke={i % 2 ? "#d9b98a" : "#d4af37"} strokeWidth={i % 3 ? 0.7 : 1.8}
              strokeDasharray={i % 4 === 3 ? "2 6" : undefined} vectorEffect="non-scaling-stroke"
              transform={`translate(${50 - 50 * size} ${50 - 50 * size}) scale(${size})`} />
          ))}
        </svg>
      ))}
      <div className="absolute left-0 top-1/2 flex w-max -translate-y-1/2 whitespace-nowrap font-display text-[22vh] text-[#d4af37] opacity-15"
        style={{ animation: "slide 24s linear infinite" }}>
        <span>YEEZYSHOP NG • LAGOS • </span><span>YEEZYSHOP NG • LAGOS • </span>
      </div>
    </div>
  );
}
