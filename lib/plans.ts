export type PlanId = "trial" | "premium" | "quarterly";

export const PLANS: Record<
  PlanId,
  {
    id: PlanId;
    tabLabel: string;
    tabPrice: string;
    description: string;
    ctaLabel: string;
    planName: string;
    priceDisplay: string;
    paymentUrl: string;
  }
> = {
  trial: {
    id: "trial",
    tabLabel: "Trial",
    tabPrice: "₹99",
    description:
      "7 days · signals only · Not satisfied? Full ₹99 refund within 7 days, no questions asked.",
    ctaLabel: "Pay ₹99 & Start Trial",
    planName: "Trial Week (7 Days)",
    priceDisplay: "₹99",
    paymentUrl: "https://walee.courses.store/930479",
  },
  premium: {
    id: "premium",
    tabLabel: "Premium",
    tabPrice: "₹9,999",
    description:
      "1 month · Full Premium Master: pre-market view, daily recaps, monthly P&L review & live Q&A.",
    ctaLabel: "Pay ₹9,999 & Join Premium",
    planName: "Premium Master (Monthly)",
    priceDisplay: "₹9,999",
    paymentUrl: "https://walee.courses.store/930583",
  },
  quarterly: {
    id: "quarterly",
    tabLabel: "Quarterly",
    tabPrice: "₹21,000",
    description:
      "3 months · Save ₹8,997 (₹7,000/mo) · Full Premium Master access with price locked for the quarter.",
    ctaLabel: "Pay ₹21,000 & Join Quarterly",
    planName: "Premium Master · Quarterly",
    priceDisplay: "₹21,000",
    paymentUrl: "https://walee.courses.store/930584",
  },
};
