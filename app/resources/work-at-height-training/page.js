// app/resources/work-at-height-training/page.js
import BackToResources from "../../../components/BackToResources";
import ContactFooter from "@/components/ContactFooter";
import styles from "./page.module.css";

const pageUrl = "https://www.insafetyservices.com/resources/work-at-height-training";
const pageTitle = "Work at Height Training in India: OSH Law & Checklist";
const pageDescription = "Work at height training in India: national law, Maharashtra as a worked example, fragile roof permits, rescue plans and a 6-point site checklist.";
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
      "headline": "Work at Height Training in India: OSH Law & Checklist",
      "description": "Work at height training in India: national law, Maharashtra as a worked example, fragile roof permits, rescue plans and a 6-point site checklist.",
      "datePublished": "2026-12-24",
      "dateModified": "2026-12-27",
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
        "@id": "https://www.insafetyservices.com/resources/work-at-height-training"
      },
      "url": "https://www.insafetyservices.com/resources/work-at-height-training"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "At what height is fall protection mandatory in India?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "There isn't one national figure you can lean on. The old Factories Act gave none and applied wherever a person was likely to fall. Construction rules set different heights for different items, and they vary by State. In Maharashtra factories, DISH Circular 15 of 2020 says fall protection is generally required from 4 feet, about 1.2 m."
          }
        },
        {
          "@type": "Question",
          "name": "Is a rescue plan mandatory for work at height in India?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "I haven't found a clause that asks for a written height rescue plan by that name. Maharashtra construction sites must provide equipment or means to save workers exposed to falls under Rule 69(6), and DISH Circular 15 of 2020 tells factories to prepare for emergency rescue. In practice, don't let anyone clip on until you know who'll get them down."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need a permit to work on a fragile roof in Maharashtra?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In a factory, yes. Rule 73F of the Maharashtra Factories Rules, 1963 asks for ladders, duck ladders or crawling boards, plus a permit to work each time."
          }
        },
        {
          "@type": "Question",
          "name": "Is a safety harness enough for work at height?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. A harness catches you after you've already fallen. It still needs a checked anchor, enough clear space below and someone ready to rescue you."
          }
        },
        {
          "@type": "Question",
          "name": "How long can a worker hang in a harness after a fall?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Don't count on any safe waiting time. UK HSE notes that most people can get close to fainting within an hour of hanging still, and one in five within 10 minutes."
          }
        },
        {
          "@type": "Question",
          "name": "Is IRATA certification mandatory in India?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not under the Acts and Rules cited in this article. It can still be required. The steel industry standard for chimney work, IPSS 1-11-036-20, calls for IRATA certified rope access personnel, and clients may write it into contracts."
          }
        }
      ]
    }
  ]
};

