// app/resources/incident-investigation-rca/page.js
import BackToResources from "../../../components/BackToResources";
import ContactFooter from "@/components/ContactFooter";
import styles from "./page.module.css";

const pageUrl = "https://www.insafetyservices.com/resources/incident-investigation-rca";
const pageTitle = "Incident Investigation & RCA in India: Law and Site Guide";
const headline = "Incident Investigation and Root Cause Analysis (RCA) in India: Why “Operator Error” Solves Nothing";
const pageDescription = "A conveyor injury worked through 5 Whys, fishbone and real fixes, with Indian accident reporting deadlines and a free RCA worksheet.";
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
    a: "It depends on your State, so check its rules first. In Maharashtra, a death, a serious accident or a listed dangerous occurrence needs notice within 4 hours and a written report within 12 hours. Other injuries that keep someone off work for 48 hours or more are reported within 24 hours after those 48 hours end. For ESI-covered employees, regulation 55 of the ESI (General) Regulations, 2026 also requires Form 10: immediately if the injury is serious and likely to cause death, permanent disablement or loss of a body part. In other cases it’s due within 48 hours of the employer being told of the accident or learning of it.",
  },
  {
    q: "Do we have to investigate near misses?",
    a: "I haven’t found a general legal duty to investigate every one. If you follow ISO 45001, clause 10.2 covers them. My advice? Investigate the ones that could have killed or maimed someone. They’re free lessons.",
  },
  {
    q: "Which RCA method should we use?",
    a: "I haven’t found an Indian law that forces one method on every workplace, though your sector rules or a customer contract might. For a small, simple event, 5 Whys is often enough. For a death, a serious injury, a fire or a release, use something that handles many causes at once, such as a fault tree, barrier analysis, Apollo RCA or Kelvin TOP-SET.",
  },
  {
    q: "When should we bring in an outside investigator?",
    a: "I’d do it after a death, a major fire or release, or a serious repeat. Also when your own team is too close to it. It’s hard to question your own decisions.",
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
<BackToResources />
<h1>{headline}</h1>
<p><em>By Chandarsingh Mehta, InSafety Services. Law checked on 27 December 2026.</em></p>
<p>A maintenance fitter loses two fingers clearing a jammed conveyor chute on a night shift. Within 48 hours the report is closed. “Worker bypassed the guard and did not follow LOTO. Operator carelessness.” He gets a warning letter, his team gets a 30-minute toolbox talk, and a sign goes up on the chute.</p>
<p>Four months later, a contract helper on the same line has a near miss doing the same job. Why? Worn skirt rubber was still jamming that chute three times a shift. The isolator was still 80 metres away, on another floor. The supervisor was still chasing tonnage, and nobody had given the crew a jam clearing tool or an interlocked guard.</p>
<p><em>I’ve made this case up to show the method. It isn’t from any site.</em></p>

<h2>Does your report stop too early?</h2>
<p>You’re not alone if it does. When the City of San Diego <a href="https://www.sandiego.gov/sites/default/files/22-008_workplace_safety_workers_comp.pdf">audited its own departments in 2022</a>, 61% of the supervisors’ injury and illness reports it was given didn’t identify a root cause.</p>
<p>Spain tells a similar story. Researchers went through <a href="https://riuma.uma.es/entities/publication/ed3c86bb-f7f8-4ce7-b075-a95619645306">567 accident investigations from 2009 to 2012</a>, and fewer than 1% connected the immediate causes, the basic causes and the faults in the safety management system, all in one report.</p>
<p>Neither study is about India. Still, open your last few reports and see how many end at the worker.</p>

<h2>First, the clock. Who do you tell, and by when?</h2>
<p>Reporting and investigating are two different jobs. Send the notice on time, with the facts you have. Then take the time to find out why it happened.</p>
<h3>Across India</h3>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Law</th><th>What it asks of you</th></tr></thead>
<tbody>
<tr><td>OSH Code, 2020, sections 10 to 12</td><td>Notice of a death, an injury keeping someone off work for 48 hours or more, other prescribed cases, dangerous occurrences (even with no injury) and Third Schedule diseases</td></tr>
<tr><td>MSIHC Rules, 1989, rule 5</td><td>For a major accident, notify within 48 hours, report in Schedule 6 and say what you’ve done to stop a repeat</td></tr>
<tr><td>ESI (General) Regulations, 2026, regulation 55</td><td>For ESI-covered employees, Form 10 immediately if the injury is serious and likely to cause death, permanent disablement or loss of a body part. Other cases: within 48 hours of the employer being told or learning of it</td></tr>
</tbody>
</table>
</div>
<p>The OSH Code has applied since 21 November 2025. Your State’s earlier rules still apply where they don’t clash with it (section 143(3)).</p>
<h3>Worked example: Maharashtra factories</h3>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>What happened</th><th>How fast</th></tr></thead>
<tbody>
<tr><td>Death, serious accident or listed dangerous occurrence</td><td>Notice within 4 hours. Written report within 12 hours (Form 24, or 24-A for a dangerous occurrence)</td></tr>
<tr><td>Fatal or likely to be fatal</td><td>Also tell the District or Sub-Divisional Magistrate, the police station and the nearest relatives</td></tr>
<tr><td>Other injury with 48 hours or more off work</td><td>Form 24 within 24 hours after the 48 hours end</td></tr>
<tr><td>Death after the first notice</td><td>Notice within 24 hours of the death</td></tr>
<tr><td>Listed poisoning or disease</td><td>Form 25 at once, and within 4 hours at the latest</td></tr>
</tbody>
</table>
</div>
<p>These come from rules 115 and 116 of the <a href="https://mahadish.in/media/post_image/Maharashtra_Factories_Rules_1963.pdf">Maharashtra Factories Rules, 1963</a>. Losing a body part on the spot counts as serious, so our fitter’s factory had just 4 hours.</p>
<p>Running a major accident hazard factory? Rule 5(1) of the <a href="https://www.legitquest.com/act/maharashtra-factories-control-of-industrial-major-accident-hazards-rules-2003/C87F">Maharashtra Major Accident Hazard Rules, 2003</a> gives you 4 hours to tell the Inspector and Chief Inspector. If you’re the Safety Officer, rule 8(1) of the <a href="https://www.legitquest.com/act/maharashtra-safety-officers-duties-qualifications-and-conditions-of-service-rules-1982/C9F5">Safety Officers Rules, 1982</a> puts investigating selected accidents and reportable dangerous occurrences on your desk. I read both on a private website, so check them against an official copy.</p>
<p><strong>Outside Maharashtra?</strong> Look up your State’s form, portal and time limits, who else must be told, and whether the scene must be held for an Inspector. Check the duties for contract and migrant workers too. Sector rules can be tighter. <a href="https://pngrb.gov.in/pdf/press-note/WEB_09052023.pdf">PNGRB’s 2023 note</a>, for instance, gives its entities 4 hours to intimate a major incident and 48 hours to report it.</p>
<p><em>What I couldn’t confirm: a general rule on preserving the scene, and when Maharashtra’s draft OSH rules will become final. Ask your authority.</em></p>

<h2>Now let’s investigate that chute properly</h2>
<p>From here on it’s good practice, not law.</p>
<p>Secure the scene before anyone restarts the line. Take photos, note where every switch stands and get statements while memories are fresh. And keep the supervisor, permit issuer and area manager off the team if they were directly involved. They’re witnesses. Good people protect themselves without even meaning to.</p>
<p>One more trap. Looking back, “he should have seen it” feels obvious. It wasn’t obvious to him at the time.</p>

<h3>Step 1: Ask why, then ask again</h3>
<ol>
<li><strong>Why did he lose two fingers?</strong> His hand was in the chute while the belt could still move.</li>
<li><strong>Why could it move?</strong> He hadn’t isolated it.</li>
<li><strong>Why not?</strong> The isolator was 80 metres away on another floor, and the line was under pressure to keep running.</li>
<li><strong>But why was he in the chute at all?</strong> It had jammed again, as it did three times a shift.</li>
<li><strong>Why did it keep jamming?</strong> The skirt rubber was worn.</li>
<li><strong>Why was it still worn?</strong> We don’t know yet. That’s your next question on site.</li>
</ol>
<p>See the turn at question 4? Follow only one chain and you’d move the isolator, then leave the chute jamming all night. That’s the weakness of 5 Whys. It’s quick, but it can walk past a second cause.</p>

<h3>Step 2: Spread the causes out on a fishbone</h3>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Bone</th><th>What we know</th><th>Still to find out</th></tr></thead>
<tbody>
<tr><td>Equipment</td><td>Worn skirt rubber, no interlocked guard, far-off isolator, no clearing tool</td><td>Can the belt creep or store energy after it stops?</td></tr>
<tr><td>Method</td><td>Jam cleared without isolating</td><td>Is there a written method anyone can actually follow?</td></tr>
<tr><td>People</td><td>Night shift. A contract helper does the same job</td><td>Who was trained on this job, and how?</td></tr>
<tr><td>Environment</td><td>The case doesn’t say</td><td>Light, noise, dust and reach at the chute</td></tr>
<tr><td>Management</td><td>Jams lived with, tonnage chased</td><td>Was the rubber reported? Who put off the repair?</td></tr>
</tbody>
</table>
</div>

<h3>Step 3: Look through the three spaces</h3>
<p>Dr. Robert Long talks about three spaces. Don’t stop at the first one.</p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Space</th><th>Ask yourself</th><th>At our chute</th></tr></thead>
<tbody>
<tr><td>Workspace</td><td>What did the place and equipment allow?</td><td>A live belt within reach and a long walk to isolate it</td></tr>
<tr><td>Headspace</td><td>How was he deciding, including what he did without really thinking?</td><td>A jam he met three times a shift had likely become routine</td></tr>
<tr><td>Groupspace</td><td>What did the people around him expect?</td><td>Tonnage mattered. Did everyone clear it this way?</td></tr>
</tbody>
</table>
</div>
<p>The headspace and groupspace answers are guesses until you’ve talked to the crew. Ask them without blame, or you’ll only hear the procedure read back to you.</p>

<h2>Fix the job, not only the worker</h2>
<p>“Retrained”, “warned” and “discussed in toolbox talk” ask a person to be perfect in a badly designed job. Start higher. Can you remove the hazard or substitute something safer? If not, engineer it out or isolate it. Procedures and PPE come last.</p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Do this</th><th>Owner</th><th>Check at 60 days</th></tr></thead>
<tbody>
<tr><td>Replace the skirt rubber and put it on a set inspection</td><td>Maintenance head</td><td>How often does the chute jam now?</td></tr>
<tr><td>Fit an interlocked guard</td><td>Engineering</td><td>Does it stop the belt? Has anyone defeated it?</td></tr>
<tr><td>Put a lockable isolator at the chute, not just a stop button</td><td>Electrical</td><td>Watch a night shift. Is it being locked?</td></tr>
<tr><td>Provide a jam clearing tool</td><td>Shift supervisor</td><td>Is it at the chute, and in use?</td></tr>
<tr><td>Review jam stoppages alongside tonnage</td><td>Plant manager</td><td>Are stoppages being logged honestly?</td></tr>
</tbody>
</table>
</div>
<h3>Test every fix before you sign it off</h3>
<ol>
<li><strong>Does it stop a repeat?</strong> It must break the chain of causes, not just remind people to be careful.</li>
<li><strong>Can you do it and keep it going?</strong> A vendor may fit it, but your site must own it.</li>
<li><strong>Does it work in real life?</strong> Check it against your production, budget and other limits.</li>
<li><strong>Does it create a new problem?</strong> Look for a new hazard, a slower job that crews will bypass, or risk pushed onto another shift.</li>
</ol>
<p>These four build on the questions used in Apollo RCA.</p>
<h3>Don’t leave the crew outside the door</h3>
<p>The people involved stay off the investigation team. They don’t stay out of the loop. Show them what failed, and train them hands-on on the new control. They’ll be at that machine tomorrow, and they’re your sharpest line of defence.</p>
<p>A first incident can be a gap nobody saw coming. A repeat is a management failure. And if a chute jams three times a shift, was it ever a surprise?</p>

<h2>Take this to your next investigation</h2>
<p><a href="/downloads/insafety-rca-worksheet.pdf" download>Download the RCA worksheet (PDF, 2 pages)</a>. You get blank 5 Whys lines, a drawn fishbone, the three spaces and an actions table. Print it and fill it in at the scene.</p>

<h2>Now check your last report</h2>
<ol>
<li>Did it end at “operator error”, “lack of awareness” or “retrained worker”?</li>
<li>Was everyone directly involved kept off the team?</li>
<li>Can you read a clear timeline in it?</li>
<li>Did it look at workspace, headspace and groupspace?</li>
<li>Does each action pass the four tests?</li>
<li>Has anyone gone back after 60 days?</li>
</ol>
<p>Said no to even one? There’s more to find.</p>

<h2>Questions people ask me</h2>
{faqs.map(({ q, a }) => (
  <div key={q}>
    <h3>{q}</h3>
    <p>{a}</p>
  </div>
))}

<h2>Stuck on an incident? Talk to me</h2>
<p>I’m trained in Apollo Root Cause Analysis and Kelvin TOP-SET. If you’ve had a serious incident, or a report has come back as weak or rejected, I can investigate it or review it with you. I also run RCA workshops built on your own cases.</p>
<p><a href="#contact">Discuss an investigation or RCA workshop →</a></p>
<p>See how this fits into <a href="/safety-audits-management-systems#incidents">Safety Audits &amp; Management Systems</a> and <a href="/safety-training-leadership">Safety Training &amp; Leadership</a>. You may also want <a href="/resources/safety-risk-assessment">Safety Risk Assessment</a>, <a href="/resources/permit-to-work-loto">Permit to Work and LOTO</a>, <a href="/resources/hazop-lopa-sil">HAZOP, LOPA &amp; SIL</a> or <a href="/resources/msihc-safety-audit-chemical-storage">MSIHC Safety Audit</a>.</p>
<p><em>This is general guidance for Indian industry, current to December 2026. It isn’t legal advice. Confirm forms and deadlines against your State’s notified rules.</em></p>
      <BackToResources />
</article>

      <div id="contact" className={styles.contactAnchor}>
        <ContactFooter />
      </div>
    </>
  );
}
