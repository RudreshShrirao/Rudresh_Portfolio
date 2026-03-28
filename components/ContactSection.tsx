"use client";

import { ContactForm } from "@/components/ContactForm";
import { motion } from "framer-motion";
import { contactSection } from "@/lib/site-content";

export function ContactSection() {
  return (
    <section id="contact" className="relative scroll-mt-24 px-4 py-28 sm:px-6">
      <div className="stars pointer-events-none absolute inset-0 opacity-45" />
      <motion.div
        className="pointer-events-none absolute inset-0"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.5 }}
        viewport={{ once: true }}
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 100%, rgba(124,58,237,0.2), transparent 60%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-xl">
        <motion.div
          initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-violet-300/80">Contact</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
            {contactSection.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-400 sm:text-base">{contactSection.subtitle}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.55 }}
          className="card-shine glass-panel mt-12 border border-white/[0.1] p-6 sm:p-10"
        >
          <ContactForm />
        </motion.div>
      </div>
    </section>
  );
}
