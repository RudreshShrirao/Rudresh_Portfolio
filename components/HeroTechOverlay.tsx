"use client";

import { motion } from "framer-motion";

/** Futuristic HUD: hex lattice + drifting data grid + sweep — no external assets */
export function HeroTechOverlay() {
  return (
    <div className="pointer-events-none absolute inset-0 z-[3] overflow-hidden mix-blend-soft-light">
      <svg
        className="absolute -left-[10%] top-0 h-full w-[120%] opacity-[0.32]"
        preserveAspectRatio="none"
        aria-hidden
      >
        <defs>
          <pattern id="hexLattice" width="56" height="98" patternUnits="userSpaceOnUse">
            <path
              d="M28 2 L54 17 L54 53 L28 68 L2 53 L2 17 Z"
              fill="none"
              stroke="rgba(167, 139, 250, 0.35)"
              strokeWidth="0.6"
            />
          </pattern>
          <linearGradient id="sweep" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(34, 211, 238, 0)" />
            <stop offset="50%" stopColor="rgba(34, 211, 238, 0.12)" />
            <stop offset="100%" stopColor="rgba(167, 139, 250, 0)" />
          </linearGradient>
        </defs>
        <motion.rect
          width="100%"
          height="100%"
          fill="url(#hexLattice)"
          initial={{ x: 0, y: 0 }}
          animate={{ x: [0, -28, 0], y: [0, 18, 0] }}
          transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        />
      </svg>

      <motion.div
        className="absolute inset-0 opacity-[0.26]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(34,211,238,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(167,139,250,0.12) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
        animate={{ backgroundPosition: ["0px 0px", "72px 72px"] }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        className="absolute inset-x-0 top-0 h-[45%] bg-gradient-to-b from-cyan-400/10 via-transparent to-transparent"
        animate={{ opacity: [0.2, 0.45, 0.2], y: ["-5%", "8%", "-5%"] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="hero-tech-sweep absolute inset-0 opacity-55" />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(139,92,246,0.15),transparent_55%)]" />
    </div>
  );
}
