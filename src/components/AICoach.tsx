"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./ui/Reveal";
import { Eyebrow } from "./ui/Eyebrow";
import { AI_MESSAGES } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

export default function AICoach() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % AI_MESSAGES.length), 2800);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      id="ai-coach"
      className="relative overflow-hidden py-24 sm:py-32"
      style={{
        background:
          "radial-gradient(120% 80% at 50% 0%, #f5effb 0%, #f0eee9 55%)",
      }}
    >
      <div className="container-x">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <Eyebrow>new feature</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              className="mt-6 font-serif font-medium leading-[1.02] tracking-[-0.02em] text-ink"
              style={{ fontSize: "clamp(32px, 4.8vw, 60px)" }}
            >
              Your Personal
              <br />
              <span className="italic font-normal">AI Wellness</span> Coach
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[52ch] text-[16px] leading-relaxed text-ink/55 sm:text-[17px]">
              Available 24/7, your AI coach remembers your journey, understands
              your patterns, and offers personalized guidance — from morning
              meditations to late-night anxiety support.
            </p>
          </Reveal>
        </div>

        {/* Phone + notifications */}
        <Reveal delay={0.1} y={48}>
          <div className="relative mx-auto mt-16 flex max-w-[760px] items-center justify-center">
            <Phone />

            {/* Rotating notification stack */}
            <div className="absolute left-1/2 top-[58%] z-20 w-[300px] max-w-[80vw] -translate-x-1/2">
              <div className="relative h-[88px]">
                {/* stacked ghosts */}
                <div className="absolute inset-x-3 top-3 h-full rounded-2xl bg-white/60 shadow-md" />
                <div className="absolute inset-x-1.5 top-1.5 h-full rounded-2xl bg-white/80 shadow-md" />
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 14, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -14, scale: 0.96 }}
                    transition={{ duration: 0.5, ease }}
                    className="absolute inset-0 flex items-center gap-3 rounded-2xl bg-white p-3.5 shadow-[0_20px_45px_-20px_rgba(40,30,80,0.45)] ring-1 ring-black/5"
                  >
                    <span className="relative flex h-11 w-11 shrink-0 overflow-hidden rounded-[14px]">
                      <Image src="/assets/ai-icon.png" alt="" fill sizes="44px" className="object-cover" />
                    </span>
                    <span className="text-[14px] font-medium leading-snug text-ink">
                      {AI_MESSAGES[i]}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-16 flex justify-center">
            <a href="#cta" className="btn-dark px-8 py-4">
              Download App
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Phone() {
  return (
    <div className="relative h-[560px] w-[280px] rounded-[46px] bg-ink p-2.5 shadow-[0_50px_120px_-40px_rgba(40,30,80,0.6)] sm:h-[600px] sm:w-[300px]">
      <div
        className="relative h-full w-full overflow-hidden rounded-[38px]"
        style={{
          background:
            "linear-gradient(170deg,#b9a4e6 0%,#cdb6ec 35%,#e7d2f0 70%,#f3e6f3 100%)",
        }}
      >
        {/* dynamic island */}
        <div className="absolute left-1/2 top-3 z-10 h-7 w-24 -translate-x-1/2 rounded-full bg-black" />

        {/* status time */}
        <div className="absolute left-6 top-4 z-0 text-[13px] font-semibold text-ink/80">
          9:41
        </div>

        {/* online pill */}
        <div className="absolute left-1/2 top-20 flex -translate-x-1/2 items-center gap-2 rounded-full bg-white/55 px-4 py-2 backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
          <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink/80">
            Luna is online
          </span>
        </div>

        {/* welcome bubble */}
        <div className="absolute inset-x-5 bottom-6 flex items-end gap-2.5">
          <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full ring-2 ring-white/70">
            <Image src="/assets/ai-icon.png" alt="" fill sizes="36px" className="object-cover" />
          </span>
          <div className="rounded-[20px] rounded-bl-md bg-white/85 px-4 py-3 text-[13px] leading-snug text-ink/75 shadow-sm backdrop-blur">
            Good morning. Ready to begin today&apos;s ritual together?
          </div>
        </div>
      </div>
    </div>
  );
}
