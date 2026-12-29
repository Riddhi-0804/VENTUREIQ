import { useEffect } from 'react';
import { ArrowDownRight, ArrowUpRight, ArrowRight, X } from 'lucide-react';
import {
  BASELINE_ASSUMPTIONS,
  SAMPLE_STARTUP,
  formatBreakEven,
  formatCurrency,
  formatRunway,
  simulateFinancials,
} from '../lib/financialEngine';
import { BrandMark } from './BrandMark';

interface CardControlCenterModalProps {
  open: boolean;
  onClose: () => void;
  onExploreLab: () => void;
}

const baseline = simulateFinancials(BASELINE_ASSUMPTIONS);

/**
 * Miniature dark-obsidian financial control centre revealed when the user clicks
 * the 3D VENTUREIQ credit card. Uses the exact baseline data shared with the
 * Founder Decision Lab below so both experiences stay unified.
 */
export function CardControlCenterModal({
  open,
  onClose,
  onExploreLab,
}: CardControlCenterModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  // Build compact 12-month cash trajectory path for the card preview sparkline
  const previewPoints = baseline.points.slice(0, 13);
  const maxCash = Math.max(...previewPoints.map((p) => p.cash));
  const minCash = Math.min(...previewPoints.map((p) => p.cash)) * 0.92;
  const range = Math.max(1, maxCash - minCash);

  const svgW = 560;
  const svgH = 128;
  const padX = 14;
  const padY = 14;

  const coords = previewPoints.map((p, i) => {
    const x = padX + (i / (previewPoints.length - 1)) * (svgW - padX * 2);
    const y = padY + (1 - (p.cash - minCash) / range) * (svgH - padY * 2);
    return { x, y, point: p };
  });

  const linePath = coords
    .map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(' ');
  const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${svgH - padY} L ${coords[0].x.toFixed(1)} ${svgH - padY} Z`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="control-center-title"
      className="viq-backdrop-fade fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0b0d12]/60 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="viq-dashboard-expand relative w-full max-w-[740px] rounded-[28px] overflow-hidden text-white border border-white/[0.14] shadow-[0_40px_100px_-24px_rgba(0,0,0,0.85)] viq-obsidian-surface">
        {/* Subtle brushed texture echoing the physical card */}
        <div className="viq-brushed-grain absolute inset-0 pointer-events-none opacity-80" />
        {/* Delicate gold rim sheen along top edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1px]"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(230,197,117,0.55) 35%, rgba(255,248,224,0.8) 50%, rgba(114,154,210,0.5) 70%, transparent 100%)',
          }}
        />

        <div className="relative z-10 p-6 sm:p-8 lg:p-9">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 pb-6 border-b border-white/[0.1]">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.06] border border-white/[0.12] shrink-0">
                <BrandMark className="w-6 h-6" tone="light" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                  <h2
                    id="control-center-title"
                    className="text-[18px] sm:text-[20px] font-semibold tracking-tight text-white"
                  >
                    Founder Control Centre
                  </h2>
                  <span className="text-[11.5px] text-[#E6C575]/90 font-medium">
                    Sample data
                  </span>
                </div>
                <p className="mt-0.5 text-[13px] text-[#9DA7B8]">
                  {SAMPLE_STARTUP.name} · {SAMPLE_STARTUP.stage} · Expanded from card
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Collapse control centre back to 3D card"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-[#A8B1C2] hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Four Primary Financial Metrics */}
          <div className="mt-7 grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-2xl bg-white/[0.04] border border-white/[0.08] p-4">
              <p className="text-[12px] text-[#9BA5B6]">Available cash</p>
              <p
                className="mt-2 text-[20px] sm:text-[22px] font-semibold text-white tabular-nums"
                style={{ fontFamily: 'var(--font-mono-card)' }}
              >
                {formatCurrency(baseline.startingCash, true)}
              </p>
              <p className="mt-1.5 text-[11px] text-[#8E98A9]">Operating reserve</p>
            </div>

            <div className="rounded-2xl bg-white/[0.04] border border-white/[0.08] p-4">
              <p className="text-[12px] text-[#9BA5B6]">Monthly burn</p>
              <p
                className="mt-2 text-[20px] sm:text-[22px] font-semibold text-white tabular-nums"
                style={{ fontFamily: 'var(--font-mono-card)' }}
              >
                {formatCurrency(baseline.month1Burn, true)}
              </p>
              <p className="mt-1.5 inline-flex items-center gap-1 text-[11px] text-[#E6C575]">
                <ArrowDownRight className="w-3 h-3" />
                Net outflow · M1
              </p>
            </div>

            <div className="rounded-2xl bg-white/[0.04] border border-white/[0.08] p-4">
              <p className="text-[12px] text-[#9BA5B6]">Monthly revenue</p>
              <p
                className="mt-2 text-[20px] sm:text-[22px] font-semibold text-white tabular-nums"
                style={{ fontFamily: 'var(--font-mono-card)' }}
              >
                {formatCurrency(baseline.month1Revenue, true)}
              </p>
              <p className="mt-1.5 inline-flex items-center gap-1 text-[11px] text-[#9FC0EE]">
                <ArrowUpRight className="w-3 h-3" />
                84% gross margin
              </p>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-[#1C2A3F]/80 to-[#141A24]/90 border border-[#6E94CA]/30 p-4">
              <p className="text-[12px] text-[#B4CAE8]">Runway outlook</p>
              <p
                className="mt-2 text-[18px] sm:text-[20px] font-semibold text-white tabular-nums leading-tight"
                style={{ fontFamily: 'var(--font-mono-card)' }}
              >
                {formatRunway(baseline)}
              </p>
              <p className="mt-1.5 text-[11px] text-[#B4CAE8]/90">
                Break-even {formatBreakEven(baseline)}
              </p>
            </div>
          </div>

          {/* 12-Month Reserve Trajectory Preview */}
          <div className="mt-6 rounded-2xl bg-[#0B0D12]/70 border border-white/[0.07] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="text-[12.5px] font-medium text-[#D2D8E2]">
                12-month cash reserve trajectory
              </span>
              <span
                className="text-[12px] text-[#9BA5B6] tabular-nums"
                style={{ fontFamily: 'var(--font-mono-card)' }}
              >
                M12 est. {formatCurrency(baseline.points[12].cash, true)}
              </span>
            </div>
            <svg
              viewBox={`0 0 ${svgW} ${svgH}`}
              className="w-full h-[112px] sm:h-[126px] block"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="viq-cc-area" x1="0" y1="0" x2="0" y2={svgH} gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#6D94CA" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#6D94CA" stopOpacity="0.01" />
                </linearGradient>
                <linearGradient id="viq-cc-stroke" x1="0" y1="0" x2={svgW} y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#E6C575" />
                  <stop offset="55%" stopColor="#F4DE9E" />
                  <stop offset="100%" stopColor="#7FA5D8" />
                </linearGradient>
              </defs>
              <line x1={padX} y1={svgH * 0.35} x2={svgW - padX} y2={svgH * 0.35} stroke="rgba(255,255,255,0.06)" />
              <line x1={padX} y1={svgH * 0.72} x2={svgW - padX} y2={svgH * 0.72} stroke="rgba(255,255,255,0.06)" />
              <path d={areaPath} fill="url(#viq-cc-area)" />
              <path
                d={linePath}
                fill="none"
                stroke="url(#viq-cc-stroke)"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {coords
                .filter((_, idx) => idx === 0 || idx === 6 || idx === 12)
                .map((c) => (
                  <circle
                    key={c.point.month}
                    cx={c.x}
                    cy={c.y}
                    r="4"
                    fill="#111318"
                    stroke="#F2D892"
                    strokeWidth="2"
                  />
                ))}
            </svg>
          </div>

          {/* Connected Footer Action → Decision Lab */}
          <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-[12.5px] text-[#8E97A7]">
              Every card view connects directly to the interactive scenario engine below.
            </p>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-[13.5px] font-medium text-[#CFD5DF] hover:text-white bg-white/[0.06] hover:bg-white/[0.11] border border-white/[0.1] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                Fold to card
              </button>
              <button
                type="button"
                onClick={onExploreLab}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-[13.5px] font-medium text-[#111318] bg-white hover:bg-[#edf2f8] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                Open Decision Lab
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
