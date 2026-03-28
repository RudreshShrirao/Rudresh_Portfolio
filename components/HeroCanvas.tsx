"use client";

import { useEffect, useRef } from "react";

/** Dense node + link field — cyan / violet tech network */
export function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const particles: { x: number; y: number; vx: number; vy: number }[] = [];
    let n = 96;
    let w = 0;
    let h = 0;
    let raf = 0;

    function particleCount() {
      return window.matchMedia("(max-width: 639px)").matches ? 52 : 96;
    }

    function resize() {
      const c = ref.current;
      if (!c) return;
      w = window.innerWidth;
      h = window.innerHeight;
      c.width = w;
      c.height = h;
    }

    function seed() {
      n = particleCount();
      particles.length = 0;
      for (let i = 0; i < n; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.55,
          vy: (Math.random() - 0.5) * 0.55,
        });
      }
    }

    resize();
    seed();

    const onResize = () => {
      resize();
      seed();
    };
    const mq = window.matchMedia("(max-width: 639px)");
    const onMq = () => {
      resize();
      seed();
    };
    mq.addEventListener("change", onMq);
    window.addEventListener("resize", onResize);

    const maxDist = 135;

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }
      for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {
          const dx = particles[a].x - particles[b].x;
          const dy = particles[a].y - particles[b].y;
          const d = Math.hypot(dx, dy);
          if (d < maxDist) {
            const t = 1 - d / maxDist;
            ctx.strokeStyle =
              t > 0.5
                ? `rgba(34, 211, 238, ${t * 0.2})`
                : `rgba(167, 139, 250, ${t * 0.16})`;
            ctx.lineWidth = 0.5 + t * 0.4;
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.stroke();
          }
        }
      }
      for (const p of particles) {
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 3.5);
        g.addColorStop(0, "rgba(200, 245, 255, 0.65)");
        g.addColorStop(0.5, "rgba(34, 211, 238, 0.35)");
        g.addColorStop(1, "rgba(167, 139, 250, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      mq.removeEventListener("change", onMq);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className="pointer-events-none absolute inset-0 z-[2] h-full w-full opacity-100"
      aria-hidden
    />
  );
}
