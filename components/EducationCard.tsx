"use client";

import { motion } from "framer-motion";
import { education } from "@/lib/site-content";

export function EducationCard() {
  return (
    <section className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-2xl font-semibold text-white sm:text-3xl"
        >
          Education
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel mt-8 max-w-xl p-8"
        >
          <p className="font-display text-xl font-semibold text-white">{education.school}</p>
          <p className="mt-2 text-ink-300">{education.degree}</p>
          <p className="mt-4 text-sm text-ink-500">
            CGPA: <span className="text-lg font-semibold text-white">{education.cgpa}</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
