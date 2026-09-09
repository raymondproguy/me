import { journeyEntries } from "@/data/journey";

const tagStyles: Record<string, string> = {
  Failure: "text-(--color-warn)",
  Lesson: "text-(--color-accent)",
  "Change of mind": "text-(--color-fg-muted)",
  "In progress": "text-(--color-good)",
};

export function JourneySection() {
  return (
    <div className="divide-y divide-(--color-border)">
      {journeyEntries.map((entry) => (
        <div key={entry.title} className="grid gap-2 py-6 first:pt-0 last:pb-0 sm:grid-cols-[140px_1fr] sm:gap-6">
          <span className={`text-xs font-medium tracking-wide uppercase ${tagStyles[entry.tag]}`}>
            {entry.tag}
          </span>
          <div>
            <h3 className="text-(--color-fg)">{entry.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-(--color-fg-muted)">{entry.body}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
