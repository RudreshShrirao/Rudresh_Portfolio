"use client";

import { motion } from "framer-motion";
import { experience } from "@/lib/site-content";

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-24 border-t border-white/[0.06] px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-3xl font-semibold text-white sm:text-4xl"
        >
          Work experience
        </motion.h2>
        <p className="mt-2 text-sm text-ink-400">Where I&apos;ve shipped production impact.</p>

        <div className="mt-14 space-y-16">
          {experience.map((job, idx) => (
            <motion.article
              key={job.range + job.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="grid gap-8 border-b border-white/[0.06] pb-16 last:border-0 lg:grid-cols-[280px_1fr]"
            >
              <div className="relative pl-6">
                <span className="absolute left-0 top-1.5 h-3 w-3 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-lg shadow-violet-500/40" />
                <p className="text-sm font-semibold text-white">{job.range}</p>
                <p className="mt-2 font-display text-lg font-semibold text-white">{job.title}</p>
                <p className="mt-1 text-violet-300/90">{job.company}</p>
                <p className="text-sm text-ink-500">{job.location}</p>
                <p className="mt-4 text-xs font-medium uppercase tracking-wider text-ink-500">{job.context}</p>
              </div>
              <ul className="space-y-3 text-ink-300">
                {job.bullets.map((b) => (
                  <li key={b} className="flex gap-3 text-sm leading-relaxed">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet-400/80" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
