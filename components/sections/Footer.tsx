"use client";

import { motion } from "framer-motion";
import { Icons } from "../ui/Icons";
import { creator } from "@/lib/data";

const socials = [
  { name: "Instagram", icon: "instagram", href: creator.socials.instagram },
  { name: "TikTok", icon: "tiktok", href: creator.socials.tiktok },
  { name: "YouTube", icon: "youtube", href: creator.socials.youtube },
  { name: "LinkedIn", icon: "linkedin", href: creator.socials.linkedin },
  { name: "Email", icon: "mail", href: `mailto:${creator.email}` },
] as const;

const nav = [
  { label: "Portfolio", href: "#showcase" },
  { label: "Services", href: "#services" },
  { label: "Results", href: "#results" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink px-5 pb-10 pt-20 text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-pink/60 to-transparent" />
      <div className="pointer-events-none absolute -left-32 top-0 h-72 w-72 rounded-full bg-pink/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-lavender/20 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-12 md:flex-row">
          {/* brand */}
          <div className="max-w-sm">
            <div className="flex items-center gap-2">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-pink to-lavender font-display text-xl font-bold">
                {creator.name.charAt(0)}
              </span>
              <span className="font-display text-2xl font-semibold">
                {creator.name}
              </span>
            </div>
            <p className="mt-4 leading-relaxed text-white/55">
              {creator.role}. Creating authentic, high-converting content for
              the world&apos;s most-loved beauty & lifestyle brands.
            </p>
          </div>

          {/* nav */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/40">
              Explore
            </h4>
            <ul className="mt-4 space-y-2">
              {nav.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="group inline-flex items-center gap-1 text-white/70 transition-colors hover:text-white"
                  >
                    <span className="h-px w-0 bg-pink transition-all duration-300 group-hover:w-4" />
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* socials */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/40">
              Follow along
            </h4>
            <div className="mt-4 flex flex-wrap gap-3">
              {socials.map((s) => {
                const Icon = Icons[s.icon];
                return (
                  <motion.a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.name}
                    whileHover={{ y: -5 }}
                    whileTap={{ scale: 0.92 }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    className="group relative grid h-12 w-12 place-items-center overflow-hidden rounded-2xl glass-dark"
                  >
                    <span className="absolute inset-0 scale-0 rounded-2xl bg-gradient-to-br from-pink to-lavender transition-transform duration-300 group-hover:scale-100" />
                    <Icon className="relative z-10 h-5 w-5 transition-colors" />
                  </motion.a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/45 md:flex-row">
          <p>© {new Date().getFullYear()} {creator.name}. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Crafted with <span className="text-pink">♥</span> for brands that
            care
          </p>
        </div>
      </div>
    </footer>
  );
}
