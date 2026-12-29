import { ArrowRight } from 'lucide-react';
import type { AccessMode } from './Navbar';

interface FinalCtaSectionProps {
  onOpenAccess: (mode: AccessMode) => void;
}

export function FinalCtaSection({ onOpenAccess }: FinalCtaSectionProps) {
  return (
    <section
      id="about"
      className="scroll-mt-16 border-t border-[#111318]/[0.07] bg-[#f3f5f7]"
    >
      <div className="mx-auto max-w-[1220px] px-6 lg:px-10 py-20 lg:py-28">
        <div className="relative overflow-hidden rounded-[32px] bg-[#101216] text-white px-7 py-16 sm:px-14 sm:py-20 lg:py-24 text-center shadow-[0_32px_90px_-36px_rgba(15,23,42,0.55)] border border-white/[0.08]">
          {/* Subtle architectural concentric rings echoing the hero 3D card stage */}
          <svg
            viewBox="0 0 900 420"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full opacity-60"
          >
            <ellipse cx="450" cy="210" rx="340" ry="185" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            <ellipse cx="450" cy="210" rx="450" ry="255" stroke="rgba(126,162,216,0.09)" strokeWidth="1" strokeDasharray="3 8" />
          </svg>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-64 w-[65%] rounded-full"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(44,78,127,0.34) 0%, rgba(16,18,22,0) 70%)',
            }}
          />

          <div className="relative z-10 mx-auto max-w-[640px]">
            <p className="text-[12.5px] font-medium tracking-[0.08em] text-[#E6C575]">
              Built for startup founders
            </p>
            <h2
              className="mt-4 text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-white"
              style={{ textWrap: 'balance' }}
            >
              Bring CFO-level clarity to your next chapter.
            </h2>
            <p className="mt-5 text-[16px] leading-[1.65] text-[#B0B8C7] max-w-[48ch] mx-auto">
              VENTUREIQ is being crafted to turn startup financial complexity into calm, confident decisions. Explore the vision and reserve early access.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenAccess('get-started')}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-7 py-3.5 text-[14.5px] font-medium text-[#111318] bg-white hover:bg-[#edf2f8] rounded-xl transition-colors cursor-pointer whitespace-nowrap shadow-[0_10px_28px_-12px_rgba(255,255,255,0.4)]"
              >
                Explore VENTUREIQ
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenAccess('signin')}
                className="inline-flex w-full sm:w-auto items-center justify-center px-7 py-3.5 text-[14.5px] font-medium text-[#e4e8ef] bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                Sign in
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
