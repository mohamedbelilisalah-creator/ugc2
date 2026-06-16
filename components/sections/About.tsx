"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "../ui/Reveal";
import Portrait from "../ui/Portrait";
import { Icons } from "../ui/Icons";
import { creator } from "@/lib/data";

const process = [
  { step: "01", title: "Discover", desc: "I learn your brand, audience & goals." },
  { step: "02", title: "Concept", desc: "Hooks & scripts engineered to convert." },
  { step: "03", title: "Create", desc: "Shot, edited & optimized for each platform." },
  { step: "04", title: "Deliver", desc: "On-time, on-brand, ready to perform." },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section id="about" ref={ref} className="relative overflow-hidden px-5 py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-2">
        {/* portrait side */}
        <div className="relative order-1">
          <motion.div style={{ y: y1 }} className="relative z-10 mx-auto max-w-md">
            <Portrait
              src={creator.photo}
              position="object-top"
              className="aspect-[4/5] w-full shadow-[0_40px_120px_-30px_rgba(255,111,181,0.5)]"
              alt="About Bhishika"
            />
          </motion.div>

          {/* parallax accent card */}
          <motion.div
            style={{ y: y2 }}
            className="absolute -bottom-6 -right-2 z-20 max-w-[220px] rounded-3xl glass p-5 shadow-soft md:right-8"
          >
            <div className="flex items-center gap-2 text-pink-deep">
              <Icons.sparkle className="h-5 w-5" />
              <span className="font-display text-lg font-semibold">Why me?</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-ink/60">
              Brands rebook because the content feels human — and the numbers
              speak for themselves.
            </p>
          </motion.div>

          {/* decorative blob */}
          <div className="absolute -left-10 top-0 -z-10 h-72 w-72 rounded-full bg-gradient-to-br from-lavender-soft to-pink-soft opacity-60 blur-3xl" />
        </div>

        {/* text side */}
        <div className="order-2">
          <Reveal direction="left">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-lavender-deep">
              About Me
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              Hi, I&apos;m {creator.name.split(" ")[0]} — your brand&apos;s{" "}
              <span className="text-gradient">secret weapon</span>
            </h2>
          </Reveal>

          <Reveal direction="left" delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed text-ink/65">
              For five years I&apos;ve helped beauty and lifestyle brands turn
              scrolls into sales. I started filming skincare routines in my tiny
              apartment — today my content reaches tens of millions and drives
              real revenue for the brands I love.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-ink/65">
              I obsess over the details most creators skip: the first-frame
              hook, native pacing, and a story that makes people feel something
              before they ever see a price tag.
            </p>
          </Reveal>

          {/* creative process */}
          <div className="mt-10 grid grid-cols-2 gap-4">
            {process.map((p, i) => (
              <Reveal key={p.step} direction="up" delay={0.15 + i * 0.08}>
                <div className="group rounded-2xl border border-ink/5 bg-white/60 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
                  <div className="font-display text-2xl font-bold text-gradient">
                    {p.step}
                  </div>
                  <div className="mt-1 font-semibold">{p.title}</div>
                  <div className="mt-1 text-sm text-ink/55">{p.desc}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
