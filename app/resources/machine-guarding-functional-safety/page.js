// app/resources/machine-guarding-functional-safety/page.js
import BackToResources from "../../../components/BackToResources";
import ContactFooter from "@/components/ContactFooter";
import styles from "./page.module.css";

const pageUrl = "https://www.insafetyservices.com/resources/machine-guarding-functional-safety";
const pageTitle = "Machine Guarding and Functional Safety in India";
const pageDescription = "Indian machine guarding law, Maharashtra rules, BIS 2026 standards, PL vs SIL, and six checks before an audit or purchase.";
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
    "Does a CE mark on an imported machine mean it is compliant in India?",
    "No. A CE mark is a manufacturer's declaration for the EU market. You still have to meet Indian statutory duties under the OSH Code and your State rules, and check that the guards and interlocks actually work on your floor."
  ],
  [
    "Do we need SIL-rated safety PLCs on every machine?",
    "No. Most discrete machines are better served by a properly designed Performance Level (PL) circuit under IS 16810 (Part 1):2026 / ISO 13849-1:2023. Over-specifying SIL adds cost without fixing mechanical guarding gaps."
  ],
  [
    "Is the 2024 Machinery Safety OTR still mandatory for importing machines?",
    "No. The 2024 Omnibus Technical Regulation Order was rescinded by S.O. 239(E) on 14 January 2026. Check whether a separate, product-specific BIS Quality Control Order applies to your equipment."
  ],
  [
    "Can an interlock replace LOTO during maintenance?",
    "Never. An interlock stops the machine through a control circuit. It does not isolate electrical, pneumatic, or hydraulic energy. Maintenance and deep cleaning need physical lock-out/tag-out."
  ]
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": pageTitle,
      "description": pageDescription,
      "datePublished": "2026-12-28",
      "dateModified": "2026-12-28",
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

export default function MachineGuardingArticle() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className={styles.article}>
<h1>Machine Guarding and Functional Safety in India</h1>
<p><em>By Chandarsingh Mehta. Law checked 28 December 2026.</em></p>

<p><em>An illustration, not from a real site.</em> Picture a packaging line running a night shift. A jam clears faster if the operator opens the guard door without stopping the drive. Months earlier, someone taped a spare actuator key into the interlock switch so the line wouldn&rsquo;t trip. Everyone on the floor knows about it; production targets depend on it. One night, a new operator reaches in to pull a torn carton, the indexer cycles, and the outcome is fatal.</p>
<p>The interlock was on the purchase order. The guard was bolted to the frame. The system failed because the machine was never designed to be cleared safely, and nobody checked whether the safeguard still worked.</p>

<h2>Six questions to check your machines</h2>
<p>Walk your floor before you look at a single standard.</p>
<ol>
<li><strong>Are interlocks intact and tested?</strong> Look for taped actuators, loose keys, jumpered relays, or bypassed light curtains.</li>
<li><strong>Does the hazard actually stop before a hand can reach it?</strong> Opening a guard means nothing if the blade or roller coasts for four seconds. Only a competent person should test this, with everyone clear of the danger zone.</li>
<li><strong>Can anyone reach over, under, or around a fixed guard?</strong> Look hard at gaps cut for conveyors, scrap chutes, or hoses.</li>
<li><strong>Is an emergency stop doing the job of a guard?</strong> An E-stop is a last-resort backup, never a primary safeguard or a routine stop button.</li>
<li><strong>Can maintenance isolate every energy source cleanly?</strong> Electrical, pneumatic, hydraulic, and gravity loads need lockable isolation points, not just a panel switch.</li>
<li><strong>Do your power presses and dangerous machines have current examination records?</strong> Check who signed the last form and whether the defects listed were actually closed.</li>
</ol>
<p>Any &ldquo;no&rdquo; or &ldquo;not sure&rdquo; belongs on your action list. These are practical floor checks, not the complete legal test.</p>

<h2>Which law applies to you?</h2>
<p>India&rsquo;s <a href="https://dgfasli.gov.in/public/Admin/Cms/AllPdf/650059fbb8f1a9.98699174.pdf">Occupational Safety, Health and Working Conditions (OSH) Code, 2020</a> came into force on 21 November 2025. Under section 6(1), the employer must keep the workplace free from hazards that cause or are likely to cause injury or occupational disease.</p>
<p>Section 18(2)(f) lets the Central Government set standards on the matters in the Second Schedule. That Schedule is a list of subjects, not a list of duties. It includes fencing of machinery, work near machinery in motion, adolescents, striking gear, self-acting machines and casing (items 1 to 6), and safeguarding of machinery (item 60).</p>
<p>Until a State notifies its own final rules under the Code, earlier State Factories Rules continue in force under section 143(3) where they don&rsquo;t conflict with the Code.</p>
<p>On the electrical side, the Central Electricity Authority (Measures relating to Safety and Electric Supply) Regulations, 2023 govern electrical isolation, earthing, and safe switching on industrial equipment.</p>
<p>One update buyers still miss. The Machinery and Electrical Equipment Safety (Omnibus Technical Regulation) Order, 2024 was rescinded by S.O. 239(E) on 14 January 2026, before it took effect. If an OEM or importer still quotes it as a mandatory BIS licensing hurdle, flag it.</p>

