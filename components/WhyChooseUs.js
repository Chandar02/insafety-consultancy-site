// components/WhyChooseUs.js
import React from 'react';

const primaryColor = '#1f3e66'; 
const accentColor = '#ffc107'; 
const lightBgColor = '#e9f1fa';

const cardData = [
    {
        title: "Experience Across High-Risk Industries",
        description:
            "Mr. Chandarsingh Mehta founded InSafety Services and leads it. He brings over 35 years of experience in high-risk and tightly regulated operations, covering strategy, design, operations, crisis response and dealings with regulators. That helps decisions taken at the top turn into protection where the work is done.",
    },
    {
        title: "Safety Built In From the Start",
        description:
            "We like to get involved while strategy, policy and design can still change, because that's the easiest time to remove a risk. We're also useful once a site is running, or after something has gone wrong. From concept to audit, the aim is fewer weak points in the system and less expensive rework.",
    },
    {
        title: "Standard Methods, Fitted to You",
        description:
            "We use accepted HSSE frameworks and decide how deep to take them based on your business and its risks. Some jobs need a standard compliance programme. Others need controls designed from scratch. Either way, the result has to be practical and based on how the work is really done.",
    },
    {
        title: "What It Does for Your Business",
        description: null,
        listItems: [
            "Cut serious safety and operational risks",
            "Protect people and assets, and keep the business running",
            "Run operations better and make sounder decisions",
            "Earn more confidence from regulators and clients"
        ]
    },
];

export default function WhyChooseUs() {
    return (
        <section id="why-us" style={{ padding: '80px 5%', backgroundColor: 'white' }}>
            
            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                <h2 style={{ fontSize: '2.5em', color: primaryColor, margin: '0 0 20px 0' }}>
                    Why Choose InSafety Services?
                </h2>
                <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                    <p style={{ fontSize: '1.08em', color: '#555', lineHeight: '1.7', marginBottom: '12px' }}>
                        Meeting the law is the minimum. A good safety partner also helps you understand your risks, design out what you can and keep control of the rest.
                    </p>
                    <p style={{ fontSize: '1.08em', color: '#555', lineHeight: '1.7', marginBottom: '0' }}>
                        We connect what your leadership intends, what regulators expect and what happens at the frontline, with the biggest risks first.
                    </p>
                </div>
            </div>

            {/* Cards Grid */}
            <div 
                className="two-column"
                style={{ 
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(400px, 100%), 1fr))',
                    gap: '30px',
                    maxWidth: '1200px',
                    margin: '0 auto'
                }}
            >
                {cardData.map((card, index) => (
                    <div 
    key={index}
    className="why-card"
    style={{
        padding: '30px',
        border: '1px solid #ddd',
        borderRadius: '8px',
        backgroundColor: lightBgColor,
        display: 'flex',
        flexDirection: 'column'
    }}
>
                        <h3 
                            style={{ 
                                color: primaryColor, 
                                fontSize: '1.4em', 
                                marginTop: 0, 
                                marginBottom: '18px',
                                fontWeight: '600'
                            }}
                        >
                            {card.title}
                        </h3>

                        {/* Regular description or list */}
                        {card.description ? (
                            <p style={{ 
                                color: '#555', 
                                fontSize: '1.05em', 
                                lineHeight: '1.7', 
                                margin: '0' 
                            }}>
                                {card.description}
                            </p>
                        ) : (
                            <div>
                                <p style={{ 
                                    color: '#555', 
                                    fontSize: '1.05em', 
                                    lineHeight: '1.7', 
                                    marginBottom: '12px' 
                                }}>
                                    The work is meant to help you:
                                </p>
                                <ul style={{ 
                                    margin: '0', 
                                    paddingLeft: '20px',
                                    color: '#555',
                                    fontSize: '1.05em',
                                    lineHeight: '1.7'
                                }}>
                                    {card.listItems.map((item, i) => (
                                        <li key={i} style={{ marginBottom: '10px' }}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Closing Line */}
            <div style={{ 
                textAlign: 'center', 
                maxWidth: '950px', 
                margin: '50px auto 40px',
                padding: '25px 30px',
                backgroundColor: '#f8f9fa',
                borderRadius: '8px'
            }}>
                <p style={{ 
                    fontSize: '1.08em', 
                    color: '#555', 
                    lineHeight: '1.7', 
                    margin: '0',
                    fontWeight: '500'
                }}>
                    We work with directors and with the people on the tools. Risk has to be handled at both ends.
                </p>
            </div>

            {/* CTA Button */}
            <div style={{ textAlign: 'center', margin: '0' }}>
                <a 
                    href="#contact-form-anchor"
                    className="cta-btn"
                >
                    Start a Risk Conversation
                </a>
            </div>
        </section>
    );
}