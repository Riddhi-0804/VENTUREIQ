import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

type StageKey = 'predict' | 'diagnose' | 'decide';

interface Stage {
  key: StageKey;
  index: string;
  title: string;
  caption: string;
  headline: string;
  description: string;
  summaryLeftLabel: string;
  summaryLeftValue: string;
  summaryRightLabel: string;
  summaryRightValue: string;
}

const STAGES: Stage[] = [
  {
    key: 'predict',
    index: '01',
    title: 'Predict',
    caption: 'Forward cash horizon',
    headline: 'See around corners before cash tightens.',
    description:
      'Continuous rolling forecasts project your operating balance across upside, base, and conservative trajectories—updating whenever hiring, billing, or spend shifts.',
    summaryLeftLabel: 'Base runway horizon',
    summaryLeftValue: '18.4 months',
    summaryRightLabel: 'Forecast window',
    summaryRightValue: 'Rolling 24 mo',
  },
  {
    key: 'diagnose',
    index: '02',
    title: 'Diagnose',
    caption: 'Root-cause intelligence',
    headline: 'Pinpoint exactly what changed beneath the totals.',
    description:
      'Instead of combing through line items, get structured variance explanations highlighting creeping vendor tiers, margin drift, and payment timing pressure.',
    summaryLeftLabel: 'Key variance flagged',
    summaryLeftValue: 'Cloud +18% MoM',
    summaryRightLabel: 'Collection velocity',
    summaryRightValue: '+11 days lag',
  },
  {
    key: 'decide',
    index: '03',
    title: 'Decide',
    caption: 'Strategic trade-offs',
    headline: 'Commit to growth choices with defensible math.',
    description:
      'Compare hiring plans, pricing revisions, and fundraising milestones side by side so leadership and boards act on one coherent financial picture.',
    summaryLeftLabel: 'Option A · Hire now',
    summaryLeftValue: '15.9 mo runway',
    summaryRightLabel: 'Option B · Stagger Q2',
    summaryRightValue: '18.1 mo runway',
  },
];

