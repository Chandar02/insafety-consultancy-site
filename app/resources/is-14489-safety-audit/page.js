// app/resources/is-14489-safety-audit/page.js
import BackToResources from "../../../components/BackToResources";
import ContactFooter from "@/components/ContactFooter";
import styles from "./page.module.css";

const pageUrl = "https://www.insafetyservices.com/resources/is-14489-safety-audit";
const pageTitle = "IS 14489 Safety Audit: What a Useful Report Contains";
const pageDescription = "Who needs a safety audit in Maharashtra, what a useful IS 14489 report contains, six checks for your last report and a free Excel action tracker.";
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
  ["Is a safety audit mandatory in Maharashtra?", "For a factory, yes, if it handles hazardous chemicals, runs a listed hazardous process or employs more than 50 workers. That’s rule 1(2) of the Maharashtra Factories (Safety Audit) Rules, 2014, as amended."],
  ["How often must a Maharashtra factory be audited?", "Under rule 3 of the Maharashtra Factories (Safety Audit) Rules, 2014, internally every year and externally every two years. No internal audit is needed in an external audit year."],
  ["Is your audit a statutory audit?", "No. I’m not a recognised auditor. Where the law needs one, use one. My audit helps you prepare for it, or test what the last one missed."],
  ["Which version of IS 14489 should we use?", "IS 14489:2018, the first revision. It replaced the 1998 text."],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": pageTitle,
      "description": pageDescription,
      "datePublished": "2026-12-26",
      "dateModified": "2026-12-26",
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

