"use client";

import { motion } from "framer-motion";

type Shape = {
  className: string;
  duration: number;
  delay?: number;
  blur?: string;
};

const float = (d: number, delay = 0) => ({
  animate: {
    y: [0, -28, 0],
    x: [0, 14, 0],
    rotate: [0, 12, 0],
  },
  transition: {
    duration: d,
    repeat: Infinity,
    ease: "easeInOut" as const,
    delay,
  },
});

/**
 * Decorative floating blobs / shapes. Purely cosmetic, pointer-events off.
 */
export default function FloatingShapes({
  shapes,
}: {
  shapes?: Shape[];
}) {
  const list: Shape[] =
    shapes ?? [
      {
        className:
          "left-[8%] top-[18%] h-40 w-40 bg-gradient-to-br from-pink to-pink-soft",
        duration: 8,
      },
      {
        className:
          "right-[10%] top-[24%] h-28 w-28 bg-gradient-to-br from-lavender to-lavender-soft",
        duration: 10,
        delay: 1,
      },
      {
        className:
          "left-[16%] bottom-[14%] h-24 w-24 bg-gradient-to-br from-peach to-peach-soft",
        duration: 7,
        delay: 0.5,
      },
      {
        className:
          "right-[18%] bottom-[20%] h-36 w-36 bg-gradient-to-br from-lavender-soft to-pink-soft",
        duration: 11,
        delay: 1.5,
      },
    ];

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {list.map((s, i) => (
        <motion.div
          key={i}
          {...float(s.duration, s.delay)}
          className={`absolute rounded-[40%] opacity-50 blur-2xl will-animate ${s.className}`}
        />
      ))}
    </div>
  );
}
