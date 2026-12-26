import Link from "next/link";
// app/major-hazard-risk-studies/page.js
export const dynamic = "force-static";

const pageUrl = "https://www.insafetyservices.com/major-hazard-risk-studies";
const pageTitle = "HAZOP, LOPA, SIL & QRA Studies in India";
const pageDescription =
  "HAZOP, LOPA, SIL, QRA, hazardous area classification, dust hazard and safety report studies for Indian process industries. InSafety Services.";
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
   "WHICH STUDY?" GUIDE
   ============================ */
const guide = [
  ["We're early in a project. What are the big hazards?", "HAZID", "hazid"],
  ["What happens if the process drifts away from its design?", "HAZOP", "hazop"],
  ["Is there enough protection against our worst scenarios?", "LOPA", "lopa"],
  ["How reliable does this trip or interlock need to be?", "SIL determination", "sil"],
  ["How big is the risk to people on and off site?", "QRA", "qra"],
  ["How far would a fire, explosion or toxic release reach?", "Consequence studies", "consequence"],
  ["Can our powder burn or explode?", "DHA", "dha"],
  ["Which electrical equipment can go where?", "HAC", "hac"],
  ["We hold major hazard quantities. What must we prepare?", "Safety report", "safety-report"],
  ["Who does what when something goes wrong?", "Emergency plan", "emergency-plan"],
];

/* ============================
   STYLES
   ============================ */
const css = `
  .mhs { background: #ffffff; color: #333333; }
  .mhs-hero {
    background: #1f3e66;
    padding: 130px 5% 60px;
    text-align: center;
  }
  .mhs-hero h1 {
    color: #ffffff;
    font-size: clamp(1.6rem, 4vw, 2.4rem);
    max-width: 820px;
    margin: 0 auto 20px;
  }
  .mhs-hero p {
    color: #e3ebf6;
    max-width: 700px;
    margin: 0 auto 16px;
    font-size: 1.05rem;
    line-height: 1.7;
  }
  .mhs-hero p.mhs-quals { color: #b3d4ff; font-size: 0.92rem; margin-bottom: 28px; }
  .mhs-hero p.mhs-note { font-size: 0.9rem; margin: 16px auto 0; max-width: 520px; }
  .mhs-hero a.mhs-mail { color: #ffc107; }
  .mhs-wrap { max-width: 820px; margin: 0 auto; padding: 0 5%; }
  .mhs-block { padding: 34px 0; border-bottom: 1px solid #e0e6ee; scroll-margin-top: 100px; }
  .mhs-block h2 { color: #1f3e66; font-size: 1.4rem; margin-bottom: 14px; }
  .mhs-block h3 { color: #1f3e66; font-size: 1.02rem; margin: 18px 0 6px; }
  .mhs-block p { line-height: 1.75; margin-bottom: 12px; }
  .mhs-block p:last-child { margin-bottom: 0; }
  .mhs-block ul { padding-left: 20px; }
  .mhs-block li { line-height: 1.7; margin-bottom: 8px; }
  .mhs-guide { list-style: none; }
  .mhs-block ul.mhs-guide { padding-left: 0; }
  .mhs-guide li { margin: 0; border-top: 1px solid #e0e6ee; }
  .mhs-guide a {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    padding: 11px 4px;
    text-decoration: none;
    color: #333333;
  }
  .mhs-guide a strong { color: #1f3e66; text-align: right; flex: 0 0 38%; }
  .mhs-guide a:hover { background: #f4f7fa; }
  .mhs-buy { background: #f4f7fa; border-left: 4px solid #ffc107; border-radius: 6px; padding: 24px; margin: 34px 0; }
  .mhs-buy h2 { color: #1f3e66; font-size: 1.3rem; margin-bottom: 12px; }
  .mhs-buy p { line-height: 1.7; margin-bottom: 12px; }
  .mhs-buy p:last-child { margin-bottom: 0; }
  .mhs-buy ul { padding-left: 20px; margin-bottom: 14px; }
  .mhs-buy li { line-height: 1.7; margin-bottom: 4px; }
  @media (max-width: 600px) {
    .mhs-hero { padding: 107px 5% 40px; }
    .mhs-block { scroll-margin-top: 90px; }
    .mhs-guide a { flex-direction: column; align-items: flex-start; gap: 3px; }
    .mhs-guide a strong { text-align: left; flex: none; }
  }
  @supports (-moz-appearance: none) or (-webkit-touch-callout: none) {
    @media (max-width: 600px) {
      .mhs-hero { padding-top: 32px; }
    }
  }
`;

