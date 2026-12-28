// app/resources/confined-space-entry-training/page.js
import BackToResources from "../../../components/BackToResources";
import ContactFooter from "@/components/ContactFooter";
import styles from "./page.module.css";

const pageUrl = "https://www.insafetyservices.com/resources/confined-space-entry-training";
const pageTitle = "Confined Space Entry Training in India: Law & Checklist";
const pageDescription = "Confined space entry training in India: national law, Maharashtra as a worked example, gas testing, permits, rescue and a 6-point site checklist.";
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

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "Confined Space Entry Training in India: Law & Checklist",
      "description": "Confined space entry training in India: national law, Maharashtra as a worked example, gas testing, permits, rescue and a 6-point site checklist.",
      "datePublished": "2026-12-24",
      "dateModified": "2026-12-28",
      "author": {
        "@type": "Person",
        "name": "Chandarsingh Mehta",
        "url": "https://www.insafetyservices.com"
      },
      "publisher": {
        "@type": "Organization",
        "name": "InSafety Services",
        "url": "https://www.insafetyservices.com"
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.insafetyservices.com/resources/confined-space-entry-training"
      },
      "url": "https://www.insafetyservices.com/resources/confined-space-entry-training"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is a confined space?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A tank, vessel, pit, chamber, silo or similar space where hazards to a person inside exist or can develop. ETP and STP tanks are included in DISH Maharashtra’s examples."
          }
        },
        {
          "@type": "Question",
          "name": "What oxygen level is acceptable for entry?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In Maharashtra, DISH Circular 16 of 2020 gives more than 19.5% and less than 23.5% by volume. Check the limit your own State applies."
          }
        },
        {
          "@type": "Question",
          "name": "Is breathing apparatus needed if the gas test is clean?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In Maharashtra factories, the circular asks for self-contained breathing apparatus and a belt with a rope for the person entering, as well as the test certificate."
          }
        },
        {
          "@type": "Question",
          "name": "Is a work permit required?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, for Maharashtra factories. DISH Circular 16 of 2020 requires a work permit system for work inside a confined space."
          }
        },
        {
          "@type": "Question",
          "name": "Can a worker be sent in to clean a septic tank?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Hazardous cleaning is banned under the 2013 Act. Use mechanical desludging."
          }
        }
      ]
    }
  ]
};

