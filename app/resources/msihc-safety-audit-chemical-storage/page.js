// app/resources/msihc-safety-audit-chemical-storage/page.js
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
  ["Is an MSIHC safety audit mandatory for every chemical factory?", "No. The Rule 10 audit applies at column 4 quantities. Other MSIHC duties start lower, and state audit rules may catch you anyway."],
  ["Does a standalone chemical warehouse come under MSIHC?", "It can, as isolated storage under Schedule 2, even if it isn’t a factory."],
  ["Who can sign a Rule 10 audit, and does your walkdown replace it?", "An expert not associated with the activity, with whatever recognition your state requires. My walkdown doesn’t replace it."],
  ["Do PESO licences cover MSIHC compliance?", "No. A licence and your MSIHC duties are separate, and you may need both."],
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
<h1>MSIHC Safety Audit and Hazardous Chemical Storage in India: What to Check</h1>
<p><em>By Chandarsingh Mehta, InSafety Services. Law checked on 27 December 2026.</em></p>
<p>Picture drums of hydrochloric acid stacked beside sodium hypochlorite, sharing one drain. Each is labelled. The paperwork’s in order. One forklift puncture and a shared spill can give off chlorine gas.</p>
<p><em>This is an illustration.</em> It’s the kind of thing a file review won’t catch.</p>
<p><strong>What this guide isn’t.</strong> It isn’t legal advice, and my walkdown isn’t a statutory audit. It doesn’t replace the audit under Rule 10 of the MSIHC Rules or any audit that needs a recognised auditor.</p>

<h2>Which law applies to you?</h2>
<p>Start with the <a href="https://thc.nic.in/Central%20Governmental%20Rules/Manufacture,%20Storage%20and%20Import%20of%20Hazardous%20Chemical%20Rules,%201989..pdf">Manufacture, Storage and Import of Hazardous Chemical (MSIHC) Rules, 1989</a> (copy consolidated up to the 2000 amendment). Your duties depend on the chemical, the quantity, and whether it’s a process site or isolated storage, meaning storage not attached to an installation on the same site. A standalone warehouse can be caught.</p>
<p>Quantities are in tonnes, shown as column 3 / column 4. Count every installation of yours within 500 metres together, with connected pipelines, your other sites and vehicles used for storage inside that distance. Vehicles carrying the chemical don’t count.</p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Chemical or class</th><th>Process site (Schedule 3)</th><th>Isolated storage (Schedule 2)</th></tr></thead>
<tbody>
<tr><td>Chlorine</td><td>10 / 25</td><td>10 / 25</td></tr>
<tr><td>Ammonia</td><td>50 / 500</td><td>60 / 600</td></tr>
<tr><td>Hydrogen</td><td>2 / 50</td><td>Not named. As a flammable gas, 50 / 300 on my reading</td></tr>
<tr><td>Flammable gases</td><td>15 / 200</td><td>50 / 300</td></tr>
<tr><td>Extremely flammable liquids (flash point 23°C or below, boils below 35°C)</td><td>1,000 / 5,000</td><td>5,000 / 50,000</td></tr>
<tr><td>Very highly flammable liquids (flash point 23°C or below, boils above 35°C)</td><td>1,500 / 10,000</td><td>7,000 / 7,000</td></tr>
<tr><td>Highly flammable liquids kept liquid under pressure</td><td>25 / 200</td><td>No separate entry found</td></tr>
<tr><td>Highly flammable liquids (flash point above 23°C, up to 60°C)</td><td>2,500 / 20,000</td><td>10,000 / 10,000</td></tr>
<tr><td>Flammable liquids (flash point above 60°C, below 90°C)</td><td>5,000 / 50,000</td><td>15,000 / 1,00,000</td></tr>
</tbody>
</table>
</div>
<p>Classify by flash point and boiling point before you add up.</p>
<ul>
<li><strong>At column 3:</strong> Rules 5, 7 to 9 and 13 to 15 come in. On isolated storage, Rule 4 starts here too. On a process site it applies at any quantity.</li>
<li><strong>At column 4:</strong> you also get Rules 10 to 12, which carry the safety report and safety audit.</li>
</ul>
<p>Don’t stop at the thresholds. On a process site, Rule 4’s duty to control major accident hazards follows the Schedule 1 chemical itself. So do safety data sheets and container labels under Rule 17, and the import notice under Rule 18. A small solvent store isn’t off the hook.</p>

<h3>Check your own quantities</h3>
<Checker />

