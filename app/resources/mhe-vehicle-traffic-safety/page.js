// app/resources/mhe-vehicle-traffic-safety/page.js
import BackToResources from "../../../components/BackToResources";
import ContactFooter from "@/components/ContactFooter";
import styles from "./page.module.css";

const pageUrl = "https://www.insafetyservices.com/resources/mhe-vehicle-traffic-safety";
const pageTitle = "MHE and Vehicle Traffic Safety in Plants and Warehouses";
const pageDescription = "How to diagnose MHE and vehicle traffic risk in plants, warehouses and yards in India: what the law asks, site checks and layout fixes in order.";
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
      "headline": "MHE and Vehicle Traffic Safety in Plants and Warehouses",
      "description": "How to diagnose MHE and vehicle traffic risk in plants, warehouses and yards in India: what the law asks, site checks and layout fixes in order.",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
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
        "@id": "https://www.insafetyservices.com/resources/mhe-vehicle-traffic-safety"
      },
      "url": "https://www.insafetyservices.com/resources/mhe-vehicle-traffic-safety"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is forklift training mandatory in India?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Section 6 of the OSH Code puts duties on employers, including training in factories and docks. Maharashtra’s Rule 64(8) requires trained drivers of lifting machines but doesn’t name forklifts. I recommend training every operator."
          }
        },
        {
          "@type": "Question",
          "name": "Do these duties apply to a warehouse?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, if it meets the thresholds. A warehouse doing packing or cold storage may be a factory. Others with 10 or more workers are generally establishments under the Code."
          }
        },
        {
          "@type": "Question",
          "name": "Must pedestrian and vehicle routes be separated?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Central Rule 45(iii) says so where the Central Rules apply. Elsewhere, check your State rules. I recommend separation wherever the layout allows it."
          }
        },
        {
          "@type": "Question",
          "name": "Does the Motor Vehicles Act apply inside a yard or depot?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on the place and the vehicle. The 2026 Supreme Court ruling concerned an inland container depot and a reach stacker, so don’t stretch it to every site."
          }
        }
      ]
    }
  ]
};

