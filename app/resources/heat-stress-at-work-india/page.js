// app/resources/heat-stress-at-work-india/page.js
import ContactFooter from "@/components/ContactFooter";
import styles from "./page.module.css";

const pageUrl = "https://www.insafetyservices.com/resources/heat-stress-at-work-india";
const pageTitle = "Heat Stress at Work in India: Law, WBGT and Site Checks";
const pageDescription = "Heat stress law in India, WBGT, and the workers nobody is watching. Practical fixes for hot sites, and six questions to ask about your own.";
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
      "headline": "Heat Stress at Work in India: Law, WBGT and Site Checks",
      "description": "Heat stress law in India, WBGT, and the workers nobody is watching. Practical fixes for hot sites, and six questions to ask about your own.",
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
        "@id": "https://www.insafetyservices.com/resources/heat-stress-at-work-india"
      },
      "url": "https://www.insafetyservices.com/resources/heat-stress-at-work-india"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is there a legal temperature limit for workplaces in India?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "I haven't found a single national temperature or WBGT limit. Some State factory rules set their own. Maharashtra's 1963 rule sets wet-bulb ceilings for work-rooms. I haven't found a wet-bulb limit in Gujarat's 2025 OSH Rules as published. Check the rules for your State and your kind of establishment."
          }
        },
        {
          "@type": "Question",
          "name": "Is WBGT monitoring mandatory?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "I haven't found a rule that names WBGT as mandatory for factories. You still have to keep the workplace free from hazards likely to cause injury or disease, and WBGT is the recognised way to show you've looked at heat properly."
          }
        },
        {
          "@type": "Question",
          "name": "Who is responsible for contract workers in the heat?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Section 53 of the OSH Code puts the welfare facilities under sections 23 and 24 on the principal employer. How far that reaches for working temperature is a question for your lawyer. On site, agree in writing who measures, who provides water and rest, and who records an incident."
          }
        },
        {
          "@type": "Question",
          "name": "When should work stop because of heat?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "I haven't found one number that applies across India. Follow any State order in force for the season, and your own trigger based on WBGT and workload. If someone is confused or has collapsed, stop, treat it as an emergency and call 108."
          }
        }
      ]
    }
  ]
};

