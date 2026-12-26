import Link from "next/link";
// app/safety-audits-management-systems/page.js
export const dynamic = "force-static";

const pageUrl = "https://www.insafetyservices.com/safety-audits-management-systems";
const pageTitle = "Safety Audits and ISO 45001 in India";
const pageDescription =
  "Independent safety audits (IS 14489), legal compliance reviews, HIRA, ISO 45001 and IMS readiness for plants, warehouses and sites across India.";
const shareImage = "https://www.insafetyservices.com/insafety-share-hse.png";

/* ============================
   SEO METADATA
   The layout adds "| InSafety Services" to the title.
   ============================ */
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

/* ============================
   "WHICH AUDIT?" GUIDE
   ============================ */
const guide = [
  ["An outside view of how safety works", "Industrial safety audit", "safety-audit"],
  ["Knowing which laws apply to you", "Legal compliance audit", "legal"],
  ["Risk assessment for daily work", "HIRA and JSA", "hira"],
  ["A working safety system", "Safety management system", "sms"],
  ["Preparing for ISO 45001", "ISO 45001 readiness", "iso45001"],
  ["Quality, environment and safety together", "IMS readiness", "ims"],
  ["High-risk jobs under control", "Work control systems", "work-control"],
  ["Contractors on your site", "Contractor safety management", "contractors"],
  ["Building and project sites", "Construction site audits", "construction"],
  ["Machines and guarding", "Machine safety audit", "machine"],
  ["After an incident", "Incident investigation", "incidents"],
];

/* ============================
   STYLES
   ============================ */
const css = `
  .sam { background: #ffffff; color: #333333; }
  .sam-hero {
    background: #1f3e66;
    padding: 130px 5% 60px;
    text-align: center;
  }
  .sam-hero h1 {
    color: #ffffff;
    font-size: clamp(1.6rem, 4vw, 2.4rem);
    max-width: 820px;
    margin: 0 auto 20px;
  }
  .sam-hero p {
    color: #e3ebf6;
    max-width: 700px;
    margin: 0 auto 16px;
    font-size: 1.05rem;
    line-height: 1.7;
  }
  .sam-hero p.sam-quals { color: #b3d4ff; font-size: 0.92rem; margin-bottom: 28px; }
  .sam-hero p.sam-note { font-size: 0.9rem; margin: 16px auto 0; max-width: 520px; }
  .sam-hero a.sam-mail { color: #ffc107; }
  .sam-wrap { max-width: 820px; margin: 0 auto; padding: 0 5%; }
  .sam-block { padding: 34px 0; border-bottom: 1px solid #e0e6ee; scroll-margin-top: 100px; }
  .sam-block h2 { color: #1f3e66; font-size: 1.4rem; margin-bottom: 14px; }
  .sam-block h3 { color: #1f3e66; font-size: 1.02rem; margin: 18px 0 6px; }
  .sam-block p { line-height: 1.75; margin-bottom: 12px; }
  .sam-block p:last-child { margin-bottom: 0; }
  .sam-block p a { color: #1f3e66; text-decoration: underline; }
  .sam-block ul { padding-left: 20px; }
  .sam-block li { line-height: 1.7; margin-bottom: 8px; }
  .sam-guide { list-style: none; }
  .sam-block ul.sam-guide { padding-left: 0; }
  .sam-guide li { margin: 0; border-top: 1px solid #e0e6ee; }
  .sam-guide a {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    padding: 11px 4px;
    text-decoration: none;
    color: #333333;
  }
  .sam-guide a strong { color: #1f3e66; text-align: right; flex: 0 0 38%; }
  .sam-guide a:hover { background: #f4f7fa; }
  .sam-scope, .sam-buy { background: #f4f7fa; border-left: 4px solid #ffc107; border-radius: 6px; padding: 24px; margin: 34px 0; }
  .sam-scope h2, .sam-buy h2 { color: #1f3e66; font-size: 1.3rem; margin-bottom: 12px; }
  .sam-scope p, .sam-buy p { line-height: 1.7; margin-bottom: 12px; }
  .sam-scope p:last-child, .sam-buy p:last-child { margin-bottom: 0; }
  .sam-buy ul { padding-left: 20px; margin-bottom: 14px; }
  .sam-buy li { line-height: 1.7; margin-bottom: 4px; }
  @media (max-width: 600px) {
    .sam-hero { padding: 107px 5% 40px; }
    .sam-block { scroll-margin-top: 90px; }
    .sam-guide a { flex-direction: column; align-items: flex-start; gap: 3px; }
    .sam-guide a strong { text-align: left; flex: none; }
  }
  @supports (-moz-appearance: none) or (-webkit-touch-callout: none) {
    @media (max-width: 600px) {
      .sam-hero { padding-top: 32px; }
    }
  }
`;

