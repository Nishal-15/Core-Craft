/**
 * Cloudflare Pages Function: POST /api/contact
 *
 * 1. Parses + validates the JSON body (same rules as the client).
 * 2. Drops honeypot submissions silently.
 * 3. Verifies the Turnstile token with Cloudflare (siteverify), only when
 *    TURNSTILE_SECRET_KEY is set; otherwise the honeypot + validation guard it.
 * 4. Sends the enquiry through Resend's HTTP API (reply-to = visitor).
 *
 * Runs on the Workers runtime: fetch only, no Node APIs.
 * Env (Pages → Settings → Variables and Secrets):
 *   RESEND_API_KEY (required), TURNSTILE_SECRET_KEY (optional),
 *   CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL (optional)
 */

interface Env {
  TURNSTILE_SECRET_KEY?: string;
  RESEND_API_KEY: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
}

type Body = {
  name?: string;
  email?: string;
  website?: string;
  service?: string;
  message?: string;
  company_fax?: string;
  turnstileToken?: string;
};

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  let body: Body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "invalid_json" }, 400);
  }

  // Honeypot: pretend success so bots don't retry.
  if (clean(body.company_fax, 200)) return json({ ok: true });

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const website = clean(body.website, 300);
  const service = clean(body.service, 60) || "Not specified";
  const message = clean(body.message, 5000);
  const token = clean(body.turnstileToken, 2048);

  const errors: string[] = [];
  if (name.length < 2) errors.push("name");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.push("email");
  if (message.length < 20) errors.push("message");
  if (env.TURNSTILE_SECRET_KEY && !token) errors.push("turnstile");
  if (errors.length) return json({ ok: false, error: "validation", fields: errors }, 422);

  if (!env.RESEND_API_KEY) {
    return json({ ok: false, error: "not_configured" }, 500);
  }

  // Turnstile server-side validation (tokens are single-use, valid 300 s).
  if (env.TURNSTILE_SECRET_KEY) {
  const verify = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      secret: env.TURNSTILE_SECRET_KEY,
      response: token,
      remoteip: request.headers.get("CF-Connecting-IP") ?? undefined,
    }),
  });
  const outcome = (await verify.json()) as { success: boolean; "error-codes"?: string[] };
  if (!outcome.success) return json({ ok: false, error: "turnstile_failed" }, 403);
  }

  const to = env.CONTACT_TO_EMAIL || "contact.corecraftworks@gmail.com";
  const from = env.CONTACT_FROM_EMAIL || "Core Craft <onboarding@resend.dev>";
  const rows: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Website", website || "—"],
    ["Interested in", service],
  ];
  const html = `
    <div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.6;color:#0A0A0A">
      <h2 style="margin:0 0 16px">New enquiry: ${escapeHtml(service)}</h2>
      <table cellpadding="6" style="border-collapse:collapse">
        ${rows.map(([k, v]) => `<tr><td style="color:#666">${k}</td><td>${escapeHtml(v)}</td></tr>`).join("")}
      </table>
      <p style="white-space:pre-wrap;margin-top:16px">${escapeHtml(message)}</p>
    </div>`;
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${message}`;

  const send = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `${service}: ${name}`,
      html,
      text,
    }),
  });

  if (!send.ok) return json({ ok: false, error: "send_failed" }, 502);
  return json({ ok: true });
};

// Anything other than POST → 405.
export const onRequest: PagesFunction<Env> = async () =>
  new Response("Method Not Allowed", { status: 405, headers: { Allow: "POST" } });
