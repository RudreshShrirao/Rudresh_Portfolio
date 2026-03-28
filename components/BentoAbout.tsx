"use client";

import { motion } from "framer-motion";
import { about, site } from "@/lib/site-content";

const fade = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
};

export function BentoAbout() {
  return (
    <section id="about" className="scroll-mt-24 px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          {...fade}
          transition={{ duration: 0.5 }}
          className="font-display text-3xl font-semibold text-white sm:text-4xl"
        >
          About me
        </motion.h2>
        <p className="mt-2 text-sm text-ink-400">The craft behind the commits.</p>

        <div className="mt-12 grid gap-4 lg:grid-cols-12 lg:gap-5">
          <motion.article
            {...fade}
            transition={{ duration: 0.5, delay: 0.05 }}
            whileHover={{ y: -6, transition: { type: "spring", stiffness: 260, damping: 22 } }}
            className="card-shine glass-panel relative overflow-hidden p-6 sm:p-8 lg:col-span-7"
          >
            <div className="mb-6 flex items-center gap-3 rounded-2xl border border-white/10 bg-black/40 p-4 font-mono text-[11px] leading-relaxed text-emerald-300/90 sm:text-xs">
              <span className="select-none text-ink-500">
                1<br />2<br />3<br />4<br />5
              </span>
              <pre className="overflow-x-auto text-left">
                <code>{`const ship = async () => {
  await perfBudget("dashboard");
  return scaleWithCare(users);
};`}</code>
              </pre>
            </div>
            <p className="text-lg font-medium text-white">Hi, I&apos;m {site.fullName}</p>
            <p className="mt-4 text-ink-300 leading-relaxed">{about.bio}</p>
          </motion.article>

          <div className="flex flex-col gap-4 lg:col-span-5">
            <motion.article
              {...fade}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ y: -4 }}
              className="card-shine glass-panel relative min-h-[200px] overflow-hidden p-6"
            >
              <p className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-display text-5xl font-bold uppercase tracking-tighter text-white/[0.04] sm:text-6xl">
                {about.craft}
              </p>
              <p className="relative z-10 text-xs font-semibold uppercase tracking-widest text-violet-300/80">
                Philosophy
              </p>
              <div className="relative z-10 mt-6 flex flex-wrap gap-2">
                {about.pills.map((p, i) => (
                  <motion.span
                    key={p}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.08 + i * 0.04 }}
                    whileHover={{ y: -3, scale: 1.03 }}
                    className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1.5 text-xs font-medium text-violet-100 shadow-sm shadow-violet-500/10"
                  >
                    {p}
                  </motion.span>
                ))}
              </div>
            </motion.article>

            <motion.article
              {...fade}
              transition={{ duration: 0.5, delay: 0.15 }}
              whileHover={{ y: -4 }}
              className="card-shine glass-panel relative flex flex-1 flex-col justify-end overflow-hidden p-6"
            >
              <div className="pointer-events-none absolute -bottom-8 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full border border-teal-500/20 bg-gradient-to-t from-teal-500/10 to-transparent" />
              <p className="text-xs font-semibold uppercase tracking-widest text-ink-400">{about.timezone.title}</p>
              <p className="relative z-10 mt-2 text-ink-200">{about.timezone.body}</p>
            </motion.article>
          </div>
        </div>
      </div>
    </section>
  );
}
