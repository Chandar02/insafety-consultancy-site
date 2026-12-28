import BackToResources from "../../../components/BackToResources";
import ContactFooter from "@/components/ContactFooter";
import styles from "./page.module.css";

const pageUrl = "https://www.insafetyservices.com/resources/fire-noc-national-building-code";
const pageTitle = "Fire NOC in India: National Building Code and SP 7 Checks";
const headline = "Fire NOC and Fire Safety Certificate in India: What to Check Before You Apply or Renew";
const pageDescription = "Fire NOC in Maharashtra: who issues it, documents, fees and time, where SP 7:2026 fits, and six checks before you apply.";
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

const faqs = [
  {
    q: "What documents are needed for a fire NOC in Maharashtra?",
    a: "Start with an application, authorisation letter and drawings with an area certificate. Industry also needs material lists and a process flow chart.",
  },
  {
    q: "How much does a fire NOC cost in Maharashtra?",
    a: "In Maharashtra there’s no flat fee. It’s a percentage of the ASR rate multiplied by built-up area, set by the building’s use and height.",
  },
  {
    q: "How long does a fire NOC take?",
    a: "In Maharashtra it depends on the route. The Directorate quotes 7 working days for provisional approval, and MIDC’s undated page says 30.",
  },
  {
    q: "Is a fire NOC the same as Form B?",
    a: "Not in Maharashtra. The approval clears the building. Form B reports on upkeep.",
  },
  {
    q: "Can any safety consultant issue a fire NOC or Form B?",
    a: "Not in Maharashtra. The fire authority gives the approval, and a Licensed Agency signs Form B. Check the rule in your State.",
  },
  {
    q: "Is SP 7:2026 compulsory?",
    a: "Not by itself. Check whether your State, approval or contract adopts it.",
  },
  {
    q: "Does my factory or warehouse need approval?",
    a: "In Maharashtra it depends on how the building is classified in Schedule I. Other States have their own lists.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: pageTitle,
      description: pageDescription,
      datePublished: "2026-12-28",
      dateModified: "2026-12-28",
      author: { "@type": "Person", name: "Chandarsingh Mehta", url: "https://www.insafetyservices.com" },
      publisher: { "@type": "Organization", name: "InSafety Services", url: "https://www.insafetyservices.com" },
      mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
      url: pageUrl,
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

export default function FireNocArticle() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className={styles.article}>
<BackToResources />
<h1>{headline}</h1>
<p><em>By Chandarsingh Mehta, InSafety Services. Law checked on 28 December 2026.</em></p>
<p>A warehouse is ready to open and waiting for its fire NOC. The racks are in and the pumps run. Then the approval stalls, because the drawing that was cleared doesn’t match the building that got built. A mezzanine went in later and nobody told the fire department.</p>
<p>Buying more equipment won’t fix that. So before you spend, check what you were approved for.</p>

<h2>Fire NOC, fire safety certificate or Form B?</h2>
<p>People say “fire NOC”. Fire services are a State subject, so the legal name, the papers and who signs them can all differ. Find out what your State calls each one before you apply.</p>

<h2>Which law applies to you?</h2>
<p>Start with your State’s fire Act, its rules and your local building bylaws.</p>
<p>The National Building Code 2016 was withdrawn on 30 April 2026. Its successor is SP 7:2026, the National Building Construction Standards, and fire is in Part F. Part F is voluntary. It binds you when a State, an authority, your approval or your contract adopts it. Don’t throw away the old code yet, because your approval may still name it.</p>

<h2>Worked example: Maharashtra only</h2>
<p><strong>Everything under this heading is Maharashtra law, shown as one example.</strong> Other States have their own Acts, forms, fees and time limits.</p>
<p><em><a href="https://mahafireservice.gov.in/directorate/fire-act/2006/Maharashtra%20Fire%20Prevention%20and%20Life%20Safety%20Measures%20Act,%202006..pdf">The Maharashtra Fire Prevention and Life Safety Measures Act, 2006</a> and Rules, 2009.</em></p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>What the law asks</th><th>Where</th></tr></thead>
<tbody>
<tr><td>Fire Safety Approval for buildings classified in Schedule I</td><td>s.3(1)</td></tr>
<tr><td>No completion certificate until the fire requirements are met</td><td>s.3(2)</td></tr>
<tr><td>Licensed Agency certificate of compliance, then maintenance certificates every January and July</td><td>s.3(3)</td></tr>
<tr><td>Fire officer or supervisor for certain large or tall buildings</td><td>s.45</td></tr>
<tr><td>Licensed fire and life safety audit of those buildings every two years, certified in Form V</td><td>s.45A, Rule 31</td></tr>
</tbody>
</table>
</div>

<h3>Maharashtra’s names for each paper</h3>
<p>Here the law calls a fire NOC <strong>Fire Safety Approval</strong>.</p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Paper</th><th>Who gives it</th><th>When</th></tr></thead>
<tbody>
<tr><td>Provisional approval</td><td>Fire authority</td><td>At building plan stage. It’s a recommendation, not your final clearance</td></tr>
<tr><td>Final approval</td><td>Fire authority</td><td>Before the building completion certificate</td></tr>
<tr><td>Renewal</td><td>Fire authority</td><td>Where another law or rule requires it</td></tr>
<tr><td>Form B</td><td>Licensed Agency</td><td>January and July, to certify upkeep of fire systems</td></tr>
</tbody>
</table>
</div>

<h3>Who issues a fire NOC in Maharashtra?</h3>
<p>The Chief Fire Officer of your local or planning authority. Where there isn’t one, or you’re outside those limits, the Director of Maharashtra Fire and Emergency Services. For the Directorate route, use the <a href="https://mahafireservice.com/Login">online e-approval login</a>. MIDC plots use <a href="https://eodb.midcindia.org/FireNoc.aspx">MIDC’s single window</a>.</p>

<h3>Documents for a fire NOC in Maharashtra</h3>
<p>This comes from the <a href="https://mahafireservice.gov.in/e-fire.php">Directorate’s checklist</a>. It still names NBC 2005, so confirm the current reference before filing.</p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>For provisional approval</th><th>For final approval</th></tr></thead>
<tbody>
<tr><td>Application and authorisation letter</td><td>Application and authorisation letter</td></tr>
<tr><td>Drawings with a floor-wise area certificate</td><td>Approved drawings and provisional approval</td></tr>
<tr><td>Notes on your activity and fire protection plans</td><td>Revised drawings if you changed anything</td></tr>
<tr><td>Material lists and process flow chart for industry</td><td>Licensed Agency or fire authority certificate, as applicable</td></tr>
</tbody>
</table>
</div>
<p>On an MIDC plot, also expect to show MPCB consent, raw material and finished goods quantities, and explosives or petroleum approvals where they apply.</p>

<h3>How long does it take in Maharashtra?</h3>
<p>The Directorate says a provisional NOC is issued within 7 working days of its receiving your online payment reference. It gives no time for the final one. MIDC’s page says 30 days for provisional and 15 days for final approval. It’s undated, so confirm with the MIDC Divisional Fire Officer.</p>

<h3>Fire NOC fees in Maharashtra</h3>
<p>Schedule II of the Act works it out from the Annual Statement of Rates (ASR) construction rate, multiplied by your gross built-up area.</p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Building</th><th>Up to 45 m</th><th>Above 45 m</th></tr></thead>
<tbody>
<tr><td>Residential</td><td>0.25%</td><td>0.50%</td></tr>
<tr><td>Institutional</td><td>0.50%</td><td>0.75%</td></tr>
<tr><td>Commercial</td><td>0.75%</td><td>1.00%</td></tr>
<tr><td>Industrial</td><td>0.75%</td><td>1.00%</td></tr>
</tbody>
</table>
</div>
<p><strong>Fee = ASR construction rate × gross built-up area × Schedule II percentage.</strong></p>
<p><em>Illustration only:</em> at an assumed ASR of Rs 20,000 per m², a 10,000 m² commercial building up to 45 m pays Rs 15,00,000. The annual fee of 1% is Rs 15,000.</p>
<p>Your authority can charge more than the Schedule rate, but not less. It can raise or lower the annual fee. A-2 and A-4 residential buildings below 15 m are exempt, and so are government and Authority buildings. Buildings completed before the Act took effect aren’t charged this fee. The portal may call it a Fire Protection Fund fee, so check your demand note against Schedule II.</p>

<h3>Validity and renewal in Maharashtra</h3>
<p>I haven’t found a fixed validity period in the Act. Read the conditions on your own approval. Form B is still due every January and July.</p>

<h3>Penalties and appeals in Maharashtra</h3>
<p>For breaking s.3(1) and some other sections, s.36(1) provides six months to three years of rigorous imprisonment and a fine of Rs 20,000 to Rs 50,000. A court can go lower only for special reasons it records. If the offence carries on after a first conviction, there’s a further fine of up to Rs 3,000 a day. The Director or Chief Fire Officer can also get a dangerous building vacated and sealed under s.8.</p>
<p>You can appeal a Fire Safety Approval decision under ss.32 and 33, within 30 days.</p>

<h3>Maharashtra’s 2026 amendment</h3>
<p><strong>As of 28 December 2026:</strong> the Assembly passed Bill 99 on 14 December, and both Houses are reported to have passed it by 18 December. I haven’t found the Governor’s assent in the Gazette. Until the amendment is in force, the existing law applies. The changes below come from the Bill as introduced and may differ in the final text.</p>
<ul>
<li>Warehouses over 20,000 m² built-up area, malls and multiplexes would need a fire officer or supervisor. The two-yearly audit under s.45A and the automated monitoring duties would follow, because they apply to buildings covered by s.45.</li>
<li>Schools, colleges, hospitals and other institutional buildings would share one rule: up to 45 m if they meet the fire requirements, higher with State permission.</li>
<li>Sub-sections 3(1A) to (1C) and (2A) would be deleted, including the 24 m figure for storage. Check Schedule I and the new rules before you plan extra height.</li>
<li>References to the National Building Code would give way to the State’s own rules.</li>
</ul>

<p><em>The Maharashtra example ends here.</em></p>

<h2>Where SP 7:2026 helps</h2>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Point</th><th>What Part F says</th><th>Clause</th></tr></thead>
<tbody>
<tr><td>High rise</td><td>24 m or more. This is SP 7’s definition, not your State’s approval trigger</td><td>2.39</td></tr>
<tr><td>Change of use</td><td>Get a certificate of occupancy before you change it</td><td>3.1.14</td></tr>
<tr><td>Existing buildings</td><td>Generally left as they are, unless altered or unsafe</td><td>3.3</td></tr>
<tr><td>Changes inside</td><td>Some changes over 1,000 m² need local fire authority approval</td><td>3.3</td></tr>
<tr><td>Audit</td><td>High rise buildings, once in two years, preferably by a third party</td><td>D-7</td></tr>
</tbody>
</table>
</div>

<h2>What to check in your State</h2>
<p>Outside Maharashtra, don’t borrow any figure from the Maharashtra example. Find your own Act, rules and latest circulars. Then note the height and area limits, the forms, the due dates and the authority that signs.</p>

<h2>Six questions before you apply or renew</h2>
<ol>
<li>Does the building today match the approved drawing?</li>
<li>Has the use changed? An office that’s become a store counts.</li>
<li>Can people reach every exit, with nothing stacked or locked in the way?</li>
<li>Do the pumps start on their own, and is the tank full?</li>
<li>Are your test and maintenance records dated and signed?</li>
<li>Have you closed every point in your last inspection notice?</li>
</ol>
<p>Any “no” or “not sure” goes on your fix list. These are good practice checks, not the whole legal test.</p>

<h2>Questions people ask</h2>
{faqs.map(({ q, a }) => (
  <div key={q}>
    <h3>{q}</h3>
    <p>{a}</p>
  </div>
))}

<h2>Not sure you’re ready?</h2>
<p>I’m not a Licensed Agency or a government-recognised auditor, so I can’t issue a NOC, Form A or Form B. What I can do is find the gaps first. We meet, I check your site against the law and standards with photos, then you get recommendations with approximate costs.</p>
<p><a href="#contact">Talk to me →</a></p>
<p>You may also want <a href="/resources/fire-safety-training">Fire Safety Training</a>, <a href="/resources/electrical-safety-audit-arc-flash">Electrical Safety Audit and Arc Flash</a> or <a href="/safety-audits-management-systems">Safety Audits &amp; Management Systems</a>.</p>
<p><em>This is general guidance, current to December 2026. It isn’t legal advice. Check the notified text and your own approval conditions.</em></p>
      <BackToResources />
</article>

      <div id="contact" className={styles.contactAnchor}>
        <ContactFooter />
      </div>
    </>
  );
}
