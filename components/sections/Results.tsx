"use client";

import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "../ui/Reveal";
import AnimatedCounter from "../ui/AnimatedCounter";
import { Icons } from "../ui/Icons";
import { metrics, testimonials } from "@/lib/data";

export default function Results() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);

  const go = useCallback(
    (next: number) => {
      setDir(next > index || (index === testimonials.length - 1 && next === 0) ? 1 : -1);
      setIndex((next + testimonials.length) % testimonials.length);
    },
    [index]
  );

  useEffect(() => {
    const t = setInterval(() => {
      setDir(1);
      setIndex((i) => (i + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(t);
  }, []);

  const t = testimonials[index];

  return (
    <section id="results" className="relative overflow-hidden px-5 py-28">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white via-[#f7f1ff] to-white" />

      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-pink-deep">
            Results & Testimonials
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-6xl">
            Real numbers, <span className="text-gradient">real growth</span>
          </h2>
        </Reveal>

        {/* metrics */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {metrics.map((m, i) => (
            <Reveal key={m.label} direction="scale" delay={i * 0.1}>
              <div className="relative overflow-hidden rounded-[1.75rem] glass p-8 text-center shadow-soft">
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br from-pink-soft/50 to-lavender-soft/50 blur-2xl" />
                <div className="font-display text-6xl font-bold text-gradient">
                  <AnimatedCounter
                    value={m.value}
                    suffix={m.suffix}
                    decimals={m.decimals ?? 0}
                  />
                </div>
                <div className="mt-3 text-sm font-medium uppercase tracking-wide text-ink/55">
                  {m.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* testimonial carousel */}
        <Reveal direction="up" className="mt-16">
          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-pink via-pink-deep to-lavender-deep p-1 shadow-glow">
            <div className="relative overflow-hidden rounded-[2.1rem] bg-white/95 p-8 md:p-14">
              <Icons.quote className="h-12 w-12 text-pink/30" />

              <div className="relative mt-6 min-h-[180px] md:min-h-[150px]">
                <AnimatePresence mode="wait" custom={dir}>
                  <motion.div
                    key={index}
                    custom={dir}
                    initial={{ opacity: 0, x: dir * 60, filter: "blur(8px)" }}
                    animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, x: dir * -60, filter: "blur(8px)" }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <p className="font-display text-2xl font-medium leading-relaxed text-ink md:text-3xl">
                      {t.quote}
                    </p>
                    <div className="mt-8 flex items-center gap-4">
                      <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-pink to-lavender font-display text-lg font-bold text-white">
                        {t.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-semibold">{t.name}</div>
                        <div className="text-sm text-ink/55">{t.title}</div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* controls */}
              <div className="mt-8 flex items-center justify-between">
                <div className="flex gap-2">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => go(i)}
                      aria-label={`Testimonial ${i + 1}`}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        i === index
                          ? "w-8 bg-gradient-to-r from-pink to-lavender"
                          : "w-2 bg-ink/15 hover:bg-ink/30"
                      }`}
                    />
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => go(index - 1)}
                    aria-label="Previous"
                    className="grid h-11 w-11 place-items-center rounded-full border border-ink/10 transition-colors hover:bg-ink/5"
                  >
                    <Icons.arrow className="h-4 w-4 rotate-180" />
                  </button>
                  <button
                    onClick={() => go(index + 1)}
                    aria-label="Next"
                    className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-r from-pink to-lavender text-white"
                  >
                    <Icons.arrow className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
