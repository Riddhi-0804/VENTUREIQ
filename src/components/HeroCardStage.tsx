import { useCallback, useEffect, useRef, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { CardControlCenterModal } from './CardControlCenterModal';
import { VentureIQCard } from './VentureIQCard';

/**
 * Integrates the preserved 3D VENTUREIQ credit card as the dominant hero focal point
 * with subtle, architecturally connected financial data readouts orbiting it.
 *
 * Hover flips the 3D card to its back. Clicking the card (or using the quiet control
 * button on touch devices) triggers a smooth 3D expansion into the miniature
 * financial control centre linked to the Decision Lab below.
 */
export function HeroCardStage() {
  const [isTransforming, setIsTransforming] = useState(false);
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const triggerCardExpansion = useCallback(() => {
    if (isDashboardOpen || isTransforming) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setIsDashboardOpen(true);
      return;
    }
    setIsTransforming(true);
    timerRef.current = window.setTimeout(() => {
      setIsDashboardOpen(true);
      setIsTransforming(false);
    }, 240);
  }, [isDashboardOpen, isTransforming]);

  const handleExploreLab = useCallback(() => {
    setIsDashboardOpen(false);
    window.setTimeout(() => {
      document.getElementById('decision-lab')?.scrollIntoView({ behavior: 'smooth' });
    }, 120);
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center w-full py-4 sm:py-8 lg:min-h-[540px] lg:py-20">
      {/* Subtle architectural concentric orbital backdrop & delicate SVG connector lines */}
      <svg
        viewBox="0 0 680 540"
        fill="none"
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full overflow-visible"
      >
        <defs>
          <linearGradient id="viq-orbit-stroke" x1="120" y1="80" x2="560" y2="460" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2C4E7F" stopOpacity="0.18" />
            <stop offset="50%" stopColor="#111318" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#2C4E7F" stopOpacity="0.18" />
          </linearGradient>
        </defs>

        {/* Quiet concentric compass rings grounding the card plane */}
        <ellipse
          cx="340"
          cy="270"
          rx="270"
          ry="194"
          stroke="url(#viq-orbit-stroke)"
          strokeWidth="1"
        />
        <ellipse
          cx="340"
          cy="270"
          rx="314"
          ry="230"
          stroke="rgba(17,19,24,0.045)"
          strokeWidth="1"
          strokeDasharray="3 7"
        />

        {/* Connector 1: Runway node (top-left) → card upper-left rim */}
        <path
          d="M158 94C182 118 194 136 208 158"
          stroke="rgba(44,78,127,0.32)"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <circle cx="208" cy="158" r="3" fill="#2C4E7F" fillOpacity="0.68" />

        {/* Connector 2: Financial health node (upper-right) → card upper-right rim */}
        <path
          d="M524 102C504 128 490 144 474 166"
          stroke="rgba(44,78,127,0.28)"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <circle cx="474" cy="166" r="3" fill="#2C4E7F" fillOpacity="0.6" />

        {/* Connector 3: Monthly cash flow node (bottom-right) → card lower-right rim */}
        <path
          d="M466 432C456 396 444 374 426 356"
          stroke="rgba(17,19,24,0.2)"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <circle cx="426" cy="356" r="3" fill="#111318" fillOpacity="0.48" />
      </svg>

      {/* Subtle ambient glow strictly behind the card for silver-to-obsidian depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[min(86vw,540px)] aspect-[1.6/1] rounded-full"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(44, 78, 127, 0.085) 0%, rgba(17, 19, 24, 0.04) 48%, transparent 74%)',
          filter: 'blur(34px)',
        }}
      />

      {/* Desktop connected floating node: Runway projection (top-left) */}
      <div className="hidden lg:block absolute top-0 left-0 xl:left-2 z-20 viq-drift-a pointer-events-none">
        <div className="viq-data-node rounded-2xl px-4 py-3 w-[198px]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-medium text-[#5b6370]">Runway projection</span>
            <span
              className="text-[10.5px] font-medium text-[#2c4e7f] tabular-nums"
              style={{ fontFamily: 'var(--font-mono-card)' }}
            >
              Self-sustaining
            </span>
          </div>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span
              className="text-[20px] font-semibold tracking-tight text-[#111318] tabular-nums"
              style={{ fontFamily: 'var(--font-mono-card)' }}
            >
              M18
            </span>
            <span className="text-[12px] text-[#5b6370]">break-even</span>
          </div>
          {/* Minimal runway area sparkline */}
          <svg viewBox="0 0 176 24" fill="none" className="mt-2 w-full h-6" aria-hidden="true">
            <defs>
              <linearGradient id="viq-runway-fill" x1="0" y1="0" x2="0" y2="24" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#2C4E7F" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#2C4E7F" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M2 20C24 19 44 16 66 14C88 12 110 8 132 6.5C148 5.2 162 3.8 174 2.5V23H2V20Z"
              fill="url(#viq-runway-fill)"
            />
            <path
              d="M2 20C24 19 44 16 66 14C88 12 110 8 132 6.5C148 5.2 162 3.8 174 2.5"
              stroke="#2C4E7F"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <circle cx="174" cy="2.5" r="2.2" fill="#2C4E7F" />
          </svg>
        </div>
      </div>

      {/* Desktop connected floating node: Financial health (upper-right) */}
      <div className="hidden lg:block absolute top-4 right-0 xl:-right-2 z-20 viq-drift-b pointer-events-none">
        <div className="viq-data-node rounded-2xl px-4 py-3 w-[176px]">
          <span className="text-[11px] font-medium text-[#5b6370]">Available cash</span>
          <div className="mt-1 flex items-baseline justify-between gap-2">
            <span
              className="text-[17px] font-semibold tracking-tight text-[#111318] tabular-nums"
              style={{ fontFamily: 'var(--font-mono-card)' }}
            >
              $960k
            </span>
            <span
              className="text-[11px] font-medium text-[#2c4e7f] tabular-nums"
              style={{ fontFamily: 'var(--font-mono-card)' }}
            >
              84% GM
            </span>
          </div>
          <div className="mt-2 h-[3px] w-full rounded-full bg-[#111318]/[0.07] overflow-hidden">
            <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-[#1c2330] to-[#3a6196]" />
          </div>
          <p className="mt-1.5 text-[10.5px] text-[#6b7280]">Sample startup reserve</p>
        </div>
      </div>

      {/* Desktop connected floating node: Cash flow (bottom-right) */}
      <div className="hidden lg:block absolute bottom-1 right-2 xl:right-6 z-20 viq-drift-c pointer-events-none">
        <div className="viq-data-node rounded-2xl px-4 py-3 w-[206px]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-medium text-[#5b6370]">Monthly revenue</span>
            <span className="text-[10.5px] text-[#6b7280]">M1 est.</span>
          </div>
          <div className="mt-1 flex items-baseline justify-between gap-2">
            <span
              className="text-[18px] font-semibold tracking-tight text-[#111318] tabular-nums"
              style={{ fontFamily: 'var(--font-mono-card)' }}
            >
              $77,707
            </span>
            {/* Minimal muted-blue bar cadence */}
            <svg viewBox="0 0 42 18" fill="none" className="w-10 h-4 shrink-0" aria-hidden="true">
              <rect x="0" y="10" width="4" height="8" rx="1.5" fill="#cbd5e1" />
              <rect x="7" y="7" width="4" height="11" rx="1.5" fill="#b4c2d4" />
              <rect x="14" y="11" width="4" height="7" rx="1.5" fill="#cbd5e1" />
              <rect x="21" y="5" width="4" height="13" rx="1.5" fill="#7c98be" />
              <rect x="28" y="3" width="4" height="15" rx="1.5" fill="#4f73a6" />
              <rect x="35" y="1" width="4" height="17" rx="1.5" fill="#2c4e7f" />
            </svg>
          </div>
          <p className="mt-1 text-[10.5px] text-[#6b7280] tabular-nums">
            Net burn $60.7k · Northstar Labs
          </p>
        </div>
      </div>

      {/* Preserved 3D VENTUREIQ Credit Card — Dominant Visual Anchor */}
      <div className="relative z-10 flex flex-col items-center">
        <VentureIQCard
          onCardClick={triggerCardExpansion}
          isTransforming={isTransforming}
          className="lg:[&>div:first-child]:w-[min(39vw,456px)] lg:[&>div:last-child]:w-[min(36vw,426px)]"
        />

        <div className="mt-1 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-1.5 lg:self-start lg:ml-1">
          <span className="text-[12px] tracking-[0.015em] text-[#68707c] select-none">
            Hover to flip · Click to expand
          </span>
          <button
            type="button"
            onClick={triggerCardExpansion}
            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#2c4e7f] hover:text-[#14171d] transition-colors cursor-pointer py-1"
          >
            <Maximize2 className="w-3 h-3" />
            <span>Open control centre</span>
          </button>
        </div>
      </div>

      {/* Mobile & Tablet connected readout strip (clean, zero overlap with the 3D card) */}
      <div className="lg:hidden mt-7 grid w-full max-w-[560px] grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="viq-data-node rounded-2xl px-4 py-3.5">
          <p className="text-[11.5px] font-medium text-[#5b6370]">Available cash</p>
          <p
            className="mt-1 text-[19px] font-semibold tracking-tight text-[#111318] tabular-nums"
            style={{ fontFamily: 'var(--font-mono-card)' }}
          >
            $960k
          </p>
          <p className="mt-0.5 text-[11px] text-[#2c4e7f] tabular-nums">Sample operating reserve</p>
        </div>

        <div className="viq-data-node rounded-2xl px-4 py-3.5">
          <p className="text-[11.5px] font-medium text-[#5b6370]">Monthly revenue</p>
          <p
            className="mt-1 text-[19px] font-semibold tracking-tight text-[#111318] tabular-nums"
            style={{ fontFamily: 'var(--font-mono-card)' }}
          >
            $77,707
          </p>
          <p className="mt-0.5 text-[11px] text-[#6b7280] tabular-nums">Net burn $60.7k · M1</p>
        </div>

        <div className="viq-data-node rounded-2xl px-4 py-3.5">
          <p className="text-[11.5px] font-medium text-[#5b6370]">Break-even</p>
          <p className="mt-1 text-[19px] font-semibold tracking-tight text-[#111318]">
            Month 18
          </p>
          <p className="mt-0.5 text-[11px] text-[#2c4e7f]">Self-sustaining baseline</p>
        </div>
      </div>

      {/* Expanded Miniature Financial Dashboard Overlay */}
      <CardControlCenterModal
        open={isDashboardOpen}
        onClose={() => setIsDashboardOpen(false)}
        onExploreLab={handleExploreLab}
      />
    </div>
  );
}