export default function WorkAtHeightArticle() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className={styles.article}>
<h1>Work at Height Training in India: Legal Requirements, Diagnosis and Fall Protection</h1>
<p><em>By Chandarsingh Mehta, InSafety Services. Law checked on 24 December 2026.</em></p>
<p>A lot of Work at Height training in India starts in the wrong place. Someone shows you how to wear a full-body harness, plays a fall video and hands out certificates. A fortnight later a contractor walks onto an asbestos sheet with no crawling board. Or he clips his lanyard at knee height, where it hasn&rsquo;t got room to work.</p>
<p>If you run a factory, a warehouse or a construction site, one more harness demo won&rsquo;t fix that. The job is to stop people falling, stay on the right side of the law and, if someone does end up hanging, get him down alive.</p>
<h2>What is work at height?</h2>
<p>Work at height (people also say working at height) is any job where you could fall from one level to another and get hurt. Roofs and scaffolds are the obvious ones. Don&rsquo;t forget tanker tops, racking, ladders, mobile platforms, pits and open floor hatches.</p>
<p>What usually goes wrong? Fragile roof sheets, unguarded edges, a scaffold somebody altered yesterday, an anchor nobody checked, tools dropping on the man below, or a live line that&rsquo;s closer than it looked.</p>
<h2>Factory or construction site: which rules apply?</h2>
<p>The OSH Code, 2020 applies across India, but the rules under it, circulars, forms and authorities differ by State. Maharashtra is the worked example here.</p>
<p>The Occupational Safety, Health and Working Conditions (OSH) Code, 2020 has been in force since 21 November 2025. It repealed the Factories Act, 1948 and the Building and Other Construction Workers (BOCW) Act, 1996. Under Section 6(2)(c), information, instruction, training and supervision are the employer&rsquo;s job.</p>
<p>Central sphere establishments now have the OSH (Central) Rules, 2026. State sphere sites need to check whether their State has notified final OSH Rules. Until it does, the earlier State rules carry on under Section 143(3), as long as they don&rsquo;t clash with the Code.</p>
<p>One trap catches good sites. The Code&rsquo;s definition of construction work leaves out work related to a factory or mine. So a roof replacement inside a running plant may sit under factory duties, not BOCW rules. Settle that before the contractor arrives.</p>
<h3>What to check in your State</h3>
<ul>
<li>Which factory or OSH rules apply now, and whether your State has notified final rules under the Code</li>
<li>The construction safety rules that apply to your site</li>
<li>Any height threshold or circular from your State&rsquo;s inspectorate</li>
<li>Whether fragile roof work needs a permit</li>
<li>What rescue arrangements the rules ask for</li>
</ul>
<h2>At what height is fall protection mandatory?</h2>
<p><em>Worked example: Maharashtra. Check what your own State asks.</em></p>
<p>People want one number. I can&rsquo;t give you an honest one.</p>
<p>The old Factories Act, in Section 32(c), named no height at all. If you were likely to fall, you had to be protected. Construction rules give different figures for different things. In Maharashtra, for example, Rule 109(b) says a runway or ramp more than 3 m up needs a guardrail at least 1 m high on its open sides.</p>
<p>Maharashtra factories do have a figure to work to. <a href="https://mahadish.in/media/post_image/Circular-15-2020.pdf">DISH Circular 15 of 2020</a> says that in general, fall protection is required for any height change of 4 feet or more. That&rsquo;s about 1.2 m. The circular calls its measures suggested while directing factories to follow them, so it isn&rsquo;t a rule under the Factories Rules. I still wouldn&rsquo;t start a factory permit any higher.</p>
<p>Got people working above this height? See our <a href="/safety-training-leadership#height">work at height training</a>.</p>
<p>Plenty of companies elsewhere start at 1.8 m, close to the US OSHA construction figure of 6 feet. Call that a company rule. A 1.5 m fall onto rebar can still kill, so look at what&rsquo;s underneath.</p>
<h2>Diagnose first (80%), then prescribe (20%)</h2>
<p>Training can&rsquo;t repair bad access or conjure up an anchor. Spend 80% of your effort understanding the job and the site. The other 20%, the training and the kit, gets much easier to choose and to enforce.</p>
<h3>Work at height checklist: 6 questions before anyone climbs</h3>
<ol>
<li>Can we do this from the ground? Move the valve, use an extendable pole, build the duct on the floor or lower the light fitting.</li>
<li>What&rsquo;s on the way there? Look for fragile sheets, open edges and floor openings along the whole route.</li>
<li>What&rsquo;s the anchor, and who checked it? A cable tray or a thin GI pipe isn&rsquo;t one.</li>
<li>Is there enough room to fall? A 1.8 m lanyard with an energy absorber can need about 6 m of clear space below the anchor. Go by the manufacturer&rsquo;s figure.</li>
<li>If he&rsquo;s left hanging, who gets him down, with what, and how fast? Ringing the fire brigade isn&rsquo;t a plan.</li>
<li>Is he medically fit, and trained for this job on this equipment? Knowing a fixed scaffold doesn&rsquo;t make anyone safe on a scissor lift.</li>
</ol>
<p>These questions sit inside a wider <a href="/resources/safety-risk-assessment">safety risk assessment</a> of the job.</p>
<h2>Fall protection: eliminate, restrain, then arrest</h2>
<p>This order is accepted good practice. You won&rsquo;t find it worded this way in an Indian statute.</p>
<p>First try to remove the climb. If you can&rsquo;t, keep the person away from the edge with a guardrail, a proper platform or a travel restraint. Fall arrest, meaning a full-body harness with an energy-absorbing lanyard or a self-retracting lifeline, comes last.</p>
<p>If your routine maintenance depends on harnesses, I&rsquo;d ask what&rsquo;s missing from the plant.</p>
<h2>Fragile roof work permit in factories</h2>
<p><em>Worked example: Maharashtra.</em></p>
<p>Plant height work is mostly maintenance, utility repairs, racking checks and roof cleaning. The roof is where I&rsquo;d look first. Old cement sheets, plastic skylights and rusted metal can look perfectly solid.</p>
<p>In Maharashtra, Rule 73F of the Maharashtra Factories Rules, 1963 deals with this. You need suitable ladders, duck ladders or crawling boards, properly supported, and a permit to work every time. Other States have their own wording, so check yours.</p>
<p>I&rsquo;d also put a warning board at every roof access, cover or barricade the skylights, and write the crawling boards and lifeline route into the permit itself.</p>
<p>More on this in our guide to <a href="/resources/permit-to-work-loto">permit to work and LOTO</a>.</p>
<h2>Work at height on construction sites</h2>
<p><em>Worked example: Maharashtra. Check what your own State asks.</em></p>
<p>Sites change daily. A new slab means a new edge, and one trade&rsquo;s small change to a scaffold becomes the next trade&rsquo;s problem. These are worth knowing from the Maharashtra BOCW Rules, 2007:</p>
<ul>
<li>Rule 68: buildings that will be 15 m or taller need overhead protection around the edge, at least 2 m wide.</li>
<li>Rule 69(5) to (7): cover or guard openings, provide means to save workers exposed to falls, and put up safety nets where people or material could fall.</li>
<li>Rules 205 and 206: safety belts, life lines and safety nets must meet national standards. Belts and life lines are inspected before each use.</li>
<li>Rule 216: nobody erects, alters or dismantles a scaffold without a responsible person supervising.</li>
<li>Rule 217(b): a part-dismantled scaffold that can&rsquo;t be used needs a warning notice in Marathi, Hindi and the language most workers understand.</li>
<li>Rule 219(c): display the safe working load and the number of workers allowed in each scaffold bay.</li>
<li>Rule 223: guardrails and toe boards on every open side of a working platform.</li>
<li>Rule 227: a tower scaffold can&rsquo;t be taller than eight times its smaller base dimension, and it&rsquo;s lashed to a structure before use.</li>
</ul>
<p>Outside Maharashtra, use your own State&rsquo;s rules. Green and red scaffold tags help a worker decide quickly, but a tag is only as good as the inspection behind it. Check for overhead power lines too, and bring temporary supplies into your <a href="/electrical-safety-audit">electrical safety audit</a>.</p>
<h2>Rescue plan for work at height</h2>
<p><em>Worked example: Maharashtra. Check what your own State asks.</em></p>
<p>A harness that holds has done half the job. The man is still hanging there, and he can faint. You&rsquo;ll hear this called suspension trauma. UK HSE&rsquo;s review says most people can get close to fainting within an hour, and one in five within 10 minutes.</p>
<p>Is a rescue plan required by law? I haven&rsquo;t found a clause that asks for a written height rescue plan by name. For factories, <a href="https://mahadish.in/media/post_image/Circular-15-2020.pdf">DISH Circular 15 of 2020</a> does say to make preparations for emergency evacuations and rescues. Rule 69(6) does require equipment or means to save construction workers exposed to falls in Maharashtra, and Section 6 of the OSH Code puts a general duty on every employer. I wouldn&rsquo;t defend a site that had nothing ready.</p>
<p>DISH&rsquo;s website also carries <a href="https://mahadish.in/media/post_image/Factories_standard.pdf">draft factory standards under Section 18 of the OSH Code</a>. They say means of rescue after a fall shall be made available, and ask for an external or in-house rescue system for anyone using fall arrest. I haven&rsquo;t found a gazette notification for them, so don&rsquo;t quote them as law yet. I&rsquo;d build to them anyway.</p>
<p>Before work starts, decide how you&rsquo;ll reach or lower him. That could be a rescue kit, a tripod or a MEWP, with people who&rsquo;ve actually practised. Give workers suspension relief straps. Once he&rsquo;s down, give normal first aid; UK HSE advises no special positioning for suspension cases. Name the route to medical help.</p>
<p>Height rescue should also be a scenario in your <a href="/major-hazard-risk-studies#emergency-plan">on-site emergency planning</a>.</p>
<h2>IRATA rope access and rescue</h2>
<p>On chimneys, silos, tall tanks and building faces, getting a scaffold or MEWP to the casualty can be slow or impossible. In my experience, that&rsquo;s where an IRATA rope access team is at its strongest, because rescue is part of how they plan the job.</p>
<p>IRATA International publishes a Code of Practice and a training and certification scheme with three technician levels. Work is done on two ropes, each backing up the other, and member companies must have a Level 3 technician supervising. Annex R of the code covers rescue planning, whether the work team does the rescue or a dedicated team on site.</p>
<p>Steel plants are a different case. The Ministry of Steel&rsquo;s safety guideline on working at height (SG/02) says only agencies following IRATA rope access guidelines are to be engaged. It calls itself a minimum, not a replacement for law. The steel industry standard for chimney work, <a href="https://sail.co.in/sites/default/files/ipss/2020-06/1-11-036-20.pdf">IPSS 1-11-036-20</a>, goes further. Rope access vendors must have IRATA certified Level 1, 2 and 3 people on the ropes, with a Level 3 supervising every site.</p>
<p>It isn&rsquo;t the answer to every fall. If a MEWP can reach him quickly and safely, use it. And a harness course doesn&rsquo;t qualify anyone for rope access, so ask to see the company&rsquo;s membership and each technician&rsquo;s current card.</p>
<p><em>Disclosure: I also advise a rope access company.</em></p>
<h2>Fall protection equipment and Indian Standards</h2>
<p>For harnesses, look for IS 3521 (Part 1):2021. Lanyards and energy absorbers fall under Part 2, and self-retracting lifelines under Part 3. EN 361, EN 355 and EN 360 are the usual European equivalents.</p>
<p>Openings, open edges and guardrails are covered by IS 4912:2024. For scaffolds and ladders, see IS 3696 Parts 1 and 2. Helmets should meet IS 2925 and be worn with a chin strap.</p>
<p>Check webbing, stitching and metal fittings before use. A MEWP needs firm, level ground and a trained operator. On a boom lift, wear a full-body harness with a short lanyard, adjusted so you can&rsquo;t be thrown out or climb over the guardrail, and clip it to the maker&rsquo;s anchor in the platform. Don&rsquo;t assume that anchor will take a fall. Many are for restraint only, so check the marking and the manual. A restraint lanyard won&rsquo;t arrest a fall either. On a scissor lift the guardrails normally do the job, unless the manual or your risk assessment says otherwise. Where outriggers are fitted, set them as the maker&rsquo;s manual says before you go up. Part-deployed is out, unless the machine is designed and rated for it.</p>
<h2>Who needs what work at height training?</h2>
<p>Don&rsquo;t put the plant head and the contract painter in the same session. This split is my suggestion, not a statutory table.</p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Who</th><th>What they need</th><th>How to teach it</th></tr></thead>
<tbody>
<tr><td>Workers and contractors</td><td>Spotting hazards, fitting the harness, anchors, clear fall space, ladders, when to stop work</td><td>On site, hands-on, in their language</td></tr>
<tr><td>Permit issuers and supervisors</td><td>The 6 questions, anchor and roof permit checks, fitness</td><td>Walk the site with them</td></tr>
<tr><td>Scaffolders and MEWP operators</td><td>Erecting or operating, inspection, tagging, load limits</td><td>Practical competency training on their equipment</td></tr>
<tr><td>Rescue team</td><td>Suspension risk, rescue kit, lowering a casualty</td><td>Live drills</td></tr>
<tr><td>Plant heads and EHS leads</td><td>Duties under the OSH Code, contractor control, designing the climb out</td><td>Short briefing and a site risk review</td></tr>
</tbody>
</table>
</div>
<h3>How long, how often and in what mode</h3>
<p>These hours are InSafety&rsquo;s recommended good practice, not a statutory minimum. I haven&rsquo;t found a general rule that fixes them. Repeat training sooner after an incident, a change in the job or equipment, or when someone isn&rsquo;t following the procedure.</p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Course</th><th>First course and refresher</th><th>Mode</th></tr></thead>
<tbody>
<tr><td>Workers</td><td>1 day, half of it practical, then half a day a year</td><td>On site</td></tr>
<tr><td>Supervisors and permit issuers</td><td>Half a day after the worker course, then 3 hours a year</td><td>Theory can be online, permit exercise on site</td></tr>
</tbody>
</table>
</div>
<ul>
<li>Up to 20 people for theory, and 10 per instructor for practical work</li>
<li>You provide the access structure, harnesses, lanyards, anchors, ladders, scaffolds, MEWPs, rescue kit and any other machine, equipment or asset used. InSafety doesn&rsquo;t supply or hire them</li>
<li>Your competent people confirm that the equipment and practice area are inspected and safe to use. If they aren&rsquo;t, the practical waits</li>
<li>Rescue team training is scoped after a site visit and run with a practical partner</li>
<li>IRATA rope access certification is separate and isn&rsquo;t covered by these courses</li>
</ul>
<h2>Work at height: common questions</h2>
<h3>At what height is fall protection mandatory in India?</h3>
<p>There isn&rsquo;t one national figure you can lean on. The old Factories Act gave none and applied wherever a person was likely to fall. Construction rules set different heights for different items, and they vary by State. In Maharashtra factories, DISH Circular 15 of 2020 says fall protection is generally required from 4 feet, about 1.2 m.</p>
<h3>Is a rescue plan mandatory for work at height in India?</h3>
<p>I haven&rsquo;t found a clause that asks for a written height rescue plan by that name. Maharashtra construction sites must provide equipment or means to save workers exposed to falls under Rule 69(6), and DISH Circular 15 of 2020 tells factories to prepare for emergency rescue. In practice, don&rsquo;t let anyone clip on until you know who&rsquo;ll get them down.</p>
<h3>Do I need a permit to work on a fragile roof in Maharashtra?</h3>
<p>In a factory, yes. Rule 73F of the Maharashtra Factories Rules, 1963 asks for ladders, duck ladders or crawling boards, plus a permit to work each time.</p>
<h3>Is a safety harness enough for work at height?</h3>
<p>No. A harness catches you after you&rsquo;ve already fallen. It still needs a checked anchor, enough clear space below and someone ready to rescue you.</p>
<h3>How long can a worker hang in a harness after a fall?</h3>
<p>Don&rsquo;t count on any safe waiting time. UK HSE notes that most people can get close to fainting within an hour of hanging still, and one in five within 10 minutes.</p>
<h3>Is IRATA certification mandatory in India?</h3>
<p>Not under the Acts and Rules cited in this article. It can still be required. The steel industry standard for chimney work, IPSS 1-11-036-20, calls for IRATA certified rope access personnel, and clients may write it into contracts.</p>
<h2>Want your height work looked at?</h2>
<p>Start with your own roofs, racks and scaffolds. At InSafety Services we diagnose the site first, then build the training around what we find.</p>
<p>Have a look at our <a href="/safety-training-leadership#height">safety training programmes</a> and <a href="/safety-audits-management-systems">safety audits</a>, or <a href="#contact">ask for a site review</a>.</p>
<p><em>This article is general guidance, current to December 2026. It isn&rsquo;t legal advice. Check the notified text for your site.</em></p>
      <BackToResources />
</article>

      <div id="contact" className={styles.contactAnchor}>
        <ContactFooter />
      </div>
    </>
  );
}
