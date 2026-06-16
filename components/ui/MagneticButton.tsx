"use client";

import { useRef, useState, ReactNode } from "react";
import { motion } from "framer-motion";

type Variant = "primary" | "ghost" | "glass";

const variants: Record<Variant, string> = {
  primary:
    "text-white bg-gradient-to-r from-pink via-pink-deep to-lavender-deep shadow-glow",
  ghost:
    "text-ink bg-white/70 border border-ink/10 backdrop-blur-md hover:bg-white",
  glass: "text-white glass-dark",
};

export default function MagneticButton({
  children,
  href,
  variant = "primary",
  className = "",
  onClick,
  strength = 0.4,
}: {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  className?: string;
  onClick?: () => void;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    setPos({ x: x * strength, y: y * strength });
  };

  const reset = () => setPos({ x: 0, y: 0 });

  const inner = (
    <motion.span
      className="relative z-10 flex items-center gap-2"
      animate={{ x: pos.x * 0.35, y: pos.y * 0.35 }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
    >
      {children}
    </motion.span>
  );

  const classes = `group relative inline-flex items-center justify-center overflow-hidden rounded-full px-8 py-4 text-sm font-semibold tracking-wide transition-shadow duration-300 ${variants[variant]} ${className}`;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 150, damping: 12 }}
      className="inline-block"
    >
      {href ? (
        <a href={href} className={classes}>
          <span className="absolute inset-0 -translate-x-full bg-white/25 transition-transform duration-500 group-hover:translate-x-0" />
          {inner}
        </a>
      ) : (
        <button onClick={onClick} className={classes}>
          <span className="absolute inset-0 -translate-x-full bg-white/25 transition-transform duration-500 group-hover:translate-x-0" />
          {inner}
        </button>
      )}
    </motion.div>
  );
}
