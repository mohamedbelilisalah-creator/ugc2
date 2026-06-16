"use client";

import Reveal from "../ui/Reveal";
import { brands } from "@/lib/data";

function Marquee({ reverse = false }: { reverse?: boolean }) {
  const row = [...brands, ...brands];
  return (
    <div className="group flex overflow-hidden mask-fade-x">
      <div
        className={`flex shrink-0 items-center gap-4 pr-4 ${
          reverse ? "animate-marquee [animation-direction:reverse]" : "animate-marquee"
        } group-hover:[animation-play-state:paused]`}
      >
        {row.map((b, i) => (
          <div
            key={`${b}-${i}`}
            className="flex h-20 min-w-[200px] items-center justify-center rounded-2xl glass px-8 shadow-soft transition-all duration-300 hover:scale-105 hover:shadow-glow-lav"
          >
            <span className="font-display text-xl font-semibold tracking-wide text-ink/70">
              {b}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Brands() {
  return (
    <section className="relative py-24">
      <Reveal direction="up" className="mx-auto mb-12 max-w-3xl px-5 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-lavender-deep">
          Trusted By Amazing Brands
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink/80 md:text-4xl">
          The names you know, the results they love
        </h2>
      </Reveal>

      <div className="space-y-4">
        <Marquee />
        <Marquee reverse />
      </div>
    </section>
  );
}