<h3>The main duties</h3>
<ul>
<li><strong>Rule 5:</strong> report a major accident within 48 hours.</li>
<li><strong>Rule 7:</strong> file your site report at least 3 months before you start. The authority has 60 days from receipt to approve it.</li>
<li><strong>Rule 10:</strong> an independent audit by an expert with no link to the activity, repeated every year, and sent in with your comments within 30 days.</li>
<li><strong>Rule 11(2):</strong> while the activity continues, a further safety report within three years of the last one.</li>
  <li><strong>Rule 13:</strong> an on-site emergency plan, with a mock drill every six months.</li>
</ul>

<h3>Who’s your authority?</h3>
<p>It depends on the site. Under Schedule 5, Pollution Control Boards deal with isolated storages. The Chief Inspector of Factories covers installations, isolated storages and pipelines under the Factories Act. The Chief Controller of Explosives takes sites under the explosives and petroleum rules. These overlap, so confirm yours in writing.</p>

<h3>Also relevant</h3>
<ul>
<li><strong>OSH Code, 2020.</strong> In force from 21 November 2025. Under section 143(3), earlier rules continue where they don’t conflict with it.</li>
<li><strong>Public Liability Insurance Act, 1991, section 4.</strong> Insurance has to be in place before handling starts, for substances above the notified quantity.</li>
<li><strong>Chemical Accidents Rules, 1996.</strong> These set up crisis groups and emergency response.</li>
<li><strong>Draft Chemical (Management and Safety) Rules.</strong> Still not notified in November 2026.</li>
</ul>

<h2>Worked example: Maharashtra</h2>
<p>Maharashtra has its own Control of Industrial Major Accident Hazards Rules, 2003, and <a href="https://mahadish.in/media/post_image/The%20Maharashtra%20Factories%20(Safety%20Audit%20Rules)%202014%20(Consolidated).pdf">Safety Audit Rules, 2014</a>, amended on 19 June 2024.</p>
<ul>
<li><strong>Accident reporting:</strong> 4 hours, under Rule 5(1) of the 2003 Rules. The central rules say 48 hours, so work to 4.</li>
<li><strong>Safety report:</strong> renewed within five years (Rule 10(2) of the 2003 Rules).</li>
<li><strong>Audits:</strong> internal every year, external every two years. The external year doesn’t need an internal one.</li>
  <li><strong>Before a process change, total or partial:</strong> an external audit within the month before it (rule 3 of the 2014 Rules).</li>
  <li><strong>After a major accident:</strong> a re-audit within 30 days of the accident or the restart, whichever is earlier (rule 10-A).</li>
<li><strong>Major accident hazard factories:</strong> only a recognised institution may audit them (Rule 7-B of the 2014 Rules).</li>
<li><strong>After the external audit:</strong> 30 days to send the report and action taken to the Directorate.</li>
</ul>
<p>MSIHC Rule 10 asks for a yearly independent audit. The State rules ask for an external one every two years. I wouldn’t assume the lighter one wins. Confirm the filing cycle with DISH (its website now calls itself the Directorate of Occupational Safety and Health).</p>

<p>I haven’t found an official copy of the 2003 Rules online. The points here from those Rules follow the text published by <a href="https://www.legitquest.com/act/maharashtra-factories-control-of-industrial-major-accident-hazards-rules-2003/C87F">LegitQuest</a>, a private legal database. Please confirm them with DISH or the Gazette before you act.</p>
<p>One figure needs care. I’ve taken the higher threshold for very highly flammable liquids as 10,000 tonnes, the figure in the central MSIHC Rules. The Maharashtra text prints 1,000 tonnes. That’s below its own lower threshold of 1,500, so it looks like a printing error, but I can’t confirm it. If you hold more than 1,000 tonnes, check with DISH before deciding a safety report or audit under these Rules isn’t needed.</p>

<h3>What to check in your State</h3>
<ul>
<li>Your State’s major accident hazard rules and the reporting time in them.</li>
<li>Whether the State recognises safety auditors, and for which factories.</li>
<li>Which office holds your Schedule 5 role.</li>
</ul>

<h2>Who can sign which audit?</h2>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Work</th><th>Who does it</th></tr></thead>
<tbody>
<tr><td>MSIHC Rule 10 audit</td><td>An expert not associated with the activity, plus any State recognition that applies</td></tr>
<tr><td>Maharashtra external audit, major accident hazard factory</td><td>A recognised institution only</td></tr>
<tr><td>Gap check and storage walkdown</td><td>InSafety Services, before or between statutory audits</td></tr>
</tbody>
</table>
</div>

