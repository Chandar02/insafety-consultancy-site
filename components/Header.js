"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Header() {
    const pathname = usePathname();
    const isHome = pathname === "/";
    // A one-tap way to Resources on screens that use the hamburger, except on the list itself.
    const showResources = pathname !== "/resources";
    const [activeSection, setActiveSection] = useState("home");
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navItems = [
        { name: "Home", href: "/#home" },
        { name: "Services", href: "/#services" },
        { name: "Industries", href: "/#industries" },
        { name: "Why Choose Us", href: "/#why-us" },
        { name: "Methodology", href: "/#methodology" },
        { name: "About Us", href: "/#about-us" },
        { name: "Risk Calculator", href: "/#risk-calculator" },
        { name: "Resources", href: "/resources" },
        { name: "MNC Desk", href: "/mnc-desk" }
    ];

    // Intersection Observer perfectly tracks where you are on the screen
    useEffect(() => {
        // Scroll tracking only applies to the home page sections.
        if (!isHome) return;

        const handleIntersect = (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                }
            });
        };

        const observer = new IntersectionObserver(handleIntersect, {
            rootMargin: "-15% 0px -75% 0px"
        });

        navItems.forEach((item) => {
            const sectionId = item.href === "/resources" ? "resources" : item.href.replace("/#", "");
            const element = document.getElementById(sectionId);
            if (element) {
                observer.observe(element);
            }
        });

        const handleScroll = () => {
    if (window.scrollY < 50) {
        setActiveSection("home");
        return;
    }
    // The contact section is not a menu item, and the page ends before it can reach
    // the observer band above. Without this, the last menu item above it
    // (Risk Calculator) stays underlined while the contact form is on screen.
    const contactEl = document.getElementById("contact-form-anchor");
    if (contactEl && contactEl.getBoundingClientRect().top < window.innerHeight * 0.5) {
        setActiveSection("contact-form-anchor");
    }
};
window.addEventListener("scroll", handleScroll);
return () => {
    observer.disconnect();
    window.removeEventListener("scroll", handleScroll);
};
    }, [isHome]);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const closeMenu = () => setIsMenuOpen(false);

    return (
        <header className={`main-header ${showResources ? "has-back" : ""}`}>
            {/* LOGO */}
            {/* Plain link on purpose: full load so the section scroll works */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/#home" className="header-logo-link" onClick={closeMenu}>
                <span className="header-logo-badge">
                    <Image
                        src="/insafety-symbol.png"
                        alt="InSafety Services logo"
                        width={384}
                        height={384}
                        priority
                    />
                </span>
                <span className="header-logo-text">
                    <div className="site-title">InSafety Services</div>
                    <div className="site-tagline">
                        <span>Solutions for Today&apos;s Challenges,</span> <span>Assurance for Tomorrow</span>
                    </div>
                </span>
            </a>

            {showResources && (
                <a href="/resources" className="header-back" onClick={closeMenu}>
                    Resources
                </a>
            )}

            {/* MOBILE MENU BUTTON */}
            <button
                onClick={toggleMenu}
                className="mobile-menu-button"
                aria-expanded={isMenuOpen}
            >
                {isMenuOpen ? "X" : "≡"}
            </button>

            {/* NAV MENU */}
            <nav className={`main-nav ${isMenuOpen ? "nav-open" : ""}`}>
                <ul className="nav-list">
                    {navItems.map((item) => {
                        const sectionId = item.href === "/resources" ? "resources" : item.href.replace("/#", "");
                        // On the home page follow the scroll position. On other pages, highlight
                        // the item that points to that page (MNC Desk), otherwise nothing.
                        const isActive = isHome
                            ? activeSection === sectionId
                            : pathname === item.href || pathname.startsWith(`${item.href}/`);

                        return (
                            <li key={item.name} className="nav-item">
                                <a
                                    href={item.href}
                                    className={`nav-link ${isActive ? "active" : ""}`}
                                    onClick={closeMenu}
                                >
                                    {item.name}
                                </a>
                            </li>
                        );
                    })}
                    {/* CONTACT BUTTON */}
                    <li className="nav-item contact-button-wrapper">
                        {/* Plain link on purpose: full load so the section scroll works */}
                        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                        <a
                            href="/#contact-form-anchor"
                            className="contact-button"
                            style={{ display: "inline-block" }}
                            onClick={closeMenu}
                        >
                            Contact Us
                        </a>
                    </li>
                </ul>
            </nav>
        </header>
    );
}