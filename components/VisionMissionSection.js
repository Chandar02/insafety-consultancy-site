// components/VisionMissionSection.js
"use client";

export default function VisionMissionSection() {
    const primaryColor = '#1f3e66';
    const accentColor = '#007bff';
    const lightBackground = '#f4f7fa';

    return (
        <section
            id="vision-mission"
            style={{
                padding: '90px 8%',
                backgroundColor: 'white',
                textAlign: 'center',
            }}
        >
            <div
                className="two-column"
                style={{
                    maxWidth: '1200px',
                    margin: '0 auto',
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '50px',
                    textAlign: 'left',
                }}
            >
                {/* Left Column: Our Core Philosophy */}
                <div style={{ paddingRight: '20px' }}>
                    <h2
                        style={{
                            fontSize: '2.8em',
                            marginBottom: '28px',
                            color: primaryColor,
                            fontWeight: '700',
                        }}
                    >
                        Our Core Philosophy
                    </h2>

                    <div style={{
                        fontSize: '1.15em',
                        lineHeight: '1.75',
                        color: '#333',
                        fontWeight: '300',
                    }}>
                        <p style={{ marginBottom: '16px' }}><strong>Safety works best when it&apos;s built in from the start.</strong></p>
                        <p style={{ marginBottom: '16px' }}>We can help at any stage of a project or a plant&apos;s life, though we&apos;re most useful early on. Choices made at design stage settle much of the risk you&apos;ll live with later. Get them right and you protect your people, assets and reputation.</p>
                        <p style={{ marginBottom: '6px', fontWeight: '700' }}>No two sites are the same.</p>
                        <p style={{ marginBottom: '0' }}>So we first learn how you operate, where your risks sit and how decisions get made. Then we suggest what to do.</p>                    </div>
                </div>

                {/* Right Column: Vision and Mission Boxes */}
                <div>
                    {/* Vision Statement */}
                    <div
                        style={{
                            borderLeft: `5px solid ${accentColor}`,
                            padding: '24px',
                            backgroundColor: lightBackground,
                            borderRadius: '4px',
                            marginBottom: '28px',
                        }}
                    >
                        <h3
                            style={{
                                color: primaryColor,
                                fontSize: '1.7em',
                                marginTop: '0',
                                marginBottom: '14px',
                                fontWeight: '700',
                            }}
                        >
                            Vision Statement
                        </h3>
                        <p
                            style={{
                                fontSize: '1.05em',
                                color: '#444',
                                lineHeight: '1.7',
                                fontWeight: '300',
                                margin: '0',
                            }}
                        >
                            To be the partner organisations trust to keep their operations
                            safe, look after the environment and protect people&apos;s wellbeing
                            over the long run.
                        </p>
                    </div>

                    {/* Mission Statement */}
                    <div
                        style={{
                            borderLeft: `5px solid ${accentColor}`,
                            padding: '24px',
                            backgroundColor: lightBackground,
                            borderRadius: '4px',
                        }}
                    >
                        <h3
                            style={{
                                color: primaryColor,
                                fontSize: '1.7em',
                                marginTop: '0',
                                marginBottom: '14px',
                                fontWeight: '700',
                            }}
                        >
                            Mission Statement
                        </h3>
                        <p
                            style={{
                                fontSize: '1.05em',
                                color: '#444',
                                lineHeight: '1.7',
                                fontWeight: '300',
                                margin: '0',
                            }}
                        >
                            To give practical, joined-up HSSE advice that looks ahead, helps
                            your business perform and keeps the trust of the people who
                            depend on it.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}