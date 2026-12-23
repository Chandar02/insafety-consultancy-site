// app/resources/defensive-driving-training/page.js
"use client";

import { useState } from "react";
import styles from "./page.module.css";
import ContactFooter from "@/components/ContactFooter";

/* ============================
   SEO METADATA — exported from a separate file
   because "use client" pages can't export metadata.
   See ./metadata.js
   ============================ */

/* ============================
   SCORECARD DATA
   ============================ */
const scorecardItems = [
  {
    label: "Training content customised to your fleet\u2019s vehicle categories",
    evidence: "Vehicle-specific modules in the training plan",
  },
  {
    label: "Organisational transportation risk assessment conducted before training design",
    evidence: "Risk assessment report with route analysis, incident data review, vehicle inventory",
  },
  {
    label: "Smith System (or equivalent evidence-based methodology) as the core framework",
    evidence: "Methodology reference in training material",
  },
  {
    label: "Practical behind-the-wheel component included",
    evidence: "Training schedule showing driving sessions",
  },
  {
    label: "Written and practical competency assessment at completion",
    evidence: "Assessment criteria and pass/fail threshold",
  },
  {
    label: "30-day post-training behavioural observation planned",
    evidence: "Observation schedule and checklist",
  },
  {
    label: "90-day telematics/incident data review included",
    evidence: "Baseline metrics and review date",
  },
  {
    label: "Trainer holds verifiable defensive driving instructor qualification",
    evidence: "Qualification certificate or training record",
  },
  {
    label: "Indian statutory requirements addressed (CMVR, MV Act, Factories Act for in-plant)",
    evidence: "Statutory reference list in training material",
  },
  {
    label: "Refresher training frequency defined (minimum annual)",
    evidence: "Training calendar",
  },
];

/* ============================
   VEHICLE DATA
   ============================ */
const vehicles = [
  {
    type: "HCV (Multi-axle, Trailer)",
    risk: "Rollover, rear-end collision on highways, blind-spot strikes",
    priority: "Aim High in Steering, Leave Yourself an Out",
    adaptation: "Extended following distance (6\u20138 seconds), speed management on curves and downgrades, left-turn blind-spot protocol",
  },
  {
    type: "LCV (Tata Ace, Eicher Pro)",
    risk: "Overloading-induced instability, urban delivery route hazards",
    priority: "Get the Big Picture, Keep Your Eyes Moving",
    adaptation: "Load distribution awareness, residential area pedestrian scanning, reverse-driving protocol for narrow lanes",
  },
  {
    type: "Company Cars (Sedan, SUV)",
    risk: "Highway speeding, fatigue on long-distance travel",
    priority: "Aim High in Steering, Keep Your Eyes Moving",
    adaptation: "Speed governor compliance, journey management (maximum 8 hours or 500 km per day), night driving restrictions",
  },
  {
    type: "Two-wheelers (Plant commute, last-mile delivery)",
    risk: "Intersection collisions, being unseen by larger vehicles",
    priority: "Make Sure They See You, Leave Yourself an Out",
    adaptation: "High-visibility vest mandate, intersection approach speed reduction, no riding in HCV blind spots",
  },
  {
    type: "In-plant PIVs (Forklift, Reach Truck, Mobile Crane)",
    risk: "Pedestrian strikes, tip-over, load drops",
    priority: "Get the Big Picture, Leave Yourself an Out",
    adaptation: "Pedestrian-free zones, speed zoning (5/10/15 km/h by area), three-point seatbelt and overhead guard compliance",
  },
];

/* ============================
   INTERACTIVE SCORECARD
   ============================ */
