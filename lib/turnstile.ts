/** Server-side Cloudflare Turnstile verification */

export async function verifyTurnstileToken(
  token: string,
  remoteIp: string,
  secret: string,
): Promise<boolean> {
  const params = new URLSearchParams();
  params.set("secret", secret);
  params.set("response", token);
  if (remoteIp && remoteIp !== "unknown") params.set("remoteip", remoteIp);

  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: params,
  });

  const data = (await res.json()) as { success?: boolean };
  return data.success === true;
}
