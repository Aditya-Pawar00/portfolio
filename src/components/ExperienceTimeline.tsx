"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  EXPERIENCES,
  HIGHLIGHTS,
  PROFILE,
  SKILL_CATEGORIES,
} from "@/data/portfolioData";

export function ExperienceTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Left: Experience & Education */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400">
              Background
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Experience &amp; Education
            </h2>

            <div ref={containerRef} className="relative mt-10 pl-7">
              <div className="absolute top-2 bottom-2 left-2 w-[1.5px] bg-white/10" />
              <motion.div
                style={{ height: lineHeight }}
                className="absolute top-2 left-2 w-[1.5px] origin-top bg-amber-400"
              />

              <div className="space-y-8">
                {EXPERIENCES.map((exp, idx) => (
                  <motion.div
                    key={exp.role}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="relative"
                  >
                    <span className="absolute top-1.5 -left-[25px] h-2.5 w-2.5 rounded-full border border-amber-400 bg-[#09090b]" />

                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-white">
                        {exp.role}
                      </h3>
                      <span className="font-mono text-xs text-zinc-500">
                        {exp.period}
                      </span>
                    </div>
                    <p className="mt-0.5 font-mono text-xs text-amber-300/90">
                      {exp.org} • {exp.location}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {exp.summary}
                    </p>
                  </motion.div>
                ))}

                {/* Education */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4 }}
                  className="relative border-t border-white/10 pt-6"
                >
                  <span className="absolute top-7.5 -left-[25px] h-2.5 w-2.5 rounded-full border border-zinc-400 bg-[#09090b]" />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-white">
                      {PROFILE.education.degree}
                    </h3>
                    <span className="font-mono text-xs text-zinc-500">
                      {PROFILE.education.period}
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono text-xs text-zinc-400">
                    {PROFILE.education.institution}
                  </p>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Right: Clean Stack & Key Recognition */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400">
                Toolkit
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">
                Core Stack
              </h3>

              <div className="mt-6 space-y-5">
                {SKILL_CATEGORIES.map((group) => (
                  <div
                    key={group.title}
                    className="rounded-2xl border border-white/10 bg-zinc-900/40 p-5"
                  >
                    <div className="font-mono text-xs font-medium text-zinc-300">
                      {group.title}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/8 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-zinc-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-zinc-900/40 p-5">
              <div className="font-mono text-xs font-medium text-zinc-300">
                Recognition &amp; Credentials
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {HIGHLIGHTS.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1 font-mono text-[11px] text-amber-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
