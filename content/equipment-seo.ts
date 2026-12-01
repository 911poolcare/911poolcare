import { pricing } from "@/content/pricing";
import { site } from "@/content/site";

export const equipmentRepairSlug = "pool-equipment-repair" as const;

export const equipmentSpecialtyPaths = {
  pump: "/services/pool-equipment-repair/pool-pump-repair",
  heater: "/services/pool-equipment-repair/pool-heater-repair",
  automation: "/services/pool-equipment-repair/pool-automation-repair",
} as const;

export const equipmentSeo = {
  titleAbsolute: "Pool Equipment Repair in Greater Austin | 911 Pool Care",
  title: "Pool Equipment Repair in Greater Austin",
  titleTemplate: (city: string) => `Pool Equipment Repair in ${city}, TX`,
  hubHeadline: "Professional Pool Equipment Repair & Replacement in Greater Austin",
  cityHeadline: (city: string) => `Pool Equipment Repair & Replacement in ${city}, TX`,
  hubMetaDescription:
    "Pool pump, heater or automation not working? Licensed pool equipment repair and replacement across Greater Austin. $150 diagnostics with a $50 repair credit.",
  ctaLabel: "Schedule Equipment Repair",
  keywords: [
    "pool equipment repair Austin",
    "pool pump repair Austin TX",
    "pool heater repair Austin",
    "pool automation repair Austin",
    "swimming pool equipment replacement Greater Austin",
  ],
} as const;

/** Verified Pentair relationship — warranty station for our own customers only */
export const pentairWarrantyStation = {
  label: "Pentair Warranty Station",
  shortSummary: "Pentair Warranty Station for our own customers",
  description:
    "911 Pool Care is a Pentair Warranty Station. We handle applicable Pentair warranty work for our own customers. We do not accept external warranty referrals assigned by Pentair.",
} as const;

export const equipmentTrustSignals = [
  {
    label: "Texas TDLR RAIC #1545",
    href: site.raicLicensed.verifyUrl,
    external: true,
  },
  {
    label: "RAIL-certified technician",
  },
  {
    label: pentairWarrantyStation.label,
  },
  {
    label: "Veteran-owned and operated",
  },
  {
    label: "Locally owned and operated",
  },
  {
    label: `${site.google.rating}★ Google · ${site.google.reviewCountLabel} reviews`,
    href: site.google.mapsUrl,
    external: true,
  },
  {
    label: "Licensed and insured",
  },
] as const;

export const equipmentServiceCategories = [
  {
    id: "pumps",
    title: "Pool Pumps and Motors",
    description:
      "Diagnosis, repairs, motor replacements, variable-speed pump upgrades, and circulation problems that keep the pool from moving water correctly.",
    href: equipmentSpecialtyPaths.pump,
  },
  {
    id: "heaters",
    title: "Pool Heaters",
    description:
      "Diagnosis, repair, and replacement of applicable pool and spa heating systems — including ignition, flow, sensor, and control issues.",
    href: equipmentSpecialtyPaths.heater,
  },
  {
    id: "automation",
    title: "Pool Automation and Control Systems",
    description:
      "Control panel troubleshooting, automation repairs, valve actuators, equipment communication, system configuration, and automation upgrades.",
    href: equipmentSpecialtyPaths.automation,
  },
  {
    id: "filters",
    title: "Pool Filters",
    description:
      "Filter troubleshooting, leaks, pressure-related problems, internal component repairs, and filter replacement when cleaning no longer restores flow.",
  },
  {
    id: "salt",
    title: "Saltwater Chlorine Generators",
    description:
      "Salt system diagnostics, cell replacement, control system troubleshooting, and equipment replacement when the cell or power supply is worn out.",
  },
  {
    id: "lighting",
    title: "Pool Lighting",
    description:
      "Pool and spa lighting diagnostics, fixture repairs, replacements, and LED upgrades within our authorized electrical licensing scope.",
  },
  {
    id: "plumbing",
    title: "Equipment-Related Plumbing",
    description:
      "Equipment pad plumbing, valves, unions, connections, and related repairs that affect pumps, filters, heaters, and automation.",
  },
  {
    id: "electrical",
    title: "Equipment-Related Electrical Components",
    description:
      "Diagnostics, repairs, and replacements for pool equipment electrical components within our Texas RAIC / RAIL authorized scope — not unrestricted residential electrical work.",
  },
] as const;

