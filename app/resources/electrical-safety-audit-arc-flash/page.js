// app/resources/electrical-safety-audit-arc-flash/page.js
import BackToResources from "../../../components/BackToResources";
import ContactFooter from "@/components/ContactFooter";
import styles from "./page.module.css";

const pageUrl = "https://www.insafetyservices.com/resources/electrical-safety-audit-arc-flash";
const pageTitle = "Electrical Safety Audit and Arc Flash: What to Ask";
const pageDescription = "What CEA Safety Regulations, 2023 ask of your plant, what an arc flash study needs, and six questions to test your last electrical safety report.";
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
  ["Is an arc flash study mandatory in India?", "I found no requirement by that name in the CEA Safety Regulations, 2023. Regulation 21(2)(b) does require protection against arc flash."],
  ["Is your audit a statutory inspection?", "No. Where the law needs the Electrical Inspector or your own certification, my audit doesn’t replace it."],
  ["Do we need an Electrical Safety Officer?", "A factory with more than 250 kW connected load does, under Regulation 5(3)."],
  ["Who signs the arc flash study?", "Our partner electrical engineer."],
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

export default function ElectricalAuditArticle() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className={styles.article}>
<BackToResources />
<h1>Electrical Safety Audit and Arc Flash Study in India: What to Ask For</h1>
<p><em>By Chandarsingh Mehta, InSafety Services. Law checked on 26 December 2026.</em></p>
<p>The label on the main LT panel says 4.8 cal/cm&sup2;, dated 2019. The transformer upstream has since been replaced with a bigger one. A technician is about to rack a breaker in 8 cal/cm&sup2; PPE. Is that enough? Nobody can say, and nobody can find the study.</p>
<p><em>This is an illustration.</em> A bigger transformer doesn&rsquo;t always mean more arc energy, because it also depends on how fast the protection trips. That&rsquo;s why someone has to calculate it again.</p>
<h2>What does the law ask?</h2>
<p>The main text is the <a href="https://www.dgms.gov.in/writereaddata/UploadFile/CentralElectricity2023.pdf">CEA (Measures relating to Safety and Electric Supply) Regulations, 2023</a>.</p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>What you must do</th><th>Regulation</th></tr></thead>
<tbody>
<tr><td>Build, protect and maintain lines and apparatus so people and property are safe, with ratings that suit the fault current</td><td>14(1)</td></tr>
<tr><td>Factory above 250 kW connected load: designate an Electrical Safety Officer (engineering degree with five years&rsquo; experience, or diploma with ten)</td><td>5(2), 5(3)</td></tr>
<tr><td>That officer carries out tests, inspects at least once a year, and keeps reports and a register of recommendations</td><td>5(3)</td></tr>
<tr><td>Protect anyone working on lines or apparatus against arc flash injury</td><td>21(2)(b)</td></tr>
<tr><td>Periodic inspection or self-certification, at intervals your State sets, never more than five years apart</td><td>32</td></tr>
<tr><td>Approval or self-certification before energising, or restarting after six months or more</td><td>45</td></tr>
<tr><td>Additions and alterations approved or self-certified before connection</td><td>45(6)</td></tr>
<tr><td>At 50 to 650 V, keep earth fault loop impedance low enough for protection to operate, and test earthing before energising</td><td>43(ix)</td></tr>
</tbody>
</table>
</div>
<p>I found no requirement for an arc flash study by that name in these regulations. The duty to protect against arc flash is there. A study is how you find out what protection is enough.</p>
<h3>Worked example: Maharashtra</h3>
<p>Maharashtra&rsquo;s notified voltage is 11 kV, declared on 19 July 2019.</p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Your installation</th><th>What happens</th></tr></thead>
<tbody>
<tr><td>11 kV and below</td><td>You self-certify and send the report to the Electrical Inspector. You can ask the Inspector to inspect instead</td></tr>
<tr><td>Above 11 kV</td><td>The Electrical Inspector inspects and approves</td></tr>
</tbody>
</table>
</div>
<p>I couldn&rsquo;t confirm the State&rsquo;s self-certification interval. Check it with the Electrical Inspector.</p>
<h3>What to check in your State</h3>
<p>Ask for the current notified voltage, the inspection interval, the list of Chartered Electrical Safety Engineers who can help you self-certify (Regulation 6), and the forms. Check your State&rsquo;s factory safety rules too.</p>
<h2>Who signs what?</h2>
<p>A consultant&rsquo;s electrical safety audit isn&rsquo;t the Electrical Inspector&rsquo;s inspection, and it isn&rsquo;t your self-certification. It tells you where you stand before either. An insurer or customer may still ask for one.</p>
<h2>Arc flash study</h2>
<p><strong>What you get:</strong> the incident energy at each working point, the arc flash boundary, the PPE rating needed and equipment labels.</p>
<p><strong>What it needs from you:</strong></p>
<ul>
<li>A single line diagram that matches the site</li>
<li>Source and transformer data, cable sizes and lengths</li>
<li>Protective device settings as they are today, not as designed</li>
<li>Every way the plant runs, including tie breakers and DG sets</li>
</ul>
<p>The study is done to IEEE 1584 and signed by our partner electrical engineer. NFPA 70E guides safe work practice. Neither is Indian law. Redo the study when the supply, transformer, protection or layout changes.</p>
<h2>Thermography and earthing: what a useful result looks like</h2>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>In the report</th><th>Weak</th><th>Useful</th></tr></thead>
<tbody>
<tr><td>Hot spot</td><td>Hot joint observed</td><td>Outgoing feeder 4, R phase lug, with load at the time of scan</td></tr>
<tr><td>Reading</td><td>Thermal image only</td><td>Temperature rise against the other phases, ambient temperature, emissivity setting</td></tr>
<tr><td>Action</td><td>Tighten</td><td>Isolate, inspect and re-terminate, then scan again under load</td></tr>
<tr><td>Urgency</td><td>Blank</td><td>Severity, a named owner and a date</td></tr>
</tbody>
</table>
</div>
<p>For earthing, one resistance value per pit isn&rsquo;t enough. Ask for bonding continuity, loop impedance, the method used and the weather on the test day.</p>
<h2>Test your last report</h2>
<ol>
<li>Does the single line diagram match what&rsquo;s installed?</li>
<li>Does the arc flash study show fault levels and protection settings, or only the final energy?</li>
<li>Do the panel labels match the study?</li>
<li>Does the thermography section give load, temperature rise and priority?</li>
<li>Does the earthing section give loop impedance and bonding continuity?</li>
<li>Has anyone checked on the floor what was marked closed?</li>
</ol>
<p>Each &ldquo;no&rdquo; is something to put right. You can track them in my <a href="/downloads/insafety-audit-action-tracker.xlsx" download>free audit action tracker</a>.</p>
<h2>How I audit</h2>
<p>I do the audit myself. We start with an opening meeting, then I check the law and standards against what&rsquo;s on site, with photos. At the closing meeting you hear my recommendations and their approximate costs. I follow up if you want it.</p>
<p>I bring in a partner for thermography and for the arc flash calculation, and the report says who did what. I don&rsquo;t do repairs.</p>
<h2>What I need from you</h2>
<p>Your single line diagram, connected load and supply voltage, earlier test reports, the Inspector&rsquo;s observations, and access to panels with your own authorised electrician.</p>
<h2>Questions buyers ask</h2>
{faqs.map(([q, a]) => (
  <div key={q}>
    <h3>{q}</h3>
    <p>{a}</p>
  </div>
))}
<h2>Talk to me before you book</h2>
<p>Tell me your State, supply voltage, connected load and what your last report left open. <a href="#contact">Get in touch</a>.</p>
<p>See our <a href="/electrical-safety-audit">electrical safety audit service</a>, <a href="/resources/permit-to-work-loto">permit to work and LOTO</a>, and the <a href="/resources/is-14489-safety-audit">IS 14489 safety audit guide</a>.</p>
<p><em>General guidance, current to December 2026. It isn&rsquo;t legal advice. The <a href="https://egazette.gov.in/WriteReadData/2026/271455.pdf">2026 amendment</a> comes into force on 1 April 2027 and mainly covers battery storage. Check the notified text and your State&rsquo;s notifications before you act.</em></p>
      <BackToResources />
</article>

      <div id="contact" className={styles.contactAnchor}>
        <ContactFooter />
      </div>
    </>
  );
}
