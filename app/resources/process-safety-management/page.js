// app/resources/process-safety-management/page.js
import BackToResources from "../../../components/BackToResources";
import ContactFooter from "@/components/ContactFooter";
import styles from "./page.module.css";

const pageUrl = "https://www.insafetyservices.com/resources/process-safety-management";
const pageTitle = "Process Safety Management (PSM) in India: Law and Elements";
const pageDescription = "Is PSM mandatory in India? See which parts are law under the OSH Code and MSIHC Rules, what is good practice, and six checks for your plant.";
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

// One list feeds both the visible FAQs and the FAQ schema, so they can't drift.
const faqs = [
  ["Is PSM mandatory in India?", "Not by that name. I haven't found a single Indian law called process safety management. But parts of it can be legal duties for sites handling hazardous chemicals."],
  ["How many elements does PSM have?", "It depends whose list you use. US OSHA 1910.119 has 14 and CCPS has 20. Neither is Indian law."],
  ["Does MSIHC require a HAZOP?", "Not by name. Schedule 8 asks report sites for a preliminary hazard analysis and a hazard assessment. HAZOP is a common way to do that work."],
  ["How often is a PSM audit needed in India?", "I know of no separate legal PSM audit. The safety audit frequencies under MSIHC and your State rules still apply."],
  ["Does PSM apply to pharma and chemical plants?", "The thinking applies to both. The legal duties depend on your chemicals, quantities and processes."],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": pageTitle,
      "description": pageDescription,
      "datePublished": "2026-12-28",
      "dateModified": "2026-12-28",
      "author": { "@type": "Person", "name": "Chandarsingh Mehta", "url": "https://www.insafetyservices.com" },
      "publisher": { "@type": "Organization", "name": "InSafety Services", "url": "https://www.insafetyservices.com" },
      "mainEntityOfPage": { "@type": "WebPage", "@id": pageUrl },
      "url": pageUrl
    },
    {
      "@type": "FAQPage",
      "mainEntity": faqs.map(([name, text]) => ({
        "@type": "Question",
        name,
        acceptedAnswer: { "@type": "Answer", text },
      })),
    }
  ]
};

export default function PsmArticle() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className={styles.article}>
<h1>Process Safety Management (PSM) in India: What the Law Asks and How to Make It Work</h1>
<p><em>By Chandarsingh Mehta, InSafety Services. Law checked on 28 December 2026.</em></p>

<h2>Is PSM mandatory in India?</h2>
<p>Not by that name. I haven&rsquo;t found a single Indian law called process safety management. But if your site handles hazardous chemicals, parts of PSM can already be your legal duty. Which parts depends on what you handle and how much of it.</p>

<h2>One pump, many questions</h2>
<p>A pump fails. Stores has no like-for-like spare, so maintenance fits a bigger one. Production restarts by evening and everyone&rsquo;s pleased.</p>
<p>Did anyone check the relief valve size? The hazardous area classification? The HAZOP still shows the old pump, and so does the drawing. Nothing has gone wrong yet, which is why nobody&rsquo;s looking.</p>
<p><em>This is an example, not a real case.</em></p>
<p>PSM is how you catch this before the restart. It deals with fires, explosions and toxic releases. Your helmet and shoe compliance can look perfect while this risk sits untouched.</p>

