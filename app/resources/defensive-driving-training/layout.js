// app/resources/defensive-driving-training/layout.js
// Server component that re-exports metadata + JSON-LD for this article.

export { metadata } from "./metadata";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline:
        "Defensive Driving Training for Industrial Fleets: Smith System Principles, Indian Road Realities, and Measurable Crash Reduction",
      description:
        "Defensive driving training for Indian industrial fleets. Smith System for HCV, LCV, car & two-wheeler, MoRTH 2025 fatality stats, evaluation scorecard.",
      url: "https://www.insafetyservices.com/resources/defensive-driving-training",
      datePublished: "2026-12-23",
      dateModified: "2026-12-23",
      author: {
        "@type": "Person",
        name: "Chandarsingh Mehta",
        url: "https://www.insafetyservices.com",
      },
      publisher: {
        "@type": "Organization",
        name: "InSafety Services",
        url: "https://www.insafetyservices.com",
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.insafetyservices.com/resources/defensive-driving-training",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Is defensive driving training legally mandatory for industrial fleets in India?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No single Indian law mandates 'defensive driving training' by name. The OSH Code 2020, which replaced the Factories Act and CLRA Act, places a general safety duty on employers. The Motor Vehicles Act (amended 2019) governs conduct on the road. Sector requirements such as OISD-GDN-206 (petroleum) and DGMS vocational training (mines) apply where relevant.",
          },
        },
        {
          "@type": "Question",
          name: "Can the Smith System be applied to Indian roads?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, provided the examples and behind-the-wheel exercises are adapted for Indian conditions such as mixed traffic, unlit stationary vehicles, cattle at dusk, and horn-based signalling rather than relying solely on Western lane-discipline assumptions.",
          },
        },
        {
          "@type": "Question",
          name: "How often should industrial fleet drivers take refresher training?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We recommend driver safety training refreshers at least annually, supported by a 30-day post-training behavioural observation and a 90-day telematics and incident data review.",
          },
        },
        {
          "@type": "Question",
          name: "Should forklift and in-plant PIV operators be covered under the same programme?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. In-plant and on-road transport share the same behavioural principles, though in-plant programmes must also address zone-based speed limits, physical pedestrian barriers, reversing protocols, and vehicle-specific competency checks.",
          },
        },
      ],
    },
  ],
};

export default function DefensiveDrivingLayout({ children }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