function StageVisual({ active }: { active: StageKey }) {
  if (active === 'predict') {
    return (
      <svg viewBox="0 0 540 210" fill="none" className="w-full h-auto" aria-hidden="true">
        <defs>
          <linearGradient id="viq-fan-area" x1="0" y1="20" x2="0" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6D94CA" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#6D94CA" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id="viq-line-gold" x1="40" y1="120" x2="500" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D7AA4E" />
            <stop offset="100%" stopColor="#F5E1A6" />
          </linearGradient>
        </defs>
        {/* Subtle grid */}
        <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
          <line x1="28" y1="40" x2="512" y2="40" />
          <line x1="28" y1="90" x2="512" y2="90" />
          <line x1="28" y1="140" x2="512" y2="140" />
          <line x1="28" y1="184" x2="512" y2="184" />
        </g>
        {/* Confidence band fan */}
        <path
          d="M28 134C130 120 230 96 340 62C410 42 465 30 512 24L512 138C455 136 392 128 320 122C210 116 120 126 28 134Z"
          fill="url(#viq-fan-area)"
        />
        {/* Upside line */}
        <path
          d="M28 134C130 120 230 96 340 62C410 42 465 30 512 24"
          stroke="rgba(142,178,228,0.6)"
          strokeWidth="1.4"
          strokeDasharray="4 5"
        />
        {/* Base line */}
        <path
          d="M28 134C130 124 228 108 328 88C406 72 464 62 512 58"
          stroke="url(#viq-line-gold)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Conservative line */}
        <path
          d="M28 134C130 126 230 118 320 122C392 128 455 136 512 138"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1.4"
        />
        {/* Marker pin */}
        <line x1="328" y1="24" x2="328" y2="184" stroke="rgba(255,255,255,0.12)" strokeDasharray="3 4" />
        <circle cx="328" cy="88" r="5" fill="#14171D" stroke="#F0D488" strokeWidth="2.2" />
        <text x="34" y="202" fill="#8C95A5" fontSize="11" fontFamily="IBM Plex Mono, monospace">NOW</text>
        <text x="176" y="202" fill="#8C95A5" fontSize="11" fontFamily="IBM Plex Mono, monospace">M6</text>
        <text x="316" y="202" fill="#E6C575" fontSize="11" fontFamily="IBM Plex Mono, monospace">M12</text>
        <text x="488" y="202" fill="#8C95A5" fontSize="11" fontFamily="IBM Plex Mono, monospace">M24</text>
      </svg>
    );
  }

  if (active === 'diagnose') {
    const bars = [
      { label: 'Cloud compute', delta: '+18%', width: '78%', color: '#E6C575' },
      { label: 'SaaS renewals', delta: '+9%', width: '48%', color: '#7FA5D8' },
      { label: 'AR cycle drift', delta: '+11d', width: '62%', color: '#587EB3' },
      { label: 'Payroll variance', delta: '+1.2%', width: '24%', color: 'rgba(255,255,255,0.34)' },
    ];
    return (
      <div className="space-y-4 py-2">
        {bars.map((item) => (
          <div key={item.label} className="space-y-1.5">
            <div className="flex items-center justify-between text-[13px]">
              <span className="text-[#D4DAE4]">{item.label}</span>
              <span
                className="font-medium text-white tabular-nums"
                style={{ fontFamily: 'var(--font-mono-card)' }}
              >
                {item.delta}
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-white/[0.08] overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: item.width, backgroundColor: item.color }}
              />
            </div>
          </div>
        ))}
        <p className="pt-2 text-[12px] text-[#8E97A7]">
          Ranked by relative impact on quarterly burn rate (illustrative)
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-1">
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 flex flex-col justify-between">
        <div>
          <p className="text-[11.5px] font-medium tracking-[0.04em] text-[#9AA3B2]">Path A</p>
          <h4 className="mt-1.5 text-[16px] font-semibold text-white">Immediate hiring wave</h4>
          <p className="mt-2 text-[13px] leading-relaxed text-[#A7B0BF]">
            Accelerates roadmap delivery by ~6 weeks while increasing committed monthly burn.
          </p>
        </div>
        <div className="mt-5 pt-4 border-t border-white/10 flex items-baseline justify-between">
          <span className="text-[12px] text-[#8E97A7]">Est. runway</span>
          <span
            className="text-[16px] font-semibold text-[#D6DCE6] tabular-nums"
            style={{ fontFamily: 'var(--font-mono-card)' }}
          >
            15.9 mo
          </span>
        </div>
      </div>

      <div className="rounded-2xl border border-[#D7AA4E]/35 bg-[#D7AA4E]/[0.06] p-5 flex flex-col justify-between">
        <div>
          <p className="text-[11.5px] font-medium tracking-[0.04em] text-[#E6C575]">Path B · Balanced</p>
          <h4 className="mt-1.5 text-[16px] font-semibold text-white">Staggered Q2 ramp</h4>
          <p className="mt-2 text-[13px] leading-relaxed text-[#D7DCE4]">
            Protects capital buffer through milestone close while still bringing core engineers aboard.
          </p>
        </div>
        <div className="mt-5 pt-4 border-t border-[#D7AA4E]/20 flex items-baseline justify-between">
          <span className="text-[12px] text-[#C8BC9E]">Est. runway</span>
          <span
            className="text-[16px] font-semibold text-[#F5DE9E] tabular-nums"
            style={{ fontFamily: 'var(--font-mono-card)' }}
          >
            18.1 mo
          </span>
        </div>
      </div>
    </div>
  );
}

