import Reveal from "./ui/Reveal";
import { Eyebrow } from "./ui/Eyebrow";
import { STATS } from "@/lib/data";

const dots =
  "radial-gradient(rgba(255,255,255,0.55) 1px, transparent 1.4px)";

export default function Impact() {
  return (
    <section id="impact" className="relative bg-cream py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <Eyebrow>Our Impact</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              className="mt-6 font-serif font-medium leading-[1.02] tracking-[-0.02em] text-ink"
              style={{ fontSize: "clamp(34px, 5.2vw, 64px)" }}
            >
              Numbers that
              <br />
              <span className="italic font-normal">speak</span> to the soul
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[46ch] text-[16px] leading-relaxed text-ink/55 sm:text-[17px]">
              Real transformation, real people. Every number here represents a
              life that chose to begin.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.12} y={36}>
              <div
                className="relative flex h-[340px] flex-col justify-end overflow-hidden rounded-[28px] p-8 shadow-[0_30px_60px_-30px_rgba(40,30,80,0.45)]"
                style={{ background: s.gradient }}
              >
                <div
                  className="absolute inset-0 opacity-60"
                  style={{
                    backgroundImage: dots,
                    backgroundSize: "16px 16px",
                    maskImage:
                      "radial-gradient(120% 90% at 20% 10%, #000 0%, transparent 55%)",
                    WebkitMaskImage:
                      "radial-gradient(120% 90% at 20% 10%, #000 0%, transparent 55%)",
                  }}
                />
                <div className="relative">
                  <div
                    className="font-serif font-medium tracking-[-0.02em] text-ink"
                    style={{ fontSize: "clamp(44px, 6vw, 68px)" }}
                  >
                    {s.value}
                  </div>
                  <div className="mt-1 text-[16px] font-medium text-ink/70">
                    {s.label}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