export const equipmentRepairVsReplace = {
  title: "Should You Repair or Replace Your Pool Equipment?",
  body: [
    "Not every equipment problem requires a complete replacement. At 911 Pool Care, our first priority is identifying the cause of the problem so we can recommend an appropriate solution.",
    "Depending on the age, condition and repair cost of your equipment, we may recommend repairing an existing component or replacing equipment when that provides better long-term value.",
    "Our goal is to help you make an informed decision rather than recommend unnecessary equipment replacements.",
  ],
  factors: [
    "Equipment age",
    "Physical condition",
    "Parts availability",
    "Repair cost",
    "Replacement cost",
    "Remaining useful life",
    "Energy efficiency",
    "System compatibility",
    "Safety considerations",
    "Applicable manufacturer warranties",
  ],
} as const;

export const equipmentServiceProcess = [
  {
    step: "1",
    title: "Schedule service",
    description:
      "Describe the equipment issue and schedule a service appointment or diagnostic.",
  },
  {
    step: "2",
    title: "Diagnose the problem",
    description:
      "Our technicians investigate the reported problem using appropriate diagnostic procedures.",
  },
  {
    step: "3",
    title: "Explain the findings",
    description:
      "We communicate the identified issue and available repair or replacement options.",
  },
  {
    step: "4",
    title: "Provide repair pricing",
    description:
      "We provide pricing for the recommended work so you can make an informed decision. A $50 credit applies toward approved repairs after the diagnostic.",
  },
  {
    step: "5",
    title: "Complete approved work",
    description:
      "We perform authorized repairs or replacements and verify equipment operation as appropriate.",
  },
] as const;

export type EquipmentSpecialtyId = "pump" | "heater" | "automation";

export type EquipmentSpecialtyPage = {
  id: EquipmentSpecialtyId;
  path: string;
  titleAbsolute: string;
  h1: string;
  metaDescription: string;
  intro: string;
  serviceType: string;
  symptomsHeading: string;
  symptoms: string[];
  capabilitiesHeading: string;
  capabilities: string[];
  brandsHeading: string;
  brands: string[];
  brandsNote: string;
  repairReplaceHeading: string;
  repairReplaceBody: string[];
  diagnosticHeading: string;
  diagnosticSummary: string;
  faqs: { question: string; answer: string }[];
};

const creditLine = `If you proceed with the recommended repair, a $${pricing.equipment.repairCredit} credit applies toward the repair cost.`;

export const equipmentSpecialtyPages: Record<
  EquipmentSpecialtyId,
  EquipmentSpecialtyPage
