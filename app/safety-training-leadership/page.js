import ContactFooter from "@/components/ContactFooter";
// app/safety-training-leadership/page.js
export const dynamic = "force-static";

const pageUrl = "https://www.insafetyservices.com/safety-training-leadership";
const pageTitle = "Industrial Safety Training in India";
const pageDescription =
  "Safety training at your site across India: work at height, permits, lifting, driving and NFPA 101 Life Safety. English, Hindi, Marathi.";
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
   COMMON QUESTIONS
   The same text feeds the page and the FAQ schema.
   ============================ */
const faqs = [
  ["Do you come to our site?", "Yes, anywhere in India."],
  ["Do you train online?", "Yes, on request, for classroom and awareness topics. Anything hands-on is done at your site."],
  ["Which languages?", "English, Hindi and Marathi, mixed within one session if the group needs it."],
  ["Are these open-enrolment courses?", "No. These are in-house sessions for your people."],
  [
    "Do you assess people as well as teach them?",
    "Yes. We can add a practical assessment at your site, so you know who can do the job, not only who attended.",
  ],
  ["Can you tailor the content to our site?", "Yes. We use your procedures, equipment and incidents."],
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: pageTitle,
      serviceType: "Safety training",
      url: pageUrl,
      description: pageDescription,
      areaServed: { "@type": "Country", name: "India" },
      provider: { "@type": "Organization", name: "InSafety Services", url: "https://www.insafetyservices.com/" },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

/* ============================
   STYLES
   ============================ */
const css = `
  .stl { background: #ffffff; color: #333333; }
  .stl-hero {
    background: #1f3e66;
    padding: 130px 5% 60px;
    text-align: center;
  }
  .stl-hero h1 {
    text-wrap: balance;
    color: #ffffff;
    font-size: clamp(1.6rem, 4vw, 2.4rem);
    max-width: 820px;
    margin: 0 auto 20px;
  }
  .stl-hero p {
    text-wrap: balance;
    color: #e3ebf6;
    max-width: 700px;
    margin: 0 auto 16px;
    font-size: 1.05rem;
    line-height: 1.7;
  }
  .stl-hero p.stl-quals { color: #b3d4ff; font-size: 0.92rem; margin-bottom: 28px; }
  .stl-hero p.stl-note { font-size: 0.9rem; margin: 16px auto 0; max-width: 520px; }
  .stl-hero a.stl-mail { color: #ffc107; }
  .stl-wrap { max-width: 820px; margin: 0 auto; padding: 0 5%; }
  .stl-block { padding: 34px 0; border-bottom: 1px solid #e0e6ee; scroll-margin-top: 100px; }
  .stl-block h2 { color: #1f3e66; font-size: 1.4rem; margin-bottom: 14px; }
  .stl-block h3 { color: #1f3e66; font-size: 1.02rem; margin: 18px 0 6px; }
  .stl-block p { line-height: 1.75; margin-bottom: 12px; }
  .stl-block p:last-child { margin-bottom: 0; }
  .stl-block p a { color: #1f3e66; text-decoration: underline; }
  .stl-block ul { padding-left: 20px; }
  .stl-block li { line-height: 1.7; margin-bottom: 8px; }
  .stl-story { font-size: 1.08rem; }
  .stl-block p.stl-note2 { font-size: 0.92rem; font-style: italic; color: #555555; }
  .stl-enq {
    display: inline-block; margin-top: 6px; padding: 10px 18px; border: 2px solid #1f3e66;
    border-radius: 4px; color: #1f3e66; font-weight: 700; text-decoration: none;
  }
  .stl-enq:hover { background: #1f3e66; color: #ffffff; }
  .stl-buy { background: #f4f7fa; border-left: 4px solid #ffc107; border-radius: 6px; padding: 24px; margin: 34px 0; }
  .stl-buy h2 { color: #1f3e66; font-size: 1.3rem; margin-bottom: 12px; }
  .stl-buy p { line-height: 1.7; margin-bottom: 12px; }
  .stl-buy p:last-child { margin-bottom: 0; }
  .stl-buy ul { padding-left: 20px; margin-bottom: 14px; }
  .stl-buy li { line-height: 1.7; margin-bottom: 4px; }
  @media (max-width: 600px) {
    .stl-hero { padding: 107px 5% 40px; }
    .stl-block { scroll-margin-top: 90px; }
  }
  @supports (-moz-appearance: none) or (-webkit-touch-callout: none) {
    @media (max-width: 600px) {
      .stl-hero { padding-top: 32px; }
    }
  }
`;

/* ============================
   PAGE
   ============================ */
export default function SafetyTrainingLeadershipPage() {
  return (
    <div className="stl">
      <style>{css}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="stl-hero">
        <h1>Safety Training in India That Holds Up on the Job</h1>
        <p>Chandarsingh Mehta leads the work, with 35 years in health, safety and environment behind it.</p>
        <p className="stl-quals">B.Sc. Chemistry, PGDEE, ADIS, DIS, TechIOSH</p>
        <a href="#contact-form-anchor" className="cta-btn" data-enquiry="General">
          Discuss your training
        </a>
        <p className="stl-note">Send a short note on who needs training, how many, where, and in which language.</p>
      </section>

      <div className="stl-wrap">
        <section className="stl-block stl-story">
          <p>
            Two people go up in a MEWP. Both wear full body harnesses, with restraint lanyards clipped to the anchor
            points the maker provided. So far, so good.
          </p>
          <p>
            They reach the top and the job is just out of reach. One of them climbs over the guard rail and steps
            outside the basket. He isn&apos;t worried. He&apos;s got his harness on, and the harness will take care of
            everything.
          </p>
          <p>
            Will it? That lanyard was there to stop him getting to the edge. If it let him climb out, it was never
            restraining him, and nobody has checked that it can safely catch his fall.
          </p>
          <p>This is serious business. He had the right kit and the wrong idea of what it could do. Closing that gap is our job.</p>
          <p>
            <strong>
              That&apos;s the work of InSafety Services: industrial safety training at your plant, warehouse, port or
              office, anywhere in India, in English, Hindi or Marathi.
            </strong>
          </p>
        </section>

        <section className="stl-block" id="life-safety">
          <h2>NFPA 101 Life Safety Code training</h2>
          <p>
            When the alarm goes off, what your team knows about the code can decide whether people walk out or stand
            there wondering which way to go.
          </p>
          <p>
            NFPA 101 can feel like a thick book written for somebody else. I take your engineers and facility teams
            through it using a real building, so they can work out what their occupancy needs, keep exit routes clear
            and explain the calls they make. You&apos;ll find your way around the code. Better still, you&apos;ll start
            spotting risks while they&apos;re cheap to fix, long before an inspector or a fire finds them. There are
            job aids to take back with you.
          </p>
          <p>Everyone who walks through your door expects to get out again. Your team keeps that promise.</p>
          <p className="stl-note2">
            NFPA 101 doesn&apos;t replace your State&apos;s fire law. SP 7:2026 took over from the withdrawn NBC 2016,
            and its fire part (Part F) is voluntary unless your State, authority, approval or contract adopts it. This
            training doesn&apos;t get you a <a href="/resources/fire-noc-national-building-code">Fire NOC</a>.
          </p>
          <a className="stl-enq" href="#contact-form-anchor" data-enquiry="NFPA 101 Life Safety Code">
            Enquire about this training
          </a>
        </section>

        <section className="stl-block" id="height">
          <h2>High-risk work</h2>
          <p>
            Permit to work (PTW), lockout and tagout (LOTO), work at height, scaffolding, confined space entry and gas
            testing, hot work, excavation and simultaneous operations (SIMOPS).
          </p>
          <p>Height training includes rescue planning, so a fall doesn&apos;t turn into a second emergency.</p>
          <p>This isn&apos;t IPAF operator certification or IRATA rope access technician training.</p>
          <p>
            Guides: <a href="/resources/permit-to-work-loto">permit to work and LOTO</a>, <a href="/resources/work-at-height-training">work at height</a> and{" "}
            <a href="/resources/confined-space-entry-training">confined space entry</a>.
          </p>
          <a className="stl-enq" href="#contact-form-anchor" data-enquiry="High-risk work">
            Enquire about this training
          </a>
        </section>

        <section className="stl-block" id="operators">
          <h2>Lifting and transport</h2>
          <p>
            <strong>Operators:</strong> forklift and MHE operators, EOT and mobile cranes, rigging and slinging, lift
            supervisors and signalmen. Initial and refresher training covers pre-shift checks, load and mast
            stability, pedestrians, ramps, reversing, parking, and battery or LPG handling.
          </p>
          <p>
            Our certificate records initial or refresher training. It isn&apos;t a statutory competent person
            certificate.
          </p>
          <p id="driving">
            <strong>Drivers:</strong> defensive driving for car, light commercial and heavy vehicle drivers, and
            Train-the-Trainer. Chandarsingh has taught it since 2001. We teach from Smith System principles. We
            aren&apos;t a Smith System licensee.
          </p>
          <p>
            Guides: <a href="/resources/defensive-driving-training">defensive driving</a> and{" "}
            <a href="/resources/mhe-vehicle-traffic-safety">vehicle and pedestrian traffic</a>. For a whole site, see{" "}
            <a href="/workplace-transport-fleet-safety">workplace transport and fleet safety</a>.
          </p>
          <a className="stl-enq" href="#contact-form-anchor" data-enquiry="Lifting and transport">
            Enquire about this training
          </a>
        </section>

        <section className="stl-block" id="process">
          <h2>Process, electrical and machines</h2>
          <p>
            Process safety management (PSM), management of change and pre-startup safety review, and awareness of
            HAZOP, LOPA, SIL and QRA.
          </p>
          <p>
            Electrical safety and arc flash for plant and maintenance staff: shock, isolation, proving dead and
            emergency response. It doesn&apos;t make anyone a licensed electrician.
          </p>
          <p>Machine guarding and interlocks.</p>
          <p>
            Guides: <a href="/resources/process-safety-management">PSM</a>, <a href="/resources/hazop-lopa-sil">HAZOP, LOPA and SIL</a>,{" "}
            <a href="/resources/electrical-safety-audit-arc-flash">arc flash</a> and{" "}
            <a href="/resources/machine-guarding-functional-safety">machine guarding</a>.
          </p>
          <a className="stl-enq" href="#contact-form-anchor" data-enquiry="Process, electrical and machines">
            Enquire about this training
          </a>
        </section>

        <section className="stl-block" id="drills">
          <h2>Fire and emergency</h2>
          <p>
            Fire safety and fire wardens, emergency response teams, chemical spills and safety data sheets, dangerous
            goods awareness, crisis management and business continuity.
          </p>
          <p>
            We also help you plan, run and review mock drills. Afterwards you get a plain account of what worked and
            what didn&apos;t. A drill tests a plan. If you don&apos;t have one yet, see{" "}
            <a href="/major-hazard-risk-studies">major hazard and risk studies</a>.
          </p>
          <p>
            Guides: <a href="/resources/fire-safety-training">fire safety training</a> and{" "}
            <a href="/resources/msihc-safety-audit-chemical-storage">hazardous chemical storage</a>.
          </p>
          <a className="stl-enq" href="#contact-form-anchor" data-enquiry="Fire and emergency">
            Enquire about this training
          </a>
        </section>

        <section className="stl-block" id="site-safety">
          <h2>Systems</h2>
          <p>
            Hazard identification and risk assessment (HIRA), job safety analysis, toolbox talks, incident
            investigation and root cause analysis, internal auditor, contractor safety, safety committee
            orientation, and the OSH Code, 2020 with your statutory duties.
          </p>
          <p>
            Guides: <a href="/resources/safety-risk-assessment">risk assessment</a>, <a href="/resources/incident-investigation-rca">incident investigation</a> and{" "}
            <a href="/resources/is-14489-safety-audit">IS 14489 audits</a>. See also{" "}
            <a href="/safety-audits-management-systems">safety audits and management systems</a>.
          </p>
          <a className="stl-enq" href="#contact-form-anchor" data-enquiry="Systems">
            Enquire about this training
          </a>
        </section>

        <section className="stl-block">
          <h2>Leadership</h2>
          <p>
            Safety leadership, executive coaching, safety culture, behaviour based safety (BBS) and human factors.
          </p>
          <p>Guide: <a href="/resources/safety-culture-transformation">safety culture transformation</a>.</p>
          <a className="stl-enq" href="#contact-form-anchor" data-enquiry="Leadership">
            Enquire about this training
          </a>
        </section>

        <section className="stl-block">
          <h2>Also on request</h2>
          <p>
            <a href="/resources/heat-stress-at-work-india">Heat stress</a>, first aid awareness, PPE, manual handling and ergonomics,
            industrial hygiene, induction, 5S, POSH, ISPS and construction safety.
          </p>
        </section>

        <section className="stl-block" id="how-we-work">
          <h2>How we work</h2>
          <ul>
            <li><strong>Plan:</strong> who&apos;s at risk, what&apos;s gone wrong before and what the law asks of you.</li>
            <li><strong>Prepare:</strong> with your own photos and permits.</li>
            <li><strong>Train:</strong> in the classroom, on the floor or both.</li>
            <li><strong>Assess, if you need it:</strong> a short test and an observed task, with results in a separate report.</li>
            <li><strong>Evaluate:</strong> feedback on the day and, if you agree, a visit 30 to 90 days later to see what stuck.</li>
          </ul>
          <p>
            <strong>Online, on request:</strong> classroom and awareness sessions can run live on Teams, Zoom or a
            similar platform. Practical work, drills and assessment on equipment happen at your site.
          </p>
          <p>Certificates record participation only. Some courses are delivered by InSafety&apos;s associate trainers.</p>
        </section>

        <section className="stl-block" id="training-or-competence">
          <h2>Training or competence development? Often both.</h2>
          <p>
            Training gives people knowledge and skills in a session. A morning on permit to work. A day on defensive
            driving.
          </p>
          <p>
            Competence development goes further. It builds ability at the actual job, checks it against a standard, and
            takes longer. A forklift operator can sit through a good class and still struggle in your narrow aisle.
            Watching that operator at your own bay, and coaching until it&apos;s right, is a different job.
          </p>
          <p>
            Which one you need depends on the topic, the risk and who does the work. We mix classroom and practical
            sessions, at your site or in the field, to suit each topic. Some companies want only the class. Some want
            only the on-site assessment. Many want both.
          </p>
          <p>
            People call us for different reasons. A legal duty. An internal technical requirement. A client audit, an
            incident, new equipment or a new site. Or a leadership team that wants a different result. Whatever the
            reason, we start from what your people have to do on the job.
          </p>
        </section>

        <section className="stl-block" id="culture">
          <h2>Safety culture transformation</h2>
          <p>
            Culture changes when what leaders do and how people talk about mistakes both change. A poster campaign
            won&apos;t do that.
          </p>
          <p>
            We first find where your culture sits today, using a maturity model. Then we work on leaders, on how you
            respond when something goes wrong, and on how you learn from it. The thinking draws on Hudson&apos;s
            maturity ladder, Dr Rob Long, Safety Differently, Just Culture and Todd Conklin&apos;s work on failing
            safely. These are other people&apos;s ideas and we credit them. Behaviour based safety stays in the kit as
            one tool, not the whole answer.
          </p>
          <p>Chandarsingh learned much of this working in global shipping and logistics.</p>
          <p>
            Read our guide to <a href="/resources/safety-culture-transformation">safety culture transformation</a>.
          </p>
        </section>

        <section className="stl-block" id="leadership">
          <h2>Safety leadership on the floor</h2>
          <p>
            For CxOs, plant heads and line managers. The core tool is the gemba walk: leaders go to where the work
            happens, watch, ask, listen and act on what they learn.
          </p>
          <p>
            Many companies start with visible felt leadership. We go a step further, because a gemba walk asks leaders
            to learn, not just be seen. Leader standard work, learning teams and management by walking around are close
            relatives. The names change. The habit underneath stays the same: go and see.
          </p>
        </section>

        <section className="stl-block" id="posh">
          <h2>POSH awareness and Internal Committee orientation</h2>
          <p>
            Awareness sessions for all staff, from office teams to factory and warehouse workers. Orientation for
            Internal Committee members, covering the Committee&apos;s role and how an inquiry works. The POSH Act, 2013
            asks employers to run both.
          </p>
          <p>
            We run sessions in person, in English, Hindi and Marathi. We train. We don&apos;t conduct your inquiries or
            sit on your Committee.
          </p>
        </section>

        <section className="stl-block" id="ims">
          <h2>IMS awareness training</h2>
          <p>
            ISO 9001, 14001 and 45001 taught as one integrated management system, for leaders and teams in plants,
            warehouses and offices. People see how quality, environment and safety share the same habits, so audits
            stop feeling like three separate exercises.
          </p>
        </section>

        <section className="stl-block" id="induction">
          <h2>Induction content for new joiners and contractors</h2>
          <p>
            We build your site induction in whatever form suits your people: led by a trainer, or built from images,
            audio or video. Content is specific to your site and available in English, Hindi and Marathi.
          </p>
        </section>

        <section className="stl-buy">
          <h2>Booking training? Here&apos;s what helps</h2>
          <p>Send what you have from this list. Gaps are fine at the first enquiry.</p>
          <ul>
            <li>The topic, and who attends and how many</li>
            <li>The site and city</li>
            <li>The language you need</li>
            <li>Equipment details, for operator training</li>
            <li>Your existing procedures, if you have them</li>
          </ul>
          <p>
            InSafety Services, Thane, Maharashtra. GSTIN: 27ABXPM5408L1ZX. Vendor registration documents are available
            on request.
          </p>
        </section>

        <section className="stl-block">
          <h2>Common questions</h2>
          {faqs.map(([q, a]) => (
            <div key={q}>
              <h3>{q}</h3>
              <p>{a}</p>
            </div>
          ))}
        </section>
      </div>

      <div id="contact">
        <ContactFooter />
      </div>
    </div>
  );
}
