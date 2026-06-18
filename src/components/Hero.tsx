"use client";

import { motion } from "framer-motion";
import Particles from "./ui/Particles";
import FloatingGallery from "./FloatingGallery";

const ease = [0.22, 1, 0.36, 1] as const;

const AVATARS = ["hero-1", "hero-6", "hero-13", "hero-4", "hero-5"];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative w-full overflow-hidden pb-2"
      style={{
        background:
          "radial-gradient(82% 112% at 48.2% 0%, #1a2276 30%, #302e9a 52.8%, #c6a7e4 74.2%, #eec6e3 85.5%, #f0eee9 100%)",
      }}
    >
      {/* Electric blue glow ring */}
      <div className="pointer-events-none absolute left-1/2 top-[22%] z-0 h-[62vh] w-[96vw] max-w-[1180px] -translate-x-1/2 -translate-y-1/2">
        <div
          className="animate-glow-soft absolute inset-0"
          style={{
            background:
              "radial-gradient(closest-side, rgba(83,96,255,0.62), rgba(60,52,205,0.3) 46%, rgba(60,52,205,0) 72%)",
            filter: "blur(26px)",
          }}
        />
      </div>
      <div className="pointer-events-none absolute left-1/2 top-[24%] z-0 h-[66vh] w-[128vw] max-w-[1600px] -translate-x-1/2 -translate-y-1/2">
        <div
          className="animate-glow-soft absolute inset-0"
          style={{
            backgroundImage: "url(/assets/glow.png)",
            backgroundSize: "contain",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
          }}
        />
      </div>

      {/* twinkling particles confined to the dark upper area */}
      <Particles className="z-0 h-[70%]" count={54} seed={11} />

      <div className="container-x relative z-10 flex min-h-[100svh] flex-col items-center pt-32 sm:pt-36">
        {/* Trusted badge */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.2 }}
          className="flex items-center gap-3 rounded-full bg-white/10 py-2 pl-2 pr-5 backdrop-blur-md ring-1 ring-white/20"
        >
          <div className="flex -space-x-2.5">
            {AVATARS.map((a) => (
              <span
                key={a}
                className="relative inline-block h-7 w-7 overflow-hidden rounded-full ring-2 ring-white/70"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/assets/${a}.jpg`} alt="" className="h-full w-full object-cover" />
              </span>
            ))}
          </div>
          <span className="text-[13px] text-white/90">
            <span className="font-semibold text-white">200k+</span> Trusted People
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.32 }}
          className="mt-8 max-w-5xl text-center font-serif font-medium leading-[1.0] tracking-[-0.02em] text-white"
          style={{ fontSize: "clamp(40px, 7vw, 78px)" }}
        >
          Quiet the Noise
          <br />
          <span className="italic font-normal">Awaken</span> Your True Self
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.5 }}
          className="mt-6 max-w-[40ch] text-center text-[17px] leading-relaxed text-white/75 sm:text-[19px]"
        >
          A haven for those seeking clarity and inner transformation.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.64 }}
          className="mt-9"
        >
          <a href="#cta" className="btn-light px-8 py-4 text-[15px]">
            Begin your journey
          </a>
        </motion.div>

        {/* Floating gallery */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.8 }}
          className="mt-auto w-screen pt-12"
        >
          <FloatingGallery />
        </motion.div>
      </div>
    </section>
  );
}