> = {
  pump: {
    id: "pump",
    path: equipmentSpecialtyPaths.pump,
    titleAbsolute: "Pool Pump Repair & Replacement in Austin, TX | 911 Pool Care",
    h1: "Pool Pump Repair & Replacement in Greater Austin",
    metaDescription:
      "Pool pump leaking, noisy or not running? 911 Pool Care diagnoses and repairs pool pumps across Greater Austin. $150 diagnostic with a $50 repair credit.",
    intro:
      "Your swimming pool pump is essential to circulation and filtration. When it stops working, leaks, becomes unusually noisy or struggles to maintain water flow, our technicians can diagnose the problem and help determine whether repair or replacement is the better option.",
    serviceType: "Pool pump repair and replacement",
    symptomsHeading: "Common pool pump problems",
    symptoms: [
      "Pool pump will not start",
      "Pump motor hums but does not run",
      "Loud grinding or screeching noises",
      "Water leaking from the pump",
      "Pump will not prime",
      "Air entering the pump basket",
      "Low or inconsistent water flow",
      "Variable-speed drive errors",
      "Pump repeatedly shuts down",
      "Booster pump failure",
      "Equipment-related electrical or control problems",
      "Pump motor overheating",
      "Pump operating but not circulating water properly",
    ],
    capabilitiesHeading: "Pool pump repair capabilities",
    capabilities: [
      "Motor diagnostics",
      "Shaft seal replacement",
      "Pump housing and component repairs",
      "Impeller and diffuser inspection",
      "Variable-speed drive diagnostics",
      "Motor replacement",
      "Complete pump replacement",
      "Booster pump repair or replacement",
      "Pump-related plumbing repairs",
      "Equipment-related electrical troubleshooting within our licensed scope",
      "Proper pump sizing and configuration guidance",
    ],
    brandsHeading: "Pool pump brands we service",
    brands: ["Pentair", "Jandy", "Hayward", "Other common residential brands"],
    brandsNote: `${pentairWarrantyStation.description} We also service Jandy, Hayward, and other common brands installed on Central Texas pads. Warranty-station status applies to Pentair for our own customers — not to every manufacturer we service.`,
    repairReplaceHeading: "Should you repair or replace your pool pump?",
    repairReplaceBody: [
      "Recommendations depend on equipment age, parts availability, housing condition, corrosion or physical damage, motor or drive condition, repair cost compared with replacement cost, expected remaining service life, energy efficiency, and compatibility with existing pool equipment and automation.",
      "Complete replacement is not always necessary. Variable-speed upgrades can make sense when an older single-speed pump is already due — without promising a specific energy-savings percentage.",
      "Some older pumps are no longer economical to repair when parts are expensive, unavailable, or the pump has extensive physical deterioration.",
    ],
    diagnosticHeading: `Pool Pump Diagnostic — $${pricing.equipment.diagnosticFee}`,
    diagnosticSummary: `${creditLine} Replacement pricing depends on equipment selection, installation requirements, plumbing, electrical needs, and system compatibility — we do not publish fixed pump replacement prices.`,
    faqs: [
      {
        question: "Why is my pool pump not starting?",
        answer:
          "No-start conditions can come from power supply issues, a failed capacitor, a seized motor, drive faults on variable-speed pumps, or control/automation problems. Individual symptoms do not establish the cause — a professional diagnostic identifies the failed component before parts are ordered.",
      },
      {
        question: "Why is my pool pump leaking?",
        answer:
          "Common leak points include shaft seals, drain plugs, unions, and cracked housings. We isolate the source so you are not replacing an entire pump for a seal that can still be repaired.",
      },
      {
        question: "Why is my pool pump making a loud noise?",
        answer:
          "Grinding or screeching often points to failing bearings or impeller contact. Catching that early is frequently a repair instead of a full replacement.",
      },
      {
        question: "Can a pool pump motor be replaced without replacing the entire pump?",
        answer:
          "Often yes, when the wet end is still sound and parts are available. If the housing is cracked, heavily corroded, or obsolete, a complete pump may be the better value.",
      },
      {
        question: "Can you repair a variable-speed pool pump?",
        answer:
          "Yes. We diagnose motors, drives, and communication faults on common variable-speed systems and recommend repair or replacement based on parts cost and remaining life.",
      },
      {
        question: "When should I replace my pool pump instead of repairing it?",
        answer:
          "When repair cost approaches replacement value, parts are unavailable, the housing is compromised, or a correctly sized variable-speed upgrade better fits the pad and automation — we explain the tradeoffs before work begins.",
      },
      {
        question: "How much does a pool pump diagnostic cost?",
        answer: pricing.equipment.pumpDiagnostic.summary,
      },
      {
        question: "Do you offer a credit toward repairs?",
        answer: `Yes. If you proceed with the recommended repair after the diagnostic, a $${pricing.equipment.repairCredit} credit applies toward that repair cost. It is not a refund on the diagnostic fee.`,
      },
      {
        question: "What brands of pool pumps do you service?",
        answer:
          "We routinely service Pentair, Jandy, Hayward, and other common residential pumps installed across Greater Austin.",
      },
    ],
  },
  heater: {
    id: "heater",
    path: equipmentSpecialtyPaths.heater,
    titleAbsolute: "Pool Heater Repair & Replacement in Austin, TX | 911 Pool Care",
    h1: "Pool Heater Repair & Replacement in Greater Austin",
    metaDescription:
      "Pool heater not heating or showing an error code? Professional pool heater diagnostics and repairs across Greater Austin. $150 diagnostic with a $50 repair credit.",
    intro:
      "Whether your pool heater will not start, shuts down unexpectedly or fails to maintain temperature, our technicians can investigate the problem and recommend an appropriate repair or replacement.",
    serviceType: "Pool heater repair and replacement",
    symptomsHeading: "Common pool heater problems",
    symptoms: [
      "Heater will not ignite",
      "Heater will not power on",
      "Heater displays an error code",
      "Heater starts and shuts down repeatedly",
      "Water temperature does not increase",
      "Temperature reading increases unusually quickly",
      "Heater makes rattling or unusual noises",
      "Heater is leaking water",
      "Heater shuts down due to a flow-related fault",
      "Heater fails to respond to automation controls",
      "Heater does not maintain the desired water temperature",
      "Heater performance is inconsistent",
    ],
    capabilitiesHeading: "Heater diagnostic capabilities",
    capabilities: [
      "Water flow and circulation checks",
      "Temperature sensor evaluation",
      "Pressure and flow switch diagnostics",
      "Ignition system troubleshooting",
      "Control board diagnostics",
      "Electrical supply and control checks within our licensed scope",
      "Heat exchanger condition assessment",
      "Internal bypass and flow component inspection",
      "Manufacturer-specific error code investigation",
      "Communication with pool automation systems",
    ],
    brandsHeading: "Heater brands and product families we service",
    brands: [
      "Pentair MasterTemp",
      "Jandy JXi",
      "Hayward Universal H-Series",
      "Other common residential heaters we encounter on Central Texas pads",
    ],
    brandsNote: `${pentairWarrantyStation.description} Equipment diagnostics and permitted electrical work are distinct from regulated gas piping that may require a separate licensed trade. We do not provide instructions for bypassing safety switches, modifying gas lines, or defeating heater safety systems.`,
    repairReplaceHeading: "Should you repair or replace your pool heater?",
    repairReplaceBody: [
      "Recommendations depend on heater age, overall condition, heat exchanger condition, parts cost and availability, previous repair history, fuel type, efficiency, system compatibility, installation requirements, and expected remaining service life.",
      "A flow-related problem or external circulation issue does not necessarily mean the heater itself needs replacement.",
    ],
    diagnosticHeading: `Pool Heater Diagnostic — $${pricing.equipment.diagnosticFee}`,
    diagnosticSummary: `${creditLine} Heater replacement pricing depends on equipment size, fuel type, compatibility, installation requirements, and site conditions — we do not invent fixed heater installation prices.`,
    faqs: [
      {
        question: "Why is my pool heater not heating?",
        answer:
          "No-heat conditions can involve ignition, gas supply, flow switches, sensors, control boards, or circulation problems feeding the heater. Proper diagnosis separates a heater failure from a pump or plumbing issue.",
      },
      {
        question: "Why does my pool heater keep shutting off?",
        answer:
          "Repeated shutdowns often relate to flow faults, overheating/high-limit conditions, ignition failures, or sensor problems. We identify the fault path instead of guessing from a single symptom.",
      },
      {
        question: "What does my pool heater error code mean?",
        answer:
          "Different manufacturers use different codes and procedures. An error code points to a diagnostic path — it does not by itself confirm a specific failed part. We verify the code against the equipment and operating conditions on site.",
      },
      {
        question: "Can you repair a heater that will not ignite?",
        answer:
          "Yes. Ignition failures are common and can involve igniters, gas valves, control boards, or airflow issues. We diagnose before recommending replacement.",
      },
      {
        question: "Can a pool circulation problem cause a heater to shut down?",
        answer:
          "Yes. Low flow, a dirty filter, a failing pump, or closed valves can trip flow-related heater faults. That is why heater diagnostics include circulation checks and may link to pump repair when needed.",
      },
      {
        question: "Should I repair or replace my pool heater?",
        answer:
          "It depends on age, heat exchanger condition, parts cost, and remaining life. We explain repair versus replacement options with clear pricing before approved work begins.",
      },
      {
        question: "What brands of pool heaters do you service?",
        answer:
          "We routinely service common residential heaters including Pentair MasterTemp, Jandy JXi, Hayward Universal H-Series, and other units found on Greater Austin equipment pads.",
      },
      {
        question: "How much does a pool heater diagnostic cost?",
        answer: pricing.equipment.heaterDiagnostic.summary,
      },
      {
        question: "Do you offer a credit toward heater repairs?",
        answer: `Yes. If you proceed with the recommended heater repair after the diagnostic, a $${pricing.equipment.repairCredit} credit applies toward that repair cost.`,
      },
    ],
  },
  automation: {
    id: "automation",
    path: equipmentSpecialtyPaths.automation,
    titleAbsolute: "Pool Automation Repair & Installation in Austin, TX | 911 Pool Care",
    h1: "Pool Automation Repair & Installation in Greater Austin",
    metaDescription:
      "Pool control panel or automation not working? Professional pool automation diagnostics, repairs and upgrades across Greater Austin. $150 diagnostic with a $50 repair credit.",
    intro:
      "Pool automation should make operating your swimming pool easier. When controls, schedules, valves, pumps, heaters or smartphone connections stop working correctly, our technicians can diagnose the system and recommend appropriate repairs or upgrades.",
    serviceType: "Pool automation repair and installation",
    symptomsHeading: "Common pool automation problems",
    symptoms: [
      "Automation panel will not power on",
      "Pump or heater does not respond to commands",
      "Equipment works manually but not through automation",
      "Smartphone application cannot connect",
      "Pool and spa modes do not operate correctly",
      "Valve actuators fail to move correctly",
      "Equipment schedules do not run as expected",
      "Freeze protection does not operate correctly",
      "Relays or control boards malfunction",
      "Communication errors occur between equipment and controllers",
      "Automation panels show signs of deterioration",
      "Equipment does not respond to programmed settings",
      "Pool or spa operating modes behave unexpectedly",
    ],
    capabilitiesHeading: "Pool automation services",
    capabilities: [
      "Control system troubleshooting",
      "Relay replacement",
      "Control board diagnostics",
      "Valve actuator repair or replacement",
      "Equipment communication diagnostics",
      "Automation configuration",
      "Equipment scheduling",
      "Freeze protection configuration",
      "Pool and spa mode configuration",
      "Automation panel replacement",
      "Compatible equipment upgrades",
      "Smartphone control setup",
      "Equipment-related electrical work within our authorized licensing scope",
    ],
    brandsHeading: "Supported automation systems",
    brands: [
      "Pentair EasyTouch, IntelliTouch, IntelliCenter, and ScreenLogic-compatible systems",
      "Jandy AquaLink, AquaLink RS, and iAquaLink",
      "Existing Hayward automation systems within our service capabilities",
    ],
    brandsNote: `${pentairWarrantyStation.description} We can diagnose and repair many existing systems, including Hayward automation already on a pad. For new installations and upgrades, we generally prefer Pentair and Jandy solutions when appropriate. Not every existing pump, heater, or accessory is compatible with every automation system.`,
    repairReplaceHeading: "Automation repair or system upgrade?",
    repairReplaceBody: [
      "Recommendations depend on system age, parts availability, equipment compatibility, panel condition, electrical safety, operating requirements, smartphone control needs, future expansion, and repair cost versus replacement cost.",
      "Modern automation can provide centralized equipment control, smartphone access, scheduling, pool/spa modes, compatible variable-speed pump controls, heater control, water feature and lighting control, and freeze protection configuration — feature support varies by system.",
    ],
    diagnosticHeading: `Pool Automation Diagnostic — $${pricing.equipment.diagnosticFee}`,
    diagnosticSummary: `${creditLine} New automation installations and upgrades require a customized quote based on the existing system, electrical requirements, equipment compatibility, and customer requirements — we do not invent fixed automation installation prices.`,
    faqs: [
      {
        question: "Why is my pool automation system not working?",
        answer:
          "Failures can originate in programming, communication, individual equipment, relays, boards, or electrical supply — not always the entire panel. Diagnosis separates those layers before recommending replacement.",
      },
      {
        question: "Why will my pool pump not respond to automation?",
        answer:
          "The pump may have a local fault, the automation relay or output may have failed, or communication settings may be wrong. We check both the pump and the controller rather than assuming the panel is the only problem.",
      },
      {
        question: "Why is my pool automation app not connecting?",
        answer:
          "App and remote-access issues can involve network settings, bridge/module faults, account configuration, or panel communication. We verify the on-site system first, then connectivity.",
      },
      {
        question: "Can you repair an older Pentair EasyTouch system?",
        answer:
          "Yes. We routinely troubleshoot and repair older Pentair EasyTouch systems when parts and board condition still support a repair.",
      },
      {
        question: "Can you repair Jandy AquaLink systems?",
        answer:
          "Yes. We service AquaLink, AquaLink RS, and iAquaLink systems common on Central Texas pads.",
      },
      {
        question: "Can you diagnose existing Hayward automation systems?",
        answer:
          "Yes, we can diagnose many existing Hayward automation systems already installed. For new installs and upgrades, we generally prefer Pentair or Jandy when they better fit the equipment and customer goals.",
      },
      {
        question: "Can my existing pool equipment work with a new automation panel?",
        answer:
          "Often yes, but compatibility depends on the pump, heater, valves, and accessories. We confirm what can stay and what needs adapters or upgrades before quoting a panel replacement.",
      },
      {
        question: "Can you upgrade my pool to smartphone controls?",
        answer:
          "Yes, when the existing or proposed automation platform supports it. We configure compatible remote access as part of an approved repair or upgrade.",
      },
      {
        question: "Why is my spa draining when automation changes operating modes?",
        answer:
          "Unexpected spa drain or overflow behavior often involves valve actuator position, mode programming, or spillway/spa plumbing configuration. We diagnose the mode and valve path before replacing hardware.",
      },
      {
        question: "Can you troubleshoot pool freeze protection settings?",
        answer:
          "Yes. Freeze protection depends on correct sensors, schedules, and equipment responses. We verify configuration and operation rather than guessing from a single cold-weather incident.",
      },
      {
        question: "Should I repair or replace my automation system?",
        answer:
          "If boards, relays, and actuators are still supportable, repair can be the better value. When panels are deteriorated, parts are scarce, or smartphone/feature needs exceed the old system, we quote an upgrade with clear compatibility notes.",
      },
      {
        question: "How much does an automation diagnostic cost?",
        answer: pricing.equipment.automationDiagnostic.summary,
      },
    ],
  },
};