export default function ConfinedSpaceArticle() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className={styles.article}>
<BackToResources />
<h1>Confined Space Entry Training in India: Legal Requirements, Diagnosis and Rescue</h1>
<p><em>By Chandarsingh Mehta, InSafety Services. Law checked on 24 December 2026.</em></p>
<p>A man bends over in a pit and doesn’t get up. His mate sees it and climbs straight down to help. Now there are two casualties, and the second one walked in with his eyes open.</p>
<p>That’s the moment confined space training has to prepare people for. A slide on gas hazards won’t do it. People need to know what’s in the space, who tests it, who stays outside and how a man comes out without anyone rushing in after him.</p>
<h2>What counts as a confined space?</h2>
<p><em>Worked example: Maharashtra. Check what your own State asks.</em></p>
<p>Don’t look only for vessels with manholes. DISH Maharashtra’s Circular 16 of 2020 names vessels, boilers, vats, tanks, chambers, silos, crystallisers and ETP or STP tanks, along with similar spaces where gas, fumes, vapour or dust may be present.</p>
<p>Its circular for chemical factories, 8 of 2020, puts it more widely. It looks at how the space is built and what work goes on inside, and whether hazards exist or can develop there.</p>
<h2>Which law applies?</h2>
<p>The OSH Code, 2020 applies across India, but the rules under it, circulars, forms and authorities differ by State. Maharashtra is the worked example here.</p>
<h3>Worked example: Maharashtra, with central rules</h3>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Where the work is</th><th>What to check</th></tr></thead>
<tbody>
<tr><td>Maharashtra factory</td><td>Rule 68 of the Maharashtra Factories Rules, 1963 and DISH Circular 16 of 2020</td></tr>
<tr><td>Chemical factory in Maharashtra</td><td>Also paragraph 18 of DISH Circular 8 of 2020</td></tr>
<tr><td>Construction site in Maharashtra</td><td>Rule 67(b) of the Maharashtra BOCW Rules, 2007</td></tr>
<tr><td>Oil and gas installation</td><td>OISD-STD-105, Work Permit System (August 2023)</td></tr>
<tr><td>Dock work</td><td>Rule 41 of the OSH (Central) Rules, 2026</td></tr>
<tr><td>Sewers and septic tanks</td><td>Manual Scavengers Act, 2013 and its Rules</td></tr>
</tbody>
</table>
</div>
<p>The OSH Code, 2020 has been in force since 21 November 2025. It repealed the Factories Act, 1948 and the BOCW Act, 1996. Section 6 puts the general duty for a safe workplace and for training on the employer. Under section 143(3), earlier rules carry on where they don’t clash with the Code. Maharashtra’s new OSH rules were still in draft when this was written.</p>
<h3>What to check in your State</h3>
<ul>
<li>Which factory or OSH rules apply now, and whether your State has notified final rules under the Code</li>
<li>Any confined space circular from your State&rsquo;s inspectorate</li>
<li>The gas test limits and toxic exposure limits in force</li>
<li>Whether a permit and a competent person&rsquo;s certificate are required</li>
<li>The construction rules for confined spaces on your site</li>
</ul>
<h2>Diagnose first, then prescribe</h2>
<p>My rule is to diagnose 80% and prescribe 20%. Before you book a course or buy a gas monitor, walk the site and answer these.</p>
<ol>
<li>Do you have a list of every confined space, including the pits and tanks nobody thinks about?</li>
<li>Can the job be done from outside?</li>
<li>What was in the space, and what’s still connected to it?</li>
<li>Who tests the air, with which instrument, and when was it last bump tested and calibrated?</li>
<li>Who stands outside, and how do they raise help without going in?</li>
<li>How will you get an unconscious man out through that opening?</li>
</ol>
<h2>Worked example: what DISH asks of Maharashtra factories</h2>
<p>Circular 16 was issued on 8 June 2020, during the Covid lockdown, in addition to the Factories Act and the 1963 Rules. It calls its measures mandatory. In short:</p>
<ul>
<li><strong>A way out.</strong> A manhole or other effective means of egress. A rectangular or oval manhole needs a length of at least the person’s shoulder width plus 8 cm, and a width of 30 cm. A circular one needs a diameter of shoulder width plus 8 cm. Rule 68 says the same.</li>
<li><strong>Clear the space first.</strong> Take all practicable measures to bring gas, fume, vapour and dust within permissible limits.</li>
<li><strong>Test and certify.</strong> A competent person tests and gives a written certificate.</li>
<li><strong>Breathing apparatus and rope.</strong> A self-contained breathing apparatus and a safety belt on a rope held by someone outside. The circular says nobody may work without them.</li>
<li><strong>Air.</strong> Continuous fresh air or forced ventilation while anyone is inside.</li>
<li><strong>A ladder</strong> with hooks for emergency exit.</li>
<li><strong>Low voltage.</strong> No portable light or appliance above 24 volts. Where a flammable substance is likely, only flameproof lamps.</li>
<li><strong>Chemicals.</strong> A chemical resistant apron, gloves and suitable footwear where chemicals are likely.</li>
<li><strong>Sludge.</strong> As far as possible, remove it with sludge gear or a suction pump so nobody has to go in.</li>
<li><strong>Paper and people.</strong> An SOP, a <a href="/resources/safety-risk-assessment">risk assessment</a> for non-routine work, a work permit and a full time trained attendant outside.</li>
</ul>
<p>Chemical factories also need to keep a log book of every entry, with rescue, resuscitation and first aid arrangements ready.</p>
<h2>Gas test limits</h2>
<p><em>Worked example: Maharashtra. Check the limits your own State applies.</em></p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Test</th><th>Limit in Circular 16</th></tr></thead>
<tbody>
<tr><td>Oxygen</td><td>More than 19.5% and less than 23.5% by volume</td></tr>
<tr><td>Flammable gas</td><td>Below 10% of the lower explosive limit (LEL)</td></tr>
<tr><td>Toxic gas and vapour</td><td>Below the permissible exposure limit</td></tr>
<tr><td>Welding fumes</td><td>Below 5 mg/m³</td></tr>
</tbody>
</table>
</div>
<p>For toxic limits, the circular points to the Second Schedule of the Factories Act, 1948, which has since been repealed. Check what your current rules and safety data sheets give, use the stricter figure, and write it on the permit, gas by gas.</p>
<p>My advice is to test oxygen first, then flammables, then toxics, at the top, middle and bottom. Keep a monitor on the entrant throughout. A clean reading at 9 a.m. doesn’t promise clean air at 11. Never use pure oxygen to freshen a space.</p>
<p>Tanks and vessels can get very hot, too. See <a href="/resources/heat-stress-at-work-india">heat stress at work</a>.</p>
<h2>Permit and roles</h2>
<p><em>Worked example: Maharashtra. Check what your own State asks.</em></p>
<p>A permit is only as good as the checks behind it. This split of roles is good practice.</p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Role</th><th>What they must be able to do</th></tr></thead>
<tbody>
<tr><td>Permit issuer</td><td>Confirm isolation, testing, ventilation and rescue before signing</td></tr>
<tr><td>Competent person for gas testing</td><td>Use the instrument, read it correctly and certify</td></tr>
<tr><td>Entrant</td><td>Wear the equipment, know the alarms, get out without arguing</td></tr>
<tr><td>Attendant</td><td>Stay at the opening, keep count, keep contact, raise the alarm, never go in</td></tr>
<tr><td>Rescue team</td><td>Retrieve from outside, and enter only with breathing apparatus and a plan</td></tr>
</tbody>
</table>
</div>
<p>Hot work inside needs its own controls. Under OISD-STD-105 (clause 5.3), a confined space entry permit must be supplemented by a hot or cold work permit, depending on the work, unless a composite permit is used.</p>
<p>More on this in our guide to <a href="/resources/permit-to-work-loto">permit to work and LOTO</a>.</p>
<p>Tie this into your <a href="/safety-audits-management-systems">safety management system</a>, so isolation and permits don’t live in separate files.</p>
<h3>How long, how often and in what mode</h3>
<p>These hours are InSafety&rsquo;s recommended good practice, not a statutory minimum. I haven&rsquo;t found a general rule that fixes them. Oil and gas sites should check the training requirements in OISD-STD-105 first. Repeat training sooner after an incident, a change in the job or equipment, or when someone isn&rsquo;t following the procedure.</p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Course</th><th>First course and refresher</th><th>Mode</th></tr></thead>
<tbody>
<tr><td>Entrants and attendants, together</td><td>1 day, half of it practical, then half a day a year</td><td>On site</td></tr>
<tr><td>Supervisors and permit issuers</td><td>Half a day after the entrant course, then 3 hours a year</td><td>Theory can be online, gas test and permit exercise on site</td></tr>
</tbody>
</table>
</div>
<ul>
<li>Up to 20 people for theory, and 10 per instructor for practical work</li>
<li>You provide the practice space, gas detectors with valid calibration, ventilation, breathing apparatus, harnesses, tripod or winch, rescue kit and any other machine, equipment or asset used. InSafety doesn&rsquo;t supply or hire them</li>
<li>Your authorised people carry out the gas tests, issue the permit and control any entry during the practical, using your instruments. We coach and observe</li>
<li>Rescue team training is scoped after a site visit and run with a practical partner</li>
</ul>
<h2>Rescue</h2>
<p><em>Worked example: Maharashtra. Check what your own State asks.</em></p>
<p>Circular 16 asks for the rope, the ladder and the attendant. It doesn’t ask for a written rescue plan by name. I still wouldn’t let anyone enter without one.</p>
<p>I recommend a full body harness with a retrieval line, which goes further than the circular’s safety belt. For vertical entry, rig a tripod or davit with a winch before the man goes in. Plan to pull him out from outside. Entry rescue is the last resort, for trained people wearing breathing apparatus.</p>
<p>Check one thing on site. A manhole that meets the minimum may still be too tight for a man wearing a breathing apparatus set. Try it in a drill, not during an emergency. Where it won’t fit, stop and redesign the job or the opening.</p>
<p>Put confined space rescue into your <a href="/major-hazard-risk-studies#emergency-plan">on-site emergency plan</a>.</p>
<h2>Sewers and septic tanks</h2>
<p>This is a separate law, and a strict one. The Prohibition of Employment as Manual Scavengers and their Rehabilitation Act, 2013 bans hazardous cleaning of sewers and septic tanks. A first offence can bring up to two years in prison, a fine up to Rs 2 lakh, or both.</p>
<p>The 2013 Rules allow manual sewer cleaning only in limited exceptions, even with protective gear. In Balram Singh v Union of India (20 October 2023), the Supreme Court raised compensation for a sewer death to Rs 30 lakh. Use machines. Where an exception applies, follow the Rules in full. IS 11972:1987 covers safety precautions for entering a sewerage system.</p>
<h2>Confined space entry: common questions</h2>
<h3>What is a confined space?</h3>
<p>A tank, vessel, pit, chamber, silo or similar space where hazards to a person inside exist or can develop. ETP and STP tanks are included in DISH Maharashtra’s examples.</p>
<h3>What oxygen level is acceptable for entry?</h3>
<p>In Maharashtra, DISH Circular 16 of 2020 gives more than 19.5% and less than 23.5% by volume. Check the limit your own State applies.</p>
<h3>Is breathing apparatus needed if the gas test is clean?</h3>
<p>In Maharashtra factories, the circular asks for self-contained breathing apparatus and a belt with a rope for the person entering, as well as the test certificate.</p>
<h3>Is a work permit required?</h3>
<p>Yes, for Maharashtra factories. DISH Circular 16 of 2020 requires a work permit system for work inside a confined space.</p>
<h3>Can a worker be sent in to clean a septic tank?</h3>
<p>Hazardous cleaning is banned under the 2013 Act. Use mechanical desludging.</p>
<h2>Start with a list of your spaces</h2>
<p>Send us your confined space list, the jobs done inside them and your current permit. We’ll tell you what to fix first and who needs <a href="/safety-training-leadership">training</a>. <a href="#contact">Ask for a site review</a>.</p>
<p><em>This article is general guidance, current to December 2026. It isn’t legal advice. Check the notified text and your own approval conditions.</em></p>
      <BackToResources />
</article>

      <div id="contact" className={styles.contactAnchor}>
        <ContactFooter />
      </div>
    </>
  );
}
