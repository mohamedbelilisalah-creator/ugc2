"use client";

import { motion, useInView, Variants } from "framer-motion";
import { useRef, ReactNode } from "react";

type Direction = "up" | "down" | "left" | "right" | "scale" | "blur";

const offset = 60;

function getVariants(direction: Direction): Variants {
  const hidden: Record<string, number | string> = { opacity: 0 };
  switch (direction) {
    case "up":
      hidden.y = offset;
      break;
    case "down":
      hidden.y = -offset;
      break;
    case "left":
      hidden.x = offset;
      break;
    case "right":
      hidden.x = -offset;
      break;
    case "scale":
      hidden.scale = 0.85;
      break;
    case "blur":
      hidden.filter = "blur(14px)";
      hidden.y = 30;
      break;
  }
  return {
    hidden,
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration: 0.9,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };
}

export default function Reveal({
  children,
  direction = "up",
  delay = 0,
  className = "",
  once = true,
  amount = 0.3,
}: {
  children: ReactNode;
  direction?: Direction;
  delay?: number;
  className?: string;
  once?: boolean;
  amount?: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once, amount });
  const variants = getVariants(direction);

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      transition={{ delay }}
      className={`will-animate ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggered container — children that are <Reveal> or motion elements with
 * `variants={staggerItem}` will animate in sequence.
 */
export function StaggerGroup({
  children,
  className = "",
  stagger = 0.12,
  amount = 0.25,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  amount?: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};
