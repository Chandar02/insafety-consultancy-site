// app/resources/safety-culture-transformation/page.js
import BackToResources from "../../../components/BackToResources";
import ContactFooter from "@/components/ContactFooter";
import styles from "./page.module.css";

const pageUrl = "https://www.insafetyservices.com/resources/safety-culture-transformation";
const pageTitle = "Safety Culture Transformation in India";
const pageDescription = "Understand your site first. Incident data, a perception survey, the Hudson ladder and a plan your people can keep up.";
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
  [
    "How long does a culture change take?",
    "Think in years. Broken controls can be fixed much sooner."
  ],
  [
    "Can a survey alone tell us our maturity?",
    "No. Check it against what you see and hear on the floor."
  ],
  [
    "Can culture replace engineering controls?",
    "Never. PSM and culture have to work together."
  ],
  [
    "Where does PSM sit in safety culture?",
    "PSM is the management system. Workspace, Headspace and Groupspace show whether that system is actually alive in daily work."
  ]
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": pageTitle,
      "description": pageDescription,
      "datePublished": "2026-12-29",
      "dateModified": "2026-12-29",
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

export default function SafetyCultureArticle() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className={styles.shell}>
      <aside className={styles.side} aria-label="On this page">
        <div className={styles.sideInner}>
          <p className={styles.sideTitle}>On this page</p>
          <ul>
              <li><a href="#six-questions">Six questions</a></li>
              <li><a href="#history">What’s already happened</a></li>
              <li><a href="#ask">Then ask people</a></li>
              <li><a href="#ladder">The ladder</a></li>
              <li><a href="#models">No single model</a></li>
              <li><a href="#psm">Where PSM sits</a></li>
              <li><a href="#bbs">Two tests</a></li>
              <li><a href="#plan">Build the plan</a></li>
              <li><a href="#holding">Is it holding?</a></li>
              <li><a href="#law">Which law applies?</a></li>
              <li><a href="#help">How I help</a></li>
              <li><a href="#faq">Questions people ask</a></li>
          </ul>
          <a className={styles.sideCta} href="#contact">Talk to me</a>
        </div>
      </aside>
      <article className={styles.article}>
<h1>Safety Culture Transformation in India: From Rules on Paper to Habits on the Floor</h1>
<p><em>By Chandarsingh Mehta. Law checked 29 December 2026.</em></p>

<p>We don&rsquo;t hurt or kill people to do business. I&rsquo;ve worked in safety since 1991, and I&rsquo;m here to save lives.</p>
<p><em>An illustration, not a real site.</em> A permit gets signed without anyone really talking. A critical control has been bypassed for weeks. One worker can see it&rsquo;s wrong, but he doesn&rsquo;t feel safe enough to stop the job. Upstairs, leadership hears that all is well.</p>

<h2 id="six-questions">Six questions before you launch anything</h2>
<ol>
<li>When did a worker last stop a job, and what happened to him afterwards?</li>
<li>Which fatal-risk controls are bypassed today?</li>
<li>Do near misses get reported, or only the ones somebody saw?</li>
<li>Do your contract workers get the same voice as your own people?</li>
<li>What does a supervisor do when safety and the schedule collide?</li>
<li>Do leaders go to the floor to listen, or to be seen?</li>
</ol>

<h2 id="history">Start with what&rsquo;s already happened</h2>
<p>Take three to five years of fatalities, lost time injuries and recordable cases. Then go further. Pull out the near misses that could&rsquo;ve killed, include every contractor case, and list the high-energy jobs where nothing has happened yet. For structuring what your past incidents are really telling you, see <a href="/resources/incident-investigation-rca">Incident Investigation and RCA</a>.</p>
<p>Don&rsquo;t let a low injury rate comfort you. A <a href="https://cms.eei.org/-/media/Project/EEI/Documents/Issues-and-Policy/Power-to-Prevent-SIF/PSJ---TRIR-Paper.pdf">peer-reviewed study in Professional Safety</a> by Matthew Hallowell and colleagues found it statistically invalid to use recordable injury rates to compare companies, projects or teams.</p>
<p>If you find a broken control that can kill, such as a bypassed interlock or a loose <a href="/resources/permit-to-work-loto">permit-to-work and LOTO</a> system, fix it now. Don&rsquo;t wait for a survey.</p>

<h2 id="ask">Then ask people</h2>
<p>A perception survey tells you how the site feels from inside. Keep it anonymous, in languages people read, with contract workers included. Then check it against interviews and time on the floor, because people often write what&rsquo;s safe to write.</p>
<p>And if you won&rsquo;t share the results, don&rsquo;t run it.</p>

<h2 id="ladder">Where are you on the ladder?</h2>
<p>I use Patrick Hudson&rsquo;s ladder: pathological, reactive, calculative, proactive and generative. Different shifts in one plant can sit on different rungs. The score starts the conversation. It isn&rsquo;t a certificate.</p>

