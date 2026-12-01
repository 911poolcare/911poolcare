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
    spaOnly: 650,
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
      "Residential leak detection starts at $650 for a swimming pool or spa. Our Leak Detection Guarantee: if a qualifying residential pool is losing more than ½″ per day and we cannot locate the leak, you pay only the $120 service call fee.",
    guaranteeHeading: "Our Leak Detection Guarantee",
    residentialGuaranteeSummary:
      "If a qualifying residential pool is losing more than ½″ per day and we cannot locate the leak, you pay only the $120 service call fee.",
    residentialGuaranteeDetail:
      "We stand behind our leak detection services. If your residential swimming pool is losing more than ½ inch of water per day and we are unable to locate the leak, you will only be responsible for our $120 service call fee, provided the applicable leak detection requirements and conditions have been met. Pools losing ½ inch of water per day or less are subject to the full applicable leak detection fee, even if a leak cannot be located.",
    commercialNote:
      "Commercial leak detection does not include Our Leak Detection Guarantee.",
    partnerNote:
      "Pool company partners are not charged the $120 leak detection deposit on referred jobs.",
    coldWaterDiveFee: 150,
    coldWaterDiveHeading: "Cold Water Diving",
    coldWaterDiveNote:
      "When underwater diving is required and the pool water temperature is between 55°F and 70°F, an additional $150 cold water dive fee applies. Above 70°F, there is no cold water dive surcharge. For the safety of our technicians, we do not perform underwater diving when water temperatures are below 55°F. If underwater diagnostics are necessary, that portion of the leak detection may need to be scheduled when water temperatures are safe. This fee only applies when underwater diving is necessary — not for every colder-weather visit.",
    repairNote:
      "For leak detection and repair, the detection fee is listed above. The repair is a custom quote. Cost depends on variables such as whether the leak is in-ground, under concrete, depth, access, and more.",
    detectionWarrantyDays: 90,
    undergroundRepairWarrantyYears: 1,
    warrantiesHeading: "We Stand Behind Our Work",
    warrantiesSummary:
      "At 911 Pool Care, we take pride in providing professional leak detection and dependable repairs. Our services include a 90-day leak detection warranty and a one-year workmanship warranty on underground swimming pool plumbing repairs, subject to applicable warranty terms and conditions. Warranties are not active while invoices are past due.",
    warrantiesShortSummary:
      "90-day leak detection warranty · 1-year underground plumbing repair workmanship warranty (terms apply; not active while invoices are past due)",
    undergroundRepairWarrantySummary:
      "Underground swimming pool plumbing repairs include a one-year workmanship warranty, subject to applicable terms.",
    undergroundRepairWarrantyFaqAnswer:
      "Underground swimming pool plumbing repairs we complete carry a one-year workmanship warranty, subject to applicable terms and conditions. Leak detection itself includes a 90-day leak detection warranty. Warranties are not active while invoices are past due. Not every repair type receives a one-year warranty — ask during the repair quote for the coverage that applies to your job.",
    includedHeading: "What’s included in the detection fee",
    includedItems: [
      "Dye testing and pressure testing to locate leak sources",
      "Leaktronics and Anderson locating equipment — listening gear, pipe cameras, and electronic locating",
      "Water-loss check so you are not paying to chase evaporation",
      "A repair plan from the same team — we find it, then we fix it",
    ],
    includedNote:
      "This is a full locate with professional gear, not a search-only visit. Many repairs happen the same visit once the source is confirmed. Repair work is quoted separately after we know what we are fixing. Additional charges are supplemental to the applicable base leak detection price.",
    inFloorExamplesHeading: "In-floor cleaning system pricing examples",
    inFloorExamples: [
      { label: "System with 15 heads", value: "+$400" },
      { label: "System with 20 heads", value: "+$400" },
      { label: "System with 25 heads", value: "+$500" },
      { label: "System with 30 heads", value: "+$600" },
    ],
    inFloorExamplesNote:
      "These amounts are in addition to the base pool or pool-and-spa leak detection price.",
    faqAnswer:
      "Leak detection is $650 for a swimming pool only or a spa only, and $750 for a swimming pool and spa combination. Each additional pump is $150 (booster pumps are not counted). Each catch basin is an additional $150. In-floor cleaning systems are $400 for up to 20 heads tested, plus $20 for each additional head — for example, 15 or 20 heads is +$400, 25 heads is +$500, and 30 heads is +$600. A cold water dive is an additional $150 only when underwater diving is required and the water is 55°F to 70°F. Above 70°F there is no dive surcharge. Below 55°F we do not dive for technician safety. Commercial and oversized pools are custom quotes. For leak detection and repair, the repair is quoted separately based on location, access, and repair scope.",
    guaranteeFaqAnswer:
      "We stand behind our leak detection services. If your residential swimming pool is losing more than ½ inch of water per day and we are unable to locate the leak, you will only be responsible for our $120 service call fee, provided the applicable leak detection requirements and conditions have been met. Pools losing ½ inch of water per day or less are subject to the full applicable leak detection fee, even if a leak cannot be located. This guarantee applies to residential properties only — not commercial pools. Pool company partners are not charged the $120 deposit on referred leak detection jobs.",
    pricingLines: [
      {
        label: "Swimming pool only",
        value: "$650",
      },
      {
        label: "Spa only",
        value: "$650",
      },
      {
        label: "Swimming pool and spa combination",
        value: "$750",
      },
      {
        label: "Each additional pump",
        value: "+$150",
        note: "Booster pumps are not counted.",
      },
      {
        label: "Each catch basin",
        value: "+$150",
      },
      {
        label: "In-floor cleaning system (up to 20 heads)",
        value: "+$400",
        note: "$20 for each additional in-floor head beyond 20.",
      },
      {
        label: "Cold water dive, when required",
        value: "+$150",
      },
      {
        label: "Commercial / oversized pools",
        value: "Custom quote",
        note: "Usually from $750. Does not include Our Leak Detection Guarantee.",
      },
    ],
  },
  equipment: {
    diagnosticFee: 150,
    repairCredit: 50,
    pumpDiagnostic: {
      fee: 150,
      repairCredit: 50,
      summary:
        "Pool pump diagnostic: $150 — if you proceed with the recommended repair, a $50 credit applies toward the repair cost",
    },
    heaterDiagnostic: {
      fee: 150,
      repairCredit: 50,
      summary:
        "Pool heater diagnostic: $150 — if you proceed with the recommended repair, a $50 credit applies toward the repair cost",
    },
    automationDiagnostic: {
      fee: 150,
      repairCredit: 50,
      summary:
        "Pool automation diagnostic: $150 — if you proceed with the recommended repair, a $50 credit applies toward the repair cost",
    },
    diagnosticsHeading: "Professional Equipment Diagnostics — $150",
    diagnosticsSummary:
      "Our technicians will diagnose your equipment issue, explain their findings and recommend appropriate repair or replacement options. If you proceed with the recommended repair, a $50 credit will be applied toward your repair cost.",
    diagnosticsNote:
      "Parts, materials, and subsequent repairs are quoted separately. The $50 credit applies toward approved repair work — it is not a refund or discount on the diagnostic itself. A general service call is separate from a specialized equipment diagnostic.",
    generalServiceCall: {
      firstHour: 150,
      additionalHalfHour: 75,
      heading: "General Service Calls — $150",
      summary:
        "General service calls include the first hour of service. Additional labor is billed at $75 per half hour. Parts and materials are additional where applicable.",
      note: "A general service call does not automatically include a specialized pump, heater, or automation diagnostic.",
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
  if (serviceSlug === "pool-leak-detection") {
    return "Schedule Leak Detection";
  }
  if (serviceSlug === "pool-equipment-repair") {
    return "Schedule Equipment Repair";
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
    return `We serve homeowners ${area}. Standard equipment diagnostics are $${pricing.equipment.diagnosticFee}, with a $${pricing.equipment.repairCredit} credit toward approved repairs.`;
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
