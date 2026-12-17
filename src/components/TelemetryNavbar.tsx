"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const NAV_ITEMS = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export function TelemetryNavbar() {
  const [active, setActive] = useState("work");

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 260;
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
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-5 left-0 right-0 z-40 mx-auto max-w-5xl px-4 sm:px-6"
    >
      <div className="flex items-center justify-between rounded-full border border-white/10 bg-[#09090b]/80 px-4 py-2 backdrop-blur-xl sm:px-6">
        <a
          href="#"
          className="font-display text-sm font-semibold tracking-tight text-zinc-100 transition hover:text-amber-400"
        >
          Aditya Pawar<span className="text-amber-400">.</span>
        </a>

        <nav className="flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                onClick={() => jumpTo(item.id)}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60 transition-colors ${
                  isActive ? "text-zinc-950" : "text-zinc-400 hover:text-zinc-100"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-zinc-100"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </motion.header>
  );
}
