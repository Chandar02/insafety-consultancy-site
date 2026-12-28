// app/resources/safety-risk-assessment/page.js
import BackToResources from "../../../components/BackToResources";
import ContactFooter from "@/components/ContactFooter";
import styles from "./page.module.css";

const pageUrl = "https://www.insafetyservices.com/resources/safety-risk-assessment";
const pageTitle = "Safety Risk Assessment in India: From HIRA to QRA";
const pageDescription = "When is HIRA enough and when do you need a QRA? Choosing a risk assessment method for your site in India, with legal duties and site checks.";
const headline = "Safety Risk Assessment in India: Choosing Between HIRA, Semi-Quantitative Methods and QRA";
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
    q: "When is HIRA enough, and when do I need a QRA?",
    a: "A HIRA register is usually enough where harm stays close to the task and the controls are well understood. Go further when one event could kill several people or reach beyond your fence, or when a regulator or approval asks for consequence and risk figures.",
  },
  {
    q: "What is the difference between HIRA and JSA?",
    a: "A HIRA register covers the activities across a site or area. A JSA takes one job, breaks it into steps and agrees the controls with the people about to do it.",
  },
  {
    q: "Is risk assessment mandatory in India?",
    a: "Section 6 of the OSH Code doesn’t use the words “risk assessment”. It asks for a workplace free of hazards likely to cause injury or occupational disease, and in my view you can’t show that without assessing them. Major accident hazard sites have specific duties to identify and assess hazards.",
  },
  {
    q: "What does a risk assessment cost?",
    a: "There’s no flat fee. Scope drives it: the number of activities or process units, the method needed, the state of your drawings and data, site visits, and whether consequence modelling is involved.",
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

export default function RiskAssessmentArticle() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className={styles.article}>
<BackToResources />
<h1>{headline}</h1>
<p><em>By Chandarsingh Mehta, InSafety Services. Law checked on 25 December 2026.</em></p>
<p>Picture an ammonia cold store with a tidy risk register. &ldquo;Ammonia leak&rdquo; is there, scored and coloured, with PPE and training as the controls. Now ask how far the gas would travel, and who&rsquo;s in the packing hall on night shift.</p>
<p>Silence. The register was filled in, but that risk was never assessed.</p>
<h2>The hazard picks the method</h2>
<p>Not the industry. A pharma plant has ladder work that needs nothing fancier than a good task assessment. A warehouse can hold enough ammonia or LPG to need consequence modelling.</p>
<p>ISO 31000:2018 sets out the general process for managing risk. It&rsquo;s guidance, and nobody can be certified to it.</p>
<p>Start with two questions. How bad could it credibly be? How sure are you that your barriers will work?</p>
<h2>Which risk assessment method, and when?</h2>
<p>IEC 31010:2019 is the international guide to choosing and using assessment techniques. It doesn&rsquo;t tell an Indian site which one the law requires. The table is my working rule.</p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Method</th><th>Pick it when</th></tr></thead>
<tbody>
<tr><td>Job safety analysis (JSA)</td><td>One task needs assessing, with the crew who&rsquo;ll do it</td></tr>
<tr><td>HIRA register</td><td>Routine and non-routine activities across a site need covering</td></tr>
<tr><td>HAZOP or what-if</td><td>You need to find how a process can drift from its design</td></tr>
<tr><td>Bow tie</td><td>You need to see the barriers that prevent an event and limit its effect. Mainly qualitative</td></tr>
<tr><td>LOPA</td><td>You need to test whether the protection layers are enough. Semi-quantitative, and used to set SIL targets under IEC 61511</td></tr>
<tr><td>QRA and consequence modelling</td><td>You need to know how far, how often and who&rsquo;s exposed</td></tr>
</tbody>
</table>
</div>
<p>They build on each other. A serious line in the register should lead to a deeper study, not a bigger number in the same box.</p>
<p>A word on &ldquo;HIRA&rdquo;. On most sites it means the register. IS 15656:2006, the Indian code on hazard identification and risk analysis, means far more: a study for process plants that works through consequences, accident frequency and risk. Ask which one is wanted before you quote or buy.</p>
<p>How to run a HAZOP or LOPA is a subject of its own. This page is about when to pick them. For what makes the study worth trusting, see <a href="/resources/hazop-lopa-sil">HAZOP, LOPA and SIL</a>.</p>
<h2>Risk assessment services we provide</h2>
<ul>
<li><a href="/safety-audits-management-systems#hira">HIRA and JSA</a>, reviewing your register or building one with your team</li>
<li><a href="/major-hazard-risk-studies#hazop">HAZOP</a>, <a href="/major-hazard-risk-studies#lopa">LOPA</a> and <a href="/major-hazard-risk-studies#sil">SIL</a> studies</li>
<li><a href="/major-hazard-risk-studies#qra">QRA</a> and <a href="/major-hazard-risk-studies#consequence">consequence modelling</a></li>
</ul>
<p>You provide the drawings, chemical inventories and the people who do the work. Scope depends on the hazard, the number of activities or units and why you need the study.</p>
<h2>What does the law ask across India?</h2>
<p>The OSH Code, 2020 applies across India. Every employer it covers must keep the workplace free of hazards likely to cause injury or occupational disease (section 6(1)(a)). The working environment must be safe and without risk to health, so far as reasonably practicable (section 6(1)(d)).</p>
<p>A factory running a hazardous process has more to do. Under section 84 the occupier discloses the dangers and the measures against them, lays down a health and safety policy and has an approved on-site emergency plan.</p>
<p>Sites holding listed hazardous chemicals also come under the Manufacture, Storage and Import of Hazardous Chemical (MSIHC) Rules, 1989. Duties step up with quantity, as far as safety reports and safety audits.</p>
<p>Clause 6.1.2 of ISO 45001 covers hazard identification and risk assessment. It&rsquo;s voluntary unless a client, contract or your own certificate requires it.</p>
<p>Under section 143(3) of the Code, rules made under the old Factories Act continue where they don&rsquo;t contradict it. That matters for the next section.</p>
<h2>Worked example: Maharashtra</h2>
<p><em>Other States have their own rules. Check what applies where your site is.</em></p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Law</th><th>What it asks</th></tr></thead>
<tbody>
<tr><td><a href="https://mahadish.in/media/post_image/The%20Maharashtra%20Factories%20(Safety%20Audit%20Rules)%202014%20(Consolidated).pdf">Maharashtra Factories (Safety Audit) Rules, 2014</a></td><td>Covers factories with hazardous chemicals or hazardous processes, or more than 50 workers. Internal audit yearly and external audit every two years, to IS 14489. An external audit is also due before a change in the manufacturing process</td></tr>
<tr><td>Maharashtra Factories (Control of Industrial Major Accident Hazards) Rules, 2003, rule 4</td><td>The occupier must be able to show that major accident hazards have been identified and controlled</td></tr>
<tr><td>Same Rules, rules 9 and 10</td><td>Above the set quantity, a safety report at least 90 days before the activity starts, covering hazard and consequence assessment. It&rsquo;s updated before a material change and within five years</td></tr>
</tbody>
</table>
</div>
<p>These rules don&rsquo;t name QRA. It&rsquo;s the usual way to meet the hazard and consequence assessment in a safety report.</p>
<p>Maharashtra&rsquo;s new OSH rules were still drafts when I checked.</p>
<h2>Diagnose first, then prescribe</h2>
<p>My rule is 80% diagnosis, 20% prescription. Before writing a new register, test the one you&rsquo;ve got against the floor. Pick five rows, go to the job and watch.</p>
<h3>Six-point check</h3>
<ol>
<li>Does the register match the work on the floor today?</li>
<li>Did the people doing the job help write it?</li>
<li>Does every fatal or off-site scenario have a deeper study?</li>
<li>Which serious risks are held only by PPE, signs or training?</li>
<li>Was it reviewed after the last change or incident?</li>
<li>Does each open action have an owner and a date?</li>
</ol>
<p>A score can mislead. Nudge the likelihood down by one and a red box turns amber while nothing changes on site. If death is a credible outcome, send it for further study however rarely you think it&rsquo;ll happen.</p>
<p>For the controls, remove the hazard first. Then substitute, engineer it out or isolate it. Procedures and PPE come last.</p>
<p>Where the control is isolation, see <a href="/resources/permit-to-work-loto">permit to work and LOTO</a>.</p>
<div className={styles.download}>
  <p><strong>Risk assessment template (Excel)</strong></p>
  <p>HIRA register, JSA sheet and summary counts. It&rsquo;s our working format, not a statutory form.</p>
  <p><a href="/downloads/insafety-risk-assessment-template.xlsx" download>Download the template</a> (best used on a laptop)</p>
</div>
<h2>Risk assessment: common questions</h2>
{faqs.map((f) => (
  <div key={f.q}>
    <h3>{f.q}</h3>
    <p>{f.a}</p>
  </div>
))}
<h2>Not sure which method you need?</h2>
<p>Send us your process, chemicals and quantities, site layout, existing register and why you need the study. We&rsquo;ll tell you where to start. <a href="#contact">Ask us</a>.</p>
<p><em>This article is general guidance, current to December 2026. It isn&rsquo;t legal advice. Check the notified text for your site.</em></p>
      <BackToResources />
</article>

      <div id="contact" className={styles.contactAnchor}>
        <ContactFooter />
      </div>
    </>
  );
}
