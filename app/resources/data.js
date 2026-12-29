// One list of articles, used by the Resources page and the home page.
export const articles = [
  {
    topic: "Fire NOC",
    slug: "fire-noc-national-building-code",
    title: "Fire NOC in India",
    subtitle: "National Building Code and SP 7 Checks",
    description:
      "Who issues it in Maharashtra, documents and fees, and six checks before you apply or renew.",
    date: "2026-12-28",
    readingTime: "6 min read",
  },
  {
    topic: "Risk Assessment",
    slug: "safety-risk-assessment",
    title: "Safety Risk Assessment",
    subtitle: "HIRA, LOPA or QRA: Which Method and When",
    description:
      "Match the method to the hazard, with your legal duties and a six-point check.",
    date: "2026-12-25",
    readingTime: "5 min read",
  },
  {
    topic: "Safety Audit",
    slug: "is-14489-safety-audit",
    title: "IS 14489 Safety Audit",
    subtitle: "What a Useful Report Contains",
    description:
      "Who needs one in Maharashtra, a weak finding beside a useful one, and a free action tracker.",
    date: "2026-12-26",
    readingTime: "6 min read",
  },
  {
    topic: "Electrical Safety",
    slug: "electrical-safety-audit-arc-flash",
    title: "Electrical Safety Audit",
    subtitle: "Arc Flash: What to Ask",
    description:
      "What the CEA regulations ask, what an arc flash study needs, and six checks for your last report.",
    date: "2026-12-26",
    readingTime: "5 min read",
  },
  {
    topic: "Chemical Storage",
    slug: "msihc-safety-audit-chemical-storage",
    title: "MSIHC Safety Audit",
    subtitle: "Hazardous Chemical Storage",
    description:
      "Check which duties apply to your chemical stock, who can sign your audit, and how to store safely.",
    date: "2026-12-27",
    readingTime: "6 min read",
  },
  {
    topic: "HAZOP & LOPA",
    slug: "hazop-lopa-sil",
    title: "HAZOP, LOPA & SIL",
    subtitle: "Why a Filed Report Isn't a Safer Plant",
    description:
      "What the law asks, how to spot a tick-and-flick study, and a six-point check.",
    date: "2026-12-25",
    readingTime: "7 min read",
  },
  {
    topic: "Process Safety",
    slug: "process-safety-management",
    title: "Process Safety Management",
    subtitle: "PSM in India: Law and Elements",
    description:
      "Which parts of PSM are law, what is good practice, and six questions for your plant.",
    date: "2026-12-28",
    readingTime: "6 min read",
  },
  {
    topic: "Safety Culture",
    slug: "safety-culture-transformation",
    title: "Safety Culture Transformation",
    subtitle: "From Rules on Paper to Habits on the Floor",
    description:
      "Incident data, a perception survey, the Hudson ladder and six questions before you launch anything.",
    date: "2026-12-29",
    readingTime: "4 min read",
  },
  {
    topic: "Permit & LOTO",
    slug: "permit-to-work-loto",
    title: "Permit to Work and LOTO",
    subtitle: "Why a Signed Permit Doesn't Isolate Anything",
    description:
      "Isolation, group lockout, one permit or many, and a six-point site check.",
    date: "2026-12-25",
    readingTime: "10 min read",
  },
  {
    topic: "Machine Guarding",
    slug: "machine-guarding-functional-safety",
    title: "Machine Guarding",
    subtitle: "and Functional Safety",
    description:
      "What the law asks, PL and SIL in plain terms, and six checks before an audit or purchase.",
    date: "2026-12-28",
    readingTime: "6 min read",
  },
  {
    topic: "Heat Stress",
    slug: "heat-stress-at-work-india",
    title: "Heat Stress at Work in India",
    subtitle: "The Law, WBGT and What to Check",
    description:
      "Hot sites, contract and migrant workers, and a six-question site check.",
    date: "2026-12-25",
    readingTime: "6 min read",
  },
  {
    topic: "Defensive Driving",
    slug: "defensive-driving-training",
    title: "Defensive Driving Training for Industrial Fleets",
    subtitle: "Smith System, Indian Roads, Crash Reduction",
    description:
      "Smith System habits adapted for Indian roads and fleets, with a scorecard to rate your own.",
    date: "2026-12-23",
    readingTime: "12 min read",
  },
  {
    topic: "Incident RCA",
    slug: "incident-investigation-rca",
    title: "Incident Investigation and RCA",
    subtitle: "Why \"Operator Error\" Solves Nothing",
    description:
      "A worked conveyor case, reporting deadlines and a free RCA worksheet.",
    date: "2026-12-27",
    readingTime: "7 min read",
  },
  {
    topic: "Site Traffic",
    slug: "mhe-vehicle-traffic-safety",
    title: "MHE and Vehicle Traffic Safety",
    subtitle: "in Plants and Warehouses: Legal Requirements, Diagnosis and Layout Fixes",
    description:
      "Where people and vehicles cross, what the law asks and how to fix the layout.",
    date: "2026-12-25",
    readingTime: "6 min read",
  },
  {
    topic: "Work at Height",
    slug: "work-at-height-training",
    title: "Work at Height Training in India",
    subtitle: "Legal Requirements, Diagnosis and Fall Protection",
    description:
      "Roof work, rescue planning, rope access and what the law asks before anyone climbs.",
    date: "2026-12-24",
    readingTime: "9 min read",
  },
  {
    topic: "Fire Safety",
    slug: "fire-safety-training",
    title: "Fire Safety Training in India",
    subtitle: "Legal Requirements, Diagnosis and Emergency Readiness",
    description:
      "Mock drills, extinguisher checks and your legal duties, with a site checklist.",
    date: "2026-12-24",
    readingTime: "7 min read",
  },
  {
    topic: "Confined Space",
    slug: "confined-space-entry-training",
    title: "Confined Space Entry Training in India",
    subtitle: "Legal Requirements, Diagnosis and Rescue",
    description:
      "Gas testing, permits and rescue, including what the law says on sewer work.",
    date: "2026-12-24",
    readingTime: "7 min read",
  },
];

const groupList = [
  ["law", "Law, audits and risk", ["fire-noc-national-building-code", "safety-risk-assessment", "is-14489-safety-audit", "electrical-safety-audit-arc-flash", "msihc-safety-audit-chemical-storage"]],
  ["process", "Process and machine safety", ["hazop-lopa-sil", "process-safety-management", "machine-guarding-functional-safety", "permit-to-work-loto"]],
  ["people", "People and culture", ["safety-culture-transformation", "incident-investigation-rca", "heat-stress-at-work-india"]],
  ["work", "High-risk work and training", ["defensive-driving-training", "mhe-vehicle-traffic-safety", "work-at-height-training", "fire-safety-training", "confined-space-entry-training"]],
];

export const groups = groupList.map(([id, name, slugs]) => ({
  id,
  name,
  items: articles.filter((a) => slugs.includes(a.slug)),
}));
// An article nobody has put in a group still shows, so it can't vanish.
const grouped = groupList.flatMap((g) => g[2]);
const others = articles.filter((a) => !grouped.includes(a.slug));
if (others.length) groups.push({ id: "more", name: "More guides", items: others });
