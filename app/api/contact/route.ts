import { NextResponse } from "next/server";
import { escapeHtml, sanitizeFields } from "@/lib/contact-validate";
import { getClientIp, rateLimitHit } from "@/lib/rate-limit-memory";

export const runtime = "nodejs";

/**
 * Sends contact mail via Resend (https://resend.com).
 * Set RESEND_API_KEY, CONTACT_TO_EMAIL, and CONTACT_FROM_EMAIL in production.
 */

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const ip = getClientIp(request);
  if (rateLimitHit(ip)) {
    return NextResponse.json({ error: "Too many messages. Try again later." }, { status: 429 });
  }

  const parsed = sanitizeFields({
    name: body.name,
    email: body.email,
    message: body.message,
  });
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const { name, email, message } = parsed;

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from =
    process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

  if (!apiKey || !to) {
    console.error("[contact] Missing RESEND_API_KEY or CONTACT_TO_EMAIL — add them to .env.local and restart `npm run dev`.");
    return NextResponse.json(
      {
        error:
          process.env.NODE_ENV === "development"
            ? "Contact form isn’t configured yet. Add RESEND_API_KEY and CONTACT_TO_EMAIL to .env.local (see .env.example), then restart the dev server."
            : "Message could not be sent. Please email directly for now.",
      },
      { status: 503 },
    );
  }

  const safeName = escapeHtml(name);
  const safeMsg = escapeHtml(message).replace(/\n/g, "<br/>");

  const html = `
    <p><strong>From:</strong> ${safeName} &lt;${escapeHtml(email)}&gt;</p>
    <p><strong>Message:</strong></p>
    <p>${safeMsg}</p>
    <hr />
    <p style="color:#666;font-size:12px">Sent from your portfolio contact form.</p>
  `;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `[Portfolio] Message from ${name.slice(0, 80)}`,
        html,
      }),
    });

    const data = (await res.json().catch(() => ({}))) as { message?: string };

    if (!res.ok) {
      console.error("[contact] Resend error:", res.status, data, "ip:", ip);
      return NextResponse.json(
        { error: "Could not deliver message. Try again or email directly." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[contact]", e);
    return NextResponse.json({ error: "Could not deliver message. Try again later." }, { status: 502 });
  }
}