export default function SafetyAuditArticle() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className={styles.article}>
<BackToResources />
<h1>IS 14489 Safety Audit in India: What a Useful Report Contains</h1>
<p><em>By Chandarsingh Mehta, InSafety Services. Law checked on 26 December 2026.</em></p>
<p>A reactor running an exothermic reaction has no pressure gauge. The audit says fit one. Six months later there&rsquo;s still no gauge, because the plant has been safe for decades.</p>
<p>But decades without an accident only shows it hasn&rsquo;t gone wrong yet. It doesn&rsquo;t show the operator would see it coming. A useful report makes that answer hard to give.</p>
<h2>Does the law require this audit from you?</h2>
<h3>Worked example: Maharashtra</h3>
<p>The <a href="https://mahadish.in/media/post_image/The%20Maharashtra%20Factories%20(Safety%20Audit%20Rules)%202014%20(Consolidated).pdf">Maharashtra Factories (Safety Audit) Rules, 2014</a>, as amended, cover your factory if any one of these is true:</p>
<ul>
<li>It uses, stores, handles or processes toxic, highly inflammable, explosive or hazardous chemicals, or can generate them</li>
<li>It runs a hazardous process listed in the First Schedule to the Factories Act, 1948</li>
<li>It employs more than 50 workers</li>
</ul>
<p>Other States have their own rules. Gujarat notified audit rules on 1 March 2025, then replaced its parent Factories Rules with its OSH Rules, 2025, so confirm the position with DISH.</p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>What you must do</th><th>Maharashtra Safety Audit Rules, 2014</th></tr></thead>
<tbody>
<tr><td>Internal audit once a year by a plant team drawn from different departments, following IS 14489. Not needed in an external audit year</td><td>Rules 3(1) and 4</td></tr>
<tr><td>Send the internal audit&rsquo;s executive summary and action taken report to the Directorate within 30 days of completing the audit</td><td>Rule 3(2)</td></tr>
<tr><td>External audit once in two years</td><td>Rule 3(1)</td></tr>
<tr><td>External audit within one month before you change the manufacturing process, wholly or partly</td><td>Rule 3(1)</td></tr>
<tr><td>Tell the Directorate electronically, seven days before an audit starts</td><td>Rule 7</td></tr>
<tr><td>Auditor gives you the report within one month, and tells you and the inspector at once, in writing, of a hazard likely to cause an accident. You then act immediately</td><td>Rule 8</td></tr>
<tr><td>Send the report and your action taken report to the Directorate within 30 days of getting it</td><td>Rule 9(1)</td></tr>
<tr><td>After an external audit, the auditor visits to verify your action, between three and four months after giving you the report</td><td>Rule 9(2)</td></tr>
<tr><td>Audit again after a major accident, within 30 days of it or of restart, whichever is earlier</td><td>Rule 10-A</td></tr>
</tbody>
</table>
</div>
<p>Maharashtra&rsquo;s new OSH rules were still drafts when I checked. Under section 143(3) of the OSH Code, 2020, earlier rules continue where they don&rsquo;t conflict with the Code.</p>
<p>Above set quantities of hazardous chemicals there&rsquo;s a second duty. Rule 10 of the Manufacture, Storage and Import of Hazardous Chemical (MSIHC) Rules, 1989 asks for an independent safety audit by an outside expert, updated every year.</p>
<h2>Check the quote before you sign</h2>
<p>Rule 7-B of the Maharashtra Factories (Safety Audit) Rules, 2014 lets only a recognised institution audit these:</p>
<ul>
<li>Major accident hazard factories</li>
<li>Hazardous process factories with more than 250 workers</li>
<li>Factories with more than 1,000 workers that have no hazardous chemicals or hazardous process</li>
</ul>
<p>Rule 7-A of the same Rules sets minimum man-days. If a quote shows fewer, ask why.</p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Factory and workers</th><th>Minimum man-days</th></tr></thead>
<tbody>
<tr><td>Major accident hazard or hazardous process: up to 50</td><td>1</td></tr>
<tr><td>Major accident hazard or hazardous process: 51 to 150</td><td>2</td></tr>
<tr><td>Major accident hazard or hazardous process: 151 to 500</td><td>3</td></tr>
<tr><td>Major accident hazard or hazardous process: above 500</td><td>4</td></tr>
<tr><td>Other factory: 51 to 250</td><td>2</td></tr>
<tr><td>Other factory: 251 to 1,000</td><td>3</td></tr>
<tr><td>Other factory: above 1,000</td><td>4</td></tr>
</tbody>
</table>
</div>
<p>Rule 7-A gives no figure for other factories with 50 or fewer workers.</p>
<p>Form C of the Maharashtra Factories (Safety Audit) Rules, 2014 also sets conditions on a recognised auditor. Ask before you appoint:</p>
<ul>
<li>Have you audited this factory in the last three years?</li>
<li>Do you supply us any equipment, material or service towards Factories Act compliance?</li>
<li>Will the recognised auditor, or the institution&rsquo;s authorised person, be on site in person?</li>
</ul>
<p>A &ldquo;yes&rdquo; to either of the first two, or a &ldquo;no&rdquo; to the third, rules them out.</p>
<h2>A weak finding and a useful one</h2>
<p>Take that reactor.</p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>In the report</th><th>Weak</th><th>Useful</th></tr></thead>
<tbody>
<tr><td>Finding</td><td>Pressure gauge not provided</td><td>Reactor running an exothermic reaction has no pressure indication, so the operator can&rsquo;t see pressure rising</td></tr>
<tr><td>Basis</td><td>As per standard</td><td>The exact rule or clause. In Maharashtra, also check the HAZOP of the reaction system under rule 73-ZC of the Maharashtra Factories Rules, 1963</td></tr>
<tr><td>Action</td><td>Provide gauge</td><td>Fit pressure indication suited to the process, set the safe limit and write what the operator does when it&rsquo;s crossed</td></tr>
<tr><td>Until then</td><td>Blank</td><td>The interim control agreed that day, or stop the batch</td></tr>
<tr><td>Owner and date</td><td>Maintenance, ASAP</td><td>A named person and a date</td></tr>
<tr><td>Cost</td><td>Blank</td><td>An approximate figure in &#8377;</td></tr>
</tbody>
</table>
</div>
<p><em>This is an illustration, not a design. Your process safety review decides the instruments and pressure relief.</em></p>
<p>Clause 5.3.6 of IS 14489:2018 says each non-conformity should be identified against the specific requirement of the statute or standard. &ldquo;As per standard&rdquo; doesn&rsquo;t do that.</p>
<h2>Test your last report</h2>
<ol>
<li>Could someone who wasn&rsquo;t there find the exact equipment from each finding?</li>
<li>Does each finding name its rule or clause?</li>
<li>Are the serious hazards separated from the housekeeping?</li>
<li>Does each serious finding say what to do today?</li>
<li>Does each one have a named owner, a date and a rough cost?</li>
<li>Has anyone gone back to the floor to check what was marked closed?</li>
</ol>
<p>Each &ldquo;no&rdquo; is something to put right before the next audit.</p>
<h2>What the report should contain</h2>
<p>Clause 5.4.2 of IS 14489:2018 asks for a report dated and signed by the lead auditor, covering an executive summary, scope, team, dates and method, reference documents, non-conformities and good practices, the extent of compliance, whether your system can meet its objectives, and recommendations.</p>
<p>A Maharashtra report also follows Schedule II of the Safety Audit Rules, 2014. Check that yours shows:</p>
<ul>
<li>Opening and closing meeting dates, and total man-days</li>
<li>Raw materials and finished products, with maximum storage</li>
<li>The process flow chart</li>
<li>Dangerous operations under rule 114 of the Maharashtra Factories Rules, 1963</li>
<li>The auditor&rsquo;s certificate number and validity</li>
</ul>
<h2>After the report: your action plan</h2>
<p>Clause 7 of IS 14489:2018 says the audited organisation should prepare an action plan, with the departments responsible and time limits. Where you won&rsquo;t act on a recommendation, document why.</p>
<p>That isn&rsquo;t a way out of the law. The note to clause 5.3.7 says recommendations on statutory and legal compliance are to be fully implemented.</p>
<h2>Free audit action tracker (Excel)</h2>
<p>One line per finding, with owner, date, cost and a floor check before it closes. A summary sheet counts what&rsquo;s open and overdue. It&rsquo;s our working format, not a statutory form.</p>
<p><a href="/downloads/insafety-audit-action-tracker.xlsx" download>Download the action tracker</a> (best used on a laptop).</p>
<h2>How I audit</h2>
<p>I do the audit myself.</p>
<ol>
<li><strong>Opening meeting.</strong> We agree the scope, the areas and the people I need to meet.</li>
<li><strong>Site check.</strong> I check the law and standards against what&rsquo;s on the floor, with photos.</li>
<li><strong>Closing meeting.</strong> You hear my recommendations and their approximate costs.</li>
<li><strong>Follow-up.</strong> If you want it.</li>
</ol>
<p>I audit against IS 14489:2018, the Indian code of practice, and add photos and approximate costs. I&rsquo;m not a recognised auditor, so my report doesn&rsquo;t count as your external audit under the Maharashtra rules.</p>
<h2>What I need from you</h2>
<p>Your licences, earlier audit reports, process and storage details, access to all areas and shifts, and people who&rsquo;ll talk freely.</p>
<h2>Questions buyers ask</h2>
{faqs.map(([q, a]) => (
  <div key={q}>
    <h3>{q}</h3>
    <p>{a}</p>
  </div>
))}
<h2>Talk to me before you book</h2>
<p>Tell me your State, what you make or store, and what happened to your last report. <a href="#contact">Get in touch</a>.</p>
<p>See our <a href="/safety-audits-management-systems#safety-audit">safety audit service</a>, the guide to <a href="/resources/safety-risk-assessment">safety risk assessment</a> and <a href="/electrical-safety-audit">electrical safety audits</a>.</p>
<p><em>This article is general guidance, current to December 2026. It isn&rsquo;t legal advice. Check the notified text for your site before you act.</em></p>
      <BackToResources />
</article>

      <div id="contact" className={styles.contactAnchor}>
        <ContactFooter />
      </div>
    </>
  );
}
