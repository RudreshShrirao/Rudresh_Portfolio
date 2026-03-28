"use client";

import { useState } from "react";
import { Turnstile } from "@marsidev/react-turnstile";

const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [error, setError] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError(null);
    if (turnstileSiteKey && !turnstileToken) {
      setError("Complete the verification below, then send.");
      setStatus("err");
      return;
    }
    const form = e.currentTarget;
    const fd = new FormData(form);
    const body: Record<string, string> = {
      name: String(fd.get("name") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      message: String(fd.get("message") || "").trim(),
      website: String(fd.get("website") || "").trim(),
    };
    if (turnstileToken) body.turnstile = turnstileToken;
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        hint?: string;
      };
      if (!res.ok) {
        const msg =
          typeof data.error === "string" ? data.error : "Something went wrong.";
        const hint = typeof data.hint === "string" ? ` ${data.hint}` : "";
        setError(msg + hint);
        setStatus("err");
        return;
      }
      setStatus("ok");
      setTurnstileToken(null);
      form.reset();
    } catch {
      setError("Network error. Try again or email directly.");
      setStatus("err");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {/* Honeypot: leave empty; bots often fill hidden fields */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-px w-px opacity-0"
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-left">
          <span className="mb-2 block text-xs font-medium uppercase tracking-wider text-ink-400">Full name</span>
          <input
            name="name"
            required
            autoComplete="name"
            className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3.5 text-base text-white outline-none transition focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/20"
            placeholder="Your name"
          />
        </label>
        <label className="block text-left">
          <span className="mb-2 block text-xs font-medium uppercase tracking-wider text-ink-400">Email</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3.5 text-base text-white outline-none focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/20"
            placeholder="you@email.com"
          />
        </label>
      </div>
      <label className="block text-left">
        <span className="mb-2 block text-xs font-medium uppercase tracking-wider text-ink-400">Message</span>
        <textarea
          name="message"
          required
          rows={5}
          className="w-full resize-y rounded-2xl border border-white/10 bg-black/40 px-4 py-3.5 text-base text-white outline-none focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/20"
          placeholder="Share your thoughts…"
        />
      </label>
      {turnstileSiteKey ? (
        <div className="flex min-h-[65px] items-center justify-start">
          <Turnstile
            siteKey={turnstileSiteKey}
            onSuccess={(t) => setTurnstileToken(t)}
            onExpire={() => setTurnstileToken(null)}
            options={{ theme: "dark" }}
          />
        </div>
      ) : null}
      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex min-w-[140px] items-center justify-center rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:brightness-110 disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send"}
        </button>
        {status === "ok" && <span className="text-sm text-emerald-400">Thanks — I&apos;ll reply soon.</span>}
        {status === "err" && error && <span className="text-sm text-rose-400">{error}</span>}
      </div>
    </form>
  );
}
