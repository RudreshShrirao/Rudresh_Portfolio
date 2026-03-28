"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/lib/site-content";
import { ProjectModal } from "@/components/ProjectModal";

export function ProjectsShowcase() {
  const [active, setActive] = useState(0);
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  return (
    <section
      id="work"
      className="scroll-mt-24 py-24 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-3xl font-semibold text-white sm:text-4xl"
        >
          Selected projects
        </motion.h2>
        <p className="mt-2 text-sm text-ink-400">Deep work — dashboards, data, and real-world impact.</p>

        <div className="relative mt-12">
          <ul className="divide-y divide-white/[0.07]">
            {projects.map((p, i) => (
              <motion.li
                key={p.title}
                role="button"
                tabIndex={0}
                className="group relative cursor-pointer py-10 outline-none transition [-webkit-tap-highlight-color:transparent]"
                onMouseEnter={() => setActive(i)}
                onClick={() => setModalIndex(i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setModalIndex(i);
                  }
                }}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.06, duration: 0.45 }}
              >
                <motion.div
                  className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-r from-violet-500/[0.06] via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100"
                  layout={false}
                />
                <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <motion.h3 className="font-display text-xl font-semibold text-white transition group-hover:text-violet-200 sm:text-2xl">
                      {p.title}
                    </motion.h3>
                    {p.badge && (
                      <span className="mt-2 inline-block rounded-full bg-brand-orange/15 px-2.5 py-0.5 text-xs font-semibold text-brand-orange">
                        {p.badge}
                      </span>
                    )}
                    <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1">
                      {p.tags.map((t) => (
                        <span key={t} className="text-sm font-medium text-brand-orange">
                          {t}
                        </span>
                      ))}
                    </div>
                    <p className="mt-3 max-w-2xl text-sm text-ink-400">{p.summary}</p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-violet-200/90">
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-white/90 transition group-hover:border-violet-400/40 group-hover:bg-violet-500/10">
                      Read case
                    </span>
                    <svg
                      className="h-4 w-4 transition group-hover:translate-x-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
              </motion.li>
            ))}
          </ul>

          <div className="pointer-events-none absolute bottom-8 right-4 hidden w-[min(100%,380px)] lg:block">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16, rotate: -2 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                exit={{ opacity: 0, y: 10, rotate: 2 }}
                transition={{ type: "spring", stiffness: 320, damping: 28 }}
                className={`glass-panel overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br p-6 shadow-2xl shadow-violet-500/10 ${projects[active]?.gradient}`}
              >
                <p className="text-xs uppercase tracking-widest text-white/70">Hover preview</p>
                <p className="mt-2 font-display text-lg font-semibold text-white">{projects[active]?.title}</p>
                <div className="relative mt-4 h-28 overflow-hidden rounded-xl ring-1 ring-white/10">
                  {projects[active]?.coverImage ? (
                    <img
                      src={projects[active].coverImage}
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <motion.div
                      className="absolute inset-0 bg-black/40"
                      animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
                      transition={{ duration: 8, repeat: Infinity, repeatType: "reverse" }}
                      style={{
                        backgroundImage:
                          "linear-gradient(135deg, rgba(255,255,255,0.08), transparent, rgba(167,139,250,0.12))",
                      }}
                    />
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <ProjectModal
        project={modalIndex === null ? null : projects[modalIndex] ?? null}
        onClose={() => setModalIndex(null)}
      />
    </section>
  );
}
