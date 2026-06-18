import Image from "next/image";
import Reveal from "./ui/Reveal";
import { Eyebrow } from "./ui/Eyebrow";
import { PROGRAMS } from "@/lib/data";

const AVATARS = ["hero-1", "hero-6", "hero-4", "hero-13"];

export default function Programs() {
  return (
    <section id="programs" className="bg-cream py-24 sm:py-32">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Sticky left */}
          <div className="lg:sticky lg:top-28 lg:h-fit lg:self-start">
            <Reveal>
              <Eyebrow>what we offer</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2
                className="mt-6 font-serif font-medium leading-[1.04] tracking-[-0.02em] text-ink"
                style={{ fontSize: "clamp(32px, 4.4vw, 56px)" }}
              >
                Programs Designed for{" "}
                <span className="italic font-normal">Deep Transformation</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[44ch] text-[16px] leading-relaxed text-ink/55">
                We blend ancient mindfulness with modern neuroscience,
                breathwork, somatic healing, and personalized coaching to meet
                you where you are.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-9 flex items-center gap-4">
                <div className="flex -space-x-3">
                  {AVATARS.map((a) => (
                    <span
                      key={a}
                      className="relative inline-block h-11 w-11 overflow-hidden rounded-full ring-4 ring-cream"
                    >
                      <Image src={`/assets/${a}.jpg`} alt="" fill sizes="44px" className="object-cover" />
                    </span>
                  ))}
                </div>
                <p className="max-w-[18ch] text-[15px] font-medium leading-tight text-ink/70">
                  <span className="text-ink">259,000+ lives</span> changed. Yours
                  could be next.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <a href="#cta" className="btn-dark mt-8 px-7 py-3.5">
                Begin your journey
              </a>
            </Reveal>
          </div>

          {/* Cards */}
          <div className="flex flex-col gap-6">
            {PROGRAMS.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08} y={40}>
                <article className="rounded-[30px] bg-white p-4 shadow-[0_30px_70px_-45px_rgba(40,30,80,0.5)] transition-transform duration-500 hover:-translate-y-1">
                  <div className="relative h-[300px] overflow-hidden rounded-[22px] sm:h-[360px]">
                    <Image
                      src={`/assets/${p.image}.jpg`}
                      alt={p.title}
                      fill
                      sizes="(max-width:1024px) 100vw, 620px"
                      className="object-cover"
                    />
                  </div>
                  <div className="px-3 pb-3 pt-6">
                    <h3 className="font-serif text-[26px] font-medium leading-tight text-ink sm:text-[30px]">
                      {p.title}
                    </h3>
                    <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-ink/55">
                      {p.description}
                    </p>
                    <div className="mt-6 flex items-center justify-between">
                      <span className="text-[18px] font-semibold text-ink">
                        {p.price}
                      </span>
                      <span className="rounded-full bg-ink/[0.06] px-4 py-2 text-[13px] font-medium text-ink/70">
                        {p.category}
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
