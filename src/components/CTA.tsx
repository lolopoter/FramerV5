import Image from "next/image";
import Reveal from "./ui/Reveal";
import { CTA_IMAGES } from "@/lib/data";

export default function CTA() {
  return (
    <section
      id="cta"
      className="relative overflow-hidden pt-24 pb-28 sm:pt-28 sm:pb-32"
      style={{
        background:
          "linear-gradient(180deg,#f0eee9 0%,#f0eee9 45%,#e6d8f3 80%,#d8c2ef 100%)",
      }}
    >
      <div className="container-x flex flex-col items-center text-center">
        {/* Fanned cards */}
        <Reveal y={40}>
          <div className="relative mb-12 h-[300px] w-[340px] sm:h-[330px] sm:w-[440px]">
            {/* left */}
            <div className="absolute left-0 top-6 h-[240px] w-[180px] -rotate-[9deg] overflow-hidden rounded-[26px] shadow-[0_30px_60px_-30px_rgba(40,30,80,0.5)] ring-1 ring-white/40 sm:h-[270px] sm:w-[200px]">
              <Image src={`/assets/${CTA_IMAGES[0]}.jpg`} alt="" fill sizes="200px" className="object-cover" />
            </div>
            {/* right */}
            <div className="absolute right-0 top-6 h-[240px] w-[180px] rotate-[9deg] overflow-hidden rounded-[26px] shadow-[0_30px_60px_-30px_rgba(40,30,80,0.5)] ring-1 ring-white/40 sm:h-[270px] sm:w-[200px]">
              <Image src={`/assets/${CTA_IMAGES[2]}.jpg`} alt="" fill sizes="200px" className="object-cover" />
            </div>
            {/* center */}
            <div className="absolute left-1/2 top-0 z-10 h-[270px] w-[200px] -translate-x-1/2 overflow-hidden rounded-[26px] shadow-[0_40px_80px_-30px_rgba(40,30,80,0.6)] ring-1 ring-white/50 sm:h-[300px] sm:w-[224px]">
              <Image src={`/assets/${CTA_IMAGES[1]}.jpg`} alt="" fill sizes="224px" className="object-cover" />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <h2
            className="font-serif font-medium leading-[1.02] tracking-[-0.02em] text-ink"
            style={{ fontSize: "clamp(36px, 5.6vw, 70px)" }}
          >
            You deserve to feel
            <br />
            alive and at peace.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-[46ch] text-[16px] leading-relaxed text-ink/55 sm:text-[17px]">
            Your transformation is one conversation away. Book a free discovery
            call — no pressure, just possibility.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <a href="#cta" className="btn-dark mt-9 px-8 py-4">
            Book your free discovery call
          </a>
        </Reveal>
      </div>
    </section>
  );
}
