"use client";

import { useState } from "react";
import { practiceAreas } from "@/lib/content";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full border border-black/10 bg-white px-4 py-3.5 text-ink placeholder:text-body/70 focus:border-gold-dark focus:outline-none focus:ring-2 focus:ring-gold/40";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "sent") {
    return (
      <div className="mt-8 border-l-4 border-gold bg-white p-8" role="status">
        <p className="font-slab text-xl text-ink">Thank you, your message has been sent.</p>
        <p className="mt-2">We usually respond within one business day.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 grid gap-5 sm:grid-cols-2" noValidate={false}>
      <label className="sr-only" htmlFor="name">Name</label>
      <input id="name" name="name" required placeholder="Name" autoComplete="name" className={field} />

      <label className="sr-only" htmlFor="email">Email Address</label>
      <input id="email" name="email" type="email" required placeholder="Email Address" autoComplete="email" className={field} />

      <label className="sr-only" htmlFor="phone">Phone</label>
      <input id="phone" name="phone" type="tel" placeholder="Phone (optional)" autoComplete="tel" className={field} />

      <label className="sr-only" htmlFor="area">Type of matter</label>
      <select id="area" name="area" defaultValue="" className={field}>
        <option value="">Type of matter (optional)</option>
        {practiceAreas.map((p) => (
          <option key={p.slug} value={p.title}>{p.title}</option>
        ))}
        <option value="Other">Other</option>
      </select>

      <label className="sr-only" htmlFor="message">Message</label>
      <textarea id="message" name="message" required rows={6} placeholder="Message" className={`${field} sm:col-span-2`} />

      {/* Honeypot for spam bots, hidden from people */}
      <div className="hidden" aria-hidden>
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <p className="text-xs leading-5 sm:col-span-2">
        Please do not send confidential information through this form. Submitting it does not
        create an attorney-client relationship.
      </p>

      {status === "error" && (
        <p className="text-sm font-semibold text-red-700 sm:col-span-2" role="alert">
          {error} You can also call us directly.
        </p>
      )}

      <div className="sm:col-span-2 sm:text-right">
        <button type="submit" disabled={status === "sending"} className="btn btn-solid w-full disabled:opacity-60 sm:w-auto">
          {status === "sending" ? "Sending..." : "Submit"}
        </button>
      </div>
    </form>
  );
}
