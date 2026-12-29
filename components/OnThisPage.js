"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import styles from "./OnThisPage.module.css";

// Builds the list from the headings on the page, so the two can't drift apart.
export default function OnThisPage() {
  const path = usePathname();
  const [page, setPage] = useState(null);

  useEffect(() => {
    const article = document.querySelector("article");
    if (!article) return;
    const items = [...article.querySelectorAll("h2")].map((h, i) => {
      if (!h.id) h.id = "section-" + (i + 1);
      return [h.id, h.textContent];
    });
    if (items.length < 3) return;
    const box = document.createElement("div");
    const side = document.createElement("div");
    let after = article.querySelector("h1");
    if (!after) return;
    if (after.nextElementSibling?.tagName === "P") after = after.nextElementSibling;
    after.after(box);
    article.append(side);
    article.classList.add("has-side");
    const frame = requestAnimationFrame(() => setPage({ path, items, box, side }));
    return () => {
      cancelAnimationFrame(frame);
      box.remove();
      side.remove();
      setPage(null);
    };
  }, [path]);

  if (!page || page.path !== path) return null;
  const list = (
    <ul>
      {page.items.map(([id, text]) => (
        <li key={id}>
          <a className={styles.link} href={"#" + id} onClick={(e) => e.currentTarget.closest("details")?.removeAttribute("open")}>
            {text}
          </a>
        </li>
      ))}
    </ul>
  );
  return (
    <>
      {createPortal(
        <details className={styles.box}>
          <summary>On this page</summary>
          {list}
        </details>,
        page.box
      )}
      {createPortal(
        <aside className={styles.side} aria-label="On this page">
          <div className={styles.inner}>
            <p className={styles.title}>On this page</p>
            {list}
            <a className={styles.cta} href="#contact">Talk to me</a>
          </div>
        </aside>,
        page.side
      )}
    </>
  );
}
