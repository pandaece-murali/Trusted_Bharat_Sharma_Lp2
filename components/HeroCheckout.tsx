"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { PLANS, type PlanId } from "@/lib/plans";

export type { PlanId };

const CAPITAL_OPTIONS = [
  "₹80,000 – ₹1 lakh",
  "₹1 lakh – ₹2 lakh",
  "₹2 lakh – ₹5 lakh (2 lots, recommended)",
  "Above ₹5 lakh",
  "Below ₹80,000",
];

const EXPERIENCE_OPTIONS = [
  "I mostly buy options",
  "I have tried option selling",
  "I sell / hedge regularly",
];

interface HeroCheckoutProps {
  selectedPlan: PlanId;
  onSelectPlan: (plan: PlanId) => void;
}

export function HeroCheckout({ selectedPlan, onSelectPlan }: HeroCheckoutProps) {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [capital, setCapital] = useState(CAPITAL_OPTIONS[0]);
  const [experience, setExperience] = useState(EXPERIENCE_OPTIONS[0]);
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const activePlan = PLANS[selectedPlan];

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (!fullName.trim() || !whatsapp.trim() || !email.trim()) {
      setError("Please fill in your full name, WhatsApp number, and email.");
      return;
    }

    if (!consent) {
      setError(
        "Please confirm the capital, terms, risk disclosure, and contact consent checkbox."
      );
      return;
    }

    const params = new URLSearchParams({
      plan: activePlan.id,
      name: fullName.trim(),
    });
    router.push(`/thank-you?${params.toString()}`);
  }

  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.14),transparent_48%),radial-gradient(circle_at_bottom_left,rgba(56,189,248,0.08),transparent_45%)]"
      />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:items-start lg:gap-12 lg:py-16">
        {/* Left Hero Column */}
        <div className="lg:col-span-7 lg:pt-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-emerald-300">
            For option sellers &amp; hedgers · Nifty · Sensex · Fin Nifty
          </div>

          <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
            Hedged option selling on expiry day. Defined risk on every trade.
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Ready-to-execute hedged positions for Nifty &amp; Sensex weekly
            expiries and Fin Nifty monthly expiry: sell legs, hedge legs,
            stop-loss and exit, sent live on Telegram.
          </p>

          {/* Key Capital & Trial Metrics */}
          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                TRIAL
              </p>
              <p className="mt-1 font-mono text-xl font-bold text-white">
                ₹99 / 7 days
              </p>
              <p className="mt-0.5 text-xs text-slate-400">
                Not satisfied? Full refund
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                MINIMUM CAPITAL
              </p>
              <p className="mt-1 font-mono text-xl font-bold text-white">
                ₹80k – ₹1 lakh
              </p>
              <p className="mt-0.5 text-xs text-slate-400">/ 1 hedged lot</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                RECOMMENDED
              </p>
              <p className="mt-1 font-mono text-xl font-bold text-white">
                ₹2 lakh
              </p>
              <p className="mt-0.5 text-xs text-slate-400">/ 2 hedged lots</p>
            </div>
          </div>

          {/* 4 Core Pillars */}
          <ul className="mt-7 grid grid-cols-1 gap-2.5 text-sm font-medium text-slate-200 sm:grid-cols-2">
            {[
              "Hedged positions only",
              "Max loss known upfront",
              "Lower margin with hedge",
              "Time decay on your side",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-xs font-bold text-emerald-400">
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7">
            <a
              href="#plans"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-400 transition-colors hover:text-emerald-300"
            >
              Want the full package? Skip the trial and join Premium Master →
            </a>
          </div>
        </div>

        {/* Right Interactive Checkout Card */}
        <div
          id="join"
          className="scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-2xl sm:p-6 lg:col-span-5"
        >
          <h2 className="text-lg font-bold tracking-tight text-slate-950">
            Choose your plan
          </h2>

          {/* Plan Selector Tabs */}
          <div
            role="tablist"
            aria-label="Subscription plans"
            className="mt-3 grid grid-cols-3 gap-1.5 rounded-xl bg-slate-100 p-1"
          >
            {(["trial", "premium", "quarterly"] as PlanId[]).map((id) => {
              const plan = PLANS[id];
              const isSelected = selectedPlan === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectPlan(id)}
                  className={`flex flex-col items-center rounded-lg px-2 py-2 text-center transition ${
                    isSelected
                      ? "bg-white text-slate-950 shadow-sm ring-1 ring-slate-200"
                      : "text-slate-600 hover:text-slate-950"
                  }`}
                >
                  <span className="text-xs font-semibold">{plan.tabLabel}</span>
                  <span className="font-mono text-sm font-bold text-emerald-700">
                    {plan.tabPrice}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-medium leading-relaxed text-emerald-900">
            {activePlan.description}
          </p>

          <form onSubmit={handleSubmit} className="mt-4 space-y-3.5" noValidate>
            <div>
              <label
                htmlFor="full-name"
                className="block text-xs font-semibold text-slate-700"
              >
                Full name
              </label>
              <input
                id="full-name"
                name="fullName"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                data-lpignore="true"
                className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="whatsapp"
                  className="block text-xs font-semibold text-slate-700"
                >
                  WhatsApp number
                </label>
                <input
                  id="whatsapp"
                  name="whatsapp"
                  type="tel"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  data-lpignore="true"
                  className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  data-lpignore="true"
                  className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="capital"
                className="block text-xs font-semibold text-slate-700"
              >
                Trading capital available for F&amp;O
              </label>
              <select
                id="capital"
                name="capital"
                value={capital}
                onChange={(e) => setCapital(e.target.value)}
                className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
              >
                {CAPITAL_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              {capital === "Below ₹80,000" && (
                <p className="mt-1.5 rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-[11px] leading-snug text-amber-900">
                  Note: 1 hedged lot of Nifty or Sensex typically needs ₹80,000 –
                  ₹1 lakh margin. With less capital you may not be able to place
                  the hedged legs.
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="experience"
                className="block text-xs font-semibold text-slate-700"
              >
                Your options experience
              </label>
              <select
                id="experience"
                name="experience"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
              >
                {EXPERIENCE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <label className="flex items-start gap-2.5 pt-1 text-xs leading-relaxed text-slate-600">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600"
              />
              <span>
                I have ₹80,000+ for F&amp;O, have read the terms and risk
                disclosure, and agree to be contacted on WhatsApp, call and
                email.
              </span>
            </label>

            {error && (
              <p
                role="alert"
                className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-800"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full cursor-pointer rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
            >
              {activePlan.ctaLabel}
            </button>

            <p className="text-center text-[11px] font-medium text-slate-500">
              Secure UPI / card payment via [PAYMENT GATEWAY]
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
