"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import MagneticButton from "../ui/MagneticButton";
import AnimatedCounter from "../ui/AnimatedCounter";
import Portrait from "../ui/Portrait";
import FloatingShapes from "../ui/FloatingShapes";
import { Icons } from "../ui/Icons";
import { creator, heroStats } from "@/lib/data";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.35 } },
};
const item = {
  hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yImg = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden px-5 pb-16 pt-28 md:pt-24"
    >
      {/* animated mesh background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-[#fff6fb] via-white to-[#f7f1ff]" />
        <motion.div
          className="absolute inset-0 gradient-mesh"
          style={{ backgroundSize: "180% 180%" }}
          animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      <FloatingShapes />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-8">
        {/* LEFT — info */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          style={{ y: yText, opacity }}
          className="order-2 md:order-1"
        >
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-pink-deep">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pink opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-pink" />
              </span>
              Available for collabs
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 font-display text-6xl font-semibold leading-[0.95] tracking-tight sm:text-7xl lg:text-[5.5rem]"
          >
            {creator.name.split(" ").map((word, i) => (
              <span key={i} className="block overflow-hidden">
                <motion.span variants={item} className="block">
                  {i === 1 ? (
                    <span className="text-gradient">{word}</span>
                  ) : (
                    word
                  )}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-4 text-lg font-medium text-ink/80 md:text-xl"
          >
            {creator.role}
          </motion.p>

          <motion.p
            variants={item}
            className="mt-5 max-w-md text-base leading-relaxed text-ink/60"
          >
            “{creator.intro}”
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
            <MagneticButton href="#showcase" variant="primary">
              View Portfolio <Icons.arrow className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton href="#contact" variant="ghost">
              Work With Me
            </MagneticButton>
          </motion.div>

          {/* stats */}
          <motion.div
            variants={item}
            className="mt-10 grid max-w-md grid-cols-3 gap-3"
          >
            {heroStats.map((s) => (
              <div
                key={s.label}
                className="group rounded-3xl glass p-4 shadow-soft transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="font-display text-3xl font-bold text-gradient">
                  <AnimatedCounter value={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-1 text-[11px] font-medium uppercase tracking-wide text-ink/55">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* RIGHT — portrait */}
        <motion.div
          style={{ y: yImg }}
          className="order-1 flex justify-center md:order-2 md:justify-end"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="relative w-full max-w-[26rem]"
          >
            {/* floating portrait */}
            <motion.div
              animate={{ y: [0, -18, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="will-animate"
            >
              <Portrait
                src={creator.photo}
                position="object-top"
                className="aspect-[4/5] w-full shadow-[0_40px_120px_-30px_rgba(184,140,255,0.6)]"
                alt={creator.name}
              />
            </motion.div>

            {/* floating glass badges */}
            <motion.div
              animate={{ y: [0, 14, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-4 top-12 rounded-2xl glass px-4 py-3 shadow-soft"
            >
              <div className="text-xs font-semibold text-ink/60">Avg. view rate</div>
              <div className="font-display text-xl font-bold text-pink-deep">92%</div>
            </motion.div>

            <motion.div
              animate={{ y: [0, -16, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -right-3 bottom-16 flex items-center gap-2 rounded-2xl glass px-4 py-3 shadow-soft"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-pink to-lavender text-white">
                <Icons.play className="h-4 w-4" />
              </span>
              <div>
                <div className="text-xs font-semibold text-ink/60">Latest drop</div>
                <div className="text-sm font-bold">5.1M views</div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-ink/20 p-1.5">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="h-1.5 w-1.5 rounded-full bg-ink/40"
          />
        </div>
      </motion.div>
    </section>
  );
}
