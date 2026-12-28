// app/resources/fire-safety-training/page.js
import BackToResources from "../../../components/BackToResources";
import ContactFooter from "@/components/ContactFooter";
import styles from "./page.module.css";

const pageUrl = "https://www.insafetyservices.com/resources/fire-safety-training";
const pageTitle = "Fire Safety Training in India: Law & Site Checklist";
const pageDescription = "Fire safety training in India: who needs it, what it covers and how often to repeat it, plus Maharashtra law, drills, Form B and a 6-point checklist.";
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
      "headline": "Fire Safety Training in India: Law & Site Checklist",
      "description": "Fire safety training in India: who needs it, what it covers and how often to repeat it, plus Maharashtra law, drills, Form B and a 6-point checklist.",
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
        "@id": "https://www.insafetyservices.com/resources/fire-safety-training"
      },
      "url": "https://www.insafetyservices.com/resources/fire-safety-training"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is fire safety training mandatory in India?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Employers have a general duty under the OSH Code, 2020 to provide a safe workplace, and factory rules add specific duties. In Maharashtra, factories must run mock drills and have a trained officer for fire-fighting equipment. Check your state rules and your Fire Safety Approval for anything further."
          }
        },
        {
          "@type": "Question",
          "name": "How often should a factory in Maharashtra hold a fire drill?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Rule 73-ZD requires a mock drill at least once in six months, based on the factory's own hazards. The Inspector must be told the date and scenario within 15 days."
          }
        },
        {
          "@type": "Question",
          "name": "How often should fire safety training be repeated?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "I haven't found a general rule that fixes an interval for staff or warden training. I recommend an annual refresher, and earlier training after an incident, a failed drill, a change in layout or occupancy, or a change in someone's emergency role. Drills follow their own rule."
          }
        },
        {
          "@type": "Question",
          "name": "What fire training records should we keep?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Keep attendance, dates, duration, content, trainer details, assessment and practical results, certificates and refresher due dates. Keep drill records and equipment inspection and maintenance records alongside them."
          }
        },
        {
          "@type": "Question",
          "name": "What is Form B in Maharashtra fire safety?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It's a Licensed Agency's certificate, due every January and July, that fire prevention and life safety measures were kept in good working condition over the preceding six months."
          }
        },
        {
          "@type": "Question",
          "name": "Can any safety consultant issue Form B?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Only an agency licensed under the Maharashtra Fire Act can issue it."
          }
        },
        {
          "@type": "Question",
          "name": "Which Indian Standard covers fire extinguishers?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "IS 2190:2024 covers selection, installation and maintenance of portable and mobile first-aid fire extinguishers."
          }
        },
        {
          "@type": "Question",
          "name": "Is the National Building Code 2016 still valid?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "BIS withdrew it on 30 April 2026 and published SP 7:2026. Your state law or approval may still refer to the older code, so check what applies to your building."
          }
        }
      ]
    }
  ]
};

