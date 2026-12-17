"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { PROJECTS, ProjectItem } from "@/data/portfolioData";
import { GitHubIcon } from "./BrandIcons";

export function ProjectLabSection() {
  const [activeModal, setActiveModal] = useState<ProjectItem | null>(null);

  return (
    <section id="work" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400">
            Selected Work
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Featured Projects
          </h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
              whileHover={{ y: -4 }}
              onClick={() => setActiveModal(project)}
              className="group flex cursor-pointer flex-col justify-between rounded-3xl border border-white/10 bg-zinc-900/50 p-6 transition-colors hover:border-amber-400/40 hover:bg-zinc-900/80"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="text-zinc-400">{project.category}</span>
                  <span className="rounded-full border border-amber-400/25 bg-amber-400/10 px-2.5 py-0.5 text-amber-300">
                    {project.metric}
                  </span>
                </div>

                <div className="mt-4 flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg font-semibold text-white transition-colors group-hover:text-amber-300">
                    {project.title}
                  </h3>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-300" />
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {project.summary}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/8 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Minimal Project Detail Modal */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModal(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl border border-white/15 bg-zinc-950 p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs text-amber-400">
                    {activeModal.category} • {activeModal.metric}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white">
                    {activeModal.title}
                  </h3>
                </div>
                <button
                  onClick={() => setActiveModal(null)}
                  aria-label="Close project details"
                  className="rounded-full p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {activeModal.summary}
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-zinc-300">
                {activeModal.details.map((line, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {activeModal.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex justify-end border-t border-white/10 pt-4">
                <a
                  href={activeModal.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-amber-300"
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
