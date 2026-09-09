import type { Metadata } from "next";
import { Section, Eyebrow } from "@/components/ui/primitives";
import { nowPage } from "@/data/now";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Now",
  description: "What Raymond Nicholas is currently building, learning, exploring, and writing about.",
};

const groups = [
  { key: "building", title: "Building" },
  { key: "learning", title: "Learning" },
  { key: "exploring", title: "Exploring" },
  { key: "writingAbout", title: "Writing about" },
] as const;

export default function NowPage() {
  return (
    <Section className="pt-14">
      <Eyebrow>Now</Eyebrow>
      <h1 className="font-(family-name:--font-serif) text-3xl text-(--color-fg) sm:text-4xl">Now</h1>
      <p className="mt-3 text-sm text-(--color-fg-faint)">Last updated {formatDate(nowPage.updatedAt)}</p>

      <div className="mt-10 space-y-10">
        {groups.map((group) => (
          <div key={group.key}>
            <h2 className="font-(family-name:--font-serif) text-xl text-(--color-fg)">{group.title}</h2>
            <ul className="mt-4 space-y-4">
              {nowPage[group.key].map((item) => (
                <li key={item.title} className="border-l-2 border-(--color-border) pl-4">
                  <p className="text-(--color-fg)">{item.title}</p>
                  <p className="mt-1 text-sm text-(--color-fg-muted)">{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