<h2 id="models">No single model</h2>
<p>Todd Conklin&rsquo;s work on human and organisational performance asks how the system set people up. Sidney Dekker&rsquo;s Safety Differently treats people as problem solvers. Dr Rob Long&rsquo;s Social Psychology of Risk looks at the Workspace (equipment and layout), the Headspace (how a person thinks) and the Groupspace (how people behave together).</p>
<p>I pick what fits the site. I don&rsquo;t force one model on every client.</p>

<h2 id="psm">Where does Process Safety Management (PSM) sit?</h2>
<p>PSM doesn&rsquo;t sit in one corner of the org chart. It runs across Workspace, Headspace and Groupspace. It is your formal system for controlling major accident hazards, and it only works when people understand it, trust it and use it. That&rsquo;s where culture comes in.</p>
<p>Read more on <a href="/resources/process-safety-management">Process Safety Management</a>.</p>
<p>Think of PSM as the engine. Culture is the road and the weather. A good engine still fails on a bad road.</p>
<p>You can&rsquo;t stop fatalities with PSM alone, because you can have a complete system that people work around. And you can&rsquo;t stop them with culture alone. Good conversations don&rsquo;t replace engineering controls and safe operating limits. Preventing fatalities needs three things together: a control that works, a person who notices it&rsquo;s failing, and a team that feels safe enough to raise the alarm.</p>

<h2 id="bbs">BBS and psychological safety: two tests</h2>
<p>In my experience in India, behaviour-based safety (BBS) observation often fails. People don&rsquo;t like being watched. They put on their best behaviour and go back once the observer leaves.</p>
<p>Psychological safety is the harder test. Can someone say &ldquo;I think we&rsquo;re wrong&rdquo; to a senior person and still be welcome tomorrow?</p>

<h2 id="plan">Build the plan</h2>
<p>Keep it short enough to run. Name an owner and a date against each action. Cover how leaders spend time on the floor, what supervisors can decide, how workers raise problems, how mistakes are treated, and how contractors come in.</p>
<p>I prefer a leadership gemba walk to a staged visit. Go, ask, listen, and close what you heard.</p>

<h2 id="holding">Is it holding?</h2>
<p>Watch what gets reported, how fast actions close, and whether stopped jobs are thanked or punished. Repeat the survey after a year or so. Cultures slide back when leaders look away.</p>

<h2 id="law">Which law applies?</h2>
<p>I haven&rsquo;t found an Indian law that requires a culture programme or a maturity survey. The <a href="https://dgfasli.gov.in/public/Admin/Cms/AllPdf/650059fbb8f1a9.98699174.pdf">OSH Code, 2020</a>, in force from 21 November 2025, sets the floor.</p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>OSH Code, 2020</th><th>What it says, in short</th></tr></thead>
<tbody>
<tr><td>s.6(1)(a)</td><td>Employer keeps the workplace free from hazards which cause or are likely to cause injury or occupational disease</td></tr>
<tr><td>s.13</td><td>Employees take reasonable care and report unsafe situations</td></tr>
<tr><td>s.14</td><td>Workers can seek safety information and report a feared imminent danger</td></tr>
<tr><td>s.22</td><td>Government can require a safety committee. Safety officers are needed in factories with 500 or more workers, hazardous-process factories with 250 or more, building or construction work with 250 or more, and mines with 100 or more</td></tr>
<tr><td>s.84</td><td>Factories with hazardous processes disclose dangers and controls</td></tr>
</tbody>
</table>
</div>
<p><strong>Good practice:</strong> ISO 45001 (clauses 5.1 and 5.4), an anonymous survey with interviews, the Hudson ladder, an action plan with owners and gemba walks.</p>
<p><strong>Check in your State:</strong> notified OSH rules, safety committee rules, safety officer qualifications and the disclosure format.</p>

<h2 id="help">How I help</h2>
<p>We begin with an opening meeting. I review your data, listen to people and check site conditions with photos. At the closing meeting you get recommendations with approximate costs, and I follow up if you want. This isn&rsquo;t a statutory audit and I issue no certificates.</p>
<p><a href="#contact">Talk to me</a>. You may also want <a href="/safety-training-leadership">Safety Training and Leadership</a>, <a href="/resources/incident-investigation-rca">Incident Investigation and RCA</a> or <a href="/resources/hazop-lopa-sil">HAZOP, LOPA and SIL</a>.</p>

<h2 id="faq">Questions people ask</h2>
{faqs.map(([q, a]) => (
  <div key={q}>
    <h3>{q}</h3>
    <p>{a}</p>
  </div>
))}
<p><em>General guidance, not legal advice.</em></p>
      <BackToResources />
</article>
      </div>

      <div id="contact" className={styles.contactAnchor}>
        <ContactFooter />
      </div>
    </>
  );
}
