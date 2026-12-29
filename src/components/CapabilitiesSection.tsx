import { useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  Crosshair,
  GitBranch,
  LayoutGrid,
  MessageSquareText,
  ShieldCheck,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type ModuleId =
  | 'command-center'
  | 'startup-doctor'
  | 'scenario-simulator'
  | 'survival-predictor'
  | 'breakeven-navigator'
  | 'virtual-cfo';

interface CapabilityModule {
  id: ModuleId;
  index: string;
  name: string;
  shortDesc: string;
  longDesc: string;
  highlights: string[];
  icon: LucideIcon;
}

const MODULES: CapabilityModule[] = [
  {
    id: 'command-center',
    index: '01',
    name: 'Financial Command Center',
    shortDesc: 'Cash, burn, and reserves in one view.',
    longDesc:
      'A single executive surface bringing operating cash, monthly burn velocity, net inflow, and reserve cushion together—without spreadsheet tabs or reconciliation lag.',
    highlights: ['Unified treasury snapshot', 'Rolling burn breakdown', 'Executive monthly digest'],
    icon: LayoutGrid,
  },
  {
    id: 'startup-doctor',
    index: '02',
    name: 'AI Startup Doctor',
    shortDesc: 'Early diagnosis of hidden financial leaks.',
    longDesc:
      'Continuously checks spend efficiency, gross margin stability, and receivable timing to catch small operational issues before they erode your runway.',
    highlights: ['Spend anomaly flags', 'Margin compression alerts', 'Actionable remedy notes'],
    icon: Activity,
  },
  {
    id: 'scenario-simulator',
    index: '03',
    name: 'What-If Scenario Simulator',
    shortDesc: 'Model hires, pricing, and funding shifts.',
    longDesc:
      'Preview how strategic choices reshape your future balance curve. Compare conservative, base, and growth assumptions visually before committing capital.',
    highlights: ['Headcount impact curves', 'Pricing shift previews', 'Side-by-side plan paths'],
    icon: GitBranch,
  },
  {
    id: 'survival-predictor',
    index: '04',
    name: 'Startup Survival Predictor',
    shortDesc: 'Zero-cash outlook and reserve resilience.',
    longDesc:
      'Tracks your endurance horizon under shifting market conditions so you always know when to tighten spend, adjust pacing, or open your next fundraise.',
    highlights: ['Horizon resilience bands', 'Raise-timing lead warning', 'Reserve stress outlook'],
    icon: ShieldCheck,
  },
  {
    id: 'breakeven-navigator',
    index: '05',
    name: 'AI Break-Even Navigator',
    shortDesc: 'Chart the exact crossover to sustainability.',
    longDesc:
      'Maps monthly recurring revenue against committed operating costs to show which levers pull your break-even milestone forward the fastest.',
    highlights: ['Revenue vs. cost crossover', 'Milestone pacing tracker', 'Cost-efficiency levers'],
    icon: Crosshair,
  },
  {
    id: 'virtual-cfo',
    index: '06',
    name: 'AI Virtual CFO',
    shortDesc: 'Board-ready answers in plain founder language.',
    longDesc:
      'Translates complex operating signals into clear weekly briefings, trade-off summaries, and concise investor-ready talking points tailored to your startup.',
    highlights: ['Weekly founder briefings', 'Plain-English Q&A context', 'Investor update narratives'],
    icon: MessageSquareText,
  },
];

type ScenarioKey = 'conservative' | 'base' | 'growth';

function ModulePreview({ id }: { id: ModuleId }) {
  const [scenario, setScenario] = useState<ScenarioKey>('base');

  if (id === 'command-center') {
    const bars = [44, 52, 48, 60, 56, 68, 64, 78, 72, 86, 82, 92];
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-3 gap-4 pb-5 border-b border-[#111318]/[0.08]">
          <div>
            <p className="text-[11.5px] text-[#6b7280]">Cash balance</p>
            <p
              className="mt-1 text-[20px] sm:text-[23px] font-semibold text-[#111318] tabular-nums"
              style={{ fontFamily: 'var(--font-mono-card)' }}
            >
              $1.26M
            </p>
          </div>
          <div>
            <p className="text-[11.5px] text-[#6b7280]">Net burn</p>
            <p
              className="mt-1 text-[20px] sm:text-[23px] font-semibold text-[#111318] tabular-nums"
              style={{ fontFamily: 'var(--font-mono-card)' }}
            >
              $68.4k
            </p>
          </div>
          <div>
            <p className="text-[11.5px] text-[#6b7280]">Runway</p>
            <p
              className="mt-1 text-[20px] sm:text-[23px] font-semibold text-[#2c4e7f] tabular-nums"
              style={{ fontFamily: 'var(--font-mono-card)' }}
            >
              18.4 mo
            </p>
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between text-[12px] text-[#5b6370] mb-3">
            <span>Operating inflow cadence (12 mo)</span>
            <span className="font-medium text-[#2c4e7f]">+$111.2k latest</span>
          </div>
          <div className="flex items-end gap-2 h-[112px]">
            {bars.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-md transition-all duration-300"
                style={{
                  height: `${h}%`,
                  background:
                    i >= 9
                      ? 'linear-gradient(180deg, #2c4e7f 0%, #4b70a6 100%)'
                      : 'linear-gradient(180deg, #cfd7e3 0%, #e4e9f0 100%)',
                }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (id === 'startup-doctor') {
    const checks = [
      { label: 'Gross margin stability', status: 'Healthy', detail: '74.2% trailing 90d', fill: '84%', tone: '#2c4e7f' },
      { label: 'Cloud spend drift', status: 'Watch', detail: '+18% above baseline', fill: '62%', tone: '#b8892c' },
      { label: 'Receivable collection', status: 'Healthy', detail: '29 days average', fill: '78%', tone: '#1f2937' },
    ];
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-4 border-b border-[#111318]/[0.08]">
          <span className="text-[13px] font-medium text-[#111318]">Diagnostic check-up</span>
          <span className="text-[12px] text-[#5b6370]">3 active dimensions</span>
        </div>
        {checks.map((c) => (
          <div key={c.label} className="rounded-xl bg-white border border-[#111318]/[0.07] p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[13.5px] font-medium text-[#111318]">{c.label}</p>
              <span
                className="text-[12px] font-medium whitespace-nowrap"
                style={{ color: c.tone }}
              >
                {c.status}
              </span>
            </div>
            <div className="mt-2.5 h-1.5 w-full rounded-full bg-[#edf0f4] overflow-hidden">
              <div className="h-full rounded-full" style={{ width: c.fill, backgroundColor: c.tone }} />
            </div>
            <p className="mt-2 text-[12px] text-[#6b7280]">{c.detail}</p>
          </div>
        ))}
      </div>
    );
  }

  if (id === 'scenario-simulator') {
    const configs: Record<ScenarioKey, { path: string; runway: string; note: string }> = {
      conservative: {
        path: 'M20 120 C110 124 200 132 300 144 C380 154 440 160 480 166',
        runway: '14.2 mo',
        note: 'Assumes flat bookings and +12% infra cost.',
      },
      base: {
        path: 'M20 120 C110 112 200 100 300 84 C380 72 440 62 480 54',
        runway: '18.4 mo',
        note: 'Current hiring cadence with steady MRR growth.',
      },
      growth: {
        path: 'M20 120 C110 102 200 76 300 48 C380 30 440 20 480 16',
        runway: '23.8 mo',
        note: 'Includes +2 enterprise closes and staged Q2 hires.',
      },
    };
    const cfg = configs[scenario];

    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-[13px] font-medium text-[#111318]">Preview scenario path</span>
          <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#eaeef2]">
            {(['conservative', 'base', 'growth'] as ScenarioKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setScenario(key)}
                className={`px-3 py-1 text-[12px] font-medium rounded-md capitalize transition-all cursor-pointer ${
                  scenario === key
                    ? 'bg-[#14171d] text-white shadow-sm'
                    : 'text-[#5b6370] hover:text-[#111318]'
                }`}
              >
                {key}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-[#111318]/[0.07] p-5">
          <svg viewBox="0 0 500 176" fill="none" className="w-full h-[148px]" aria-hidden="true">
            <g stroke="#e5e9ef" strokeWidth="1">
              <line x1="20" y1="36" x2="480" y2="36" />
              <line x1="20" y1="84" x2="480" y2="84" />
              <line x1="20" y1="132" x2="480" y2="132" />
            </g>
            {/* Ghost base comparison curve */}
            <path
              d="M20 120 C110 112 200 100 300 84 C380 72 440 62 480 54"
              stroke="#cbd5e1"
              strokeWidth="1.5"
              strokeDasharray="4 5"
            />
            <path
              d={cfg.path}
              stroke="#2c4e7f"
              strokeWidth="2.8"
              strokeLinecap="round"
              className="transition-all duration-500 ease-out"
            />
            <circle cx="20" cy="120" r="4" fill="#14171d" />
          </svg>
          <div className="mt-3 pt-3.5 border-t border-[#111318]/[0.07] flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-[12.5px] text-[#5b6370]">{cfg.note}</span>
            <span
              className="text-[16px] font-semibold text-[#2c4e7f] tabular-nums whitespace-nowrap"
              style={{ fontFamily: 'var(--font-mono-card)' }}
            >
              {cfg.runway}
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'survival-predictor') {
    const bands = [
      { period: '6 months', strength: '96%', width: '96%' },
      { period: '12 months', strength: '84%', width: '84%' },
      { period: '18 months', strength: '68%', width: '68%' },
      { period: '24 months', strength: '46%', width: '46%' },
    ];
    return (
      <div className="space-y-5">
        <div className="flex items-baseline justify-between pb-4 border-b border-[#111318]/[0.08]">
          <div>
            <p className="text-[12px] text-[#6b7280]">Recommended fundraise window</p>
            <p className="mt-1 text-[19px] font-semibold text-[#111318]">Start outreach in Q3</p>
          </div>
          <span
            className="text-[13px] font-medium text-[#2c4e7f] tabular-nums"
            style={{ fontFamily: 'var(--font-mono-card)' }}
          >
            Illustrative
          </span>
        </div>
        <div className="space-y-3.5">
          {bands.map((b) => (
            <div key={b.period} className="space-y-1.5">
              <div className="flex items-center justify-between text-[13px]">
                <span className="text-[#3b4250]">{b.period}</span>
                <span
                  className="font-medium text-[#111318] tabular-nums"
                  style={{ fontFamily: 'var(--font-mono-card)' }}
                >
                  {b.strength}
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-[#e8ecf1] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#171b24] to-[#2c4e7f]"
                  style={{ width: b.width }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === 'breakeven-navigator') {
    return (
      <div className="space-y-4">
        <div className="rounded-2xl bg-white border border-[#111318]/[0.07] p-5">
          <svg viewBox="0 0 500 185" fill="none" className="w-full h-[160px]" aria-hidden="true">
            <g stroke="#e6eaf0" strokeWidth="1">
              <line x1="20" y1="45" x2="480" y2="45" />
              <line x1="20" y1="95" x2="480" y2="95" />
              <line x1="20" y1="145" x2="480" y2="145" />
            </g>
            {/* Operating cost curve */}
            <path
              d="M20 74 C160 80 310 88 480 94"
              stroke="#9aa3b2"
              strokeWidth="2"
              strokeDasharray="5 5"
            />
            {/* Revenue trajectory crossing above cost */}
            <path
              d="M20 148 C150 132 250 108 320 88 C390 66 440 42 480 28"
              stroke="#2c4e7f"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            {/* Crossover pin */}
            <line x1="320" y1="24" x2="320" y2="156" stroke="rgba(44,78,127,0.28)" strokeDasharray="3 4" />
            <circle cx="320" cy="88" r="6" fill="#FFFFFF" stroke="#2c4e7f" strokeWidth="2.6" />
            <text x="278" y="174" fill="#2c4e7f" fontSize="11.5" fontFamily="IBM Plex Mono, monospace" fontWeight="500">
              MONTH 14
            </text>
            <text x="24" y="64" fill="#6b7280" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
              Cost baseline
            </text>
            <text x="386" y="24" fill="#2c4e7f" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
              Projected revenue
            </text>
          </svg>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 px-1 text-[13px] text-[#5b6370]">
          <span>Estimated crossover milestone: <strong className="text-[#111318]">Month 14</strong></span>
          <span className="text-[#2c4e7f] font-medium">−2 mo if churn drops 1%</span>
        </div>
      </div>
    );
  }

  // virtual-cfo
  return (
    <div className="rounded-2xl bg-[#12151c] text-white p-6 space-y-5">
      <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
        <span className="text-[12.5px] font-medium text-[#E6C575]">Weekly Executive Brief</span>
        <span className="text-[11.5px] text-[#8E97A7]">Illustrative memo</span>
      </div>
      <p className="text-[15.5px] leading-[1.65] text-[#DCE2EC]">
        &ldquo;Operating cash remains comfortable at 18.4 months of runway, though cloud compute climbed 18% above plan. Negotiating annual commitments before Q1 preserves roughly 1.1 months of buffer.&rdquo;
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        <div className="rounded-xl bg-white/[0.05] border border-white/[0.08] px-4 py-3">
          <p className="text-[11px] text-[#8E97A7]">Recommended focus</p>
          <p className="mt-1 text-[13.5px] font-medium text-white">Review infra commit tier</p>
        </div>
        <div className="rounded-xl bg-white/[0.05] border border-white/[0.08] px-4 py-3">
          <p className="text-[11px] text-[#8E97A7]">Board talking point</p>
          <p className="mt-1 text-[13.5px] font-medium text-[#9FC0EE]">Buffer intact through Q3</p>
        </div>
      </div>
    </div>
  );
}

export function CapabilitiesSection() {
  const [selectedId, setSelectedId] = useState<ModuleId>('command-center');
  const active = MODULES.find((m) => m.id === selectedId) ?? MODULES[0];
  const ActiveIcon = active.icon;

  return (
    <section
      id="features"
      className="scroll-mt-16 border-t border-[#111318]/[0.07] bg-[#f4f6f8]"
    >
      <div className="mx-auto max-w-[1220px] px-6 lg:px-10 py-24 lg:py-32">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-[600px]">
            <p className="text-[12.5px] font-medium tracking-[0.06em] text-[#2c4e7f]">
              Core capabilities
            </p>
            <h2
              className="mt-3 text-[clamp(1.95rem,3.3vw,2.85rem)] font-semibold leading-[1.12] tracking-[-0.028em] text-[#111318]"
              style={{ textWrap: 'balance' }}
            >
              Six focused modules, working as one financial brain.
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-[#5b6370] max-w-[38ch]">
            Select any module to preview its role inside the VENTUREIQ intelligence suite.
          </p>
        </div>

        {/* Master-detail layout instead of 6 identical rectangular cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Clean editorial numbered index selector */}
          <div
            role="tablist"
            aria-label="Six VENTUREIQ core capability modules"
            className="lg:col-span-5 divide-y divide-[#111318]/[0.08] border-y border-[#111318]/[0.08]"
          >
            {MODULES.map((mod) => {
              const isSelected = mod.id === selectedId;
              return (
                <button
                  key={mod.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(mod.id)}
                  className={`group w-full text-left py-4 px-3 sm:px-4 flex items-start justify-between gap-4 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2c4e7f]/35 ${
                    isSelected
                      ? 'bg-white shadow-[0_6px_24px_-16px_rgba(15,23,42,0.18)]'
                      : 'hover:bg-white/55'
                  }`}
                >
                  <div className="flex items-start gap-4 min-w-0">
                    <span
                      className={`text-[12px] font-medium pt-0.5 tabular-nums shrink-0 transition-colors ${
                        isSelected ? 'text-[#2c4e7f]' : 'text-[#848c99] group-hover:text-[#2c4e7f]'
                      }`}
                      style={{ fontFamily: 'var(--font-mono-card)' }}
                    >
                      {mod.index}
                    </span>
                    <div className="min-w-0">
                      <p
                        className={`text-[15.5px] font-semibold tracking-tight transition-colors ${
                          isSelected ? 'text-[#111318]' : 'text-[#3b4250] group-hover:text-[#111318]'
                        }`}
                      >
                        {mod.name}
                      </p>
                      <p className="mt-0.5 text-[13px] text-[#6b7280] leading-snug">
                        {mod.shortDesc}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className={`w-4 h-4 shrink-0 mt-1 transition-all duration-150 ${
                      isSelected
                        ? 'text-[#2c4e7f] opacity-100 translate-x-0'
                        : 'text-[#848c99] opacity-0 group-hover:opacity-70 -translate-x-1 group-hover:translate-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Dedicated visual showcase canvas */}
          <div className="lg:col-span-7">
            <div
              key={active.id}
              className="viq-fade-up viq-silver-panel rounded-[28px] p-7 sm:p-9 lg:p-10 min-h-[430px] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#eef2f7] text-[#2c4e7f]">
                    <ActiveIcon className="w-5 h-5 stroke-[1.7]" />
                  </div>
                  <span
                    className="text-[12px] font-medium text-[#6b7280] tabular-nums"
                    style={{ fontFamily: 'var(--font-mono-card)' }}
                  >
                    Module {active.index} / 06
                  </span>
                </div>

                <h3 className="mt-5 text-[clamp(1.45rem,2.4vw,1.9rem)] font-semibold tracking-tight text-[#111318]">
                  {active.name}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.65] text-[#525a67] max-w-[54ch]">
                  {active.longDesc}
                </p>

                <p className="mt-4 text-[12.5px] font-medium text-[#2c4e7f] flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  {active.highlights.map((item, idx) => (
                    <span key={item} className="inline-flex items-center gap-2.5">
                      {idx > 0 && <span aria-hidden="true" className="text-[#111318]/20">·</span>}
                      <span>{item}</span>
                    </span>
                  ))}
                </p>
              </div>

              <div className="mt-8">
                <ModulePreview id={active.id} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
