import Link from "next/link";
// app/workplace-transport-fleet-safety/page.js
export const dynamic = "force-static";

const pageUrl = "https://www.insafetyservices.com/workplace-transport-fleet-safety";
const pageTitle = "Forklift and Pedestrian Safety in India";
const pageDescription =
  "Forklift traffic, pedestrian, loading bay, racking, MHE and ISO 39001 fleet safety reviews for warehouses, ports and plants across India.";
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
   "WHICH REVIEW?" GUIDE
   ============================ */
const guide = [
  ["Forklifts and trucks moving around people", "Traffic management plan", "tmp"],
  ["Docks and trailers", "Loading bay and trailer safety", "loading-bay"],
  ["People on foot near vehicles", "Pedestrian segregation", "pedestrian"],
  ["Footage you already have", "CCTV movement review", "cctv"],
  ["Forklifts and container handlers in service", "MHE and CHE inspection", "mhe"],
  ["Cranes and lifting jobs", "Lifting operations and tackle", "lifting"],
  ["Pallet racking", "Racking inspection", "racking"],
  ["Roads in and around your site", "Road safety risk survey", "road"],
  ["Company vehicles and drivers", "Fleet safety and ISO 39001", "fleet"],
  ["Planned trips and routes", "Journey management", "journey"],
  ["Tankers and dangerous goods on the road", "Hazardous goods transport", "hazgoods"],
];

/* ============================
   STYLES
   ============================ */
const css = `
  .wtf { background: #ffffff; color: #333333; }
  .wtf-hero {
    background: #1f3e66;
    padding: 130px 5% 60px;
    text-align: center;
  }
  .wtf-hero h1 {
    color: #ffffff;
    font-size: clamp(1.6rem, 4vw, 2.4rem);
    max-width: 820px;
    margin: 0 auto 20px;
  }
  .wtf-hero p {
    color: #e3ebf6;
    max-width: 700px;
    margin: 0 auto 16px;
    font-size: 1.05rem;
    line-height: 1.7;
  }
  .wtf-hero p.wtf-quals { color: #b3d4ff; font-size: 0.92rem; margin-bottom: 28px; }
  .wtf-hero p.wtf-note { font-size: 0.9rem; margin: 16px auto 0; max-width: 520px; }
  .wtf-hero a.wtf-mail { color: #ffc107; }
  .wtf-wrap { max-width: 820px; margin: 0 auto; padding: 0 5%; }
  .wtf-block { padding: 34px 0; border-bottom: 1px solid #e0e6ee; scroll-margin-top: 100px; }
  .wtf-block h2 { color: #1f3e66; font-size: 1.4rem; margin-bottom: 14px; }
  .wtf-block h3 { color: #1f3e66; font-size: 1.02rem; margin: 18px 0 6px; }
  .wtf-block p { line-height: 1.75; margin-bottom: 12px; }
  .wtf-block p:last-child { margin-bottom: 0; }
  .wtf-block p a { color: #1f3e66; text-decoration: underline; }
  .wtf-block ul { padding-left: 20px; }
  .wtf-block li { line-height: 1.7; margin-bottom: 8px; }
  .wtf-guide { list-style: none; }
  .wtf-block ul.wtf-guide { padding-left: 0; }
  .wtf-guide li { margin: 0; border-top: 1px solid #e0e6ee; }
  .wtf-guide a {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    padding: 11px 4px;
    text-decoration: none;
    color: #333333;
  }
  .wtf-guide a strong { color: #1f3e66; text-align: right; flex: 0 0 38%; }
  .wtf-guide a:hover { background: #f4f7fa; }
  .wtf-scope, .wtf-buy { background: #f4f7fa; border-left: 4px solid #ffc107; border-radius: 6px; padding: 24px; margin: 34px 0; }
  .wtf-scope h2, .wtf-buy h2 { color: #1f3e66; font-size: 1.3rem; margin-bottom: 12px; }
  .wtf-scope p, .wtf-buy p { line-height: 1.7; margin-bottom: 12px; }
  .wtf-scope p:last-child, .wtf-buy p:last-child { margin-bottom: 0; }
  .wtf-buy ul { padding-left: 20px; margin-bottom: 14px; }
  .wtf-buy li { line-height: 1.7; margin-bottom: 4px; }
  @media (max-width: 600px) {
    .wtf-hero { padding: 107px 5% 40px; }
    .wtf-block { scroll-margin-top: 90px; }
    .wtf-guide a { flex-direction: column; align-items: flex-start; gap: 3px; }
    .wtf-guide a strong { text-align: left; flex: none; }
  }
  @supports (-moz-appearance: none) or (-webkit-touch-callout: none) {
    @media (max-width: 600px) {
      .wtf-hero { padding-top: 32px; }
    }
  }
`;

