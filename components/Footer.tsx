"use client";

import { useState } from "react";
import Image from "next/image";

const POLICIES: Record<string, { title: string; body: string }> = {
  "Terms & Conditions": {
    title: "Terms & Conditions",
    body: "By subscribing to KENVORA CAPITAL ([REGISTERED NAME], SEBI Research Analyst Reg. No. [INH000XXXXXX]), you acknowledge that all research alerts and hedged option selling setups are for educational and informational purposes. Execution is solely at your discretion via your registered broker.",
  },
  "Privacy Policy": {
    title: "Privacy Policy",
    body: "We collect your name, WhatsApp number, email, capital bracket, and options experience solely for onboarding, compliance KYC/records, and delivering Telegram/WhatsApp service updates. We do not sell your personal data to third parties.",
  },
  "Refund Policy": {
    title: "Refund Policy",
    body: "For the 7-Day Trial (₹99), if you are not satisfied within 7 days of purchase, request a full ₹99 refund via WhatsApp or email ([EMAIL]) — no questions asked. Monthly and Quarterly Premium Master plans are non-refundable once the billing period begins, with no auto-debit on any plan.",
  },
  Disclosures: {
    title: "SEBI Research Analyst Disclosures",
    body: "Registration granted by SEBI, enlistment with RAASB and certification from NISM in no way guarantee performance of the intermediary or provide any assurance of returns to investors. Option selling, even when hedged, can lead to losses up to the maximum loss of the position.",
  },
  "Investor Charter": {
    title: "Investor Charter",
    body: "As a SEBI Registered Research Analyst ([INH000XXXXXX]), we adhere to the SEBI Investor Charter for Research Analysts, ensuring transparent conflict-of-interest disclosures, fair dealing, and timely grievance redressal.",
  },
  "Grievance Redressal": {
    title: "Grievance Redressal",
    body: "For any service or compliance grievance, contact our Principal / Compliance Officer: [NAME, EMAIL, PHONE] or write to Grievance: [EMAIL]. Unresolved complaints may be escalated to SEBI SCORES (https://scores.sebi.gov.in) or the ODR portal (https://smartodr.in).",
  },
};

export function Footer() {
  const [activePolicy, setActivePolicy] = useState<string | null>(null);

  return (
    <footer className="border-t border-slate-800 bg-slate-950 py-10 text-xs leading-relaxed text-slate-400">
      <div className="mx-auto max-w-6xl space-y-4 px-4 sm:px-6">
        <div className="flex items-center gap-3 pb-1">
          <Image
            src="/logo.png"
            alt="KENVORA CAPITAL logo"
            width={120}
            height={40}
            className="h-9 w-auto rounded-md object-cover"
          />
          <span className="text-sm font-extrabold tracking-wide text-white">
            KENVORA CAPITAL
          </span>
        </div>

        <p className="font-medium text-slate-300">
          [REGISTERED NAME] (KENVORA CAPITAL) · SEBI Research Analyst Reg. No.
          [INH000XXXXXX] · BSE Enlistment No. [XXXXX] · Principal / Compliance
          Officer: [NAME, EMAIL, PHONE] · Grievance: [EMAIL] · Address:
          [REGISTERED ADDRESS]
        </p>

        <div className="space-y-2 text-slate-400">
          <p>
            Investments in securities market are subject to market risks. Read
            all the related documents carefully before investing.
          </p>
          <p>
            Registration granted by SEBI, enlistment with RAASB and
            certification from NISM in no way guarantee performance of the
            intermediary or provide any assurance of returns to investors.
          </p>
          <p>
            Risk disclosure on derivatives: [paste the current SEBI-mandated
            F&amp;O risk disclosure here]. Option selling, even when hedged, can
            lead to losses up to the maximum loss of the position. Margin
            figures are indicative and vary by broker. Past performance does not
            guarantee future returns.
          </p>
          <p>
            Complaints:{" "}
            <a
              href="https://scores.sebi.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 underline underline-offset-2 hover:text-emerald-300"
            >
              SEBI SCORES (scores.sebi.gov.in)
            </a>{" "}
            and{" "}
            <a
              href="https://smartodr.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 underline underline-offset-2 hover:text-emerald-300"
            >
              ODR portal (smartodr.in)
            </a>
            .
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-5">
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {Object.keys(POLICIES).map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => setActivePolicy(label)}
                className="cursor-pointer font-medium text-slate-300 underline decoration-slate-700 underline-offset-2 transition hover:text-white hover:decoration-slate-400"
              >
                {label}
              </button>
            ))}
          </div>
          <p className="text-slate-500">
            © 2026 KENVORA CAPITAL. All rights reserved.
          </p>
        </div>
      </div>

      {/* Policy Modal */}
      {activePolicy && POLICIES[activePolicy] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
          onClick={() => setActivePolicy(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <h3
                id="policy-modal-title"
                className="text-lg font-bold text-slate-950"
              >
                {POLICIES[activePolicy].title}
              </h3>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                aria-label="Close modal"
                className="cursor-pointer rounded-lg px-2.5 py-1 text-sm font-bold text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                ✕
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {POLICIES[activePolicy].body}
            </p>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                className="cursor-pointer rounded-lg bg-slate-950 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
