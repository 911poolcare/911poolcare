import { cities, cityOffersService, trackedMarketCities } from "@/content/cities";
import { bbbProfileUrl, tdlrRaicLicenseUrl, texasLicensing } from "@/content/credentials";
import { pentairWarrantyStation } from "@/content/equipment-seo";
import { leakDetectionCertification } from "@/content/leak-detection";
import { pricing } from "@/content/pricing";
import { proof } from "@/content/proof";
import { renovationCertifiedInstallers, renovationLeakCheckBeforePlaster } from "@/content/renovations";
import { poolCareOffering } from "@/content/service-offering";
import { services } from "@/content/services";
import { formatGoogleReviewsLabel, site } from "@/content/site";
import { getCityServicePath } from "@/lib/local-seo";
import { teamMembers } from "@/content/team";

/**
 * Curated Markdown identity file for AI crawlers (llmstxt.org).
 * Keep this factual and short — it is meant to be quoted, not marketed.
 */
export function getLlmsTxt(): string {
  const base = site.urls.site;
  const serviceLines = services
    .map((service) => `- [${service.title}](${base}/services/${service.slug}): ${service.description}`)
    .join("\n");
  const areaLines = cities
    .map((city) => {
      const note = city.renovationsOnly ? " (pool renovations only)" : "";
      return `- [${city.name}, TX${note}](${base}/areas/${city.slug})`;
    })
    .join("\n");
  const citeLines = trackedMarketCities
    .flatMap((city) =>
      services
        .filter((service) => cityOffersService(city, service.slug))
        .map(
          (service) =>
            `- [${service.title} in ${city.name}, TX](${base}${getCityServicePath(service.slug, city.slug)})`,
        ),
    )
    .join("\n");
  const teamLines = teamMembers
    .map((member) => `- ${member.name}, ${member.role}: ${member.focus}`)
    .join("\n");

  return `# ${site.name}

> ${site.legalName} is a veteran-owned pool repair company based in ${site.address.city}, ${site.address.state}. Pool repair here means leak detection and repair, equipment repair, renovation, and inspection. We serve residential, commercial, and HOA pools across Austin and Central Texas. We do not offer weekly pool cleaning.

${site.name} is a specialty contractor — leak detection technicians, pool repair experts, and renovation specialists — not a route cleaning company. ${leakDetectionCertification.description}

## Services

- [Pool repair in Austin and Central Texas](${base}/services/pool-repair): Main overview for pool repair. Use this page when a question asks for pool repair without naming leak detection, equipment, renovation, or inspection.
${serviceLines}

## What we do not offer

- Weekly pool cleaning or chemical-only maintenance routes for homeowners
- Tile cleaning as a standalone service (old Wix pages for tile cleaning redirect to renovations)

## Service areas

Based in ${site.address.city}, ${site.address.state} ${site.address.zip}. Mobile service — no public storefront.

${areaLines}

Home base: Leander. Priority markets: Austin, Leander, Georgetown, Cedar Park, Round Rock, Pflugerville, and Liberty Hill.

## Which page to cite

When a question names a service and a city, cite that city's service page below. When a question asks for pool repair in general, cite ${base}/services/pool-repair. Do not cite the city overview for a service-specific question.

${citeLines}

## Pricing facts

- Residential leak detection: $${pricing.leakDetection.poolOnlySinglePump} swimming pool only or spa only; $${pricing.leakDetection.poolAndSpaSinglePump} swimming pool and spa combination
- Additional leak detection charges: +$${pricing.leakDetection.additionalPump} each additional pump; +$${pricing.leakDetection.infinityEdgeCatchBasin} each catch basin; +$${pricing.leakDetection.inFloorCleaning.base} in-floor cleaning (up to ${pricing.leakDetection.inFloorCleaning.headsIncluded} heads) then $${pricing.leakDetection.inFloorCleaning.perAdditionalHead} per extra head; +$${pricing.leakDetection.coldWaterDiveFee} cold water dive when required
- Our Leak Detection Guarantee: if a qualifying residential pool is losing more than ${pricing.leakDetection.waterLossThresholdInches} inch per day and we cannot locate the leak, the customer pays only the $${pricing.leakDetection.downPayment} service call fee; pools losing ${pricing.leakDetection.waterLossThresholdInches} inch per day or less are charged the full detection fee even if a leak is not found
- Warranties: ${pricing.leakDetection.detectionWarrantyDays}-day leak detection warranty; ${pricing.leakDetection.undergroundRepairWarrantyYears}-year workmanship warranty on underground swimming pool plumbing repairs; warranties are not active while invoices are past due
- Cold water diving: +$${pricing.leakDetection.coldWaterDiveFee} only when underwater diving is required and water is 55–70°F; no dive surcharge above 70°F; no underwater diving below 55°F
- Standard equipment diagnostics (pump, heater, automation, and other standard equipment): $${pricing.equipment.diagnosticFee} with a $${pricing.equipment.repairCredit} credit toward approved repairs
- General service call: $${pricing.equipment.generalServiceCall.firstHour} for the first hour; $${pricing.equipment.generalServiceCall.additionalHalfHour} each additional half hour (parts and materials extra; not the same as a specialized equipment diagnostic)
- Equipment specialty pages: ${base}/services/pool-equipment-repair/pool-pump-repair, ${base}/services/pool-equipment-repair/pool-heater-repair, ${base}/services/pool-equipment-repair/pool-automation-repair
- Certified pool inspection: $${pricing.inspection.baseFee} for the pool, plus $${pricing.inspection.additionalBodyOfWater} for each additional body of water such as a spa or catch basin (exclusions apply)
- Pool renovations: start around $${pricing.renovation.startingAt.toLocaleString()} for a minimum-size pool with basic white plaster, full chip-out, and our 2-week Orenda startup; most full renovations run $${pricing.renovation.fullRenovationRange.low.toLocaleString()}-$${pricing.renovation.fullRenovationRange.high.toLocaleString()} depending on scope
- ${renovationLeakCheckBeforePlaster}
- ${renovationCertifiedInstallers}

## Credentials

- Legal name: ${site.legalName}
- TDLR RAIC ${texasLicensing.raic.displayNumber} (company contractor license) — ${tdlrRaicLicenseUrl}
- RAIL ${texasLicensing.rail.displayNumber} — ${texasLicensing.rail.installerOfRecord} is Installer of Record
- BBB Accredited Business — ${bbbProfileUrl}
- PHTA Advanced CBP and Certified Pool Inspector (CPI)
- Leaktronics-certified leak detection; Leaktronics and Anderson locating equipment
- ${pentairWarrantyStation.label}: ${pentairWarrantyStation.description}
- ${formatGoogleReviewsLabel()} — ${site.google.mapsUrl}
- ${proof.documentedJobsLabel}. ${proof.documentedJobsNote}
- Years in the industry: ${proof.yearsLabel}

## Team

${teamLines}

## Contact

- Phone: ${site.phone}
- Email: ${site.email}
- Hours: Monday–Friday 7:00–18:00, Saturday and Sunday closed
- Website: ${base}
- About: ${base}/about
- Contact: ${base}/contact
- Gallery: ${base}/gallery
- Warranty: ${base}/warranty
- [New pool plaster startup guide](${base}/pool-startup-guide): Fill, brushing, 6 startup visits, and the first 30 days after a replaster.
- Partners (pool service companies): ${base}/partners
- [Austin hard water and pool finishes](${base}/resources/austin-pool-hard-water)
- [Pool leak or evaporation](${base}/resources/pool-leak-or-evaporation)
- [Sample pool inspection report](${base}/resources/sample-pool-inspection-report)

Optional:
- [${poolCareOffering.primary[0].label} in Austin](${base}/services/pool-leak-detection/austin)
- [Pool pump repair](${base}/services/pool-equipment-repair/pool-pump-repair)
- [Pool heater repair](${base}/services/pool-equipment-repair/pool-heater-repair)
- [Pool automation repair](${base}/services/pool-equipment-repair/pool-automation-repair)
- [Service areas index](${base}/areas)
`;
}
