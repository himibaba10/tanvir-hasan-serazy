"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "@/components/icons";

const fieldClass =
  "w-full border-0 border-b border-white/35 bg-transparent px-0 py-3 text-lg text-white placeholder:text-ice-200/70 focus:border-white focus:outline-none focus-visible:ring-0";

/**
 * There is no mail backend yet, so sending opens the visitor's email app with the
 * message filled in, addressed to Tanvir.
 */
export function ContactForm({ email }: { email: string }) {
  const [opened, setOpened] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const from = String(data.get("email") ?? "");
    const subject = String(data.get("subject") ?? "") || `Hello from ${name}`;
    const body = `${data.get("message") ?? ""}\n\n— ${name}${from ? ` (${from})` : ""}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form onSubmit={onSubmit} data-reveal="stagger" className="flex flex-col gap-7">
      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
        <label className="block">
          <span className="font-mono text-xs tracking-[0.14em] text-ice-200">NAME</span>
          <input name="name" required autoComplete="name" className={fieldClass} placeholder="Your name" />
        </label>
        <label className="block">
          <span className="font-mono text-xs tracking-[0.14em] text-ice-200">EMAIL</span>
          <input name="email" type="email" required autoComplete="email" className={fieldClass} placeholder="you@example.com" />
        </label>
      </div>
      <label className="block">
        <span className="font-mono text-xs tracking-[0.14em] text-ice-200">SUBJECT</span>
        <input name="subject" className={fieldClass} placeholder="What’s it about?" />
      </label>
      <label className="block">
        <span className="font-mono text-xs tracking-[0.14em] text-ice-200">MESSAGE</span>
        <textarea name="message" required rows={4} className={`${fieldClass} resize-none`} placeholder="Tell me about your project…" />
      </label>
      <div className="flex flex-wrap items-center gap-5">
        <button
          type="submit"
          data-magnetic
          className="flex h-14 cursor-pointer items-center gap-3 bg-white px-7 text-base font-semibold text-navy-900 hover:bg-ice-100"
        >
          Send Message
          <ArrowUpRight />
        </button>
        <p aria-live="polite" className="m-0 font-mono text-xs tracking-[0.06em] text-ice-200">
          {opened ? "Your email app should open with the message ready." : "Opens your email app to send."}
        </p>
      </div>
    </form>
  );
}
