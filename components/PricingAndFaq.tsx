"use client";

import { useState, type CSSProperties } from "react";
import type { PlanId } from "./HeroCheckout";

const delay = (d: number): CSSProperties => ({ "--d": d } as CSSProperties);

interface PricingAndFaqProps {
  onChoosePlan: (plan: PlanId) => void;
}

const COMPARISON_ROWS = [
  {
    feature: "Hedged expiry signals (Nifty, Sensex, Fin Nifty)",
    trial: true,
    premium: true,
  },
  { feature: "Live adjustment & exit updates", trial: true, premium: true },
  { feature: "Private Telegram channel", trial: true, premium: true },
  { feature: "Analyst’s pre-market view", trial: false, premium: true },
  { feature: "Post-market recap & daily summary", trial: false, premium: true },
  { feature: "Monthly P&L review & discussion", trial: false, premium: true },
  {
    feature: "Long-term investment research ideas",
    trial: false,
    premium: true,
  },
  { feature: "Live Q&A sessions", trial: false, premium: true },
  { feature: "Priority WhatsApp support", trial: false, premium: true },
];

const FAQ_ITEMS = [
  {
    q: "Why is the trial ₹99?",
    a: "It confirms you are serious and covers onboarding. You get 7 days of full hedged expiry signals, not a demo.",
  },
  {
    q: "Can I get my ₹99 back?",
    a: "Yes. If you are not satisfied within 7 days of starting the trial, you get a full ₹99 refund — no questions asked.",
  },
  {
    q: "What is the difference between the Trial and Premium Master?",
    a: "The ₹99 Trial gives you 7 days of hedged expiry signals, live adjustment/exit updates, and Telegram access. Premium Master adds the analyst's daily pre-market view, post-market recaps, monthly P&L review, long-term investment research ideas, live Q&A sessions, and priority WhatsApp support.",
  },
  {
    q: "Can I join Premium Master without taking the trial?",
    a: "Yes. You can select Premium (₹9,999/month) or Quarterly (₹21,000/3 months) directly in the plan selector and join right away.",
  },
  {
    q: "Why do I need ₹80,000 – ₹1 lakh?",
    a: "Option selling requires exchange margin. Even with a far-strike hedge that caps your loss and lowers margin, one hedged lot of Nifty or Sensex typically requires ₹80,000 – ₹1 lakh depending on strikes and your broker.",
  },
  {
    q: "How many lots should I trade?",
    a: "Every call is sized for 1 hedged lot (₹80k – ₹1 lakh). We recommend 2 hedged lots (around ₹2 lakh) so you can book one lot at Target 1 and trail the second, though 2 lots double both profit potential and loss.",
  },
  {
    q: "Can I sell without the hedge to save money?",
    a: "No. In fact, buying the far-strike hedge is what lowers the margin requirement and caps your maximum loss upfront. We never issue naked option selling calls.",
  },
  {
    q: "Will I be charged automatically after 7 days?",
    a: "No. There is no auto-debit on any plan. If you want to continue after the 7-day trial, you can upgrade manually whenever you are ready.",
  },
  {
    q: "I have only bought options so far. Can I join?",
    a: "Yes, provided you have ₹80,000+ for F&O margin and can place a 2-leg order (sell + hedge) with your broker. Your trial includes an onboarding call on placing 2-leg hedged orders.",
  },
  {
    q: "Are profits guaranteed?",
    a: "No. Investments and derivatives trading are subject to market risks. Option selling, even when hedged, can lead to losses up to the maximum loss of the position, and past performance does not guarantee future returns.",
  },
];

