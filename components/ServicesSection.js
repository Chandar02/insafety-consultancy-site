// components/ServicesSection.js
"use client";

import { useState } from 'react';
import AccordionItem from './AccordionItem'; 

export default function ServicesSection() {
    const [activeIndex, setActiveIndex] = useState(null);
    const primaryColor = '#1f3e66';
    const accentColor = '#007bff';
    const lightBackground = '#f4f7fa';

    const servicePages = [
        ['HAZOP, QRA and process safety studies', 'Identifying and controlling major hazard scenarios in chemical, gas and fuel operations.', '/major-hazard-risk-studies'],
        ['Safety training and leadership', 'In-house programmes for leaders, teams and drivers.', '/safety-training-leadership'],
        ['Safety audits and management systems', 'Site audits, ISO 45001 readiness, contractor safety and permit-to-work systems.', '/safety-audits-management-systems'],
        ['Forklift, vehicle and pedestrian safety', 'How vehicles, forklifts and people move on your site, and how to separate them.', '/workplace-transport-fleet-safety'],
        ['Electrical safety audit and thermography', 'Electrical audits, thermography, earth resistance tests, lightning protection and arc flash studies.', '/electrical-safety-audit'],
        ['Physical security and ISPS audit', 'Risk-based security audits for ports, terminals, CFS, ICD and warehouses, with ISPS, AEO and TAPA readiness.', '/physical-security-audit'],
    ];

    // Helper component to format the detailed bullet points
    const DetailedServiceList = ({ title, items, description }) => (
        <div style={{ marginBottom: '25px', padding: '15px', borderLeft: `3px solid ${accentColor}`, backgroundColor: '#fafafa', borderRadius: '4px' }}>
            <h4 style={{ color: primaryColor, fontSize: '1.1em', marginTop: '0', marginBottom: '8px' }}>{title}</h4>
            {description && <p style={{ fontSize: '1.02em', color: '#555', marginBottom: '10px', lineHeight: '1.65' }}>{description}</p>}
            <ul style={{ 
                listStyleType: 'disc', 
                paddingLeft: '20px', 
                margin: '0', 
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '8px'
            }}>
                {items.map((item, i) => (
                    <li key={i} style={{ fontSize: '0.98em', color: '#666', lineHeight: '1.6' }}>{item}</li>
                ))}
            </ul>
        </div>
    );

    // Full Content Data Structure with sub-lines
    const servicesData = [
        { 
            title: '1. Strategic Design & Risk Integration',
            subLine: "Where early leadership and design decisions shape long-term risk.",
            subtitle: "Core Focus: Building safety and resilience into your assets and operations from concept and planning.",
            summary: "A hazard removed on the drawing board costs far less than one fixed after commissioning. We help you measure the risk and control it before construction or rollout starts, so there's less rework later. This is the \"P\" (Plan) stage.",
            detailedServices: [
                {
                    title: 'Life Safety Code Design (NFPA-101/NBC)',
                    items: [
                        'Code Consulting and Compliance Review', 'Site Planning and Design', 'Structural Design and Analysis', 'Fire Safety Engineering', 'Accessibility Design', 'Electrical and Plumbing Design', 'Green Building Design and Sustainability', 'Construction Oversight and Inspection', 'Regulatory Compliance Assistance'
                    ]
                },
                {
                    title: 'Strategic Risk Quantification & Mitigation',
                    items: [
                        'Risk Identification', 'Risk Evaluation', 'Risk Analysis and Quantification', 'Risk Mapping and Visualization', 'Risk Assessment Methodology Development', 'Risk Mitigation Strategies', 'Business Impact Analysis (BIA)', 'Risk Monitoring and Review', 'Compliance and Regulatory Support', 'Risk Communication and Reporting', 'Training and Education'
                    ]
                },
                {
                    title: 'Design Safety Review (DSR) & HAZOP Facilitation',
                    description: "Dedicated advice for risk reviews at concept and pre-design stage, Hazard and Operability (HAZOP) study facilitation and Safety in Design workshops.",
                    items: []
                },
                {
                    title: 'Warehouse Design for Dangerous Goods',
                    description: "A hazardous material warehouse has to be safe, compliant and efficient, and much of that is settled at design stage.",
                    items: [
                        'Hazardous Material Storage Consultation', 'Compliance Assessment', 'Safety Systems Design', 'Material Handling Equipment Selection', 'Emergency Response Planning', 'Environmental Impact Assessment', 'Permitting and Regulatory Compliance', 'Training and Education', 'Security Systems Needs Assessment', 'Sustainability and Energy Efficiency'
                    ]
                }
            ]
        },
        { 
            title: '2. Compliance Assurance & Operational Systems',
            subLine: "Where risk controls and management systems become part of daily work.",
            subtitle: "Core Focus: Setting up and running HSSE management systems that keep you compliant and keep improving.",
            summary: "A good design still has to be run well. We help you set up the systems and checks that meet legal duties and support certification to standards such as ISO 45001. This covers the \"D\" (Do) and \"C\" (Check) stages.",
            detailedServices: [
                {
                    title: 'Sustainable Safety Management System (SMS) Implementation',
                    items: [
                        'Safety Management System (SMS) Development (based on recognized global standards)', 'Safety Policy Development for your business', 'Safety Program Development', 'Safety Training and Education (Foundational)', 'Safety Compliance Audits', 'Incident Management and Investigation (System level)', 'Safety Performance Metrics and Reporting', 'Emergency Preparedness and Response Planning (System level)', 'Safety Culture Enhancement', 'Ongoing Support and System Maintenance'
                    ]
                },
                {
                    title: 'ISO 45001 Certification Assistance',
                    items: [
                        'Gap Analysis', 'System Development', 'Documentation Support', 'Training and Awareness', 'Internal Audits', 'Corrective Actions and Continual Improvement', 'Management Review', 'Pre-certification Assessment', 'Certification Audit Support', 'Post-certification Support'
                    ]
                },
                {
                    title: 'Product Stewardship',
                    items: [
                        'Environmental Impact Assessments', 'Lifecycle Analysis', 'Design for Environment', 'Regulatory Compliance', 'Supply Chain Management', 'Recycling and Waste Management', 'Product Take-Back Programs', 'Education and Training', 'Green Marketing and Communication', 'Auditing and Certification'
                    ]
                },
                {
                    title: 'Responsible Care',
                    items: [
                        'Compliance Assistance (Voluntary chemical industry initiative)', 'Risk Assessment and Management', 'Process Safety Management', 'Environmental Management Systems', 'Health and Safety Programs', 'Performance Metrics and Reporting', 'Auditing and Verification', 'Stakeholder Engagement and Communication', 'Supply Chain Management', 'Continuous Improvement and Best Practices'
                    ]
                },
                {
                    title: 'Compliance Assurance & Performance Benchmarking',
                    items: [
                        'Safety Audit (General Audits)', 'Hazard Identification and Risk Assessment', 'Safety Management System Development (Audit focus)', 'Compliance Monitoring and Reporting', 'Safety Culture Assessments', 'Training and Education (Audit focus)', 'Incident Investigation and Analysis', 'Emergency Preparedness and Response', 'Performance Metrics and Benchmarking', 'Continuous Improvement Support'
                    ]
                },
                {
                    title: 'C-TPAT Audit',
                    items: [
                        'Gap Analysis (Customs-Trade Partnership Against Terrorism)', 'Security Policy and Procedure Development', 'Risk Assessment', 'Security Audits and Compliance', 'Documentation and Record-Keeping'
                    ]
                },
            ]
        },
        { 
            title: '3. Emergency & Crisis Resilience',
            subLine: "Where you get ready for disruption, respond to it and recover.",
            subtitle: "Core Focus: Preparing for and managing serious incidents and crises, then recovering quickly, to protect people, assets and reputation.",
            summary: "An emergency is when a safety system gets its real test. We help with the plans, training and systems that let you respond fast, limit the damage and get the business going again. This sits in the \"C\" (Check) and \"A\" (Act) stages.",
            detailedServices: [
                {
                    title: 'Business Continuity & Disaster Recovery Management',
                    items: [
                        'Business Impact Analysis (BIA)', 'Business Continuity Planning', 'Risk Assessment and Risk Management', 'Technology Recovery and IT Disaster Recovery Planning', 'Crisis Management Integration', 'Training and Awareness Programs', 'Business Continuity Testing and Exercises', 'Supplier and Vendor Management', 'Crisis Communication and Public Relations', 'Continuous Improvement and Recovery'
                    ]
                },
                {
                    title: "Crisis Management",
                    items: [
                        'Risk Assessment and Preparedness', 'Crisis Response and Coordination', 'Crisis Communication and Public Relations', 'Stakeholder Management', 'Media Monitoring and Analysis', 'Incident Investigation and Analysis', 'Training and Simulation Exercises', 'Business Continuity Planning (Crisis focus)', 'Legal and Regulatory Compliance', 'Reputation Management and Recovery'
                    ]
                },
                {
                    title: 'Incident Management & Investigation',
                    items: [
                        'Incident Response Planning (Detailed)', 'Incident Reporting Systems', 'Incident Investigation (Root Cause Analysis)', 'Corrective Action Planning', 'Communication and Notification', 'Employee Support and Counseling', 'Regulatory Compliance (Reporting)', 'Lessons Learned and Knowledge Sharing', 'Incident Performance Metrics and Reporting', 'Integration with Health and Safety Programs', 'Continuous Improvement and Audits'
                    ]
                },
                {
                    title: 'Emergency Management (All Hazards)',
                    items: [
                        'Risk Assessment', 'Emergency Planning', 'Training and Education', 'Emergency Operations Centre (EOC) Support', 'Crisis Communication', 'Resource Management', 'Incident Command System (ICS) Implementation', 'Damage Assessment and Recovery Planning', 'Exercise and Drill Coordination', 'After-Action Reviews'
                    ]
                },
            ]
        },
        { 
            title: '4. Specialized Assets & Technical Services',
            subLine: "Where high-risk equipment and sites are made safe and compliant.",
            subtitle: "Core Focus: Safety, integrity and compliance of complex, high-risk assets, equipment and specialised systems.",
            summary: "Machinery, infrastructure and tightly regulated sites bring risks that need specialist technical knowledge. We help you keep critical assets compliant, maintained and safe to use.",
            detailedServices: [
                {
                    title: 'Fire Prevention and Fire Fighting System Integrity',
                    items: [
                        'Fire Risk Assessment', 'Fire Suppression System Installation', 'Fire Detection and Alarm Systems', 'Fire Pump Installation and Maintenance', 'Fire Extinguisher Servicing and Inspection', 'Fire Suppression System Upgrades', 'Fire Safety Training', 'Emergency Lighting and Exit Signage', 'Fire Safety Plan Development', 'Fire Alarm Monitoring Services', 'AMC and emergency repairs for fire prevention and firefighting systems', 'Liaisoning with Fire Offices', 'NOCs for legal compliances', 'Fireproofing and Passive Fire Protection', 'Fire Investigation and Analysis', 'Fire Safety Code Compliance', 'Fire Drill and Evacuation Exercises', 'Fire Safety Consultation'
                    ]
                },
                {
                    title: 'Management of Dangerous or Hazardous Goods',
                    items: [
                        'Classification and Labelling', 'Safety Data Sheet (SDS) Management', 'Risk Assessment and Hazard Analysis', 'Storage and Handling Procedures', 'Transportation and Logistics Planning', 'Emergency Response Planning (Specific to goods)', 'Training and Education', 'Regulatory Compliance Assistance', 'Auditing and Compliance Assessments', 'Incident Investigation and Lessons Learned'
                    ]
                },
                {
                    title: "Electrical Safety Audits",
                    items: [
                        'Electrical Safety Inspection', 'Code Compliance Evaluation', 'Load Analysis', 'Power Quality Assessment', 'Energy Efficiency Review', 'Emergency Power Systems Evaluation', 'Arc Flash Hazard Analysis', 'Electrical Documentation Review', 'Electrical System Maintenance Assessment', 'Electrical Safety Training'
                    ]
                },
                {
                    title: 'MHE/CHE Assessments & Certification',
                    description: "Certification is to OEM, Indian and international standards. It isn't a statutory competent person certificate.",
                    items: [
                        'Inspection and Condition Assessment (Mobile/Counter-Balanced Handling Equipment)', 'Performance Testing', 'Safety Compliance Assessment', 'Compliance with Environmental Regulations', 'Operator Training and Certification', 'Risk Assessment and Management', 'Maintenance and Service Planning', 'Certification and Compliance Verification', 'Cost Analysis and Efficiency Improvement', 'Technical Consultation and Expert Advice'
                    ]
                },
                {
                    title: 'Elevator and Lift Safety & Maintenance',
                    items: [
                        'Installation and Safety Inspections', 'Modernization and Upgrades', 'Maintenance and Repair', 'Safety Inspections and Compliance', 'Accessibility Enhancements', 'Modern Design and Aesthetics', 'Cab Renovation and Interior Upgrades', 'Emergency Service and 24/7 Support', 'Energy Efficiency Solutions', 'Destination Control Systems', 'Modern User Interface', 'Remote Monitoring and Diagnostics', 'Elevator Consulting and Design Services', 'Compliance with Accessibility Standards', 'Training and Education'
                    ]
                },
                {
                    title: 'E-Surveillance and Intrusion System Review',
                    items: [
                        'Security Technology Needs Assessment', 'Intrusion & Access Control System Review', 'CCTV & Surveillance Coverage Assessment', 'Access Control and Perimeter Audit', 'Alarm Response and Monitoring Review', 'Footage Retention and Retrieval Review', 'Security Incident Review', 'System Auditing and Compliance', 'Remote Monitoring & Control Room Review', 'Maintenance Records and Upgrade Needs Review'
                    ]
                },
                {
                    title: 'Solar System Safety & Performance',
                    items: [
                        'Solar System Design', 'Solar Panel Installation and Inverter Installation', 'Battery Storage Solutions', 'Grid Connection and Net Metering', 'Off-Grid Solar Solutions', 'Solar System Monitoring', 'Performance Upgrades and Enhancements', 'Energy Efficiency Assessments', 'Solar System Repairs and Expansion', 'Solar Financing and Incentive Guidance', 'Energy Performance Monitoring and Reporting', 'Education and Training'
                    ]
                },
                {
                    title: 'Illumination and High Mast Lighting Safety',
                    items: [
                        'High Mast Design and Planning', 'Lighting Design and Planning', 'Energy-Efficient Solutions', 'Maintenance and Upgrades', 'Lighting Controls and Automation', 'Customized Illumination Solutions', 'Compliance and Safety', 'Emergency Lighting Systems', 'Lighting Design Calculations', 'Lighting Controls Integration', 'Smart City Initiatives', 'Retrofitting and Upgrades', 'Lighting Audits and Assessments'
                    ]
                },
                {
                    title: 'Biometric and Credential System Review',
                    items: [
                        'Compliance Regulation and Audit Support', 'Credential Management Review', 'Data Management and Security', 'Emergency Response Planning (Biometrics focus)', 'Configuration Review', 'Integration Review', 'Maintenance Process Review', 'Performance Review'
                    ]
                },
                {
                    title: 'ISPS Code Compliance',
                    items: [
                        'Security Plan Review (International Ship and Port Facility Security)', 'Security Training and Drills', 'Security System Adequacy Review', 'Facility Security Assessments', 'Compliance Audits', 'ISPS, AEO & TAPA Audit Readiness'
                    ]
                },
                {
                    title: 'OT/IT Safety & Cyber-Physical Security',
                    description: "Risk assessment for operational technology (OT) environments, review of how CCTV and access control connect with IT networks, and SCADA/DCS security review.",
                    items: []
                },
                {
                    title: 'Fleet & Transportation Safety Management',
                    items: [
                        "Logistics Risk Assurance: Safety and compliance audits across your vehicle fleet, covering maintenance standards, route risk and telematics.",
                        "Driver Competency & Wellness Programs: Training and assessment on driver fitness and competence, with close attention to fatigue.",
                        "Journey Management Planning (JMP): Written rules for high-risk routes, long-haul runs and the movement of dangerous or hazardous goods.",
                        "Vehicle Integrity & Regulatory Compliance: Checks on maintenance routines (PUIs, PMs) against the local and international transport safety rules that apply to you."
                    ],
                    description: "Your fleet keeps the supply chain moving, and it's often one of your biggest risks. We run safety programmes for vehicles, drivers and journeys so that deliveries arrive safely and within the rules."
                }
            ]
        },
    ];

    return (
        <section id="services" style={{ padding: '80px 5%', textAlign: 'center', backgroundColor: lightBackground }}>
            <h2 style={{ fontSize: '2.5em', marginBottom: '10px', color: primaryColor }}>
                Services & Solutions
            </h2>
            <p style={{ fontSize: '1.08em', color: '#555', maxWidth: '900px', margin: '0 auto 50px', lineHeight: '1.7' }}>
    Transforming Your Safety & Risk Lifecycle: we&apos;ve grouped our HSSE services below by stage, from strategy and design through to operations and response. The grouping follows Plan-Do-Check-Act, and we adjust it to the way your business works.
</p>
            {/* Service pages by need */}
            <div style={{ maxWidth: '1000px', margin: '0 auto 40px', textAlign: 'left' }}>
                <div style={{ padding: '22px 30px', backgroundColor: primaryColor, borderLeft: `6px solid ${accentColor}`, borderRadius: '8px 8px 0 0' }}>
                    <h3 style={{ color: '#ffffff', fontSize: '1.35em', margin: '0 0 6px' }}>Services by need</h3>
                    <p style={{ color: '#e3ebf6', lineHeight: '1.6', margin: 0 }}>Choose the area you need to look at.</p>
                </div>
                <div style={{ backgroundColor: '#ffffff', border: '1px solid #e0e6ee', borderTop: 'none', borderRadius: '0 0 8px 8px' }}>
                    {servicePages.map(([title, line, href], i) => (
                        <a key={href} href={href} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px 20px', padding: '16px 30px', textDecoration: 'none', borderTop: i === 0 ? 'none' : '1px solid #e0e6ee' }}>
                            <span style={{ flex: '1 1 320px', minWidth: 0 }}>
                                <strong style={{ display: 'block', color: primaryColor, fontSize: '1.05em', marginBottom: '3px' }}>{title}</strong>
                                <span style={{ color: '#555', lineHeight: '1.6' }}>{line}</span>
                            </span>
                            <span style={{ color: accentColor, fontWeight: '600' }}>View &rarr;</span>
                        </a>
                    ))}
                </div>
            </div>

            {/* NEW: How We Work Section */}
            <div style={{ maxWidth: '1000px', margin: '0 auto 60px', textAlign: 'left', padding: '30px', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
                <h2 style={{ fontSize: '2em', color: primaryColor, marginBottom: '20px' }}>
                    How We Work: Risk-Led HSSE Solutions Designed Around Your Business
                </h2>
                
                <div style={{ fontSize: '1.08em', lineHeight: '1.7', color: '#555', marginBottom: '25px' }}>
                    <p style={{ marginBottom: '12px' }}>We use proven safety and risk methods, then adapt them to the way your business really operates.</p>
                    <p style={{ marginBottom: '12px' }}>Before suggesting anything, we learn your business model, risk exposure, day-to-day realities and how decisions are made. After that we design and put in place HSE measures that are practical, compliant and effective.</p>
                    <p style={{ marginBottom: '0' }}>The work runs from intent, through translation, to impact.</p>
                </div>

                {/* 3-Line Emphasis Block */}
                <div style={{ 
                    backgroundColor: '#f8f9fa', 
                    padding: '20px 25px', 
                    borderRadius: '6px', 
                    borderLeft: `4px solid ${accentColor}`,
                    marginBottom: '20px'
                }}>
                    <p style={{ fontSize: '1.08em', fontWeight: '500', color: '#555', margin: '8px 0' }}>
                        <strong style={{ color: primaryColor }}>Intent:</strong> Leadership decisions, strategy, policy, design
                    </p>
                    <p style={{ fontSize: '1.08em', fontWeight: '500', color: '#555', margin: '8px 0' }}>
                        <strong style={{ color: primaryColor }}>Translation:</strong> Systems, processes, engineering, supervision
                    </p>
                    <p style={{ fontSize: '1.08em', fontWeight: '500', color: '#555', margin: '8px 0' }}>
                        <strong style={{ color: primaryColor }}>Impact:</strong> Operations, contractors, transport, frontline workforce
                    </p>
                </div>

                <p style={{ fontSize: '1.08em', lineHeight: '1.7', color: '#555', margin: '0' }}>
                    Our job is to join up all three, so a good decision at the top still means something on site.
                </p>
            </div>

            {/* NEW: Lifecycle Strip */}
            <div style={{ 
                maxWidth: '1000px', 
                margin: '0 auto 50px', 
                padding: '20px', 
                backgroundColor: 'white', 
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
            }}>
                <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    fontSize: '1em',
                    fontWeight: '600',
                    color: primaryColor,
                    flexWrap: 'wrap',
                    gap: '10px'
                }}>
                    <span>Concept</span>
                    <span style={{ color: accentColor }}>→</span>
                    <span>Design</span>
                    <span style={{ color: accentColor }}>→</span>
                    <span>Build</span>
                    <span style={{ color: accentColor }}>→</span>
                    <span>Operate</span>
                    <span style={{ color: accentColor }}>→</span>
                    <span>Respond</span>
                    <span style={{ color: accentColor }}>→</span>
                    <span>Learn</span>
                    <span style={{ color: accentColor }}>→</span>
                    <span>Improve</span>
                </div>
            </div>

            {/* Accordion Sections with Sub-lines */}
            <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'left' }}>
                {servicesData.map((category, index) => (
                    <div key={index} style={{ marginBottom: '15px' }}>
                        <AccordionItem
                            index={index}
                            title={
                                <div>
                                    <div>
    <span>{category.title}</span>
</div>
                                    <div style={{ fontSize: '0.85em', color: '#666', fontWeight: '400', marginTop: '6px', marginLeft: '35px' }}>
                                        {category.subLine}
                                    </div>
                                </div>
                            }
                            activeIndex={activeIndex}
                            setActiveIndex={setActiveIndex}
                            content={
                                <div style={{ padding: '10px 0' }}>
                                    <p style={{ color: accentColor, fontWeight: 'bold', fontSize: '1.05em', marginBottom: '12px' }}>{category.subtitle}</p>
                                    <p style={{ fontSize: '1.05em', color: '#555', marginBottom: '20px', borderLeft: '4px solid #ccc', paddingLeft: '12px', lineHeight: '1.65' }}>{category.summary}</p>
                                    {category.detailedServices.map((service, subIndex) => (
                                        <DetailedServiceList
                                            key={subIndex}
                                            title={service.title}
                                            items={service.items}
                                            description={service.description}
                                        />
                                    ))}
                                </div>
                            }
                        />
                    </div>
                ))}
            </div>

            {/* NEW: Customization Statement */}
            <div style={{ 
                maxWidth: '1000px', 
                margin: '60px auto 0', 
                padding: '30px', 
                backgroundColor: 'white', 
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                textAlign: 'center'
            }}>
                <p style={{ fontSize: '1.08em', lineHeight: '1.7', color: '#555', margin: '0', fontWeight: '500' }}>
                    Your business isn&apos;t quite like anyone else&apos;s. We shape each service around what you do, the risks you carry, your people and the rules you work under.
                </p>
            </div>
        </section>
    );
}