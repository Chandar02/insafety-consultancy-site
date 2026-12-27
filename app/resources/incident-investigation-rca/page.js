// app/resources/incident-investigation-rca/page.js
import ContactFooter from "@/components/ContactFooter";
import styles from "./page.module.css";

const pageUrl = "https://www.insafetyservices.com/resources/incident-investigation-rca";
const pageTitle = "Incident Investigation & RCA in India: Law and Site Guide";
const headline = "Incident Investigation and Root Cause Analysis (RCA) in India: Why “Operator Error” Solves Nothing";
const pageDescription = "Why investigations stop at 'operator error'. Indian accident reporting law, RCA methods, and six checks for your last report.";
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
    q: "How soon must a factory accident be reported in India?",
    a: "There’s no single deadline I can give for all of India. Check your State’s rules. In Maharashtra, death, serious accidents and listed dangerous occurrences need notice within 4 hours and a written report within 12 hours. Other injuries with 48 hours or more off work are reported within 24 hours after the 48 hours end. For ESI-covered employees, regulation 55 of the ESI (General) Regulations, 2026 also requires Form 10: immediately if the injury is serious and likely to cause death, permanent disablement or loss of a body part. In other cases it’s due within 48 hours of the employer being told of the accident or learning of it.",
  },
  {
    q: "Must we investigate near misses?",
    a: "I haven’t found a general legal duty for every near miss. ISO 45001 clause 10.2 covers them if you follow that standard.",
  },
  {
    q: "Is one RCA method compulsory?",
    a: "I haven’t found an Indian law that requires one for all workplaces. Check your sector rules and customer contracts.",
  },
  {
    q: "When should you bring in an outside investigator?",
    a: "I’d do it after a death, a major fire or release, a serious repeat, or when your own team is too close to it.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: pageTitle,
      description: pageDescription,
      datePublished: "2026-12-27",
      dateModified: "2026-12-27",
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

export default function IncidentInvestigationArticle() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className={styles.article}>
<h1>{headline}</h1>
<p><em>By Chandarsingh Mehta, InSafety Services. Law checked on 27 December 2026.</em></p>
<p>A maintenance fitter loses two fingers while clearing a jammed conveyor chute on a night shift. The internal report closes in 48 hours: “Worker bypassed the guard and did not follow LOTO. Operator carelessness.” He gets a warning letter. The team gets a 30-minute toolbox talk, and a sign goes up on the chute.</p>
<p>Four months later a contract helper on the same line has a near miss doing the same job. Worn skirt rubber was jamming the chute three times a shift. The isolator was 80 metres away on another floor. The supervisor was chasing tonnage, and there was no jam clearing tool or interlocked guard.</p>
<p><em>This is an illustration, not a case from any site.</em></p>

<h2>Reporting and investigating are different jobs</h2>
<p><strong>Reporting</strong> is a legal clock. You tell the authority within the time the rules give.</p>
<p><strong>Investigating</strong> means finding out why your system let this happen, and changing it.</p>
<p>When the investigation is treated as part of the report, it turns defensive. Nobody wants to write down a broken interlock or a cut maintenance budget, so the report settles on “unsafe act”.</p>

<h2>What national law asks</h2>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Source</th><th>What it asks</th></tr></thead>
<tbody>
<tr><td>OSH Code, 2020, section 10</td><td>Notice of death, injury keeping a person off work for 48 hours or more, and prescribed cases</td></tr>
<tr><td>OSH Code, section 11</td><td>Notice of dangerous occurrences, injury or not</td></tr>
<tr><td>OSH Code, section 12</td><td>Notice of Third Schedule diseases</td></tr>
<tr><td>MSIHC Rules, 1989, rule 5</td><td>Major accident: notify within 48 hours, report in Schedule 6, and tell the authority what you’ve done to stop a repeat</td></tr>
<tr><td>ESI (General) Regulations, 2026, regulation 55</td><td>For ESI-covered employees: Form 10 immediately if the injury is serious and likely to cause death, permanent disablement or loss of a body part. Other cases: within 48 hours of the employer being told or learning of it</td></tr>
</tbody>
</table>
</div>
<p>The OSH Code has applied since 21 November 2025. Earlier State rules continue where they don’t conflict with it (section 143(3)).</p>

<h2>Worked example: Maharashtra</h2>
<p>These are for factories, under rules 115 and 116 of the <a href="https://mahadish.in/media/post_image/Maharashtra_Factories_Rules_1963.pdf">Maharashtra Factories Rules, 1963</a>.</p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>What happened</th><th>How fast</th></tr></thead>
<tbody>
<tr><td>Death, serious accident or listed dangerous occurrence</td><td>Notice within 4 hours. Written report within 12 hours (Form 24, or 24-A for a dangerous occurrence)</td></tr>
<tr><td>Fatal or likely to be fatal</td><td>Also tell the District or Sub-Divisional Magistrate, police station and nearest relatives</td></tr>
<tr><td>Other injury with 48 hours or more off work</td><td>Form 24 within 24 hours after the 48 hours end</td></tr>
<tr><td>Death after the first notice</td><td>Notice within 24 hours of the death</td></tr>
<tr><td>Listed poisoning or disease</td><td>Form 25 at once, within 4 hours at the latest</td></tr>
</tbody>
</table>
</div>
<p>Immediate loss of a body part counts as serious. So the fitter’s factory would have had 4 hours.</p>
<p><strong>Major accident hazard factories:</strong> rule 5(1) of the <a href="https://www.legitquest.com/act/maharashtra-factories-control-of-industrial-major-accident-hazards-rules-2003/C87F">Maharashtra Control of Industrial Major Accident Hazards Rules, 2003</a> gives 4 hours to tell the Inspector and Chief Inspector. I used a private copy of these rules.</p>
<p><strong>Safety Officers:</strong> where your factory has one, rule 8(1) of the <a href="https://www.legitquest.com/act/maharashtra-safety-officers-duties-qualifications-and-conditions-of-service-rules-1982/C9F5">Maharashtra Safety Officers Rules, 1982</a> (private copy) includes investigating selected accidents and reportable dangerous occurrences.</p>

<h2>What to check in your State</h2>
<ul>
<li>The form, portal and time limit for each type of event</li>
<li>Who else must be told</li>
<li>Whether the scene must be held for an Inspector</li>
<li>Duties when the injured person is a contract or migrant worker</li>
<li>Sector rules. PNGRB entities, for example, have 4 hours to intimate a major incident and 48 hours to report it (<a href="https://pngrb.gov.in/pdf/press-note/WEB_09052023.pdf">PNGRB’s 2023 note</a>, so check later amendments)</li>
</ul>

<h2>Why investigations stop at the operator</h2>
<p><strong>The wrong people investigate.</strong> If the supervisor, permit issuer or area manager is on the team, self-protection shapes the questions, even without meaning to. Anyone directly involved should be a witness, never a team member.</p>
<p><strong>Hindsight.</strong> Looking back, “he should have seen it” feels obvious.</p>
<p><strong>The scene is cleared too early.</strong> Restarting before you take photos, note switch and valve positions and record statements destroys evidence.</p>
<p><strong>Only the workspace is examined.</strong> Dr. Robert Long describes three spaces:</p>
<ul>
<li><strong>Workspace:</strong> equipment, guards, tools, access and maintenance</li>
<li><strong>Headspace:</strong> fatigue, time pressure, distraction, and how the task looked to the person</li>
<li><strong>Groupspace:</strong> shift habits, supervisor expectations, and the gap between permanent and contract workers</li>
</ul>
<p>Stop at the workspace and you won’t learn why an experienced worker’s shortcut made sense to him.</p>

<h2>Methods and their limits</h2>
<p>I haven’t found an Indian law that names one method for all workplaces.</p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Method</th><th>Good for</th><th>Limit</th></tr></thead>
<tbody>
<tr><td>5 Whys</td><td>Simple, low consequence events</td><td>Follows one chain and can stop early</td></tr>
<tr><td>Fishbone</td><td>Team discussion of possible causes</td><td>Doesn’t show sequence or trigger</td></tr>
<tr><td>Fault tree, timeline and barrier analysis, Apollo RCA, Kelvin TOP-SET</td><td>Deaths, serious injuries, fires, releases, repeats</td><td>Needs trained people and preserved evidence</td></tr>
</tbody>
</table>
</div>
<p>Even a good investigation may not give one provable root cause. You can still find the failed barriers and fix them.</p>

<h2>Fix the job, then check it</h2>
<p>“Retrained worker”, “warning letter” and “discussed in toolbox talk” are weak actions. They expect a person to be perfect in a badly designed job.</p>
<p>Start at the top: eliminate, substitute, engineer, then administrative controls and PPE. Test each fix with these questions, based on Apollo RCA:</p>
<ol>
<li>Will it prevent a repeat?</li>
<li>Can we control and sustain it?</li>
<li>Does it meet our goals?</li>
<li>Does it create a new problem?</li>
</ol>
<p>Explain the findings to the people involved and train them on the new control. They’re going back to that machine.</p>
<p>Go back after 60 days and check that the fix still holds. In my view, a repeat is a management failure.</p>

<h2>Law, good practice, and what I couldn’t confirm</h2>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Law</th><th>Good practice</th><th>Couldn’t confirm: ask your authority</th></tr></thead>
<tbody>
<tr><td>Report within the set times</td><td>Keep involved people off the team</td><td>Whether a general scene preservation rule applies</td></tr>
<tr><td>Safety Officer duties, where appointed</td><td>Look at all three spaces</td><td>When Maharashtra’s draft OSH rules become final</td></tr>
<tr><td>Sector rules where they apply</td><td>Check fixes at 60 days</td><td>Whether your State or sector asks for more</td></tr>
</tbody>
</table>
</div>

<h2>Check your last report</h2>
<ol>
<li>Did it end at “operator error”, “lack of awareness” or “retrained worker”?</li>
<li>Was everyone directly involved kept off the team?</li>
<li>Is there a timeline?</li>
<li>Did it look at workspace, headspace and groupspace?</li>
<li>Does each action pass the four fix questions?</li>
<li>Has anyone checked the fix after 60 days?</li>
</ol>

<h2>Incident investigation: common questions</h2>
{faqs.map(({ q, a }) => (
  <div key={q}>
    <h3>{q}</h3>
    <p>{a}</p>
  </div>
))}

<h2>Need an independent review?</h2>
<p>I’m trained in Apollo Root Cause Analysis and Kelvin TOP-SET. I investigate incidents, review weak or rejected RCA reports, and run workshops on your own cases.</p>
<p>See <a href="/safety-audits-management-systems#incidents">Safety Audits &amp; Management Systems</a> and <a href="/safety-training-leadership">Safety Training &amp; Leadership</a>. Related guides: <a href="/resources/safety-risk-assessment">Safety Risk Assessment</a>, <a href="/resources/permit-to-work-loto">Permit to Work and LOTO</a>, <a href="/resources/hazop-lopa-sil">HAZOP, LOPA &amp; SIL</a> and <a href="/resources/msihc-safety-audit-chemical-storage">MSIHC Safety Audit</a>.</p>
<p><a href="#contact">Discuss an investigation or RCA workshop →</a></p>
<p><em>This article is general guidance for Indian industry, current to December 2026. It isn’t legal advice. Confirm forms and deadlines against your State’s notified rules.</em></p>
      </article>

      <div id="contact" className={styles.contactAnchor}>
        <ContactFooter />
      </div>
    </>
  );
}
