"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Icons } from "../ui/Icons";
import { videos } from "@/lib/data";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

function VideoCard({
  v,
  index,
}: {
  v: (typeof videos)[number];
  index: number;
}) {
  return (
    <article className="card group relative flex h-[68vh] max-h-[640px] w-[78vw] shrink-0 flex-col justify-end overflow-hidden rounded-[2rem] shadow-soft sm:w-[58vw] md:w-[30vw] lg:w-[24vw]">
      {/* video preview (gradient poster placeholder) */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${v.gradient} transition-transform duration-700 ease-out group-hover:scale-110`}
      />
      <div className="absolute inset-0 gradient-mesh opacity-40 mix-blend-soft-light" />
      {/* phone-style overlay UI */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-black/15" />

      {/* glow ring on hover */}
      <div className="pointer-events-none absolute inset-0 rounded-[2rem] opacity-0 ring-2 ring-white/60 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="pointer-events-none absolute -inset-1 rounded-[2.2rem] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-70 group-hover:[background:radial-gradient(circle,rgba(255,111,181,0.6),transparent_70%)]" />

      {/* index + reels badge */}
      <div className="absolute left-5 top-5 flex items-center justify-between" style={{ width: "calc(100% - 2.5rem)" }}>
        <span className="font-display text-5xl font-bold text-white/30">
          0{index + 1}
        </span>
        <span className="rounded-full bg-white/20 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
          Reels
        </span>
      </div>

      {/* play button */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="grid h-16 w-16 scale-75 place-items-center rounded-full bg-white/25 text-white opacity-0 backdrop-blur-md transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-pink-deep">
            <Icons.play className="ml-0.5 h-5 w-5" />
          </span>
        </div>
      </div>

      {/* info */}
      <div className="relative z-10 p-6 text-white">
        <div className="mb-1 inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide backdrop-blur-md">
          {v.category}
        </div>
        <h3 className="font-display text-2xl font-semibold">{v.brand}</h3>
        <div className="mt-1 flex items-center gap-2 text-sm text-white/80">
          <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
          {v.result}
        </div>
      </div>
    </article>
  );
}

export default function Showcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    setReduced(prefersReduced);
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const track = trackRef.current!;
      const section = sectionRef.current!;

      const getScrollDistance = () =>
        track.scrollWidth - window.innerWidth + window.innerWidth * 0.12;

      const tween = gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getScrollDistance()}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        },
      });

      return () => {
        tween.kill();
      };
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="showcase" ref={sectionRef} className="relative overflow-hidden bg-ink py-0">
      {/* ambient glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-pink/30 blur-[120px]" />
        <div className="absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-lavender/30 blur-[120px]" />
      </div>

      <div
        className={`relative flex ${
          reduced ? "min-h-0" : "h-screen"
        } flex-col justify-center`}
      >
        {/* header */}
        <div className="px-6 pt-10 md:px-12">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-pink-soft">
            Featured Video Portfolio
          </p>
          <h2 className="mt-2 max-w-2xl font-display text-4xl font-semibold leading-tight text-white md:text-6xl">
            Content that <span className="text-gradient">stops the scroll</span>
          </h2>
        </div>

        {/* horizontal track */}
        <div
          className={`mt-8 flex ${
            reduced
              ? "flex-wrap justify-center gap-6 px-6 pb-16"
              : "items-center"
          }`}
        >
          <div
            ref={trackRef}
            className={`flex ${
              reduced ? "flex-wrap justify-center" : "px-[6vw]"
            } gap-6 will-animate`}
          >
            {videos.map((v, i) => (
              <VideoCard key={v.id} v={v} index={i} />
            ))}
          </div>
        </div>

        {/* progress bar */}
        {!reduced && (
          <div className="absolute bottom-8 left-1/2 w-[60%] max-w-md -translate-x-1/2">
            <div className="flex items-center justify-between pb-2 text-xs font-medium text-white/50">
              <span>Scroll to explore</span>
              <span>{videos.length} films</span>
            </div>
            <div className="h-1 w-full overflow-hidden rounded-full bg-white/15">
              <div
                ref={progressRef}
                className="h-full origin-left scale-x-0 rounded-full bg-gradient-to-r from-pink via-pink-soft to-lavender"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
