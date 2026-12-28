// app/resources/msihc-safety-audit-chemical-storage/page.js
import BackToResources from "../../../components/BackToResources";
import ContactFooter from "@/components/ContactFooter";
import Checker from "./Checker";
import styles from "./page.module.css";

const pageUrl = "https://www.insafetyservices.com/resources/msihc-safety-audit-chemical-storage";
const pageTitle = "MSIHC Safety Audit & Chemical Storage in India: Guide";
const pageDescription = "MSIHC Rules, 1989 limits, who can sign your safety audit, what to check in hazardous chemical storage, and six questions to test your site first.";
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
  ["Is an MSIHC safety audit mandatory for every chemical factory?", "No. The central yearly audit (Rule 10) starts at Level 2 quantities. Other duties start at lower quantities. Your State may still ask for an audit."],
  ["Does a standalone chemical warehouse come under MSIHC?", "It can. The law calls it isolated storage (Schedule 2). It can apply even if the warehouse is not a factory."],
  ["Who can sign a Rule 10 audit, and does your walkdown replace it?", "An expert who has no link with your operation, with any approval your State asks for. My site check does not replace that audit."],
  ["Do PESO licences cover MSIHC compliance?", "No. A PESO licence and your MSIHC duties are separate. You may need both."],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": pageTitle,
      "description": pageDescription,
      "datePublished": "2026-12-27",
      "dateModified": "2026-12-27",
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

export default function MsihcArticle() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className={styles.article}>
<BackToResources />
<h1>MSIHC Safety Audit and Hazardous Chemical Storage in India: What to Check</h1>
<p><em>By Chandarsingh Mehta, InSafety Services. Law checked on 27 December 2026.</em></p>
<p>Think of drums of hydrochloric acid kept next to sodium hypochlorite, with one drain for both. Every drum has a label. The papers are in order. Then a forklift hits them. The two liquids mix and can give off chlorine gas.</p>
<p><em>This is an example, not a real case.</em> Checking files alone will not find this problem.</p>
<p><strong>Please note.</strong> This page is not legal advice. My site check is not a legal (statutory) audit. It does not replace the Rule 10 audit, or any audit that needs a government-approved auditor.</p>

<h2>Which law applies to you?</h2>
<p>Start with the <a href="https://thc.nic.in/Central%20Governmental%20Rules/Manufacture,%20Storage%20and%20Import%20of%20Hazardous%20Chemical%20Rules,%201989..pdf">Manufacture, Storage and Import of Hazardous Chemical (MSIHC) Rules, 1989</a>. This copy includes changes up to the year 2000.</p>
<p>Your duties depend on three things:</p>
<ul>
<li>which chemical you have</li>
<li>how much of it you can have at one time</li>
<li>whether you use it (process site) or only store it (the law says isolated storage)</li>
</ul>
<p>So a warehouse with no manufacturing can also come under this law.</p>
<p>The table shows two limits in tonnes, as Level 1 / Level 2. The law calls them column 3 and column 4. Add up all your stock within 500 metres: your other stores and sites, connected pipelines, and vehicles used for storage. Do not count vehicles that are only transporting the chemical.</p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Chemical or type</th><th>Process site</th><th>Only storage</th></tr></thead>
<tbody>
<tr><td>Chlorine</td><td>10 / 25</td><td>10 / 25</td></tr>
<tr><td>Ammonia</td><td>50 / 500</td><td>60 / 600</td></tr>
<tr><td>Hydrogen</td><td>2 / 50</td><td>Not named. As a flammable gas, 50 / 300 (my reading)</td></tr>
<tr><td>Flammable gases</td><td>15 / 200</td><td>50 / 300</td></tr>
<tr><td>Extremely flammable liquids (flash point 23°C or below, boils below 35°C)</td><td>1,000 / 5,000</td><td>5,000 / 50,000</td></tr>
<tr><td>Very highly flammable liquids (flash point 23°C or below, boils above 35°C)</td><td>1,500 / 10,000</td><td>7,000 / 7,000</td></tr>
<tr><td>Highly flammable liquids kept liquid under pressure</td><td>25 / 200</td><td>No separate limit found</td></tr>
<tr><td>Highly flammable liquids (flash point above 23°C, up to 60°C)</td><td>2,500 / 20,000</td><td>10,000 / 10,000</td></tr>
<tr><td>Flammable liquids (flash point above 60°C, below 90°C)</td><td>5,000 / 50,000</td><td>15,000 / 1,00,000</td></tr>
</tbody>
</table>
</div>
<p>You will find flash point and boiling point on the chemical’s safety data sheet (SDS).</p>
<p>Even below Level 1, some duties can apply. You need safety data sheets and labels (Rule 17). Importers must give information (Rule 18). On a process site, you must control the dangers at any quantity (Rule 4). So a small solvent store is not free of duties.</p>