export function ApproachSection() {
  const [activeKey, setActiveKey] = useState<StageKey>('predict');
  const activeStage = STAGES.find((s) => s.key === activeKey) ?? STAGES[0];
  const activeIdx = STAGES.findIndex((s) => s.key === activeKey);

  return (
    <section
      id="product"
      className="scroll-mt-16 relative overflow-hidden bg-[#101216] text-white border-t border-white/[0.06]"
    >
      {/* Quiet architectural radial sheen echoing the obsidian card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] w-[620px] h-[620px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(44,78,127,0.22) 0%, rgba(16,18,22,0) 68%)',
        }}
      />

      <div className="relative mx-auto max-w-[1220px] px-6 lg:px-10 py-24 lg:py-32">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-[620px]">
            <p className="text-[12.5px] font-medium tracking-[0.06em] text-[#8EAAD4]">
              The VENTUREIQ approach
            </p>
            <h2
              className="mt-3 text-[clamp(1.95rem,3.3vw,2.85rem)] font-semibold leading-[1.12] tracking-[-0.028em] text-white"
              style={{ textWrap: 'balance' }}
            >
              Predict, diagnose, and act with one continuous system.
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-[#9FA8B8] max-w-[38ch]">
            Select each stage below to explore how raw operating activity evolves into founder judgment.
          </p>
        </div>

        {/* Connected horizontal intelligence rail */}
        <div className="mt-14 relative">
          {/* Desktop hairline rail behind nodes */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-7 left-0 right-0 h-[1px] bg-white/[0.1]"
          />
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-7 left-0 h-[1px] bg-gradient-to-r from-[#5D87C4] to-[#E6C575] transition-all duration-500 ease-out"
            style={{ width: `${((activeIdx + 1) / STAGES.length) * 100}%` }}
          />

          <div
            role="tablist"
            aria-label="VENTUREIQ approach stages"
            className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 relative z-10"
          >
            {STAGES.map((stage, i) => {
              const isActive = stage.key === activeKey;
              return (
                <button
                  key={stage.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveKey(stage.key)}
                  className="group text-left flex flex-col gap-3 cursor-pointer focus-visible:outline-none"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-14 w-14 items-center justify-center rounded-full border text-[13px] font-medium transition-all duration-200 tabular-nums shrink-0 ${
                        isActive
                          ? 'bg-[#1D222B] border-[#E6C575]/75 text-[#F4DE9A] shadow-[0_0_0_4px_rgba(230,197,117,0.1)]'
                          : 'bg-[#13161C] border-white/15 text-[#9AA3B2] group-hover:border-white/35 group-hover:text-white'
                      }`}
                      style={{ fontFamily: 'var(--font-mono-card)' }}
                    >
                      {stage.index}
                    </span>
                    {i < STAGES.length - 1 && (
                      <ArrowRight className="hidden lg:block w-4 h-4 text-white/20 ml-auto mr-2" />
                    )}
                  </div>
                  <div className="pt-1">
                    <p
                      className={`text-[19px] font-semibold tracking-tight transition-colors ${
                        isActive ? 'text-white' : 'text-[#A0A8B7] group-hover:text-white'
                      }`}
                    >
                      {stage.title}
                    </p>
                    <p className="text-[13.5px] text-[#7F8897] mt-0.5">{stage.caption}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active stage architectural showcase panel */}
        <div
          key={activeStage.key}
          className="viq-fade-up mt-12 rounded-3xl border border-white/10 bg-gradient-to-br from-[#171B22] via-[#12151B] to-[#161B26] p-7 sm:p-10 lg:p-12 shadow-[0_28px_72px_-32px_rgba(0,0,0,0.65)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-10 lg:gap-12 items-center">
            <div>
              <p
                className="text-[12px] font-medium tracking-[0.08em] text-[#E6C575] tabular-nums"
                style={{ fontFamily: 'var(--font-mono-card)' }}
              >
                {activeStage.index} · {activeStage.title}
              </p>
              <h3 className="mt-3 text-[clamp(1.45rem,2.4vw,2rem)] font-semibold leading-[1.2] tracking-[-0.02em] text-white">
                {activeStage.headline}
              </h3>
              <p className="mt-3.5 text-[15px] leading-[1.68] text-[#B0B8C7]">
                {activeStage.description}
              </p>

              <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 gap-6">
                <div>
                  <p className="text-[11.5px] text-[#8A94A6]">{activeStage.summaryLeftLabel}</p>
                  <p
                    className="mt-1 text-[16px] sm:text-[17px] font-semibold text-white tabular-nums"
                    style={{ fontFamily: 'var(--font-mono-card)' }}
                  >
                    {activeStage.summaryLeftValue}
                  </p>
                </div>
                <div>
                  <p className="text-[11.5px] text-[#8A94A6]">{activeStage.summaryRightLabel}</p>
                  <p
                    className="mt-1 text-[16px] sm:text-[17px] font-semibold text-[#9FC0EE] tabular-nums"
                    style={{ fontFamily: 'var(--font-mono-card)' }}
                  >
                    {activeStage.summaryRightValue}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#0D0F14]/75 p-5 sm:p-6">
              <StageVisual active={activeStage.key} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
