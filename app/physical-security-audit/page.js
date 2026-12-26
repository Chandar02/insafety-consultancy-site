import Link from "next/link";
// app/physical-security-audit/page.js
export const dynamic = "force-static";

const pageUrl = "https://www.insafetyservices.com/physical-security-audit";
const pageTitle = "Physical Security and ISPS Audit";
const pageDescription =
  "Physical security and ISPS audits for ports, CFS, ICD and warehouses in India: risk assessment, access control, CCTV, guards, AEO and TAPA.";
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
   "WHAT DO YOU NEED?" GUIDE
   ============================ */
const guide = [
  ["A full site security audit", "Physical security audit", "audit"],
  ["Not sure what the risks are", "Security risk assessment", "risk"],
  ["Gates, wall and visitors", "Perimeter, gates and access control", "perimeter"],
  ["Are our cameras enough", "CCTV coverage and control room", "cctv"],
  ["Guards and the agency", "Guards and post orders", "guards"],
  ["Cargo theft and seals", "Cargo, seals and customs duties", "cargo"],
  ["A port or terminal", "ISPS Code audit", "isps"],
  ["Standards and status", "ISO 28000, AEO and TAPA", "schemes"],
];

/* ============================
   STYLES
   ============================ */
const css = `
  .pse { background: #ffffff; color: #333333; }
  .pse-hero {
    background: #1f3e66;
    padding: 130px 5% 60px;
    text-align: center;
  }
  .pse-hero h1 {
    color: #ffffff;
    font-size: clamp(1.6rem, 4vw, 2.4rem);
    max-width: 820px;
    margin: 0 auto 20px;
  }
  .pse-hero p {
    color: #e3ebf6;
    max-width: 700px;
    margin: 0 auto 16px;
    font-size: 1.05rem;
    line-height: 1.7;
  }
  .pse-hero p.pse-quals { color: #b3d4ff; font-size: 0.92rem; margin-bottom: 28px; }
  .pse-hero p.pse-note { font-size: 0.9rem; margin: 16px auto 0; max-width: 520px; }
  .pse-hero a.pse-mail { color: #ffc107; }
  .pse-wrap { max-width: 820px; margin: 0 auto; padding: 0 5%; }
  .pse-block { padding: 34px 0; border-bottom: 1px solid #e0e6ee; scroll-margin-top: 100px; }
  .pse-block h2 { color: #1f3e66; font-size: 1.4rem; margin-bottom: 14px; }
  .pse-block h3 { color: #1f3e66; font-size: 1.02rem; margin: 18px 0 6px; }
  .pse-block p { line-height: 1.75; margin-bottom: 12px; }
  .pse-block p:last-child { margin-bottom: 0; }
  .pse-block p a { color: #1f3e66; text-decoration: underline; }
  .pse-block ul { padding-left: 20px; }
  .pse-block li { line-height: 1.7; margin-bottom: 8px; }
  .pse-guide { list-style: none; }
  .pse-block ul.pse-guide { padding-left: 0; }
  .pse-guide li { margin: 0; border-top: 1px solid #e0e6ee; }
  .pse-guide a {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    padding: 11px 4px;
    text-decoration: none;
    color: #333333;
  }
  .pse-guide a strong { color: #1f3e66; text-align: right; flex: 0 0 38%; }
  .pse-guide a:hover { background: #f4f7fa; }
  .pse-scope, .pse-buy { background: #f4f7fa; border-left: 4px solid #ffc107; border-radius: 6px; padding: 24px; margin: 34px 0; }
  .pse-scope h2, .pse-buy h2 { color: #1f3e66; font-size: 1.3rem; margin-bottom: 12px; }
  .pse-scope p, .pse-buy p { line-height: 1.7; margin-bottom: 12px; }
  .pse-scope p:last-child, .pse-buy p:last-child { margin-bottom: 0; }
  .pse-buy ul { padding-left: 20px; margin-bottom: 14px; }
  .pse-buy li { line-height: 1.7; margin-bottom: 4px; }
  @media (max-width: 600px) {
    .pse-hero { padding: 107px 5% 40px; }
    .pse-block { scroll-margin-top: 90px; }
    .pse-guide a { flex-direction: column; align-items: flex-start; gap: 3px; }
    .pse-guide a strong { text-align: left; flex: none; }
  }
  @supports (-moz-appearance: none) or (-webkit-touch-callout: none) {
    @media (max-width: 600px) {
      .pse-hero { padding-top: 32px; }
    }
  }
`;

