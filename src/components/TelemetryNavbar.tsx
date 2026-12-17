"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Terminal, ArrowUpRight } from "lucide-react";

const NAV_ITEMS = [
  { id: "lab", label: "Lab" },
  { id: "experience", label: "Experience" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
];

export function TelemetryNavbar({
  onOpenCommand,
}: {
  onOpenCommand: () => void;
}) {
  const [active, setActive] = useState("lab");
  const [istTime, setIstTime] = useState("00:00:00 IST");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatted = now.toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      setIstTime(`${formatted} IST`);
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 240;
      for (const item of [...NAV_ITEMS].reverse()) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollY) {
          setActive(item.id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const jumpTo = (id: string) => {
    setActive(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-4 left-0 right-0 z-40 mx-auto max-w-6xl px-4"
    >
      <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#0b0e14]/80 px-3 py-2.5 backdrop-blur-xl shadow-[0_8px_40px_rgba(0,0,0,0.5)] sm:px-5">
        {/* Left identity + live indicator */}
        <a
          href="#"
          className="flex items-center gap-2.5 group"
          aria-label="Aditya Pawar Home"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </span>
          <span className="font-mono text-xs font-semibold tracking-wider text-zinc-100 sm:text-sm">
            ADITYA<span className="text-amber-400">.LAB</span>
          </span>
          <span className="hidden rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-zinc-400 md:inline-block">
            PUNE • {istTime}
          </span>
        </a>

        {/* Center section pills */}
        <nav className="hidden items-center gap-1 rounded-xl border border-white/5 bg-white/[0.02] p-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                onClick={() => jumpTo(item.id)}
                className={`relative rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isActive ? "text-zinc-950" : "text-zinc-400 hover:text-zinc-100"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-amber-400"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenCommand}
            className="flex items-center gap-2 whitespace-nowrap rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-zinc-300 transition hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-200"
          >
            <Terminal className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
            <span className="hidden sm:inline">Terminal</span>
            <kbd className="whitespace-nowrap rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-zinc-400">
              Ctrl K
            </kbd>
          </button>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              jumpTo("contact");
            }}
            className="hidden items-center gap-1 whitespace-nowrap rounded-xl bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-amber-400 sm:inline-flex"
          >
            Let&apos;s Build
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </motion.header>
  );
}