export default function SiteTrafficArticle() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className={styles.article}>
<BackToResources />
<h1>MHE and Vehicle Traffic Safety in Plants and Warehouses: Legal Requirements, Diagnosis and Layout Fixes</h1>
<p><em>By Chandarsingh Mehta, InSafety Services. Law checked on 25 December 2026.</em></p>
<p>It&rsquo;s ten minutes to shift change. A truck is reversing into the dispatch bay, and a man with his tiffin in hand cuts behind it. He knows there&rsquo;s a marked walkway. It goes the long way round.</p>
<p>He&rsquo;ll probably make it, as he did yesterday. That&rsquo;s the trouble.</p>
<p>This applies to plant roads and shop floors, and just as much to warehouses, yards, ports and distribution centres.</p>
<h2>Which law applies to your site?</h2>
<p>It depends on what the site is. The OSH Code, 2020 applies across India, but the rules under it and the authorities differ by State. Maharashtra is the worked example here.</p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Site</th><th>When it&rsquo;s covered</th></tr></thead>
<tbody>
<tr><td>Factory</td><td>20 or more workers with power, 40 or more without</td></tr>
<tr><td>Warehouse doing packing or cold storage</td><td>A factory at the same numbers, because both count as manufacturing process</td></tr>
<tr><td>Other establishment</td><td>10 or more workers, with limited exceptions below that</td></tr>
<tr><td>Port and dock work</td><td>No minimum number of workers</td></tr>
</tbody>
</table>
</div>
<p>Every employer covered must keep the workplace free of hazards likely to cause injury, and keep the working environment safe so far as reasonably practicable (section 6(1)(a) and (d)). Factories and docks, among others, have further duties on safe transport of articles and safe access and egress (section 6(2)(b) and (d)).</p>
<p>The Central OSH Rules, 2026 go further in Rule 45(iii). Vehicle and pedestrian paths are to be separated with barriers in distinctive colours, and vehicle deployment managed to avoid overcrowding. For a factory the State is the appropriate Government, so treat this as the Centre&rsquo;s benchmark unless the Central Rules apply to your site.</p>
<h3>Worked example: Maharashtra</h3>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Law</th><th>What it means for site traffic</th></tr></thead>
<tbody>
<tr><td>OSH Code, 2020</td><td>General duties under section 6</td></tr>
<tr><td>Maharashtra Factories Rules, 1963, Rule 64(8)</td><td>Drivers of lifting machines, and signallers to them, must be at least 18 and trained. The rule doesn&rsquo;t name forklifts</td></tr>
<tr><td>Draft Maharashtra OSH (Factories and Other Ports) Rules, 2026</td><td>Not final. I haven&rsquo;t found an internal transport clause. Collision or overturning of transport equipment is listed as a reportable occurrence</td></tr>
</tbody>
</table>
</div>
<p>Under section 143(3), earlier rules continue where they don&rsquo;t conflict with the Code.</p>
<h3>What to check in your State</h3>
<ul>
<li>Which factory or OSH rules apply now, and whether final rules are notified</li>
<li>Any rule or inspectorate circular on lifting machine drivers or vehicles</li>
<li>Which authority inspects your site</li>
</ul>
<h3>Ports, inland depots and yards</h3>
<p>At major ports, the Dock Workers (Safety, Health and Welfare) Regulations, 1990 continue under section 143(3), so far as they don&rsquo;t conflict with the Code. New Dock Work Regulations were published in draft in February 2026. The 1990 text asks for:</p>
<ul>
<li>weekly inspection of trucks and other equipment, with dangerously defective ones taken out at once (Regulation 57(2))</li>
<li>safe gangways for workers loading and unloading vehicles (Regulation 57(5))</li>
<li>no unauthorised riders, and driving under a signaller&rsquo;s direction unless the driver&rsquo;s view is clear (Regulation 57(8))</li>
<li>brakes and automatic power cut-off on forklifts and electric trucks, overhead guards on forklifts and marked gross weight (Regulation 59)</li>
<li>operators over 18 who are competent and reliable (Regulation 63)</li>
</ul>
<p>These Regulations don&rsquo;t cover other ports, inland depots or container freight stations.</p>
<p>In July 2026 the Supreme Court held that internal roads of an inland container depot aren&rsquo;t a &ldquo;public place&rdquo; under the Motor Vehicles Act, and that a reach stacker working there isn&rsquo;t a motor vehicle (<em>Container Corporation of India v. Rishi Ranjan Mishra</em>, 2026 INSC 763). It added that this shouldn&rsquo;t restrict a claim where a regular road vehicle taken inside causes an accident.</p>
<h2>Diagnose first, then prescribe</h2>
<p>My rule is 80% diagnosis, 20% prescription. Before anyone paints a line, watch the site.</p>
<ul>
<li><strong>Map it.</strong> Draw where people, MHE and trucks actually go, which may not match the layout drawing.</li>
<li><strong>Count it.</strong> Take movements hour by hour, including shift change and loading peaks.</li>
<li><strong>Rank the crossings.</strong> Mark each place where people and vehicles meet, then order them by how often and how badly it could go wrong.</li>
<li><strong>Walk the weak spots.</strong> Check reversing points, blind corners, speed, floor condition and lighting, after dark too.</li>
<li><strong>Ask.</strong> Drivers and walkers know why the marked route isn&rsquo;t used. It may be a locked door, a far canteen or a pallet parked on the walkway.</li>
</ul>
<h2>Six-point site checklist</h2>
<ol>
<li>Do you know where people really walk?</li>
<li>Have you counted movements in your busiest hour?</li>
<li>Are crossing points marked and ranked?</li>
<li>Where do vehicles reverse, and do they need to?</li>
<li>Can driver and walker see each other at every corner, day and night?</li>
<li>Have you asked why the shortcut gets used?</li>
</ol>
<p>Crossing points are one part of your site&rsquo;s <a href="/resources/safety-risk-assessment">safety risk assessment</a>.</p>
<h2>Fix the layout, in this order</h2>
<p>This order is my recommendation. HSE&rsquo;s <a href="https://www.hse.gov.uk/pubns/books/hsg136.htm">HSG136</a> is useful UK guidance on workplace transport, but it isn&rsquo;t Indian law.</p>
<ol>
<li><strong>Remove the movement.</strong> Can the material arrive closer to where it&rsquo;s used? Can the time office move so people don&rsquo;t cross the bay?</li>
<li><strong>Separate.</strong> Barriers, separate doors, raised walkways. Paint alone won&rsquo;t stop a truck.</li>
<li><strong>Control.</strong> One-way loops, fixed crossings with stop points, waiting areas for drivers, set loading slots.</li>
<li><strong>Warn and train.</strong> Mirrors, lights, alarms, induction and refreshers. They matter, but don&rsquo;t start here.</li>
</ol>
<p>We can help with a <a href="/workplace-transport-fleet-safety#tmp">site traffic management plan</a>, <a href="/workplace-transport-fleet-safety#pedestrian">pedestrian segregation</a> and <a href="/workplace-transport-fleet-safety#loading-bay">loading bay safety</a>. For what happens on public roads, see <a href="/resources/defensive-driving-training">defensive driving training</a>.</p>
<h2>Operator competence and daily truck checks</h2>
<p><em>Worked example: Maharashtra. Check what your own State asks.</em></p>
<p>Rule 64(8) asks for trained adult drivers of lifting machines. I haven&rsquo;t found a DISH circular saying a forklift is one. Don&rsquo;t let that stop you. Factories and docks also owe information, instruction, training and supervision under section 6(2)(c).</p>
<p>I recommend forklift safety training for every operator on the truck type and the site they&rsquo;ll work on, supervised practice before solo driving, and a check of brakes, steering, horn, lights, forks, mast and tyres before each shift. <a href="https://www.hse.gov.uk/pubns/books/l117.htm">L117</a> is HSE&rsquo;s UK code and guidance for lift truck operator training. Your organisation provides the trucks and the practice area.</p>
<h2>Site traffic: common questions</h2>
<h3>Is forklift training mandatory in India?</h3>
<p>Section 6 of the OSH Code puts duties on employers, including training in factories and docks. Maharashtra&rsquo;s Rule 64(8) requires trained drivers of lifting machines but doesn&rsquo;t name forklifts. I recommend training every operator.</p>
<h3>Do these duties apply to a warehouse?</h3>
<p>Yes, if it meets the thresholds. A warehouse doing packing or cold storage may be a factory. Others with 10 or more workers are generally establishments under the Code.</p>
<h3>Must pedestrian and vehicle routes be separated?</h3>
<p>Central Rule 45(iii) says so where the Central Rules apply. Elsewhere, check your State rules. I recommend separation wherever the layout allows it.</p>
<h3>Does the Motor Vehicles Act apply inside a yard or depot?</h3>
<p>It depends on the place and the vehicle. The 2026 Supreme Court ruling concerned an inland container depot and a reach stacker, so don&rsquo;t stretch it to every site.</p>
<h2>Start with a site walk</h2>
<p>Send us your site layout, shift timings, vehicle types and busiest loading hours. We&rsquo;ll tell you which crossings to look at first. <a href="#contact">Ask for a site walk</a>.</p>
<p><em>This article is general guidance, current to December 2026. It isn&rsquo;t legal advice. Check the notified text for your site.</em></p>
      <BackToResources />
</article>

      <div id="contact" className={styles.contactAnchor}>
        <ContactFooter />
      </div>
    </>
  );
}
