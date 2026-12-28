// app/resources/permit-to-work-loto/page.js
import BackToResources from "../../../components/BackToResources";
import ContactFooter from "@/components/ContactFooter";
import styles from "./page.module.css";

const pageUrl = "https://www.insafetyservices.com/resources/permit-to-work-loto";
const pageTitle = "Permit to Work (PTW) & LOTO in India: Law & Site Guide";
const pageDescription = "A signed permit doesn't isolate anything. Check your permit to work and LOTO system in India: legal duties, isolation steps and six site questions.";
const headline = "Permit to Work and LOTO in India: Why a Signed Permit Doesn't Make the Job Safe";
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
    q: "What is the difference between LOTO and LOTOTO?",
    a: "LOTO is Lockout Tagout. LOTOTO adds Tryout to the name. Verifying isolation is already part of a sound LOTO procedure, and the longer name is a reminder not to skip it.",
  },
  {
    q: "Is LOTO legally mandatory in Indian factories?",
    a: "I haven’t found an Indian rule I’ve read that uses the word lockout. The rules I read do require isolation in specific cases, such as electrical work, power press die setting and certain flammable or gas plant. Locks, tags and tryout are how you achieve it and prove it.",
  },
  {
    q: "Should a site use one Hazardous Work Permit or separate permits?",
    a: "I’d use one permit for one job, with every hazard on it and its own check and sign-off. Separate forms can work if each one refers to the others. Keep the electrical isolation record and cross-refer it.",
  },
  {
    q: "How do you handle LOTO with 30 to 50 people on one shutdown job?",
    a: "Use group lockout. An isolation authority locks every energy point from a written list, the keys go into a group lockbox, and each person hangs a personal lock on the box before starting.",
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

export default function PermitLotoArticle() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className={styles.article}>
<h1>{headline}</h1>
<p><em>By Chandarsingh Mehta, InSafety Services. Law checked on 25 December 2026.</em></p>
<p>A fitter has a signed permit to work (PTW) in his pocket. The pump he&rsquo;s opening can still be started from the control room.</p>
<p>The permit authorised the job. It didn&rsquo;t isolate anything. That takes Lockout Tagout (LOTO): the energy cut off, held off and proved off.</p>
<h2>Permit, LOTO and LOTOTO</h2>
<div className={styles.tableWrap}>
<table>
<thead><tr><th></th><th>What it does</th><th>Who owns it</th><th>What proves it</th></tr></thead>
<tbody>
<tr><td>Permit to work</td><td>Authorises the job, its limits, timing and hazards</td><td>Issuer and receiver</td><td>A signed, current permit matching the job in front of you</td></tr>
<tr><td>LOTO</td><td>Blocks energy and shows who is protected</td><td>Isolation authority and each worker</td><td>Locks and tags on every point on the isolation list</td></tr>
<tr><td>LOTOTO</td><td>LOTO with Tryout in the name</td><td>The same people</td><td>A start attempt and a zero energy check</td></tr>
</tbody>
</table>
</div>
<p>LOTOTO isn&rsquo;t a separate legal standard. It&rsquo;s a reminder, because tryout is the step that gets dropped.</p>
<p>A real tryout depends on the energy. For electrical work, try to start it, then test dead with a voltage detector you&rsquo;ve proved before and after (live, dead, live), and earth where required. For pressure, hydraulics and process lines, look for zero on a gauge you trust, open the vent or drain, and check that nothing is left hanging or under tension. Put the start controls back to off.</p>
<h2>One permit or many?</h2>
<p>Many sites run separate hot work, confined space, height and electrical permits for one job. The forms don&rsquo;t always talk to each other.</p>
<p>In my experience, a number of multinationals with a strong safety culture use one Hazardous Work Permit instead. Spell the name out, because on most sites &ldquo;HWP&rdquo; means hot work permit.</p>
<p>My rule is one job, one permit, every hazard on it, each with its own check and sign-off. It fails when it becomes a page of tick boxes. Electrical isolation keeps its own record, cross-referred on the permit.</p>
<p>For oil and gas, <a href="https://oisd.gov.in/oisd-standards">OISD-STD-105</a> provides for composite permits.</p>
<h2>Where it fails on site</h2>
<ul>
<li>The permit is signed at a desk and nobody walks the job</li>
<li>Tryout is skipped, or the machine wouldn&rsquo;t have started anyway because an interlock was holding it</li>
<li>Panels or valves are wrongly labelled, so the wrong one is locked</li>
<li>Stored energy stays in capacitors, hydraulics, springs, raised loads or behind a passing valve</li>
<li>A stop button or interlock is treated as isolation</li>
<li>The shift changes and nobody hands over properly</li>
</ul>
<h2>Isolation steps (good practice)</h2>
<ol>
<li>Tell the people affected</li>
<li>List every energy source</li>
<li>Shut down</li>
<li>Isolate each point</li>
<li>Lock and tag</li>
<li>Release, drain or restrain stored energy</li>
<li>Try out and prove dead</li>
<li>Brief the whole crew and take their signatures</li>
<li>After the job, clear tools and people, refit guards, remove locks, tell the people affected and restore</li>
</ol>
<p>Try every start point, local and remote. If stored energy can build up again, keep checking until the job ends.</p>
<h2>When the machine can&rsquo;t be locked (good practice)</h2>
<p>Plenty of older machines have nowhere to hang a lock. Their energy still comes from somewhere. Work down this order.</p>
<ol>
<li><strong>Lock upstream:</strong> the MCC feeder, main disconnect or supply valve</li>
<li><strong>Break the energy path:</strong> withdraw fuses, rack out the breaker, have an electrician disconnect the cable, drop the coupling or belt, fit a spade or blank, block the ram</li>
<li><strong>Tag and guard:</strong> if a lock still isn&rsquo;t possible, take a physical step, tag it and post a named person at the isolation point. Write the reason on the permit</li>
</ol>
<p>The last one is weak. Give it an owner, an expiry date and a plan to fit an isolator or replace the equipment. If you can&rsquo;t isolate it or prove it dead, don&rsquo;t start.</p>
<h2>When 50 people are on one job (good practice)</h2>
<p>Think of a shutdown in a steel plant, a mine or a heavy process unit. A hasp takes a handful of locks, often six, on one point. Chain several together and nobody can tell who&rsquo;s still inside.</p>
<ul>
<li>An isolation authority locks every point from a written list and does the tryout with a representative of the crews</li>
<li>The keys to those locks go into a group lockbox</li>
<li>Each person, contractors included, hangs a personal lock on the box before starting and removes it on leaving</li>
<li>At shift change, the incoming lock goes on before the outgoing one comes off</li>
<li>Very large jobs use a satellite box for each crew under a master box</li>
</ul>
<p>It breaks if a supervisor locks on &ldquo;for the gang&rdquo;, or if the list misses a point. US OSHA&rsquo;s standard <a href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147">29 CFR 1910.147</a> covers group lockout and shift changes. It&rsquo;s a useful reference, not Indian law.</p>
<h2>Before work starts: toolbox talk and emergency briefing</h2>
<p>The issuer or authoriser, as your procedure sets out, holds a toolbox talk at the job with every crew member. Cover the task, the hazards, the isolations and the stop-work rule.</p>
<p>The emergency briefing covers the alarm, escape route, assembly point, who calls for help and the rescue plan. Late joiners and each new shift get the same briefing before they start.</p>
<h3>Crew and job executor&rsquo;s undertaking</h3>
<blockquote><p>&ldquo;The job, its hazards and the risks have been explained to us in a language we understand. We&rsquo;ve been told what to do in an emergency or crisis, including the alarm, escape route, assembly point and whom to call. We know the isolations and the controls, and that we can stop the job and report if anything is unsafe or changes.&rdquo;</p></blockquote>
<p>Each person records name, role, company, signature or thumb impression, date and time.</p>
<h3>Issuer or authoriser&rsquo;s line</h3>
<blockquote><p>&ldquo;I explained the above in (language) and checked understanding by asking crew members to say it back.&rdquo;</p></blockquote>
<p>A signature shows someone signed, not that he understood. Ask him to say it back. The undertaking doesn&rsquo;t accept the risk on his behalf or take away the employer&rsquo;s duty.</p>
<h3>Declaration for those signing the checks</h3>
<blockquote><p>&ldquo;I have personally carried out the checks against my name. I will stop the job if conditions change.&rdquo;</p></blockquote>
<p>Use this in place of an indemnity clause. A permit can&rsquo;t sign away a statutory duty or criminal liability. Put money risk between you and a contractor in the contract&rsquo;s indemnity and insurance clauses.</p>
<h2>How long is a work permit valid?</h2>
<p>Issue it for one shift. If the job carries over, the incoming issuer and executor check the site and revalidate it before work restarts. Raise a new permit if the job, location or hazards change.</p>
<p>My rule is that a permit never runs beyond 24 hours. That&rsquo;s good practice, not law. OISD-STD-105 allows longer validity for some oil and gas work, such as plant turnarounds, but I wouldn&rsquo;t let that replace a fresh look at the job.</p>
<p>IS 17893 caps extension at seven calendar days in clause 10.1.1, but its annexes allow up to 15 or 30 days for some shutdown, blanket and construction work. I still wouldn&rsquo;t go past 24 hours.</p>
<h2>Emergency while the permit is live</h2>
<ol>
<li>Stop work. Shut off gas cylinders and ignition sources only if it&rsquo;s safe and takes seconds.</li>
<li>Go to the assembly point. Count heads against the signed crew list.</li>
<li>The permit is suspended. Locks and isolations stay on.</li>
<li>Only the trained rescue team goes in. Nobody follows a fallen workmate into a confined space.</li>
<li>After the all clear, inspect the job, repeat gas tests, verify isolation and brief the crew again.</li>
<li>Revalidate, or raise a new permit if anything has changed. If someone was hurt, preserve the scene and the permit, and don&rsquo;t restart until cleared.</li>
</ol>
<h2>If something goes wrong</h2>
<p>In my experience, after a lost time injury or a death, DISH and the police ask for the permit. Treat it as evidence. Never backdate it, fill gaps later or sign for a check you didn&rsquo;t make. Keep it with the isolation list and briefing sheet.</p>
<p>A breach of a safety duty under the OSH Code that causes death can bring the employer up to two years in prison, a fine of at least &#8377;5 lakh, or both (section 103).</p>
<p>Once people are safe, find out why it happened. See <a href="/resources/incident-investigation-rca">incident investigation and root cause analysis</a>.</p>
<h2>What each hazard adds to the permit</h2>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Hazard</th><th>Add to the permit</th></tr></thead>
<tbody>
<tr><td>Hot work</td><td>Gas test, combustibles removed or covered, fire watch and a check after the work</td></tr>
<tr><td>Cold work</td><td>Line drained, depressurised and blinded as needed</td></tr>
<tr><td>Confined space</td><td>Gas tests, isolation of lines, attendant and rescue plan</td></tr>
<tr><td>Height and fragile roofs</td><td>Access, anchor points, crawling boards and rescue plan</td></tr>
<tr><td>Electrical</td><td>Isolation record, proof of dead and earthing</td></tr>
</tbody>
</table>
</div>
<h2>Permit to work format (Excel and PDF)</h2>
<div className={styles.download}>
  <p>One job, one permit, on two A4 pages: hazards, isolation and tryout, gas test, crew briefing, handover and closure. It&rsquo;s a good practice format, not a statutory form. Change it to fit your site and your State rules.</p>
  <p><a href="/downloads/insafety-permit-to-work-format.xlsx" download>Download in Excel</a></p>
  <p><a href="/downloads/insafety-permit-to-work-format.pdf" download>Download as PDF</a> to print</p>
</div>

<h2>What does the law ask across India?</h2>
<p>Under the OSH Code, 2020, every employer it covers must keep the workplace free of hazards likely to cause injury or occupational disease, and provide a safe working environment so far as reasonably practicable (section 6(1)(a) and (d)). This includes warehouses it covers. Section 6(2)(a) adds safe plant and systems of work, particularly for factories, mines, docks, construction and plantations.</p>
<p>For electrical work, the <a href="https://www.dgms.gov.in/writereaddata/UploadFile/CentralElectricity2023.pdf">CEA Safety and Electric Supply Regulations, 2023</a> apply to supply and use. Regulation 21(3) and Schedule I require designated people, a permit to work, and the line or apparatus isolated from all sources of energy, de-energised and earthed.</p>
<p>Oil and gas sites also work to OISD-STD-105, Work Permit System (August 2023). Elsewhere it&rsquo;s a good benchmark, not a law.</p>
<p>There&rsquo;s also a national code of practice for permits, IS 17893:2023. It covers cold work, hot work, vessel entry, excavation, electrical, work at height and radiography. I haven&rsquo;t found a law that makes it compulsory, so I treat it as a good benchmark.</p>
<p>Section 143(3) of the Code keeps rules made under the old Factories Act in force where they don&rsquo;t contradict it. That matters for the next section.</p>
<h2>Worked example: Maharashtra</h2>
<p><em>Other States have their own rules. Check what applies where your site is.</em></p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Maharashtra Factories Rules, 1963</th><th>What it asks</th></tr></thead>
<tbody>
<tr><td>Rule 73-C: plant and pipelines with flammable liquids or gases</td><td>A work permit system, blanking, certification and a gas test before opening</td></tr>
<tr><td>Rule 73-E: gas works</td><td>Gas under pressure must not reach the point being opened</td></tr>
<tr><td>Rule 73-F: fragile roofs</td><td>Ladders or crawling boards, and a permit to work each time</td></tr>
<tr><td>Schedule VIII-A, para 7: power presses</td><td>A work permit before die setting, maintenance or repair. Power disconnected while setting dies. Large presses that can&rsquo;t be turned by hand may be inched</td></tr>
</tbody>
</table>
</div>
<p><a href="https://mahadish.in/media/post_image/The%20Maharashtra%20Factories%20Rules,%201963%20-%20As%20on%2001_09_2025.pdf">Read the Rules on the DISH website</a>. DISH <a href="https://mahadish.in/media/post_image/chemical_Factories.pdf">Circular 8 of 2020</a> also expects maintenance in chemical factories to run under a permit system. It&rsquo;s guidance, separate from the Rules.</p>
<h2>Diagnose first, then prescribe</h2>
<p>My rule is 80% diagnosis, 20% prescription. Before you rewrite the permit form, pick a live permit, walk to the job and ask.</p>
<h3>Six-point check</h3>
<ol>
<li>Did the permit issuer visit the job and brief the whole crew before signing?</li>
<li>Is there a written list of every energy source for this machine?</li>
<li>Was it tried from every start point, and stored energy proved zero?</li>
<li>Can you tell, right now, who is locked on?</li>
<li>Do you have a list of equipment that can&rsquo;t be locked, and what you do instead?</li>
<li>Is one job carrying several permits that don&rsquo;t refer to each other?</li>
</ol>
<h2>Permit and LOTO services we provide</h2>
<ul>
<li><a href="/safety-audits-management-systems">Permit to work and LOTO system audit</a></li>
<li><a href="/electrical-safety-audit">Electrical safety audit</a>, including isolation practice</li>
<li><a href="/safety-training-leadership">Training</a> for issuers, receivers and crews, with practicals on your own equipment</li>
</ul>
<p>See also our guides on <a href="/resources/confined-space-entry-training">confined space entry</a>, <a href="/resources/work-at-height-training">work at height</a>, <a href="/resources/fire-safety-training">fire safety</a> and <a href="/resources/safety-risk-assessment">safety risk assessment</a>.</p>
<h2>Permit to work and LOTO: common questions</h2>
{faqs.map((f) => (
  <div key={f.q}>
    <h3>{f.q}</h3>
    <p>{f.a}</p>
  </div>
))}
<h2>Want your permit system tested on the floor?</h2>
<p>Send us your permit forms, isolation procedure and the jobs that worry you. We&rsquo;ll tell you where to start. <a href="#contact">Ask us</a>.</p>
<p><em>This article is general guidance, current to December 2026. It isn&rsquo;t legal advice. Check the notified text for your site.</em></p>
      <BackToResources />
</article>

      <div id="contact" className={styles.contactAnchor}>
        <ContactFooter />
      </div>
    </>
  );
}
