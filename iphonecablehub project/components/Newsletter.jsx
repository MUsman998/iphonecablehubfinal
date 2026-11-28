"use client";

import { useId, useState } from "react";
import { ArrowRight, Check } from "lucide-react";

/**
 * Newsletter signup. POSTs to /api/newsletter, which forwards to NEWSLETTER_WEBHOOK_URL.
 * Until that env var is set the API answers 503 and this form shows a friendly message.
 */
export default function Newsletter({ source = "website", className = "" }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState(""); // honeypot, real visitors leave this empty
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, company, source }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        setMessage(data.message || "Something went wrong. Please try again.");
        return;
      }
      setStatus("success");
      setMessage("Thanks for subscribing. You're on the list.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Network error. Please check your connection and try again.");
    }
  }

  return (
    <section aria-labelledby={`${id}-title`} className={`rounded-4xl bg-ink px-6 py-14 text-white sm:px-14 ${className}`}>
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60">Newsletter</p>
        <h2 id={`${id}-title`} className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          New guides, straight to your inbox.
        </h2>
        <p className="mt-4 text-base leading-relaxed text-white/70">
          Occasional emails with new buying guides and iPhone tips. No spam, unsubscribe anytime.
        </p>

        {status === "success" ? (
          <p role="status" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 text-sm">
            <Check className="h-4 w-4" aria-hidden="true" />
            {message}
          </p>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
            <label htmlFor={`${id}-email`} className="sr-only">
              Email address
            </label>
            <input
              id={`${id}-email`}
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="min-w-0 flex-1 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm text-white placeholder:text-white/50 focus:border-white focus:outline-none"
            />
            {/* Honeypot field: hidden from people and assistive tech */}
            <input
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="absolute left-[-9999px] h-0 w-0 opacity-0"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="btn bg-white text-ink hover:bg-white/90 disabled:opacity-60"
            >
              {status === "loading" ? "Subscribing…" : "Subscribe"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        )}

        {status === "error" && (
          <p role="alert" className="mt-4 text-sm text-red-300">
            {message}
          </p>
        )}
      </div>
    </section>
  );
}
