"use client";

import { motion, Variants } from "framer-motion";
import { useState, FormEvent } from "react";

// ── Animation variants ────────────────────────────────────────────────────────

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.13,
      delayChildren: 0.2,
    },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const lineGrow: Variants = {
  hidden: { scaleX: 0, originX: 0 },
  show: {
    scaleX: 1,
    transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 },
  },
};

// ── TODO: Replace with your Formspree endpoint ID ─────────────────────────────
// Get a free account at https://formspree.io and create a form.
// Then replace "YOUR_FORM_ID" below with your actual ID.
const FORMSPREE_URL = "https://formspree.io/f/YOUR_FORM_ID";

// ── Component ─────────────────────────────────────────────────────────────────

export default function ComingSoonPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email || status === "sending") return;

    setStatus("sending");

    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <main className="relative flex flex-col min-h-dvh bg-bg text-primary overflow-hidden">

      {/* ── Monogram — top left ───────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.05 }}
        className="absolute top-8 left-8 md:top-10 md:left-12 z-10"
      >
        <span
          className="font-display font-black text-xl tracking-tight text-primary select-none"
          aria-label="Michal Hammer"
        >
          MH
        </span>
      </motion.div>

      {/* ── Year — top right ─────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.05 }}
        className="absolute top-8 right-8 md:top-10 md:right-12 z-10"
      >
        <span className="font-body text-xs text-muted tracking-[0.2em] uppercase">
          ©&thinsp;2026
        </span>
      </motion.div>

      {/* ── Center content ───────────────────────────────────────────────── */}
      <div className="flex flex-1 items-center justify-center px-8 md:px-16 py-24">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col items-start max-w-2xl w-full"
        >
          {/* Eyebrow label */}
          <motion.p
            variants={fadeUp}
            className="font-body text-accent text-xs font-medium tracking-[0.35em] uppercase mb-6"
          >
            Coming Soon
          </motion.p>

          {/* Divider line — accent yellow */}
          <motion.div
            variants={lineGrow}
            className="h-px w-16 bg-accent mb-8"
            aria-hidden="true"
          />

          {/* Hero name */}
          <motion.h1
            variants={fadeUp}
            className="font-display font-black text-primary leading-[0.92] mb-4"
            style={{ fontSize: "clamp(3.5rem, 11vw, 9rem)" }}
          >
            Michal
            <br />
            Hammer
          </motion.h1>

          {/* Descriptor */}
          <motion.p
            variants={fadeUp}
            className="font-body text-muted text-base md:text-lg font-light tracking-wide mt-4"
          >
            Multidisciplinary Designer&nbsp;&amp;&nbsp;Futurist
          </motion.p>

          {/* Teaser */}
          <motion.p
            variants={fadeUp}
            className="font-body text-muted/70 text-sm md:text-base font-light leading-relaxed mt-4 max-w-md"
          >
            A studio for design research, strategic thinking, and futures worth
            building. Something considered is on its way.
          </motion.p>

          {/* Email form */}
          <motion.div variants={fadeUp} className="mt-10 w-full max-w-sm">
            {status === "success" ? (
              <p className="font-body text-accent text-sm tracking-wide">
                ✓ You&apos;re on the list. Talk soon.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="flex gap-0 w-full">
                <label htmlFor="email" className="sr-only">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="
                    flex-1 bg-surface border border-border text-primary placeholder-muted
                    font-body text-sm px-4 py-3
                    outline-none focus:border-accent
                    transition-colors duration-200
                    rounded-l-sm
                  "
                />
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="
                    bg-accent text-bg font-body font-medium text-sm px-5 py-3
                    hover:bg-primary transition-colors duration-200
                    rounded-r-sm whitespace-nowrap cursor-pointer
                    disabled:opacity-60
                  "
                >
                  {status === "sending" ? "…" : "Notify me"}
                </button>
              </form>
            )}
            {status === "error" && (
              <p className="font-body text-muted text-xs mt-2">
                Something went wrong. Try again or email{" "}
                {/* TODO: Replace with your email */}
                <a href="mailto:hello@michalhammer.com" className="text-primary underline">
                  hello@michalhammer.com
                </a>
              </p>
            )}
          </motion.div>
        </motion.div>
      </div>

      {/* ── Footer ───────────────────────────────────────────────────────── */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.1 }}
        className="px-8 md:px-12 pb-8 flex items-center gap-6"
      >
        <span className="font-body text-xs text-muted/50">
          michalhammer.com
        </span>
        <div className="flex-1 h-px bg-border" aria-hidden="true" />
        <nav className="flex items-center gap-5" aria-label="Social links">
          {/* TODO: Replace href with your actual LinkedIn URL */}
          <a
            href="https://linkedin.com/in/michalhammer"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-xs text-muted hover:text-primary transition-colors tracking-wide"
          >
            LinkedIn
          </a>
          {/* TODO: Replace with your actual email */}
          <a
            href="mailto:hello@michalhammer.com"
            className="font-body text-xs text-muted hover:text-primary transition-colors tracking-wide"
          >
            Email
          </a>
        </nav>
      </motion.footer>
    </main>
  );
}
