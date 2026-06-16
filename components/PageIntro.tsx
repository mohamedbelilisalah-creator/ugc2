"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { creator } from "@/lib/data";

/**
 * A brief branded curtain that wipes away on load — gives the site a
 * polished "page transition" entrance without blocking content.
 */
export default function PageIntro() {
  const [done, setDone] = useState(false);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          onAnimationComplete={() => {}}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            onAnimationComplete={() =>
              setTimeout(() => setDone(true), 700)
            }
            className="text-center"
          >
            <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-pink to-lavender font-display text-3xl font-bold text-white shadow-glow">
              {creator.name.charAt(0)}
            </div>
            <motion.div
              className="font-display text-2xl font-semibold tracking-tight text-white"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
            >
              {creator.name}
            </motion.div>
            <div className="mt-4 h-0.5 w-40 overflow-hidden rounded-full bg-white/15">
              <motion.div
                className="h-full bg-gradient-to-r from-pink to-lavender"
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.9, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
