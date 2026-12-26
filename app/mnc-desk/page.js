import Link from "next/link";
//app/mnc-desk/page.js
// app/mnc-desk/page.js
export const dynamic = "force-static";
/* ============================
   SEO METADATA
   ============================ */
export const metadata = {
  title: { absolute: "Global MNC Desk | HSE Compliance in India | InSafety" },
  description:
    "Safety support for MNCs in India: risk, legal compliance, process safety and crisis management that link your global standards to Indian law.",
  keywords: [
    "HSE consultant for MNC India",
    "EHS compliance foreign companies India",
    "multinational safety consultant India",
    "European MNC safety compliance India",
    "ISO 45001 India MNC",
    "ESG safety reporting India",
    "data centre safety India NFPA",
    "machine safety ISO 12100 India",
    "OSH Code compliance MNC",
    "global enterprise safety India",
    "safety consultant for foreign companies India",
    "international standards Indian compliance bridge",
    "process safety MNC India",
    "risk management multinational India",
  ],
  alternates: {
    canonical: "https://www.insafetyservices.com/mnc-desk",
  },
  openGraph: {
    title: "Global MNC Desk | HSE Compliance for Foreign Companies in India",
    description:
      "Safety support for multinational companies operating or expanding in India, linking global standards with Indian law.",
    url: "https://www.insafetyservices.com/mnc-desk",
    siteName: "InSafety Services",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.insafetyservices.com/insafety-share-hse.png",
        width: 1200,
        height: 627,
        alt: "InSafety Services – Global MNC Desk",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Global MNC Desk | HSE Compliance for Foreign Companies in India",
    description:
      "Safety support for multinational companies operating or expanding in India, linking global standards with Indian law.",
    images: ["https://www.insafetyservices.com/insafety-share-hse.png"],
  },
};

/* ============================
   PAGE COMPONENT
   ============================ */
