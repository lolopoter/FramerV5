import Image from "next/image";
import Reveal from "./ui/Reveal";
import { Eyebrow } from "./ui/Eyebrow";
import { STORIES } from "@/lib/data";

export default function Stories() {
  return (
    <section id="stories" className="bg-cream py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <Eyebrow>Real Stories</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              className="mt-6 font-serif font-medium leading-[1.04] tracking-[-0.02em] text-ink"
              style={{ fontSize: "clamp(32px, 4.6vw, 58px)" }}
            >
              Women Who Found Their
              <br />
              <span className="italic font-normal">Way Home</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[44ch] text-[16px] leading-relaxed text-ink/55">
              Every story here began with a single decision—to choose
              themselves.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {STORIES.map((s, i) => (
            <Reveal key={s.name} delay={i * 0.1} y={40}>
              <article className="group relative aspect-[3/4] overflow-hidden rounded-[28px] shadow-[0_30px_70px_-45px_rgba(40,30,80,0.55)]">
                <Image
                  src={`/assets/${s.image}.jpg`}
                  alt={s.name}
                  fill
                  sizes="(max-width:768px) 100vw, 400px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-serif text-[26px] font-medium leading-tight text-white">
                    {s.name}
                  </h3>
                  <p className="mt-1 text-[14px] font-medium text-white/80">
                    {s.role}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
