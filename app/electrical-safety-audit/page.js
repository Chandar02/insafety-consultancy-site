import Link from "next/link";
// app/electrical-safety-audit/page.js
export const dynamic = "force-static";

const pageUrl = "https://www.insafetyservices.com/electrical-safety-audit";
const pageTitle = "Electrical Safety Audit and Thermography";
const pageDescription =
  "Electrical safety audits, thermography, earth resistance tests, lightning protection checks and arc flash studies for plants and tank farms in India.";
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
   "WHAT DO YOU NEED CHECKED?" GUIDE
   ============================ */
const guide = [
  ["An outside view of your electrical safety", "Electrical safety audit (ESA)", "audit"],
  ["Hot joints and overloaded panels", "Infrared thermography", "thermography"],
  ["Earth pits and storage tanks", "Earth resistance testing", "earthing"],
  ["Protection against lightning", "Lightning arrestor and protection check", "lightning"],
  ["Fault energy at your panels", "Arc flash study", "arc-flash"],
  ["Isolation and work on live equipment", "Electrical work control", "work-control"],
  ["Electrical equipment in flammable areas", "Hazardous area links", "hazardous-areas"],
  ["Continuous readings instead of yearly checks", "Monitoring and IoT", "monitoring"],
];

/* ============================
   STYLES
   ============================ */
const css = `
  .esa { background: #ffffff; color: #333333; }
  .esa-hero {
    background: #1f3e66;
    padding: 130px 5% 60px;
    text-align: center;
  }
  .esa-hero h1 {
    color: #ffffff;
    font-size: clamp(1.6rem, 4vw, 2.4rem);
    max-width: 820px;
    margin: 0 auto 20px;
  }
  .esa-hero p {
    color: #e3ebf6;
    max-width: 700px;
    margin: 0 auto 16px;
    font-size: 1.05rem;
    line-height: 1.7;
  }
  .esa-hero p.esa-quals { color: #b3d4ff; font-size: 0.92rem; margin-bottom: 28px; }
  .esa-hero p.esa-note { font-size: 0.9rem; margin: 16px auto 0; max-width: 520px; }
  .esa-hero a.esa-mail { color: #ffc107; }
  .esa-wrap { max-width: 820px; margin: 0 auto; padding: 0 5%; }
  .esa-block { padding: 34px 0; border-bottom: 1px solid #e0e6ee; scroll-margin-top: 100px; }
  .esa-block h2 { color: #1f3e66; font-size: 1.4rem; margin-bottom: 14px; }
  .esa-block h3 { color: #1f3e66; font-size: 1.02rem; margin: 18px 0 6px; }
  .esa-block p { line-height: 1.75; margin-bottom: 12px; }
  .esa-block p:last-child { margin-bottom: 0; }
  .esa-block p a { color: #1f3e66; text-decoration: underline; }
  .esa-block ul { padding-left: 20px; }
  .esa-block li { line-height: 1.7; margin-bottom: 8px; }
  .esa-guide { list-style: none; }
  .esa-block ul.esa-guide { padding-left: 0; }
  .esa-guide li { margin: 0; border-top: 1px solid #e0e6ee; }
  .esa-guide a {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    padding: 11px 4px;
    text-decoration: none;
    color: #333333;
  }
  .esa-guide a strong { color: #1f3e66; text-align: right; flex: 0 0 38%; }
  .esa-guide a:hover { background: #f4f7fa; }
  .esa-scope, .esa-buy { background: #f4f7fa; border-left: 4px solid #ffc107; border-radius: 6px; padding: 24px; margin: 34px 0; }
  .esa-scope h2, .esa-buy h2 { color: #1f3e66; font-size: 1.3rem; margin-bottom: 12px; }
  .esa-scope p, .esa-buy p { line-height: 1.7; margin-bottom: 12px; }
  .esa-scope p:last-child, .esa-buy p:last-child { margin-bottom: 0; }
  .esa-buy ul { padding-left: 20px; margin-bottom: 14px; }
  .esa-buy li { line-height: 1.7; margin-bottom: 4px; }
  @media (max-width: 600px) {
    .esa-hero { padding: 107px 5% 40px; }
    .esa-block { scroll-margin-top: 90px; }
    .esa-guide a { flex-direction: column; align-items: flex-start; gap: 3px; }
    .esa-guide a strong { text-align: left; flex: none; }
  }
  @supports (-moz-appearance: none) or (-webkit-touch-callout: none) {
    @media (max-width: 600px) {
      .esa-hero { padding-top: 32px; }
    }
  }
`;

