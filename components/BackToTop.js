// components/BackToTop.js
"use client";

import { useEffect, useState } from "react";

// Appears after one screen of scrolling, placed so it never covers page text:
// inside the top bar (beside the menu icon) up to 992px wide, and in the empty
// right margin from 1280px. Hidden in between, where there is no free space.
const css = `
.back-to-top {
    position: fixed;
    border: 2px solid #ffc107;
    background: #1f3e66;
    color: #ffffff;
    font-size: 13px;
    font-weight: 700;
    padding: 0;
    cursor: pointer;
    z-index: 100001;
    display: none;
}
@media (max-width: 992px) {
    .back-to-top { display: block; top: 29px; right: 76px; width: 62px; height: 32px; border-radius: 16px; }
}
@media (max-width: 600px) {
    .back-to-top { top: 4px; right: 60px; }
}
@media (min-width: 1280px) {
    .back-to-top { display: block; right: 1px; bottom: 16px; width: 38px; height: 38px; border-radius: 50%; font-size: 11px; line-height: 1.1; padding: 0 6px; }
}
`;

export default function BackToTop() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const onScroll = () => setVisible(window.scrollY > window.innerHeight);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    if (!visible) return null;

    return (
        <>
            <style>{css}</style>
            <button
                type="button"
                className="back-to-top"
                aria-label="Back to top"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
                ↑ Top
            </button>
        </>
    );
}