function CallToAction() {
  return (
    <>
      <Link href="/#contact-form-anchor" className="cta-btn">
        Discuss your site
      </Link>
      <p className="wtf-note">
        Send a short note on the type of site, the vehicles and equipment involved, and what you want reviewed.
      </p>
    </>
  );
}

/* ============================
   PAGE
   ============================ */
export default function WorkplaceTransportFleetSafetyPage() {
  return (
    <div className="wtf">
      <style>{css}</style>

      <section className="wtf-hero">
        <h1>Forklift, Vehicle and Pedestrian Safety for Warehouses, Ports and Plants</h1>
        <p>
          We study how vehicles, forklifts and people move on your site, then help you separate them. Reviews run at
          warehouses, ports, container freight stations and plants, and on the road, anywhere in India.
        </p>
        <p>
          Chandarsingh Mehta leads the work, with 35 years in health, safety and environment behind it. His career
          covers vehicle and transport safety in industrial gases, chemicals, electronics, aerospace, steel, shipping
          and ports, and container freight.
        </p>
        <p className="wtf-quals">B.Sc. Chemistry, PGDEE, ADIS, DIS, TechIOSH</p>
        <CallToAction />
      </section>

      <div className="wtf-wrap">
        <section className="wtf-block">
          <h2>Which review do you need?</h2>
          <p>Start with what you want to know.</p>
          <ul className="wtf-guide">
            {guide.map(([need, topic, id]) => (
              <li key={id}>
                <a href={`#${id}`}>
                  <span>{need}</span>
                  <strong>{topic}</strong>
                </a>
              </li>
            ))}
          </ul>
          <p style={{ marginTop: "16px" }}>
            Run the parts you need, or combine them as a focused warehouse and yard safety review. For a full warehouse
            safety audit covering the whole site and its legal compliance, see our{" "}
            <a href="/safety-audits-management-systems">safety audits</a> page.
          </p>
        </section>

        <section className="wtf-scope">
          <h2>What these reviews are, and aren&apos;t</h2>
          <p>
            These are third-party inspections and assessments against OEM, Indian and international standards. They
            aren&apos;t statutory tests or examinations by a recognised competent person, and our certificate isn&apos;t
            a statutory competent person certificate.
          </p>
          <p>
            We have no commercial interest in the equipment, cameras or training you may end up buying, and our findings
            never recommend a product or provider by name.
          </p>
        </section>

        <section className="wtf-block" id="tmp">
          <h2>Site traffic management plan (TMP)</h2>
          <p>
            A traffic management plan starts with watching how vehicles and people really move. We map forklift and
            other powered industrial vehicle flow on your site and find where paths cross. Then we set out a plan:
            one-way routes, speed limits, reversing rules, parking and waiting areas. Where you run automated guided
            vehicles, we map their routes too.
          </p>
          <p>We check the plan on the floor, because a plan that only works on paper doesn&apos;t survive a busy shift.</p>
          <p>
            Read our guide to <a href="/resources/mhe-vehicle-traffic-safety">MHE and vehicle traffic safety</a> in plants
            and warehouses.
          </p>
        </section>

        <section className="wtf-block" id="loading-bay">
          <h2>Loading bay, dock and trailer safety</h2>
          <p>
            Loading and unloading is where vehicles, people and heavy goods meet. We review dock and bay controls: wheel
            chocks and trailer restraint, dock leveller use, where visiting drivers wait and who controls their
            movement, and how trucks are guided in and out.
          </p>
          <p>
            In yards and container freight stations we also look at work on the trailer itself, such as tarpaulin
            handling, lashing, twistlocks and climbing on trailers and containers.
          </p>
        </section>

        <section className="wtf-block" id="pedestrian">
          <h2>Pedestrian segregation and risk zoning</h2>
          <p>
            We separate people from vehicles wherever the movement map shows they meet. That means marked walkways,
            barriers where they&apos;re needed, crossing points, blind corners and safe waiting spots.
          </p>
          <p>
            We also divide the site into risk zones, so each zone has its own rules for who can enter and what can move.
            The aim is fewer places where people and vehicles share space, not more signs.
          </p>
        </section>

        <section className="wtf-block" id="cctv">
          <h2>CCTV movement review</h2>
          <p>
            If you already have cameras, the footage shows what reports don&apos;t: near misses, shortcuts, and the
            places where drivers and walkers keep meeting. We review your footage for those patterns and use it to test
            the plan.
          </p>
          <p>We review footage. We don&apos;t sell or recommend cameras.</p>
        </section>

        <section className="wtf-block" id="mhe">
          <h2>MHE and CHE inspection</h2>
          <p>
            We inspect and assess forklifts, reach trucks and container handling equipment in service, against OEM
            manuals and Indian and international standards, including the Indian safety code for powered industrial
            trucks, IS 6305 Part 1. We also look at battery charging areas and gas cylinder storage for the trucks that
            use them.
          </p>
          <p>
            Our certificate records inspection and assessment against OEM, Indian and international standards. It
            isn&apos;t a statutory competent person certificate. Training for operators is on our{" "}
            <a href="/safety-training-leadership">safety training</a> page.
          </p>
        </section>

        <section className="wtf-block" id="lifting">
          <h2>Lifting operations and tackle</h2>
          <p>
            We help plan lifts and supervise them, and we check lifting tackle such as slings, shackles and hooks. For
            complex or critical lifts, the plan comes first, with roles, ground conditions, signals and exclusion zones
            agreed before the crane moves.
          </p>
          <p>
            Our checks aren&apos;t the statutory test and examination of lifting machines and tackle. That is done by a
            person recognised under the rules that apply to your site.
          </p>
        </section>

        <section className="wtf-block" id="racking">
          <h2>Warehouse and pallet racking inspection</h2>
          <p>
            Forklift impact is the main way racking gets damaged, and damaged racking can fail under load. We inspect
            pallet racking for impact damage, bent or missing parts, loose fixings and overload, and we check load signs
            and impact protection.
          </p>
          <p>
            We inspect against EN 15635, the European standard for the application and maintenance of steel storage
            equipment, and the rack maker&apos;s data. EN 15635 is good practice here, not an Indian law.
          </p>
        </section>

        <section className="wtf-block" id="road">
          <h2>Road safety risk survey</h2>
          <p>
            We survey the roads in and around your site and the routes your vehicles use: entry and exit points,
            junctions, speed, visibility, parking and where trucks queue. You get a ranked list of fixes. It&apos;s a
            risk survey, not a formal road safety audit.
          </p>
        </section>

        <section className="wtf-block" id="fleet">
          <h2>Fleet safety, driver competency and ISO 39001</h2>
          <p>
            For companies with their own vehicles or contracted fleets. We review how you choose drivers, check
            competence, manage fatigue, keep vehicles roadworthy and learn from incidents. We assess drivers on the
            vehicle, not only in a classroom. Teaching defensive driving is on our{" "}
            <a href="/safety-training-leadership">safety training</a> page.
          </p>
          <p>
            If you&apos;re working towards ISO 39001, the road traffic safety management standard, we run a gap review
            and prepare you. The certificate comes from a certification body, never from us.
          </p>
        </section>

        <section className="wtf-block" id="journey">
          <h2>Journey management</h2>
          <p>
            We help set up journey management for long or risky trips: route risk assessment, planned stops, rest and
            fatigue rules, check-ins, and what to do when something goes wrong. It matters most for night driving,
            remote routes and loads where a crash would be serious.
          </p>
        </section>

        <section className="wtf-block" id="hazgoods">
          <h2>Hazardous goods transport</h2>
          <p>
            For companies that move dangerous goods by road, in tankers or as packages. We check your transport against
            the Central Motor Vehicles Rules, 1989, which cover labelling, emergency information panels, vehicle
            equipment, driver training and who is responsible: the consignor, the transporter and the driver. We also
            review route planning and emergency response for the load.
          </p>
          <p>This is a compliance review. It isn&apos;t a legal opinion.</p>
        </section>

        <section className="wtf-buy">
          <h2>Booking a review? Here&apos;s what helps</h2>
          <p>Send what you have from this list. Gaps are fine at the first enquiry.</p>
          <ul>
            <li>The type of site and the city</li>
            <li>A site layout, if you have one</li>
            <li>The vehicles and equipment involved</li>
            <li>Recent incidents or near misses</li>
            <li>Your existing traffic rules, if you have them</li>
          </ul>
          <p>
            InSafety Services, Thane, Maharashtra. GSTIN: 27ABXPM5408L1ZX. Vendor registration documents are available
            on request.
          </p>
        </section>

        <section className="wtf-block">
          <h2>Common questions</h2>
          <h3>Can you review just one part, such as racking?</h3>
          <p>Yes. Each review runs alone or combined with others.</p>
          <h3>Do you certify our forklifts?</h3>
          <p>
            We inspect and assess them against OEM, Indian and international standards and record it in our certificate.
            It isn&apos;t a statutory competent person certificate.
          </p>
          <h3>Is this the statutory examination of cranes and lifting tackle?</h3>
          <p>No. That is done by a person recognised under the rules that apply to your site.</p>
          <h3>Can you certify us to ISO 39001?</h3>
          <p>No. Only a certification body can. We prepare you for it.</p>
          <h3>Do you work at ports and container freight stations as well as warehouses?</h3>
          <p>Yes, and at plants and on the road.</p>
        </section>
      </div>

      <section className="wtf-hero" style={{ paddingTop: "50px" }}>
        <p>
          Prefer email? Write to{" "}
          <a className="wtf-mail" href="mailto:chandarsingh@insafetyservices.com">
            chandarsingh@insafetyservices.com
          </a>{" "}
          or call +91 90827 66847.
        </p>
        <CallToAction />
      </section>
    </div>
  );
}
