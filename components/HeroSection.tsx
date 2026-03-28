"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useRef } from "react";
import { hero, site } from "@/lib/site-content";
import { HeroVisual } from "@/components/HeroVisual";
import { HeroCanvas } from "@/components/HeroCanvas";
import { HeroCinematic } from "@/components/HeroCinematic";
import { HeroTechOverlay } from "@/components/HeroTechOverlay";

export function HeroSection() {
  const wrapRef = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 64, damping: 18, mass: 0.4 });
  const smy = useSpring(my, { stiffness: 64, damping: 18, mass: 0.4 });

  const b1x = useTransform(smx, (v) => v * 0.85);
  const b1y = useTransform(smy, (v) => v * 0.85);
  const b2x = useTransform(smx, (v) => v * -0.55);
  const b2y = useTransform(smy, (v) => v * -0.45);
  const gridX = useTransform(smx, (v) => v * 0.12);
  const gridY = useTransform(smy, (v) => v * 0.12);

  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${smx}px ${smy}px, rgba(167,139,250,0.14), transparent 55%)`;

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      mx.set(e.clientX - r.left - r.width / 2);
      my.set(e.clientY - r.top - r.height / 2);
    };
    const onLeave = () => {
      mx.set(0);
      my.set(0);
    };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [mx, my]);

  const line1 = hero.lead.split(" ");
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.07, delayChildren: 0.06 },
    },
  };
  const item = {
    hidden: { opacity: 0, y: 18, filter: "blur(8px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      ref={wrapRef}
      id="top"
      className="relative flex min-h-[100dvh] flex-col pt-[calc(5.5rem+env(safe-area-inset-top))] sm:pt-24"
    >
      {/* Base → aurora → cinematic CSS field → particles → HUD overlay → noise → blobs */}
      <div className="absolute inset-0 z-0 bg-[#020204]" />
      <div className="hero-aurora pointer-events-none absolute inset-0 z-[1]" />
      <HeroCinematic />
      <HeroCanvas />
      <HeroTechOverlay />
      <div className="noise-overlay pointer-events-none absolute inset-0 z-[4] opacity-[0.28]" />

      {/* Parallax aurora blobs */}
      <motion.div
        style={{ x: b1x, y: b1y }}
        className="pointer-events-none absolute -left-[20%] top-[-10%] z-[5] h-[55vmin] w-[55vmin] rounded-full bg-violet-600/25 blur-[100px]"
      />
      <motion.div
        style={{ x: b2x, y: b2y }}
        className="pointer-events-none absolute -right-[15%] bottom-[-5%] z-[5] h-[50vmin] w-[50vmin] rounded-full bg-fuchsia-600/20 blur-[90px]"
      />
      <motion.div
        animate={{ y: [0, -24, 0], x: [0, 12, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-[25%] top-[40%] z-[5] h-[38vmin] w-[38vmin] rounded-full bg-cyan-500/10 blur-[80px]"
      />

      {/* Cursor-follow spotlight */}
      <motion.div
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 z-[6] mix-blend-screen"
      />

      {/* Perspective grid */}
      <motion.div
        style={{ x: gridX, y: gridY }}
        className="pointer-events-none absolute inset-0 z-[6] opacity-[0.12]"
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse at center, black 0%, transparent 72%)",
          }}
        />
      </motion.div>

      <div className="stars pointer-events-none absolute inset-0 z-[6] opacity-[0.4]" />
      <div className="pointer-events-none absolute inset-0 z-[7] bg-gradient-to-b from-transparent via-[#030306]/35 to-[#030306]" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-[max(1rem,env(safe-area-inset-left))] pb-10 pt-6 sm:px-6 sm:pb-14 sm:pt-8 lg:flex-row lg:items-center lg:gap-10 lg:pb-16">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="min-w-0 max-w-2xl flex-1"
        >
          <motion.p
            variants={item}
            className="mb-4 inline-flex max-w-full flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-violet-200/85 sm:text-xs sm:tracking-[0.28em]"
          >
            <span className="h-1 w-1 animate-pulse rounded-full bg-teal-400 shadow-[0_0_12px_#2dd4bf]" />
            {site.role}
          </motion.p>

          <motion.h1
            variants={item}
            className="break-words font-display text-[clamp(1.85rem,6.5vw,3.75rem)] font-semibold leading-[1.1] tracking-tight text-white"
          >
            {hero.greeting}
          </motion.h1>

          <motion.div variants={item} className="mt-7 space-y-3 text-lg text-ink-200 sm:text-xl">
            <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
              {line1.map((w, i) => (
                <motion.span
                  key={`${w}-${i}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 + i * 0.04, duration: 0.4 }}
                  className="inline-block"
                >
                  {w}
                </motion.span>
              ))}
            </p>
            <p className="flex flex-wrap items-end gap-3 sm:gap-4">
              <span className="font-display text-[clamp(2.5rem,6.5vw,4.25rem)] font-bold leading-none tracking-tight">
                <span className="animate-gradient-shift bg-[length:220%_auto] bg-clip-text text-transparent bg-gradient-to-r from-white via-violet-200 to-cyan-200 drop-shadow-[0_0_40px_rgba(167,139,250,0.35)]">
                  {hero.emphasis}
                </span>
              </span>
              <motion.span
                className="pb-1 font-display text-2xl font-semibold text-white/95 sm:text-3xl lg:text-4xl"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.55, duration: 0.5 }}
              >
                {hero.tail}
              </motion.span>
            </p>
          </motion.div>

          <motion.p
            variants={item}
            className="mt-7 max-w-xl text-[0.95rem] leading-relaxed text-ink-300 sm:text-base sm:text-lg"
          >
            {hero.sub}
          </motion.p>

          <motion.div variants={item} className="mt-10 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:gap-4">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group relative inline-flex min-h-[48px] w-full items-center justify-center overflow-hidden rounded-2xl px-8 py-3.5 text-sm font-semibold text-white shadow-[0_0_0_1px_rgba(255,255,255,0.08)] sm:min-h-0 sm:w-auto"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-violet-600 via-fuchsia-500 to-violet-600 bg-[length:200%_100%] transition-[background-position] duration-500 group-hover:bg-right" />
              <span className="absolute inset-0 opacity-0 blur-xl transition group-hover:opacity-60 bg-gradient-to-r from-violet-500 to-fuchsia-500" />
              <span className="relative z-10">{hero.ctaPrimary}</span>
            </motion.a>
            <motion.a
              href={site.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-2xl border border-white/15 bg-white/[0.04] px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-teal-400/35 hover:bg-white/[0.08] sm:min-h-0 sm:w-auto"
            >
              {hero.ctaSecondary}
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28, rotateX: 8 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ delay: 0.15, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          style={{ perspective: 1200 }}
          className="relative mt-10 flex w-full min-w-0 flex-1 justify-center sm:mt-14 lg:mt-0"
        >
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="relative w-full max-w-md [transform-style:preserve-3d]"
          >
            <HeroVisual />
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.6 }}
              className="glass-panel relative z-[2] mt-[-10%] border border-white/[0.1] bg-black/35 p-5 shadow-2xl shadow-violet-500/10 sm:mt-[-18%] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-ink-500">
                    Live context
                  </p>
                  <p className="mt-3 font-display text-2xl font-semibold text-white">Jio Platforms</p>
                  <p className="mt-1 text-sm text-violet-200/85">Billing &amp; ops @ production scale</p>
                </div>
                <motion.span
                  className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-medium text-teal-300/90"
                  animate={{ boxShadow: ["0 0 0 0 rgba(45,212,191,0)", "0 0 24px 2px rgba(45,212,191,0.25)", "0 0 0 0 rgba(45,212,191,0)"] }}
                  transition={{ duration: 3.2, repeat: Infinity }}
                >
                  Active
                </motion.span>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-transparent p-4"
                >
                  <p className="text-2xl font-bold tabular-nums text-white">15M+</p>
                  <p className="text-xs text-ink-400">Reach on product surfaces</p>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="rounded-2xl border border-white/10 bg-gradient-to-br from-orange-500/10 to-transparent p-4"
                >
                  <p className="text-2xl font-bold text-brand-orange">SIH</p>
                  <p className="text-xs text-ink-400">National winner &apos;2022</p>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
