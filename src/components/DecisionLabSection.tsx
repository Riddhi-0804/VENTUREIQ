import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  BASELINE_ASSUMPTIONS,
  SAMPLE_STARTUP,
  SCENARIO_PRESETS,
  formatBreakEven,
  formatCurrency,
  formatRunway,
  generateCfoInsights,
  simulateFinancials,
} from '../lib/financialEngine';
import type { FinancialSummary, StartupAssumptions } from '../lib/financialEngine';

interface SliderControlProps {
  id: string;
  label: string;
  value: number;
  baselineValue: number;
  min: number;
  max: number;
  step: number;
  displayValue: string;
  deltaText: string | null;
  deltaTone?: 'neutral' | 'positive' | 'caution';
  onChange: (value: number) => void;
}

function SliderControl({
  id,
  label,
  value,
  baselineValue,
  min,
  max,
  step,
  displayValue,
  deltaText,
  deltaTone = 'neutral',
  onChange,
}: SliderControlProps) {
  const pct = ((value - min) / (max - min)) * 100;
  const baselinePct = ((baselineValue - min) / (max - min)) * 100;

  const toneClass =
    deltaTone === 'positive'
      ? 'text-[#1e6b47]'
      : deltaTone === 'caution'
        ? 'text-[#9e3a3a]'
        : 'text-[#2c4e7f]';

  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[13.5px] font-medium text-[#1b1f27]">
          {label}
        </label>
        <div className="flex items-baseline gap-2 shrink-0">
          {deltaText && (
            <span
              className={`text-[11.5px] font-medium tabular-nums ${toneClass}`}
              style={{ fontFamily: 'var(--font-mono-card)' }}
            >
              {deltaText}
            </span>
          )}
          <span
            className="text-[14px] font-semibold text-[#111318] tabular-nums"
            style={{ fontFamily: 'var(--font-mono-card)' }}
          >
            {displayValue}
          </span>
        </div>
      </div>

      <div className="relative flex items-center h-9">
        {/* Background track with subtle baseline tick */}
        <div className="pointer-events-none absolute inset-x-0 h-[5px] rounded-full bg-[#e4e8ee]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#1c2330] to-[#2c4e7f]"
            style={{ width: `${Math.min(100, Math.max(0, pct))}%` }}
          />
          <span
            title="Baseline value"
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-[2px] h-3 rounded-full bg-[#111318]/45"
            style={{ left: `${baselinePct}%` }}
          />
        </div>
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="viq-slider relative z-10 w-full cursor-pointer"
        />
      </div>
    </div>
  );
}

interface ProjectionChartProps {
  baseline: FinancialSummary;
  proposed: FinancialSummary;
}

function ProjectionChart({ baseline, proposed }: ProjectionChartProps) {
  const [hoverMonth, setHoverMonth] = useState<number | null>(null);

  const width = 660;
  const height = 280;
  const padLeft = 56;
  const padRight = 18;
  const padTop = 20;
  const padBottom = 34;

  const allValues = [
    ...baseline.points.map((p) => p.cash),
    ...proposed.points.map((p) => p.cash),
    0,
  ];
  const rawMax = Math.max(...allValues, 1_100_000);
  const rawMin = Math.min(...allValues, 0);
  const paddingRange = (rawMax - rawMin) * 0.1;
  const maxVal = rawMax + paddingRange;
  const minVal = rawMin < 0 ? rawMin - paddingRange * 0.6 : 0;
  const valRange = Math.max(1, maxVal - minVal);

  const innerW = width - padLeft - padRight;
  const innerH = height - padTop - padBottom;
  const totalMonths = SAMPLE_STARTUP.horizonMonths;

  const getX = (month: number) => padLeft + (month / totalMonths) * innerW;
  const getY = (val: number) => padTop + (1 - (val - minVal) / valRange) * innerH;

  const zeroY = getY(0);

  const baselinePath = baseline.points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${getX(p.month).toFixed(1)} ${getY(p.cash).toFixed(1)}`)
    .join(' ');

  const proposedPath = proposed.points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${getX(p.month).toFixed(1)} ${getY(p.cash).toFixed(1)}`)
    .join(' ');

  const proposedAreaPath = `${proposedPath} L ${getX(totalMonths).toFixed(1)} ${zeroY.toFixed(1)} L ${getX(0).toFixed(1)} ${zeroY.toFixed(1)} Z`;

  // Generate 4 clean Y-axis ticks
  const yTicks = [0, 0.33, 0.66, 1].map((t) => minVal + t * valRange);
  const xTicks = [0, 6, 12, 18, 24];

  const isNegativeEnd = proposed.endingCash24 < 0;
  const activeMonth = hoverMonth ?? null;
  const activeBase = activeMonth !== null ? baseline.points[activeMonth] : null;
  const activeProp = activeMonth !== null ? proposed.points[activeMonth] : null;

  return (
    <div className="relative w-full">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-5 text-[12.5px] text-[#525a67]">
          <span className="inline-flex items-center gap-2">
            <span className="inline-block w-4 h-[2px] border-t-2 border-dashed border-[#8e97a7]" />
            Original plan
          </span>
          <span className="inline-flex items-center gap-2">
            <span
              className="inline-block w-4 h-[2.5px] rounded-full"
              style={{ backgroundColor: isNegativeEnd ? '#9e3a3a' : '#2c4e7f' }}
            />
            Proposed scenario
          </span>
        </div>

        <span className="text-[11.5px] text-[#6b7280]">
          Hover chart to inspect monthly delta
        </span>
      </div>

      <div className="relative w-full overflow-hidden rounded-2xl bg-[#fbfcfd] border border-[#111318]/[0.07] p-2 sm:p-3">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto block select-none"
          role="img"
          aria-label="24-month cash balance projection comparing the original baseline scenario against your modified assumptions."
          onMouseLeave={() => setHoverMonth(null)}
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const relX = ((e.clientX - rect.left) / rect.width) * width;
            const monthFloat = ((relX - padLeft) / innerW) * totalMonths;
            const clamped = Math.max(0, Math.min(totalMonths, Math.round(monthFloat)));
            setHoverMonth(clamped);
          }}
        >
          <defs>
            <linearGradient id="viq-lab-area-pos" x1="0" y1={padTop} x2="0" y2={height} gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2C4E7F" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#2C4E7F" stopOpacity="0.01" />
            </linearGradient>
            <linearGradient id="viq-lab-area-neg" x1="0" y1={padTop} x2="0" y2={height} gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#9E3A3A" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#9E3A3A" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Gridlines & Y labels */}
          {yTicks.map((val, idx) => {
            const y = getY(val);
            return (
              <g key={idx}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="#e7ebf0"
                  strokeWidth="1"
                />
                <text
                  x={padLeft - 8}
                  y={y + 4}
                  textAnchor="end"
                  fill="#6b7280"
                  fontSize="10.5"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {formatCurrency(val, true)}
                </text>
              </g>
            );
          })}

          {/* Crisp $0 cash-exhaustion threshold line */}
          <line
            x1={padLeft}
            y1={zeroY}
            x2={width - padRight}
            y2={zeroY}
            stroke="rgba(17,19,24,0.22)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          {/* Area fill under proposed curve */}
          <path
            d={proposedAreaPath}
            fill={isNegativeEnd ? 'url(#viq-lab-area-neg)' : 'url(#viq-lab-area-pos)'}
            className="transition-all duration-300 ease-out"
          />

          {/* Original baseline curve */}
          <path
            d={baselinePath}
            fill="none"
            stroke="#8e97a7"
            strokeWidth="1.9"
            strokeDasharray="5 5"
            strokeLinecap="round"
          />

          {/* Proposed scenario curve */}
          <path
            d={proposedPath}
            fill="none"
            stroke={isNegativeEnd ? '#9e3a3a' : '#2c4e7f'}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-all duration-300 ease-out"
          />

          {/* Proposed break-even marker when inside 24-month horizon */}
          {proposed.breakEvenMonth !== null && proposed.breakEvenMonth <= totalMonths && (
            <g>
              <circle
                cx={getX(proposed.breakEvenMonth)}
                cy={getY(proposed.points[proposed.breakEvenMonth].cash)}
                r="5"
                fill="#FFFFFF"
                stroke="#1e6b47"
                strokeWidth="2.2"
                className="transition-all duration-300 ease-out"
              />
              <text
                x={Math.min(width - padRight - 42, Math.max(padLeft + 42, getX(proposed.breakEvenMonth)))}
                y={Math.max(padTop + 12, getY(proposed.points[proposed.breakEvenMonth].cash) - 12)}
                textAnchor="middle"
                fill="#1e6b47"
                fontSize="10"
                fontFamily="IBM Plex Mono, monospace"
                fontWeight="500"
              >
                BE M{proposed.breakEvenMonth}
              </text>
            </g>
          )}

          {/* Hover crosshair & dots */}
          {activeMonth !== null && activeBase && activeProp && (
            <g>
              <line
                x1={getX(activeMonth)}
                y1={padTop}
                x2={getX(activeMonth)}
                y2={height - padBottom}
                stroke="rgba(17,19,24,0.18)"
                strokeWidth="1"
              />
              <circle
                cx={getX(activeMonth)}
                cy={getY(activeBase.cash)}
                r="4"
                fill="#FFFFFF"
                stroke="#8e97a7"
                strokeWidth="2"
              />
              <circle
                cx={getX(activeMonth)}
                cy={getY(activeProp.cash)}
                r="5"
                fill={isNegativeEnd ? '#9e3a3a' : '#2c4e7f'}
                stroke="#FFFFFF"
                strokeWidth="2"
              />
            </g>
          )}

          {/* X-axis month labels */}
          {xTicks.map((m) => (
            <text
              key={m}
              x={getX(m)}
              y={height - 10}
              textAnchor="middle"
              fill="#6b7280"
              fontSize="10.5"
              fontFamily="IBM Plex Mono, monospace"
            >
              {m === 0 ? 'Now' : `M${m}`}
            </text>
          ))}
        </svg>

        {/* Clean interactive hover readout bar below SVG (never covers chart curves!) */}
        <div className="mt-2 pt-2.5 border-t border-[#111318]/[0.06] px-2 flex flex-wrap items-center justify-between gap-x-5 gap-y-1 text-[12px] min-h-[26px]">
          {activeMonth !== null && activeBase && activeProp ? (
            <>
              <span
                className="font-semibold text-[#111318] tabular-nums"
                style={{ fontFamily: 'var(--font-mono-card)' }}
              >
                {activeMonth === 0 ? 'Starting position' : `Month ${activeMonth}`}
              </span>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 tabular-nums" style={{ fontFamily: 'var(--font-mono-card)' }}>
                <span className="text-[#5b6370]">
                  Original: <strong className="text-[#3b4250]">{formatCurrency(activeBase.cash, true)}</strong>
                </span>
                <span className="text-[#2c4e7f]">
                  Proposed: <strong className={activeProp.cash < 0 ? 'text-[#9e3a3a]' : 'text-[#2c4e7f]'}>{formatCurrency(activeProp.cash, true)}</strong>
                </span>
                <span className="text-[#5b6370]">
                  Rev: <strong className="text-[#111318]">{formatCurrency(activeProp.revenue, true)}/mo</strong>
                </span>
              </div>
            </>
          ) : (
            <>
              <span className="text-[#6b7280]">
                24-month cash reserve outlook ({SAMPLE_STARTUP.name})
              </span>
              <span
                className="text-[#5b6370] tabular-nums"
                style={{ fontFamily: 'var(--font-mono-card)' }}
              >
                Delta at M24:{' '}
                <strong
                  className={
                    proposed.endingCash24 - baseline.endingCash24 >= 0
                      ? 'text-[#1e6b47]'
                      : 'text-[#9e3a3a]'
                  }
                >
                  {proposed.endingCash24 - baseline.endingCash24 >= 0 ? '+' : '−'}
                  {formatCurrency(Math.abs(proposed.endingCash24 - baseline.endingCash24), true)}
                </strong>
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export function DecisionLabSection() {
  const [assumptions, setAssumptions] = useState<StartupAssumptions>({
    ...BASELINE_ASSUMPTIONS,
  });

  const baselineSim = useMemo(() => simulateFinancials(BASELINE_ASSUMPTIONS), []);
  const proposedSim = useMemo(() => simulateFinancials(assumptions), [assumptions]);
  const insight = useMemo(
    () => generateCfoInsights(assumptions, BASELINE_ASSUMPTIONS, proposedSim, baselineSim),
    [assumptions, proposedSim, baselineSim],
  );

  const isModified = useMemo(
    () =>
      (Object.keys(BASELINE_ASSUMPTIONS) as Array<keyof StartupAssumptions>).some(
        (key) => Math.abs(assumptions[key] - BASELINE_ASSUMPTIONS[key]) > 0.001,
      ),
    [assumptions],
  );

  const updateField = <K extends keyof StartupAssumptions>(key: K, value: number) => {
    setAssumptions((prev) => ({ ...prev, [key]: value }));
  };

  const endCashDelta = proposedSim.endingCash24 - baselineSim.endingCash24;
  const burnDelta = proposedSim.month1Burn - baselineSim.month1Burn;
  const beDelta =
    proposedSim.breakEvenMonth !== null && baselineSim.breakEvenMonth !== null
      ? proposedSim.breakEvenMonth - baselineSim.breakEvenMonth
      : null;

  const activePresetId = SCENARIO_PRESETS.find((preset) =>
    (Object.keys(BASELINE_ASSUMPTIONS) as Array<keyof StartupAssumptions>).every(
      (k) => Math.abs(preset.assumptions[k] - assumptions[k]) < 0.001,
    ),
  )?.id;

  const insightAccent =
    insight.tone === 'positive'
      ? 'text-[#9ED9BA]'
      : insight.tone === 'risk'
        ? 'text-[#F0A3A3]'
        : insight.tone === 'caution'
          ? 'text-[#E6C575]'
          : 'text-[#9FC0EE]';

  const fmtDiff = (val: number, base: number, formatter: (v: number) => string) => {
    const d = val - base;
    if (Math.abs(d) < 0.001) return null;
    return `${d > 0 ? '+' : '−'}${formatter(Math.abs(d))}`;
  };

  return (
    <section
      id="decision-lab"
      className="scroll-mt-16 border-t border-[#111318]/[0.07] bg-[#f3f5f7]"
    >
      <div className="mx-auto max-w-[1220px] px-6 lg:px-10 py-24 lg:py-32">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-[660px]">
            <p className="text-[12.5px] font-medium tracking-[0.06em] text-[#2c4e7f]">
              Interactive Founder Decision Lab
            </p>
            <h2
              className="mt-3 text-[clamp(1.95rem,3.4vw,2.95rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-[#111318]"
              style={{ textWrap: 'balance' }}
            >
              Every decision changes your financial future.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.65] text-[#525a67] max-w-[54ch]">
              Explore how business decisions affect your startup&apos;s financial health before making them.
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-1.5 text-[12.5px] text-[#5b6370]">
            <span className="font-medium text-[#111318]">
              Sample startup: {SAMPLE_STARTUP.name}
            </span>
            <span>
              {SAMPLE_STARTUP.stage} · {formatCurrency(SAMPLE_STARTUP.startingCash, true)} cash ·{' '}
              {SAMPLE_STARTUP.startingCustomers} customers
            </span>
          </div>
        </div>

        {/* Scenario Presets & Reset Bar */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#e7ebf0]">
            {SCENARIO_PRESETS.map((preset) => {
              const active = activePresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setAssumptions({ ...preset.assumptions })}
                  className={`px-3.5 py-2 text-[12.5px] font-medium rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#14171d] text-white shadow-[0_2px_6px_rgba(15,23,42,0.16)]'
                      : 'text-[#4f5764] hover:text-[#111318]'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            disabled={!isModified}
            onClick={() => setAssumptions({ ...BASELINE_ASSUMPTIONS })}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-[12.5px] font-medium text-[#3b4250] bg-white hover:bg-[#eef1f4] disabled:opacity-45 disabled:cursor-not-allowed border border-[#111318]/12 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset to baseline
          </button>
        </div>

        {/* Main Interactive Grid: Controls + Chart/KPIs + AI CFO Insights Panel */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Left: 5 Live Financial Levers */}
          <div className="xl:col-span-4 viq-silver-panel rounded-[26px] p-6 sm:p-7">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#111318]/[0.07]">
              <h3 className="text-[15.5px] font-semibold text-[#111318]">
                Adjust assumptions
              </h3>
              <span className="text-[11.5px] text-[#6b7280]">Illustrative inputs</span>
            </div>

            <div className="space-y-5">
              <SliderControl
                id="lab-marketing"
                label="Marketing expenditure"
                value={assumptions.marketingSpend}
                baselineValue={BASELINE_ASSUMPTIONS.marketingSpend}
                min={0}
                max={120_000}
                step={2_000}
                displayValue={`${formatCurrency(assumptions.marketingSpend, true)}/mo`}
                deltaText={fmtDiff(
                  assumptions.marketingSpend,
                  BASELINE_ASSUMPTIONS.marketingSpend,
                  (v) => formatCurrency(v, true),
                )}
                deltaTone={assumptions.marketingSpend > BASELINE_ASSUMPTIONS.marketingSpend ? 'caution' : 'positive'}
                onChange={(v) => updateField('marketingSpend', v)}
              />

              <SliderControl
                id="lab-employees"
                label="Employee expenses"
                value={assumptions.employeeExpenses}
                baselineValue={BASELINE_ASSUMPTIONS.employeeExpenses}
                min={30_000}
                max={180_000}
                step={2_000}
                displayValue={`${formatCurrency(assumptions.employeeExpenses, true)}/mo`}
                deltaText={fmtDiff(
                  assumptions.employeeExpenses,
                  BASELINE_ASSUMPTIONS.employeeExpenses,
                  (v) => formatCurrency(v, true),
                )}
                deltaTone={assumptions.employeeExpenses > BASELINE_ASSUMPTIONS.employeeExpenses ? 'caution' : 'positive'}
                onChange={(v) => updateField('employeeExpenses', v)}
              />

              <SliderControl
                id="lab-pricing"
                label="Product pricing"
                value={assumptions.productPricing}
                baselineValue={BASELINE_ASSUMPTIONS.productPricing}
                min={120}
                max={800}
                step={10}
                displayValue={`$${assumptions.productPricing}/mo`}
                deltaText={fmtDiff(
                  assumptions.productPricing,
                  BASELINE_ASSUMPTIONS.productPricing,
                  (v) => `$${Math.round(v)}`,
                )}
                deltaTone={assumptions.productPricing >= BASELINE_ASSUMPTIONS.productPricing ? 'positive' : 'caution'}
                onChange={(v) => updateField('productPricing', v)}
              />

              <SliderControl
                id="lab-acquisition"
                label="Customer acquisition"
                value={assumptions.newCustomersPerMonth}
                baselineValue={BASELINE_ASSUMPTIONS.newCustomersPerMonth}
                min={0}
                max={80}
                step={1}
                displayValue={`${assumptions.newCustomersPerMonth}/mo`}
                deltaText={fmtDiff(
                  assumptions.newCustomersPerMonth,
                  BASELINE_ASSUMPTIONS.newCustomersPerMonth,
                  (v) => `${Math.round(v)}`,
                )}
                deltaTone={
                  assumptions.newCustomersPerMonth >= BASELINE_ASSUMPTIONS.newCustomersPerMonth
                    ? 'positive'
                    : 'caution'
                }
                onChange={(v) => updateField('newCustomersPerMonth', v)}
              />

              <SliderControl
                id="lab-churn"
                label="Monthly churn"
                value={assumptions.monthlyChurnPct}
                baselineValue={BASELINE_ASSUMPTIONS.monthlyChurnPct}
                min={0.5}
                max={14}
                step={0.5}
                displayValue={`${assumptions.monthlyChurnPct.toFixed(1)}%`}
                deltaText={fmtDiff(
                  assumptions.monthlyChurnPct,
                  BASELINE_ASSUMPTIONS.monthlyChurnPct,
                  (v) => `${v.toFixed(1)}%`,
                )}
                deltaTone={
                  assumptions.monthlyChurnPct <= BASELINE_ASSUMPTIONS.monthlyChurnPct
                    ? 'positive'
                    : 'caution'
                }
                onChange={(v) => updateField('monthlyChurnPct', v)}
              />
            </div>

            <p className="mt-6 pt-4 border-t border-[#111318]/[0.07] text-[11.5px] leading-relaxed text-[#6b7280]">
              Vertical tick marks show baseline assumptions. Fixed overhead ({formatCurrency(SAMPLE_STARTUP.fixedOverhead, true)}/mo) and gross margin (84%) remain constant.
            </p>
          </div>

          {/* Center + Right: KPI Comparison + Chart + AI CFO Insights Panel */}
          <div className="xl:col-span-8 space-y-6">
            {/* Calculated Comparison KPI Strip (Original vs Proposed) */}
            <div className="viq-silver-panel rounded-[26px] p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-[#111318]/[0.07]">
                <span className="text-[13.5px] font-semibold text-[#111318]">
                  Calculated scenario comparison
                </span>
                <span className="text-[11.5px] text-[#2c4e7f] font-medium">
                  Deterministic JS model
                </span>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                {/* 24-month Cash Position */}
                <div>
                  <p className="text-[12px] text-[#6b7280]">Cash position (M24)</p>
                  <p
                    className={`mt-1.5 text-[21px] sm:text-[23px] font-semibold tracking-tight tabular-nums ${
                      proposedSim.endingCash24 < 0 ? 'text-[#9e3a3a]' : 'text-[#111318]'
                    }`}
                    style={{ fontFamily: 'var(--font-mono-card)' }}
                  >
                    {formatCurrency(proposedSim.endingCash24, true)}
                  </p>
                  <p className="mt-1 text-[11.5px] text-[#6b7280] tabular-nums">
                    Was {formatCurrency(baselineSim.endingCash24, true)}
                    {Math.abs(endCashDelta) > 500 && (
                      <span
                        className={`ml-1.5 font-medium ${
                          endCashDelta >= 0 ? 'text-[#1e6b47]' : 'text-[#9e3a3a]'
                        }`}
                      >
                        ({endCashDelta >= 0 ? '+' : '−'}
                        {formatCurrency(Math.abs(endCashDelta), true)})
                      </span>
                    )}
                  </p>
                </div>

                {/* Monthly Burn Rate */}
                <div>
                  <p className="text-[12px] text-[#6b7280]">Burn rate (M1 net)</p>
                  <p
                    className="mt-1.5 text-[21px] sm:text-[23px] font-semibold tracking-tight text-[#111318] tabular-nums"
                    style={{ fontFamily: 'var(--font-mono-card)' }}
                  >
                    {formatCurrency(proposedSim.month1Burn, true)}
                  </p>
                  <p className="mt-1 text-[11.5px] text-[#6b7280] tabular-nums">
                    Was {formatCurrency(baselineSim.month1Burn, true)}
                    {Math.abs(burnDelta) > 100 && (
                      <span
                        className={`ml-1.5 font-medium ${
                          burnDelta <= 0 ? 'text-[#1e6b47]' : 'text-[#9e3a3a]'
                        }`}
                      >
                        ({burnDelta > 0 ? '+' : '−'}
                        {formatCurrency(Math.abs(burnDelta), true)})
                      </span>
                    )}
                  </p>
                </div>

                {/* Break-even Point */}
                <div>
                  <p className="text-[12px] text-[#6b7280]">Break-even point</p>
                  <p
                    className={`mt-1.5 text-[20px] sm:text-[22px] font-semibold tracking-tight tabular-nums ${
                      proposedSim.breakEvenMonth === null ? 'text-[#9e3a3a]' : 'text-[#111318]'
                    }`}
                    style={{ fontFamily: 'var(--font-mono-card)' }}
                  >
                    {formatBreakEven(proposedSim)}
                  </p>
                  <p className="mt-1 text-[11.5px] text-[#6b7280] tabular-nums">
                    Was {formatBreakEven(baselineSim)}
                    {beDelta !== null && beDelta !== 0 && (
                      <span
                        className={`ml-1.5 font-medium ${
                          beDelta < 0 ? 'text-[#1e6b47]' : 'text-[#9e3a3a]'
                        }`}
                      >
                        ({beDelta > 0 ? '+' : '−'}
                        {Math.abs(beDelta)}m)
                      </span>
                    )}
                  </p>
                </div>

                {/* Projected Runway */}
                <div>
                  <p className="text-[12px] text-[#6b7280]">Projected runway</p>
                  <p
                    className={`mt-1.5 text-[20px] sm:text-[22px] font-semibold tracking-tight tabular-nums ${
                      proposedSim.runwayMonths !== null && proposedSim.runwayMonths <= 24
                        ? 'text-[#9e3a3a]'
                        : 'text-[#2c4e7f]'
                    }`}
                    style={{ fontFamily: 'var(--font-mono-card)' }}
                  >
                    {formatRunway(proposedSim)}
                  </p>
                  <p className="mt-1 text-[11.5px] text-[#6b7280] tabular-nums">
                    Was {formatRunway(baselineSim)}
                  </p>
                </div>
              </div>

              {/* Animated Original vs Proposed Projection Chart */}
              <div className="mt-7">
                <ProjectionChart baseline={baselineSim} proposed={proposedSim} />
              </div>
            </div>

            {/* AI-Style CFO Insights Panel (Predefined rule-based narrative) */}
            <div className="rounded-[26px] bg-gradient-to-br from-[#14171e] via-[#101319] to-[#172030] text-white border border-white/[0.1] p-6 sm:p-8 shadow-[0_24px_60px_-30px_rgba(15,23,42,0.55)]">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                <div>
                  <h3 className="text-[16px] font-semibold text-white tracking-tight">
                    AI CFO Insights
                  </h3>
                  <p className="mt-0.5 text-[12px] text-[#98A2B3]">
                    Predefined scenario briefing · Not a live AI API call
                  </p>
                </div>
                <span className={`text-[12.5px] font-medium ${insightAccent}`}>
                  {insight.statusLabel}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <p className="text-[11.5px] font-medium tracking-[0.04em] text-[#8E98A9]">
                      What changed
                    </p>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-[#E4E9F1]">
                      {insight.whatChanged}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11.5px] font-medium tracking-[0.04em] text-[#8E98A9]">
                      Why it matters
                    </p>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-[#C6CEDB]">
                      {insight.whyItMatters}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-[11.5px] font-medium tracking-[0.04em] text-[#8E98A9]">
                      Affected metrics
                    </p>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#D8DFEA]">
                      {insight.affectedMetrics.join(' · ')}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/10">
                    <p className="text-[11.5px] font-medium tracking-[0.04em] text-[#E6C575]">
                      Investigate next
                    </p>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-[#D5DCE6]">
                      {insight.investigateNext}
                    </p>
                  </div>
                </div>
              </div>

              {/* Explicit Calculated vs Illustrative Footer Note */}
              <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[11.5px] text-[#8E98A9]">
                <span>
                  Calculated metrics update live via deterministic JavaScript from your sliders.
                </span>
                <span className="tabular-nums" style={{ fontFamily: 'var(--font-mono-card)' }}>
                  Est. CAC {formatCurrency(proposedSim.cacEstimate)}
                  {proposedSim.ltvCacRatio !== null && (
                    <> · LTV:CAC {proposedSim.ltvCacRatio.toFixed(1)}×</>
                  )}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