function CallToAction() {
  return (
    <>
      <Link href="/#contact-form-anchor" className="cta-btn">
        Discuss your installation
      </Link>
      <p className="esa-note">
        Send a short note on the type of site, the supply voltage, and what you want checked.
      </p>
    </>
  );
}

/* ============================
   PAGE
   ============================ */
export default function ElectricalSafetyAuditPage() {
  return (
    <div className="esa">
      <style>{css}</style>

      <section className="esa-hero">
        <h1>Electrical Safety Audit, Thermography and Earthing Tests for Plants and Tank Farms</h1>
        <p>
          We look at how safe your electrical system really is, then help you fix what we find. Work runs at plants,
          warehouses, tank farms and ports, anywhere in India. Some tests and the arc flash study are done with partner
          specialists, and the report says who did what.
        </p>
        <p>Chandarsingh Mehta leads the work, with 35 years in health, safety and environment behind it.</p>
        <p className="esa-quals">B.Sc. Chemistry, PGDEE, ADIS, DIS, TechIOSH</p>
        <CallToAction />
      </section>

      <div className="esa-wrap">
        <section className="esa-block">
          <h2>What do you need checked?</h2>
          <p>Start with what you want to know.</p>
          <ul className="esa-guide">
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

        <section className="esa-scope">
          <h2>What these audits are, and aren&apos;t</h2>
          <p>
            These are third-party audits and tests against Indian and international standards. They aren&apos;t the
            statutory inspection by the Electrical Inspector, and they don&apos;t replace any test certificate that a
            licence, the Petroleum Rules or the CEA (Measures relating to Safety and Electric Supply) Regulations, 2023
            require from a named person. We report findings and don&apos;t carry out repairs. Our findings never
            recommend a product or a provider by name.
          </p>
        </section>

        <section className="esa-block" id="audit">
          <h2>Electrical safety audit (ESA)</h2>
          <p>
            We walk your installation against its single line diagram, from the incoming supply to the last
            distribution board. We look at panels, switchgear, cables, protection devices and settings, earthing, and
            the condition of what&apos;s actually installed. We also read your test records, such as insulation
            resistance, earth resistance, relay tests and transformer oil results, because a missing record tells you as
            much as a bad one.
          </p>
          <p>
            The CEA Safety Regulations, 2023 set the electrical safety requirements for installations. Which parts apply
            to you depends on your voltage and your State, so we confirm that first.
          </p>
          <p>This is a compliance review. It isn&apos;t a legal opinion.</p>
        </section>

        <section className="esa-block" id="thermography">
          <h2>Infrared thermography inspection</h2>
          <p>
            An infrared thermal camera shows loose joints, overloaded circuits and failing components while the
            equipment is running, before they fail. A partner thermographer runs the inspection for each job. Every hot
            spot in the report comes with a photo, the temperature rise, how urgent it is and what to do about it. For
            the best result, scan at normal load.
          </p>
        </section>

        <section className="esa-block" id="earthing">
          <h2>Earth resistance testing and earthing review</h2>
          <p>
            We test earth pits and earthing systems, check continuity and bonding, and review the layout against IS 3043,
            the Indian earthing code. The report lists the test instruments used. Calibration certificates are provided
            on request.
          </p>
          <p>
            For tank farms, depots and plants that store petroleum or other flammable liquids, we test the earthing of
            storage tanks, the earth connections on pumps and loading points, and the bonding across pipe joints. The
            Petroleum Rules, 2002 have rules on earthing of tanks and on testing earth connections, and we check your
            results against what they ask. Testing is best planned with the plant&apos;s shutdown calendar and its permit
            system.
          </p>
        </section>

        <section className="esa-block" id="lightning">
          <h2>Lightning arrestor and lightning protection check</h2>
          <p>
            We check whether your lightning protection suits the structure it protects: air terminals, down conductors,
            earth electrodes, bonding and surge protection. We review it against IS/IEC 62305, the Indian lightning
            protection series that replaced IS 2309, and against a risk assessment of the site. For tanks and plants with
            flammable materials, the risk matters more, so we look harder. Earth electrode resistance is tested as
            described under earth resistance testing.
          </p>
        </section>

        <section className="esa-block" id="arc-flash">
          <h2>Arc flash study</h2>
          <p>
            An arc flash study calculates how much energy a fault could release at each panel, and how close people can
            safely work. We do it against IEEE 1584 with our partner electrical engineer, who does the calculation and
            signs the study. Our partner also works with NFPA 70E for protecting people who work near live panels.
          </p>
          <p>
            The study needs an accurate single line diagram and equipment data. If your drawings are out of date, we say
            so first, because the study is only as good as the drawing.
          </p>
          <p>
            Before you book, read <Link href="/resources/electrical-safety-audit-arc-flash">what to ask for in an audit
            and arc flash study</Link>.
          </p>
        </section>

        <section className="esa-block" id="work-control">
          <h2>Electrical work control</h2>
          <p>
            Most electrical injuries happen during work, not during normal running. We review how you isolate, lock and
            test before touching equipment, who is allowed to work on live panels, and how permits and lockout and
            tagout work in practice. The system itself is covered on our{" "}
            <a href="/safety-audits-management-systems">safety audits</a> page.
          </p>
        </section>

        <section className="esa-block" id="hazardous-areas">
          <h2>Electrical equipment in flammable areas</h2>
          <p>
            Where gas or dust can be present, electrical equipment has to suit the area. Classifying those areas is part
            of our <a href="/major-hazard-risk-studies">major hazard and risk studies</a>. During an electrical audit, we
            check that what is installed matches the classification you already have.
          </p>
        </section>

        <section className="esa-block" id="monitoring">
          <h2>Monitoring and IoT</h2>
          <p>
            Some sites want continuous readings instead of a yearly scan, such as panel temperature or the state of an
            earth pit. We help you decide what to measure and what reading should trigger action. Sensors and
            installation come from our partners and are quoted separately, and our audit findings never depend on buying
            them.
          </p>
        </section>

        <section className="esa-buy">
          <h2>Booking an audit? Here&apos;s what helps</h2>
          <p>Send what you have from this list. Gaps are fine at the first enquiry.</p>
          <ul>
            <li>The type of site and the State</li>
            <li>The supply voltage and the connected load</li>
            <li>A single line diagram, if you have one</li>
            <li>Earlier test records, such as earth resistance and insulation</li>
            <li>For tank farms, the licence and the list of tanks</li>
          </ul>
          <p>
            InSafety Services, Thane, Maharashtra. GSTIN: 27ABXPM5408L1ZX. Vendor registration documents are available
            on request.
          </p>
        </section>

        <section className="esa-block">
          <h2>Common questions</h2>
          <h3>Is this the statutory inspection by the Electrical Inspector?</h3>
          <p>
            No. Where an inspection or a test certificate is required from a named person, it has to come from that
            person. Our audit shows where you stand before it.
          </p>
          <h3>Do your test instruments come with calibration certificates?</h3>
          <p>Yes, on request. The report lists the instruments used.</p>
          <h3>Who signs the arc flash study?</h3>
          <p>Our partner electrical engineer.</p>
          <h3>Can you test earth pits on a tank farm?</h3>
          <p>Yes. We plan it around your permit system and shutdowns.</p>
          <h3>Do you repair what you find?</h3>
          <p>No. We report it and you choose who fixes it.</p>
        </section>
      </div>

      <section className="esa-hero" style={{ paddingTop: "50px" }}>
        <p>
          Prefer email? Write to{" "}
          <a className="esa-mail" href="mailto:chandarsingh@insafetyservices.com">
            chandarsingh@insafetyservices.com
          </a>{" "}
          or call +91 90827 66847.
        </p>
        <CallToAction />
      </section>
    </div>
  );
}