<h3>Check your own quantities</h3>
<Checker />

<h3>Main duties</h3>
<ul>
<li>Report a major accident within 48 hours (Rule 5).</li>
<li>Send your site details at least 3 months before you start. The authority has 60 days to approve (Rule 7).</li>
<li>At Level 2, get an audit every year by an outside expert. Send the report with your comments within 30 days (Rule 10).</li>
<li>At Level 2, send a new safety report within 3 years of the last one (Rule 11(2)).</li>
<li>Keep an emergency plan for your site and do a mock drill every 6 months (Rule 13).</li>
</ul>

<h3>Which office do you report to?</h3>
<p>It depends on your site (Schedule 5). For storage-only sites it can be the Pollution Control Board. For factories it is the Chief Inspector of Factories. For sites under explosives and petroleum rules it is the Chief Controller of Explosives. Sometimes more than one applies, so confirm yours in writing.</p>

<h3>Other laws to know</h3>
<ul>
<li><strong>OSH Code, 2020.</strong> In force from 21 November 2025. Old rules continue if they do not go against the Code (section 143(3)).</li>
<li><strong>Public Liability Insurance Act, 1991.</strong> Above the notified quantity, take insurance before you start handling (section 4).</li>
<li><strong>Chemical Accidents Rules, 1996.</strong> These set up crisis groups for emergencies.</li>
<li><strong>Draft Chemical (Management and Safety) Rules.</strong> Not yet notified as of November 2026.</li>
</ul>

<h2>Example: Maharashtra</h2>
<p>Maharashtra has two more sets of rules: the Control of Industrial Major Accident Hazards Rules, 2003, and the <a href="https://mahadish.in/media/post_image/The%20Maharashtra%20Factories%20(Safety%20Audit%20Rules)%202014%20(Consolidated).pdf">Safety Audit Rules, 2014</a>, changed on 19 June 2024.</p>
<ul>
<li>Report a major accident within 4 hours. This is faster than the central 48 hours, so follow 4 hours (Rule 5(1), 2003 Rules).</li>
<li>Send a new safety report within 5 years (Rule 10(2), 2003 Rules).</li>
<li>Safety audit by your own team every year, and by a government-approved auditor every 2 years. In the year of the outside audit, your own audit is not needed (rule 3, 2014 Rules).</li>
<li>Before you change your process, fully or partly, get an outside audit in the month before the change (rule 3).</li>
<li>After a major accident, audit again within 30 days of the accident or restart, whichever is earlier (rule 10-A).</li>
<li>Major hazard factories must use a government-approved institution, not an individual (rule 7-B).</li>
<li>After an outside audit, send the report and your actions to the Directorate within 30 days.</li>
</ul>
<p>The central law asks for an audit every year at Level 2. The State asks for an outside audit every 2 years. Do not assume the easier one is enough. Confirm with DISH (the factory safety department, now called the Directorate of Occupational Safety and Health).</p>
<p>I have not found an official copy of the 2003 Rules online. I used the copy on <a href="https://www.legitquest.com/act/maharashtra-factories-control-of-industrial-major-accident-hazards-rules-2003/C87F">LegitQuest</a>, a private legal website. Please confirm with DISH or the Gazette before you act.</p>
<p>One number needs care. For very highly flammable liquids, I have taken Level 2 as 10,000 tonnes, as in the central law. The Maharashtra copy says 1,000 tonnes. That is lower than its own Level 1 of 1,500, so it looks like a printing mistake, but I cannot confirm it. If you hold more than 1,000 tonnes, ask DISH before you decide that no safety report or audit is needed.</p>

<h3>Check in your State</h3>
<ul>
<li>Your State’s major accident rules, and how fast you must report.</li>
<li>Whether your State approves safety auditors, and for which factories.</li>
<li>Which office you report to.</li>
</ul>

<h2>Who can do which audit?</h2>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Work</th><th>Who does it</th></tr></thead>
<tbody>
<tr><td>Yearly audit at Level 2 (Rule 10)</td><td>An expert with no link to your operation, with any State approval needed</td></tr>
<tr><td>Maharashtra outside audit, major hazard factory</td><td>A government-approved institution only</td></tr>
<tr><td>Gap check and storage site check</td><td>InSafety Services, before or between legal audits</td></tr>
</tbody>
</table>
</div>