export default function HeatStressArticle() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className={styles.article}>
<h1>Heat Stress at Work in India: The Law, WBGT and What to Check</h1>
<p><em>By Chandarsingh Mehta, InSafety Services. Law checked on 25 December 2026.</em></p>
<p>An EOT crane operator sits above a ladle of molten steel. The heat rises to him, and he can&rsquo;t walk away with that load on the hook. If he blacks out, what happens to the ladle?</p>
<p>A bar bender is tying rebar on an open deck at 2 pm in May. A cook stands between the range and the fryer with a weak exhaust. An electrician racks a breaker in an arc-flash suit inside a closed substation.</p>
<p>No two of these sites look alike. The body has the same problem in all of them.</p>
<h2>What does the law say about heat at work?</h2>
<p>The <a href="https://labour.maharashtra.gov.in/sites/default/files/2026-04/the-occupational-safety-health-and-working-conditions-code-2020.pdf">OSH Code, 2020</a> gives you two duties to start from. Under section 6, the employer must keep the workplace free from hazards likely to cause injury or occupational disease. Under section 23, the employer is responsible for health and working conditions as prescribed by the Central Government, and ventilation, temperature and humidity are on that list.</p>
<p>I haven&rsquo;t found a national WBGT limit. The Central OSH Rules, 2026 apply where the Centre is the appropriate government, and for most private factories that&rsquo;s the State. Under section 143(3), earlier rules continue where they don&rsquo;t conflict with the Code. So the answer depends on your State.</p>
<p>In April 2026 the Union Labour Ministry also <a href="https://www.newsonair.gov.in/government-issues-nationwide-heatwave-advisory-to-safeguard-workers-from-rising-temperatures/">advised States</a> on drinking water, rest areas and cooling at workplaces.</p>
<h3>What a written limit looks like: Maharashtra</h3>
<p><a href="https://mahadish.in/media/post_image/The%20Maharashtra%20Factories%20Rules,%201963%20-%20As%20on%2001_09_2025.pdf">Rule 22-A of the Maharashtra Factories Rules, 1963</a> says the wet-bulb temperature in a work-room, measured 1.5 metres above the floor, shall not exceed 30&deg;C, with air movement of at least 30 metres a minute. The ceiling gets tighter as the dry-bulb reading rises:</p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Dry-bulb reading</th><th>Highest wet-bulb allowed</th></tr></thead>
<tbody>
<tr><td>30 to 34&deg;C</td><td>29&deg;C</td></tr>
<tr><td>35 to 39&deg;C</td><td>28.5&deg;C</td></tr>
<tr><td>40 to 44&deg;C</td><td>28&deg;C</td></tr>
<tr><td>45 to 47&deg;C</td><td>27.5&deg;C</td></tr>
</tbody>
</table>
</div>
<p>The rule has provisos for humid days outdoors and for radiant heat, so read it in full. Wet-bulb isn&rsquo;t the same as WBGT. Rule 39 also asks for at least five litres of drinking water a day for each worker. Maharashtra&rsquo;s new OSH rules were still in draft when this was written, so as I read section 143(3), these rules still apply.</p>
<h3>Worked example: a factory in Gujarat</h3>
<p>The old Gujarat Factories Rules, 1963 had their own wet-bulb table. The <a href="https://www.lawrbit.com/wp-content/uploads/2025/11/gujarat-occupational-safety-health-and-working-conditions-rules-2025.pdf">Gujarat OSH Rules, 2025</a> replaced those rules, and I haven&rsquo;t found a wet-bulb or temperature limit in the new ones as published in June 2025.</p>
<p>That doesn&rsquo;t leave the plant head free. The section 6 duty still applies. And in past summers Gujarat has told employers to cut outdoor work in the sun between 1 pm and 4 pm, for example <a href="https://deshgujarat.com/2025/04/11/gujarat-govt-issues-advisory-to-minimize-direct-sun-exposure-for-workers-during-afternoons/">from April to June 2025</a>. These notices are issued season by season, so check this year&rsquo;s.</p>
<p>So a Gujarat plant has to set its own trigger, write it down and be able to defend it.</p>
<h2>The worker nobody is watching</h2>
<p>Ask who is doing the hottest job on your site. On many sites it&rsquo;s a contract worker who has come from another State.</p>
<p><strong>Contract workers.</strong> Under section 53, the principal employer provides the welfare facilities listed in sections 23 and 24 to contract labour. Don&rsquo;t assume the contractor has it covered.</p>
<p><strong>Migrant workers.</strong> Section 60 asks for suitable working conditions for an inter-State migrant worker, and for a death or serious bodily injury to be reported to both States and the next of kin. The Code&rsquo;s definition of serious bodily injury is about permanent loss or lasting harm. The definition of inter-State migrant worker also has a wage ceiling, eighteen thousand rupees a month unless a higher figure is notified.</p>
<p>Separately, section 10 requires notice of an accident that keeps someone off work for 48 hours or more. Whether a heat collapse counts is something to settle with your adviser before summer, not after.</p>
<p>Now the practical question. A worker collapses, goes to hospital, and a week later he&rsquo;s back in his village. Does anyone at your site know how he is?</p>
<h2>Where a single reading misses the person</h2>
<p>One thermometer on a shop-floor column tells you about the column. Measure where the person works.</p>
<div className={styles.tableWrap}>
<table>
<thead><tr><th>Kind of heat</th><th>Where you meet it</th><th>What to check</th></tr></thead>
<tbody>
<tr><td>Process</td><td>Furnaces, kilns, boilers, curing presses: metals, cement, glass, ceramics, chemicals, paper, tyres</td><td>How close, how long, and who relieves him?</td></tr>
<tr><td>Outdoor</td><td>Construction, roads, quarries, ports and CFS yards</td><td>Is there shade near the work? Do the hours change in summer?</td></tr>
<tr><td>Humid</td><td>Kitchens, laundries, dye houses, food processing, textile units</td><td>The air temperature can look fine. Can his sweat dry?</td></tr>
<tr><td>Protective clothing</td><td>Chemical suits, welding leathers, arc-flash gear, fire kit</td><td>How long is he in it, and where does he cool down with it off?</td></tr>
</tbody>
</table>
</div>
<p>Look at radiation, convection and contact heat separately. A globe thermometer picks up radiant heat. It won&rsquo;t tell you what comes through boot soles, gloves or knees on a hot surface.</p>
<p>An integrated automobile plant has smaller furnaces and a smaller scale, around paint ovens and the weld shop. The body has the same limits. Warehouses, packing lines and metal-roof sheds count too. The heat source and the workload decide the risk, not the industry label.</p>
<h2>How should you measure heat stress?</h2>
<p>Use WBGT, the wet-bulb globe temperature. It combines humidity, air temperature, air movement and radiant heat in one figure. The method is ISO 7243, adopted in India as IS 16559:2019, and uses a 150 mm black globe for radiant heat. A wall thermometer misses most of this.</p>
<p>Read the figure against how hard the person is working and what they&rsquo;re wearing. The same reading can be tolerable for an inspector and dangerous for a man shovelling.</p>
<p>WBGT is a screening method. For a short, intense exposure, like a fault check beside a slab, an hourly average can look acceptable while those few minutes aren&rsquo;t. ISO 7933 is the more detailed assessment. It estimates the strain on the body and how long a person can safely stay.</p>
<h2>What should you fix first?</h2>
<ol>
<li><strong>The source.</strong> Insulate, shield or move the hot surface.</li>
<li><strong>The air.</strong> Ventilation, local exhaust and spot cooling where people actually stand. Outdoors, put shade close to the work.</li>
<li><strong>Time.</strong> Heavy work at cooler hours, rest in a cooler place, and relief that really turns up.</li>
<li><strong>The new arrival.</strong> Build up exposure over several days.</li>
<li><strong>Water and clothing.</strong> Cool water within reach, and protective clothing chosen with heat in mind.</li>
</ol>
<p>On building up, <a href="https://dgfasli.gov.in/public/Admin/Cms/NewsPdf/6a9ff03bdba4d3.43530056.pdf">DGFASLI&rsquo;s newsletter for January to June 2026</a> sets out a schedule drawn from US guidance. A new worker starts at about 20% of the usual time in heat and adds no more than 20% a day. An experienced worker returning to it goes 50%, 60%, 80%, then 100%. It&rsquo;s good practice, not law.</p>
<p>Confusion, collapse or strange behaviour in the heat is a medical emergency. Call 108 and start cooling the person at once.</p>
<h2>Six questions for your site</h2>
<ol>
<li>Have you measured where the person actually works, at the hottest time?</li>
<li>Do new and returning workers build up gradually?</li>
<li>Are contract and migrant workers in your monitoring?</li>
<li>Can a supervisor spot the danger signs and act, in the worker&rsquo;s own language?</li>
<li>Does the rest break survive production pressure?</li>
<li>After a collapse, who records it and follows up?</li>
</ol>
<p>A &ldquo;no&rdquo; or &ldquo;I don&rsquo;t know&rdquo; is where to start.</p>
<h2>Heat stress: common questions</h2>
<h3>Is there a legal temperature limit for workplaces in India?</h3>
<p>I haven&rsquo;t found a single national temperature or WBGT limit. Some State factory rules set their own. Maharashtra&rsquo;s 1963 rule sets wet-bulb ceilings for work-rooms. I haven&rsquo;t found a wet-bulb limit in Gujarat&rsquo;s 2025 OSH Rules as published. Check the rules for your State and your kind of establishment.</p>
<h3>Is WBGT monitoring mandatory?</h3>
<p>I haven&rsquo;t found a rule that names WBGT as mandatory for factories. You still have to keep the workplace free from hazards likely to cause injury or disease, and WBGT is the recognised way to show you&rsquo;ve looked at heat properly.</p>
<h3>Who is responsible for contract workers in the heat?</h3>
<p>Section 53 of the OSH Code puts the welfare facilities under sections 23 and 24 on the principal employer. How far that reaches for working temperature is a question for your lawyer. On site, agree in writing who measures, who provides water and rest, and who records an incident.</p>
<h3>When should work stop because of heat?</h3>
<p>I haven&rsquo;t found one number that applies across India. Follow any State order in force for the season, and your own trigger based on WBGT and workload. If someone is confused or has collapsed, stop, treat it as an emergency and call 108.</p>
<h2>Walk your own process</h2>
<p>Walk it from raw material to dispatch. Where would you not want to stand for an hour?</p>
<p>We measure WBGT where the work happens, map the heat sources, set the criteria your controls have to meet and train your people. Ventilation design and installation stay with your design team and specialists. We fit this into your <a href="/safety-audits-management-systems">safety audits and management system</a> and your <a href="/safety-training-leadership">safety training</a>. <a href="#contact">Talk to us before summer</a>.</p>
<p>Read also: <a href="/resources/safety-risk-assessment">safety risk assessment</a>.</p>
<p><em>This article is general guidance, current to December 2026. It isn&rsquo;t legal or medical advice. Check the notified text for your State.</em></p>
      </article>

      <div id="contact" className={styles.contactAnchor}>
        <ContactFooter />
      </div>
    </>
  );
}
