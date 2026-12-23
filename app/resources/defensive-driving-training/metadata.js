// app/resources/defensive-driving-training/metadata.js
// Separated because page.js uses "use client" for the interactive scorecard.

const pageUrl = "https://www.insafetyservices.com/resources/defensive-driving-training";
const pageTitle =
  "Defensive Driving Training for Industrial Fleets: Smith System, Indian Roads, Crash Reduction";
const pageDescription =
  "Defensive driving training for Indian industrial fleets. Smith System for HCV, LCV, car & two-wheeler, MoRTH 2025 fatality stats, evaluation scorecard.";
const shareImage = "https://www.insafetyservices.com/insafety-share-hse.png";

export const metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: `${pageTitle} | InSafety Services`,
    description: pageDescription,
    url: pageUrl,
    siteName: "InSafety Services",
    locale: "en_IN",
    type: "article",
    images: [{ url: shareImage, width: 1200, height: 630, alt: "InSafety Services" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | InSafety Services`,
    description: pageDescription,
    images: [shareImage],
  },
};
