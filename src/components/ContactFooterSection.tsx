"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Mail, MessageCircle, Phone } from "lucide-react";
import { PROFILE } from "@/data/portfolioData";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

export function ContactFooterSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-zinc-900/50 p-8 sm:p-12"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400">
            Contact
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Let&apos;s build something together.
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Open to AI, Computer Vision, and Full-Stack engineering internships,
            freelance work, and product collaborations.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center overflow-hidden rounded-full bg-amber-400 text-zinc-950">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold transition hover:bg-amber-300"
              >
                <Mail className="h-4 w-4" />
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                title="Copy email address"
                className="border-l border-zinc-950/15 px-3 py-2.5 transition hover:bg-amber-300"
              >
                {copied ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-white/30 hover:bg-white/[0.08]"
            >
              <LinkedInIcon className="h-4 w-4 text-sky-400" />
              LinkedIn
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-white/30 hover:bg-white/[0.08]"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>

            <a
              href={`https://wa.me/${PROFILE.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-white/30 hover:bg-white/[0.08]"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" />
              WhatsApp
            </a>

            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-4 py-2.5 font-mono text-xs text-zinc-300 transition hover:border-amber-400/40 hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-zinc-400" />
              {PROFILE.phone}
            </a>
          </div>
        </motion.div>

        <footer className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 font-mono text-xs text-zinc-500 sm:flex-row">
          <span>© 2026 Aditya Pawar • Pune, India</span>
          <div className="flex items-center gap-4">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 text-zinc-400 transition hover:text-white"
            >
              <Mail className="h-3.5 w-3.5" />
              Email
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-zinc-400 transition hover:text-white"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              LinkedIn
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-zinc-400 transition hover:text-white"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
