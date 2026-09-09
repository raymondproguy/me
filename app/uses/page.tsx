import type { Metadata } from "next";
import { Section, Eyebrow } from "@/components/ui/primitives";
import { usesGroups } from "@/data/uses";

export const metadata: Metadata = {
  title: "Uses",
  description: "Raymond Nicholas's development setup: editor, terminal, languages, and tools.",
};

export default function UsesPage() {
  return (
    <Section className="pt-14">
      <Eyebrow>Setup</Eyebrow>
      <h1 className="font-(family-name:--font-serif) text-3xl text-(--color-fg) sm:text-4xl">Uses</h1>
      <p className="mt-3 max-w-xl text-(--color-fg-muted)">
        The tools that make up my day to day development setup. Only what&apos;s actually in use.
      </p>

      <div className="mt-10 grid gap-10 sm:grid-cols-2">
        {usesGroups.map((group) => (
          <div key={group.title}>
            <h2 className="text-xs font-medium tracking-[0.14em] text-(--color-fg-faint) uppercase">
              {group.title}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {group.items.map((item) => (
                <li key={item.name} className="flex flex-wrap items-baseline gap-x-2">
                  <span className="text-(--color-fg)">{item.name}</span>
                  {item.note && <span className="text-sm text-(--color-fg-faint)">{item.note}</span>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
