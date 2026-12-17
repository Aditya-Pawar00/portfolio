"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Terminal,
  X,
  Copy,
  Check,
  ExternalLink,
  ArrowRight,
  Cpu,
} from "lucide-react";
import { PROFILE, PROJECTS, CERTIFICATIONS } from "@/data/portfolioData";

interface TerminalLine {
  cmd: string;
  output: string[];
}

const COMMAND_RESPONSES: Record<string, string[]> = {
  help: [
    "Available commands:",
    "  whoami       — profile, college & current focus",
    "  projects     — flagship builds & live interactive demos",
    "  metrics      — verified engineering impact numbers",
    "  hackathons   — SIH 2026, Gemini Ambassador & GDG DevFest",
    "  certs        — NPTEL/SWAYAM & CodeSignal credentials",
    "  rig          — hardware workbench & dev environment",
    "  clear        — reset terminal output",
  ],
  whoami: [
    `${PROFILE.name} (${PROFILE.handle} / ${PROFILE.freelanceHandle})`,
    `${PROFILE.education.degree}`,
    `${PROFILE.education.college} (${PROFILE.education.period})`,
    "Focus: Computer Vision (YOLOv8, MediaPipe, FaceNet), FastAPI Systems, RAG, Full-Stack PWAs & IoT.",
  ],
  projects: PROJECTS.map((p, i) => `${i + 1}. ${p.title} [${p.category}]`),
  metrics: [
    "• Unified Trading Backend: 490 MB -> 165 MB RAM (-66%), -38% latency, 25 RPS limiter",
    "• KisanSetu: 76 live Maharashtra APMC mandis + 1.05% automated market-fee billing",
    "• YOLOv8 Gesture Engine: 85%+ live inference confidence + 21-point MediaPipe tracking",
  ],
  hackathons: [
    "• Smart India Hackathon (SIH) 2026 — Proposals: ORCA & AI-Powered Mobile Urban Intelligence",
    "• Gemini Student Ambassador Program 2026 — Shortlisted",
    "• Google Developer Group (GDG) — DevFest 2026 active participant",
  ],
  certs: CERTIFICATIONS.map((c) => `• ${c.name} — ${c.issuer}`),
  rig: [
    "• Primary: Windows 11 RTX Gaming Laptop (16 GB RAM, SSD)",
    "• Mobile & Peripherals: iQOO Neo 10 • Cosmic Byte Quantum wireless controller",
    "• Tools: VS Code (Copilot), Eclipse IDE, Git/GitHub, Firebase Studio, ngrok",
  ],
};

export function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [input, setInput] = useState("");
  const [copied, setCopied] = useState<string | null>(null);
  const [history, setHistory] = useState<TerminalLine[]>([
    {
      cmd: "boot --lab",
      output: [
        "Connected to ADITYA.LAB v2026.12 (Pune, IN).",
        "Type 'help' below or pick a quick action.",
      ],
    },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  const handleCopy = (label: string, val: string) => {
    navigator.clipboard?.writeText(val);
    setCopied(label);
    setTimeout(() => setCopied(null), 1600);
  };

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") {
      setHistory([]);
      setInput("");
      return;
    }
    const output = COMMAND_RESPONSES[cmd] ?? [
      `Unknown command '${cmd}'. Try 'help', 'whoami', 'metrics', 'projects', or 'rig'.`,
    ];
    setHistory((prev) => [...prev.slice(-5), { cmd, output }]);
    setInput("");
  };

  const jumpTo = (id: string) => {
    onClose();
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-20 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-[#0c0f15] shadow-[0_24px_90px_rgba(0,0,0,0.85)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-2 font-mono text-xs text-cyan-300">
                <Terminal className="h-4 w-4" />
                <span>aditya@cyber-lab:~$</span>
              </div>
              <button
                onClick={onClose}
                className="rounded-lg p-1 text-zinc-400 transition hover:bg-white/10 hover:text-white"
                aria-label="Close command palette"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Command input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runCommand(input);
              }}
              className="flex items-center gap-2 border-b border-white/10 bg-black/30 px-4 py-3"
            >
              <span className="font-mono text-sm text-amber-400">&gt;</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a command (help, whoami, metrics, projects, hackathons, rig)..."
                className="w-full bg-transparent font-mono text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-md bg-amber-400/15 px-2.5 py-1 font-mono text-xs text-amber-300 hover:bg-amber-400/25"
              >
                Run
              </button>
            </form>

            {/* Terminal output log */}
            <div className="max-h-56 overflow-y-auto px-4 py-3 font-mono text-xs leading-relaxed">
              {history.length === 0 ? (
                <p className="text-zinc-500">Terminal cleared. Type &apos;help&apos;.</p>
              ) : (
                history.map((entry, idx) => (
                  <div key={idx} className="mb-3 last:mb-0">
                    <div className="text-amber-400">$ {entry.cmd}</div>
                    {entry.output.map((line, i) => (
                      <div key={i} className="text-zinc-300 pl-2">
                        {line}
                      </div>
                    ))}
                  </div>
                ))
              )}
            </div>

            {/* Quick actions */}
            <div className="border-t border-white/10 bg-white/[0.02] p-3">
              <div className="mb-2 flex items-center justify-between px-1">
                <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  Quick Navigation & Actions
                </span>
                <span className="font-mono text-[10px] text-zinc-500">ESC to close</span>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                <button
                  onClick={() => jumpTo("lab")}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-zinc-200 transition hover:border-amber-400/40 hover:bg-amber-400/10"
                >
                  <span className="flex items-center gap-1.5">
                    <Cpu className="h-3.5 w-3.5 text-amber-400" />
                    Interactive Lab
                  </span>
                  <ArrowRight className="h-3 w-3 text-zinc-500" />
                </button>
                <button
                  onClick={() => jumpTo("experience")}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-zinc-200 transition hover:border-cyan-400/40 hover:bg-cyan-400/10"
                >
                  <span>Timeline</span>
                  <ArrowRight className="h-3 w-3 text-zinc-500" />
                </button>
                <button
                  onClick={() => handleCopy("email", PROFILE.email)}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-zinc-200 transition hover:border-emerald-400/40 hover:bg-emerald-400/10"
                >
                  <span>{copied === "email" ? "Copied Email!" : "Copy Email"}</span>
                  {copied === "email" ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-zinc-400" />
                  )}
                </button>
                <button
                  onClick={() => handleCopy("phone", PROFILE.phone)}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-zinc-200 transition hover:border-emerald-400/40 hover:bg-emerald-400/10"
                >
                  <span>{copied === "phone" ? "Copied Phone!" : "Copy Phone"}</span>
                  {copied === "phone" ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-zinc-400" />
                  )}
                </button>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-zinc-200 transition hover:border-white/25"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-3 w-3 text-zinc-400" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-zinc-200 transition hover:border-white/25"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3 w-3 text-zinc-400" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
