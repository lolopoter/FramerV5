"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./ui/Reveal";
import { Eyebrow } from "./ui/Eyebrow";
import { FAQS } from "@/lib/data";

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="bg-cream py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <Eyebrow>FAQ</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              className="mt-6 font-serif font-medium leading-[1.04] tracking-[-0.02em] text-ink"
              style={{ fontSize: "clamp(32px, 4.8vw, 60px)" }}
            >
              Everything You
              <br />
              <span className="italic font-normal">Need to Know</span>
            </h2>
          </Reveal>
        </div>

        <div className="mx-auto mt-14 max-w-[820px] space-y-4">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.06}>
                <div className="overflow-hidden rounded-[22px] bg-white shadow-[0_24px_60px_-45px_rgba(40,30,80,0.4)]">
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-6 px-7 py-6 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-serif text-[19px] font-medium text-ink sm:text-[22px]">
                      {f.q}
                    </span>
                    <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink/[0.05]">
                      <span className="absolute h-0.5 w-3.5 rounded-full bg-ink" />
                      <span
                        className={`absolute h-3.5 w-0.5 rounded-full bg-ink transition-transform duration-300 ${
                          isOpen ? "scale-y-0" : "scale-y-100"
                        }`}
                      />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="max-w-[64ch] px-7 pb-7 text-[16px] leading-relaxed text-ink/55">
                          {f.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
