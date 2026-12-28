import { NextResponse } from "next/server";
import { Resend } from "resend";

// Longest text the form accepts in each field
const MAX_LENGTH = { name: 100, email: 254, mobile: 30, message: 4000 };
const MAX_BODY_BYTES = 20000;

// Basic in-memory rate limiter
const rateLimitMap = new Map();

function rateLimit(ip) {
    const now = Date.now();
    const windowSize = 60 * 1000; // 1 minute
    const maxRequests = 5;

    if (!rateLimitMap.has(ip)) {
        rateLimitMap.set(ip, []);
    }

    const timestamps = rateLimitMap.get(ip).filter(
        (time) => now - time < windowSize
    );

    if (timestamps.length >= maxRequests) {
        return false;
    }

    timestamps.push(now);
    rateLimitMap.set(ip, timestamps);
    return true;
}

export async function POST(req) {
    try {
        const ip =
            req.headers.get("x-forwarded-for") ||
            req.headers.get("x-real-ip") ||
            "unknown";

        if (!rateLimit(ip)) {
            return NextResponse.json(
                { success: false, message: "Too many requests. Try again later." },
                { status: 429 }
            );
        }

        const raw = await req.text();
        if (Buffer.byteLength(raw) > MAX_BODY_BYTES) {
            return NextResponse.json(
                { success: false, message: "Your message is too long." },
                { status: 413 }
            );
        }

        let body;
        try {
            body = JSON.parse(raw);
        } catch {
            body = null;
        }
        if (!body || typeof body !== "object") {
            return NextResponse.json(
                { success: false, message: "Invalid request." },
                { status: 400 }
            );
        }
        const { name, email, mobile, message, company } = body;

        // HONEYPOT CHECK: If 'company' is filled out, it is a bot.
        // We return success: true so the bot thinks it worked, but we DO NOT send an email.
        if (company !== undefined && company !== "") {
            console.log("Spam bot blocked! Honeypot triggered by:", ip);
            return NextResponse.json({ success: true });
        }

        // Validation
        if (!name || !email || !message) {
            return NextResponse.json(
                { success: false, message: "All fields are required." },
                { status: 400 }
            );
        }

        // Every field must be plain text within its limit, with a sensible email address
        const tooLongOrNotText = Object.entries(MAX_LENGTH).some(([field, max]) => {
            const value = body[field];
            return value !== undefined && (typeof value !== "string" || value.length > max);
        });
        if (tooLongOrNotText || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return NextResponse.json(
                { success: false, message: "Please check what you entered." },
                { status: 400 }
            );
        }

        const resend = new Resend(process.env.RESEND_API_KEY);

        const { error } = await resend.emails.send({
            from: "Contact Form <contact@insafetyservices.com>",
            to: process.env.GMAIL_USER,
            replyTo: email,
            subject: `New Contact Form Submission from ${name.replace(/[\r\n]+/g, " ")}`,
            text: `Name: ${name}\nEmail: ${email}\nMobile: ${mobile || "Not provided"}\n\nMessage:\n${message}`,
        });

        // Resend returns errors instead of throwing them. Log only the error
        // type and status code, because the error message can contain addresses.
        if (error) {
            console.error(
                "Contact form: email not sent by Resend:",
                error.name,
                error.statusCode
            );
            return NextResponse.json(
                { success: false, message: "Your message could not be sent." },
                { status: 502 }
            );
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Contact form error:", error);
        return NextResponse.json(
            { success: false, message: "Something went wrong." },
            { status: 500 }
        );
    }
}