export default function FireSafetyArticle() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className={styles.article}>
<BackToResources />
<h1>Fire Safety Training in India: Legal Requirements, Diagnosis and Emergency Readiness</h1>
<p><em>By Chandarsingh Mehta, InSafety Services. Law checked on 24 December 2026.</em></p>
<p>A yearly extinguisher demo on the lawn is where most fire training starts and stops. People enjoy it. They put out a small tray fire in calm weather, with the right extinguisher already in their hand and someone coaching them.</p>
<p>A real fire doesn&rsquo;t wait for that. It starts behind a panel at 2 a.m., or in a scrap store nobody&rsquo;s walked into for a week, and the first questions aren&rsquo;t about extinguishers. Who noticed? Who raised the alarm? Can the night shift get out?</p>
<h2>Which fire safety law applies to your premises?</h2>
<p>It depends on what the premises are and where they are. The OSH Code, 2020 applies across India, but the rules under it, fire law, forms and authorities differ by State. Maharashtra is the worked example here. A factory can fall under more than one of these at once.</p>
<h3>Worked example: Maharashtra</h3>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Law</th><th>What it asks, in short</th></tr></thead>
<tbody>
<tr><td>Maharashtra Fire Prevention and Life Safety Measures Act, 2006 and Rules, 2009</td><td>Fire Safety Approval and fire protection measures for buildings listed in Schedule I, kept in working order, with certificates from a Licensed Agency</td></tr>
<tr><td>Maharashtra Factories Rules, 1963</td><td>Means of protection and escape (Rule 70), fire-fighting equipment and water (Rule 71-B), mock drills (Rule 73-ZD)</td></tr>
<tr><td>Occupational Safety, Health and Working Conditions Code, 2020</td><td>General employer duty to provide a safe workplace (section 6). In force since 21 November 2025</td></tr>
</tbody>
</table>
</div>
<p>The OSH Code replaced the Factories Act, 1948. Under section 143(3), earlier rules continue where they don&rsquo;t conflict with the Code. Maharashtra&rsquo;s new OSH rules were still in draft when this was written.</p>
<h3>What to check in your State</h3>
<ul>
<li>Which factory or OSH rules apply now, and whether your State has notified final rules under the Code</li>
<li>Your State&rsquo;s fire law, and which buildings need a fire approval or certificate</li>
<li>How often drills are required, and who must be told. Don&rsquo;t assume six months is enough</li>
<li>Which forms are filed, who may certify them and when</li>
<li>Which authority inspects: the factory inspectorate, the fire service or both</li>
</ul>
<h3>The National Building Code has been replaced. Your approval may not have caught up.</h3>
<p>BIS withdrew the National Building Code 2016 on 30 April 2026 and published the National Building Construction Standards 2026 (SP 7:2026). Fire and life safety moved to Part F, which describes itself as voluntary.</p>
<p>Maharashtra&rsquo;s Fire Act still refers to Part 4 of the National Building Code as a minimum. So don&rsquo;t swap editions on your own. Read your Fire Safety Approval, see what it names, and ask the fire authority where it&rsquo;s unclear.</p>
<p>Applying for a fire NOC, or renewing one? Read our guide to the <a href="/resources/fire-noc-national-building-code">fire NOC and fire safety certificate</a>.</p>
<h2>Diagnose first, then prescribe</h2>
<p>My rule is to diagnose 80% and prescribe 20%. Walk the site, on more than one shift, before anyone buys an extinguisher or books a course. Six questions will tell you most of what you need.</p>
<ol>
<li>What can burn? Include solvents, packaging, dust, oil-soaked lagging, scrap and battery charging areas.</li>
<li>What can ignite it? Loose electrical joints, hot work, smoking, hot surfaces, static.</li>
<li>Can people get out? Open the exit doors. Walk the route with the lights off if you safely can.</li>
<li>Who raises the alarm, and can everyone hear it over the machines?</li>
<li>Does the equipment work? Check the pump, hydrant pressure, detectors and extinguisher service records, not just whether they&rsquo;re on the wall.</li>
<li>Who is on each shift? Count contract workers, security guards, visitors and anyone who&rsquo;d need help to leave.</li>
</ol>
<p>The answers decide the training. A warehouse with one night guard and a solvent store don&rsquo;t need the same course.</p>
<p>Stored chemicals that could harm neighbours need more than a fire check. Start with a <a href="/resources/safety-risk-assessment">safety risk assessment</a>.</p>
<h2>Fire extinguishers and fixed systems</h2>
<p>For portable and mobile extinguishers, the Indian Standard is IS 2190:2024, which replaced the 2010 edition. It deals with selection, placing, inspection and maintenance. For automatic detection and alarm, it&rsquo;s IS 2189:2026, the fifth revision.</p>
<p>Factories have their own minimums too, and they differ by State. Here’s the Maharashtra example, so check your own State’s rule. Rule 71-B of the Maharashtra Factories Rules, 1963 asks for fire buckets, at least two of 9 litres for every 100 square metres of floor area and not fewer than four on each floor, along with other equipment depending on the risk. Where water can&rsquo;t be used, as with flammable liquids, the buckets hold dry sand or another inert material. The Chief Inspector can relax the bucket requirement in writing. Rule 71-B(9) requires a trained officer to be responsible for maintaining all fire-fighting equipment. Name that person, record their training and name a stand-in.</p>
<h3>Which extinguisher for which fire?</h3>
<p>Fire classes, ratings and distances below follow IS 2190:2024. The &ldquo;usual choice&rdquo; column is my shorthand. Check the rating marked on the extinguisher before you buy or use it.</p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Class and fuel</th><th>Usual choice</th><th>Maximum travel distance</th></tr></thead>
<tbody>
<tr><td>A: wood, paper, rubber, plastics</td><td>Water, foam or ABC powder with an A rating</td><td>20 m in light or moderate hazard, 15 m in high</td></tr>
<tr><td>B: flammable liquids</td><td>Foam, CO2, powder or clean agent with a B rating. Water-soluble liquids need alcohol-resistant or special foam</td><td>15 m, for spills and shallow liquid</td></tr>
<tr><td>C: flammable gases under pressure</td><td>Powder. Stop the gas supply first if you can</td><td>15 m</td></tr>
<tr><td>D: combustible metals</td><td>A Class D extinguisher made for that metal</td><td>20 m</td></tr>
<tr><td>F: cooking oils and fats</td><td>An extinguisher with a Class F rating</td><td>10 m</td></tr>
</tbody>
</table>
</div>
<p>IS 2190:2024 has no separate &ldquo;electrical&rdquo; class. Where live equipment could be involved, the extinguisher must be proved suitable for it and marked so. Don&rsquo;t use a CO2 extinguisher with a metal horn on live equipment.</p>
<h2>Fire drills and evacuation</h2>
<p><em>Worked example: Maharashtra. Check the drill rule in your own State.</em></p>
<p>Every factory in Maharashtra must run a mock drill at least once in six months, based on a probable emergency arising from its own hazards. The date and scenario must go to the Inspector within 15 days. That&rsquo;s Rule 73-ZD, added on 3 October 2025. Factories with exothermic reactions have a further drill requirement under Rule 73-ZC.</p>
<p>The rule sets a floor. A drill announced a week ahead, held at 11 a.m. on a dry day, tests very little. Try a shift change. Block one exit on paper and see where people go. Time it, do the headcount, and write down what failed with a name and date against each fix.</p>
<p><a href="/downloads/insafety-fire-drill-record-sheet.pdf" download>Download the fire drill record sheet (PDF, 2 pages)</a>. It&rsquo;s our good practice format, not a statutory form.</p>
<p>We <a href="/safety-training-leadership#drills">facilitate emergency drills</a> and help build the <a href="/major-hazard-risk-studies#emergency-plan">on-site emergency plan</a> they should be testing.</p>
<h2>Worked example: Maharashtra&rsquo;s Form A, Form B and fire audit</h2>
<p>Under the 2009 Rules, a Licensed Agency certifies compliance in Form A. It then certifies every January and July, in Form B, that the measures were kept in good repair and efficient condition over the preceding six months.</p>
<p>Larger risks carry two more duties under section 45 and the 2023 and 2025 amendments. The list includes:</p>
<ul>
<li>hotels, hospitals, business, mercantile and mixed occupancy buildings over 30 m high</li>
<li>residential buildings over 70 m</li>
<li>large oil and gas installations such as refineries and LPG bottling plants</li>
<li>industrial buildings of 30,000 square metres or more with moderate hazard activity, or 10,000 square metres or more with high hazard activity</li>
</ul>
<p>These need an automated continuous monitoring system on the fire-fighting systems, certified in Form A-1 and then every January and July in Form B-1. They also need a fire and life safety audit by a licensed auditor once in two years.</p>
<p>InSafety Services isn&rsquo;t a Licensed Agency and doesn&rsquo;t issue these certificates. We help you find the gaps before the agency or auditor arrives.</p>
<h2>What should fire safety training cover?</h2>
<p>Start with the job each person has in an emergency. This split is practical good practice, not a statutory table.</p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Who</th><th>What they need to be able to do</th></tr></thead>
<tbody>
<tr><td>Everyone, including contract workers</td><td>Raise the alarm, know two ways out, reach the assembly point, know when not to fight a fire</td></tr>
<tr><td>Fire wardens on each shift</td><td>Sweep their area, help those who need it, report the headcount</td></tr>
<tr><td>First responders</td><td>Use extinguishers and hose reels on small fires, and back off in time</td></tr>
<tr><td>Fire equipment officer</td><td>Inspect, maintain and keep records</td></tr>
<tr><td>Managers and supervisors</td><td>Take charge, call the fire brigade, control hot work and contractors</td></tr>
</tbody>
</table>
</div>
<h3>How long, how often and in what mode</h3>
<p>I haven&rsquo;t found a general rule or Indian Standard that fixes these hours for staff or wardens. Treat them as InSafety&rsquo;s recommended good practice, not a statutory minimum. Sector rules may ask for more.</p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Role</th><th>First course and refresher</th><th>Mode</th></tr></thead>
<tbody>
<tr><td>General staff and contract workers</td><td>2 to 3 hours, then 1 to 1.5 hours a year</td><td>Theory online, short practical on site</td></tr>
<tr><td>Fire wardens</td><td>4 to 6 hours, then 2 to 3 hours a year</td><td>Theory online, on-site practical a must</td></tr>
<tr><td>First responders</td><td>6 to 8 hours, then 3 to 4 hours a year</td><td>Practical on site only, theory can be online</td></tr>
<tr><td>Managers and supervisors</td><td>3 to 4 hours, then 2 hours a year</td><td>Blended</td></tr>
<tr><td>Fire equipment officer</td><td>6 to 8 hours, then 3 to 4 hours a year</td><td>Blended, with equipment inspection on site</td></tr>
</tbody>
</table>
</div>
<p>The fire equipment officer course doesn&rsquo;t qualify anyone to service extinguishers. For that, Annex C of IS 2190:2024 suggests at least 3 months on the job, a course of at least 32 hours with an examination, and a 4-hour refresher at least every 5 years.</p>
<p>Add drills to the hours. In a Maharashtra factory that means a mock drill at least once in six months. Repeat training sooner after an incident, a failed drill, a change in layout or occupancy, or a change in someone&rsquo;s emergency role.</p>
<h3>Online or on site?</h3>
<p>Use both. Online works for legal duties, fire behaviour, alarm response, evacuation principles, roles and record-keeping. On site is for extinguisher and hose reel practice, alarm familiarisation, the escape route walk, the assembly point, warden sweeps, roll call and equipment inspection. Wardens and first responders need that practical on your own equipment and layout.</p>
<h3>Certificate</h3>
<p>We issue an InSafety Services Certificate of Training Completion. It shows the participant&rsquo;s name and employer, training title, date, duration, mode, topics, practical completed, trainer, certificate number and recommended refresher date. It carries this line:</p>
<p><em>This certificate records participation in training. It is not a statutory certificate, Fire Safety Approval, Form A, Form B, or a certificate issued by a Licensed Agency under the Maharashtra Fire Prevention and Life Safety Measures Act.</em></p>
<h3>Records to keep</h3>
<ul>
<li>Attendance with names, departments, shifts and contractor status</li>
<li>Training date, duration, content and trainer</li>
<li>Assessment or competency results</li>
<li>Practical session record and the equipment used</li>
<li>Certificates issued and refresher due dates</li>
<li>Drill records: date, scenario, participants, evacuation time, roll call, gaps and corrective actions</li>
<li>Fire equipment inspection, testing and maintenance records</li>
<li>The trained officer responsible for fire-fighting equipment, and the stand-in</li>
<li>Contract workers&rsquo; training records, checked before they start</li>
</ul>
<p>Electrical faults are a common ignition source, so pair the training with an <a href="/electrical-safety-audit">electrical safety audit</a>. Permits for hot work, housekeeping and follow-up belong in your <a href="/safety-audits-management-systems">safety management system</a>.</p>
<h2>Fire safety: common questions</h2>
<h3>Is fire safety training mandatory in India?</h3>
<p>Employers have a general duty under the OSH Code, 2020 to provide a safe workplace, and factory rules add specific duties. In Maharashtra, factories must run mock drills and have a trained officer for fire-fighting equipment. Check your state rules and your Fire Safety Approval for anything further.</p>
<h3>How often should a factory in Maharashtra hold a fire drill?</h3>
<p>Rule 73-ZD requires a mock drill at least once in six months, based on the factory&rsquo;s own hazards. The Inspector must be told the date and scenario within 15 days.</p>
<h3>How often should fire safety training be repeated?</h3>
<p>I haven&rsquo;t found a general rule that fixes an interval for staff or warden training. I recommend an annual refresher, and earlier training after an incident, a failed drill, a change in layout or occupancy, or a change in someone&rsquo;s emergency role. Drills follow their own rule.</p>
<h3>What fire training records should we keep?</h3>
<p>Keep attendance, dates, duration, content, trainer details, assessment and practical results, certificates and refresher due dates. Keep drill records and equipment inspection and maintenance records alongside them.</p>
<h3>What is Form B in Maharashtra fire safety?</h3>
<p>It&rsquo;s a Licensed Agency&rsquo;s certificate, due every January and July, that fire prevention and life safety measures were kept in good working condition over the preceding six months.</p>
<h3>Can any safety consultant issue Form B?</h3>
<p>No. Only an agency licensed under the Maharashtra Fire Act can issue it.</p>
<h3>Which Indian Standard covers fire extinguishers?</h3>
<p>IS 2190:2024 covers selection, installation and maintenance of portable and mobile first-aid fire extinguishers.</p>
<h3>Is the National Building Code 2016 still valid?</h3>
<p>BIS withdrew it on 30 April 2026 and published SP 7:2026. Your state law or approval may still refer to the older code, so check what applies to your building.</p>
<h2>Start with a site walk</h2>
<p>Send us your occupancy type, floor area, shifts and the date of your last drill. We&rsquo;ll tell you what to look at first and which training your people need. <a href="#contact">Ask for a site walk</a>.</p>
<p><em>This article is general guidance, current to December 2026. It isn&rsquo;t legal advice. Check the notified text and your own approval conditions.</em></p>
      <BackToResources />
</article>

      <div id="contact" className={styles.contactAnchor}>
        <ContactFooter />
      </div>
    </>
  );
}
