import {
  leakDetectionCertification,
  leakDetectionEquipmentBrands,
  leakDetectionPhilosophy,
} from "@/content/leak-detection";
import {
  getCredentialById,
} from "@/content/credentials";
import {
  renovationFinishesIntro,
  renovationLeakCheckBeforePlaster,
} from "@/content/renovations";
import { poolEquipmentPhrase } from "@/content/equipment";
import { pricing } from "@/content/pricing";
import { poolCareOffering } from "@/content/service-offering";
import {
  formatServiceScopeDescriptionInline,
  getServiceAreasDisplay,
  site,
} from "@/content/site";

export const leakDetectionProcess = [
  {
    step: "1",
    title: "Visual inspection & dye testing",
    description:
      "We look at the pool running and not running — checking for wet spots, cracked or uneven patio areas, bubbles in return lines, and other clues that point to a possible leak.",
  },
  {
    step: "2",
    title: "Targeted dye testing",
    description:
      "We use dye testing in and around the pool to locate leaking pipes, lights, skimmers, and areas in the shell.",
  },
  {
    step: "3",
    title: "Pressure testing & electronic locating",
    description:
      "When needed, we pressure- and vacuum-test plumbing, then deploy both Leaktronics and Anderson leak detection systems — underwater hydrophones and listening devices in the pool, amplified listening outside the pool, pipe cameras, and locating devices — to pinpoint leaks under decks and in the ground.",
  },
  {
    step: "4",
    title: "Repair plan & options",
    description:
      "You get a precise plan for the best way to repair the leak — with options based on your budget and what's repairable.",
  },
] as const;

export const ourPromise = [
  {
    title: "Leaktronics & Anderson certified detection",
    description: `${leakDetectionCertification.description} ${leakDetectionPhilosophy}`,
  },
  {
    title: "Specialists — not a cleaning company",
    description:
      "We don't offer weekly pool cleaning. We focus on leak work, equipment, renovations, and inspections — and partner with pool service companies for specialist referrals.",
  },
  {
    title: "Fair residential leak detection pricing",
    description: `${pricing.leakDetection.guaranteeHeading}: ${pricing.leakDetection.residentialGuaranteeSummary}`,
  },
  {
    title: "Clear equipment diagnostics",
    description: `${site.raicLicensed.inline}. ${site.railCertified.description} Standard equipment diagnostics are $150, with a $50 credit toward approved repairs.`,
  },
  {
    title: "Free renovation consultations",
    description: pricing.renovation.consultationDescription,
  },
] as const;

export type FAQItem = {
  question: string;
  answer: string;
};

