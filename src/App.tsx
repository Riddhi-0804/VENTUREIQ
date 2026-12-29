import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { AccessModal } from './components/AccessModal';
import { ApproachSection } from './components/ApproachSection';
import { BrandMark } from './components/BrandMark';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { DecisionLabSection } from './components/DecisionLabSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { HeroCardStage } from './components/HeroCardStage';
import { HowItWorksSection } from './components/HowItWorksSection';
import { Navbar } from './components/Navbar';
import type { AccessMode } from './components/Navbar';
import { ProblemSection } from './components/ProblemSection';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<AccessMode>('get-started');

  const openAccess = (mode: AccessMode) => {
    setModalMode(mode);
    setModalOpen(true);
  };

  return (
    <div id="top" className="min-h-svh w-full bg-[#f3f5f7] text-[#111318]">
      <Navbar onOpenAccess={openAccess} />

      <main>
        {/* ==================== HERO SECTION ==================== */}
        <section className="viq-hero-canvas relative flex flex-col justify-between min-h-[calc(100svh-68px)] overflow-hidden">
          <div className="mx-auto w-full max-w-[1220px] flex-1 flex items-center px-6 lg:px-10 pt-10 pb-8 lg:pt-12 lg:pb-6">
            <div className="grid w-full grid-cols-1 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] gap-12 lg:gap-10 xl:gap-14 items-center">
              {/* Left Column: Brand Proposition & CTAs */}
              <div className="max-w-[540px] mx-auto lg:mx-0 text-center lg:text-left">
                <p className="text-[12.5px] font-medium tracking-[0.06em] text-[#2c4e7f] mb-5">
                  AI Virtual CFO for startups
                </p>

                <h1
                  className="text-[clamp(2.35rem,4.4vw,3.85rem)] font-semibold leading-[1.06] tracking-[-0.032em] text-[#111318]"
                  style={{ textWrap: 'balance' }}
                >
                  Financial clarity before every critical decision.
                </h1>

                <p className="mt-6 text-[16px] sm:text-[17px] leading-[1.65] text-[#4f5764] max-w-[46ch] mx-auto lg:mx-0">
                  VENTUREIQ predicts your runway, diagnoses financial problems early, and turns complex operating numbers into sharp decisions for founders.
                </p>

                <div className="mt-9 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                  <a
                    href="#product"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-6 py-3 text-[14.5px] font-medium text-white bg-[#14171d] hover:bg-[#2c4e7f] rounded-xl transition-colors duration-150 whitespace-nowrap shadow-[0_6px_18px_-8px_rgba(17,19,24,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2c4e7f]/50 focus-visible:ring-offset-2"
                  >
                    Explore VENTUREIQ
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <a
                    href="#how-it-works"
                    className="inline-flex w-full sm:w-auto items-center justify-center px-6 py-3 text-[14.5px] font-medium text-[#1e2430] bg-white/80 hover:bg-white border border-[#111318]/12 hover:border-[#111318]/22 rounded-xl transition-colors duration-150 whitespace-nowrap shadow-[0_1px_2px_rgba(15,23,42,0.04)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2c4e7f]/40"
                  >
                    See how it works
                  </a>
                </div>

                <p className="mt-8 text-[12.5px] text-[#68707c] tracking-[0.01em]">
                  Runway intelligence <span aria-hidden="true" className="mx-1.5 text-[#111318]/25">·</span> Cash diagnostics <span aria-hidden="true" className="mx-1.5 text-[#111318]/25">·</span> Scenario modeling
                </p>
              </div>

              {/* Right / Central Visual: Preserved 3D Card + Connected Data Nodes */}
              <div className="w-full flex items-center justify-center">
                <HeroCardStage />
              </div>
            </div>
          </div>

          {/* Subtle scroll indicator */}
          <div className="relative z-10 flex justify-center pb-6 pt-2">
            <a
              href="#problem"
              aria-label="Scroll to explore the VENTUREIQ story"
              className="group inline-flex flex-col items-center gap-2 text-[12px] font-medium tracking-[0.04em] text-[#5b6370] hover:text-[#111318] transition-colors"
            >
              <span>Scroll to explore</span>
              <span className="relative flex flex-col items-center h-8 w-4">
                <span className="viq-scroll-line block w-[1px] h-5 bg-[#2c4e7f]" />
                <ChevronDown className="w-3.5 h-3.5 -mt-1 text-[#2c4e7f]/80 group-hover:translate-y-0.5 transition-transform" />
              </span>
            </a>
          </div>
        </section>

        {/* 1. The Problem */}
        <ProblemSection />

        {/* 2. The VENTUREIQ Approach */}
        <ApproachSection />

        {/* 3. Core Capabilities (Six Modules) */}
        <CapabilitiesSection />

        {/* 4. How It Works (Connected 3-Step Journey) */}
        <HowItWorksSection />

        {/* 5. Interactive Founder Decision Lab */}
        <DecisionLabSection />

        {/* 6. Final CTA */}
        <FinalCtaSection onOpenAccess={openAccess} />
      </main>

      {/* ==================== QUIET FOOTER ==================== */}
      <footer className="border-t border-[#111318]/[0.07] bg-white">
        <div className="mx-auto max-w-[1220px] px-6 lg:px-10 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <BrandMark className="w-5 h-5" tone="dark" />
            <span className="text-[13.5px] font-semibold tracking-[0.14em] text-[#111318]">
              VENTURE<span className="text-[#2c4e7f]">IQ</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] text-[#5b6370]">
            <a href="#problem" className="hover:text-[#111318] transition-colors">Problem</a>
            <a href="#product" className="hover:text-[#111318] transition-colors">Product</a>
            <a href="#features" className="hover:text-[#111318] transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-[#111318] transition-colors">How it works</a>
            <a href="#decision-lab" className="hover:text-[#111318] transition-colors">Decision lab</a>
            <a href="#about" className="hover:text-[#111318] transition-colors">About</a>
          </div>

          <p className="text-[12.5px] text-[#6b7280] text-center sm:text-right">
            © 2026 VENTUREIQ · Illustrative preview
          </p>
        </div>
      </footer>

      <AccessModal
        open={modalOpen}
        mode={modalMode}
        onModeChange={setModalMode}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
