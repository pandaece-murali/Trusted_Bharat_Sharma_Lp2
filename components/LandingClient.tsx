"use client";

import { useState } from "react";
import { HeroCheckout, type PlanId } from "./HeroCheckout";
import { ServiceSections } from "./ServiceSections";
import { PricingAndFaq } from "./PricingAndFaq";
import { ScrollEffects } from "./ScrollEffects";
import { WhatsAppFloat } from "./WhatsAppFloat";

export function LandingClient() {
  const [selectedPlan, setSelectedPlan] = useState<PlanId>("trial");

  function handleChoosePlan(plan: PlanId) {
    setSelectedPlan(plan);
    const joinEl = document.getElementById("join");
    if (joinEl) {
      joinEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <main className="flex-1">
      <ScrollEffects />
      <HeroCheckout
        selectedPlan={selectedPlan}
        onSelectPlan={setSelectedPlan}
      />
      <ServiceSections />
      <PricingAndFaq onChoosePlan={handleChoosePlan} />
      <WhatsAppFloat />
    </main>
  );
}
