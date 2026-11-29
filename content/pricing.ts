import { inspectionSeo } from "@/content/inspections";
import { site } from "@/content/site";

export const pricing = {
  renovation: {
    consultationLabel: "Free renovation consultation",
    consultationDescription:
      "Complimentary on-site consultations for pool renovation and replaster projects.",
    startingAt: 10000,
    fullRenovationRange: {
      low: 18000,
      high: 30000,
    },
    startingSummary:
      "Pool renovations start around $10,000 for a minimum-size pool with basic white plaster, a full chip-out of the old plaster, and our 2-week Orenda startup.",
    fullRenovationSummary:
      "Most full renovations — including tile, coping, and equipment upgrades — run $18,000 to $30,000 depending on scope.",
    includedHeading: "What our replaster scope typically includes",
    includedItems: [
      "Drain the pool and prep the work area",
      "Full chip-out of the old plaster down to the shotcrete shell",
      "Pressure-test the plumbing before plaster so active leaks are caught first",
      "Install the new plaster or selected finish",
      "Replace return fittings / eyeballs",
      "Replace drain covers",
      "2-week Orenda startup with 6 visits and startup chemicals",
    ],
    includedNote:
      "Final pricing depends on pool size, finish choice, tile, coping, equipment updates, access, and any leak or shell repairs discovered during prep.",
  },
  leakDetection: {
    poolOnlySinglePump: 650,
    poolAndSpaSinglePump: 750,
    additionalPump: 150,
    infinityEdgeCatchBasin: 150,
    inFloorCleaning: {
      base: 400,
      headsIncluded: 20,
      perAdditionalHead: 20,
    },
    commercialStartingAt: 750,
    downPayment: 120,
    waterLossThresholdInches: 0.5,
    summary:
      "Residential leak detection starts at $650 for a basic pool with a single pump — with a $120 down-payment guarantee when we can't locate the leak.",
    residentialGuaranteeSummary:
      "Residential pools losing over ½″ per day: if we can't locate the leak after on-site testing, you pay only the $120 down payment — not the full leak detection fee.",
    residentialGuaranteeDetail:
      "For residential pools losing more than ½ inch of water per day, we verify water loss on site before a full detection. If we cannot locate the leak, you pay only the $120 down payment — not the remainder of the leak detection service.",
    commercialNote:
      "Commercial leak detection does not include the residential down-payment guarantee.",
    partnerNote:
      "Pool company partners are not charged the $120 leak detection deposit on referred jobs.",
    coldWaterDiveFee: 150,
    coldWaterDiveNote:
      "Conditional. We measure the water temperature on site. From 55°F to 70°F, this fee applies. Above 70°F, it does not. Below 55°F, we cannot dive safely and will reschedule the dive until the water warms up. The rest of the detection can still go ahead.",
    repairNote:
      "For leak detection / repair, the detection fee is listed above. The repair is a custom quote. Cost depends on variables such as whether the leak is in-ground, under concrete, depth, access, and more.",
    includedHeading: "What’s included in the detection fee",
    includedItems: [
      "Dye testing and pressure testing to locate leak sources",
      "Leaktronics and Anderson locating equipment — listening gear, pipe cameras, and electronic locating",
      "Water-loss check so you are not paying to chase evaporation",
      "A repair plan from the same team — we find it, then we fix it",
    ],
    includedNote:
      "This is a full locate with professional gear, not a search-only visit. Many repairs happen the same visit once the source is confirmed. Repair work is quoted separately after we know what we are fixing.",
    faqAnswer:
      "Leak detection starts at $650 for a basic pool only with a single pump. Pool and spa with a single pump is $750. Each additional pump is $150 (booster pumps are not counted). Catch basins for infinity edge pools are an additional $150. In-floor cleaning systems start at $400 and include up to 20 in-floor heads tested — $20 for each additional head. A cold water dive is an additional $150 when the water is 55°F to 70°F — we check the temperature on site. Above 70°F, that charge does not apply. Below 55°F, we cannot dive safely and will reschedule the dive until the water warms up. Commercial pools start at $750 and are usually custom quotes. For leak detection / repair, the repair is quoted separately based on location, access, and repair scope.",
    guaranteeFaqAnswer:
      "For residential pools losing more than ½ inch of water per day, we verify water loss on site before a full detection. If we cannot locate the leak, you pay only the $120 down payment — not the remainder of the leak detection service. This guarantee applies to residential properties only — not commercial pools. Pool company partners are not charged the $120 deposit on referred leak detection jobs.",
    pricingLines: [
      {
        label: "Pool only (single pump)",
        value: "$650",
      },
      {
        label: "Pool and spa (single pump)",
        value: "$750",
      },
      {
        label: "Each additional pump",
        value: "+$150",
        note: "Booster pumps are not counted.",
      },
      {
        label: "Catch basin (infinity edge pools)",
        value: "+$150",
      },
      {
        label: "In-floor cleaning system",
        value: "From $400",
        note: "Includes up to 20 in-floor heads tested; $20 for each additional head.",
      },
      {
        label: "Commercial pools",
        value: "From $750",
        note: "Usually a custom quote. Does not include the residential down-payment guarantee.",
      },
    ],
  },
  equipment: {
    pumpDiagnostic: {
      fee: 120,
      repairCredit: 50,
      summary: "Pump diagnostic: $120 — includes a $50 credit toward repairs",
    },
    heaterDiagnostic: {
      fee: 150,
      repairCredit: 50,
      summary: "Heater diagnostic: $150 — includes a $50 credit toward repairs",
    },
  },
  inspection: {
    baseFee: 360,
    additionalBodyOfWater: 120,
    coldWaterAddOn: 150,
    onSiteHours: 2,
    summary:
      "$360 for a pool inspection, plus $120 for each additional body of water such as a spa or catch basin. Includes up to 2 hours on site, a written report, and photo documentation. Exclusions apply.",
    additionalBodySummary:
      "Each additional body of water — spa, catch basin, and similar — is $120.",
    coldWaterSummary:
      "Cold water add-on: +$150 when water temperature is below 70°F.",
  },
} as const;

