"use client";
import { useRouter } from "next/navigation";

export default function TopicSelect({ groups, className }) {
  const router = useRouter();
  return (
    <select
      className={className}
      aria-label="Choose a topic"
      defaultValue=""
      onChange={(e) => e.target.value && router.push(`/resources/${e.target.value}`)}
    >
      <option value="">Choose a topic</option>
      {groups.map((g) => (
        <optgroup key={g.id} label={g.name}>
          {g.items.map((a) => (
            <option key={a.slug} value={a.slug}>{a.topic}</option>
          ))}
        </optgroup>
      ))}
    </select>
  );
}
