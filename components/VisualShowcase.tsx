const TICKER_ITEMS = [
  "NIFTY 50 WEEKLY EXPIRY",
  "SENSEX WEEKLY EXPIRY",
  "FIN NIFTY MONTHLY",
  "100% HEDGED POSITIONS",
  "DEFINED MAX LOSS",
  "2-LEG TELEGRAM ALERTS",
  "TIME DECAY ON YOUR SIDE",
  "NO NAKED SELLING",
];

const VISUAL_CARDS = [
  {
    tag: "THETA DECAY",
    title: "Expiry-Day Premium Decay",
    subtitle: "Fastest option decay in the final session",
    svg: (
      <svg viewBox="0 0 260 110" className="h-28 w-full" aria-hidden="true">
        <defs>
          <linearGradient id="vcTheta" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line x1="12" y1="92" x2="248" y2="92" stroke="#334155" strokeWidth="1" />
        <path
          d="M 18 22 C 95 26, 165 44, 242 88 L 242 92 L 18 92 Z"
          fill="url(#vcTheta)"
        />
        <path
          d="M 18 22 C 95 26, 165 44, 242 88"
          fill="none"
          stroke="#34D399"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="242" cy="88" r="4" fill="#34D399" />
        <text x="18" y="14" fill="#94A3B8" fontSize="9" fontFamily="monospace">
          9:15 AM
        </text>
        <text x="196" y="14" fill="#6EE7B7" fontSize="9" fontFamily="monospace">
          3:15 PM
        </text>
      </svg>
    ),
  },
  {
    tag: "2-LEG HEDGE",
    title: "Capped-Risk Spread",
    subtitle: "Sell near strike + buy far strike hedge",
    svg: (
      <svg viewBox="0 0 260 110" className="h-28 w-full" aria-hidden="true">
        <line
          x1="12"
          y1="56"
          x2="248"
          y2="56"
          stroke="#475569"
          strokeDasharray="4 4"
          strokeWidth="1"
        />
        <path
          d="M 18 82 L 86 82 L 122 26 L 242 26"
          fill="none"
          stroke="#10B981"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="86" cy="82" r="3.5" fill="#FB7185" />
        <circle cx="122" cy="26" r="3.5" fill="#34D399" />
        <text x="18" y="98" fill="#FDA4AF" fontSize="9" fontFamily="monospace">
          Hedge Cap
        </text>
        <text x="150" y="18" fill="#6EE7B7" fontSize="9" fontFamily="monospace">
          Credit Zone
        </text>
      </svg>
    ),
  },
  {
    tag: "TELEGRAM LIVE",
    title: "Pre-Market to Exit",
    subtitle: "Clear legs, SL, max loss & adjustments",
    svg: (
      <svg viewBox="0 0 260 110" className="h-28 w-full" aria-hidden="true">
        {[
          { x: 24, y: 24, w: 150, c: "#1E293B", accent: "#34D399", label: "ENTRY: 2-LEG SPREAD" },
          { x: 54, y: 50, w: 165, c: "#1E293B", accent: "#FBBF24", label: "ADJUST / TRAIL SL" },
          { x: 84, y: 76, w: 150, c: "#064E3B", accent: "#6EE7B7", label: "BOOK & EXIT RECAP" },
        ].map((row) => (
          <g key={row.label}>
            <rect
              x={row.x}
              y={row.y}
              width={row.w}
              height="20"
              rx="6"
              fill={row.c}
              stroke={row.accent}
              strokeOpacity="0.45"
            />
            <circle cx={row.x + 12} cy={row.y + 10} r="3" fill={row.accent} />
            <text
              x={row.x + 22}
              y={row.y + 13}
              fill="#E2E8F0"
              fontSize="8.5"
              fontFamily="monospace"
            >
              {row.label}
            </text>
          </g>
        ))}
      </svg>
    ),
  },
  {
    tag: "2 LOTS · ₹2L",
    title: "Scale & Trail Smarter",
    subtitle: "Book Lot 1 at Target 1, trail Lot 2",
    svg: (
      <svg viewBox="0 0 260 110" className="h-28 w-full" aria-hidden="true">
        {[
          { x: 28, y: 54, h: 38, c: "#334155", lbl: "1L" },
          { x: 76, y: 38, h: 54, c: "#059669", lbl: "T1" },
          { x: 124, y: 46, h: 46, c: "#10B981", lbl: "ADJ" },
          { x: 172, y: 24, h: 68, c: "#34D399", lbl: "T2" },
          { x: 214, y: 18, h: 74, c: "#FBBF24", lbl: "2L" },
        ].map((bar) => (
          <g key={bar.lbl}>
            <rect
              x={bar.x}
              y={bar.y}
              width="24"
              height={bar.h}
              rx="5"
              fill={bar.c}
            />
            <text
              x={bar.x + 12}
              y={104}
              textAnchor="middle"
              fill="#94A3B8"
              fontSize="8.5"
              fontFamily="monospace"
            >
              {bar.lbl}
            </text>
          </g>
        ))}
      </svg>
    ),
  },
];

export function TickerMarquee() {
  return (
    <div className="overflow-hidden border-b border-slate-800 bg-slate-950 py-3 text-white">
      <div className="animate-marquee items-center gap-8">
        {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex shrink-0 items-center gap-2.5 font-mono text-xs font-semibold tracking-wider text-slate-300"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>{item}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function VisualScrollingGallery() {
  return (
    <section className="overflow-hidden border-b border-slate-200 bg-slate-950 py-14 text-white sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="reveal flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-400">
              VISUAL PLAYBOOK
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              How the hedged expiry edge works
            </h2>
          </div>
          <p className="text-xs font-medium text-slate-400">
            Hover any card to pause · Defined-risk option selling
          </p>
        </div>
      </div>

      <div className="mt-8 overflow-hidden">
        <div className="animate-marquee-slow gap-5 px-4">
          {[...VISUAL_CARDS, ...VISUAL_CARDS].map((card, idx) => (
            <div
              key={`${card.tag}-${idx}`}
              className="w-[290px] shrink-0 rounded-2xl border border-slate-800 bg-slate-900/90 p-5 shadow-lg transition duration-300 hover:-translate-y-1 hover:border-emerald-500/50 sm:w-[320px]"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-emerald-300">
                  {card.tag}
                </span>
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
              </div>
              <h3 className="mt-3 text-base font-bold text-white">
                {card.title}
              </h3>
              <p className="mt-1 text-xs text-slate-400">{card.subtitle}</p>
              <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/90 p-2.5">
                {card.svg}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
