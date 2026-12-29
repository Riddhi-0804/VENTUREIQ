export interface StartupAssumptions {
  marketingSpend: number; // $/month
  employeeExpenses: number; // $/month
  productPricing: number; // $/customer/month
  newCustomersPerMonth: number; // customers/month
  monthlyChurnPct: number; // %/month (e.g. 4.5 means 4.5%)
}

export interface MonthlyProjectionPoint {
  month: number;
  label: string;
  customers: number;
  revenue: number;
  grossProfit: number;
  totalExpenses: number;
  netCashFlow: number;
  burnRate: number;
  cash: number;
}

export interface FinancialSummary {
  points: MonthlyProjectionPoint[];
  startingCash: number;
  month1Revenue: number;
  month1Burn: number;
  month1NetCashFlow: number;
  month12Revenue: number;
  endingCash24: number;
  minCash24: number;
  breakEvenMonth: number | null; // 1-indexed month when monthly netCashFlow >= 0, or null if not reached within 60 months
  breakEvenReachedInHorizon: boolean; // within 24 months
  runwayMonths: number | null; // exact interpolated month cash hits 0, or null if cash stays positive / self-sustaining
  selfSustaining: boolean;
  steadyStateCustomers: number;
  cacEstimate: number; // marketingSpend / newCustomersPerMonth
  ltvEstimate: number; // (productPricing * GROSS_MARGIN) / churnRate
  ltvCacRatio: number | null;
}

export interface CfoInsight {
  statusLabel: string;
  tone: 'neutral' | 'positive' | 'caution' | 'risk';
  whatChanged: string;
  affectedMetrics: string[];
  whyItMatters: string;
  investigateNext: string;
  scenarioTag: string;
}

export const SAMPLE_STARTUP = {
  name: 'Northstar Labs',
  stage: 'Seed-stage B2B SaaS',
  startingCash: 960_000,
  startingCustomers: 210,
  fixedOverhead: 22_000, // cloud base, legal, rent, core tools ($/month)
  grossMargin: 0.84, // 84% gross margin before marketing & payroll
  horizonMonths: 24,
} as const;

export const BASELINE_ASSUMPTIONS: StartupAssumptions = {
  marketingSpend: 30_000,
  employeeExpenses: 74_000,
  productPricing: 340,
  newCustomersPerMonth: 28,
  monthlyChurnPct: 4.5,
};

export interface ScenarioPreset {
  id: string;
  label: string;
  description: string;
  assumptions: StartupAssumptions;
}

export const SCENARIO_PRESETS: ScenarioPreset[] = [
  {
    id: 'baseline',
    label: 'Baseline',
    description: 'Current operating plan',
    assumptions: { ...BASELINE_ASSUMPTIONS },
  },
  {
    id: 'raise-pricing',
    label: 'Pricing uplift',
    description: 'Test $390/mo with slightly slower acquisition',
    assumptions: {
      ...BASELINE_ASSUMPTIONS,
      productPricing: 390,
      newCustomersPerMonth: 25,
    },
  },
  {
    id: 'hire-faster',
    label: 'Hiring push',
    description: 'Add payroll & growth spend together',
    assumptions: {
      ...BASELINE_ASSUMPTIONS,
      employeeExpenses: 102_000,
      marketingSpend: 44_000,
      newCustomersPerMonth: 35,
    },
  },
  {
    id: 'cut-churn',
    label: 'Retention focus',
    description: 'Lower churn from 4.5% to 2.5%',
    assumptions: {
      ...BASELINE_ASSUMPTIONS,
      monthlyChurnPct: 2.5,
      employeeExpenses: 80_000,
    },
  },
];

/**
 * Runs a deterministic 24-month cohort-lite startup financial projection.
 * Also checks up to 60 months for break-even timing when outside the visible chart window.
 */
