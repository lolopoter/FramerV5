"use client";

import { useMemo } from "react";

// Deterministic pseudo-random so SSR and client match.
function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function Particles({
  count = 46,
  seed = 7,
  className = "",
  color = "rgba(255,255,255,0.9)",
}: {
  count?: number;
  seed?: number;
  className?: string;
  color?: string;
}) {
  const dots = useMemo(() => {
    const rand = mulberry32(seed);
    return Array.from({ length: count }, () => ({
      top: rand() * 100,
      left: rand() * 100,
      size: 1 + rand() * 2.4,
      delay: rand() * 4,
      dur: 2.5 + rand() * 3.5,
      op: 0.25 + rand() * 0.6,
    }));
  }, [count, seed]);

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {dots.map((d, i) => (
        <span
          key={i}
          className="absolute rounded-full"
          style={{
            top: `${d.top}%`,
            left: `${d.left}%`,
            width: d.size,
            height: d.size,
            background: color,
            opacity: d.op,
            boxShadow: `0 0 ${d.size * 3}px ${color}`,
            animation: `glow-pulse ${d.dur}s ease-in-out ${d.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
