import Image from "next/image";
import Reveal from "./ui/Reveal";
import { Eyebrow } from "./ui/Eyebrow";

export default function Philosophy() {
  return (
    <section id="philosophy" className="bg-cream pb-24 sm:pb-32">
      <div className="container-x">
        <Reveal y={40}>
          <div className="grid items-stretch gap-4 rounded-[34px] bg-white p-4 shadow-[0_40px_90px_-50px_rgba(40,30,80,0.4)] lg:grid-cols-2 lg:p-5">
            {/* Left text */}
            <div className="flex flex-col justify-center px-5 py-8 sm:px-9 sm:py-12">
              <Eyebrow className="self-start">Our philosophy</Eyebrow>
              <h2
                className="mt-6 font-serif font-medium leading-[1.05] tracking-[-0.02em] text-ink"
                style={{ fontSize: "clamp(30px, 3.6vw, 50px)" }}
              >
                Healing is not a <span className="italic font-normal">destination</span> — it&apos;s a
                practice.
              </h2>
              <p className="mt-6 max-w-[48ch] text-[16px] leading-relaxed text-ink/55">
                Our approach weaves together ancient mindfulness traditions with
                modern neuroscience, breathwork, somatic healing, and
                personalized coaching to meet you exactly where you are.
              </p>
              <a href="#cta" className="btn-dark mt-9 self-start px-7 py-3.5">
                Begin your journey
              </a>
            </div>

            {/* Right image */}
            <div className="relative min-h-[420px] overflow-hidden rounded-[26px] lg:min-h-[520px]">
              <Image
                src="/assets/philosophy.jpg"
                alt="A woman finding peace in the morning light"
                fill
                sizes="(max-width:1024px) 100vw, 600px"
                className="object-cover"
              />

              {/* Find your peace badge */}
              <div className="absolute right-4 top-4 flex items-center gap-2 rounded-full bg-white/15 py-2 pl-3 pr-4 text-[12px] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-md ring-1 ring-white/30">
                <span aria-hidden>🕊️</span> Find your peace
              </div>

              {/* 94% stat card */}
              <div className="absolute bottom-4 left-4 max-w-[230px] rounded-[22px] bg-white/15 p-5 backdrop-blur-xl ring-1 ring-white/25">
                <div className="font-serif text-[40px] font-medium leading-none text-white">
                  94%
                </div>
                <div className="mt-2 text-[13px] font-medium uppercase leading-snug tracking-[0.12em] text-white/85">
                  Report lasting peace within 30 days
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
