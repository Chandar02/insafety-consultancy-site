// app/resources/page.js
// Resources hub — listing page for all InSafety articles and guides.

import Link from "next/link";
import ContactFooter from "@/components/ContactFooter";
import styles from "./page.module.css";

const pageUrl = "https://www.insafetyservices.com/resources";
const pageTitle = "HSSE Resources for Indian Industry";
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
   ─────────────────────────────────────────────────────────── */
const articles = [
  {
    slug: "defensive-driving-training",
    title:
      "Defensive Driving Training for Industrial Fleets: Smith System, Indian Roads, Crash Reduction",
    description:
      "Smith System principles adapted for HCV, LCV, car and two-wheeler fleets on Indian roads. MoRTH 2025 fatality data, vehicle-specific adaptations, and an interactive fleet evaluation scorecard.",
    category: "Transport Safety",
    date: "2026-12-23",
  },
];

export default function ResourcesPage() {
  return (
    <main className={styles.shell}>
      {/* ── Page header ── */}
      <section className={styles.hero}>
        <h1>Resources</h1>
        <p>
          Practical guides, evaluation tools and reference data drawn from 35
          years of cross-sector HSSE work across Indian industry. Each article
          includes statutory references, decision frameworks and something you
          can use on site the same week.
        </p>
      </section>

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
            <span className={styles.readLink}>Read article →</span>
          </Link>
        ))}
      </section>

      <ContactFooter />
    </main>
  );
}
