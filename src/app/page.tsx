"use client";

import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { CursorSpotlight } from "@/components/CursorSpotlight";
import { TelemetryNavbar } from "@/components/TelemetryNavbar";
import { HeroSection } from "@/components/HeroSection";
import { ProjectLabSection } from "@/components/ProjectLabSection";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { ContactFooterSection } from "@/components/ContactFooterSection";

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <div className="relative min-h-screen bg-[#09090b] text-zinc-100">
        <CursorSpotlight />
        <TelemetryNavbar />

        <main className="relative z-20">
          <HeroSection />
          <ProjectLabSection />
          <ExperienceTimeline />
          <ContactFooterSection />
        </main>
      </div>
    </SmoothScrollProvider>
  );
}
