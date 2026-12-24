// components/schema/PersonSchema.js
// JSON-LD for Chandarsingh Mehta – builds E-E-A-T authority signals

export default function PersonSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://www.insafetyservices.com/#chandarsingh-mehta",
    "name": "Chandarsingh Mehta",
    "alternateName": "Chandar Mehta",
    "jobTitle": "Founder & Principal Consultant – HSE/EHS",
    "description": "Chandarsingh Mehta is an HSE/EHS consultant with more than 35 years of experience in safety, process safety, risk management and business resilience. He has held HSE roles at UBS, Credit Suisse, Maersk, IBM and Nokia, and has worked with multinational organisations in banking, shipping, technology, chemicals and heavy industry across APAC, EMEA and India.",
    "url": "https://www.insafetyservices.com/",
    "image": "https://www.insafetyservices.com/chandar-profile-2026.jpg",
    "email": "chandarsingh@insafetyservices.com",
    "telephone": "+91-90827-66847",
    "sameAs": [
      "https://www.linkedin.com/in/chandarsingh-mehta-3232516"
    ],
    "worksFor": {
      "@type": "Organization",
      "@id": "https://www.insafetyservices.com/#organization",
      "name": "InSafety Services"
    },
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Thane",
      "addressRegion": "Maharashtra",
      "addressCountry": "IN"
    },
    "knowsAbout": [
      "Quantitative Risk Assessment (QRA)",
      "HAZOP Study",
      "Process Safety Management",
      "DISH CIMAH PNGRB Regulatory Compliance India",
      "ISO 45001 Occupational Health and Safety",
      "Industrial Hygiene",
      "Emergency Response Planning",
      "Business Continuity Planning",
      "Safety Culture Transformation",
      "Behavioural Based Safety (BBS)",
      "Work at Height Safety",
      "Permit to Work Systems",
      "Incident Investigation Root Cause Analysis",
      "Fire and Life Safety Engineering",
      "NFPA 101 Life Safety Code",
      "OISD Compliance India",
      "Transportation and Fleet Safety",
      "Contractor Safety Management",
      "Safety Governance",
      "Crisis Management",
      "Machine Safety",
      "Electrical Safety Audits",
      "Physical Security Audit",
      "ISPS Code Compliance",
      "MSIHC Rules India",
      "OSH Code 2020 Safety Compliance India"
    ],
    "hasCredential": [
      { "@type": "EducationalOccupationalCredential", "name": "B.Sc. Chemistry", "credentialCategory": "degree" },
      { "@type": "EducationalOccupationalCredential", "name": "PGDEE", "credentialCategory": "diploma" },
      { "@type": "EducationalOccupationalCredential", "name": "ADIS", "credentialCategory": "diploma" },
      { "@type": "EducationalOccupationalCredential", "name": "DIS", "credentialCategory": "diploma" },
      { "@type": "EducationalOccupationalCredential", "name": "TechIOSH", "credentialCategory": "professional membership" }
    ],
    "nationality": { "@type": "Country", "name": "India" },
    "knowsLanguage": ["English", "Hindi", "Marathi"]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}