<h2>Worked example: Maharashtra</h2>
<p>This is one State. The <a href="https://mahadish.in/media/post_image/The%20Maharashtra%20Factories%20Rules,%201963%20-%20As%20on%2001_09_2025.pdf">Maharashtra Factories Rules, 1963</a> continue under section 143(3) of the OSH Code.</p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>What the rules cover</th><th>Where</th></tr></thead>
<tbody>
<tr><td>Guarding schedules for listed machinery (woodworking, rubber mills, textile, centrifugal and others)</td><td>Rule 57 and Schedules</td></tr>
<tr><td>Power presses: a competent person examines the machine every 12 months and safety devices (other than fixed fencing) every 6 months, with the report in Form 9-B. A trained person checks daily and logs it.</td><td>Schedule VIII-A</td></tr>
<tr><td>Register of specially trained adult workers who attend to machinery (Form 10)</td><td>Rule 58</td></tr>
<tr><td>Belts to be regularly examined</td><td>Rule 60</td></tr>
<tr><td>Young persons on certain dangerous machines</td><td>Rule 61</td></tr>
</tbody>
</table>
</div>
<p>Maharashtra published draft Maharashtra OSH (Factories and Other Ports) Rules, 2026 in May 2026. They remain draft until final Gazette notification. Check the status before you retire any 1963 form or register.</p>

<h2>Fix the hazard before you fence it</h2>
<p>Most plants jump straight to bolting on mesh cages and light curtains. That is the wrong order.</p>
<p>Under the standard risk-reduction hierarchy, you start by designing the hazard out. Lower the speed or force during clearing, move lubrication points outside the danger zone, or use automated feeders so hands never enter the pinch point. Only after that do you add safeguarding (guards, interlocks, two-hand controls). Information for use (warning signs, SOPs, PPE) comes last and never substitutes for a missing guard.</p>
<p>If a guard forces an operator to fight the machine twenty times a shift, the guard will be defeated. Good guarding makes the safe way the fastest way.</p>

<h2>Guards, interlocks, safe distances, emergency stop and isolation</h2>
<ul>
<li><strong>Fixed guards</strong> are the default for areas that rarely need access. They must need a tool to remove. Wing nuts and hand latches don&rsquo;t count.</li>
<li><strong>Interlocked guards</strong> are for routine access (clearing jams, changing reels). If the machine has a run-down time, use guard locking so the door stays closed until motion stops.</li>
<li><strong>Safe distances</strong> matter as much as the hardware. A light curtain mounted 150 mm from a press brake is decorative if the machine takes 300 milliseconds to stop. Reach-over and reach-through gaps must be measured, not eyeballed.</li>
<li><strong>Emergency stops</strong> must be hardwired or safety-rated, clearly accessible, and need a manual reset. Resetting the E-stop must never restart the machine on its own.</li>
<li><strong>Isolation</strong> is for maintenance and cleaning. Interlocks are not energy isolation. For full lock-out/tag-out practice, see <a href="/resources/permit-to-work-loto">Permit to Work and LOTO</a>.</li>
</ul>

<h2>Functional safety: PL, SIL and my associate</h2>
<p>Once a safeguard relies on a control circuit (an interlock switch, a safety relay, a light curtain, or a safety PLC) you are in functional safety territory. The question is no longer &ldquo;is there a switch?&rdquo; It is &ldquo;what happens if that switch welds shut or a wire shorts?&rdquo;</p>
<p>Two rating systems show up in machine specs:</p>
<ul>
<li><strong>Performance Level (PL a to PL e)</strong> under ISO 13849-1 / IS 16810 (Part 1). Common in discrete manufacturing, packaging, robotics, and OEM machinery.</li>
<li><strong>Safety Integrity Level (SIL 1 to SIL 3)</strong> under IEC 62061 or IS 16501 for machinery, or IEC 61511 for process-sector safety instrumented systems.</li>
</ul>
<p>You don&rsquo;t need SIL 3 on a slow conveyor, and you shouldn&rsquo;t accept a single standard limit switch on a high-energy hydraulic press.</p>
<p><strong>How we handle this:</strong> I lead the floor hazard assessment, guarding review, defeat-mode review, and operational controls. Where a machine needs formal PL or SIL architecture design, safety-circuit validation, or SISTEMA or probability calculations, I bring in my functional safety associate so the circuit work matches the shop-floor reality. For process-plant SIL studies, see <a href="/resources/hazop-lopa-sil">HAZOP, LOPA and SIL</a>.</p>

