import Image from "next/image";
import Reveal from "./ui/Reveal";
import { Eyebrow } from "./ui/Eyebrow";
import { RING_IMAGES } from "@/lib/data";

export default function Ebook() {
  const n = RING_IMAGES.length;
  const radius = 43; // percent

  return (
    <section id="ebook" className="relative overflow-hidden bg-cream py-24 sm:py-32">
      <div className="container-x">
        <div className="relative mx-auto aspect-square w-full max-w-[720px]">
          {/* Rotating ring */}
          <div className="ring-spin absolute inset-0">
            {RING_IMAGES.map((img, idx) => {
              const angle = (idx / n) * Math.PI * 2;
              const left = 50 + radius * Math.cos(angle);
              const top = 50 + radius * Math.sin(angle);
              return (
                <div
                  key={img}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${left}%`, top: `${top}%` }}
                >
                  <div className="ring-spin-rev h-[clamp(52px,11vw,96px)] w-[clamp(52px,11vw,96px)] overflow-hidden rounded-[18px] shadow-[0_16px_36px_-18px_rgba(40,30,80,0.5)] ring-1 ring-white/50">
                    <div className="relative h-full w-full">
                      <Image
                        src={`/assets/${img}.jpg`}
                        alt=""
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Center content */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="flex max-w-[360px] flex-col items-center px-6 text-center"
              style={{
                background:
                  "radial-gradient(60% 55% at 50% 50%, #f0eee9 0%, #f0eee9 58%, rgba(240,238,233,0) 100%)",
              }}
            >
              <Reveal>
                <Eyebrow>free gift</Eyebrow>
              </Reveal>
              <Reveal delay={0.05}>
                <h2
                  className="mt-5 font-serif font-medium leading-[1.0] tracking-[-0.02em] text-ink"
                  style={{ fontSize: "clamp(40px, 7vw, 76px)" }}
                >
                  Free
                  <br />
                  <span className="italic font-normal">E-book</span>
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-5 max-w-[28ch] text-[15px] leading-relaxed text-ink/55">
                  Download our free guide and begin transforming your mornings.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <a href="#cta" className="btn-dark mt-7 px-7 py-3.5">
                  Download E-Book
                </a>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