function CallToAction() {
  return (
    <>
      <Link href="/#contact-form-anchor" className="cta-btn">
        Discuss your site security
      </Link>
      <p className="pse-note">Send a short note on the site and what worries you.</p>
    </>
  );
}

/* ============================
   PAGE
   ============================ */
export default function PhysicalSecurityAuditPage() {
  return (
    <div className="pse">
      <style>{css}</style>

      <section className="pse-hero">
        <h1>Physical Security Audit for Ports, Terminals, CFS, ICD and Warehouses</h1>
        <p>
          We look at how well your site is protected against theft, intrusion and insider misuse, and say what needs
          to change. We audit ports, terminals, container freight stations, ICDs and warehouses anywhere in India.
        </p>
        <p>
          Chandarsingh Mehta leads the work, with 35 years in health, safety and environment behind it. Site security
          work has covered container freight stations, terminals and ports.
        </p>
        <CallToAction />
      </section>

      <div className="pse-wrap">
        <section className="pse-block">
          <h2>What do you need?</h2>
          <p>Start with what you want to know.</p>
          <ul className="pse-guide">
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

        <section className="pse-scope">
          <h2>What these audits are, and aren&apos;t</h2>
          <p>
            These are third-party security audits and reviews. We report findings and say what needs to change. We
            don&apos;t supply or install security equipment, supply guards or run a security agency. A company linked
            to our principal supplies CCTV. Our findings never name a product or provider.
          </p>
          <p>
            ISO, ASIS and TAPA standards are voluntary unless law, a contract or your own policy makes them binding. A
            legal breach is reported as non-compliance. A gap against a voluntary standard is reported as a risk
            finding.
          </p>
          <p>
            We don&apos;t approve port facility security plans, grant AEO status or issue TAPA certificates. Our audits
            don&apos;t replace any statutory audit or verification.
          </p>
        </section>

        <section className="pse-block" id="audit">
          <h2>Physical security audit</h2>
          <p>
            A security audit that starts with a checklist finds missing fences. One that starts with what can go wrong
            finds the problem you&apos;d actually have. We start from the site: what&apos;s worth stealing or damaging,
            who could reach it, and how long the barriers hold against how long a response takes. Then we walk the site
            and test what&apos;s on paper. Does the camera cover what the control room thinks it covers? Can a guard
            reach the far corner in the time the plan says? Night visits are part of the audit when you agree to them.
          </p>
        </section>

        <section className="pse-block" id="risk">
          <h2>Security risk assessment</h2>
          <p>
            Guard numbers, camera positions and gate rules should follow from a risk assessment, not the other way
            round. We score the credible scenarios for your site: pilferage, forged exit documents, insider collusion,
            vehicle breach, intrusion at night. Each is rated on threat, vulnerability and consequence. We use ISO
            31000:2018 as the method. It&apos;s guidance, not a certifiable standard. The ASIS Security Risk Assessment
            Standard is our reference. If you already have a risk assessment, we test it instead of starting again.
          </p>
        </section>

        <section className="pse-block" id="perimeter">
          <h2>Perimeter, gates and access control</h2>
          <p>
            Wall or fence height and continuity, gaps at the base, anything stacked against it that helps a climber,
            lighting along the line. At the gates: how vehicles and drivers are checked in and out, how documents are
            matched to containers and seals, and how visitors and contractors are logged and escorted. We test the
            process with live transactions, not only the register.
          </p>
          <p>
            For each scenario we ask what deters, what detects, what delays and who responds, with the ASIS Physical
            Asset Protection Standard as a reference. Yard traffic is covered on our{" "}
            <a href="/workplace-transport-fleet-safety">workplace transport</a> page.
          </p>
        </section>

        <section className="pse-block" id="cctv">
          <h2>CCTV coverage and control room</h2>
          <p>
            We check what the cameras cover and what they record: blind spots, night image quality, retention, and
            whether footage can be found and exported when it&apos;s needed. We review how the control room works: who
            watches, how alerts are raised, and what happens when something is seen.
          </p>
          <p>
            We assess cameras by what they need to see and record. We don&apos;t name brands, and we don&apos;t take
            supply or maintenance work at sites we&apos;ve audited.
          </p>
        </section>

        <section className="pse-block" id="guards">
          <h2>Guards and post orders</h2>
          <p>
            How many guards, where they stand and what their post orders say, set against the risk assessment. Night and
            weekend cover, handovers, training and supervision. We also check the guarding contractor: the licence under
            the Private Security Agencies (Regulation) Act, 2005 (PSARA) and the records behind it. We don&apos;t supply
            guards, and we&apos;re not a security agency.
          </p>
        </section>

        <section className="pse-block" id="cargo">
          <h2>Cargo, seals and customs duties</h2>
          <p>
            How containers and cargo are controlled from gate to exit: seal checks, container identity checks,
            examination areas and the movement of cargo out of the yard. For container seals we use ISO 17712 as the
            reference.
          </p>
          <p>
            For CFS and ICD operators, the Handling of Cargo in Customs Areas Regulations, 2009 (HCCAR) set the
            custodian&apos;s duties, including the security the custodian must provide. We treat those duties as one
            input to the audit, not its whole scope. Customs notices change, so we read the current ones for your port
            before the site visit.
          </p>
        </section>

        <section className="pse-block" id="isps">
          <h2>ISPS Code audit for ports and terminals</h2>
          <p>
            The ISPS Code covers ships on international voyages and the port facilities that serve them. For a port
            facility or terminal we review the port facility security assessment and the security plan, then check how
            the plan runs on the ground: access control to restricted areas, monitoring and patrols, handling of cargo
            and ship&apos;s stores, drills and exercises, and the records. We don&apos;t approve security plans, and our
            audit doesn&apos;t replace any audit or verification by the authorities. India&apos;s port security rules
            are changing, so we work from the current rules at the time of the audit.
          </p>
        </section>

        <section className="pse-block" id="schemes">
          <h2>ISO 28000, AEO and TAPA readiness</h2>
          <p>
            ISO 28000:2022 sets requirements for a security management system, including supply chain security. AEO is
            the Customs programme for trusted operators. Its AEO-LO certificate is for logistics providers, custodians
            and terminal operators, among others, and its criteria cover the physical security of premises. TAPA&apos;s
            Facility Security Requirements (FSR) cover warehouse security, and its Guarding Security Requirements (GSR)
            cover guarding.
          </p>
          <p>
            We can review your site against any of these and list the gaps. We don&apos;t certify or grant status. A
            certificate comes from a certification body, AEO status from Customs, and TAPA certification from a
            TAPA-approved audit body.
          </p>
        </section>

        <section className="pse-buy">
          <h2>Booking an audit? Here&apos;s what helps</h2>
          <p>Send what you have from this list. Gaps are fine at the first enquiry.</p>
          <ul>
            <li>The type of site and the State</li>
            <li>Your security plan</li>
            <li>The camera layout</li>
            <li>Recent incident reports</li>
          </ul>
          <p>
            InSafety Services, Thane, Maharashtra. GSTIN: 27ABXPM5408L1ZX. Vendor registration documents are available
            on request.
          </p>
        </section>

        <section className="pse-block">
          <h2>Common questions</h2>
          <h3>Which standard do you audit against?</h3>
          <p>
            Customs rules set duties for approved CFS and ICD operators, and the ISPS Code applies to port facilities that
            serve international shipping. ISO 28000 and TAPA are voluntary unless a contract or your policy adopts them.
            We name the reference behind each finding, so you know which is which.
          </p>
          <h3>Do you audit at night?</h3>
          <p>Yes, if you agree to it. Night cover is usually thinner than day cover, so we want to see it.</p>
          <h3>Will you tell us which cameras to buy?</h3>
          <p>
            No. We say what the cameras need to see and record. You choose the product and the supplier. A company
            linked to our principal supplies CCTV, which is why our findings never name a product or provider.
          </p>
          <h3>Can you audit several sites the same way?</h3>
          <p>
            Yes. We use the same criteria and rating at every site, so the results compare. Depth can differ: a small
            yard doesn&apos;t need the same testing as a large CFS.
          </p>
          <h3>Do you supply guards or a certificate?</h3>
          <p>
            No to both. We&apos;re not a security agency. For ISO 28000, AEO and TAPA we do gap reviews, and any
            certificate or status comes from the body that grants it.
          </p>
        </section>
      </div>

      <section className="pse-hero" style={{ paddingTop: "50px" }}>
        <p>
          Prefer email? Write to{" "}
          <a className="pse-mail" href="mailto:chandarsingh@insafetyservices.com">
            chandarsingh@insafetyservices.com
          </a>{" "}
          or call +91 90827 66847.
        </p>
        <CallToAction />
      </section>
    </div>
  );
}
