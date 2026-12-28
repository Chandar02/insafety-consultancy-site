import Link from "next/link";
// app/safety-training-leadership/page.js
export const dynamic = "force-static";

const pageUrl = "https://www.insafetyservices.com/safety-training-leadership";
const pageTitle = "Safety and Leadership Training in India";
const pageDescription =
  "In-house safety, defensive driving, operator, POSH and leadership training for Indian companies, on site across India in English, Hindi and Marathi.";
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
   "WHICH TRAINING?" GUIDE
   ============================ */
const guide = [
  ["Shop floor and site teams", "In-house safety training", "site-safety"],
  ["Forklift, crane or MHE operators", "Operator training", "operators"],
  ["Company drivers", "Defensive driving", "driving"],
  ["Testing your emergency plan", "Drills", "drills"],
  ["Work at height", "Height and rescue", "height"],
  ["Changing how people think about safety", "Culture", "culture"],
  ["Plant heads and managers", "Leadership", "leadership"],
  ["HR and compliance", "POSH", "posh"],
  ["Quality, environment and safety together", "IMS awareness", "ims"],
  ["New joiners and contractors", "Induction", "induction"],
];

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
    color: #ffffff;
    font-size: clamp(1.6rem, 4vw, 2.4rem);
    max-width: 820px;
    margin: 0 auto 20px;
  }
  .stl-hero p {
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
  .stl-guide { list-style: none; }
  .stl-block ul.stl-guide { padding-left: 0; }
  .stl-guide li { margin: 0; border-top: 1px solid #e0e6ee; }
  .stl-guide a {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    padding: 11px 4px;
    text-decoration: none;
    color: #333333;
  }
  .stl-guide a strong { color: #1f3e66; text-align: right; flex: 0 0 38%; }
  .stl-guide a:hover { background: #f4f7fa; }
  .stl-buy { background: #f4f7fa; border-left: 4px solid #ffc107; border-radius: 6px; padding: 24px; margin: 34px 0; }
  .stl-buy h2 { color: #1f3e66; font-size: 1.3rem; margin-bottom: 12px; }
  .stl-buy p { line-height: 1.7; margin-bottom: 12px; }
  .stl-buy p:last-child { margin-bottom: 0; }
  .stl-buy ul { padding-left: 20px; margin-bottom: 14px; }
  .stl-buy li { line-height: 1.7; margin-bottom: 4px; }
  @media (max-width: 600px) {
    .stl-hero { padding: 107px 5% 40px; }
    .stl-block { scroll-margin-top: 90px; }
    .stl-guide a { flex-direction: column; align-items: flex-start; gap: 3px; }
    .stl-guide a strong { text-align: left; flex: none; }
  }
  @supports (-moz-appearance: none) or (-webkit-touch-callout: none) {
    @media (max-width: 600px) {
      .stl-hero { padding-top: 32px; }
    }
  }
`;

function CallToAction() {
  return (
    <>
      <Link href="/#contact-form-anchor" className="cta-btn">
        Discuss your training
      </Link>
      <p className="stl-note">
        Send a short note on who needs training, how many, where, and in which language.
      </p>
    </>
  );
}

/* ============================
   PAGE
   ============================ */
export default function SafetyTrainingLeadershipPage() {
  return (
    <div className="stl">
      <style>{css}</style>

      <section className="stl-hero">
        <h1>In-house Safety Training for Leaders, Teams and Drivers</h1>
        <p>
          We train people to work safely, and we help companies build the skill to keep it that way. Sessions run at
          your plant, warehouse, port or office, anywhere in India, in English, Hindi and Marathi.
        </p>
        <p>
          Chandarsingh Mehta leads the work, with 35 years in health, safety and environment behind it.
        </p>
        <p className="stl-quals">B.Sc. Chemistry, PGDEE, ADIS, DIS, TechIOSH</p>
        <CallToAction />
      </section>

      <div className="stl-wrap">
        <section className="stl-block">
          <h2>Which training do you need?</h2>
          <p>Start with who needs it.</p>
          <ul className="stl-guide">
            {guide.map(([who, training, id]) => (
              <li key={id}>
                <a href={`#${id}`}>
                  <span>{who}</span>
                  <strong>{training}</strong>
                </a>
              </li>
            ))}
          </ul>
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

        <section className="stl-block" id="site-safety">
          <h2>In-house industrial safety training</h2>
          <p>
            Practical sessions for shop floor teams, supervisors and contract workers. We build them around your
            procedures and equipment, so people recognise their own work.
          </p>
          <p>
            <strong>Site and work hazards:</strong> permit to work (PTW), confined space entry, hot work, lockout and
            tagout (LOTO) for controlling hazardous energy, safe isolation, and machine guarding and interlocks. Work at height has its own section below.
          </p>
          <p>
            <strong>Electrical safety training:</strong> On-site electrical safety training for plant and maintenance
            staff working around panels and cables: shock, arc flash, LOTO, isolation, proving dead, and emergency
            response. It does not make anyone a licensed electrician.
          </p>
          <p>
            Read our guide to <a href="/resources/confined-space-entry-training">confined space entry training in India</a>.
          </p>
          <p>
            <strong>People and systems:</strong> hazard identification and job safety analysis for supervisors, incident
            investigation and root cause analysis, contractor and contract worker safety, toolbox talks and supervisor
            skills, safety committee orientation, and behaviour based safety (BBS).
          </p>
          <p>
            <strong>Health and handling:</strong> chemical handling, GHS and safety data sheets, manual handling and
            ergonomics, PPE, heat stress and first aid awareness. Read our guide to{" "}
            <a href="/resources/heat-stress-at-work-india">heat stress at work in India</a>.
          </p>
          <p>
            <strong>Emergencies:</strong> emergency response, fire safety and dangerous goods awareness.
          </p>
          <p>
            Training sticks best when it&apos;s paired with a ground-level check of how work is actually done. See our{" "}
            <a href="/safety-audits-management-systems">safety audits and management systems</a>.
          </p>
        </section>

        <section className="stl-block" id="operators">
          <h2>Forklift and crane operator training</h2>
          <p>
            For operators of material handling equipment (MHE) and container handling equipment (CHE) in warehouses,
            factories, ports and container freight stations. Classroom first, then a practical assessment at your site
            where we agree it.
          </p>
          <p>
            <strong>Forklift &amp; MHE operator safety training:</strong> On-site initial and refresher training for plant
            and warehouse operators: pre-shift checks, load and mast stability, pedestrians, ramps, reversing, parking,
            and battery or LPG handling.
          </p>
          <p>
            We cover forklifts, EOT cranes and mobile cranes. Rigging, slinging and signalling are covered for the
            people who work around them.
          </p>
          <p>
            Our certificate records initial or refresher training, and the assessment where we carry one out,
            against OEM, Indian and international standards. It
            isn&apos;t a statutory competent person certificate.
          </p>
          <p>
            For vehicle and pedestrian separation across a whole site, see our{" "}
            <a href="/workplace-transport-fleet-safety">workplace transport and fleet safety</a> work.
          </p>
        </section>

        <section className="stl-block" id="driving">
          <h2>Defensive driving training</h2>
          <p>
            For company car, light commercial and heavy vehicle drivers. We can also train your own trainers, so the
            skill stays in the company, and we run sessions in Hindi and Marathi.
          </p>
          <p>
            Chandarsingh has taught defensive driving since 2001. We teach from Smith System principles. We aren&apos;t
            a Smith System licensee.
          </p>
          <p>
            Read our guide to{" "}
            <a href="/resources/defensive-driving-training">defensive driving training for industrial fleets</a>.
          </p>
        </section>

        <section className="stl-block" id="drills">
          <h2>Emergency drill facilitation</h2>
          <p>
            We help you plan, run and review mock drills: fire, evacuation, chemical spill, or whatever your emergency
            plan covers. Your emergency response team gets practical sessions too. Afterwards you get a plain account
            of what worked and what didn&apos;t.
          </p>
          <p>
            A drill tests a plan. If you don&apos;t have one yet, our{" "}
            <a href="/major-hazard-risk-studies">major hazard and risk studies</a> page covers on-site emergency
            plans.
          </p>
          <p>
            Read our guide to <a href="/resources/fire-safety-training">fire safety training in India</a>.
          </p>
        </section>

        <section className="stl-block" id="height">
          <h2>Work at height (WAH) and rescue</h2>
          <p>
            Training for people who work above ground: fall protection, ladders, scaffold and mobile elevated work
            platform awareness, harness use and suspension trauma awareness. Then rescue planning, so a fall
            doesn&apos;t turn into a second emergency while someone hangs in a harness.
          </p>
          <p>This isn&apos;t IRATA rope access technician training.</p>
          <p>
            Read our guide to <a href="/resources/work-at-height-training">work at height training in India</a>.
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
        </section>

        <section className="stl-block" id="leadership">
          <h2>Safety leadership</h2>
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
          <h3>Do you come to our site?</h3>
          <p>Yes, anywhere in India.</p>
          <h3>Which languages?</h3>
          <p>English, Hindi and Marathi, mixed within one session if the group needs it.</p>
          <h3>Are these open-enrolment courses?</h3>
          <p>No. These are in-house sessions for your people.</p>
          <h3>Do you assess people as well as teach them?</h3>
          <p>
            Yes. We can add a practical assessment at your site, so you know who can do the job, not only who attended.
          </p>
          <h3>Can you tailor the content to our site?</h3>
          <p>Yes. We use your procedures, equipment and incidents.</p>
        </section>
      </div>

      <section className="stl-hero" style={{ paddingTop: "50px" }}>
        <p>
          Prefer email? Write to{" "}
          <a className="stl-mail" href="mailto:chandarsingh@insafetyservices.com">
            chandarsingh@insafetyservices.com
          </a>{" "}
          or call +91 90827 66847.
        </p>
        <CallToAction />
      </section>
    </div>
  );
}
