"use client";

import { motion } from "framer-motion";
import Reveal, { StaggerGroup, staggerItem } from "../ui/Reveal";
import { Icons } from "../ui/Icons";
import { services } from "@/lib/data";

export default function Services() {
  return (
    <section id="services" className="relative overflow-hidden px-5 py-28">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white via-[#fff8fc] to-white" />

      <div className="mx-auto max-w-7xl">
        <Reveal direction="up" className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-lavender-deep">
            What I Do
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-6xl">
            How I Help Brands{" "}
            <span className="text-gradient">Grow</span>
          </h2>
          <p className="mt-4 text-lg text-ink/60">
            End-to-end content built around your goals — from the first hook to
            the final conversion.
          </p>
        </Reveal>

        <StaggerGroup className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = Icons[s.icon as keyof typeof Icons];
            return (
              <motion.div
                key={s.title}
                variants={staggerItem}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 250, damping: 18 }}
                className="group relative overflow-hidden rounded-[1.75rem] border border-ink/5 bg-white/70 p-8 shadow-soft backdrop-blur-md"
              >
                {/* hover gradient wash */}
                <div className="absolute inset-0 -z-10 bg-gradient-to-br from-pink-soft/0 via-lavender-soft/0 to-peach/0 opacity-0 transition-opacity duration-500 group-hover:from-pink-soft/40 group-hover:via-lavender-soft/30 group-hover:to-peach/40 group-hover:opacity-100" />

                <div className="mb-6 inline-grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-pink to-lavender text-white shadow-glow transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-2xl font-semibold">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-ink/60">{s.desc}</p>

                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-pink-deep opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                  Learn more <Icons.arrow className="h-4 w-4" />
                </div>
              </motion.div>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
