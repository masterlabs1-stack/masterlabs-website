"use client";

import { useState } from "react";
import Brand from "@/components/Brand";

// Contact form — builds a mailto: link from the field values when you
// click Send. This opens your default mail app with the message ready
// to send. Pre-deploy this is reliable; once we have a host (Vercel) we
// can swap this for a real backend endpoint (Formspree / Resend / etc.)
// without changing the markup.

export default function ContactForm({ to }) {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = (data.get("name") || "").toString().trim();
    const email = (data.get("email") || "").toString().trim();
    const subject = (data.get("subject") || "Enquiry via masterlabs.net").toString().trim();
    const message = (data.get("message") || "").toString().trim();

    const body =
      `Name: ${name}\n` +
      `Email: ${email}\n\n` +
      `${message}\n`;

    const mailto =
      `mailto:${to}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input
        required
        type="text"
        name="name"
        placeholder="Name *"
        className="w-full bg-white text-black px-3 py-2 text-sm placeholder:text-gray-500"
      />
      <input
        required
        type="email"
        name="email"
        placeholder="Email *"
        className="w-full bg-white text-black px-3 py-2 text-sm placeholder:text-gray-500"
      />
      <input
        type="text"
        name="subject"
        placeholder="Subject"
        className="w-full bg-white text-black px-3 py-2 text-sm placeholder:text-gray-500"
      />
      <textarea
        required
        rows={5}
        name="message"
        placeholder="Message"
        className="w-full bg-white text-black px-3 py-2 text-sm placeholder:text-gray-500"
      />
      <button
        type="submit"
        className="px-5 py-2 text-sm tracking-widest2 border border-text-soft text-text hover:border-accent hover:text-accent transition-colors"
      >
        <Brand>Send</Brand>
      </button>

      {sent ? (
        <p className="text-xs text-text-muted pt-2">
          Your mail app should have opened with the message pre-filled — hit
          send there to deliver it. If nothing happened, please email us
          directly at{" "}
          <a className="text-accent hover:underline" href={`mailto:${to}`}>
            {to}
          </a>
          .
        </p>
      ) : (
        <p className="text-xs text-text-soft pt-2">
          Clicking Send opens your mail app with the message ready to send.
          Before launch we&apos;ll wire this to a real submission endpoint so
          it sends automatically.
        </p>
      )}
    </form>
  );
}
