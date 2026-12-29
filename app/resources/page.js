// app/resources/page.js
// Resources hub — listing page for all InSafety articles and guides.

import Link from "next/link";
import ContactFooter from "@/components/ContactFooter";
import TopicSelect from "@/components/TopicSelect";
import styles from "./page.module.css";

const pageUrl = "https://www.insafetyservices.com/resources";
const pageTitle = "HSE/EHS Resources for Indian Industry";
const pageDescription =
  "Practical guides, evaluation tools and reference data for safety, security and environment professionals managing Indian industrial operations.";
const shareImage = "https://www.insafetyservices.com/insafety-share-hse.png";

export const metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: pageUrl },
  openGraph: {
    title: `${pageTitle} | InSafety Services`,
    description: pageDescription,
    url: pageUrl,
    siteName: "InSafety Services",
    locale: "en_IN",
    type: "website",
    images: [{ url: shareImage, width: 1200, height: 630, alt: "InSafety Services" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | InSafety Services`,
    description: pageDescription,
    images: [shareImage],
  },
};

/* ── Article registry ───────────────────────────────────────
   Add each new article here. The listing page builds itself.
   Order is by expected demand, not date. "topic" is the button label.
   ─────────────────────────────────────────────────────────── */
const articles = [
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

/* Card icons: white line with a gold accent, on a navy tile. */
const gold = "#ffc107";
const icons = {
  "fire-noc-national-building-code": (
    <>
      <path d="M10 6h20l8 8v28H10z" />
      <path d="M30 6v8h8" />
      <path d="M24 19c6 7 8 10 8 13a8 8 0 0 1-16 0c0-3 2-5 4-7 0 3 1 4 3 4 2-2 1-6 1-10z" stroke={gold} />
    </>
  ),
  "incident-investigation-rca": (
    <>
      <circle cx="21" cy="21" r="14" />
      <path d="M31 31l11 11" />
      <path d="M21 14v8M21 27v1" stroke={gold} />
    </>
  ),
  "heat-stress-at-work-india": (
    <>
      <path d="M18 29V10a6 6 0 0112 0v19a9 9 0 11-12 0z" />
      <path d="M24 16v19" stroke={gold} />
      <circle cx="24" cy="36" r="3" stroke={gold} />
    </>
  ),
  "hazop-lopa-sil": (
    <>
      <path d="M24 6l18 8-18 8-18-8z" />
      <path d="M6 24l18 8 18-8" stroke={gold} />
      <path d="M6 34l18 8 18-8" />
    </>
  ),
  "permit-to-work-loto": (
    <>
      <rect x="10" y="21" width="28" height="21" rx="4" />
      <path d="M16 21v-7a8 8 0 0 1 16 0v7" />
      <path d="M24 28v7" stroke={gold} />
    </>
  ),
  "is-14489-safety-audit": (
    <>
      <path d="M17 9h-7v34h28V9h-7" />
      <rect x="17" y="5" width="14" height="8" rx="2" />
      <path d="M16 29l6 6 11-13" stroke={gold} />
    </>
  ),
  "electrical-safety-audit-arc-flash": (
    <>
      <circle cx="24" cy="24" r="19" />
      <path d="M27 10 15 27h9l-3 11 12-17h-9z" stroke={gold} />
    </>
  ),
  "msihc-safety-audit-chemical-storage": (
    <>
      <path d="M18 6h12M20 6v13L8 39a3 3 0 0 0 3 4h26a3 3 0 0 0 3-4L28 19V6" />
      <path d="M14 30h20" stroke={gold} />
    </>
  ),
  "process-safety-management": (
    <>
      <circle cx="24" cy="24" r="17" />
      <path d="M24 7v6M7 24h6M35 24h6" />
      <path d="M24 24l8-8" stroke={gold} />
      <path d="M16 34h16" />
    </>
  ),
  "machine-guarding-functional-safety": (
    <>
      <path d="M24 5l16 6v12c0 10-7 17-16 20C15 40 8 33 8 23V11z" />
      <circle cx="24" cy="22" r="6" stroke={gold} />
      <path d="M24 12v4M24 28v4M14 22h4M30 22h4" stroke={gold} />
    </>
  ),
  "safety-culture-transformation": (
    <>
      <path d="M6 40h9v-9h9v-9h9v-9h9" />
      <circle cx="12" cy="20" r="4" stroke={gold} />
      <path d="M6 32c0-8 12-8 12 0" stroke={gold} />
    </>
  ),
  "safety-risk-assessment": (
    <>
      <rect x="6" y="6" width="36" height="36" rx="4" />
      <path d="M18 6v36M30 6v36M6 18h36M6 30h36" />
      <rect x="33" y="9" width="6" height="6" stroke={gold} />
    </>
  ),
  "defensive-driving-training": (
    <>
      <circle cx="24" cy="24" r="18" />
      <circle cx="24" cy="24" r="4" stroke={gold} />
      <path d="M7 20c10-3 24-3 34 0M24 28v14" />
    </>
  ),
  "mhe-vehicle-traffic-safety": (
    <>
      <path d="M5 34V22h8l3-12h12l4 24H5zM36 8v30h8" />
      <circle cx="11" cy="37" r="4" stroke={gold} />
      <circle cx="27" cy="37" r="4" stroke={gold} />
    </>
  ),
  "work-at-height-training": (
    <>
      <path d="M16 5l3 23M32 5l-3 23M17 15h14M13 28h22v6H13z" />
      <path d="M15 34c-4 4-3 9 3 9 4 0 6-4 6-9 0 5 2 9 6 9 6 0 7-5 3-9" />
      <circle cx="24" cy="15" r="3.5" stroke={gold} />
    </>
  ),
  "fire-safety-training": (
    <>
      <rect x="16" y="16" width="16" height="27" rx="6" />
      <path d="M24 16V9M18 9h12M24 9c-9 0-13 5-13 14" />
      <path d="M16 27h16" stroke={gold} />
    </>
  ),
  "confined-space-entry-training": (
    <>
      <ellipse cx="24" cy="38" rx="17" ry="6" stroke={gold} />
      <path d="M10 38L24 6l14 32M24 6v18" />
      <circle cx="24" cy="28" r="4" />
    </>
  ),
};

function formatDate(dateStr) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

const groupList = [
  ["law", "Law, audits and risk", ["fire-noc-national-building-code", "safety-risk-assessment", "is-14489-safety-audit", "electrical-safety-audit-arc-flash", "msihc-safety-audit-chemical-storage"]],
  ["process", "Process and machine safety", ["hazop-lopa-sil", "process-safety-management", "machine-guarding-functional-safety", "permit-to-work-loto"]],
  ["people", "People and culture", ["safety-culture-transformation", "incident-investigation-rca", "heat-stress-at-work-india"]],
  ["work", "High-risk work and training", ["defensive-driving-training", "mhe-vehicle-traffic-safety", "work-at-height-training", "fire-safety-training", "confined-space-entry-training"]],
];
const groups = groupList.map(([id, name, slugs]) => ({
  id,
  name,
  items: articles.filter((a) => slugs.includes(a.slug)),
}));
// An article nobody has put in a group still shows, so it can't vanish.
const grouped = groupList.flatMap((g) => g[2]);
const others = articles.filter((a) => !grouped.includes(a.slug));
if (others.length) groups.push({ id: "more", name: "More guides", items: others });

export default function ResourcesPage() {
  return (
    <>
      {/* ── Hero banner ── */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <h1>Resources</h1>
          <p>
            Practical HSE/EHS guides for Indian industry, with statutory references
            and something you can use on site the same week.
          </p>
        </div>
      </section>

      <main className={styles.shell}>
        {/* ── Topic picker: a list on phones, group buttons on wider screens ── */}
        <TopicSelect groups={groups} className={styles.select} />
        <nav className={styles.topics} aria-label="Article groups">
          {groups.map((g) => (
            <a key={g.id} href={`#${g.id}`} className={styles.topic}>
              {g.name}
            </a>
          ))}
        </nav>

        {/* ── Article cards ── */}
        {groups.map((g) => (
        <section key={g.id} id={g.id} className={styles.group}>
          <h2 className={styles.groupTitle}>{g.name}</h2>
          <div className={styles.grid}>
          {g.items.map((article) => (
            <Link
              key={article.slug}
              href={`/resources/${article.slug}`}
              className={styles.card}
            >
              <span className={styles.icon}>
                <svg viewBox="0 0 48 48" width="40" height="40" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {icons[article.slug]}
                </svg>
              </span>
              <h3 className={styles.cardTitle}>
                {article.title}{" "}
                <span className={styles.cardSubtitle}>{article.subtitle}</span>
              </h3>
              <p className={styles.cardDesc}>{article.description}</p>
              <div className={styles.cardMeta}>
                <span className={styles.date}>{formatDate(article.date)}</span>
                <span className={styles.dot}>·</span>
                <span className={styles.readTime}>{article.readingTime}</span>
              </div>
              <span className={styles.readLink}>Read article →</span>
            </Link>
          ))}
          </div>
        </section>
        ))}

        <ContactFooter />
      </main>
    </>
  );
}
