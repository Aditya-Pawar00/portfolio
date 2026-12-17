"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Award, Briefcase, GraduationCap, Trophy } from "lucide-react";
import { CERTIFICATIONS, EXPERIENCES, PROFILE } from "@/data/portfolioData";

export function ExperienceTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12">
          <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-amber-400">
            <Briefcase className="h-3.5 w-3.5" />
            <span>Experience &amp; Hackathons</span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            From LLM QA to <span className="text-cyan-400">National Hackathons.</span>
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left 7 cols: Scroll-animated timeline */}
          <div ref={containerRef} className="relative pl-7 lg:col-span-7">
            {/* Static base line */}
            <div className="absolute top-2 bottom-2 left-2.5 w-[2px] bg-white/10" />
            {/* Animated scroll progress laser line */}
            <motion.div
              style={{ height: lineHeight }}
              className="absolute top-2 left-2.5 w-[2px] origin-top bg-gradient-to-b from-amber-400 via-cyan-400 to-emerald-400 shadow-[0_0_12px_rgba(34,211,238,0.6)]"
            />

            <div className="space-y-6">
              {EXPERIENCES.map((exp, idx) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="relative rounded-3xl border border-white/10 bg-[#0c0f15]/95 p-5 transition hover:border-cyan-400/35 sm:p-6"
                >
                  {/* Timeline node dot */}
                  <span className="absolute top-7 -left-[25px] flex h-4 w-4 items-center justify-center rounded-full border border-cyan-400 bg-[#07080a]">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                  </span>

                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="rounded-full border border-amber-400/25 bg-amber-400/10 px-2.5 py-0.5 text-amber-300">
                      {exp.type}
                    </span>
                    <span className="text-zinc-400">
                      {exp.period} • {exp.location}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold text-white sm:text-xl">
                    {exp.role}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-cyan-300">{exp.org}</p>

                  <ul className="mt-3 space-y-1.5 text-sm text-zinc-400">
                    {exp.bullets.map((b, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-500" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right 5 cols: Education, Certifications & Highlights */}
          <div className="space-y-5 lg:col-span-5">
            {/* Education Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-white/10 bg-[#0c0f15] p-6"
            >
              <div className="flex items-center gap-2 font-mono text-xs text-cyan-400">
                <GraduationCap className="h-4 w-4" />
                <span>EDUCATION</span>
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-white">
                {PROFILE.education.degree}
              </h3>
              <p className="mt-1 text-sm text-zinc-300">{PROFILE.education.college}</p>
              <div className="mt-3 inline-block rounded-lg border border-amber-400/25 bg-amber-400/10 px-2.5 py-1 font-mono text-xs text-amber-300">
                Graduating {PROFILE.education.period}
              </div>
            </motion.div>

            {/* Hackathon Spotlight */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="rounded-3xl border border-amber-400/20 bg-gradient-to-br from-amber-400/10 via-[#0c0f15] to-[#0c0f15] p-6"
            >
              <div className="flex items-center gap-2 font-mono text-xs text-amber-300">
                <Trophy className="h-4 w-4" />
                <span>HIGHLIGHTS 2026</span>
              </div>
              <ul className="mt-3 space-y-2.5 text-sm text-zinc-200">
                <li>
                  <strong className="text-white">Smart India Hackathon (SIH) 2026:</strong>{" "}
                  <span className="text-zinc-400">
                    Proposals for ORCA &amp; AI-Powered Mobile Urban Intelligence.
                  </span>
                </li>
                <li>
                  <strong className="text-white">Gemini Student Ambassador 2026:</strong>{" "}
                  <span className="text-zinc-400">Shortlisted candidate.</span>
                </li>
                <li>
                  <strong className="text-white">GDG DevFest 2026:</strong>{" "}
                  <span className="text-zinc-400">Active developer community participant.</span>
                </li>
              </ul>
            </motion.div>

            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.14 }}
              className="rounded-3xl border border-white/10 bg-[#0c0f15] p-6"
            >
              <div className="flex items-center gap-2 font-mono text-xs text-emerald-400">
                <Award className="h-4 w-4" />
                <span>CERTIFICATIONS</span>
              </div>
              <div className="mt-4 space-y-3">
                {CERTIFICATIONS.map((c) => (
                  <div
                    key={c.name}
                    className="flex items-start justify-between gap-3 border-b border-white/5 pb-2.5 last:border-none last:pb-0"
                  >
                    <span className="text-sm font-medium text-zinc-200">{c.name}</span>
                    <span className="shrink-0 font-mono text-[11px] text-zinc-400">
                      {c.issuer}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
