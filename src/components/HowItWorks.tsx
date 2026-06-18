"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./ui/Reveal";
import { Eyebrow } from "./ui/Eyebrow";
import { STEPS } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;
const DURATION = 5000;

export default function HowItWorks() {
  const [active, setActive] = useState(0);

  const next = useCallback(
    () => setActive((a) => (a + 1) % STEPS.length),
    []
  );

  useEffect(() => {
    const t = setTimeout(next, DURATION);
    return () => clearTimeout(t);
  }, [active, next]);

  const step = STEPS[active];

  return (
    <section id="how-it-works" className="bg-cream py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <Eyebrow>how it works</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              className="mt-6 font-serif font-medium leading-[1.04] tracking-[-0.02em] text-ink"
              style={{ fontSize: "clamp(32px, 4.6vw, 58px)" }}
            >
              Your Path to <span className="italic font-normal">Wholeness</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[44ch] text-[16px] leading-relaxed text-ink/55">
              A sanctuary for modern souls seeking clarity, peace, and deep inner
              transformation.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Image */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[30px] shadow-[0_40px_90px_-50px_rgba(40,30,80,0.5)] sm:aspect-[5/4]">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={step.image}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1 }}
                transition={{ duration: 0.9, ease }}
                className="absolute inset-0"
              >
                <Image
                  src={`/assets/${step.image}.jpg`}
                  alt={step.title}
                  fill
                  sizes="(max-width:1024px) 100vw, 600px"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Content */}
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5, ease }}
              >
                <span className="text-[13px] font-semibold uppercase tracking-[0.2em] text-[#5b3da6]">
                  {step.step}
                </span>
                <h3
                  className="mt-4 font-serif font-medium leading-tight tracking-[-0.02em] text-ink"
                  style={{ fontSize: "clamp(32px, 4.4vw, 52px)" }}
                >
                  {step.title}
                </h3>
                <p className="mt-5 max-w-[42ch] text-[17px] leading-relaxed text-ink/55">
                  {step.description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Progress segments */}
            <div className="mt-10 flex gap-3">
              {STEPS.map((s, i) => (
                <button
                  key={s.step}
                  onClick={() => setActive(i)}
                  aria-label={`Go to ${s.title}`}
                  className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-ink/10"
                >
                  {i < active && (
                    <span className="absolute inset-0 rounded-full bg-ink" />
                  )}
                  {i === active && (
                    <motion.span
                      key={active}
                      className="absolute inset-y-0 left-0 rounded-full bg-ink"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: DURATION / 1000, ease: "linear" }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