function Scorecard() {
  const [checked, setChecked] = useState(new Array(scorecardItems.length).fill(false));
  const score = checked.filter(Boolean).length;

  function toggle(i) {
    setChecked((prev) => {
      const next = [...prev];
      next[i] = !next[i];
      return next;
    });
  }

  let resultClass = styles.scoreNone;
  let resultText = "Tick the items that apply to your current programme.";
  if (score >= 8) {
    resultClass = styles.scoreMature;
    resultText = `${score}/10 \u2014 Mature programme. Your defensive driving training has the structural elements that actually change driver behaviour.`;
  } else if (score >= 5) {
    resultClass = styles.scoreGaps;
    resultText = `${score}/10 \u2014 Structural gaps. The classroom piece may be strong, but post-training follow-through or risk assessment is likely missing.`;
  } else if (score >= 1) {
    resultClass = styles.scoreWeak;
    resultText = `${score}/10 \u2014 Compliance exercise. This programme ticks a box but is unlikely to change driving behaviour or reduce incidents.`;
  }

  return (
    <div className={styles.scorecard}>
      {scorecardItems.map((item, i) => (
        <div className={styles.scorecardRow} key={i}>
          <input
            type="checkbox"
            id={`sc-${i}`}
            checked={checked[i]}
            onChange={() => toggle(i)}
            aria-label={item.label}
          />
          <label htmlFor={`sc-${i}`} className={styles.scorecardLabel}>
            {item.label}
            <span className={styles.scorecardEvidence}>Evidence: {item.evidence}</span>
          </label>
        </div>
      ))}
      <div className={`${styles.scoreResult} ${resultClass}`}>{resultText}</div>
    </div>
  );
}

/* ============================
   PAGE
   ============================ */
