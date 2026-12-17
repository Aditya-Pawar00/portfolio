"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Layers, Sparkles, X } from "lucide-react";
import { GitHubIcon } from "./BrandIcons";
import { PROJECTS, ProjectItem } from "@/data/portfolioData";
import {
  AirWriteMiniCanvas,
  KisanSetuMiniCalculator,
  TradingTelemetryWidget,
} from "./InteractiveDemos";

const CATEGORIES = [
  "All",
  "AI & Vision",
  "Systems & Trading",
  "Full-Stack",
  "Mobile & IoT",
] as const;

export function ProjectLabSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("All");
  const [activeModal, setActiveModal] = useState<ProjectItem | null>(null);

  const filtered =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section id="lab" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
              <Layers className="h-3.5 w-3.5" />
              <span>Interactive Project Lab</span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Engineered to run, <span className="text-amber-400">not just demo.</span>
            </h2>
          </div>

          {/* Animated filter tabs */}
          <div className="flex flex-wrap gap-1.5 rounded-2xl border border-white/10 bg-[#0d1016] p-1.5">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative rounded-xl px-3 py-1.5 font-mono text-xs transition-colors ${
                    isSelected ? "text-zinc-950 font-semibold" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-cyan-400"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <motion.div layout className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-12">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => {
              const spanClass = project.featured
                ? "lg:col-span-6"
                : "lg:col-span-4";

              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                  whileHover={{ y: -4 }}
                  className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#0c0f15]/95 p-6 transition-colors hover:border-amber-400/40 ${spanClass}`}
                >
                  {/* Subtle top glow accent */}
                  <div className="pointer-events-none absolute -top-24 right-0 h-44 w-44 rounded-full bg-cyan-400/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-cyan-300">
                        {project.category}
                      </span>
                      <span className="text-zinc-500">{project.date}</span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold text-white group-hover:text-amber-300 transition-colors sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {project.tagline}
                    </p>

                    {/* Live Interactive Mini-Lab Widgets */}
                    {project.interactiveType === "airwrite" && <AirWriteMiniCanvas />}
                    {project.interactiveType === "trading" && <TradingTelemetryWidget />}
                    {project.interactiveType === "kisansetu" && <KisanSetuMiniCalculator />}
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/10">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/8 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setActiveModal(project)}
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-amber-300 hover:text-amber-200"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        Inspect Architecture
                      </button>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs text-zinc-400 hover:text-white"
                        >
                          Repo
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Architecture Modal */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModal(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-3xl border border-white/15 bg-[#0e1219] p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs text-cyan-300">
                    {activeModal.category} • {activeModal.date}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white">
                    {activeModal.title}
                  </h3>
                </div>
                <button
                  onClick={() => setActiveModal(null)}
                  aria-label="Close project details"
                  className="rounded-xl p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {activeModal.tagline}
              </p>

              {activeModal.metrics && (
                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {activeModal.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl border border-white/10 bg-black/35 p-3"
                    >
                      <div className="font-display text-lg font-bold text-amber-400">
                        {m.value}
                      </div>
                      <div className="font-mono text-[11px] text-zinc-400">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-5 space-y-2.5">
                <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Key Engineering Highlights
                </h4>
                <ul className="space-y-2 text-sm text-zinc-300">
                  {activeModal.highlights.map((item, idx) => (
                    <li key={idx} className="flex gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {activeModal.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex justify-end gap-3 border-t border-white/10 pt-4">
                <a
                  href={activeModal.githubUrl ?? "https://github.com/Aditya-Pawar00"}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-amber-300"
                >
                  <GitHubIcon className="h-4 w-4" />
                  View on GitHub
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