<h2>The storage walkdown</h2>
<p>I check law and standards against what’s on the floor, with photographs.</p>
<ul>
<li><strong>Quantity:</strong> maximum possible stock, not today’s stock, against Schedules 2 and 3.</li>
<li><strong>Segregation:</strong> each chemical’s SDS incompatibilities against its neighbours. The IMDG Code is useful thinking here, but it governs sea transport, not your warehouse.</li>
<li><strong>Containment:</strong> bunds that hold, drains you can isolate, no crack or open valve. Petroleum has a hard rule. For Class C tanks above 5,000 litres that need no licence, rule 138(3) of the Petroleum Rules, 2002 asks for an enclosure wall or pit that holds the largest tank.</li>
<li><strong>Labels and SDS:</strong> readable, at the point of storage.</li>
<li><strong>Emergency readiness:</strong> antidotes, the on-site plan, drill records and closed actions.</li>
</ul>

<h3>Storage licences sit alongside MSIHC</h3>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Rules</th><th>When to look</th></tr></thead>
<tbody>
<tr><td>Petroleum Act, 1934 and Petroleum Rules, 2002</td><td>Solvents and fuels, by flash point class</td></tr>
<tr><td>Gas Cylinders Rules, 2016</td><td>Gas in cylinders</td></tr>
<tr><td>SMPV(U) Rules, 2016</td><td>Gas in larger pressure vessels</td></tr>
<tr><td>Explosives Rules, 2008</td><td>Explosives</td></tr>
<tr><td>Ammonium Nitrate Rules, 2012</td><td>Ammonium nitrate</td></tr>
</tbody>
</table>
</div>
<p>Some limits worth knowing:</p>
<ul>
<li><strong>Class A petroleum:</strong> no licence up to 30 litres, if it isn’t for sale (Petroleum Act, section 8), in securely stoppered containers, glass up to 1 litre or metal up to 25 litres.</li>
<li><strong>Class B petroleum:</strong> no licence up to 2,500 litres in total, with no receptacle above 1,000 litres (section 7).</li>
<li><strong>Class C petroleum:</strong> no licence up to 45,000 litres at one place, stored as the rules require (section 7). Above 5,000 litres without a licence, report to the Chief Controller of Explosives before you store it (rule 140 of the Petroleum Rules).</li>
<li><strong>Flammable, non-toxic cylinders for own use:</strong> 25 cylinders or 200 kg, whichever is less (Gas Cylinders Rules, rule 44).</li>
<li><strong>Pressure vessels:</strong> storing compressed gas needs a licence under rule 45 of the SMPV(U) Rules.</li>
</ul>

<h2>Six questions to test your site</h2>
<ol>
<li>Have you totalled maximum stock against both schedules and both columns?</li>
<li>Can you name your Schedule 5 authority?</li>
<li>Which drain takes a spill from your worst pair of neighbours?</li>
<li>Is the SDS at the storage point, or only in the EHS office?</li>
<li>Were your last two drills run on site, with gaps closed?</li>
<li>What happened to the findings from your last audit?</li>
</ol>

<h2>Law, good practice and what to confirm</h2>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Law asks</th><th>I recommend</th><th>Confirm with DISH or your authority</th></tr></thead>
<tbody>
<tr><td>Yearly audit at column 4 (Rule 10)</td><td>A gap check two to three months before it</td><td>Filing cycle where State rules differ</td></tr>
<tr><td>SDS and labels (Rule 17)</td><td>A segregation matrix on the store wall</td><td>Which office you report to</td></tr>
<tr><td>Six-monthly drills (Rule 13)</td><td>One drill a year outside day shift</td><td>Format for the drill report</td></tr>
</tbody>
</table>
</div>

<h2>Keep these ready for a walkdown</h2>
<p>Chemical inventory with maximum quantities, threshold calculation, current SDSs, a layout showing segregation and drains, licences, last two drill reports, previous audits and the action tracker.</p>

<h2>Questions buyers ask</h2>
{faqs.map(([q, a]) => (
  <div key={q}>
    <h3>{q}</h3>
    <p>{a}</p>
  </div>
))}

<h2>Find the gaps before your statutory auditor does</h2>
<p>Tell me your State, the chemicals you hold and the most you could have on site. <a href="#contact">Ask for a chemical storage walkdown</a>.</p>
<p>See our <a href="/safety-audits-management-systems">safety audits</a> and <a href="/major-hazard-risk-studies">major hazard risk studies</a>, and read the <a href="/resources/is-14489-safety-audit">IS 14489 safety audit guide</a>, <a href="/resources/safety-risk-assessment">safety risk assessment</a> and <a href="/resources/hazop-lopa-sil">HAZOP, LOPA and SIL</a>.</p>
<p><em>General guidance, current to December 2026. It isn’t legal advice. Check the current Gazette text and your State’s rules before you act.</em></p>
      </article>

      <div id="contact" className={styles.contactAnchor}>
        <ContactFooter />
      </div>
    </>
  );
}
