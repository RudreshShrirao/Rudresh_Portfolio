"use client";

import { spotlight } from "@/lib/site-content";

export function SpotlightMarquee() {
  const doubled = [...spotlight, ...spotlight];

  return (
    <section className="border-y border-white/[0.06] bg-black/30 py-10">
      <p className="mb-4 text-center text-xs font-semibold uppercase tracking-[0.25em] text-ink-500">
        Highlights
      </p>
      <div className="relative overflow-hidden">
        <div className="flex w-max animate-marquee gap-12 pr-12">
          {doubled.map((line, i) => (
            <span
              key={`${line}-${i}`}
              className="whitespace-nowrap font-display text-lg font-medium text-white/90 sm:text-xl"
            >
              <span className="text-brand-orange">✦</span> {line}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
