"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Mail, MessageCircle, Phone } from "lucide-react";
import { PROFILE } from "@/data/portfolioData";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

export function ContactFooterSection() {
  const [copied, setCopied] = useState<"email" | "phone" | null>(null);

  const copyText = (kind: "email" | "phone", text: string) => {
    navigator.clipboard?.writeText(text);
    setCopied(kind);
    setTimeout(() => setCopied(null), 1800);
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

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-amber-300"
            >
              <Mail className="h-4 w-4" />
              Email Me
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

            <button
              type="button"
              onClick={() => copyText("email", PROFILE.email)}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-4 py-2.5 font-mono text-xs text-zinc-300 transition hover:border-amber-400/40"
            >
              {copied === "email" ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-zinc-500" />
              )}
              {copied === "email" ? "Copied Email" : PROFILE.email}
            </button>

            <button
              type="button"
              onClick={() => copyText("phone", PROFILE.phone)}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-4 py-2.5 font-mono text-xs text-zinc-300 transition hover:border-amber-400/40"
            >
              {copied === "phone" ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Phone className="h-3.5 w-3.5 text-zinc-500" />
              )}
              {copied === "phone" ? "Copied Phone" : PROFILE.phone}
            </button>
          </div>
        </motion.div>

        <footer className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 font-mono text-xs text-zinc-500 sm:flex-row">
          <span>© 2026 Aditya Pawar • Pune, India</span>
          <div className="flex items-center gap-4">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-zinc-400 transition hover:text-white"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              GitHub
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
          </div>
        </footer>
      </div>
    </section>
  );
}
