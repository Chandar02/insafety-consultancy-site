import Link from "next/link";
import { groups } from "@/app/resources/data";
import styles from "./HomeResources.module.css";

export default function HomeResources() {
  return (
    <section id="resources" className={styles.section}>
      <h2>Resources</h2>
      <p className={styles.intro}>Practical safety guides for Indian industry. Pick the one that matches your problem.</p>
      <div className={styles.grid}>
        {groups.map((g) => (
          <div key={g.id} className={styles.card}>
            <h3>{g.name}</h3>
            <ul>
              {g.items.map((a) => (
                <li key={a.slug}>
                  <Link href={`/resources/${a.slug}`}>{a.topic}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <Link href="/resources" className={styles.all}>See all guides</Link>
    </section>
  );
}
