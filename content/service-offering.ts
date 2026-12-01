/** Site positioning — single source of truth for marketing copy */
export const poolCareOffering = {
  /** SEO-focused H1 for homepage and local search */
  seoHeadline: "Pool leak detection & repair, equipment, renovations & inspections",
  headline: "We bring leaking, broken & aging pools back to life",
  subhead:
    "Pool leak detection & repair, equipment repair, renovations & inspections for residential, commercial & HOA properties.",
  tagline: "Central Texas Pool Leak Detection & Repair, Equipment, Renovation & Inspection",
  metaDescription:
    "Pool leak detection and repair, equipment repair, renovations, and certified inspections across Austin and Central Texas. 4.9★ on Google · 150+ reviews · TDLR RAIC #1545 · RAIL certified · veteran-owned. Call 512-947-2023.",
  primary: [
    {
      label: "Pool leak detection & repair",
      slug: "pool-leak-detection",
    },
    {
      label: "Pool equipment repair & replacement",
      slug: "pool-equipment-repair",
    },
    {
      label: "Pool renovations & replaster",
      slug: "pool-renovations",
    },
    {
      label: "Pool inspections",
      slug: "pool-inspections",
      note: "Certified inspections for buyers, sellers, and realtors.",
    },
  ],
  /** Inline list for sentences */
  inlineList:
    "leak detection and repair, equipment repair and replacement, pool renovations and replaster, and pool inspections",
  /** Services index / section heading — all four core services */
  servicesHeading:
    "Pool leak detection & repair · Equipment repair & replacement · Renovations & replaster · Pool inspections",
  servicesIndex: {
    title: "Pool Repair Services Austin TX",
    metaDescription:
      "Compare pool repair services in Austin & Central Texas — pool leak detection and repair, equipment repair, renovations, and certified inspections. 4.9★ rated. Call 512-947-2023.",
  },
  contact: {
    title: "Contact & Schedule Pool Service",
    metaDescription:
      "Book pool leak detection and repair, equipment repair, renovation, or inspection service in Central Texas. Call 512-947-2023 or submit our online form — we respond fast, often same day.",
  },
} as const;

export const primaryServiceSlugs = new Set(
  poolCareOffering.primary.map((s) => s.slug),
);
