"use client";

import Image from "next/image";
import { HERO_GALLERY } from "@/lib/data";

const CARD_STYLES = [
  { h: 196, rot: -4, mt: 18 },
  { h: 232, rot: 2, mt: 0 },
  { h: 180, rot: 5, mt: 36 },
  { h: 214, rot: -3, mt: 10 },
  { h: 200, rot: 3, mt: 28 },
  { h: 236, rot: -2, mt: 4 },
  { h: 184, rot: 4, mt: 30 },
  { h: 208, rot: -5, mt: 14 },
];

export default function FloatingGallery() {
  const loop = [...HERO_GALLERY, ...HERO_GALLERY];

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, #000 7%, #000 93%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, #000 7%, #000 93%, transparent)",
      }}
    >
      <div className="marquee-track gap-5 px-3 py-6">
        {loop.map((img, i) => {
          const s = CARD_STYLES[i % CARD_STYLES.length];
          const w = Math.round(s.h * 0.74);
          return (
            <div
              key={`${img}-${i}`}
              className="group relative shrink-0 animate-floaty"
              style={{
                marginTop: s.mt,
                animationDelay: `${(i % 6) * 0.6}s`,
              }}
            >
              <div
                className="relative overflow-hidden rounded-[26px] shadow-[0_24px_60px_-24px_rgba(20,16,60,0.55)] ring-1 ring-white/40 transition-transform duration-500 group-hover:!rotate-0 group-hover:scale-[1.04]"
                style={{
                  width: w,
                  height: s.h,
                  transform: `rotate(${s.rot}deg)`,
                }}
              >
                <Image
                  src={`/assets/${img}.jpg`}
                  alt=""
                  fill
                  sizes="200px"
                  className="object-cover"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
