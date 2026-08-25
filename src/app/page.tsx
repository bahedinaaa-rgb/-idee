"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useExperience } from "@/store/experience";
import { detectQualityTier, prefersReducedMotion } from "@/lib/devicePerformance";
import { isWebGLAvailable } from "@/lib/webgl";
import { IntroScreen } from "@/components/IntroScreen";
import { HUD } from "@/components/HUD";
import { RoomOverlay } from "@/components/RoomOverlay";
import { SimpleExperience } from "@/components/SimpleExperience";
import { CanvasErrorBoundary } from "@/components/CanvasErrorBoundary";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { QuoteFormSection } from "@/components/sections/QuoteFormSection";
import { Footer } from "@/components/Footer";
import type { ServiceCategory } from "@/data/services";

const SceneCanvas = dynamic(() => import("@/three/SceneCanvas"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center bg-[#08080a] text-xs uppercase tracking-[0.3em] text-[var(--ink-muted)]">
      Loading experience…
    </div>
  ),
});

export default function Home() {
  const { entered, enter, simpleMode, setSimpleMode, setQuality, setReducedMotion } = useExperience();
  const [webglOk, setWebglOk] = useState(true);
  const [quotePrefill, setQuotePrefill] = useState<string | undefined>(undefined);
  const [portfolioFilter, setPortfolioFilter] = useState<ServiceCategory | "all" | undefined>(undefined);

  const portfolioRef = useRef<HTMLElement>(null);
  const quoteRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setQuality(detectQualityTier());
    const reduced = prefersReducedMotion();
    setReducedMotion(reduced);
    if (reduced) setSimpleMode(true);

    const ok = isWebGLAvailable();
    // One-time browser capability probe at mount; there is no dependency
    // array update path that could re-run this, so the direct setState is
    // intentional here rather than a synchronization anti-pattern.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setWebglOk(ok);
    if (!ok) setSimpleMode(true);

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    media.addEventListener("change", handler);
    return () => media.removeEventListener("change", handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function goToQuote(serviceSlug: string) {
    setQuotePrefill(serviceSlug);
    quoteRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  function goToProjects(category: string) {
    setPortfolioFilter(category as ServiceCategory);
    portfolioRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <main id="main-content">
      <section className="relative h-[100svh] w-full overflow-hidden bg-black">
        <HUD canToggleSimple={webglOk} />

        {simpleMode ? (
          <SimpleExperience onRequestQuote={goToQuote} onViewProjects={goToProjects} />
        ) : (
          <CanvasErrorBoundary
            fallback={<SimpleExperience onRequestQuote={goToQuote} onViewProjects={goToProjects} />}
          >
            <SceneCanvas />
            <IntroScreen onEnter={enter} />
            <RoomOverlay onRequestQuote={goToQuote} onViewProjects={goToProjects} />
            {entered && (
              <div className="pointer-events-none absolute bottom-2 left-1/2 z-20 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] text-white/40 sm:hidden">
                Swipe the dots to explore
              </div>
            )}
          </CanvasErrorBoundary>
        )}
      </section>

      <PortfolioSection ref={portfolioRef} activeCategory={portfolioFilter} />
      <AboutSection />
      <ContactSection />
      <QuoteFormSection ref={quoteRef} prefillServiceSlug={quotePrefill} />
      <Footer />
    </main>
  );
}
