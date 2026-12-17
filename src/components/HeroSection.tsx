"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, Sparkles, Terminal } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { PROFILE } from "@/data/portfolioData";
import { HeroWebGL } from "./HeroWebGL";

export function HeroSection({
  onOpenCommand,
}: {
  onOpenCommand: () => void;
}) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-amber-400/25 bg-amber-400/10 px-3.5 py-1.5 font-mono text-xs text-amber-300"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>B.E. AI & DS &apos;28 • SIH 2026 • Gemini Ambassador Shortlist</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.04]"
            >
              Building{" "}
              <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-cyan-300 bg-clip-text text-transparent">
                vision-driven AI
              </span>{" "}
              &amp; high-velocity systems.
            </motion.h1>

            {/* Animated cycling role line */}
            <div className="mt-5 flex items-center gap-3 font-mono text-sm text-zinc-300 sm:text-base">
              <span className="text-cyan-400">~/aditya-pawar $</span>
              <div className="relative h-6 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={PROFILE.roles[roleIndex]}
                    initial={{ y: 18, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -18, opacity: 0 }}
                    transition={{ duration: 0.32 }}
                    className="block font-semibold text-zinc-100"
                  >
                    {PROFILE.roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
            >
              I&apos;m <strong className="text-zinc-100">Aditya Pawar</strong> from{" "}
              {PROFILE.location}. From cutting FastAPI trading memory by{" "}
              <span className="text-cyan-300 font-medium">66%</span> and tracking{" "}
              <span className="text-amber-300 font-medium">76 APMC mandis</span> on
              KisanSetu to real-time YOLOv8 &amp; MediaPipe computer vision—I engineer
              software that runs fast in production.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#lab"
                className="group inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-zinc-950 transition hover:-translate-y-0.5 hover:bg-amber-300 shadow-[0_0_30px_rgba(245,158,11,0.3)]"
              >
                Explore Interactive Lab
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <button
                onClick={onOpenCommand}
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-3 font-mono text-xs font-medium text-cyan-200 transition hover:-translate-y-0.5 hover:bg-cyan-400/20"
              >
                <Terminal className="h-4 w-4" />
                Launch CLI [Ctrl+K]
              </button>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-medium text-zinc-200 transition hover:border-white/25 hover:bg-white/[0.08]"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-medium text-zinc-200 transition hover:border-white/25 hover:bg-white/[0.08]"
              >
                <LinkedInIcon className="h-4 w-4" />
                LinkedIn
              </a>
            </motion.div>

            {/* Telemetry Metrics Strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4"
            >
              {PROFILE.heroMetrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-white/10 bg-[#0d1016]/90 p-3.5 backdrop-blur"
                >
                  <div
                    className={`font-display text-2xl font-bold ${
                      m.accent === "amber"
                        ? "text-amber-400"
                        : m.accent === "cyan"
                        ? "text-cyan-400"
                        : "text-emerald-400"
                    }`}
                  >
                    {m.value}
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-zinc-400">
                    {m.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right column: Interactive 3D WebGL Neural Core */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#0e121a] to-[#080a0e] p-2 shadow-[0_20px_80px_rgba(0,0,0,0.65)]">
              {/* Top HUD strip */}
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 font-mono text-[11px] text-zinc-400">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
                  WEBGL SPATIAL CORE
                </span>
                <span className="text-amber-300/90">MOVE CURSOR TO ROTATE</span>
              </div>

              <HeroWebGL />

              {/* Bottom telemetry footer */}
              <div className="grid grid-cols-3 gap-2 border-t border-white/10 bg-black/30 px-4 py-3 font-mono text-[11px]">
                <div>
                  <span className="block text-zinc-500">PRIMARY</span>
                  <span className="text-zinc-200">AI / CV / FastAPI</span>
                </div>
                <div>
                  <span className="block text-zinc-500">FREELANCE</span>
                  <span className="text-amber-300">@AdisGod</span>
                </div>
                <div>
                  <span className="block text-zinc-500">COMMUNITY</span>
                  <span className="text-cyan-300">GDG • SIH &apos;26</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