export const faqs: FAQItem[] = [
  {
    question: "What pool repair services do you offer?",
    answer: `We repair pools in Austin and Central Texas: ${poolCareOffering.inlineList}. We do not offer weekly pool cleaning.`,
  },
  {
    question: "Do you offer pool renovation and replastering?",
    answer:
      `Yes. We leak-check every pool before plaster, then replaster and remodel — ${renovationFinishesIntro.toLowerCase()} We also handle tile, coping, and full remodels with free on-site consultations for residential and commercial properties.`,
  },
  {
    question: "Do you leak-check a pool before replastering?",
    answer: renovationLeakCheckBeforePlaster,
  },
  {
    question: "What pool finishes do you install?",
    answer: `${renovationFinishesIntro} We'll help you choose the right surface for your pool's condition, budget, and how you use it.`,
  },
  {
    question: "Do you offer weekly pool cleaning or maintenance?",
    answer:
      "No — we don't offer weekly cleaning to homeowners. Our focus is leak detection and repair, pool equipment repair and replacement, pool renovations and replaster, and pool inspections when you need them.",
  },
  {
    question: "Do you work with pool cleaning companies?",
    answer:
      "Yes. Pool service companies partner with us for leak detection, pool equipment repair, renovations, and inspections. Partners get competitive pricing to resell our services, priority scheduling for referrals, and direct support when questions or issues come up — so you can better serve your customers without competing for weekly cleaning routes. Partner referrals are not charged the $120 leak detection deposit. Visit our Partners page or call us to get started.",
  },
  {
    question: "What pool equipment do you repair?",
    answer: `We repair and replace pumps, filters, heaters, automation and control systems, pool lights, timers, and related electrical work. We're a ${site.raicLicensed.inline}, with a ${site.railCertified.inline}.`,
  },
  {
    question: "Do you offer pool leak detection & repair in Austin?",
    answer:
      "Yes. Pool leak detection & repair in Austin and Central Texas is a core specialty. We locate the leak with Leaktronics and Anderson systems, then complete the repair — plumbing leaks under decks, shell and crack leaks, fittings, and equipment-pad leaks. Many repairs happen the same visit once the source is confirmed.",
  },
  {
    question: "How do I know if my pool has a leak?",
    answer:
      "Common signs include water level dropping faster than normal evaporation, rising water bills, soggy spots around the pool, air in the pump, or trouble keeping chemicals balanced. If your pool is losing more than ½ inch of water per day, it's time to schedule a professional leak evaluation.",
  },
  {
    question: "How much does leak detection cost?",
    answer: `${pricing.leakDetection.faqAnswer} ${pricing.leakDetection.includedNote}`,
  },
  {
    question: "What is your leak detection guarantee?",
    answer: pricing.leakDetection.guaranteeFaqAnswer,
  },
  {
    question: "How much does pool leak detection & repair cost?",
    answer: pricing.leakDetection.repairNote,
  },
  {
    question: "Are you Leaktronics certified for leak detection?",
    answer: `${leakDetectionCertification.description} ${leakDetectionEquipmentBrands}`,
  },
  {
    question: "What is a Leakalyzer and why do you use it?",
    answer:
      "The Leakalyzer from Anderson Manufacturing measures water loss on site so we can confirm whether your pool is actually leaking — and how much — before committing to a full detection. Combined with Leaktronics and Anderson leak detection systems — dye testing, pressure testing, listening devices, pipe cameras, and locating gear — it keeps the process honest and data-driven, not guesswork.",
  },
  {
    question: "What does pool equipment diagnostic pricing look like?",
    answer: `${pricing.equipment.diagnosticsSummary} ${pricing.equipment.diagnosticsNote}`,
  },
  {
    question: "Do you offer free consultations?",
    answer:
      "We offer free on-site consultations for pool renovation and replaster projects. Leak detection, equipment diagnostics, and inspections are quoted based on the service — with clear pricing explained before we begin.",
  },
  {
    question: "What areas do you serve?",
    answer: `We serve ${getServiceAreasDisplay().replace(/ · /g, ", ")}, and surrounding Central Texas communities — with a growing focus on Austin and Georgetown. Horseshoe Bay is currently served for pool renovations only.`,
  },
  {
    question: "Are you BBB accredited?",
    answer: `${getCredentialById("bbb")?.description ?? ""} View our BBB Accredited Business profile on the Better Business Bureau website.`,
  },
  {
    question: "What is Advanced CBP certification?",
    answer: getCredentialById("cbp")?.description ?? "",
  },
  {
    question: "Are your pool inspectors certified?",
    answer: getCredentialById("cpi")?.description ?? "",
  },
  {
    question: "Are you licensed and insured?",
    answer: `Yes. ${site.name} is a ${site.raicLicensed.inline}, insured, and ${site.railCertified.inline}. We serve ${site.serviceScope.label.toLowerCase()} customers across Central Texas. Verify our RAIC license on the Texas Department of Licensing and Regulation website.`,
  },
  {
    question: "What is RAIC and RAIL licensing?",
    answer: `${site.raicLicensed.description} ${site.railCertified.description} Pool pumps, heaters, lights, and automation require properly licensed work in Texas — both at the company and installer level.`,
  },
  {
    question: "Do you serve commercial properties?",
    answer: `Yes. We serve residential and commercial customers — ${formatServiceScopeDescriptionInline()} Whether it's a backyard pool, HOA amenity, or commercial property, we handle leak detection, ${poolEquipmentPhrase()}, renovations, and inspections.`,
  },
];

const homepageFaqQuestions = [
  "What pool repair services do you offer?",
  "Do you offer weekly pool cleaning or maintenance?",
  "How do I know if my pool has a leak?",
  "How much does leak detection cost?",
  "What areas do you serve?",
  "Do you serve commercial properties?",
] as const;

export const homepageFaqs: FAQItem[] = homepageFaqQuestions.map((question) => {
  const item = faqs.find((faq) => faq.question === question);
  if (!item) {
    throw new Error(`Missing homepage FAQ: ${question}`);
  }
  return item;
});
