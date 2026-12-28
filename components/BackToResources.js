import Link from "next/link";

/* One tap back to the article list, without opening the menu. */
export default function BackToResources() {
  return (
    <p style={{ margin: "0 0 1rem" }}>
      <Link href="/resources" style={{ display: "inline-block", padding: "0.5rem 0", fontWeight: 700, color: "#1f3e66", textDecoration: "underline" }}>
        &larr; All resources
      </Link>
    </p>
  );
}