<h2>Process safety management elements and the law behind each</h2>
<p>&ldquo;Report sites&rdquo; below means sites above the higher quantity limit, which have to file a safety report. That&rsquo;s column 4 of MSIHC Schedule 2 for storage and Schedule 3 for process. Schedule 1 sets which chemicals count as hazardous.</p>
<p>The laws are the <a href="https://dgfasli.gov.in/public/Admin/Cms/AllPdf/650059fbb8f1a9.98699174.pdf">OSH Code, 2020</a> and the <a href="https://ppcb.punjab.gov.in/media/documents/The_Manufacture_Storage__Import_of_Hazardous_Chemical_Rules_1989.pdf">MSIHC Rules, 1989</a>. The Code came into force on 21 November 2025, and old rules carry on where they don&rsquo;t clash with it (section 143(3)).</p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Element</th><th>Where the law touches it</th><th>My reading</th></tr></thead>
<tbody>
<tr><td>Process safety information</td><td>MSIHC Rule 17 (safety data sheets). Schedule 8 for report sites</td><td>Partly law</td></tr>
<tr><td>Process hazard analysis</td><td>Schedule 8, items 5 and 7</td><td>Law for report sites</td></tr>
<tr><td>Operating procedures</td><td>OSH Code s.6(2)(a), safe plant and systems of work. Schedule 8, item 8(d), implementation of safety procedures</td><td>The duty is broad. A written procedure is the usual way to show it, but no format is laid down</td></tr>
<tr><td>Training and competence</td><td>OSH Code s.6(2)(c) and s.85(b). MSIHC Rule 4</td><td>Law</td></tr>
<tr><td>Employee participation</td><td>s.84(1), the occupier must disclose hazards to workers. A safety committee can be required by government order under s.22</td><td>Bringing workers into hazard studies and change reviews is good practice</td></tr>
<tr><td>Contractor management</td><td>I haven&rsquo;t pinned a PSM clause</td><td>Good practice</td></tr>
<tr><td>Hot work permit</td><td>See the <a href="/resources/permit-to-work-loto">permit to work guide</a></td><td>Check your sector and State</td></tr>
<tr><td>Management of change</td><td>MSIHC Rule 11</td><td>A reporting duty for report sites</td></tr>
<tr><td>Pre-startup safety review</td><td>No clause found</td><td>Good practice</td></tr>
<tr><td>Mechanical integrity</td><td>Schedule 8, item 8(a), maintenance and inspection schedules. Boilers and pressure vessels have their own rules</td><td>Partly law. Boiler and pressure vessel inspections won&rsquo;t cover your piping, relief valves or trips</td></tr>
<tr><td>Emergency planning</td><td>OSH Code s.84(4). MSIHC Rule 13</td><td>Law where these apply</td></tr>
<tr><td>Incidents</td><td>MSIHC Rule 5, report major accidents</td><td>Investigating near misses is good practice</td></tr>
<tr><td>Safety audit</td><td>MSIHC Rule 10, yearly for report sites</td><td>Law. It isn&rsquo;t a &ldquo;PSM audit&rdquo;</td></tr>
</tbody>
</table>
</div>
<p>You don&rsquo;t need a certificate called PSM. You need to show that the legal duties on your site are being met, and that the good practice around them is real. Ask for the evidence: the last change that was reviewed, the last drill, the oldest open action.</p>

<h2>PSM and the MSIHC safety report</h2>
<p>MSIHC is law. It tells you what to notify, report, audit and rehearse. PSM is the way you run the plant every day so that those reports stay true. For the quantity limits, see my <a href="/resources/msihc-safety-audit-chemical-storage">MSIHC and chemical storage guide</a>.</p>

<h2>Management of change under MSIHC</h2>
<p>If your site files a safety report and you plan a change that could materially affect it, send a further report at least 90 days before you make the change (Rule 11(1)). Ninety days. A weekend shutdown decision won&rsquo;t fit inside that.</p>
<p>For everyday changes, ask these before approval:</p>
<ol>
<li>What exactly is changing, even if it&rsquo;s temporary or only overnight?</li>
<li>What could it upset, and what did the hazard review find?</li>
<li>Who can approve it, including at night?</li>
<li>Which drawings, procedures, settings and training need updating?</li>
<li>Who needs to know before restart, and what shows it&rsquo;s safe?</li>
</ol>
<p>A temporary bypass counts. Give it an owner and an end date.</p>

<h2>Before you start up again</h2>
<p>This is good practice. Walk the job before you introduce any chemical:</p>
<ul>
<li>Is it built as designed?</li>
<li>Are relief devices, trips and alarms back and tested?</li>
<li>Are the procedures updated?</li>
<li>Have the operators on this shift been briefed?</li>
<li>Are the must-do actions from the <a href="/resources/hazop-lopa-sil">hazard study</a> closed?</li>
</ul>

