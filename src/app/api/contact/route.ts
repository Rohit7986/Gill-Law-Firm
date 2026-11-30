import { NextResponse } from "next/server";

// Sends contact form messages by email through Resend (https://resend.com).
// Set these environment variables in production:
//   RESEND_API_KEY   your Resend API key
//   CONTACT_TO       where messages go (e.g. attorney_gill@yahoo.com)
//   CONTACT_FROM     a verified sender (e.g. "Gill Law Firm <website@gilllawfirm.net>")
// Without RESEND_API_KEY the message is only logged on the server (handy for local dev).

const clean = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);
const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot filled in means a bot: pretend success.
  if (clean(body.company, 200)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const phone = clean(body.phone, 40);
  const area = clean(body.area, 120);
  const message = clean(body.message, 5000);

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Please enter your name, a valid email address and a message." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.log("[contact] RESEND_API_KEY not set, message not emailed:", { name, email, phone, area, message });
    return NextResponse.json({ ok: true });
  }

  const html = `
    <h2>New website enquiry</h2>
    <p><strong>Name:</strong> ${escape(name)}</p>
    <p><strong>Email:</strong> ${escape(email)}</p>
    <p><strong>Phone:</strong> ${escape(phone || "Not given")}</p>
    <p><strong>Matter:</strong> ${escape(area || "Not given")}</p>
    <p><strong>Message:</strong><br>${escape(message).replace(/\n/g, "<br>")}</p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || "Gill Law Firm Website <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO || "attorney_gill@yahoo.com"],
      reply_to: email,
      subject: `Website enquiry from ${name}${area ? ` (${area})` : ""}`,
      html,
    }),
  });

  if (!res.ok) {
    console.error("[contact] Resend error", res.status, await res.text());
    return NextResponse.json({ error: "Your message could not be sent right now." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
