"use client";

import { motion } from "framer-motion";
import { techStack, site, techCta } from "@/lib/site-content";
import { useState } from "react";

export function TechAndCTA() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  }

  return (
    <section className="px-4 py-12 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          whileHover={{ y: -4 }}
          className="group relative flex flex-col justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-violet-600 via-fuchsia-600 to-indigo-700 p-8 shadow-[0_20px_60px_-20px_rgba(139,92,246,0.55)] sm:p-10"
        >
          <motion.div
            className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-white/10 blur-3xl"
            animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.55, 0.35] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <h3 className="relative z-10 font-display text-2xl font-semibold text-white sm:text-3xl">
            {techCta.headline}
          </h3>
          <p className="relative z-10 mt-3 max-w-md text-sm leading-relaxed text-violet-50/95">{techCta.body}</p>
          <motion.button
            type="button"
            onClick={copyEmail}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="relative z-10 mt-8 inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-black/20 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-black/30"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
              />
            </svg>
            {copied ? techCta.copiedLabel : techCta.copyLabel}
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.06 }}
          className="card-shine glass-panel relative flex min-h-[280px] flex-col justify-center overflow-hidden p-8 sm:p-10"
        >
          <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">{techStack.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-400">{techStack.description}</p>

          <div className="relative mx-auto mt-8 flex min-h-[200px] w-full max-w-md items-center justify-center">
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <motion.div
                className="h-44 w-44 rounded-full border border-violet-500/25 bg-gradient-to-br from-violet-500/10 to-transparent"
                animate={{ rotate: 360 }}
                transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute h-32 w-32 rounded-full border border-teal-500/15"
                animate={{ rotate: -360 }}
                transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
              />
            </div>
            <div className="relative z-10 flex max-w-[280px] flex-wrap justify-center gap-2">
              {techStack.orbit.map((label, i) => (
                <motion.span
                  key={label}
                  initial={{ opacity: 0, scale: 0.85, y: 8 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04, type: "spring", stiffness: 300, damping: 22 }}
                  whileHover={{ y: -3, scale: 1.04 }}
                  className="rounded-full border border-white/12 bg-black/55 px-3 py-1.5 text-xs font-medium text-ink-100 shadow-md backdrop-blur-sm"
                >
                  {label}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
