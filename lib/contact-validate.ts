/** Server-only helpers for /api/contact */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const LIMITS = {
  name: 120,
  email: 254,
  message: 8000,
} as const;

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function isValidEmail(s: string): boolean {
  return s.length <= LIMITS.email && EMAIL_RE.test(s);
}

export function sanitizeFields(input: {
  name?: unknown;
  email?: unknown;
  message?: unknown;
}): { ok: true; name: string; email: string; message: string } | { ok: false; error: string } {
  const name = typeof input.name === "string" ? input.name.trim() : "";
  const email = typeof input.email === "string" ? input.email.trim() : "";
  const message = typeof input.message === "string" ? input.message.trim() : "";

  if (!name || !email || !message) {
    return { ok: false, error: "Name, email, and message are required." };
  }
  if (name.length > LIMITS.name || message.length > LIMITS.message) {
    return { ok: false, error: "One or more fields are too long." };
  }
  if (!isValidEmail(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }

  return { ok: true, name, email, message };
}