<h2>Example: Maharashtra</h2>
<p>This is one State. Don&rsquo;t assume yours is the same.</p>
<ul>
<li>Report a major accident within 4 hours (Control of Industrial Major Accident Hazards Rules, 2003, rule 5(1)).</li>
<li>Safety audit by your own team every year, and by an approved auditor every 2 years. In the year of the outside audit, your own isn&rsquo;t needed (<a href="https://mahadish.in/media/post_image/The%20Maharashtra%20Factories%20(Safety%20Audit%20Rules)%202014%20(Consolidated).pdf">Safety Audit Rules, 2014</a>).</li>
<li>A process change calls for an outside audit in the month before it (rule 3 of the 2014 Rules).</li>
<li>The State&rsquo;s OSH factory rules were still a draft on 28 December 2026.</li>
</ul>

<h2>Oil and gas sites</h2>
<p>You&rsquo;ll hear &ldquo;safety management system&rdquo; more than PSM. That system is wider, and process safety sits inside it. Look at OISD-GDN-206, and at STD-105 (permits), STD-178 (management of change), STD-145 (audits) and STD-152 (safety instrumentation), all on the <a href="https://oisd.gov.in/oisd-standards">OISD list</a>. These are industry standards. They bind you when a regulation, licence, contract or company rule says so. PNGRB&rsquo;s LNG facility standard says a site should have a safety management system.</p>

<h3>Check in your State</h3>
<ul>
<li>Your major accident hazard rules and the reporting time</li>
<li>Safety audit rules, and who is approved to audit</li>
<li>Status of the OSH rules</li>
<li>Which authority takes your safety report</li>
</ul>

<h2>Six questions for your plant</h2>
<ol>
<li>Do your drawings match what&rsquo;s installed today?</li>
<li>Can an operator tell you the safe upper and lower limits, and what to do outside them?</li>
<li>Who can approve a change on the night shift?</li>
<li>How many safety interlocks are bypassed right now?</li>
<li>Which critical equipment is overdue for testing?</li>
<li>How old is your oldest open hazard study action?</li>
</ol>
<p>If two of these get a shrug, start there.</p>

<h2>Is it working?</h2>
<p>Lost time injury figures won&rsquo;t tell you. Count leaks, relief valve lifts, demands on trips, overdue tests and overdue actions. API RP 754 sorts process safety events into four tiers and is a useful guide, though it isn&rsquo;t Indian law.</p>

<h2>PSM audit in India and other common questions</h2>
<p>The US list is in <a href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.119">OSHA 1910.119</a>, for reference only.</p>
{faqs.map(([q, a]) => (
  <div key={q}>
    <h3>{q}</h3>
    <p>{a}</p>
  </div>
))}

<h2>PSM gap assessment</h2>
<p>We start with an opening meeting. Then I check law and standards against your site conditions, with photos. At the closing meeting you get recommendations with approximate costs, and I&rsquo;ll follow up if you want. Training can come after, aimed at the gaps we find.</p>
<p>I&rsquo;m not a government-recognised auditor, so my assessment doesn&rsquo;t replace your statutory audit. <a href="#contact">Ask for a PSM gap assessment</a>.</p>
<p>See also <a href="/safety-audits-management-systems">safety audits</a>, <a href="/major-hazard-risk-studies">major hazard risk studies</a>, the <a href="/resources/incident-investigation-rca">incident investigation guide</a> and the <a href="/resources/is-14489-safety-audit">IS 14489 safety audit guide</a>.</p>
<p><em>Source note: I couldn&rsquo;t find an official copy of the Maharashtra 2003 Rules. I checked a private website&rsquo;s copy, so confirm with DISH or the Gazette.</em></p>
<p><em>General guidance, correct as of December 2026. It is not legal advice.</em></p>
      <BackToResources />
</article>

      <div id="contact" className={styles.contactAnchor}>
        <ContactFooter />
      </div>
    </>
  );
}