export const equipmentHubFaqs = [
  {
    question: "How much does a pool equipment diagnostic cost?",
    answer: pricing.equipment.diagnosticsSummary,
  },
  {
    question: "Do you offer a credit toward equipment repairs?",
    answer: `Yes. If you proceed with the recommended repair after a standard equipment diagnostic, a $${pricing.equipment.repairCredit} credit applies toward that repair cost. It is not a refund on the diagnostic fee.`,
  },
  {
    question: "What is your general service call rate?",
    answer: `${pricing.equipment.generalServiceCall.summary} ${pricing.equipment.generalServiceCall.note}`,
  },
  {
    question: "What pool equipment do you repair?",
    answer:
      "We repair and replace pool pumps, filters, heaters, automation and control systems, salt chlorine generators, pool lights, and related equipment-pad plumbing and electrical components within our licensed scope.",
  },
  {
    question: "Do you provide weekly pool cleaning?",
    answer:
      "No. 911 Pool Care specializes in leak detection, repairs, renovations, and inspections. We do not provide weekly pool cleaning or routine weekly maintenance routes.",
  },
  {
    question: "Can you repair Pentair, Hayward, and Jandy equipment?",
    answer: `Yes. We routinely service Pentair, Hayward, and Jandy / Zodiac equipment commonly installed across Greater Austin. ${pentairWarrantyStation.description}`,
  },
  {
    question: "Are you a Pentair Warranty Station?",
    answer: pentairWarrantyStation.description,
  },
  {
    question: "Who handles the licensed electrical work on pool equipment?",
    answer: `Danielle leads leak detection, electrical, and equipment work as our RAIL-certified Installer of Record (${site.railCertified.label}). The company holds ${site.raicLicensed.inline}.`,
  },
];
