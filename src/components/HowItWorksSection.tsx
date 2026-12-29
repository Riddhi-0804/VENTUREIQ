const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Enter financial data',
    description:
      'Add your cash balance, monthly revenue, and core operating expenses—or connect feeds once the workspace launches.',
    preview: (
      <div className="mt-6 rounded-xl bg-[#f6f8fa] border border-[#111318]/[0.07] p-4 space-y-2.5">
        <div className="flex items-center justify-between text-[12px]">
          <span className="text-[#5b6370]">Cash balance</span>
          <span
            className="font-medium text-[#111318] tabular-nums"
            style={{ fontFamily: 'var(--font-mono-card)' }}
          >
            $1,260,000
          </span>
        </div>
        <div className="h-[1px] bg-[#111318]/[0.06]" />
        <div className="flex items-center justify-between text-[12px]">
          <span className="text-[#5b6370]">Monthly inflow</span>
          <span
            className="font-medium text-[#111318] tabular-nums"
            style={{ fontFamily: 'var(--font-mono-card)' }}
          >
            $111,200
          </span>
        </div>
        <div className="h-[1px] bg-[#111318]/[0.06]" />
        <div className="flex items-center justify-between text-[12px]">
          <span className="text-[#5b6370]">Operating burn</span>
          <span
            className="font-medium text-[#2c4e7f] tabular-nums"
            style={{ fontFamily: 'var(--font-mono-card)' }}
          >
            $68,400
          </span>
        </div>
      </div>
    ),
  },
  {
    step: '02',
    title: 'Analyse and simulate',
    description:
      'Explore rolling runway curves, surface spending anomalies, and test growth or hiring choices across scenarios.',
    preview: (
      <div className="mt-6 rounded-xl bg-[#f6f8fa] border border-[#111318]/[0.07] p-4">
        <svg viewBox="0 0 240 68" fill="none" className="w-full h-[68px]" aria-hidden="true">
          <path
            d="M8 52 C56 48 104 38 156 26 C188 18 212 14 232 12"
            stroke="#2c4e7f"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M8 52 C56 50 104 48 156 44 C188 42 212 40 232 42"
            stroke="#b5becb"
            strokeWidth="1.6"
            strokeDasharray="4 4"
          />
          <circle cx="156" cy="26" r="4" fill="#ffffff" stroke="#2c4e7f" strokeWidth="2.2" />
        </svg>
        <div className="mt-2 flex items-center justify-between text-[11.5px] text-[#6b7280]">
          <span>Base scenario</span>
          <span className="text-[#2c4e7f] font-medium">Upside +4.1 mo</span>
        </div>
      </div>
    ),
  },
  {
    step: '03',
    title: 'Make smarter decisions',
    description:
      'Move forward with concise executive guidance, clearer hiring timing, and investor-ready numbers you trust.',
    preview: (
      <div className="mt-6 rounded-xl bg-[#14171d] text-white p-4 flex flex-col justify-between min-h-[106px]">
        <p className="text-[11px] font-medium text-[#E6C575] tracking-[0.04em]">
          Decision takeaway
        </p>
        <p className="mt-2 text-[13px] leading-snug text-[#e2e7ef]">
          Staggering 2 hires into Q2 preserves 18+ months of operating runway.
        </p>
      </div>
    ),
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-16 border-t border-[#111318]/[0.07] bg-white"
    >
      <div className="mx-auto max-w-[1220px] px-6 lg:px-10 py-24 lg:py-32">
        <div className="max-w-[600px]">
          <p className="text-[12.5px] font-medium tracking-[0.06em] text-[#2c4e7f]">
            How it works
          </p>
          <h2
            className="mt-3 text-[clamp(1.95rem,3.3vw,2.85rem)] font-semibold leading-[1.12] tracking-[-0.028em] text-[#111318]"
            style={{ textWrap: 'balance' }}
          >
            Three connected steps from raw inputs to confident action.
          </h2>
        </div>

        {/* Horizontal connected timeline (vertical stack on mobile) */}
        <div className="mt-16 relative">
          {/* Connecting hairline rail across desktop nodes */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-6 left-[calc(16.66%-16px)] right-[calc(16.66%-16px)] h-[1px] bg-gradient-to-r from-[#2c4e7f]/45 via-[#2c4e7f]/25 to-[#111318]/20"
          />
          {/* Mobile vertical connector */}
          <div
            aria-hidden="true"
            className="md:hidden absolute top-6 bottom-12 left-6 w-[1px] bg-[#111318]/12"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 lg:gap-12 relative z-10">
            {JOURNEY_STEPS.map((item) => (
              <div
                key={item.step}
                className="group relative pl-16 md:pl-0 flex flex-col justify-between"
              >
                <div>
                  <span
                    className="absolute left-0 top-0 md:relative inline-flex h-12 w-12 items-center justify-center rounded-full bg-white border border-[#111318]/15 group-hover:border-[#2c4e7f] text-[13px] font-semibold text-[#111318] group-hover:text-[#2c4e7f] shadow-[0_2px_10px_-4px_rgba(15,23,42,0.12)] transition-colors tabular-nums"
                    style={{ fontFamily: 'var(--font-mono-card)' }}
                  >
                    {item.step}
                  </span>

                  <h3 className="md:mt-6 text-[20px] font-semibold tracking-tight text-[#111318]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.64] text-[#525a67]">
                    {item.description}
                  </p>
                </div>

                {item.preview}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
