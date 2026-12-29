// app/page.js

/* ============================
   PAGE-LEVEL SEO METADATA
   ============================ */
export const metadata = {
  title: "HSE/EHS Risk & Process Safety Consultant India | InSafety",
  description:
    "Safety audits, risk management, process safety, legal compliance and crisis management. From strategy to site work, for Indian and global clients.",
  alternates: {
    canonical: "https://www.insafetyservices.com/",
  },
};

import React from 'react';
import HeroSection from "../components/HeroSection";
import VisionMissionSection from "../components/VisionMissionSection";
import LeadershipSection from "../components/LeadershipSection";
import IndustriesSection from "../components/IndustriesSection";
import ServicesSection from "../components/ServicesSection";
import ContactFooter from '@/components/ContactFooter';
import WhyChooseUs from '../components/WhyChooseUs';
import Methodology from '../components/Methodology';
import RiskCalculator from '../components/RiskCalculator';

import HomeResources from '../components/HomeResources';
import PhoneFold from '../components/PhoneFold';
import { FAQS } from '../components/faqData';

export default function Home() {
    return (
        <div id="home-wrapper" style={{ overflowX: 'hidden' }}>
            <main id="home">

        {/* SECTION 1 – Hero */}
        <HeroSection />
        <VisionMissionSection />

        {/* SECTION 2 – Services */}
        <section id="services" aria-label="HSE Services">
          <ServicesSection />
        </section>

        {/* SECTION 3 – Industries */}
        <section id="industries" aria-label="Industries We Serve">
          <IndustriesSection />
        </section>

        {/* SECTION 4 – Why Choose Us */}
        <section id="why-us" aria-label="Why Choose InSafety Services">
          <WhyChooseUs />
        </section>

        {/* SECTION 5 – Methodology */}
        <section id="methodology" aria-label="Our HSE Methodology">
          <Methodology />
        </section>

        {/* SECTION 6 – About Us */}
        <section id="about-us" aria-label="About Us">
          <LeadershipSection />
        </section>

        {/* SAFETY RISK CALCULATOR */}
<section id="risk-calculator" style={{ padding: '40px 5%', backgroundColor: '#ffffff' }}>
    <RiskCalculator />
    <p style={{ textAlign: 'center', color: '#1f3e66' }}>
      Want more than a quick score? Read how to choose a <a href="/resources/safety-risk-assessment" style={{ textDecoration: 'underline' }}>safety risk assessment</a> method.
    </p>
</section>

        
        <HomeResources />

        {/* FAQ SECTION – Boosts Google Featured Snippets */}
        <section
          id="faq"
          aria-label="Frequently Asked Questions"
          style={{ padding: '80px 5%', backgroundColor: '#ffffff', maxWidth: '900px', margin: '0 auto' }}
        >
          <h2 style={{ fontSize: '2em', color: '#1f3e66', marginBottom: '10px', textAlign: 'center' }}>
            Frequently Asked Questions
          </h2>
          <p style={{ textAlign: 'center', color: '#555', marginBottom: '40px', fontSize: '1.1em' }}>
            Common questions from EHS heads, operations leaders, procurement teams and multinational corporations operating in India.
          </p>

          {/* The sign shows + when an answer is closed and − when it is open */}
          <style>{`
            #faq .faq-icon::after { content: '+'; }
            #faq details[open] .faq-icon::after { content: '−'; }
          `}</style>

          {FAQS.map(({ q, a }, i) => (
            <details
              key={i}
              style={{
                borderBottom: '1px solid #e0e0e0',
                padding: '16px 0',
                cursor: 'pointer',
              }}
            >
              <summary
                style={{
                  fontSize: '1.05em',
                  fontWeight: '600',
                  color: '#1f3e66',
                  listStyle: 'none',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                {q}
                <span className="faq-icon" aria-hidden="true" style={{ fontSize: '1.4em', color: '#4a7dbf', marginLeft: '12px', flexShrink: 0 }} />
              </summary>
              <p style={{ marginTop: '12px', color: '#444', lineHeight: '1.8', fontSize: '0.97em' }}>
                {a}
              </p>
            </details>
          ))}
        </section>

        <ContactFooter />
        <PhoneFold />
      </main>
    </div>
  );
}