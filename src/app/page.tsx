"use client";

import { useEffect, useState } from "react";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { CursorSpotlight } from "@/components/CursorSpotlight";
import { TelemetryNavbar } from "@/components/TelemetryNavbar";
import { CommandPalette } from "@/components/CommandPalette";
import { HeroSection } from "@/components/HeroSection";
import { TechMarquee } from "@/components/TechMarquee";
import { ProjectLabSection } from "@/components/ProjectLabSection";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { StackWorkbenchSection } from "@/components/StackWorkbenchSection";
import { ContactFooterSection } from "@/components/ContactFooterSection";

export default function HomePage() {
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCommandOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <SmoothScrollProvider>
      <div className="relative min-h-screen bg-[#07080a] bg-cyber-grid text-zinc-100">
        <CursorSpotlight />
        <TelemetryNavbar onOpenCommand={() => setCommandOpen(true)} />
        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
        />

        <main className="relative z-20">
          <HeroSection onOpenCommand={() => setCommandOpen(true)} />
          <TechMarquee />
          <ProjectLabSection />
          <ExperienceTimeline />
          <StackWorkbenchSection />
          <ContactFooterSection />
        </main>
      </div>
    </SmoothScrollProvider>
  );
}
