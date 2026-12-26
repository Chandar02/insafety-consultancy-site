// app/resources/is-14489-safety-audit/page.js
import ContactFooter from "@/components/ContactFooter";
import styles from "./page.module.css";

const pageUrl = "https://www.insafetyservices.com/resources/is-14489-safety-audit";
const pageTitle = "IS 14489 Safety Audit: What a Useful Report Contains";
const pageDescription = "What an IS 14489:2018 safety audit report should contain, how Indian audit law fits in, and six questions to settle before you book your auditor.";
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
  ["Is a safety audit mandatory in India?", "It depends on your State and your hazards. Rule 10 of the major accident rules requires one above set threshold quantities. Check your State’s audit rules too."],
  ["Is your audit a statutory audit?", "No. I’m not a recognised auditor. Where the law needs one, use one. My audit shows where you stand before or between those."],
  ["How often should a safety audit be done?", "The law comes first. Where rule 10 applies, it’s every year. IS 14489 clause 5.1.2 mentions an annual internal audit and, typically, an external one every two years."],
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
<h1>IS 14489 Safety Audit in India: What a Useful Report Contains</h1>
<p><em>By Chandarsingh Mehta, InSafety Services. Law checked on 26 December 2026.</em></p>
<p>A reactor running an exothermic reaction has no pressure gauge. The audit says fit one. Six months later there&rsquo;s still no gauge, because the plant has been safe for decades.</p>
<p>But decades without an accident only shows it hasn&rsquo;t gone wrong yet. It doesn&rsquo;t show the operator would see it coming. A useful report makes that answer hard to give.</p>
<h2>Which law applies to your safety audit?</h2>
<p>It depends on your State and on what you make or store. The OSH Code, 2020 has applied since 21 November 2025. Under section 143(3), earlier rules continue where they don&rsquo;t conflict with it.</p>
<p>The major accident rules apply across India above set threshold quantities. Rule 10 of the Manufacture, Storage and Import of Hazardous Chemical Rules, 1989 asks for an independent safety audit by an outside expert, updated every year. The report goes to the concerned authority, with your comments, within 30 days.</p>
<h3>Worked example: Gujarat</h3>
<p>Gujarat notified safety audit rules on 1 March 2025 as an amendment to its 1963 Factories Rules. Its OSH Rules later superseded the 1963 Rules. Before you book, confirm with DISH which audit duty applies to your factory, and whether your auditor needs recognition.</p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Instrument</th><th>Where it stands</th></tr></thead>
<tbody>
<tr><td><a href="https://dish.gujarat.gov.in/Portal/Document/2_2169_1_The_Gujarat_Factories__Occupational_Health_and_Safety_Audit_Rule___2025.pdf">Gujarat Factories (Occupational Health and Safety Audit) Rules, 2025</a></td><td>Provides for internal audits by factory staff and external audits by recognised auditors. Confirm it still applies</td></tr>
<tr><td>Gujarat OSH Rules, 2025</td><td>Safety committee discusses audit reports (rule 18(4)(e))</td></tr>
<tr><td>Draft amendment, 13 December 2025</td><td>Proposes an audit by an accredited agency. A draft, not law</td></tr>
</tbody>
</table>
</div>
<p>In Maharashtra, check the Maharashtra Factories (Safety Audit) Rules, 2014, which have their own recognition requirement.</p>
<h2>What to check in your State</h2>
<ul>
<li>Which audit rule is in force, and which factories it covers</li>
<li>Who may audit, and whether they need recognition</li>
<li>How often, and after which changes</li>
<li>The report format, who files it and by when</li>
</ul>
<h2>Six questions before you book</h2>
<ol>
<li>Do you need this audit for a legal duty, or to find out where you stand?</li>
<li>What hazardous chemicals do you store, and how much of each?</li>
<li>Do you cross the threshold quantities for rule 10?</li>
<li>What happened to the last report&rsquo;s findings?</li>
<li>Who can approve money or a shutdown to close a finding?</li>
<li>Which shifts and contractors will the auditor see?</li>
</ol>
<p>If question 4 has no answer, start there. A second report on top of an unread one won&rsquo;t help.</p>
<h2>How I audit</h2>
<p>I do the audit myself.</p>
<ol>
<li><strong>Opening meeting.</strong> We agree the scope, the areas and the people I need to meet.</li>
<li><strong>Site check.</strong> I check the law and standards against what&rsquo;s on the floor, with photos.</li>
<li><strong>Closing meeting.</strong> You hear my recommendations and their approximate costs.</li>
<li><strong>Follow-up.</strong> If you want it.</li>
</ol>
<p>I audit against IS 14489:2018, the Indian code of practice. It prefers a team of two or more auditors (clause 4.3.1.1), and I&rsquo;m one person, so I don&rsquo;t claim full conformity.</p>
<h2>What the report should contain</h2>
<p>Clause 5.4.2 of IS 14489:2018 asks for a report dated and signed by the lead auditor, with:</p>
<ul>
<li>an executive summary, the scope and the method</li>
<li>audit dates, the team and your representatives</li>
<li>the reference documents</li>
<li>non-conformities and good practices</li>
<li>the extent of compliance, and whether your system can meet its objectives</li>
<li>recommendations</li>
</ul>
<p>I add photos and approximate costs. That&rsquo;s my practice, not a clause.</p>
<p>Then it&rsquo;s your turn. Clause 7 puts the action plan on the organisation audited, including a written reason for any recommendation you don&rsquo;t act on. So write &ldquo;safe for decades&rdquo; down, with a name against it. See who&rsquo;s willing to sign.</p>
<h2>Law, good practice and open points</h2>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Required</th><th>What I recommend</th><th>Confirm with DISH or factory inspectorate</th></tr></thead>
<tbody>
<tr><td>Rule 10 audit where major accident thresholds are crossed</td><td>An owner and a date for every finding</td><td>Whether Gujarat&rsquo;s 2025 Audit Rules still apply after the OSH Rules</td></tr>
<tr><td>Any audit your State&rsquo;s rules in force require</td><td>Serious hazards raised the same day, in writing</td><td>Whether the December 2025 draft amendment has been notified</td></tr>
</tbody>
</table>
</div>
<h2>What I need from you</h2>
<p>Your licences, earlier audit reports, process and storage details, access to all areas and shifts, and people who&rsquo;ll talk freely.</p>
<h2>Safety audits: common questions</h2>
{faqs.map(([q, a]) => (
  <div key={q}>
    <h3>{q}</h3>
    <p>{a}</p>
  </div>
))}
<h2>Talk to me before you book</h2>
<p>Tell me your State, what you make or store, and what happened to your last report. <a href="#contact">Get in touch</a>.</p>
<p>See our <a href="/safety-audits-management-systems#safety-audit">safety audit service</a>, the guide to <a href="/resources/safety-risk-assessment">safety risk assessment</a> and <a href="/electrical-safety-audit">electrical safety audits</a>.</p>
<p><em>This article is general guidance, current to December 2026. It isn&rsquo;t legal advice. Check the notified text before you act.</em></p>
      </article>

      <div id="contact" className={styles.contactAnchor}>
        <ContactFooter />
      </div>
    </>
  );
}