export function getServiceCtaLabel(serviceSlug: string): string {
  if (serviceSlug === "pool-renovations") {
    return "Free Renovation Consultation";
  }
  if (serviceSlug === "pool-inspections") {
    return inspectionSeo.ctaLabel;
  }
  return "Request Service";
}

export function getServiceSchedulingNote(serviceSlug: string, cityName?: string): string {
  const area = cityName
    ? `throughout ${cityName} and nearby communities`
    : "across Central Texas";

  if (serviceSlug === "pool-renovations") {
    return `Based in ${site.address.city}, we offer free renovation consultations ${area}. We'll assess your pool, explain your options, and provide a clear plan — no pressure.`;
  }

  if (serviceSlug === "pool-equipment-repair") {
    return `We serve homeowners ${area}. Pump diagnostics are $${pricing.equipment.pumpDiagnostic.fee} and heater diagnostics are $${pricing.equipment.heaterDiagnostic.fee} — each includes a $${pricing.equipment.pumpDiagnostic.repairCredit} credit toward repairs when you approve the work.`;
  }

  if (serviceSlug === "pool-leak-detection") {
    return `${pricing.leakDetection.residentialGuaranteeSummary} We serve homeowners and realtors ${area}.`;
  }

  if (serviceSlug === "pool-inspections") {
    return cityName
      ? `Based in ${site.address.city}, we perform certified pool inspections throughout ${cityName} and nearby communities. Call ${site.phone} or request service to confirm availability.`
      : inspectionSeo.schedulingNote;
  }

  return `Based in ${site.address.city}, we respond quickly to service calls ${area}. Call or submit a request and we'll get you scheduled.`;
}