export function PricingAndFaq({ onChoosePlan }: PricingAndFaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {/* Pricing Section */}
      <section
        id="plans"
        className="scroll-mt-24 border-b border-slate-200 bg-white py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="reveal mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Try it for a week, or go straight to Premium.
            </h2>
            <p className="mt-2 text-base text-slate-600">
              No auto-debit on any plan. Upgrade from the trial whenever
              you&apos;re ready.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {/* Trial Week */}
            <div
              style={delay(0)}
              className="reveal flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-slate-950">
                    Trial Week
                  </h3>
                  <span className="rounded-full bg-slate-200 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-700">
                    SIGNALS ONLY
                  </span>
                </div>
                <p className="mt-4 font-mono text-3xl font-extrabold text-slate-950">
                  ₹99{" "}
                  <span className="font-sans text-sm font-medium text-slate-500">
                    / 7 days
                  </span>
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                  + 18% GST
                </p>

                <ul className="mt-6 space-y-2.5 text-sm text-slate-700">
                  <li className="flex items-center gap-2.5">
                    <span className="font-bold text-emerald-600">✓</span>
                    <span>Hedged expiry signals</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="font-bold text-emerald-600">✓</span>
                    <span>Live adjustment &amp; exit updates</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="font-bold text-emerald-600">✓</span>
                    <span>Telegram channel</span>
                  </li>
                  <li className="flex items-center gap-2.5 text-slate-400">
                    <span>✕</span>
                    <span>Pre-market view &amp; recaps</span>
                  </li>
                  <li className="flex items-center gap-2.5 text-slate-400">
                    <span>✕</span>
                    <span>Q&amp;A sessions</span>
                  </li>
                </ul>

                <p className="mt-5 rounded-lg bg-white px-3 py-2 text-xs font-medium text-slate-600 ring-1 ring-slate-200">
                  Not satisfied? Full ₹99 refund within 7 days, no questions
                  asked.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onChoosePlan("trial")}
                className="mt-6 w-full cursor-pointer rounded-xl border border-slate-900 bg-white px-4 py-3 text-sm font-bold text-slate-950 transition duration-200 hover:-translate-y-0.5 hover:bg-slate-900 hover:text-white hover:shadow-md active:scale-[0.98]"
              >
                Pay ₹99 &amp; Try
              </button>
            </div>

            {/* Premium Master */}
            <div
              style={delay(1)}
              className="reveal flex flex-col justify-between rounded-2xl border-2 border-emerald-600 bg-white p-6 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-slate-950">
                    Premium Master
                  </h3>
                  <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                    MOST POPULAR
                  </span>
                </div>
                <p className="mt-4 font-mono text-3xl font-extrabold text-slate-950">
                  ₹9,999{" "}
                  <span className="font-sans text-sm font-medium text-slate-500">
                    / month
                  </span>
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                  + 18% GST
                </p>

                <ul className="mt-6 space-y-2.5 text-sm text-slate-700">
                  {[
                    "Everything in the trial",
                    "Analyst's pre-market view, every trading day",
                    "Post-market recap & daily summary",
                    "Monthly P&L review & discussion",
                    "Long-term investment research ideas",
                    "Live Q&A sessions",
                    "Priority WhatsApp support",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="font-bold text-emerald-600">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onChoosePlan("premium")}
                className="btn-glow mt-6 w-full cursor-pointer rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700"
              >
                Join Premium Master
              </button>
            </div>

            {/* Premium Master Quarterly */}
            <div
              style={delay(2)}
              className="reveal flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-950 p-6 text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-white">
                    Premium Master · Quarterly
                  </h3>
                  <span className="rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-950">
                    BEST VALUE
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2 text-xs">
                  <span className="font-mono text-slate-400 line-through">
                    ₹29,997
                  </span>
                  <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-mono font-bold text-emerald-300">
                    SAVE ₹8,997
                  </span>
                </div>

                <p className="mt-1 font-mono text-3xl font-extrabold text-white">
                  ₹21,000{" "}
                  <span className="font-sans text-sm font-medium text-slate-400">
                    / 3 months
                  </span>
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-slate-400">
                  + 18% GST
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  Works out to ₹7,000 a month: 3 months of Premium Master for
                  the price of about 2.
                </p>

                <ul className="mt-6 space-y-2.5 text-sm text-slate-200">
                  {[
                    "Everything in Premium Master",
                    "3 full months of expiries",
                    "Price locked for the quarter",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="font-bold text-emerald-400">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onChoosePlan("quarterly")}
                className="btn-glow-amber mt-6 w-full cursor-pointer rounded-xl bg-amber-400 px-4 py-3 text-sm font-bold text-slate-950 hover:bg-amber-300"
              >
                Join Quarterly &amp; Save
              </button>
            </div>
          </div>

          {/* Trial vs Premium Master Comparison Table */}
          <div
            style={delay(1)}
            className="reveal mt-12 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
          >
            <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
              <h3 className="text-base font-bold text-slate-950">
                Trial vs Premium Master
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/50 text-xs font-bold uppercase tracking-wider text-slate-500">
                    <th className="px-6 py-3.5">Feature</th>
                    <th className="px-6 py-3.5 text-center">Trial ₹99</th>
                    <th className="px-6 py-3.5 text-center">Premium Master</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature} className="hover:bg-slate-50/60">
                      <td className="px-6 py-3.5 font-medium text-slate-800">
                        {row.feature}
                      </td>
                      <td className="px-6 py-3.5 text-center font-bold">
                        {row.trial ? (
                          <span className="text-emerald-600">✓</span>
                        ) : (
                          <span className="text-slate-300">✕</span>
                        )}
                      </td>
                      <td className="px-6 py-3.5 text-center font-bold">
                        {row.premium ? (
                          <span className="text-emerald-600">✓</span>
                        ) : (
                          <span className="text-slate-300">✕</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Questions (FAQ Accordion) */}
      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="reveal text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
            Questions
          </h2>

          <div
            style={delay(1)}
            className="reveal mt-6 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
          >
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-slate-900 transition hover:bg-slate-50 sm:px-6 sm:text-base"
                  >
                    <span>{item.q}</span>
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 font-mono text-sm font-bold text-slate-700">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm leading-relaxed text-slate-600 sm:px-6">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="relative overflow-hidden bg-slate-950 py-14 text-white sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.14),transparent_60%)]"
        />
        <div className="reveal relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            Sell options the hedged way.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            7 days of expiry-day signals for ₹99, full refund if not satisfied ·
            Minimum capital ₹80,000 – ₹1 lakh · Recommended ₹2 lakh (2 lots)
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onChoosePlan("trial")}
              className="btn-glow cursor-pointer rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-500"
            >
              Pay ₹99 &amp; Start Trial
            </button>
            <a
              href="#plans"
              className="rounded-xl border border-slate-700 bg-slate-900 px-6 py-3 text-sm font-bold text-white transition duration-200 hover:-translate-y-0.5 hover:border-emerald-400/60 hover:bg-slate-800 active:scale-[0.98]"
            >
              Join Premium Master
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