export function simulateFinancials(assumptions: StartupAssumptions): FinancialSummary {
  const { startingCash, startingCustomers, fixedOverhead, grossMargin, horizonMonths } =
    SAMPLE_STARTUP;

  const churnRate = Math.max(0.001, assumptions.monthlyChurnPct / 100);
  const totalExpenses = fixedOverhead + assumptions.marketingSpend + assumptions.employeeExpenses;

  const points: MonthlyProjectionPoint[] = [];
  let customers: number = startingCustomers;
  let cash: number = startingCash;

  let breakEvenMonth: number | null = null;
  let runwayMonths: number | null = null;
  let minCash24: number = startingCash;

  const initialRevenue = customers * assumptions.productPricing;
  const initialGrossProfit = initialRevenue * grossMargin;
  const initialNet = initialGrossProfit - totalExpenses;

  points.push({
    month: 0,
    label: 'Now',
    customers,
    revenue: initialRevenue,
    grossProfit: initialGrossProfit,
    totalExpenses,
    netCashFlow: initialNet,
    burnRate: Math.max(0, -initialNet),
    cash,
  });

  // Simulate out to 60 months internally so runway/break-even beyond M24 can be calculated accurately
  for (let m = 1; m <= 60; m++) {
    const prevCash = cash;
    customers = Math.max(0, customers * (1 - churnRate) + assumptions.newCustomersPerMonth);
    const revenue = customers * assumptions.productPricing;
    const grossProfit = revenue * grossMargin;
    const netCashFlow = grossProfit - totalExpenses;
    const burnRate = Math.max(0, -netCashFlow);
    cash = prevCash + netCashFlow;

    if (breakEvenMonth === null && netCashFlow >= 0) {
      breakEvenMonth = m;
    }

    if (runwayMonths === null && prevCash > 0 && cash <= 0) {
      const fraction = prevCash / (prevCash - cash);
      runwayMonths = Number((m - 1 + fraction).toFixed(1));
    }

    if (m <= horizonMonths) {
      if (cash < minCash24) minCash24 = cash;
      points.push({
        month: m,
        label: `M${m}`,
        customers,
        revenue,
        grossProfit,
        totalExpenses,
        netCashFlow,
        burnRate,
        cash,
      });
    }
  }

  const m1 = points[1];
  const m12 = points[12];
  const m24 = points[horizonMonths];
  const steadyStateCustomers = assumptions.newCustomersPerMonth / churnRate;
  const selfSustaining = runwayMonths === null && breakEvenMonth !== null && minCash24 > 0;

  const cacEstimate =
    assumptions.newCustomersPerMonth > 0
      ? assumptions.marketingSpend / assumptions.newCustomersPerMonth
      : 0;
  const ltvEstimate = (assumptions.productPricing * grossMargin) / churnRate;
  const ltvCacRatio = cacEstimate > 0 ? ltvEstimate / cacEstimate : null;

  return {
    points,
    startingCash,
    month1Revenue: m1.revenue,
    month1Burn: m1.burnRate,
    month1NetCashFlow: m1.netCashFlow,
    month12Revenue: m12.revenue,
    endingCash24: m24.cash,
    minCash24,
    breakEvenMonth,
    breakEvenReachedInHorizon: breakEvenMonth !== null && breakEvenMonth <= horizonMonths,
    runwayMonths,
    selfSustaining,
    steadyStateCustomers,
    cacEstimate,
    ltvEstimate,
    ltvCacRatio,
  };
}

export function formatCurrency(amount: number, compact = false): string {
  const abs = Math.abs(amount);
  const sign = amount < 0 ? '-' : '';
  if (compact) {
    if (abs >= 1_000_000) return `${sign}$${(abs / 1_000_000).toFixed(2)}M`;
    if (abs >= 1_000) return `${sign}$${(abs / 1_000).toFixed(abs >= 100_000 ? 0 : 1)}k`;
  }
  return `${sign}$${Math.round(abs).toLocaleString('en-US')}`;
}

export function formatRunway(summary: FinancialSummary): string {
  if (summary.selfSustaining) return 'Self-sustaining';
  if (summary.runwayMonths === null) return '> 60 mo';
  return `${summary.runwayMonths.toFixed(1)} mo`;
}

export function formatBreakEven(summary: FinancialSummary): string {
  if (summary.breakEvenMonth === null) return 'Not reached';
  return `Month ${summary.breakEvenMonth}`;
}

/**
 * Rule-based predefined CFO explanation generator matching changed assumptions
 * and calculated scenario outcomes (clearly distinct from live LLM calls).
 */
