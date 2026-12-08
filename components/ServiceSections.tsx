export function ServiceSections() {
  return (
    <>
      {/* Is this service for you? */}
      <section className="border-b border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Is this service for you?
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {/* Yes */}
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-6 sm:p-7">
              <h3 className="text-base font-bold text-emerald-950">
                Yes, if you…
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-800">
                {[
                  "Have ₹80,000 – ₹1 lakh or more for F&O trading",
                  "Want steady, rule-based trades over lottery-style buying",
                  "Can place a 2-leg order (sell + hedge) with your broker",
                  "Are available on expiry days during market hours",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Not for you */}
            <div className="rounded-2xl border border-rose-200 bg-rose-50/40 p-6 sm:p-7">
              <h3 className="text-base font-bold text-rose-950">
                Not for you, if you…
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-800">
                {[
                  "Want to start with ₹10,000 – ₹20,000",
                  "Are looking for “double your money” calls",
                  "Want to sell naked options without a hedge",
                  "Can't follow a stop-loss when it hits",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose-600 text-xs font-bold text-white">
                      ✕
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why ₹80,000 – ₹1 lakh? + How 1 Hedged Lot Works */}
      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Why ₹80,000 – ₹1 lakh?
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-700">
              <p>
                Option selling needs margin. With a hedge (buying a far strike
                against the one you sell), one lot of Nifty or Sensex needs
                roughly ₹80,000 – ₹1 lakh in your account, depending on strikes
                and your broker.
              </p>
              <p>
                Every call we send is sized for one hedged lot. With less
                capital you&apos;d be forced to skip trades or take positions
                without a hedge, and that&apos;s exactly what we don&apos;t
                want.
              </p>
            </div>

            <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50/70 p-5">
              <h3 className="text-sm font-bold text-amber-950">
                Our advice: trade 2 hedged lots with about ₹2 lakh
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-amber-900">
                With 2 lots you can book one lot at Target 1 and trail the
                second for a bigger move, and you have room to adjust when the
                market shifts. 1 lot works, but you must exit all-or-nothing.
                Remember: 2 lots double both the profit potential and the loss.
              </p>
            </div>
          </div>

          {/* Visual 1 Hedged Lot Diagram */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                HOW 1 HEDGED LOT WORKS
              </p>

              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5">
                  <div>
                    <span className="inline-block rounded bg-rose-100 px-2 py-0.5 font-mono text-[11px] font-bold text-rose-800">
                      LEG 1 · SELL
                    </span>
                    <p className="mt-1 text-sm font-bold text-slate-900">
                      SELL near strike
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-slate-700">
                    Collect premium
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50/60 px-4 py-3.5">
                  <div>
                    <span className="inline-block rounded bg-emerald-100 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-800">
                      LEG 2 · BUY
                    </span>
                    <p className="mt-1 text-sm font-bold text-slate-900">
                      BUY far strike
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-emerald-800">
                    Caps the loss
                  </span>
                </div>

                <div className="rounded-xl bg-slate-950 px-4 py-4 text-white">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-slate-300">
                      Margin needed (approx.)
                    </span>
                    <span className="font-mono text-lg font-bold text-emerald-400">
                      ₹80k – ₹1 lakh
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-slate-500">
                Exact margin varies with strikes, lot size and broker. Check
                your broker&apos;s margin calculator.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Every expiry, covered */}
      <section className="border-b border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Every expiry, covered
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Expiry day is when time decay is fastest, which is exactly when
              sellers have the edge.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                tag: "WEEKLY · NSE",
                title: "Nifty 50",
                desc: "Hedged selling every weekly expiry, plus monthly expiry setups.",
              },
              {
                tag: "WEEKLY · BSE",
                title: "Sensex",
                desc: "A second expiry day every week for hedged positions.",
              },
              {
                tag: "MONTHLY · NSE",
                title: "Fin Nifty",
                desc: "Selective hedged trades on the monthly expiry.",
              },
              {
                tag: "WHEN IT FORMS",
                title: "Intraday setups",
                desc: "On other days, only when a clean setup appears. No forced calls.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition hover:border-slate-300 hover:bg-white"
              >
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                    {item.tag}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How an expiry day runs with us */}
      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
            How an expiry day runs with us
          </h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                time: "Before 9:00",
                title: "Analyst's pre-market view",
                badge: "PREMIUM",
                desc: "Key levels, range view and the strikes we plan to sell and hedge.",
              },
              {
                time: "Entry window",
                title: "Hedged position live",
                badge: null,
                desc: "Both legs, entry premium, stop-loss and max loss per lot.",
              },
              {
                time: "During trade",
                title: "Adjust or exit",
                badge: null,
                desc: "Shift, book or exit messages if the market moves against the position.",
              },
              {
                time: "After close",
                title: "Recap & summary",
                badge: "PREMIUM",
                desc: "Every position's result, profit or loss, explained and posted honestly.",
              },
            ].map((step, idx) => (
              <div
                key={step.title}
                className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-slate-500">
                    0{idx + 1} · {step.time}
                  </span>
                  {step.badge && (
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-800">
                      {step.badge}
                    </span>
                  )}
                </div>
                <h3 className="mt-3 text-base font-bold text-slate-950">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hedged expiry signal + What your ₹99 week includes */}
      <section className="border-b border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-start">
          {/* Signal Format Example */}
          <div className="lg:col-span-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">
                Hedged expiry signal
              </h2>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                Format example
              </span>
            </div>

            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 text-slate-100 shadow-lg">
              <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-5 py-3">
                <span className="font-mono text-xs font-semibold text-emerald-400">
                  NIFTY · Expiry today · Per lot (2 lots recommended)
                </span>
              </div>

              <div className="space-y-4 p-5">
                <div className="space-y-2 font-mono text-sm">
                  <div className="flex items-center justify-between rounded-lg bg-rose-500/10 px-3.5 py-2.5 text-rose-200">
                    <span className="font-bold">SELL [STRIKE] CE</span>
                    <span>@ [₹ ]</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-emerald-500/10 px-3.5 py-2.5 text-emerald-200">
                    <span className="font-bold">BUY [STRIKE] CE hedge</span>
                    <span>@ [₹ ]</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2.5 pt-1 text-center">
                  <div className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-2.5">
                    <p className="text-[11px] text-slate-400">Net credit</p>
                    <p className="mt-0.5 font-mono text-sm font-bold text-white">
                      [₹ ]
                    </p>
                  </div>
                  <div className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-2.5">
                    <p className="text-[11px] text-slate-400">Stop-loss</p>
                    <p className="mt-0.5 font-mono text-sm font-bold text-amber-300">
                      [₹ ]
                    </p>
                  </div>
                  <div className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-2.5">
                    <p className="text-[11px] text-slate-400">Max loss/lot</p>
                    <p className="mt-0.5 font-mono text-sm font-bold text-rose-300">
                      [₹ ]
                    </p>
                  </div>
                </div>

                <p className="border-t border-slate-800 pt-3 font-mono text-xs leading-relaxed text-slate-400">
                  Margin approx. [₹ ] · Rationale: [one-line reason] · Exit by:
                  [time]
                </p>
              </div>
            </div>
          </div>

          {/* What your ₹99 week includes */}
          <div className="lg:col-span-6">
            <h2 className="text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">
              What your ₹99 week includes
            </h2>

            <ul className="mt-4 space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-6">
              {[
                "All hedged expiry positions in your trial week",
                "Signals only: both legs, stop-loss, target & exit",
                "Live adjustment & exit updates",
                "Private Telegram channel + WhatsApp support",
                "Onboarding call on placing 2-leg hedged orders",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm font-medium text-slate-800"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              The analyst&apos;s pre-market view, daily recaps, monthly P&amp;L
              review and live Q&amp;A sessions are part of{" "}
              <a
                href="#plans"
                className="font-semibold text-emerald-700 underline decoration-emerald-700/30 underline-offset-2 hover:text-emerald-800"
              >
                Premium Master
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Credibility Strip */}
      <section className="border-b border-slate-200 bg-slate-950 py-10 text-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 text-center sm:px-6 lg:grid-cols-4">
          {[
            { value: "10+ yrs", label: "Teaching options & forex" },
            { value: "[XX,000+]", label: "Students trained" },
            { value: "100% hedged", label: "No naked selling calls" },
            { value: "SEBI RA", label: "Reg. No. [INH000XXXXXX]" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-mono text-2xl font-extrabold text-emerald-400 sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-slate-300 sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Our verified track record (PaRRVA) */}
      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
                PaRRVA verified
              </span>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                Our verified track record
              </h2>
              <p className="mt-1 text-base text-slate-600">
                Every call counted, wins and losses, verified independently by
                SEBI&apos;s PaRRVA.
              </p>
            </div>

            <a
              href="#parrva-report"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 shadow-xs transition hover:bg-slate-100"
            >
              View full PaRRVA report →
            </a>
          </div>

          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <p className="text-sm font-bold text-slate-900">
                Growth of model capital, all signals since [START MONTH]
              </p>
              <p className="font-mono text-xs text-slate-500">
                Period: [MONTH YEAR] – [MONTH YEAR]
              </p>
            </div>

            {/* Chart Placeholder */}
            <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-6">
              <p className="text-center text-xs font-medium text-slate-500">
                [Insert PaRRVA-verified growth chart here: monthly equity curve
                of all calls, from the PaRRVA report]
              </p>

              <div className="mt-4 h-36 w-full">
                <svg
                  viewBox="0 0 600 120"
                  className="h-full w-full text-emerald-600"
                  role="img"
                  aria-label="Placeholder PaRRVA monthly equity curve"
                >
                  <line
                    x1="0"
                    y1="95"
                    x2="600"
                    y2="95"
                    stroke="#CBD5E1"
                    strokeDasharray="4 4"
                  />
                  <line
                    x1="0"
                    y1="55"
                    x2="600"
                    y2="55"
                    stroke="#E2E8F0"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M 10 95 L 120 84 L 240 72 L 360 66 L 480 42 L 590 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeDasharray="6 4"
                  />
                </svg>
              </div>

              <div className="mt-2 flex justify-between font-mono text-[11px] text-slate-500">
                <span>[Month 1]</span>
                <span>[Month 3]</span>
                <span>[Month 6]</span>
                <span>[Month 9]</span>
                <span>[Month 12]</span>
              </div>
            </div>

            {/* 4 KPI Summary Cards */}
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { label: "Total return", value: "[X]%" },
                { label: "Max drawdown", value: "[X]%" },
                { label: "Win rate", value: "[X]%" },
                { label: "Total calls", value: "[N]" },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <p className="text-xs font-medium text-slate-500">
                    {kpi.label}
                  </p>
                  <p className="mt-1 font-mono text-xl font-bold text-slate-950">
                    {kpi.value}
                  </p>
                </div>
              ))}
            </div>

            <p
              id="parrva-report"
              className="mt-5 text-xs leading-relaxed text-slate-500"
            >
              Risk-return metrics verified by PaRRVA ([VERIFICATION ID]) and
              shown for all recommendations, not selected ones. Past performance
              is not indicative of future results. Returns are not guaranteed
              and losses are possible.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
