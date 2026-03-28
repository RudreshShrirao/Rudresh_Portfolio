"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/lib/site-content";

/**
 * Full-viewport intro loader with staged % (similar feel to premium portfolio sites).
 * Caps progress until window `load`, then completes to 100% and peels away.
 */
export function PageLoaderGate({ children }: { children: React.ReactNode }) {
  const [pct, setPct] = useState(0);
  const [show, setShow] = useState(true);
  const loadedRef = useRef(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const onLoad = () => {
      loadedRef.current = true;
    };
    if (document.readyState === "complete") loadedRef.current = true;
    else window.addEventListener("load", onLoad);

    const force = window.setTimeout(() => {
      loadedRef.current = true;
    }, 9000);

    intervalRef.current = setInterval(() => {
      setPct((p) => {
        if (p >= 100) {
          if (intervalRef.current) clearInterval(intervalRef.current);
          window.setTimeout(() => setShow(false), 520);
          return 100;
        }

        const loaded = loadedRef.current;
        const cap = loaded ? 100 : 92;

        if (!loaded && p >= cap) return p;

        let inc: number;
        if (!loaded) {
          if (p < 18) inc = 4 + Math.random() * 5;
          else if (p < 42) inc = 2.5 + Math.random() * 4;
          else if (p < 68) inc = 1.5 + Math.random() * 2.5;
          else inc = 0.55 + Math.random() * 1.15;
        } else {
          inc = Math.max(2.2, (cap - p) * 0.28 + Math.random() * 3.5);
        }

        const next = Math.min(cap, p + inc);
        if (next >= 99.4) {
          if (intervalRef.current) clearInterval(intervalRef.current);
          window.setTimeout(() => setShow(false), 520);
          return 100;
        }
        return Math.round(next * 10) / 10;
      });
    }, 42);

    return () => {
      window.removeEventListener("load", onLoad);
      window.clearTimeout(force);
      if (intervalRef.current) clearInterval(intervalRef.current);
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (!show) document.body.style.overflow = "";
  }, [show]);

  return (
    <>
      {children}
      <AnimatePresence mode="wait">
        {show && (
          <motion.div
            key="page-loader"
            className="fixed inset-0 z-[500] flex flex-col items-center justify-center bg-[#020204] px-6"
            style={{ paddingTop: "env(safe-area-inset-top)", paddingBottom: "env(safe-area-inset-bottom)" }}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.4]"
              style={{
                background:
                  "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(139, 92, 246, 0.35), transparent 55%), radial-gradient(ellipse 60% 40% at 100% 100%, rgba(34, 211, 238, 0.12), transparent 50%)",
              }}
            />
            <div className="relative flex w-full max-w-sm flex-col items-center text-center">
              <p className="font-display text-sm font-medium tracking-[0.35em] text-violet-200/80">
                {site.fullName.split(" ")[0]}
                <span className="text-violet-400">.</span>
              </p>
              <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.28em] text-ink-500">Loading experience</p>

              <motion.p
                className="mt-10 font-display text-[clamp(3.5rem,14vw,5.5rem)] font-semibold tabular-nums leading-none tracking-tight text-white"
                initial={{ opacity: 0.85 }}
                animate={{ opacity: 1 }}
              >
                {Math.min(100, Math.floor(pct))}
                <span className="text-[0.45em] font-medium text-violet-300/90">%</span>
              </motion.p>

              <div className="mt-8 h-[2px] w-full max-w-[220px] overflow-hidden rounded-full bg-white/[0.06]">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-400 to-teal-400"
                  initial={{ width: "0%" }}
                  animate={{ width: `${Math.min(100, pct)}%` }}
                  transition={{ type: "spring", stiffness: 120, damping: 22 }}
                />
              </div>

              <p className="mt-6 text-xs text-ink-500">
                {pct < 30 && "Bootstrapping…"}
                {pct >= 30 && pct < 58 && "Hydrating layout…"}
                {pct >= 58 && pct < 88 && "Warming visuals…"}
                {pct >= 88 && pct < 100 && "Almost there…"}
                {pct >= 100 && "Ready"}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
