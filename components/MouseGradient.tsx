"use client";

import { useEffect, useRef } from "react";

/**
 * A soft, mouse-following radial gradient fixed behind all content.
 * Uses rAF + lerp so the glow trails the cursor smoothly, and writes
 * straight to the DOM (no React re-renders) to stay buttery at 60fps.
 */
export default function MouseGradient() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches) return; // skip on touch

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let x = targetX;
    let y = targetY;
    let frame = 0;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const render = () => {
      x += (targetX - x) * 0.08;
      y += (targetY - y) * 0.08;
      el.style.transform = `translate3d(${x - 350}px, ${y - 350}px, 0)`;
      frame = requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", onMove);
    frame = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div
        ref={ref}
        className="absolute h-[700px] w-[700px] rounded-full opacity-60 blur-[90px] will-animate"
        style={{
          background:
            "radial-gradient(circle, rgba(255,111,181,0.35) 0%, rgba(184,140,255,0.22) 40%, transparent 70%)",
        }}
      />
    </div>
  );
}