<h2>Storage site check</h2>
<p>I compare the law and standards with what is actually on your floor, and take photos.</p>
<ul>
<li><strong>Quantity:</strong> the most you can ever have, not only today’s stock.</li>
<li><strong>Separation:</strong> chemicals that react with each other must be kept apart. The SDS tells you which ones. The IMDG Code gives useful ideas, but it is meant for sea transport.</li>
<li><strong>Spill control:</strong> bund walls that hold, drains you can close, no cracks or open valves. For Class C petroleum tanks above 5,000 litres that need no licence, you must have a wall or pit that can hold the largest tank (rule 138(3), Petroleum Rules, 2002).</li>
<li><strong>Labels and SDS:</strong> easy to read, and kept where the chemical is stored.</li>
<li><strong>Emergency readiness:</strong> antidotes, emergency plan, drill records, and actions completed.</li>
</ul>

<h3>You may also need storage licences</h3>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Rules</th><th>For</th></tr></thead>
<tbody>
<tr><td>Petroleum Act, 1934 and Petroleum Rules, 2002</td><td>Solvents and fuels, based on flash point</td></tr>
<tr><td>Gas Cylinders Rules, 2016</td><td>Gas in cylinders</td></tr>
<tr><td>SMPV(U) Rules, 2016</td><td>Gas in large pressure vessels</td></tr>
<tr><td>Explosives Rules, 2008</td><td>Explosives</td></tr>
<tr><td>Ammonium Nitrate Rules, 2012</td><td>Ammonium nitrate</td></tr>
</tbody>
</table>
</div>
<p>Some useful limits:</p>
<ul>
<li><strong>Class A petroleum:</strong> no licence up to 30 litres, if not for sale. Use tightly closed containers: glass up to 1 litre, metal up to 25 litres (Petroleum Act, section 8).</li>
<li><strong>Class B petroleum:</strong> no licence up to 2,500 litres in total, with no container above 1,000 litres (section 7).</li>
<li><strong>Class C petroleum:</strong> no licence up to 45,000 litres at one place, if stored as per the rules (section 7). Above 5,000 litres without a licence, inform the Chief Controller of Explosives before you store it (rule 140, Petroleum Rules).</li>
<li><strong>Flammable, non-toxic gas cylinders for own use:</strong> no licence up to 25 cylinders or 200 kg, whichever is less (rule 44, Gas Cylinders Rules).</li>
<li><strong>Pressure vessels:</strong> you need a licence to store compressed gas (rule 45, SMPV(U) Rules).</li>
</ul>

<h2>Six questions to test your site</h2>
<ol>
<li>Have you added up your maximum stock and compared it with both limits?</li>
<li>Do you know which office you report to?</li>
<li>If your two most dangerous neighbours spill, which drain do they reach?</li>
<li>Is the SDS kept at the store, or only in the safety office?</li>
<li>Were your last two drills done on site, and the gaps fixed?</li>
<li>What happened to the points from your last audit?</li>
</ol>

<h2>What the law asks and what I suggest</h2>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Law asks</th><th>I suggest</th><th>Confirm with your authority</th></tr></thead>
<tbody>
<tr><td>Yearly audit at Level 2 (Rule 10)</td><td>A gap check 2 to 3 months before it</td><td>Which audit cycle to file, if State rules differ</td></tr>
<tr><td>SDS and labels (Rule 17)</td><td>A chart on the store wall showing what to keep apart</td><td>Which office you report to</td></tr>
<tr><td>Drill every 6 months (Rule 13)</td><td>One drill a year outside day shift</td><td>Format of the drill report</td></tr>
</tbody>
</table>
</div>

<h2>Keep these ready for the site check</h2>
<ul>
<li>Chemical list with maximum quantities</li>
<li>SDS for each chemical</li>
<li>Layout showing where each is kept, and the drains</li>
<li>Licences</li>
<li>Last two drill reports</li>
<li>Old audit reports and action list</li>
</ul>

<h2>Common questions</h2>
{faqs.map(([q, a]) => (
  <div key={q}>
    <h3>{q}</h3>
    <p>{a}</p>
  </div>
))}

<h2>Find the gaps before your auditor does</h2>
<p>Tell me your State, your chemicals, and the maximum quantity of each. <a href="#contact">Ask for a chemical storage site check</a>.</p>
<p>See our <a href="/safety-audits-management-systems">safety audits</a> and <a href="/major-hazard-risk-studies">major hazard risk studies</a>, and read the <a href="/resources/is-14489-safety-audit">IS 14489 safety audit guide</a>, <a href="/resources/safety-risk-assessment">safety risk assessment</a> and <a href="/resources/hazop-lopa-sil">HAZOP, LOPA and SIL</a>.</p>
<p><em>General guidance, correct as of December 2026. It is not legal advice. Check the latest Gazette and your State’s rules before you act.</em></p>
      <BackToResources />
</article>

      <div id="contact" className={styles.contactAnchor}>
        <ContactFooter />
      </div>
    </>
  );
}
