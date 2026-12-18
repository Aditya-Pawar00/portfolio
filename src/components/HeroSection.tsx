"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolioData";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { HeroWebGL } from "./HeroWebGL";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[88vh] items-center overflow-hidden pt-28 pb-20">
      <HeroWebGL />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs text-zinc-300"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>{PROFILE.location} • Open to Opportunities</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="max-w-4xl font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl lg:leading-[1.06]"
        >
          {PROFILE.name}
          <span className="block bg-gradient-to-r from-zinc-200 via-amber-300 to-amber-500 bg-clip-text text-transparent">
            AI, Vision &amp; Full-Stack.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
        >
          {PROFILE.bio}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24 }}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:-translate-y-0.5 hover:bg-amber-300"
          >
            Selected Work
            <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-zinc-200 transition hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.07]"
          >
            Get in Touch
          </a>

          <div className="ml-1 flex items-center gap-2">
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Aditya"
              className="rounded-full border border-white/10 bg-white/[0.03] p-3 text-zinc-300 transition hover:border-white/30 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-full border border-white/10 bg-white/[0.03] p-3 text-zinc-300 transition hover:border-white/30 hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-full border border-white/10 bg-white/[0.03] p-3 text-zinc-300 transition hover:border-white/30 hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
