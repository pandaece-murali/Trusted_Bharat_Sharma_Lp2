"use client";

import { useState, useEffect, useSyncExternalStore, FormEvent } from "react";

const emptySubscribe = () => () => {};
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
  const [submitting, setSubmitting] = useState(false);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    router.prefetch("/thank-you");
  }, [router]);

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

    setSubmitting(true);

    // Send lead to GoHighLevel in the background with keepalive so navigation is instant
    void fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        fullName: fullName.trim(),
        whatsapp: whatsapp.trim(),
        email: email.trim(),
        capital,
        experience,
        plan: activePlan.id,
        consent,
      }),
    }).catch(() => {});

    const params = new URLSearchParams({
      plan: activePlan.id,
    });
    router.push(`/thank-you?${params.toString()}`);
  }

  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.16),transparent_48%),radial-gradient(circle_at_bottom_left,rgba(56,189,248,0.09),transparent_45%)]"
      />

      {/* Animated SVG Candlestick & Hedged Channel Backdrop */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 520"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.16]"
      >
        <defs>
          <linearGradient id="heroCurveGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#34D399" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#FBBF24" stopOpacity="0.4" />
          </linearGradient>
        </defs>
        {/* Subtle horizontal grid */}
        <g stroke="#334155" strokeWidth="1" strokeDasharray="4 6" opacity="0.5">
          <line x1="0" y1="130" x2="1200" y2="130" />
          <line x1="0" y1="260" x2="1200" y2="260" />
          <line x1="0" y1="390" x2="1200" y2="390" />
        </g>
        {/* Rising candlestick silhouettes */}
        <g className="float-slow" opacity="0.75">
          {[
            { x: 60, y: 370, h: 46, c: "#10B981" },
            { x: 130, y: 350, h: 38, c: "#334155" },
            { x: 200, y: 325, h: 52, c: "#10B981" },
            { x: 270, y: 340, h: 34, c: "#334155" },
            { x: 340, y: 295, h: 58, c: "#10B981" },
            { x: 410, y: 275, h: 48, c: "#10B981" },
            { x: 480, y: 288, h: 36, c: "#334155" },
            { x: 550, y: 245, h: 54, c: "#10B981" },
            { x: 620, y: 225, h: 50, c: "#10B981" },
          ].map((bar) => (
            <g key={bar.x}>
              <line
                x1={bar.x + 9}
                y1={bar.y - 16}
                x2={bar.x + 9}
                y2={bar.y + bar.h + 16}
                stroke={bar.c}
                strokeWidth="2"
              />
              <rect
                x={bar.x}
                y={bar.y}
                width="18"
                height={bar.h}
                rx="4"
                fill={bar.c}
              />
            </g>
          ))}
        </g>
        {/* Trend curve */}
        <path
          d="M 40 410 C 200 375, 340 310, 520 265 C 720 215, 920 185, 1160 110"
          fill="none"
          stroke="url(#heroCurveGrad)"
          strokeWidth="2.5"
        />
      </svg>

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:items-start lg:gap-12 lg:py-16">
        {/* Left Hero Column */}
        <div className="hero-enter lg:col-span-7 lg:pt-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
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
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-400 transition-colors hover:text-emerald-300"
            >
              <span>Want the full package? Skip the trial and join Premium Master</span>
              <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>
        </div>

        {/* Right Interactive Checkout Card */}
        <div
          id="join"
          className="hero-enter-delay scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-2xl sm:p-6 lg:col-span-5"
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

          {!mounted ? (
            <div className="mt-4 space-y-3.5" aria-hidden="true">
              <div className="h-[62px] rounded-lg bg-slate-100" />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="h-[62px] rounded-lg bg-slate-100" />
                <div className="h-[62px] rounded-lg bg-slate-100" />
              </div>
              <div className="h-[62px] rounded-lg bg-slate-100" />
              <div className="h-[62px] rounded-lg bg-slate-100" />
              <div className="h-[44px] rounded-xl bg-emerald-600/80" />
            </div>
          ) : (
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
              disabled={submitting}
              className="btn-glow w-full cursor-pointer rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Submitting..." : activePlan.ctaLabel}
            </button>

            <p className="text-center text-[11px] font-medium text-slate-500">
              Secure UPI / card payment via Razorpay
            </p>
          </form>
          )}
        </div>
      </div>

      {/* Scroll-down mouse cue */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative hidden pb-5 lg:flex lg:justify-center"
      >
        <div className="flex h-9 w-5 justify-center rounded-full border border-slate-600/80 pt-1.5">
          <span className="scroll-cue-dot h-2 w-1 rounded-full bg-emerald-400" />
        </div>
      </div>
    </section>
  );
}
