"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  return (
    <motion.div
      className="pointer-events-none fixed left-0 right-0 top-0 z-[100] h-[3px] origin-left bg-gradient-to-r from-violet-500 via-fuchsia-400 to-teal-400 shadow-[0_0_20px_rgba(139,92,246,0.5)]"
      style={{ scaleX }}
      aria-hidden
    />
  );
}
