"use client";

/**
 * Full-viewport tech atmosphere — pure CSS (conic field + nebula drift + scanlines).
 * No stock video; add your own MP4/WebM in HeroFilm only if you want.
 */
export function HeroCinematic() {
  return (
    <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div
          className="h-[min(165vmin,1000px)] w-[min(165vmin,1000px)] opacity-[0.55] sm:h-[220vmin] sm:w-[220vmin] sm:max-w-none"
          style={{
            background: `conic-gradient(
            from 0deg at 50% 50%,
            transparent 0deg,
            rgba(139, 92, 246, 0.14) 45deg,
            transparent 90deg,
            rgba(34, 211, 238, 0.12) 140deg,
            transparent 180deg,
            rgba(244, 114, 182, 0.09) 220deg,
            transparent 270deg,
            rgba(99, 102, 241, 0.11) 310deg,
            transparent 360deg
          )`,
            animation: "hero-cinematic-spin 70s linear infinite",
          }}
        />
      </div>

      <div className="hero-cinematic-nebula-a absolute inset-0" />
      <div className="hero-cinematic-nebula-b absolute inset-0" />

      <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-cyan-500/12 via-violet-600/6 to-transparent opacity-80" />

      <div
        className="absolute inset-0 opacity-[0.07] mix-blend-overlay"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.05) 2px, rgba(255,255,255,0.05) 3px)",
        }}
      />

      <div className="absolute left-0 top-0 h-48 w-48 bg-gradient-to-br from-violet-500/25 to-transparent blur-3xl" />
      <div className="absolute bottom-0 right-0 h-64 w-64 bg-gradient-to-tl from-cyan-400/18 to-transparent blur-3xl" />
    </div>
  );
}
