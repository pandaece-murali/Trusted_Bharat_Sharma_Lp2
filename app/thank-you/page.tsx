import { Suspense } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PLANS, type PlanId } from "@/lib/plans";

async function ThankYouContent({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string; name?: string }>;
}) {
  const params = await searchParams;
  const planKey = (
    params.plan && params.plan in PLANS ? params.plan : "trial"
  ) as PlanId;
  const plan = PLANS[planKey];
  const subscriberName = params.name?.trim() || "Trader";

  return (
    <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 text-lg font-bold text-emerald-700">
        ✓
      </div>

      <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
        Welcome to KENVORA CAPITAL, {subscriberName}.
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
        Your registration for{" "}
        <span className="font-bold text-slate-900">
          {plan.planName} ({plan.priceDisplay})
        </span>{" "}
        has been received.
      </p>

      <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Next steps
        </h2>
        <ol className="mt-3 space-y-2.5 text-sm text-slate-700">
          <li className="flex items-start gap-2.5">
            <span className="font-mono font-bold text-emerald-700">1.</span>
            <span>
              Check your WhatsApp and email for your private Telegram channel
              invite link.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="font-mono font-bold text-emerald-700">2.</span>
            <span>
              Our team will reach out for your onboarding call on placing 2-leg
              hedged orders (sell + hedge) with your broker.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="font-mono font-bold text-emerald-700">3.</span>
            <span>
              Keep ₹80,000 – ₹1 lakh margin ready per hedged lot (₹2 lakh
              recommended for 2 lots).
            </span>
          </li>
        </ol>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-xl bg-slate-950 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-slate-800"
        >
          ← Back to KENVORA CAPITAL
        </Link>
        <a
          href="https://wa.me/66930192187"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-xl border border-emerald-600 bg-emerald-50 px-5 py-2.5 text-sm font-bold text-emerald-800 transition hover:bg-emerald-100"
        >
          WhatsApp: +66-930192187
        </a>
      </div>
    </div>
  );
}

export default function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string; name?: string }>;
}) {
  return (
    <>
      <Header />
      <main className="flex flex-1 items-center justify-center bg-slate-50 px-4 py-16 sm:px-6">
        <Suspense
          fallback={
            <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-500 shadow-sm">
              Loading your registration summary...
            </div>
          }
        >
          <ThankYouContent searchParams={searchParams} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
