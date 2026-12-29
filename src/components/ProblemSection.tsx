import { useState } from 'react';
import { AnimatedStat } from './AnimatedStat';

type ViewMode = 'raw' | 'clarified';

const RAW_ENTRIES = [
  { source: 'Operating Bank', label: 'ACH Wire · Cloud Infra', amount: '-$18,400', note: 'Unclassified spike' },
  { source: 'Corporate Card', label: 'Recurring SaaS Batch', amount: '-$9,240', note: '14 renewals overlapped' },
  { source: 'Billing Feed', label: 'Annual Settlement', amount: '+$44,100', note: 'Timing distortion' },
  { source: 'Payroll Export', label: 'Bi-weekly Run', amount: '-$41,800', note: 'Not tied to runway' },
];

export function ProblemSection() {
  const [view, setView] = useState<ViewMode>('raw');

  return (
    <section
      id="problem"
      className="scroll-mt-16 border-t border-[#111318]/[0.07] bg-white"
    >
      <div className="mx-auto max-w-[1220px] px-6 lg:px-10 py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] gap-14 lg:gap-16 items-center">
          {/* Left: Editorial Problem Statement + Animated Stats Ledger */}
          <div>
            <p className="text-[12.5px] font-medium tracking-[0.06em] text-[#2c4e7f]">
              The problem
            </p>
            <h2
              className="mt-3 text-[clamp(1.95rem,3.3vw,2.85rem)] font-semibold leading-[1.12] tracking-[-0.028em] text-[#111318]"
              style={{ textWrap: 'balance' }}
            >
              Founders track every transaction. Understanding what it means is the hard part.
            </h2>
            <p className="mt-5 text-[16px] leading-[1.68] text-[#525a67] max-w-[50ch]">
              Bank balances, card statements, and billing exports tell you what already happened—never whether your burn trajectory just shifted, why margin narrowed, or how today&apos;s hire reshapes next year&apos;s runway.
            </p>

            {/* Unboxed hairline animated statistics */}
            <div className="mt-12 grid grid-cols-3 gap-5 sm:gap-8 pt-8 border-t border-[#111318]/10">
              <div>
                <p className="text-[clamp(1.5rem,2.6vw,2.15rem)] font-semibold tracking-tight text-[#111318]">
                  <AnimatedStat value={14} suffix="+" />
                </p>
                <p className="mt-1.5 text-[12.5px] leading-snug text-[#5b6370]">
                  Hours a month reconciling spreadsheets
                </p>
              </div>
              <div>
                <p className="text-[clamp(1.5rem,2.6vw,2.15rem)] font-semibold tracking-tight text-[#111318]">
                  <AnimatedStat value={4} suffix=" wk" />
                </p>
                <p className="mt-1.5 text-[12.5px] leading-snug text-[#5b6370]">
                  Typical lag before variance shows up
                </p>
              </div>
              <div>
                <p className="text-[clamp(1.5rem,2.6vw,2.15rem)] font-semibold tracking-tight text-[#2c4e7f]">
                  <AnimatedStat value={3} suffix="+" />
                </p>
                <p className="mt-1.5 text-[12.5px] leading-snug text-[#5b6370]">
                  Disconnected feeds founders juggle
                </p>
              </div>
            </div>
          </div>

          {/* Right: Interactive Raw Data vs Clarified Meaning Diagram */}
          <div className="w-full">
            <div className="viq-silver-panel rounded-[28px] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#111318]/[0.07]">
                <div>
                  <h3 className="text-[15.5px] font-semibold text-[#111318]">
                    From raw entries to clear meaning
                  </h3>
                  <p className="mt-0.5 text-[12.5px] text-[#6b7280]">
                    Illustrative monthly operating snapshot
                  </p>
                </div>

                {/* Clean interactive segmented toggle */}
                <div
                  role="tablist"
                  aria-label="Compare raw financial data and interpreted insight"
                  className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#eceff3]"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={view === 'raw'}
                    onClick={() => setView('raw')}
                    className={`px-3 py-1.5 text-[12.5px] font-medium rounded-md transition-all cursor-pointer whitespace-nowrap ${
                      view === 'raw'
                        ? 'bg-white text-[#111318] shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                        : 'text-[#5b6370] hover:text-[#111318]'
                    }`}
                  >
                    Raw data
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={view === 'clarified'}
                    onClick={() => setView('clarified')}
                    className={`px-3 py-1.5 text-[12.5px] font-medium rounded-md transition-all cursor-pointer whitespace-nowrap ${
                      view === 'clarified'
                        ? 'bg-[#14171d] text-white shadow-[0_1px_2px_rgba(15,23,42,0.16)]'
                        : 'text-[#5b6370] hover:text-[#111318]'
                    }`}
                  >
                    With VENTUREIQ
                  </button>
                </div>
              </div>

              {/* Animated View Switch */}
              <div className="mt-6 min-h-[272px] flex flex-col justify-between">
                {view === 'raw' ? (
                  <div key="raw" className="viq-fade-up space-y-2.5">
                    {RAW_ENTRIES.map((row, idx) => (
                      <div
                        key={row.label}
                        className="flex items-center justify-between gap-4 px-4 py-3.5 rounded-xl bg-white border border-[#111318]/[0.07] transition-transform duration-300"
                        style={{
                          transform: idx % 2 === 0 ? 'translateX(0px)' : 'translateX(4px)',
                        }}
                      >
                        <div className="min-w-0">
                          <p className="text-[13.5px] font-medium text-[#1e2430] truncate">
                            {row.label}
                          </p>
                          <p className="text-[11.5px] text-[#6b7280] mt-0.5">
                            {row.source} · {row.note}
                          </p>
                        </div>
                        <span
                          className="text-[13.5px] font-medium text-[#3b4250] tabular-nums whitespace-nowrap shrink-0"
                          style={{ fontFamily: 'var(--font-mono-card)' }}
                        >
                          {row.amount}
                        </span>
                      </div>
                    ))}
                    <p className="pt-3 text-[12px] text-[#6b7280] text-center">
                      Accurate figures, zero narrative about what changed or what comes next.
                    </p>
                  </div>
                ) : (
                  <div key="clarified" className="viq-fade-up flex flex-col justify-between flex-1 gap-5">
                    <div className="rounded-2xl bg-[#14171d] text-white p-5 sm:p-6">
                      <p className="text-[12px] font-medium text-[#9fb5d4] tracking-[0.04em]">
                        Interpreted signal
                      </p>
                      <p className="mt-2 text-[17px] sm:text-[18px] font-medium leading-snug text-white">
                        Normalized net burn rose 9.2% this month, driven by overlapping SaaS renewals and cloud compute—trimming projected runway by 1.4 months.
                      </p>
                      <div className="mt-5 pt-4 border-t border-white/10 grid grid-cols-3 gap-4">
                        <div>
                          <p className="text-[11px] text-[#98a2b3]">Normalized net</p>
                          <p
                            className="mt-1 text-[15px] font-semibold text-white tabular-nums"
                            style={{ fontFamily: 'var(--font-mono-card)' }}
                          >
                            -$25,340
                          </p>
                        </div>
                        <div>
                          <p className="text-[11px] text-[#98a2b3]">Primary driver</p>
                          <p className="mt-1 text-[15px] font-semibold text-[#e6c575] whitespace-nowrap">
                            Cloud + SaaS
                          </p>
                        </div>
                        <div>
                          <p className="text-[11px] text-[#98a2b3]">Runway delta</p>
                          <p
                            className="mt-1 text-[15px] font-semibold text-[#9fc0ee] tabular-nums"
                            style={{ fontFamily: 'var(--font-mono-card)' }}
                          >
                            −1.4 mo
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Simple clean SVG synthesis bar diagram */}
                    <div className="px-1">
                      <div className="flex items-center justify-between text-[12px] text-[#5b6370] mb-2">
                        <span>Signal clarity across cash drivers</span>
                        <span className="font-medium text-[#2c4e7f]">Unified view</span>
                      </div>
                      <div className="flex h-2.5 w-full rounded-full overflow-hidden gap-0.5 bg-[#e9edf2]">
                        <div className="h-full w-[48%] bg-[#1b2029]" />
                        <div className="h-full w-[24%] bg-[#2c4e7f]" />
                        <div className="h-full w-[16%] bg-[#7593bd]" />
                        <div className="h-full w-[12%] bg-[#cfd7e3]" />
                      </div>
                      <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11.5px] text-[#6b7280]">
                        <span>Payroll 48%</span>
                        <span aria-hidden="true">·</span>
                        <span>Cloud infra 24%</span>
                        <span aria-hidden="true">·</span>
                        <span>SaaS 16%</span>
                        <span aria-hidden="true">·</span>
                        <span>Other 12%</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
