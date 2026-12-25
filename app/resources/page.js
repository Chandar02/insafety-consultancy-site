// app/resources/page.js
// Resources hub — listing page for all InSafety articles and guides.

import Link from "next/link";
import ContactFooter from "@/components/ContactFooter";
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
    topic: "Defensive Driving",
    slug: "defensive-driving-training",
    title:
      "Defensive Driving Training for Industrial Fleets: Smith System, Indian Roads, Crash Reduction",
    description:
      "Smith System principles adapted for HCV, LCV, car and two-wheeler fleets on Indian roads. MoRTH 2025 fatality data, vehicle-specific adaptations, and an interactive fleet evaluation scorecard.",
    category: "Transport Safety",
    date: "2026-12-23",
    readingTime: "12 min read",
  },
  {
    topic: "Site Traffic",
    slug: "mhe-vehicle-traffic-safety",
    title: "MHE and Vehicle Traffic Safety in Plants and Warehouses: Legal Requirements, Diagnosis and Layout Fixes",
    description:
      "National law with a Maharashtra worked example, ports and yards, route diagnosis, layout fixes and a 6-point site checklist.",
    category: "Transport Safety",
    date: "2026-12-25",
    readingTime: "6 min read",
  },
  {
    topic: "Work at Height",
    slug: "work-at-height-training",
    title: "Work at Height Training in India: Legal Requirements, Diagnosis and Fall Protection",
    description:
      "What the law asks of factories and construction sites, fragile roof permits, rescue planning, IRATA rope access and a 6-question site checklist.",
    category: "Work at Height",
    date: "2026-12-24",
    readingTime: "9 min read",
  },
  {
    topic: "Fire Safety",
    slug: "fire-safety-training",
    title: "Fire Safety Training in India: Legal Requirements, Diagnosis and Emergency Readiness",
    description:
      "National law with a Maharashtra worked example, mock drills, Form B and section 45 duties, extinguisher standards and a 6-question site checklist.",
    category: "Fire Safety",
    date: "2026-12-24",
    readingTime: "7 min read",
  },
  {
    topic: "Confined Space",
    slug: "confined-space-entry-training",
    title: "Confined Space Entry Training in India: Legal Requirements, Diagnosis and Rescue",
    description:
      "National law with a Maharashtra worked example, gas test limits, permits, rescue, sewer law and a 6-question site checklist.",
    category: "Confined Space",
    date: "2026-12-24",
    readingTime: "7 min read",
  },
];

function formatDate(dateStr) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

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
        {/* ── Topic buttons ── */}
        <nav className={styles.topics} aria-label="Article topics">
          {articles.map((article) => (
            <Link key={article.slug} href={`/resources/${article.slug}`} className={styles.topic}>
              {article.topic}
            </Link>
          ))}
        </nav>

        {/* ── Article cards ── */}
        <section className={styles.grid}>
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/resources/${article.slug}`}
              className={styles.card}
            >
              <span className={styles.category}>{article.category}</span>
              <h2 className={styles.cardTitle}>{article.title}</h2>
              <p className={styles.cardDesc}>{article.description}</p>
              <div className={styles.cardMeta}>
                <span className={styles.date}>{formatDate(article.date)}</span>
                <span className={styles.dot}>·</span>
                <span className={styles.readTime}>{article.readingTime}</span>
              </div>
              <span className={styles.readLink}>Read article →</span>
            </Link>
          ))}
        </section>

        <ContactFooter />
      </main>
    </>
  );
}
