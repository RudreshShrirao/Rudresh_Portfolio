"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Project } from "@/lib/site-content";

type Props = {
  project: Project | null;
  onClose: () => void;
};

export function ProjectModal({ project, onClose }: Props) {
  const open = project !== null;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[220] flex items-stretch justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.button
            type="button"
            className="absolute inset-0 cursor-default bg-black/75 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-label="Close project details"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ type: "spring", stiffness: 340, damping: 30 }}
            className="relative z-10 flex h-full max-h-[100dvh] w-full max-w-none flex-col overflow-hidden rounded-none border-0 bg-[#070712] shadow-none sm:m-auto sm:h-auto sm:max-h-[min(92vh,880px)] sm:max-w-2xl sm:rounded-[1.35rem] sm:border sm:border-white/[0.1] sm:shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_40px_100px_-30px_rgba(0,0,0,0.85)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[21/10] w-full min-h-[200px] overflow-hidden bg-zinc-950 sm:aspect-[21/9] sm:min-h-0">
              {project.coverImage ? (
                /* Native img: Next/Image blocks SVG by default — SVG/PNG covers load reliably from /public */
                <img
                  src={project.coverImage}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover object-center"
                  loading="eager"
                  decoding="async"
                />
              ) : (
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-90`}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#070712] via-[#070712]/40 to-transparent" />
              <button
                type="button"
                onClick={onClose}
                className="absolute right-[max(0.75rem,env(safe-area-inset-right))] top-[max(0.75rem,env(safe-area-inset-top))] flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white backdrop-blur-md transition hover:bg-white/10 [-webkit-tap-highlight-color:transparent]"
                aria-label="Close"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              {project.badge && (
                <span className="absolute bottom-4 left-4 rounded-full bg-black/55 px-3 py-1 text-xs font-semibold text-brand-orange backdrop-blur-md">
                  {project.badge}
                </span>
              )}
            </div>

            <div className="flex flex-1 flex-col overflow-y-auto overscroll-contain px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5 sm:px-8 sm:pb-8">
              <h2 id="project-modal-title" className="font-display text-2xl font-semibold text-white sm:text-3xl">
                {project.title}
              </h2>
              <p className="mt-2 text-sm text-ink-400">{project.summary}</p>

              <ul className="mt-6 space-y-3 border-t border-white/[0.06] pt-6">
                {project.detailBullets.map((line) => (
                  <li key={line} className="flex gap-3 text-sm leading-relaxed text-ink-200">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-violet-400 to-fuchsia-500" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-4 border-t border-white/[0.06] pt-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <div className="flex min-w-0 flex-wrap gap-2">
                  {project.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-ink-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center sm:gap-3">
                  {project.externalUrl ? (
                    <motion.a
                      href={project.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-zinc-900 shadow-lg shadow-violet-500/10 sm:min-h-0 sm:w-auto"
                    >
                      View project
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                    </motion.a>
                  ) : (
                    <span
                      className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-ink-500"
                      title="Add a demo or repo URL in lib/site-content.ts when ready"
                    >
                      Demo link soon
                    </span>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