<h2>Check which edition you&rsquo;re buying to</h2>
<p>BIS updated key Indian machinery standards in 2026. If your purchase order copies a five-year-old template, you may be buying to an older edition.</p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Subject</th><th>Cited as</th><th>Status note</th></tr></thead>
<tbody>
<tr><td>Risk assessment</td><td>IS 16819:2018 / ISO 12100:2010</td><td>Current baseline</td></tr>
<tr><td>Safety control systems</td><td>IS 16810 (Part 1):2026 / ISO 13849-1:2023</td><td>Established Aug 2026. Older edition runs alongside until 4 Feb 2027</td></tr>
<tr><td>Guard positioning</td><td>IS 16815:2026 / ISO 13855:2024</td><td>Seen on a private tracker only. Check with BIS before citing it</td></tr>
<tr><td>Interlocks</td><td>IS 16812:2018 (ISO 14119:2013)</td><td>ISO updated to 2024. Check which edition your OEM builds to</td></tr>
<tr><td>Reach distances</td><td>ISO 13857</td><td>Reference for guard gaps and heights</td></tr>
<tr><td>Machine functional safety</td><td>IS 16501 and IEC 62061</td><td>Check the edition each one follows</td></tr>
<tr><td>Base and process sector</td><td>IEC 61508, IEC 61511</td><td>Process-plant reference. Not a substitute for machinery guarding</td></tr>
</tbody>
</table>
</div>

<h2>Before you buy a machine</h2>
<p>Changes after installation usually cost more than getting it into the order. Before you release a PO:</p>
<ul>
<li><strong>Ask for a documented risk assessment</strong> (IS 16819 / ISO 12100) from the OEM, not a generic one-page CE declaration.</li>
<li><strong>Specify the required PL or SIL</strong> for every safety function (guard interlocks, light curtains, two-hand controls, E-stops) and ask for the circuit validation report.</li>
<li><strong>Ask for stopping-time data</strong> for any machine with a light curtain, laser scanner, or non-locking interlocked guard.</li>
<li><strong>Inspect at Factory Acceptance Testing (FAT).</strong> With the supplier, test every interlock with everyone clear of the danger zone, check how easily it can be defeated, and verify lockable isolation points before the machine ships.</li>
</ul>

<h2>Law, good practice, and what to confirm in your State</h2>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Law</th><th>Good practice</th><th>Confirm in your State</th></tr></thead>
<tbody>
<tr><td>Employer duty to keep the workplace free from hazards (OSH Code s.6(1))</td><td>Run an annual floor review of all guards, interlocks, and defeat signs</td><td>Whether your State has notified final OSH Code rules replacing its Factories Rules</td></tr>
<tr><td>Machinery fencing and dangerous-machine rules (continuing State Rules, s.143(3))</td><td>Specify IS 16819, IS 16810 (Part 1):2026, and the current guard-positioning standard in new machine POs</td><td>Exact rule numbers, examination intervals, and form numbers</td></tr>
<tr><td>Electrical safety (CEA Regulations, 2023)</td><td>Measure actual stopping times before accepting light curtains or non-locking guards</td><td>Status of draft State OSH rules (in Maharashtra, the May 2026 draft)</td></tr>
<tr><td>The 2024 Machinery OTR no longer applies (S.O. 239(E))</td><td>Check PL or SIL safety-circuit calculations at FAT</td><td>Any BIS Quality Control Order that covers your machine type</td></tr>
</tbody>
</table>
</div>

<h2>What I couldn&rsquo;t confirm</h2>
<ul>
<li>I found no national machine guarding standard notified under section 18. That doesn&rsquo;t prove there is none.</li>
<li>How DISH reads State rules that still refer to sections of the repealed Factories Act.</li>
<li>IS 16815:2026 on an official BIS page.</li>
</ul>

<h2>How I help (plus a floor checklist)</h2>
<p>I am not a DISH-recognised competent person for statutory examinations, and I don&rsquo;t sell guarding hardware. If you need it, I can recommend suppliers I know in India. What I do is walk your shop floor, find the real guarding and interlock gaps before an accident or audit does, and give you a prioritised fix list with practical options. I bring in my functional safety associate where PL or SIL circuit verification is needed.</p>
<p><a href="/downloads/insafety-machine-guarding-checklist.xlsx" download>Download the shop-floor machine guarding checklist (Excel)</a></p>

<h2>Questions buyers ask</h2>
{faqs.map(([q, a]) => (
  <div key={q}>
    <h3>{q}</h3>
    <p>{a}</p>
  </div>
))}

<h2>Need a fresh pair of eyes on your machines?</h2>
<p>If you are preparing for a corporate audit, commissioning a new line, or tired of finding bypassed interlocks on the night shift, <a href="#contact">talk to me</a>.</p>
<p>Related guides: <a href="/resources/permit-to-work-loto">Permit to Work and LOTO</a>, <a href="/resources/hazop-lopa-sil">HAZOP, LOPA and SIL</a>, <a href="/resources/electrical-safety-audit-arc-flash">Electrical Safety Audit and Arc Flash</a> and <a href="/safety-audits-management-systems">Safety Audits and Management Systems</a>.</p>
<p><em>General guidance, not legal advice. This article doesn&rsquo;t replace a statutory inspection or examination by a DISH-recognised competent person where the law requires one.</em></p>
      <BackToResources />
</article>

      <div id="contact" className={styles.contactAnchor}>
        <ContactFooter />
      </div>
    </>
  );
}