export default function DefensiveDrivingArticle() {
  return (
    <>
      <article className={styles.article}>
        {/* ---- TITLE ---- */}
        <h1>
          Defensive Driving Training for Industrial Fleets: Smith System Principles, Indian Road
          Realities, and Measurable Crash Reduction
        </h1>

        {/* ---- HOOK ---- */}
        <h2>506 Deaths a Day in 2025. Your Fleet Is Part of That Number.</h2>
        <p>
          India recorded 5,03,945 road accidents in 2025, resulting in 1,84,769 fatalities and
          injuries to 4,94,321 people, according to MoRTH&rsquo;s <em>Road Accidents in India 2025</em>{" "}
          report. That&rsquo;s 506 lives lost every day, up from 485 daily in 2024.
        </p>
        <p>
          For anyone running an industrial fleet, three numbers from that report should keep you up
          at night.
        </p>

        {/* ---- STAT STRIP ---- */}
        <div className={styles.statStrip}>
          <div className={styles.statCard}>
            <span className={styles.statNumber}>70.4%</span>
            <span className={styles.statLabel}>
              of road fatalities caused by over-speeding, far ahead of drunk driving or mechanical failure
            </span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statNumber}>36.6%</span>
            <span className={styles.statLabel}>
              of fatalities on National Highways, which are just 2.14% of India&rsquo;s road network
            </span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statNumber}>83.3%</span>
            <span className={styles.statLabel}>
              of fatalities in the 18&ndash;60 working-age group: your employees, your contractors,
              and your delivery partners
            </span>
          </div>
        </div>

        <p>
          Rear-end collisions emerged as the single biggest type of road accident in India in 2025,
          claiming over 44,000 lives. Every one of those was preventable with a following distance of
          four seconds instead of one.
        </p>
        <p>
          And the trend is getting worse. Accident severity has increased from 29 deaths per 100
          accidents in 2015 to 36.7 in 2025. Crashes are becoming more lethal even as vehicle safety
          improves. The gap is driver behaviour.
        </p>

        {/* ---- THE PROBLEM ---- */}
        <h2>The Problem With Most Defensive Driving Training in India</h2>
        <p>
          Most defensive driving training in India follows one of two patterns. The first is a
          half-day classroom session where a trainer reads through slides about traffic rules, shows a
          few crash videos, and hands out certificates. The second is a behind-the-wheel observation
          where someone rides along, ticks boxes on a checklist, and writes &ldquo;needs improvement
          in lane discipline.&rdquo;
        </p>
        <p>
          Neither works. And the reason is simple: they treat every fleet the same way.
        </p>
        <p>
          A pharma cold-chain fleet running refrigerated LCVs on the Mumbai&ndash;Pune Expressway at
          3&nbsp;AM has nothing in common with an in-plant forklift operation at a steel works. A
          defensive driving programme that doesn&rsquo;t start with the organisation&rsquo;s actual
          transportation risk profile is a compliance exercise, not a safety intervention.
        </p>
        <p>
          The analogy is medical. A good doctor spends 80% of the consultation diagnosing. The
          prescription takes 20% of the time but delivers 100% of the impact, because it&rsquo;s
          aimed at what&rsquo;s actually wrong. Generic defensive driving training is the equivalent
          of prescribing paracetamol for every patient who walks in.
        </p>

        {/* ---- SMITH SYSTEM ---- */}
        <h2>The Smith System: Five Principles That Actually Prevent Crashes</h2>
        <p>
          The Smith System was developed in the United States in 1952 by Harold Smith. It has been
          adopted by military forces, emergency services, and logistics companies across the world
          because it works on a single premise: crashes are caused by what the driver fails to see,
          not by what appears in front of them.
        </p>

        <div className={styles.principles}>
          {/* Principle 1 */}
          <div className={styles.principleCard}>
            <div className={styles.principleNum}>1</div>
            <div className={styles.principleBody}>
              <h3>Aim High in Steering</h3>
              <p>
                Look 15 to 20 seconds ahead of your vehicle, not at the bumper in front of you. On a
                national highway at 60&nbsp;km/h, that means your eyes should be scanning 250 to 350
                metres ahead. At 80&nbsp;km/h, it&rsquo;s 350 to 450 metres.
              </p>
              <p>
                On NH roads, hazards don&rsquo;t announce themselves. A stationary truck with no tail
                lights parked in the left lane. A tractor entering from an uncontrolled crossing.
                Cattle on the road at dusk. If a driver&rsquo;s eyes are fixed 30 metres ahead, they
                have roughly 1.5 seconds to react at highway speed. At 350 metres, they have 15
                seconds. That&rsquo;s the difference between a near-miss and a fatality.
              </p>
            </div>
          </div>

          {/* Principle 2 */}
          <div className={styles.principleCard}>
            <div className={styles.principleNum}>2</div>
            <div className={styles.principleBody}>
              <h3>Get the Big Picture</h3>
              <p>
                Maintain a wide field of awareness. Don&rsquo;t fixate on one vehicle or one lane.
                Scan mirrors every 5 to 8 seconds. Know what&rsquo;s beside you and behind you, not
                just ahead.
              </p>
              <p>
                <strong>Indian context:</strong> Mixed traffic is India&rsquo;s defining road
                characteristic. A two-lane state highway will carry HCVs, auto-rickshaws,
                two-wheelers, bullock carts, pedestrians, and cyclists simultaneously. Getting the
                big picture means the driver knows that the auto-rickshaw two vehicles ahead is going
                to cut across to the right without signalling, because they always do at that
                junction.
              </p>
            </div>
          </div>

          {/* Principle 3 */}
          <div className={styles.principleCard}>
            <div className={styles.principleNum}>3</div>
            <div className={styles.principleBody}>
              <h3>Keep Your Eyes Moving</h3>
              <p>
                A fixed stare causes tunnel vision. Scan from mirror to road to instrument panel in a
                continuous cycle. Never lock your gaze on one point for more than two seconds.
              </p>
              <p>
                On long-haul runs and poorly lit stretches, highway hypnosis and visual fixation set
                in fast. Drivers who&rsquo;ve been trained to keep their eyes moving catch the
                pedestrian in dark clothing at the road edge. Drivers who stare at the road ahead
                don&rsquo;t.
              </p>
            </div>
          </div>

          {/* Principle 4 */}
          <div className={styles.principleCard}>
            <div className={styles.principleNum}>4</div>
            <div className={styles.principleBody}>
              <h3>Leave Yourself an Out</h3>
              <p>
                Always maintain a space cushion on at least one side. If traffic closes in on the
                left, create space on the right. Never allow your vehicle to be boxed in with no
                escape route.
              </p>
              <p>
                <strong>Indian context:</strong> This is the hardest principle to practise on Indian
                roads, because every gap gets filled. But it&rsquo;s also the most valuable. When the
                oncoming HCV crosses the centreline during an overtake (and it will), the driver who
                has left space on the left shoulder survives. The driver boxed between a truck and the
                median barrier doesn&rsquo;t.
              </p>
            </div>
          </div>

          {/* Principle 5 */}
          <div className={styles.principleCard}>
            <div className={styles.principleNum}>5</div>
            <div className={styles.principleBody}>
              <h3>Make Sure They See You</h3>
              <p>
                Use horn, lights, and positioning to communicate your presence. Don&rsquo;t assume
                other road users have seen you.
              </p>
              <p>
                <strong>Indian context:</strong> In Western training programmes, this principle
                emphasises eye contact and indicator use. In India, it means something different. It
                means using the horn to warn early rather than out of frustration. Two short taps
                before overtaking an HCV. Headlight flash when approaching a blind curve. High beam
                dipped to low beam when meeting oncoming traffic, not because the law says so, but
                because a blinded oncoming driver is a dead one.
              </p>
            </div>
          </div>
        </div>

        {/* ---- VEHICLE ADAPTATION ---- */}
        <h2>Adapting the Smith System by Vehicle Category</h2>
        <p>
          A single training deck applied identically to all vehicle types is lazy consulting. Each
          vehicle category has distinct risk profiles.
        </p>
        <div className={styles.vehicleGrid}>
          {vehicles.map((v, i) => (
            <div className={styles.vehicleCard} key={i}>
              <h4>{v.type}</h4>
              <dl>
                <dt>Primary risk</dt>
                <dd>{v.risk}</dd>
                <dt>Smith System priority</dt>
                <dd>{v.priority}</dd>
                <dt>Key adaptation</dt>
                <dd>{v.adaptation}</dd>
              </dl>
            </div>
          ))}
        </div>

        {/* ---- IN-PLANT ---- */}
        <h2>In-Plant Vehicle Safety: The Overlooked Risk</h2>
        <p>
          Most organisations treat road safety and in-plant vehicle safety as separate problems.
          They&rsquo;re not. The same driver behaviour principles apply. But the consequences inside
          a plant are often worse because the pedestrian density is higher, escape routes are
          narrower, and the vehicles carry loads that multiply impact force.
        </p>
        <p>A well-designed in-plant vehicle safety programme includes:</p>
        <ul className={styles.inPlantList}>
          <li>
            <strong>Traffic risk zoning.</strong> Map every PIV movement path. Classify zones by
            pedestrian density and vehicle speed. Assign speed limits by zone, not by vehicle type. A
            15&nbsp;km/h blanket limit across an entire plant is an admission that nobody has studied
            the actual traffic pattern.
          </li>
          <li>
            <strong>Pedestrian separation.</strong> Physical barriers where possible. Painted
            walkways where barriers aren&rsquo;t feasible. But never rely on paint alone. If a
            forklift can cross the painted line, the line doesn&rsquo;t protect anyone. Bollards do.
          </li>
          <li>
            <strong>Reversing protocol.</strong> More in-plant fatalities happen during reversing
            than during forward travel. Spotter requirements, reversing cameras, audible alarms, and
            designated reversing areas are not optional extras. They&rsquo;re the minimum.
          </li>
          <li>
            <strong>Competency assessment.</strong> An employee who holds a driving licence from an
            RTO has demonstrated the ability to pass a government test. They have not demonstrated
            the ability to operate a 3-tonne counterbalance forklift in a congested warehouse.
            Separate competency assessment for each vehicle type, renewed annually, is the standard.
          </li>
        </ul>

        {/* ---- MEASURING OUTCOMES ---- */}
        <h2>Measuring Training Outcomes: Beyond the Happy Sheet</h2>
        <p>
          End-of-session feedback forms only tell you whether participants liked the trainer, not
          whether they can drive more safely. A defensive driving programme that doesn&rsquo;t track
          behavioural change over 90 days hasn&rsquo;t been evaluated at all.
        </p>
        <p>
          <strong>Level 1: Reaction (Day 0).</strong> Did the participant find the training
          relevant? This is the feedback form. It tells you whether the trainer was engaging. It
          tells you nothing about whether driving behaviour will change.
        </p>
        <p>
          <strong>Level 2: Learning (Day 0&ndash;1).</strong> Can the participant recall and explain
          the five Smith System principles? Written assessment and practical demonstration. If they
          can&rsquo;t articulate &ldquo;Leave Yourself an Out&rdquo; in their own words, the
          training didn&rsquo;t land.
        </p>
        <p>
          <strong>Level 3: Behaviour (Day 30&ndash;90).</strong> Are drivers actually applying the
          principles on the road? This requires ride-along observation, telematics data review (harsh
          braking events, speeding incidents, cornering g-force), and supervisor feedback. This is
          where most programmes fail, because nobody follows up.
        </p>
        <p>
          <strong>Level 4: Results (Quarter-on-quarter).</strong> Fleet incident rate, near-miss
          reporting frequency, vehicle damage costs, insurance claims. If defensive driving training
          works, these numbers move. If they don&rsquo;t move, the training didn&rsquo;t work,
          regardless of how good the classroom session was.
        </p>

        {/* ---- SCORECARD ---- */}
        <h2>Defensive Driving Training Evaluation Scorecard</h2>
        <p>
          Use this scorecard to assess your current programme or evaluate a training provider&rsquo;s
          proposal.
        </p>
        <Scorecard />

        {/* ---- STATUTORY ---- */}
        <h2>Indian Statutory Framework for Fleet Driver Training</h2>
        <p>
          No single Indian statute mandates &ldquo;defensive driving training&rdquo; by name. But
          the obligation exists, and it starts with one overarching law.
        </p>
        <p>
          <strong>The Occupational Safety, Health and Working Conditions Code, 2020 (OSH Code):</strong>{" "}
          This is the umbrella legislation. It subsumes the Factories Act 1948, the Contract Labour
          (Regulation and Abolition) Act 1970, and other workplace safety statutes into a single
          framework. Under the Code, the employer must ensure the safety and health of every worker
          at the establishment, which extends to vehicle operations on premises and to contract
          drivers operating within or for the establishment. Until the Code&rsquo;s rules are fully
          notified state by state, the existing acts continue to apply, but the direction is clear:
          one law, one obligation, no gaps between &ldquo;our employee&rdquo; and &ldquo;their
          contractor.&rdquo;
        </p>
        <p>
          <strong>Motor Vehicles Act, 1988 (amended 2019):</strong> On-road obligations sit outside
          the OSH Code. Section 134A introduced mandatory electronic monitoring devices in public
          service and goods vehicles. Section 177A increased penalties for dangerous driving. The
          2019 amendment doubled or tripled fines for most traffic violations.
        </p>
        <p>
          <strong>Sector-specific requirements:</strong> OISD-GDN-206 (oil and gas) mandates
          documented driver training, competency assessment, and journey management. DGMS Mines
          Vocational Training Rules require competency certification for all mobile equipment
          operators. These sit alongside the OSH Code, not under it.
        </p>
        <p>
          The practical effect: if one of your fleet vehicles is involved in a fatal accident and the
          investigation reveals that the driver received no documented defensive driving training,
          the employer faces personal criminal liability under the OSH Code (or the still-operative
          Factories Act) and potential charges under BNS Section 106 (formerly IPC Section 304A,
          causing death by negligence).
        </p>

        {/* ---- WHAT TO LOOK FOR ---- */}
        <h2>What to Look for in a Defensive Driving Training Provider</h2>
        <p>Not all providers are equal. Here&rsquo;s what separates a credible programme from a tick-box exercise:</p>
        <p>
          <strong>They diagnose before they prescribe.</strong> A provider who sends you a standard
          proposal before reviewing your fleet composition, route profiles, incident history, and
          telematics data is selling an off-the-shelf course rather than addressing your actual risk.
        </p>
        <p>
          <strong>They adapt the methodology to Indian conditions.</strong> The Smith System was
          designed for American roads. Applying it in India requires rewriting every example, every
          scenario, and every practical exercise for mixed traffic, poorly maintained highways, and
          the specific vehicle types in your fleet.
        </p>
        <p>
          <strong>They measure outcomes, not outputs.</strong> Ask whether they measure success by
          training hours delivered or by a measurable drop in harsh braking and incidents at 90 days.
        </p>
        <p>
          <strong>They address in-plant and on-road as a continuum.</strong> If your training
          provider handles highway driving but refers you to someone else for forklift operations,
          they don&rsquo;t understand transportation risk. It&rsquo;s one risk, expressed differently
          by vehicle type and operating environment.
        </p>

        {/* ---- FAQ ---- */}
        <div className={styles.faqSection}>
          <h2>Frequently Asked Questions</h2>

          <div className={styles.faqItem}>
            <h3>Is defensive driving training legally mandatory for industrial fleets in India?</h3>
            <p>
              No single Indian law mandates &ldquo;defensive driving training&rdquo; by name, but
              the OSH Code 2020 (which subsumes the Factories Act and CLRA Act), the Motor Vehicles
              Act (amended 2019), and sector-specific standards like OISD-GDN-206 and DGMS Mines
              Vocational Training Rules collectively require documented driver training, competency
              assessment, and workplace safety for both regular and contract drivers.
            </p>
          </div>

          <div className={styles.faqItem}>
            <h3>Can the Smith System be applied to Indian roads?</h3>
            <p>
              Yes, provided the examples and behind-the-wheel exercises are adapted for Indian
              conditions such as mixed traffic, unlit stationary vehicles, cattle at dusk, and
              horn-based signalling rather than relying solely on Western lane-discipline
              assumptions.
            </p>
          </div>

          <div className={styles.faqItem}>
            <h3>How often should industrial fleet drivers take refresher training?</h3>
            <p>
              At least annually, supported by a 30-day post-training behavioural observation and a
              90-day telematics and incident data review.
            </p>
          </div>

          <div className={styles.faqItem}>
            <h3>
              Should forklift and in-plant PIV operators be covered under the same programme?
            </h3>
            <p>
              Yes. In-plant and on-road transport share the same behavioural principles, though
              in-plant programmes must also address zone-based speed limits, physical pedestrian
              barriers, reversing protocols, and vehicle-specific competency checks.
            </p>
          </div>
        </div>

        {/* ---- CTA ---- */}
        <div className={styles.cta}>
          <p>
            InSafety Services delivers customised defensive driving training programmes for
            industrial fleets across India. Each programme begins with a transportation risk
            assessment covering route analysis, vehicle inventory, incident history, and telematics
            baseline, so the training addresses what your fleet actually needs.
          </p>
          <a href="#contact" className={styles.ctaButton}>
            Contact InSafety Services for a fleet safety consultation &rarr;
          </a>
        </div>

        {/* ---- SOURCES ---- */}
        <div className={styles.sources}>
          <h3>Sources</h3>
          <ul>
            <li>
              MoRTH, <em>Road Accidents in India 2025</em>, Transport Research Wing, released 11
              December 2026
            </li>
            <li>
              MoRTH, <em>Road Accidents in India 2024</em>, Transport Research Wing
            </li>
            <li>Smith System Driver Improvement Institute, The Smith5Keys&reg;</li>
          </ul>
        </div>
      </article>

      <div id="contact">
        <ContactFooter />
      </div>
    </>
  );
}
