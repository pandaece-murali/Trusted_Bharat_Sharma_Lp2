import { NextResponse } from "next/server";
import { PLANS, type PlanId } from "@/lib/plans";

interface LeadPayload {
  fullName?: string;
  whatsapp?: string;
  email?: string;
  capital?: string;
  experience?: string;
  plan?: string;
  consent?: boolean;
}

function splitName(fullName: string): { firstName: string; lastName: string } {
  const parts = fullName.trim().split(/\s+/);
  const firstName = parts[0] || "";
  const lastName = parts.slice(1).join(" ");
  return { firstName, lastName };
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as LeadPayload;

    const fullName = body.fullName?.trim() || "";
    const whatsapp = body.whatsapp?.trim() || "";
    const email = body.email?.trim() || "";
    const capital = body.capital?.trim() || "";
    const experience = body.experience?.trim() || "";
    const planKey = (
      body.plan && body.plan in PLANS ? body.plan : "trial"
    ) as PlanId;
    const plan = PLANS[planKey];

    if (!fullName || !whatsapp || !email || !body.consent) {
      return NextResponse.json(
        { ok: false, error: "Missing required lead fields or consent." },
        { status: 400 }
      );
    }

    const { firstName, lastName } = splitName(fullName);
    const ghlWebhookUrl = process.env.GHL_WEBHOOK_URL?.trim();
    const ghlApiKey = process.env.GHL_API_KEY?.trim();
    const ghlLocationId = process.env.GHL_LOCATION_ID?.trim();

    if (ghlWebhookUrl) {
      const webhookRes = await fetch(ghlWebhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(8000),
        body: JSON.stringify({
          fullName,
          firstName,
          lastName,
          phone: whatsapp,
          whatsapp,
          email,
          capital,
          experience,
          plan: plan.id,
          planName: plan.planName,
          planPrice: plan.priceDisplay,
          plan_takenintersted: `${plan.planName} (${plan.priceDisplay})`,
          trading_capital_available_for_fo: capital,
          your_options_experience: experience,
          consent: Boolean(body.consent),
          source: "KENVORA CAPITAL - Phd Option Trader LP",
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!webhookRes.ok) {
        const errText = await webhookRes.text().catch(() => "");
        console.error("GHL webhook failed:", webhookRes.status, errText);
        return NextResponse.json(
          { ok: false, error: "Failed to save lead to GoHighLevel webhook." },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, savedToGhl: true, method: "webhook" });
    }

    if (ghlApiKey && ghlLocationId) {
      const apiRes = await fetch(
        "https://services.leadconnectorhq.com/contacts/upsert",
        {
          method: "POST",
          signal: AbortSignal.timeout(8000),
          headers: {
            Authorization: `Bearer ${ghlApiKey}`,
            Version: "2021-07-28",
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            locationId: ghlLocationId,
            firstName,
            lastName,
            name: fullName,
            email,
            phone: whatsapp,
            source: "KENVORA CAPITAL - Phd Option Trader LP",
            tags: [
              "kenvora-capital",
              "phd-option-trader",
              `plan-${plan.id}`,
            ],
            customFields: [
              { key: "plan_takenintersted", field_value: `${plan.planName} (${plan.priceDisplay})` },
              ...(capital
                ? [{ key: "trading_capital_available_for_fo", field_value: capital }]
                : []),
              ...(experience
                ? [{ key: "your_options_experience", field_value: experience }]
                : []),
            ],
          }),
        }
      );

      if (!apiRes.ok) {
        const errText = await apiRes.text().catch(() => "");
        console.error("GHL API upsert failed:", apiRes.status, errText);
        return NextResponse.json(
          { ok: false, error: "Failed to save contact to GoHighLevel." },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, savedToGhl: true, method: "api" });
    }

    console.warn(
      "GHL_WEBHOOK_URL or GHL_API_KEY + GHL_LOCATION_ID not configured. Lead received:",
      { fullName, email, plan: plan.id }
    );
    return NextResponse.json({
      ok: true,
      savedToGhl: false,
      message: "GHL credentials not configured yet.",
    });
  } catch (error) {
    console.error("Lead submission error:", error);
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