function CallToAction() {
  return (
    <>
      <Link href="/#contact-form-anchor" className="cta-btn">
        Discuss your audit
      </Link>
      <p className="sam-note">
        Send a short note on the type of site, the State, how many sites, and what you want audited.
      </p>
    </>
  );
}

/* ============================
   PAGE
   ============================ */
export default function SafetyAuditsManagementSystemsPage() {
  return (
    <div className="sam">
      <style>{css}</style>

      <section className="sam-hero">
        <h1>Safety Audits and Management Systems for Plants, Warehouses and Sites</h1>
        <p>
          We audit how safety really works on your site, then help you close the gaps. Reviews run at your plant,
          warehouse, container freight station, port or construction site, anywhere in India. Past work covers
          industrial plants, warehouses, container freight stations and ports.
        </p>
        <p>
          Chandarsingh Mehta leads the work, with 35 years in health, safety and environment behind it.
        </p>
        <p className="sam-quals">B.Sc. Chemistry, PGDEE, ADIS, DIS, TechIOSH</p>
        <CallToAction />
      </section>

      <div className="sam-wrap">
        <section className="sam-block">
          <h2>Which audit do you need?</h2>
          <p>Start with what you want to know.</p>
          <ul className="sam-guide">
            {guide.map(([need, topic, id]) => (
              <li key={id}>
                <a href={`#${id}`}>
                  <span>{need}</span>
                  <strong>{topic}</strong>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="sam-scope">
          <h2>What these audits are, and aren&apos;t</h2>
          <p>
            These are third-party reviews against Indian and international standards. They aren&apos;t statutory safety
            audits by an auditor recognised under a State&apos;s safety audit rules, for example the Maharashtra
            Factories (Safety Audit) Rules, 2014. We don&apos;t issue ISO certificates. That comes from an accredited
            certification body.
          </p>
          <p>
            We have no commercial interest in your contractors or suppliers, and our findings never name a product or a
            provider. A statutory audit meets a legal duty. A third-party review shows you where you really stand, and
            you can have both.
          </p>
        </section>

        <section className="sam-block" id="safety-audit">
          <h2>Industrial safety audit</h2>
          <p>
            A third-party safety audit gives plant heads and EHS teams an outside view of how safety works on site. We
            audit against IS 14489, the Indian code of practice for occupational health and safety audits, alongside
            ISO 45001 and the laws that apply to you.
          </p>
          <p>
            Every finding goes into a register with a RAG rating, an owner and a closure date. We follow up on
            closure if you want us to. If you run several sites, we audit them to the same criteria so the results compare.
          </p>
        </section>

        <section className="sam-block" id="legal">
          <h2>Legal compliance audit</h2>
          <p>
            We check your site against the safety laws that apply to it and build a compliance register: what applies,
            what you hold, what&apos;s missing. We follow the approach in IS 15793, the Indian standard on managing
            legal compliance.
          </p>
          <p>
            The OSH Code, 2020 has applied since 21 November 2025, and Central and State rules differ by State and by
            type of site, so we confirm both before anything else. Many warehouses and container freight stations
            aren&apos;t registered as factories, so different rules apply to them.
          </p>
          <p>This is a compliance review. It isn&apos;t a legal opinion.</p>
        </section>

        <section className="sam-block" id="hira">
          <h2>HIRA and JSA</h2>
          <p>
            Hazard identification and risk assessment (HIRA) and job safety analysis (JSA) for routine and non-routine
            work, such as loading, lifting, maintenance and contractor jobs. We review the register you have, or build
            one with your team, and we check the controls on the floor, not just on paper.
          </p>
          <p>
            To choose a method, read our guide to <a href="/resources/safety-risk-assessment">safety risk assessment</a>. For process hazards like HAZOP and consequence studies, see our{" "}
            <a href="/major-hazard-risk-studies">major hazard and risk studies</a> page.
          </p>
        </section>

        <section className="sam-block" id="sms">
          <h2>Safety management system</h2>
          <p>
            For companies that want a working safety system without chasing a certificate. We design a system around
            how your site actually runs, or review the one you have: policy, roles, procedures people can follow, KPIs
            that mean something, and a review cycle. Short manuals and plain-language SOPs, not binders.
          </p>
        </section>

        <section className="sam-block" id="iso45001">
          <h2>ISO 45001 readiness</h2>
          <p>
            For companies preparing for ISO 45001 certification, or for a surveillance audit. We run a gap assessment
            against the standard, review your documents, support your internal audits and help you close findings.
          </p>
          <p>
            The audit and the certificate come from an accredited certification body, never from us. The standard
            itself doesn&apos;t require certification, so if a system without one serves you better, we&apos;ll say so.
          </p>
        </section>

        <section className="sam-block" id="ims">
          <h2>IMS readiness</h2>
          <p>
            For companies merging quality, environment and safety into one lean system, covering ISO 9001, ISO 14001
            and ISO 45001 together. One policy, one set of procedures, one internal audit programme and one management
            review, so you stop auditing the same thing three times.
          </p>
          <p>We assess readiness, close the gaps and prepare you for the certification body&apos;s audit.</p>
        </section>

        <section className="sam-block" id="work-control">
          <h2>Work control systems</h2>
          <p>
            Permit to work (PTW), lockout and tagout (LOTO) and confined space entry decide whether high-risk jobs are
            controlled or just signed off. We design or review the system, then audit how it runs on the shop floor.
            Are permits issued after a site check? Are isolations proved? Who watches the job, and what happens at
            shift change? Hot work and work at height permits are covered too.
          </p>
          <p>
            Before you audit height work, see our{" "}
            <a href="/resources/work-at-height-training">work at height diagnosis checklist</a>.
          </p>
          <p>
            Teaching your people these topics is on our <a href="/safety-training-leadership">safety training</a>{" "}
            page.
          </p>
        </section>

        <section className="sam-block" id="contractors">
          <h2>Contractor safety management</h2>
          <p>
            Contractors do much of the risky work on most sites. We review how you select, onboard, supervise and
            review them: pre-qualification, site induction, permits, supervision and safety KPIs. We also audit
            contractors on your site, so you see what the paperwork doesn&apos;t.
          </p>
        </section>

        <section className="sam-block" id="construction">
          <h2>Construction site audits</h2>
          <p>
            We audit civil, fit-out and industrial construction sites, including scaffolding, excavation and lifting,
            against IS 15883 Part 5 (health and safety management for construction projects) and the laws that apply.
            For project owners, periodic audits through the project stop the same problems repeating from site to
            site.
          </p>
        </section>

        <section className="sam-block" id="machine">
          <h2>Machine safety audit</h2>
          <p>
            We look at the hazards at the machine itself: guarding, interlocks, emergency stops and safe access. We
            walk the shop floor, check that guards and guarding devices, including light curtains, are present, fixed
            and working, and rate what we find. Presses, conveyors and rotating equipment are the usual starting
            points.
          </p>
          <p>We don&apos;t design safety circuits or calculate performance levels.</p>
        </section>

        <section className="sam-block" id="incidents">
          <h2>Incident investigation</h2>
          <p>
            After a serious incident or a near miss, we investigate independently and look for root causes, not just
            the last mistake. We use Why-Why, fishbone or barrier analysis, depending on the event, then check that the
            actions were closed and worked.
          </p>
          <p>We don&apos;t give legal opinions, and statutory reporting stays with you.</p>
        </section>

        <section className="sam-buy">
          <h2>Booking an audit? Here&apos;s what helps</h2>
          <p>Send what you have from this list. Gaps are fine at the first enquiry.</p>
          <ul>
            <li>The type of site and the State</li>
            <li>How many sites</li>
            <li>Whether you want a review against a standard, or help preparing for a certification audit</li>
            <li>Any earlier audit report</li>
            <li>Your existing procedures, if you have them</li>
          </ul>
          <p>
            InSafety Services, Thane, Maharashtra. GSTIN: 27ABXPM5408L1ZX. Vendor registration documents are available
            on request.
          </p>
        </section>

        <section className="sam-block">
          <h2>Common questions</h2>
          <h3>How is this different from a statutory safety audit?</h3>
          <p>
            Where a recognised auditor is required, it has to be one. Our review shows where you really stand, before
            or between those audits.
          </p>
          <h3>Can you certify us to ISO 45001?</h3>
          <p>No. Only an accredited certification body can. We prepare you for it.</p>
          <h3>Do you audit warehouses and container freight stations that aren&apos;t factories?</h3>
          <p>Yes. We use IS 14489, ISO 45001 and the laws that apply to them.</p>
          <h3>Can you audit several sites to one standard?</h3>
          <p>Yes. Same criteria, one findings register, ratings you can compare.</p>
          <h3>Which standards do you audit against?</h3>
          <p>
            IS 14489 for the audit, ISO 45001 for the system, IS 15793 for legal compliance and IS 15883 Part 5 for
            construction. We add OEM and other Indian and international standards where they fit, and we agree the
            criteria in writing first.
          </p>
        </section>
      </div>

      <section className="sam-hero" style={{ paddingTop: "50px" }}>
        <p>
          Prefer email? Write to{" "}
          <a className="sam-mail" href="mailto:chandarsingh@insafetyservices.com">
            chandarsingh@insafetyservices.com
          </a>{" "}
          or call +91 90827 66847.
        </p>
        <CallToAction />
      </section>
    </div>
  );
}
