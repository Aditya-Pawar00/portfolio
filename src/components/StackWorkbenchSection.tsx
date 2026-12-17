"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Cpu, Monitor, Smartphone, Wrench } from "lucide-react";
import { SKILL_GROUPS } from "@/data/portfolioData";

export function StackWorkbenchSection() {
  const [activeGroup, setActiveGroup] = useState<string>(SKILL_GROUPS[0].id);
  const current =
    SKILL_GROUPS.find((g) => g.id === activeGroup) ?? SKILL_GROUPS[0];

  return (
    <section id="stack" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Interactive Tech Matrix */}
          <div className="rounded-3xl border border-white/10 bg-[#0c0f15] p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
              <Cpu className="h-4 w-4" />
              <span>Technical Stack</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              Multi-layer engineering toolkit
            </h2>

            {/* Tabs */}
            <div className="mt-6 flex flex-wrap gap-2">
              {SKILL_GROUPS.map((group) => {
                const isSelected = group.id === activeGroup;
                return (
                  <button
                    key={group.id}
                    onClick={() => setActiveGroup(group.id)}
                    className={`relative rounded-xl px-3.5 py-2 font-mono text-xs transition ${
                      isSelected
                        ? "text-zinc-950 font-semibold"
                        : "border border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/25"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="stack-tab-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-xl bg-amber-400"
                      />
                    )}
                    <span className="relative z-10">{group.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Animated Skill Chips */}
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3"
            >
              {current.items.map((skill, idx) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.03 }}
                  whileHover={{ y: -2, borderColor: "rgba(34,211,238,0.45)" }}
                  className="flex items-center gap-2 rounded-2xl border border-white/10 bg-black/35 px-3.5 py-3 font-mono text-xs text-zinc-200"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                  <span>{skill}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right: Hardware & Workbench */}
          <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-[#0e121a] to-[#0a0c10] p-6 sm:p-8 lg:col-span-5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-amber-400">
              <Wrench className="h-4 w-4" />
              <span>Workbench &amp; Languages</span>
            </div>
            <h3 className="mt-2 font-display text-2xl font-bold text-white">
              Daily build environment
            </h3>

            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <Monitor className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />
                <div>
                  <div className="text-sm font-semibold text-white">
                    Windows 11 RTX Workstation
                  </div>
                  <div className="font-mono text-xs text-zinc-400">
                    16 GB RAM • SSD • Local YOLO / OpenCV Acceleration
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <Smartphone className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                <div>
                  <div className="text-sm font-semibold text-white">
                    iQOO Neo 10 &amp; Peripherals
                  </div>
                  <div className="font-mono text-xs text-zinc-400">
                    Flutter mobile testing • Cosmic Byte Quantum controller
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                  Core Dev Tooling
                </div>
                <p className="mt-1.5 text-sm text-zinc-200">
                  VS Code (GitHub Copilot), Eclipse IDE, Firebase Studio, Google
                  Colab, ngrok, Git/GitHub.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                  Spoken Languages
                </div>
                <p className="mt-1.5 text-sm text-zinc-200">
                  English, Marathi, Hindi{" "}
                  <span className="font-mono text-xs text-emerald-400">
                    (Full Professional Proficiency)
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
