"use client";

import { MARQUEE_TOKENS } from "@/data/portfolioData";

export function TechMarquee() {
  const track = [...MARQUEE_TOKENS, ...MARQUEE_TOKENS];

  return (
    <div className="marquee-track relative overflow-hidden border-y border-white/10 bg-[#0a0d13]/80 py-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#07080a] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#07080a] to-transparent" />

      <div className="flex w-max animate-marquee-left items-center gap-6">
        {track.map((token, idx) => (
          <div key={idx} className="flex items-center gap-6">
            <span className="font-mono text-xs font-semibold tracking-[0.22em] text-zinc-300 transition hover:text-amber-300">
              {token}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/70" />
          </div>
        ))}
      </div>
    </div>
  );
}