export function generateCfoInsights(
  current: StartupAssumptions,
  baseline: StartupAssumptions,
  currentSim: FinancialSummary,
  baselineSim: FinancialSummary,
): CfoInsight {
  const diffs: Array<{ key: keyof StartupAssumptions; label: string; pct: number; deltaText: string }> = [];

  const pushDiff = (
    key: keyof StartupAssumptions,
    label: string,
    fmt: (v: number) => string,
  ) => {
    const delta = current[key] - baseline[key];
    if (Math.abs(delta) < 0.001) return;
    const pct = baseline[key] !== 0 ? Math.abs(delta / baseline[key]) : 1;
    const sign = delta > 0 ? '+' : '−';
    diffs.push({
      key,
      label,
      pct,
      deltaText: `${label} ${sign}${fmt(Math.abs(delta))}`,
    });
  };

  pushDiff('marketingSpend', 'marketing spend', (v) => formatCurrency(v, true));
  pushDiff('employeeExpenses', 'employee expenses', (v) => formatCurrency(v, true));
  pushDiff('productPricing', 'pricing', (v) => `$${Math.round(v)}`);
  pushDiff('newCustomersPerMonth', 'monthly acquisition', (v) => `${Math.round(v)} customers`);
  pushDiff('monthlyChurnPct', 'monthly churn', (v) => `${v.toFixed(1)} pts`);

  if (diffs.length === 0) {
    return {
      statusLabel: 'Baseline active',
      tone: 'neutral',
      scenarioTag: 'Original operating plan',
      whatChanged:
        'All five assumptions match the Northstar Labs baseline plan ($960k starting cash, 210 active customers, 84% gross margin).',
      affectedMetrics: ['Monthly burn', 'Break-even timing', 'Projected runway', '24-month cash reserve'],
      whyItMatters:
        'Under current unit economics, the startup reaches break-even before exhausting cash—leaving a narrow margin for unexpected spend increases or slower bookings.',
      investigateNext:
        'Try raising employee expenses or nudging churn up by 1–2 points to see how quickly cash pressure compresses your runway.',
    };
  }

  diffs.sort((a, b) => b.pct - a.pct);
  const primary = diffs[0];
  const changeList = diffs.slice(0, 3).map((d) => d.deltaText).join(', ');

  const endCashDelta = currentSim.endingCash24 - baselineSim.endingCash24;
  const burnDelta = currentSim.month1Burn - baselineSim.month1Burn;
  const runsOutOfCash = !currentSim.selfSustaining && currentSim.runwayMonths !== null && currentSim.runwayMonths <= 24;
  const fasterBreakEven =
    currentSim.breakEvenMonth !== null &&
    baselineSim.breakEvenMonth !== null &&
    currentSim.breakEvenMonth < baselineSim.breakEvenMonth;

  const affectedMetrics = [
    burnDelta !== 0
      ? `Net burn (${burnDelta > 0 ? '+' : '−'}${formatCurrency(Math.abs(burnDelta), true)}/mo)`
      : 'Net burn (steady)',
    `Break-even (${formatBreakEven(currentSim)})`,
    `Runway (${formatRunway(currentSim)})`,
    `24-mo cash (${endCashDelta >= 0 ? '+' : '−'}${formatCurrency(Math.abs(endCashDelta), true)})`,
  ];

  // Prioritize urgent cash exhaustion explanation
  if (runsOutOfCash) {
    return {
      statusLabel: 'Cash pressure',
      tone: 'risk',
      scenarioTag: 'Runway gap detected',
      whatChanged: `Modified ${changeList}.`,
      affectedMetrics,
      whyItMatters: `With these assumptions, cash drops below zero around month ${currentSim.runwayMonths?.toFixed(1)}—before monthly revenue catches up to fixed and operating costs.`,
      investigateNext:
        'Test phasing payroll additions later, improving retention by 1–1.5 points, or raising pricing to close the pre-break-even reserve gap.',
    };
  }

  if (primary.key === 'productPricing') {
    const up = current.productPricing > baseline.productPricing;
    return {
      statusLabel: up ? 'Margin uplift' : 'Price compression',
      tone: up ? 'positive' : 'caution',
      scenarioTag: up ? 'Pricing leverage' : 'Pricing sensitivity',
      whatChanged: `Adjusted ${changeList}.`,
      affectedMetrics,
      whyItMatters: up
        ? 'Higher ARPU compounds across your entire existing customer base immediately, pulling break-even forward with zero extra operating expense.'
        : 'Lower pricing requires noticeably stronger acquisition or lower churn just to maintain the same gross-profit dollar contribution per cohort.',
      investigateNext: up
        ? 'Validate whether conversion rates or churn shift when moving up-market—even small retention dips can offset pricing gains.'
        : 'Measure whether discounting actually accelerates new customer additions enough to recover lost margin inside 12 months.',
    };
  }

  if (primary.key === 'monthlyChurnPct') {
    const lower = current.monthlyChurnPct < baseline.monthlyChurnPct;
    return {
      statusLabel: lower ? 'Stronger compounding' : 'Retention drag',
      tone: lower ? 'positive' : 'risk',
      scenarioTag: lower ? 'Retention compounding' : 'Leaky bucket risk',
      whatChanged: `Adjusted ${changeList}.`,
      affectedMetrics,
      whyItMatters: lower
        ? 'Even modest churn reductions sharply raise steady-state customer count and lifetime value, extending cash stability without increasing ad spend.'
        : 'Elevated churn erodes revenue compounding every month, forcing acquisition spend to replace lost customers rather than fund net growth.',
      investigateNext: lower
        ? 'Identify which onboarding improvements drove retention and protect customer success capacity as acquisition scales.'
        : 'Segment churn by cohort age and plan tier to separate onboarding friction from product-value gaps before adding marketing spend.',
    };
  }

  if (primary.key === 'employeeExpenses') {
    const higher = current.employeeExpenses > baseline.employeeExpenses;
    return {
      statusLabel: higher ? 'Higher fixed burn' : 'Leaner structure',
      tone: higher ? 'caution' : 'positive',
      scenarioTag: higher ? 'Payroll commitment' : 'Burn discipline',
      whatChanged: `Adjusted ${changeList}.`,
      affectedMetrics,
      whyItMatters: higher
        ? 'Payroll adds recurring fixed commitment that raises the revenue threshold needed for break-even regardless of short-term bookings momentum.'
        : 'Lower recurring payroll reduces monthly burn immediately and creates more room to weather slower sales cycles.',
      investigateNext: higher
        ? 'Tie each new role to a measurable revenue, retention, or delivery milestone before locking in multi-quarter compensation costs.'
        : 'Confirm the leaner team can sustain current acquisition pace and customer retention targets.',
    };
  }

  if (primary.key === 'marketingSpend') {
    const higher = current.marketingSpend > baseline.marketingSpend;
    return {
      statusLabel: higher ? 'Growth trade-off' : 'Spend pullback',
      tone: endCashDelta >= 0 ? 'positive' : 'caution',
      scenarioTag: higher ? 'CAC efficiency test' : 'Capital preservation',
      whatChanged: `Adjusted ${changeList}.`,
      affectedMetrics,
      whyItMatters: higher
        ? `Estimated CAC shifts to ${formatCurrency(currentSim.cacEstimate)} per new customer. Additional spend only creates value if customer acquisition scales proportionally.`
        : 'Trimming marketing spend immediately lowers monthly burn, though slower top-of-funnel additions can push long-term revenue growth out.',
      investigateNext:
        'Check whether incremental marketing dollars maintain your target payback period and LTV:CAC ratio.',
    };
  }

  return {
    statusLabel: fasterBreakEven ? 'Faster break-even' : 'Scenario updated',
    tone: endCashDelta >= 0 ? 'positive' : 'caution',
    scenarioTag: 'Growth trajectory shift',
    whatChanged: `Adjusted ${changeList}.`,
    affectedMetrics,
    whyItMatters:
      endCashDelta >= 0
        ? `Higher acquisition compounds recurring revenue faster than expenses, lifting 24-month ending cash by ${formatCurrency(Math.abs(endCashDelta), true)}.`
        : 'Slower customer inflow delays the month recurring gross profit overtakes operating expenses, increasing cumulative cash drawn from reserves.',
    investigateNext:
      'Review channel capacity and sales cycle length to verify whether the assumed acquisition pace is sustainable quarter over quarter.',
  };
}
