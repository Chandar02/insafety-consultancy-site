"use client";
import { useEffect } from "react";

// Phones only: long home sections start folded. The text stays in the page.
export default function PhoneFold() {
  useEffect(() => {
    if (!window.matchMedia("(max-width: 600px)").matches) return;
    const parts = [...document.querySelectorAll("main#home > section[id]")].filter(
      (s) => !s.matches(".hero-section, #vision-mission, #about-us, #risk-calculator, #faq, #resources")
    );
    const buttons = new Map();
    const set = (s, folded) => {
      s.classList.toggle("folded", folded);
      buttons.get(s).textContent = folded ? "Show this section" : "Show less";
      buttons.get(s).setAttribute("aria-expanded", String(!folded));
    };
    parts.forEach((s) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "fold-button";
      b.onclick = () => {
        const closing = !s.classList.contains("folded");
        set(s, closing);
        if (closing) s.scrollIntoView();
      };
      s.after(b);
      buttons.set(s, b);
      set(s, true);
    });
    // A menu or in-page link opens the section it points into.
    const open = (hash) => {
      const t = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
      const s = t && parts.find((p) => p === t || p.contains(t));
      if (s) set(s, false);
      return t;
    };
    const onClick = (e) => open(e.target.closest("a[href*='#']")?.hash);
    document.addEventListener("click", onClick, true);
    // Arriving on a link such as /#faq: folding moved the page, so scroll again.
    const target = open(window.location.hash);
    const timer = target ? setTimeout(() => target.scrollIntoView(), 150) : 0;
    return () => {
      clearTimeout(timer);
      document.removeEventListener("click", onClick, true);
      parts.forEach((s) => s.classList.remove("folded"));
      buttons.forEach((b) => b.remove());
    };
  }, []);
  return null;
}