function CallToAction() {
  return (
    <>
      <Link href="/#contact-form-anchor" className="cta-btn">
        Discuss your study
      </Link>
      <p className="mhs-note">
        Share your P&amp;ID count, process overview or regulatory requirement for a scope and fee estimate.
      </p>
    </>
  );
}

/* ============================
   PAGE
   ============================ */
export default function MajorHazardRiskStudiesPage() {
  return (
    <div className="mhs">
      <style>{css}</style>

      <section className="mhs-hero">
        <h1>HAZOP, QRA and Process Safety Studies for Indian Process Industries</h1>
        <p>
          If your plant handles chemicals, gas, fuel or combustible powder, these studies show what could go badly
          wrong and what to do about it. The work is led hands-on and draws on 35 years in health, safety and
          environment.
        </p>
        <p className="mhs-quals">B.Sc. Chemistry, PGDEE, ADIS, DIS, TechIOSH</p>
        <CallToAction />
      </section>

      <div className="mhs-wrap">
        <section className="mhs-block">
          <h2>Not sure which study you need?</h2>
          <p>Start with the question you&apos;re trying to answer.</p>
          <ul className="mhs-guide">
            {guide.map(([question, study, id]) => (
              <li key={id}>
                <a href={`#${id}`}>
                  <span>{question}</span>
                  <strong>{study}</strong>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="mhs-block" id="hazid">
          <h2>Hazard identification (HAZID)</h2>
          <p>
            It&apos;s far easier to remove a hazard while it&apos;s still on a drawing. HAZID is a structured first
            search for major hazards, best done while layout and design can still change.
          </p>
          <p>
            You get a hazard register covering causes, consequences and existing safeguards, with each action assigned
            to an owner.
          </p>
        </section>

        <section className="mhs-block" id="hazop">
          <h2>HAZOP study (Hazard and Operability)</h2>
          <p>
            Split the process into small sections. For each one, a team asks what happens if flow stops, pressure
            climbs or temperature goes where it shouldn&apos;t. In plain words, that&apos;s a HAZOP.
          </p>
          <p>
            Formally, the team examines the design node by node, using guide words to find deviations, and the method
            follows IEC 61882. It suits new designs, operating plants, process changes and revalidation of an earlier
            study.
          </p>
          <p>Deliverables are the worksheets, an action register and the report, followed by action closure follow-up.</p>
          <p>
            Read our guide on <a href="/resources/hazop-lopa-sil">what happens after a HAZOP report</a>.
          </p>
          <h3>Industries covered</h3>
          <p>HAZOP experience spans integrated steel, inorganic chemicals, pharmaceutical APIs and cryogenic gases.</p>
        </section>

        <section className="mhs-block" id="lopa">
          <h2>Layer of protection analysis (LOPA)</h2>
          <p>
            A HAZOP often leaves a handful of scenarios nobody is comfortable with. LOPA takes those and tests whether
            the independent protection layers bring the risk down far enough.
          </p>
          <p>
            For each scenario you&apos;ll see the initiating event, the layers credited and whatever gap remains.
          </p>
        </section>

        <section className="mhs-block" id="sil">
          <h2>Safety integrity level (SIL) determination</h2>
          <p>
            Some trips and interlocks are what stand between a process upset and a serious accident. SIL determination
            decides how reliable each of these safety instrumented functions has to be, with reference to IEC 61511-3.
          </p>
          <p>The output is a SIL target for every function, with its basis recorded.</p>
        </section>

        <section className="mhs-block" id="qra">
          <h2>Quantitative risk assessment (QRA)</h2>
          <p>
            A QRA puts numbers on risk. It combines how likely a release is with what that release would do, and shows
            the result as individual and societal risk.
          </p>
          <p>
            It&apos;s used for DISH, PNGRB and PESO submissions. We also prepare risk assessment inputs for
            Environmental Clearance (EC), for use in the accredited consultant&apos;s EIA report.
          </p>
          <p>You get the scenarios, the assumptions behind them, the risk results and a prioritised action list.</p>
          <p>
            Not sure you need a QRA? See how to choose a method for <a href="/resources/safety-risk-assessment">safety risk assessment</a>.
          </p>
        </section>

        <section className="mhs-block" id="consequence">
          <h2>Consequence and explosion studies</h2>
          <p>
            How far could the harm travel? These studies estimate fire, explosion and toxic effect distances for
            credible releases.
          </p>
          <p>
            Modelling uses DNV Phast, through a partner, and ALOHA with MARPLOT mapping. The results guide layout,
            occupied buildings and emergency planning.
          </p>
        </section>

        <section className="mhs-block" id="dha">
          <h2>Dust hazard analysis (DHA)</h2>
          <p>
            Sugar, flour, many pharmaceutical powders and fine metal dust can all burn or explode in the wrong
            conditions. A DHA reviews your equipment, ignition sources and protection, with reference to NFPA 660 and
            IEC 60079-10-2.
          </p>
          <p>Plan for one extra step: dust test data comes from a testing laboratory.</p>
        </section>

        <section className="mhs-block" id="hac">
          <h2>Hazardous area classification (HAC)</h2>
          <p>
            Places where flammable gas or vapour may be present are divided into zones, so that electrical equipment
            can be selected to suit. For gases and vapours we follow IS 5572 and IEC 60079-10-1. You get a release
            source schedule and zone drawings.
          </p>
          <p>
            In India, PESO is usually what drives this work. Electrical equipment used in hazardous areas covered by the
            Petroleum Rules, 2002, the Gas Cylinders Rules, 2016 or the SMPV (Unfired) Rules, 2016 needs approval from
            the Chief Controller of Explosives. For petroleum refinery and processing plant storage installations,
            storage sheds and service stations, zone extents follow the Fourth Schedule of the Petroleum Rules.
          </p>
        </section>

        <section className="mhs-block" id="safety-report">
          <h2>Major accident hazard (MAH) safety report</h2>
          <p>
            This applies to sites whose hazardous chemicals reach the legal threshold quantities, under the MSIHC
            Rules, 1989 and, in Maharashtra, the Maharashtra Factories (Control of Industrial Major Accident Hazards)
            Rules, 2003.
          </p>
          <p>We prepare the report and its supporting studies. The occupier submits it.</p>
        </section>

        <section className="mhs-block" id="emergency-plan">
          <h2>On-site emergency plan</h2>
          <p>
            A leak at two in the morning is a bad time to work out who&apos;s in charge. The plan sets out who acts,
            how and with what, for each credible major accident.
          </p>
          <p>
            Covered sites must have one, with a mock drill at least every six months. We prepare the plan, test it
            through drills and record the gaps.
          </p>
          <p>
            For drills and site readiness, see our <a href="/resources/fire-safety-training">fire safety training guide</a>.
          </p>
        </section>

        <section className="mhs-block">
          <h2>Also covered</h2>
          <ul>
            <li>
              <strong>Process safety management (PSM):</strong> a gap review of your system against its stated
              elements.
            </li>
            <li>
              <strong>Management of change (MOC):</strong> screening and risk review before a change is made.
            </li>
            <li>
              <strong>Pre-startup safety review (PSSR):</strong> checks before hazardous material is introduced.
            </li>
            <li>
              <strong>Asset integrity:</strong> how safety-critical equipment is inspected and maintained.
            </li>
            <li>
              <strong>Static electricity:</strong> bonding, earthing and handling checks.
            </li>
          </ul>
        </section>

        <section className="mhs-buy">
          <h2>Buying a study? Here&apos;s what helps</h2>
          <p>Send us what you have from this list. Gaps are fine at the first enquiry.</p>
          <ul>
            <li>P&amp;ID count and a short process overview</li>
            <li>The authority or requirement behind the study, such as DISH, PNGRB, PESO or EC</li>
            <li>Plant location and the date you need it by</li>
            <li>Any signing authority your submission calls for</li>
          </ul>
          <p>
            InSafety Services, Thane, Maharashtra. GSTIN: 27ABXPM5408L1ZX. Vendor registration documents are available
            on request.
          </p>
        </section>

        <section className="mhs-block">
          <h2>Common questions</h2>
          <h3>Who should attend a HAZOP?</h3>
          <p>A chair, a scribe, and people who know the process, operations, instrumentation and safety.</p>
          <h3>What documents are needed?</h3>
          <p>P&amp;IDs, process flow diagrams, cause and effect charts and operating procedures.</p>
          <h3>Is HAZOP the same as QRA?</h3>
          <p>No. HAZOP finds what can go wrong. QRA estimates how much risk it carries.</p>
        </section>
      </div>

      <section className="mhs-hero" style={{ paddingTop: "50px" }}>
        <p>
          Prefer email? Write to{" "}
          <a className="mhs-mail" href="mailto:chandarsingh@insafetyservices.com">
            chandarsingh@insafetyservices.com
          </a>{" "}
          or call +91 90827 66847.
        </p>
        <CallToAction />
      </section>
    </div>
  );
}
