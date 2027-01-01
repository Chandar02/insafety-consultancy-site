"use client";

import { useEffect, useState } from "react";

export default function ContactForm() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        mobile: "",
        message: "",
        company: "", // ⭐ Honeypot field
    });

    const [status, setStatus] = useState("");

    // An "Enquire" button marked data-enquiry starts the message with its topic.
    // Anything the visitor has typed themselves is left alone.
    useEffect(() => {
        const onClick = (e) => {
            const topic = e.target.closest("[data-enquiry]")?.dataset.enquiry;
            if (!topic) return;
            setFormData((f) =>
                f.message && !/^Training enquiry: [^\n]*\n$/.test(f.message)
                    ? f
                    : { ...f, message: `Training enquiry: ${topic}\n` }
            );
        };
        document.addEventListener("click", onClick);
        return () => document.removeEventListener("click", onClick);
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("Sending...");

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                setStatus("Message sent successfully!");
                setFormData({
                    name: "",
                    email: "",
                    mobile: "",
                    message: "",
                    company: "", // ⭐ reset honeypot
                });
            } else {
                setStatus("Failed to send message.");
            }
        } catch (error) {
            console.error(error);
            setStatus("Error sending message.");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            
            {/* ⭐ Honeypot Field (Hidden from users) */}
            {/* The neutral name and ignore flags stop browsers and password managers filling it */}
            <input
                type="text"
                name="hp_check"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                style={{ display: "none" }}
                autoComplete="off"
                tabIndex="-1"
                aria-hidden="true"
                data-lpignore="true"
                data-1p-ignore="true"
                data-bwignore="true"
                data-form-type="other"
            />

            {/* Name */}
            <input
                type="text"
                name="name"
                maxLength={100}
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                style={inputStyle}
            />

            {/* Email */}
            <input
                type="email"
                name="email"
                maxLength={254}
                placeholder="Work Email"
                value={formData.email}
                onChange={handleChange}
                required
                style={inputStyle}
            />

            {/* Mobile */}
            <input
                type="text"
                name="mobile"
                maxLength={30}
                placeholder="Mobile / WhatsApp"
                value={formData.mobile}
                onChange={handleChange}
                style={inputStyle}
            />

            {/* Message */}
            <textarea
                name="message"
                maxLength={4000}
                placeholder="Message (required): Tell us about your project or challenge..."
                aria-label="Message (required)"
                value={formData.message}
                onChange={handleChange}
                required
                rows="4"
                style={{ ...inputStyle, resize: "none" }}
            />

            <button 
                type="submit"
                className="cta-btn"
                style={{ width: "100%", marginTop: "10px" }}
            >
                Start a Risk Conversation
            </button>

            <p style={{ marginTop: "10px", color: "white" }}>{status}</p>
        </form>
    );
}

const inputStyle = {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    border: "1px solid #ccc",
    borderRadius: "4px",
    boxSizing: "border-box",
};
