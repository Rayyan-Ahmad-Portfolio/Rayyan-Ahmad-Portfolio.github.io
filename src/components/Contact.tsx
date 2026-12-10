"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { site } from "@/lib/content";
import { Magnetic } from "./Magnetic";
import { Reveal } from "./Reveal";

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  }
  return (
    <button
      type="button"
      onClick={copy}
      className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-line bg-panel px-5 py-4 text-left transition-colors hover:border-dim"
    >
      <span className="min-w-0">
        <span className="block text-sm text-dim">Email</span>
        <span className="block truncate text-lg text-bone">{site.email}</span>
      </span>
      <span className="relative h-6 w-16 shrink-0 text-right text-sm" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={copied ? "done" : "copy"}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className={`absolute right-0 ${copied ? "text-marker" : "text-dim group-hover:text-bone"}`}
          >
            {copied ? "Copied" : "Copy"}
          </motion.span>
        </AnimatePresence>
      </span>
    </button>
  );
}

function Social({ href, label, handle }: { href: string; label: string; handle: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="flex items-center justify-between rounded-2xl border border-line bg-panel px-5 py-4 transition-colors hover:border-dim"
    >
      <span>
        <span className="block text-sm text-dim">{label}</span>
        <span className="block text-lg text-bone">{handle}</span>
      </span>
      <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" className="text-dim">
        <path d="M4 10 10 4M5 4h5v5" stroke="currentColor" strokeWidth="1.4" fill="none" />
      </svg>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

// There is no server here, so sending opens the visitor's email app with the
// message filled in. Swap handleSubmit for a form service (e.g. Formspree or a
// Next.js route handler) if you want messages delivered directly.
function ContactForm() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    if (!name || !email || !message) {
      setError("Fill in your name, email and message, then send again.");
      return;
    }
    setError("");
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  const field =
    "w-full rounded-xl border border-line bg-ink px-4 py-3 text-bone placeholder:text-dim/60 transition-colors focus:border-marker focus:outline-none";

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm text-dim">
          Name
          <input name="name" autoComplete="name" required className={field} />
        </label>
        <label className="flex flex-col gap-2 text-sm text-dim">
          Email
          <input name="email" type="email" autoComplete="email" required className={field} />
        </label>
      </div>
      <label className="flex flex-col gap-2 text-sm text-dim">
        Message
        <textarea
          name="message"
          rows={5}
          required
          placeholder="What are you building, and where could I help?"
          className={`${field} resize-y`}
        />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <Magnetic>
          <button
            type="submit"
            className="h-12 rounded-full bg-bone px-6 font-medium text-ink transition-colors hover:bg-marker"
          >
            Send message
          </button>
        </Magnetic>
        <p aria-live="polite" className={`text-sm ${error ? "text-marker" : "text-dim"}`}>
          {error || (sent ? "Your email app opened with the message ready to send." : "")}
        </p>
      </div>
    </form>
  );
}

export function Contact() {
  const githubHandle = site.github.replace(/^https?:\/\/(www\.)?github\.com\//, "");
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="border-t border-line"
    >
      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-28 sm:px-10 md:grid-cols-2 md:py-36">
        <Reveal className="flex flex-col gap-8">
          <h2 id="contact-title" className="display text-[clamp(2.6rem,6.5vw,5rem)] font-semibold">
            Have a system that needs building?
          </h2>
          <p className="max-w-[40ch] text-lg text-dim">
            I&apos;m open to full-time software and AI engineering roles, and to
            conversations about LLM pipelines, automation and medical imaging work.
          </p>
          <div className="flex flex-col gap-3">
            <CopyEmail />
            <div className="grid gap-3 sm:grid-cols-2">
              <Social href={site.github} label="GitHub" handle={githubHandle} />
              <Social href={site.linkedin} label="LinkedIn" handle="Rayyan Ahmad" />
            </div>
          </div>
        </Reveal>
        <Reveal index={1} className="rounded-3xl border border-line bg-panel p-6 sm:p-8">
          <h3 className="mb-6 font-display text-2xl font-semibold tracking-tight">Send a message</h3>
          <ContactForm />
        </Reveal>
      </div>

      <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-line px-5 py-8 text-sm text-dim sm:px-10">
        <p>© 2026 Rayyan Ahmad</p>
        <a href="#top" className="hover:text-bone">
          Back to top
        </a>
      </footer>
    </section>
  );
}
