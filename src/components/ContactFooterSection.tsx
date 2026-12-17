"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  Mail,
  MessageCircle,
  Phone,
  ArrowUpRight,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { PROFILE } from "@/data/portfolioData";

export function ContactFooterSection() {
  const [copied, setCopied] = useState<"email" | "phone" | null>(null);

  const copyText = (kind: "email" | "phone", text: string) => {
    navigator.clipboard?.writeText(text);
    setCopied(kind);
    setTimeout(() => setCopied(null), 1800);
  };

  return (
    <section id="contact" className="relative pt-16 pb-14 sm:pt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#111622] via-[#0c0f15] to-[#080a0e] p-8 sm:p-12"
        >
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-400/15 blur-3xl" />
          <div className="pointer-events-none absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />

          <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-xs text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                OPEN TO INTERNSHIPS, FREELANCE &amp; COLLABS
              </span>

              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Let&apos;s ship something{" "}
                <span className="text-amber-400">fast and real.</span>
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                Need a Computer Vision prototype, a low-latency FastAPI backend, or a
                full-stack Next.js/Flutter build? Reach out directly via email,
                WhatsApp, or GitHub.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-zinc-950 transition hover:bg-amber-300"
                >
                  <Mail className="h-4 w-4" />
                  Email Aditya
                </a>
                <a
                  href={`https://wa.me/${PROFILE.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-400/10 px-5 py-3 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-400/20"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Right: Direct copy cards */}
            <div className="space-y-3 lg:col-span-5">
              <button
                type="button"
                onClick={() => copyText("email", PROFILE.email)}
                className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-black/40 p-4 text-left transition hover:border-amber-400/40"
              >
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-amber-400" />
                  <div>
                    <div className="font-mono text-[10px] uppercase text-zinc-500">
                      Email (Click to copy)
                    </div>
                    <div className="font-mono text-xs text-zinc-100 sm:text-sm">
                      {PROFILE.email}
                    </div>
                  </div>
                </div>
                {copied === "email" ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4 text-zinc-500" />
                )}
              </button>

              <button
                type="button"
                onClick={() => copyText("phone", PROFILE.phone)}
                className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-black/40 p-4 text-left transition hover:border-cyan-400/40"
              >
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-cyan-400" />
                  <div>
                    <div className="font-mono text-[10px] uppercase text-zinc-500">
                      Phone / Direct (Click to copy)
                    </div>
                    <div className="font-mono text-xs text-zinc-100 sm:text-sm">
                      {PROFILE.phone}
                    </div>
                  </div>
                </div>
                {copied === "phone" ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4 text-zinc-500" />
                )}
              </button>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 p-4 font-mono text-xs text-zinc-200 transition hover:border-white/25"
                >
                  <span className="flex items-center gap-2">
                    <GitHubIcon className="h-4 w-4" />
                    Aditya-Pawar00
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 p-4 font-mono text-xs text-zinc-200 transition hover:border-white/25"
                >
                  <span className="flex items-center gap-2">
                    <LinkedInIcon className="h-4 w-4 text-cyan-400" />
                    LinkedIn
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        <footer className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 font-mono text-xs text-zinc-500 sm:flex-row">
          <span>
            © 2026 Aditya Pawar ({PROFILE.freelanceHandle}) •
            Pune, India
          </span>
          <span>Built with Next.js, Three.js, Framer Motion &amp; Tailwind CSS</span>
        </footer>
      </div>
    </section>
  );
}
