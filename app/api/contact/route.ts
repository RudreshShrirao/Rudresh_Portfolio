import { NextResponse } from "next/server";
import { escapeHtml, sanitizeFields } from "@/lib/contact-validate";
import { getClientIp, rateLimitHit } from "@/lib/rate-limit-memory";
import { verifyTurnstileToken } from "@/lib/turnstile";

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

  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (turnstileSecret) {
    const token = typeof body.turnstile === "string" ? body.turnstile.trim() : "";
    if (!token) {
      return NextResponse.json(
        { error: "Complete the verification (checkbox) before sending." },
        { status: 400 },
      );
    }
    const ok = await verifyTurnstileToken(token, ip, turnstileSecret);
    if (!ok) {
      return NextResponse.json(
        { error: "Verification failed. Refresh the page and try again." },
        { status: 403 },
      );
    }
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

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim();
  const from =
    process.env.CONTACT_FROM_EMAIL?.trim() || "Portfolio <onboarding@resend.dev>";

  if (!apiKey || !to) {
    console.error("[contact] Missing env:", {
      hasApiKey: Boolean(apiKey),
      hasContactTo: Boolean(to),
    });
    const hint =
      "Vercel: Project → Settings → Environment Variables → add for Production → Redeploy.";
    if (!apiKey && !to) {
      return NextResponse.json(
        {
          error: "Missing RESEND_API_KEY and CONTACT_TO_EMAIL on the server.",
          hint,
        },
        { status: 503 },
      );
    }
    if (!apiKey) {
      return NextResponse.json(
        { error: "Missing RESEND_API_KEY on the server.", hint },
        { status: 503 },
      );
    }
    return NextResponse.json(
      { error: "Missing CONTACT_TO_EMAIL on the server.", hint },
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

    const data = (await res.json().catch(() => ({}))) as {
      message?: string;
      name?: string;
    };

    if (!res.ok) {
      const resendHint =
        typeof data.message === "string"
          ? data.message
          : `Resend returned ${res.status}. Check API key and sender domain in Resend.`;
      console.error("[contact] Resend error:", res.status, data, "ip:", ip);
      return NextResponse.json(
        { error: "Could not deliver message.", hint: resendHint },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[contact]", e);
    return NextResponse.json({ error: "Could not deliver message. Try again later." }, { status: 502 });
  }
}
