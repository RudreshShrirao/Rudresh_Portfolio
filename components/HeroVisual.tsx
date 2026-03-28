"use client";

import { motion } from "framer-motion";

/** Abstract orbital art — original SVG, not a raster copy of any reference site */
export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[420px]">
      <motion.div
        className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-600/25 via-fuchsia-500/10 to-teal-500/20 blur-3xl"
        animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.75, 0.5] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <svg
        viewBox="0 0 400 400"
        className="relative z-[1] h-full w-full overflow-visible"
        aria-hidden
      >
        <defs>
          <linearGradient id="ringA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="ringB" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f472b6" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.3" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <motion.g style={{ transformOrigin: "200px 200px" }} animate={{ rotate: 360 }} transition={{ duration: 120, repeat: Infinity, ease: "linear" }}>
          <circle cx="200" cy="200" r="150" fill="none" stroke="url(#ringA)" strokeWidth="1.2" opacity="0.55" />
        </motion.g>
        <motion.g style={{ transformOrigin: "200px 200px" }} animate={{ rotate: -360 }} transition={{ duration: 90, repeat: Infinity, ease: "linear" }}>
          <circle cx="200" cy="200" r="118" fill="none" stroke="url(#ringB)" strokeWidth="1" strokeDasharray="8 14" opacity="0.65" />
        </motion.g>
        <motion.g style={{ transformOrigin: "200px 200px" }} animate={{ rotate: 360 }} transition={{ duration: 45, repeat: Infinity, ease: "linear" }}>
          <ellipse cx="200" cy="200" rx="168" ry="92" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" transform="rotate(-18 200 200)" />
        </motion.g>

        <motion.circle
          cx="200"
          cy="52"
          r="6"
          fill="#c4b5fd"
          filter="url(#glow)"
          animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.circle
          cx="332"
          cy="240"
          r="5"
          fill="#5eead4"
          filter="url(#glow)"
          animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        />
        <circle cx="200" cy="200" r="3" fill="white" opacity="0.9" />
      </svg>

      <div className="pointer-events-none absolute inset-0 rounded-[2rem] border border-white/[0.07] bg-[linear-gradient(135deg,rgba(255,255,255,0.06),transparent_45%)]" />
    </div>
  );
}
