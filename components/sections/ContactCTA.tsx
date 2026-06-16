"use client";

import { motion } from "framer-motion";
import Reveal from "../ui/Reveal";
import MagneticButton from "../ui/MagneticButton";
import { Icons } from "../ui/Icons";
import { creator } from "@/lib/data";

export default function ContactCTA() {
  return (
    <section id="contact" className="relative px-5 py-16">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] px-6 py-24 text-center md:py-32">
        {/* animated gradient base */}
        <div
          className="absolute inset-0 -z-20 animate-gradient-shift"
          style={{
            background:
              "linear-gradient(120deg, #FF6FB5, #B88CFF, #FFD3B5, #FF6FB5)",
            backgroundSize: "300% 300%",
          }}
        />

        {/* floating gradient blobs */}
        {[
          "left-[8%] top-[12%] h-52 w-52 from-white/40",
          "right-[10%] top-[20%] h-40 w-40 from-lavender-soft/60",
          "left-[16%] bottom-[10%] h-44 w-44 from-peach/60",
          "right-[18%] bottom-[16%] h-56 w-56 from-pink-soft/60",
        ].map((c, i) => (
          <motion.div
            key={i}
            aria-hidden
            animate={{ y: [0, -26, 0], x: [0, 16, 0], scale: [1, 1.08, 1] }}
            transition={{
              duration: 8 + i * 1.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.6,
            }}
            className={`pointer-events-none absolute rounded-full bg-gradient-to-br to-transparent blur-2xl ${c}`}
          />
        ))}

        {/* glass panel */}
        <div className="relative z-10 mx-auto max-w-3xl rounded-[2rem] glass-dark px-6 py-12 md:px-12 md:py-16">
          <Reveal direction="scale">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-md">
              <Icons.sparkle className="h-4 w-4" /> Let&apos;s collaborate
            </span>
          </Reveal>

          <Reveal direction="up" delay={0.1}>
            <h2 className="mt-6 font-display text-4xl font-bold leading-[1.05] text-white drop-shadow-sm md:text-6xl">
              Let&apos;s Create Content
              <br /> That{" "}
              <span className="italic">Converts</span>
            </h2>
          </Reveal>

          <Reveal direction="up" delay={0.2}>
            <p className="mx-auto mt-5 max-w-xl text-lg text-white/85">
              Got a launch, a product, or a story to tell? Let&apos;s make
              something your audience can&apos;t scroll past.
            </p>
          </Reveal>

          <Reveal direction="up" delay={0.3}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <MagneticButton
                href={`mailto:${creator.email}`}
                variant="ghost"
                className="!bg-white !text-ink hover:!bg-white"
              >
                <Icons.mail className="h-4 w-4" /> Email Me
              </MagneticButton>
              <MagneticButton href={creator.calendly} variant="glass">
                <Icons.calendar className="h-4 w-4" /> Book a Call
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
