// app/resources/hazop-lopa-sil/page.js
import BackToResources from "../../../components/BackToResources";
import ContactFooter from "@/components/ContactFooter";
import styles from "./page.module.css";

const pageUrl = "https://www.insafetyservices.com/resources/hazop-lopa-sil";
const pageTitle = "HAZOP, LOPA & SIL in India: Law and What Happens Next";
const pageDescription = "HAZOP isn’t compulsory for every plant in India. See what the law does ask, how to spot a weak study, and six checks to run on your own site.";
const headline = "HAZOP, LOPA and SIL in India: What Happens After the Report";
const shareImage = "https://www.insafetyservices.com/insafety-share-hse.png";

export const metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: { canonical: pageUrl },
  openGraph: {
    title: `${pageTitle} | InSafety Services`,
    description: pageDescription,
    url: pageUrl,
    siteName: "InSafety Services",
    locale: "en_IN",
    type: "article",
    images: [{ url: shareImage, width: 1200, height: 630, alt: "InSafety Services" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | InSafety Services`,
    description: pageDescription,
    images: [shareImage],
  },
};

/* One list feeds both the page and the FAQ schema, so the two always match. */
const faqs = [
  {
    q: "Is HAZOP mandatory in India?",
    a: "Not for every plant. It is for some. PNGRB’s natural gas pipeline standards require it for pipeline facilities, PESO’s pressure vessel licensing procedure asks for it for major flammable or toxic gas installations, and Maharashtra requires it for reactors running exothermic reactions. Major accident hazard sites also need a safety report with a hazard analysis, and HAZOP is the usual way to do that work.",
  },
  {
    q: "How long should a HAZOP take?",
    a: "It depends on how complex the process is, how good the drawings are and how many nodes there are. Agree the node count first and book the days from that. Don’t fix the days first and squeeze the drawings in.",
  },
  {
    q: "When do we need LOPA and SIL after a HAZOP?",
    a: "Take a scenario to LOPA when the consequence is severe and the HAZOP can’t show the safeguards are enough. If LOPA leaves a gap that an instrumented trip has to close, that trip gets a SIL target.",
  },
  {
    q: "How often should a HAZOP be revalidated?",
    a: "Every five years is good practice, sooner after a change or an incident. It isn’t a single all-India rule. Where your safety report has its own cycle, such as five years under Maharashtra’s major accident rules, line the two up.",
  },
];
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline,
      description: pageDescription,
      datePublished: "2026-12-25",
      dateModified: "2026-12-28",
      author: { "@type": "Person", name: "Chandarsingh Mehta", url: "https://www.insafetyservices.com" },
      publisher: { "@type": "Organization", name: "InSafety Services", url: "https://www.insafetyservices.com" },
      mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
      url: pageUrl,
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function HazopLopaSilArticle() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className={styles.article}>
<BackToResources />
<h1>{headline}</h1>
<p><em>By Chandarsingh Mehta, InSafety Services. Law checked on 25 December 2026.</em></p>
<p>“We have 100 P&amp;IDs. Can you finish in three days? We need the report for DISH.”</p>
<p>Do the sum. Three full eight-hour days with no breaks gives about 14 minutes a drawing. That’s enough to fill a worksheet. It isn’t enough to find out what can go wrong.</p>
<h2>What is HAZOP?</h2>
<p>HAZOP stands for Hazard and Operability study. A team goes through your process drawings section by section and asks what happens if something goes wrong, such as no flow or too much pressure.</p>
<h2>HAZID or HAZOP?</h2>
<p>HAZID is the early, wide look for what could cause harm. HAZOP is the detailed check of how the process can go wrong, once the drawings are ready. A running plant can need it too.</p>
<h2>Three studies, three questions</h2>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Study</th><th>The question</th><th>What you get</th></tr></thead>
<tbody>
<tr><td>HAZOP (Hazard and Operability)</td><td>How can the process drift from its design, and what protects us?</td><td>Deviations, consequences, safeguards and actions</td></tr>
<tr><td>LOPA (Layer of Protection Analysis)</td><td>For a severe scenario, are the independent protections enough?</td><td>The layers that count and the gap left over</td></tr>
<tr><td>SIL (Safety Integrity Level)</td><td>How reliable must this instrumented trip be?</td><td>A target for each safety instrumented function</td></tr>
</tbody>
</table>
</div>
<p>Still choosing a method? Start with our guide to <a href="/resources/safety-risk-assessment">safety risk assessment</a>.</p>
<h2>Is HAZOP mandatory in India?</h2>
<p>Not for every plant. It is for some. I haven’t found an all-India law that orders every plant to do a HAZOP, so what you must do depends on what you handle, your sector and your State.</p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Where it comes from</th><th>What it asks</th></tr></thead>
<tbody>
<tr><td><a href="https://dgfasli.gov.in/public/Admin/Cms/AllPdf/650059fbb8f1a9.98699174.pdf">OSH Code, 2020</a></td><td>Section 18 lists hazard and operability study among the matters national standards are to cover. I haven’t found a notified standard that orders your factory to do one. Section 6 still requires a workplace free of hazards likely to cause injury or disease</td></tr>
<tr><td>OSH Code, section 84 (hazardous process factories)</td><td>Disclose the dangers and keep an approved on-site emergency plan</td></tr>
<tr><td><a href="https://hspcb.org.in/uploads/laws/hsm2.pdf">Hazardous Chemicals Rules, 1989</a></td><td>Where they apply, a safety report before starting (rule 10), with hazard analysis and assessment (Schedule 8). An updated report 90 days before a change that affects it (rule 11). HAZOP isn’t named</td></tr>
<tr><td><a href="https://www.pngrb.gov.in/OurRegulation/PNGRB%20Regulations/B.%20Natural%20Gas%20Pipeline/B.6.%20NGPL%20T4S%20Regulations/NGPL%20T4S-Post%20Amendment-17.07.2020.pdf">PNGRB natural gas pipeline standards</a></td><td>HAZOP for all pipeline facilities</td></tr>
<tr><td><a href="https://www.pngrb.gov.in/OurRegulation/PNGRB%20Regulations/A.%20CGD%20Network/A.4.%20CGD%20T4S%20Regulations/20260926-CGD-T4S-Post-Amendment.pdf">PNGRB city gas standards</a></td><td>Names HAZOP as an example of a hazard identification process (Schedule 1E)</td></tr>
<tr><td><a href="https://peso.gov.in/web/sites/default/files/2024-12/SOP%20for%20SMPV%28U%29%20Rules%2C%202016-Final%20-%2002.12.2024.pdf">PESO procedure for pressure vessel licences</a></td><td>A HAZOP study and risk analysis report by a reputed agency, for major installations of flammable or toxic gases including LNG</td></tr>
<tr><td>Maharashtra Factories Rules, rule 73-ZC</td><td>HAZOP of the reaction system for reactors running exothermic reactions (see below)</td></tr>
</tbody>
</table>
</div>
<p>IS 16957:2018 is the Indian edition of IEC 61882, the HAZOP application guide. IEC 61511 covers safety instrumented systems and SIL in the process industry. On their own they’re standards, not law.</p>
<p>My view: on a major accident hazard site, it’s hard to defend a safety report that has no structured study behind it, and HAZOP is the usual one.</p>
<h2>Worked example: Maharashtra</h2>
<p><em>Other States have their own rules. Check what applies where your site is.</em></p>
<p>Two sets of rules matter here. Rule 73-ZC of the <a href="https://mahadish.in/media/post_image/The%20Maharashtra%20Factories%20Rules,%201963%20-%20As%20on%2001_09_2025.pdf">Maharashtra Factories Rules, 1963</a> covers reactors running exothermic reactions. The Maharashtra Factories (Control of Industrial Major Accident Hazards) Rules, 2003 apply to sites that meet their criteria. Section 143(3) of the OSH Code keeps rules made under the old Factories Act in force where they don’t contradict it.</p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Rule</th><th>What it asks</th></tr></thead>
<tbody>
<tr><td>Factories Rules, rule 73-ZC</td><td>HAZOP of the reaction system to identify and evaluate hazards, for reactors running exothermic reactions</td></tr>
<tr><td>Major accident rules: rule 9 and Schedule 5</td><td>A safety report before starting. Schedule 5 doesn’t name HAZOP</td></tr>
<tr><td>Major accident rules: rule 9, safety audit</td><td>Internal every year and external every two years. No separate internal audit in the year of an external one</td></tr>
<tr><td>Major accident rules: rule 10</td><td>A further report before a change, and at least every five years</td></tr>
</tbody>
</table>
</div>
<h2>Before the study: can it start at all?</h2>
<p>A HAZOP reads the plant through its P&amp;ID. If the drawing is wrong, the study is about some other plant.</p>
<ul>
<li><strong>No P&amp;ID:</strong> draw it from the field first</li>
<li><strong>Incomplete:</strong> drains, bypasses, temporary hoses and added valves are missing</li>
<li><strong>Out of date:</strong> the process has changed and the drawing hasn’t</li>
<li><strong>Never checked:</strong> paper and field can be as different as chalk and cheese</li>
</ul>
<p>Walk the lines before day one. When a question comes up mid-study, let someone go and look. A team that isn’t allowed to check can only guess.</p>
<p>Bring the interlock list and past incidents. Get a shift operator, a maintenance person and an instrument engineer into the room, along with process and design.</p>
<h2>The tick-and-flick HAZOP</h2>
<p>In my experience, the pressure is nearly always the same: the regulator wants a report, leadership wants it closed, and people can’t be spared from production. So the study gets bought by the day.</p>
<p>Here’s how it looks from inside the room.</p>
<ul>
<li>Nodes are waved through with “same as the last one” or “never happened here”</li>
<li>Startup, shutdown and maintenance states are skipped</li>
<li>Operators keep getting called out to run the plant</li>
<li>An SOP or a training record is written down as the safeguard</li>
<li>People defend what they designed or run, so every question sounds like blame</li>
<li>“The operator will notice” closes the discussion</li>
</ul>
<p>The last two do the most damage. The chair has to make “we don’t know” an acceptable answer and log it as an action. And a person isn’t a reliable safeguard just because he’s there. Think of the night shift, an alarm flood, fatigue, the minutes he really has and the colleague who joined last month.</p>
<p>Watch for one more: <strong>a failed safeguard waved off as “double jeopardy”</strong>. Double jeopardy means two unrelated initiating events turning up together. A pressure control failure followed by a relief valve that doesn’t open is something else. It’s one initiating event, and a safeguard that let you down. The fault may have sat hidden in that valve for months. Assume it can’t fail and the burst vanishes from your worksheet.</p>
<h3>What a leader can do</h3>
<p>Agree the node count and the days together. Release the right people for the whole session. Then review open actions every month until they’re closed. A quick report feels like progress, but the risk is still on the plant.</p>
<h2>Which scenarios go to LOPA and SIL</h2>
<p>Not every HAZOP line needs LOPA. Take the severe ones, such as a fatality, major fire, explosion or toxic release, where the safeguards don’t clearly do enough.</p>
<p>LOPA gives credit only to independent protection layers. Each one has to act on that scenario, work independently of the cause and of the other layers, and be tested.</p>
<ul>
<li>An alarm that reads from the failed transmitter isn’t independent</li>
<li>General training, SOPs and PPE aren’t layers on their own</li>
<li>An operator response needs a clear cue, enough time, training for that action and independence from whatever caused the upset</li>
<li>A trip that’s bypassed or never tested can’t be counted</li>
</ul>
<p>If a gap remains and an instrumented function has to close it, that function gets a target SIL under IEC 61511.</p>
<h2>After the report</h2>
<ul>
<li>Give every action one named owner and a date, and check it on the plant before closing it</li>
<li>Every bypass on a safety trip needs approval, another control in place and an expiry time. Link it to your <a href="/resources/permit-to-work-loto">permit to work and LOTO</a> system</li>
<li>Proof test the whole loop, from the sensor through the logic to the final valve</li>
<li>Put every relief valve, switch and detector the study relied on into your critical equipment list</li>
</ul>
<h2>When to redo it</h2>
<p>Revisit the study when the process, chemicals, throughput, equipment or control logic change, and after a loss of containment or a serious near miss. Otherwise every five years. That’s good practice, not a single all-India rule.</p>
<h2>Six-point check</h2>
<p>My rule is 80% diagnosis, 20% prescription. Before you book the next study, ask.</p>
<ol>
<li>Is there a current P&amp;ID, verified in the field?</li>
<li>Could the last team leave the room to check something?</li>
<li>How many days did you book, for how many P&amp;IDs?</li>
<li>Where a person is the safeguard, what makes you sure he can do it?</li>
<li>Pick five actions from the last report. Can you see them closed on the plant?</li>
<li>Which safety trips are bypassed today, who approved it and until when?</li>
</ol>
<h2>HAZOP, LOPA and SIL services we provide</h2>
<ul>
<li><a href="/major-hazard-risk-studies#hazop">HAZOP</a>, <a href="/major-hazard-risk-studies#lopa">LOPA</a> and <a href="/major-hazard-risk-studies#sil">SIL determination</a></li>
<li><a href="/safety-audits-management-systems">Safety audits and management systems</a></li>
</ul>
<h2>HAZOP, LOPA and SIL: common questions</h2>
{faqs.map((f) => (
  <div key={f.q}>
    <h3>{f.q}</h3>
    <p>{f.a}</p>
  </div>
))}
<h2>Planning a study, or sitting on an old one?</h2>
<p>Send us your P&amp;ID list, the last report and the actions still open. We’ll tell you where to start. <a href="#contact">Ask us</a>.</p>
<p><em>This article is general guidance, current to December 2026. It isn’t legal advice. Check the notified text for your site.</em></p>
      <BackToResources />
</article>

      <div id="contact" className={styles.contactAnchor}>
        <ContactFooter />
      </div>
    </>
  );
}