export default function MNCDeskPage() {

  const cards = [
    {
      number: "01",
      label: "Heavy Industry · Chemical · Steel · Energy",
      title: "CBAM, ESG and Process Safety",
      challenge:
        "The EU's carbon border mechanism (CBAM) entered its definitive phase on 1 January 2026. SEBI's BRSR Core checks reach India's top 1,000 listed companies in FY 2026-27. If you run heavy industry or chemical plants here, head office may be asking about carbon and ESG while your site still has to meet Indian safety law.",
      solution:
        "Our part is the safety side. We carry out QRA and HAZOP studies, check that your safety management system works as written and find the gaps in process safety. You get findings you can show an auditor, set against Indian requirements and your group standards.",
      services: [
        "Quantitative Risk Assessment (QRA)",
        "HAZOP Study & Facilitation",
        "Process Safety Management (PSM)",
        "Safety Management System (SMS) Verification",
        "DISH / CIMAH / PNGRB Compliance",
        "ESG Safety Documentation Support",
      ],
    },
    {
      number: "02",
      label: "Technology · Finance · Data Centres · Corporate Campuses",
      title: "Data Centre & Tech Campus Safety",
      challenge:
        "Technology and finance firms are putting serious money into Indian data centres, network operations centres and large campuses. A fire, power or security failure at one of these sites can bring legal trouble in more than one country. A general safety checklist won't catch those risks.",
      solution:
        "We design and audit life safety for these facilities using NFPA 75 for IT equipment, NFPA 76 for telecom facilities, the NFPA 101 Life Safety Code and India's National Building Code. The work takes in clean agent fire suppression, emergency power and the way access control fits in. Before people move in, we review compliance.",
      services: [
        "NFPA 75 / 76 Data Centre Fire Safety",
        "NFPA 101 / NBC Life Safety Code Audit",
        "Clean Agent Suppression System Review",
        "Emergency Power Systems Evaluation",
        "Physical Security Integration (OT/IT)",
        "Pre-Occupancy Compliance Review",
      ],
    },
    {
      number: "03",
      label: "Engineering · Automotive · Manufacturing · EPC",
      title: "Machine Safety & Export Compliance",
      challenge:
        "A CE mark doesn't settle your duties in India. European engineering and manufacturing firms that bring machines and automated lines here also have to meet the OSH Code 2020 and state rules. The gap between the two sets of rules is where people get hurt and notices get issued.",
      solution:
        "We start with design review and risk assessment and stay until you're ready for the inspector. CE marking, ISO 12100 for machine risk assessment and ISO 13849-1 for safety related control systems are checked against Indian law and your state's rules. Your global auditors and local inspectors can then see how each risk is controlled.",
      services: [
        "ISO 12100 Machine Risk Assessment",
        "ISO 13849-1 Control System Safety",
        "CE Marking to Indian Law Gap Review",
        "Machinery Safety Audit",
        "HAZOP for Automated Systems",
        "Regulatory Submission Support",
      ],
    },
  ];

  return (
    <div style={{ backgroundColor: "#ffffff" }}>

      {/* =====================
          HERO SECTION
          ===================== */}
      {/* Phones: leave 32px between the header and the top box. The fixed
          header is 75px tall and overlaps the page (75 + 32 = 107). Browsers
          matched by @supports use a sticky header that takes its own space. */}
      <style>{`
        @media (max-width: 600px) {
          .mnc-hero {
            padding-top: 107px !important;
            padding-bottom: 32px !important;
          }
        }
        @supports (-moz-appearance: none) or (-webkit-touch-callout: none) {
          @media (max-width: 600px) {
            .mnc-hero {
              padding-top: 32px !important;
            }
          }
        }
      `}</style>
      <section
        className="mnc-hero"
        style={{
          backgroundColor: "#1f3e66",
          padding: "130px 5% 70px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundImage:
              "repeating-linear-gradient(90deg, rgba(255,193,7,0.04) 0px, rgba(255,193,7,0.04) 1px, transparent 1px, transparent 80px)",
            pointerEvents: "none",
          }}
        />

        <div style={{ position: "relative", maxWidth: "900px", margin: "0 auto" }}>
          <div
            style={{
              display: "inline-block",
              backgroundColor: "rgba(255,193,7,0.15)",
              border: "1px solid rgba(255,193,7,0.4)",
              color: "#ffc107",
              fontSize: "0.78rem",
              fontWeight: "700",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              padding: "6px 16px",
              borderRadius: "3px",
              marginBottom: "28px",
            }}
          >
            InSafety Services · Advisory
          </div>

          <div style={{ display: "table", margin: "0 auto 28px" }}>
          <h1
            style={{
              fontSize: "clamp(2rem, 5vw, 3.2rem)",
              fontWeight: "700",
              color: "#ffffff",
              lineHeight: "1.2",
              marginBottom: "12px",
            }}
          >
            Global MNC Desk
          </h1>

          <div
            style={{
              width: "100%",
              height: "4px",
              backgroundColor: "#ffc107",
              margin: "0",
              borderRadius: "2px",
            }}
          />
          </div>

          <p
            style={{
              fontSize: "clamp(1rem, 2.5vw, 1.25rem)",
              color: "rgba(255,255,255,0.85)",
              lineHeight: "1.7",
              marginBottom: "0",
              fontWeight: "400",
            }}
          >
            Health and safety support for multinational companies
            operating or expanding in India
          </p>
        </div>
      </section>

      {/* =====================
          INTRODUCTION BLOCK
          ===================== */}
      <section
        style={{
          padding: "70px 5%",
          backgroundColor: "#f4f7fa",
        }}
      >
        <div
          style={{
            maxWidth: "900px",
            margin: "0 auto",
            borderLeft: "5px solid #007bff",
            paddingLeft: "32px",
          }}
        >
          <h2
            style={{
              fontSize: "1.7rem",
              fontWeight: "700",
              color: "#1f3e66",
              marginBottom: "20px",
              lineHeight: "1.3",
            }}
          >
            Bridging International Standards with Indian Statutory Compliance
          </h2>
          <p
            style={{
              fontSize: "1.08rem",
              color: "#444",
              lineHeight: "1.8",
              marginBottom: "16px",
            }}
          >
            Setting up an office or a plant in India means dealing with national
            law, state rules and local authorities, while head office still
            expects its own safety standards to be met. You end up answering
            to both.
          </p>
          <p
            style={{
              fontSize: "1.08rem",
              color: "#444",
              lineHeight: "1.8",
              marginBottom: "16px",
            }}
          >
            I&apos;m the Principal Safety Consultant here, with 35 years of experience
            across APAC, EMEA and India, including work for multinational
            organisations in banking, shipping, technology and manufacturing.
            My job is to connect your global requirements with what Indian
            regulators will ask of you.
          </p>
          <p
            style={{
              fontSize: "1.08rem",
              color: "#1f3e66",
              lineHeight: "1.8",
              fontWeight: "600",
              marginBottom: "0",
            }}
          >
            In practice, that means fitting your corporate standards to the OSH
            Code 2020, the National Building Code and the rules of whichever
            state or union territory you work in.
          </p>
        </div>
      </section>

      {/* =====================
          CAPABILITY CARDS
          ===================== */}
      <section style={{ padding: "70px 5%", backgroundColor: "#ffffff" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

          <h2
            style={{
              fontSize: "1.5rem",
              fontWeight: "700",
              color: "#1f3e66",
              textAlign: "center",
              marginBottom: "8px",
            }}
          >
            Three Areas Where MNCs Usually Need Help
          </h2>
          <p
            style={{
              textAlign: "center",
              color: "#666",
              fontSize: "1rem",
              marginBottom: "55px",
              lineHeight: "1.6",
            }}
          >
            Each one starts from the rules and site pressures a global company
            faces in India.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
            {cards.map((card, index) => (
              <div
                key={index}
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #dde4ed",
                  borderRadius: "10px",
                  overflow: "hidden",
                  boxShadow: "0 4px 20px rgba(31,62,102,0.07)",
                }}
              >
                {/* Card header band */}
                <div
                  style={{
                    backgroundColor: "#1f3e66",
                    padding: "20px 30px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "12px",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
                    <span
                      style={{
                        fontSize: "2.2rem",
                        fontWeight: "800",
                        color: "rgba(255,193,7,0.35)",
                        lineHeight: "1",
                        minWidth: "48px",
                      }}
                    >
                      {card.number}
                    </span>
                    <h3
                      style={{
                        fontSize: "1.25rem",
                        fontWeight: "700",
                        color: "#ffffff",
                        margin: "0",
                        lineHeight: "1.3",
                      }}
                    >
                      {card.title}
                    </h3>
                  </div>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      color: "rgba(255,255,255,0.55)",
                      fontStyle: "italic",
                    }}
                  >
                    {card.label}
                  </span>
                </div>

                {/* Card body */}
                <div
                  style={{
                    padding: "30px",
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                    gap: "30px",
                  }}
                >
                  {/* Challenge */}
                  <div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        marginBottom: "12px",
                      }}
                    >
                      <div
                        style={{
                          width: "8px",
                          height: "8px",
                          backgroundColor: "#e74c3c",
                          borderRadius: "50%",
                          flexShrink: 0,
                        }}
                      />
                      <span
                        style={{
                          fontSize: "0.78rem",
                          fontWeight: "700",
                          color: "#e74c3c",
                          textTransform: "uppercase",
                          letterSpacing: "0.1em",
                        }}
                      >
                        The Challenge
                      </span>
                    </div>
                    <p
                      style={{
                        fontSize: "0.98rem",
                        color: "#555",
                        lineHeight: "1.75",
                        margin: "0",
                      }}
                    >
                      {card.challenge}
                    </p>
                  </div>

                  {/* Solution */}
                  <div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        marginBottom: "12px",
                      }}
                    >
                      <div
                        style={{
                          width: "8px",
                          height: "8px",
                          backgroundColor: "#007bff",
                          borderRadius: "50%",
                          flexShrink: 0,
                        }}
                      />
                      <span
                        style={{
                          fontSize: "0.78rem",
                          fontWeight: "700",
                          color: "#007bff",
                          textTransform: "uppercase",
                          letterSpacing: "0.1em",
                        }}
                      >
                        Our Solution
                      </span>
                    </div>
                    <p
                      style={{
                        fontSize: "0.98rem",
                        color: "#555",
                        lineHeight: "1.75",
                        margin: "0 0 20px",
                      }}
                    >
                      {card.solution}
                    </p>

                    {/* Service tags */}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      {card.services.map((service, i) => (
                        <span
                          key={i}
                          style={{
                            display: "inline-block",
                            backgroundColor: "#eef3fa",
                            border: "1px solid #c8d8ef",
                            color: "#1f3e66",
                            fontSize: "0.78rem",
                            fontWeight: "600",
                            padding: "4px 10px",
                            borderRadius: "3px",
                          }}
                        >
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================
          TRUST STRIP
          ===================== */}
      <section
        style={{
          backgroundColor: "#f4f7fa",
          padding: "55px 5%",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <p
            style={{
              fontSize: "0.82rem",
              fontWeight: "700",
              color: "#999",
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              marginBottom: "28px",
            }}
          >
            Principal Consultant · Global Delivery Track Record
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "12px",
              marginBottom: "36px",
            }}
          >
            {[
              "Banking & Finance",
              "Shipping & Maritime",
              "Technology & IT",
              "Telecommunications",
              "Chemical & Process",
              "Heavy Manufacturing",
              "Ports & Terminals",
              "Infrastructure & EPC",
            ].map((sector, i) => (
              <span
                key={i}
                style={{
                  display: "inline-block",
                  backgroundColor: "#ffffff",
                  border: "1px solid #c8d8ef",
                  color: "#1f3e66",
                  fontSize: "0.82rem",
                  fontWeight: "600",
                  padding: "7px 14px",
                  borderRadius: "4px",
                }}
              >
                {sector}
              </span>
            ))}
          </div>

          <p
            style={{
              fontSize: "1rem",
              color: "#555",
              lineHeight: "1.8",
              maxWidth: "750px",
              margin: "0 auto",
            }}
          >
            Over 35 years in health, safety and environment work. That includes
            company-wide safety programmes across APAC, EMEA and India for
            multinationals in banking, shipping, technology, chemicals and
            heavy industry.
          </p>
        </div>
      </section>

      {/* =====================
          WHY THIS DESK EXISTS
          ===================== */}
      <section style={{ padding: "70px 5%", backgroundColor: "#ffffff" }}>
        <div
          style={{
            maxWidth: "1000px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(400px, 100%), 1fr))",
            gap: "28px",
          }}
        >
          {[
            {
              icon: "⚖",
              title: "You Deal With the Principal",
              body:
                "From the boardroom briefing to the walk round your site, you work directly with the Principal Consultant.",
            },
            {
              icon: "🌐",
              title: "Boardroom and Shop Floor",
              body:
                "We advise VPs and managing directors on strategy, then help site teams carry it out. The managers in between aren't skipped.",
            },
            {
              icon: "📋",
              title: "Indian Regulatory Depth",
              body:
                "Hands-on working knowledge of DISH, CIMAH, PNGRB, PESO, OISD, the OSH Code 2020 and the National Building Code, which an adviser based outside India may not have.",
            },
            {
              icon: "✅",
              title: "Safety From the Start",
              body:
                "Bring us in while you're still deciding on strategy, design or procurement. Fixing compliance just before a facility opens is a much harder job.",
            },
          ].map((point, i) => (
            <div
              key={i}
              style={{
                padding: "28px",
                backgroundColor: "#f4f7fa",
                borderRadius: "8px",
                borderTop: "4px solid #1f3e66",
              }}
            >
              <div
                style={{
                  fontSize: "1.6rem",
                  marginBottom: "14px",
                  lineHeight: "1",
                }}
              >
                {point.icon}
              </div>
              <h4
                style={{
                  fontSize: "1rem",
                  fontWeight: "700",
                  color: "#1f3e66",
                  marginBottom: "10px",
                  lineHeight: "1.4",
                }}
              >
                {point.title}
              </h4>
              <p
                style={{
                  fontSize: "0.96rem",
                  color: "#555",
                  lineHeight: "1.7",
                  margin: "0",
                }}
              >
                {point.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* =====================
          FINAL CTA
          ===================== */}
      <section
        style={{
          backgroundColor: "#1f3e66",
          padding: "70px 5%",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "700px", margin: "0 auto" }}>
          <h2
            style={{
              fontSize: "clamp(1.5rem, 4vw, 2.2rem)",
              fontWeight: "700",
              color: "#ffffff",
              marginBottom: "16px",
              lineHeight: "1.3",
            }}
          >
            Ready to Build Safe, Compliant Operations in India?
          </h2>
          <p
            style={{
              fontSize: "1.05rem",
              color: "rgba(255,255,255,0.8)",
              lineHeight: "1.7",
              marginBottom: "36px",
            }}
          >
            Start with a confidential conversation, with no obligation. Tell us
            what you&apos;re planning in India, and we&apos;ll tell you honestly where
            the safety and compliance gaps are likely to be.
          </p>
          <Link
            href="/#contact-form-anchor"
            className="cta-btn"
            style={{ display: "inline-block", fontSize: "1.05rem" }}
          >
            Consult the Global Desk
          </Link>
          <p
            style={{
              marginTop: "20px",
              fontSize: "0.88rem",
              color: "rgba(255,255,255,0.5)",
            }}
          >
            Direct access to Principal Consultant &nbsp;·&nbsp; Chandarsingh Mehta &nbsp;·&nbsp;{" "}
            <a
              href="mailto:chandarsingh@insafetyservices.com"
              style={{
                color: "#ffc107",
                textDecoration: "none",
                fontWeight: "600",
              }}
            >
              chandarsingh@insafetyservices.com
            </a>
          </p>
        </div>
      </section>

    </div>
  );
}
